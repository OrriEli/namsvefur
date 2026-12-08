// Greining: „Hvaða leið?“ (views/greining.js). Spurning birtist án valkosta og spurt er hvaða tegund (leið) hún er.
// Rangir kostir eru helst aðrar tegundir í sama flokki (erfiðasti greinarmunurinn, t.d. stök greiðsla, jafngreiðsla
// eða virkir vextir), annars tegundir úr öðrum flokkum. Tegund er valin jafnt, svo allar komi fyrir, en ekki ein af
// þeim síðustu tveimur. Ekkert er vistað.

import { entriesOf, shuffle } from './practice.js';
import { kindsOf, kindOf } from './kinds.js';

/** Færslur sem má spyrja um (ekki spjöld), flokkaðar eftir tegund, í völdum flokkum. */
export function drillKinds(c, topics) {
  const by = new Map();
  for (const e of entriesOf(c)) {
    if (e.type === 'card' || (topics && !topics.has(e.topic))) continue;
    const k = kindOf(c, e); if (!k) continue;
    if (!by.has(k)) by.set(k, []);
    by.get(k).push(e);
  }
  return by;
}

/** `n` rangar tegundir fyrir `k`: fyrst úr sama flokki (mest 2), svo úr öðrum. */
export function distractors(c, k, rnd = Math.random, n = 3) {
  const same = shuffle(kindsOf(c, k.topic).filter(x => x !== k), rnd).slice(0, 2);
  const other = shuffle(kindsOf(c).filter(x => x.topic !== k.topic), rnd);
  return [...same, ...other].slice(0, n);
}

/** Ný spurning: { kind, e, opts } eða null ef ekkert er í valinu. `recent` eru auðkenni síðustu tegunda. */
export function drillQuestion(c, topics, recent = [], rnd = Math.random) {
  const by = drillKinds(c, topics);
  let ks = [...by.keys()];
  if (!ks.length) return null;
  const fresh = ks.filter(k => !recent.slice(-2).includes(k.id));
  if (fresh.length) ks = fresh;
  const kind = ks[Math.floor(rnd() * ks.length)];
  const list = by.get(kind), e = list[Math.floor(rnd() * list.length)];
  return { kind, e, opts: shuffle([kind, ...distractors(c, kind, rnd)], rnd) };
}
