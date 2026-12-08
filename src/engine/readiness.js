// „Hversu tilbúinn ertu?“: mat á því hvað Orri fengi ef hann tæki próf fagsins núna, út frá æfingunni.
//
// Matið byggir á stöðunni í hverju dæmi núna, ekki meðaltali allra svara frá upphafi: hafi dæmi verið
// svarað rétt síðast telst það kunnað, þótt fyrri svör hafi verið röng (known()). Fyrir hvern flokk:
//   – dæmi „eins og á prófi“ (engine/importance.js; gömul prófdæmi meðtalin). Hafi flokkurinn færri en
//     MIN_CORE séð dæmi þar bætast hin dæmin í flokknum við, svo matið byggi ekki á einu eða tveimur dæmum.
//   – hvert dæmi vegur jafnt; dæmi sem ekki hefur verið svarað í STALE dögum vegur hálft (gæti hafa gleymst);
//   – dempað með hlutlausum dæmum á 50% sem hverfa eftir því sem svörunum fjölgar (priorFor, breytt 8. des.):
//     acc = (Σ kunnátta + P/2) / (Σ vægi + P), P = PRIOR · (1 − Σ vægi / min(FULL, dæmi í flokknum)), minnst 0.
//     Með FULL svöruð dæmi í flokki (eða öll, ef þau eru færri) gildir hlutfallið eitt, svo 100% næst þegar öll séð
//     dæmi eru rétt (áður var þakið um 94%).
// Matið er est = Σ hlutdeild × acc með ~95% bili; bilið notar alltaf fulla dempun, svo það lokist ekki við 100%.
// Óæfðir flokkar (engin svör) eru taldir sérstaklega (`untouched`).
// „Mest að vinna“: hlutdeild × (TARGET − acc), tveir hæstu flokkarnir; flokkur á 100% dettur út.

import { entriesOf } from './practice.js';
import { examShares, tierOf, hasImportance } from './importance.js';
import { examFor, DAY } from './today.js';
import { EXAMS } from '../config.js';

export const PRIOR = 2, FULL = 8, MIN_CORE = 5, STALE = 14, TARGET = 1;

/** Hlutlaus dæmi (á 50%) sem dempa flokk með `den` vegin svör af `n` dæmum: PRIOR án svara, 0 frá min(FULL, n). */
export const priorFor = (den, n = FULL) => PRIOR * Math.max(0, 1 - den / Math.max(1, Math.min(FULL, n)));

/**
 * Kunnátta í einu dæmi núna, 0–1. Síðasta svarið ræður (streak > 0: það var rétt), svo dæmi sem er lært telst
 * kunnað óháð fyrri villum. Rétt svar merkt „Gisk“ telst hálft. Sé síðasta svarið rangt telst dæmið ekki kunnað,
 * nema skrifleg dæmi (stig): þar gilda meðalstigin, því síðasta hlutaeinkunnin er ekki geymd.
 */
export function known(p) {
  if (p.streak > 0) return p.conf === 'gisk' ? 0.5 : 1;
  return p.m ? p.p / p.m : 0;
}

/** Mat fags, eða null ef ekkert próf er eftir eða fagið gefur ekki vægi flokka. */
export function readiness(course, state, { now = Date.now(), exams = EXAMS } = {}) {
  const exam = examFor(course.id, exams, now);
  const sh = examShares(course);
  if (!exam || !sh) return null;
  const imp = hasImportance(course);
  const es = entriesOf(course).filter(e => e.type !== 'card');
  let answers = 0, items = 0, est = 0, varSum = 0, untouched = 0, seenCore = 0, totCore = 0;
  const topics = [];
  for (const t of course.topics.filter(x => !x.review && !x.off)) {   // off: ekki til prófs
    const all = es.filter(e => e.topic === t.id);
    const core = imp ? all.filter(e => tierOf(course, e) === 'kjarni') : all;
    const sum = list => {
      let num = 0, den = 0, n = 0, seen = 0;
      for (const e of list) {
        const p = state.items[e.gid]; if (!p || !p.n) continue;
        const w = p.last && now - p.last > STALE * DAY ? 0.5 : 1;
        num += w * known(p); den += w; n += p.n; seen++;
      }
      return { num, den, n, seen, size: list.length };
    };
    let s = sum(core);
    if (imp && s.seen < MIN_CORE) s = sum(all);
    const P = priorFor(s.den, s.size), acc = (s.num + P / 2) / (s.den + P);
    const damp = (s.num + PRIOR / 2) / (s.den + PRIOR);   // fyrir bilið eingöngu
    const share = sh[t.id] || 0;
    est += share * acc;
    varSum += share * share * damp * (1 - damp) / (s.den + PRIOR);
    if (!s.n) untouched += share;
    answers += s.n; items += s.seen;
    const seenC = core.filter(e => state.items[e.gid]).length;
    seenCore += share * (core.length ? seenC / core.length : 0); totCore += share;
    topics.push({ t: t.id, share, acc, n: s.n, items: s.seen, seen: seenC, total: core.length, gain: share * (TARGET - acc) });
  }
  const half = 1.96 * Math.sqrt(varSum);
  const next = [...topics].sort((a, b) => b.gain - a.gain).filter(x => x.gain > 0).slice(0, 2).map(x => x.t);
  return { exam, est, lo: Math.max(0, est - half), hi: Math.min(1, est + half), answers, items, coverage: totCore ? seenCore / totCore : 0, untouched, topics, next };
}
