// Millilag fyrirlestravélarinnar (HAG106G, HAG108G): varpar BANK {id, lec, lvl, kind, from, src, q, …}
// og rafölum f(lvl) á sniðið. Fyrirlestrar í sama hópi (F7 og F8) fá auðkenni hópsins.
// `meta.retopic` ({auðkenni dæmis eða rafals: flokkur}) færir einstök dæmi í annan flokk en fyrirlesturinn
// (HAG108G: flokkar eftir prófdæmum). Auðkenni dæma breytast ekki, svo vistuð framvinda helst.

import { retry } from './retry.js';
import { stepify } from './stepify.js';
import { swapText } from './mcq.js';

const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
const SOURCE_OF = { db: 'sheet', hv: 'sheet', gl: 'slides', mid: 'old', ny: 'new' };

export function genBody(r) {
  return clean({ type: r.kind, q: r.q, o: r.o, a: r.a, ans: r.ans, tol: r.tol, unit: r.unit, prob: r.prob, e: r.e, x: r.x });
}

/** @returns {import('../../schema.js').Course} */
export default function adapt(meta, L, extraGens = []) {
  const grp = {};
  meta.topics.forEach(t => { grp[t.id] = t.id; (t.members || []).forEach(m => { grp[m] = t.id; }); });
  const rt = meta.retopic || {}, moved = new Set();
  const rw = meta.rewrite || {}, gt = meta.genText || {};   // nýr texti spurninga sem vísuðu í það sem sést ekki
  const topicOf = (id, t) => { if (!(id in rt)) return t; moved.add(id); return rt[id]; };

  // `meta.stepify` (HAG108G): tölusvör með mörgum reikniskrefum verða skrifleg dæmi í skrefum (sjá stepify.js)
  const steps = meta.stepify ? stepify : x => x;
  const isR = (g, l) => g.r === true || (Array.isArray(g.r) && g.r.includes(l));
  const items = L.BANK.filter(q => grp[q.lec]).map(q => steps((() => {
    const source = SOURCE_OF[q.from];
    const base = { id: q.id, topic: topicOf(q.id, grp[q.lec]), level: q.lvl, source, origin: q.from !== source ? q.from : undefined, src: q.src, q: q.q };
    const extra = { r: q.r, rtest: q.rc ? clean({ code: q.rc, expect: q.rx, rxo: q.rxo }) : undefined, x: q.x };
    if (q.kind === 'mc') return clean({ ...base, type: 'mc', o: q.o, a: q.a, e: q.e, ...extra });
    if (q.kind === 'num') return clean({ ...base, type: 'num', ans: q.ans, tol: q.tol, unit: q.unit, prob: q.prob, e: q.e, ...extra });
    if (q.kind === 'step') return clean({ ...base, type: 'steps', steps: q.steps.map(s => ({ h: s.h, body: s.e, p: s.p })), e: q.e || '', ...extra });
    if (q.kind === 'card') return clean({ ...base, type: 'card', e: q.back, keys: q.keys });
    throw new Error(`Óþekkt gerð ${q.kind}`);
  })())).map(it => (rw[it.id] ? { ...it, ...rw[it.id] } : it));

  const gens = L.GENS.filter(g => grp[g.lec]).map(g => clean({
    id: g.id, name: g.name, topic: topicOf(g.id, grp[g.lec]), levels: [1, 2, 3], r: g.r,
    f: l => { const b = swapText(genBody(retry(() => g.f(l))), gt[g.id]); return isR(g, l) ? b : steps(b); }
  }));
  // viðbótarrafalar úr src/courses/gens/ (HAG108G: skrifleg dæmi 4 og 8 með nýjum tölum) eru þegar á sniði vefsins
  // rafall með `wrap` kemur í stað samnefnds rafals úr gömlu síðunni og fær gamla f(lvl) til að byggja á
  for (const x of extraGens.filter(g => g.wrap)) {
    const i = gens.findIndex(g => g.id === x.id);
    if (i < 0) throw new Error(`${meta.id}: wrap vísar í óþekktan rafal ${x.id}`);
    gens[i] = { ...gens[i], f: x.wrap(gens[i].f) };
  }
  gens.push(...extraGens.filter(g => !g.wrap).map(g => ({ ...g, topic: topicOf(g.id, g.topic) })));

  const { extraItems = [], retopic, stepify: _s, rewrite: _r, genText: _g, ...rest } = meta;   // dæmi úr src/courses/updates/ (HAG108G: gömlu prófin)
  const extra = extraItems.map(it => ({ ...it, topic: topicOf(it.id, it.topic) }));
  const stray = Object.keys(rt).filter(id => !moved.has(id));
  if (stray.length) throw new Error(`${meta.id}: retopic vísar í óþekkt dæmi ${stray.join(', ')}`);
  const sheet = L.A4_HTML ? { ...meta.sheet, a4: { ...meta.sheet.a4, html: L.A4_HTML.join('') } } : meta.sheet;
  return { ...rest, sheet, items: [...items, ...extra], gens };
}
