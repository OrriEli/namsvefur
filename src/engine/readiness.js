// „Hversu tilbúinn ertu?“: mat á líklegri einkunn á næsta prófi fags út frá æfingunni.
//
// Fyrir hvern flokk er reiknað hlutfall rétts (stig/hámark í skriflegum dæmum, eins og topicStats):
//   – úr dæmum „eins og á prófi“ (engine/importance.js; gömul prófdæmi meðtalin). Hafi flokkurinn færri en
//     MIN_CORE svör þar bætast hin dæmin í flokknum við, svo matið byggi ekki á einu eða tveimur svörum.
//   – dæmi sem ekki hefur verið svarað í STALE dögum vegur hálft;
//   – dempað með PRIOR hlutlausum tilraunum á 50%: acc = (num + PRIOR/2) / (den + PRIOR).
// Matið er est = Σ hlutdeild × acc með ~95% bili; óæfðir flokkar (enginn svör) eru taldir sérstaklega (`untouched`).
// „Mest að vinna“: hlutdeild × (TARGET − acc), tveir hæstu flokkarnir.

import { entriesOf } from './practice.js';
import { examShares, tierOf, hasImportance } from './importance.js';
import { examFor, DAY } from './today.js';
import { EXAMS } from '../config.js';

export const PRIOR = 4, MIN_CORE = 5, STALE = 14, TARGET = 0.85;

/** Mat fags, eða null ef ekkert próf er eftir eða fagið gefur ekki vægi flokka. */
export function readiness(course, state, { now = Date.now(), exams = EXAMS } = {}) {
  const exam = examFor(course.id, exams, now);
  const sh = examShares(course);
  if (!exam || !sh) return null;
  const imp = hasImportance(course);
  const es = entriesOf(course).filter(e => e.type !== 'card');
  let answers = 0, est = 0, varSum = 0, untouched = 0, seenCore = 0, totCore = 0;
  const topics = [];
  for (const t of course.topics.filter(x => !x.review)) {
    const all = es.filter(e => e.topic === t.id);
    const core = imp ? all.filter(e => tierOf(course, e) === 'kjarni') : all;
    const sum = list => {
      let num = 0, den = 0, raw = 0, n = 0, seen = 0;
      for (const e of list) {
        const p = state.items[e.gid]; if (!p || !p.n) continue;
        const w = p.last && now - p.last > STALE * DAY ? 0.5 : 1;
        num += w * (p.m ? p.p : p.c); den += w * (p.m ? p.m : p.n); raw += p.m ? p.m : p.n; n += p.n; seen++;
      }
      return { num, den, raw, n, seen };
    };
    let s = sum(core);
    if (imp && s.n < MIN_CORE) s = sum(all);
    // skrifleg dæmi: hámark stiga sem einn nefnari; kvarðað í „tilraunir“ svo dempunin vegi eins og í krossum
    const scale = s.raw && s.n ? s.n / s.raw : 1;   // óvegið hámark, svo helmingun gamalla svara haldist
    const num = s.num * scale, den = s.den * scale;
    const acc = (num + PRIOR / 2) / (den + PRIOR);
    const share = sh[t.id] || 0;
    est += share * acc;
    varSum += share * share * acc * (1 - acc) / (den + PRIOR);
    if (!s.n) untouched += share;
    answers += s.n;
    const seenC = core.filter(e => state.items[e.gid]).length;
    seenCore += share * (core.length ? seenC / core.length : 0); totCore += share;
    topics.push({ t: t.id, share, acc, n: s.n, seen: seenC, total: core.length, gain: share * (TARGET - acc) });
  }
  const half = 1.96 * Math.sqrt(varSum);
  const next = [...topics].sort((a, b) => b.gain - a.gain).filter(x => x.gain > 0).slice(0, 2).map(x => x.t);
  return { exam, est, lo: Math.max(0, est - half), hi: Math.min(1, est + half), answers, coverage: totCore ? seenCore / totCore : 0, untouched, topics, next };
}
