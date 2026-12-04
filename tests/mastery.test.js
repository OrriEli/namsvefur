// Vægi eftir kunnáttu á Æfingu (masteryWeight, topicFactor í src/engine/practice.js; importanceWeight með acc):
// það sem Orri kann illa kemur oftar, það sem hann kann vel sjaldnar. Próf á tíma nota áfram weight().

import { describe, it, expect } from 'vitest';
import { byId } from './helpers.js';
import { entriesOf, weightedPick, masteryWeight, topicFactor, weight, STALE_DAYS } from '../src/engine/practice.js';
import { recordAnswer, DAY } from '../src/engine/review.js';
import { importanceWeight } from '../src/engine/importance.js';
import { readiness } from '../src/engine/readiness.js';

const NOW = Date.UTC(2026, 11, 3, 12);
const fresh = () => ({ items: {}, exams: {}, hist: [], sessions: [], settings: {} });
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const item = { gid: 'x:1', kind: 'item', topic: 't' }, gen = { gid: 'x:g', kind: 'gen', topic: 't' };

describe('vægi dæmis eftir kunnáttu', () => {
  it('villa á tíma > ósnert > í banka > rétt 1, 2, 3 sinnum í röð', () => {
    const w = [];
    const S = fresh();
    recordAnswer(S, 'x:1', 0, { now: NOW - 2 * DAY }); w.push(masteryWeight(item, S, NOW));   // á tíma
    w.push(masteryWeight(item, fresh(), NOW));
    const B = fresh(); recordAnswer(B, 'x:1', 0, { now: NOW }); w.push(masteryWeight(item, B, NOW));   // ekki á tíma
    const R = fresh();
    for (let i = 0; i < 3; i++) { recordAnswer(R, 'x:1', 1, { now: NOW }); w.push(masteryWeight(item, R, NOW)); }
    expect(w).toEqual([5, 3, 1.5, 0.8, 0.35, 0.15]);
  });

  it('gamalt svar tvöfaldar vægið, mest upp í 1; rafalar fá aldrei minna en 0,6', () => {
    const S = fresh(); const old = NOW - (STALE_DAYS + 1) * DAY;
    recordAnswer(S, 'x:1', 1, { now: old }); recordAnswer(S, 'x:1', 1, { now: old });
    expect(masteryWeight(item, S, NOW)).toBeCloseTo(0.7);
    recordAnswer(S, 'x:1', 1, { now: old });
    expect(masteryWeight(item, S, NOW)).toBeCloseTo(0.3);
    const G = fresh(); for (let i = 0; i < 4; i++) recordAnswer(G, 'x:g', 1, { now: NOW });
    expect(masteryWeight(gen, G, NOW)).toBe(0.6);
  });

  it('margfaldari flokks: óæft 1,25, 90% 0,65, 30% 1,55', () => {
    expect([topicFactor(0.5), topicFactor(0.9), topicFactor(0.3)].map(x => +x.toFixed(2))).toEqual([1.25, 0.65, 1.55]);
  });

  it('weight() er óbreytt (próf á tíma)', () => {
    const S = fresh(); recordAnswer(S, 'x:1', 1, { now: NOW }); recordAnswer(S, 'x:1', 1, { now: NOW });
    expect([weight(item, fresh(), NOW), weight(gen, fresh(), NOW), weight(item, S, NOW)]).toEqual([3, 2, 0.25]);
  });
});

describe('úrtak á Æfingu', () => {
  it('veikur flokkur kemur oftar en sterkur með sama vægi á prófinu', () => {
    const c = byId.hag103g, S = fresh();
    const es = entriesOf(c).filter(e => e.type !== 'card' && (e.topic === 'umh' || e.topic === 'evr'));
    for (const e of es.filter(x => x.kind === 'item')) recordAnswer(S, e.gid, e.topic === 'umh' ? 0 : 1, { now: NOW - 3 * DAY });
    const R = readiness(c, S, { now: NOW });
    const acc = Object.fromEntries(R.topics.map(x => [x.t, x.acc]));
    const w = importanceWeight(c, es, NOW, acc), n = { umh: 0, evr: 0 };
    for (let i = 0; i < 10000; i++) n[weightedPick(es, [], S, rnd, w).topic]++;
    expect(n.umh / n.evr).toBeGreaterThan(5);
    const flat = importanceWeight(c, es, NOW), m = { umh: 0, evr: 0 };   // án acc: aðeins vægi dæmanna
    for (let i = 0; i < 10000; i++) m[weightedPick(es, [], S, rnd, flat).topic]++;
    expect(n.umh / n.evr).toBeGreaterThan(m.umh / m.evr);
  });
});
