// „Hversu tilbúinn ertu?“ (src/engine/readiness.js): mat á prófinu út frá æfingunni, vegið eftir vægi flokka.

import { describe, it, expect } from 'vitest';
import { byId } from './helpers.js';
import { entriesOf } from '../src/engine/practice.js';
import { recordAnswer } from '../src/engine/review.js';
import { tierOf } from '../src/engine/importance.js';
import { readiness, known, STALE, priorFor, FULL } from '../src/engine/readiness.js';
import { DAY } from '../src/engine/today.js';

const NOW = Date.UTC(2026, 10, 27, 12);
const fresh = () => ({ items: {}, exams: {}, hist: [], sessions: [], settings: {} });
const core = (c, t) => entriesOf(c).filter(e => e.topic === t && e.kind === 'item' && e.type !== 'card' && tierOf(c, e) === 'kjarni');
const allRight = (S, c) => entriesOf(c).filter(e => e.type !== 'card').forEach(e => recordAnswer(S, e.gid, 1, { now: NOW }));
const answer = (S, c, t, ok, n, at = NOW) => core(c, t).slice(0, n).forEach((e, i) => recordAnswer(S, e.gid, i < ok ? 1 : 0, { now: at }));

describe('mat á prófinu', () => {
  it('ekkert æft: 50%, allt prófið óæft, víðasta bilið', () => {
    const r = readiness(byId.hag103g, fresh(), { now: NOW });
    expect(r.est).toBeCloseTo(0.5);
    expect([r.answers, r.untouched]).toEqual([0, expect.closeTo(1)]);
    expect(r.hi - r.lo).toBeGreaterThan(0.2);
  });

  it('prófi lokið (HAG101G) eða ekkert próf: ekkert mat', () => {
    expect(readiness(byId.hag101g, fresh(), { now: NOW })).toBe(null);
    expect(readiness(byId.hag108g, fresh(), { now: Date.UTC(2026, 11, 2) })).toBe(null);
  });

  it('allt rétt í flokki með mikið vægi hækkar matið meira en í flokki með lítið', () => {
    const c = byId.hag103g;
    const big = fresh(); answer(big, c, 'pen', 10, 10);   // 6 af 50
    const small = fresh(); answer(small, c, 'umh', 2, 2); answer(small, c, 'evr', 3, 3);   // 1 af 50 hvor
    const r0 = readiness(c, fresh(), { now: NOW }).est;
    expect(readiness(c, big, { now: NOW }).est - r0).toBeGreaterThan(readiness(c, small, { now: NOW }).est - r0);
  });

  it('bilið þrengist og óæfði hlutinn minnkar með fleiri svörum', () => {
    const c = byId.hag107g, S = fresh();
    const w0 = readiness(c, S, { now: NOW });
    for (const t of c.topics) answer(S, c, t.id, 6, 8);
    const w1 = readiness(c, S, { now: NOW });
    expect(w1.hi - w1.lo).toBeLessThan(w0.hi - w0.lo);
    expect(w1.untouched).toBe(0);
    expect(w1.est).toBeGreaterThan(0.6);
  });

  it('gömul svör (eldri en 14 dagar) vega hálft', () => {
    const c = byId.hag103g;
    const nyr = fresh(); answer(nyr, c, 'pen', 0, 6);
    const gamall = fresh(); answer(gamall, c, 'pen', 0, 6, NOW - (STALE + 1) * DAY);
    const t = r => r.topics.find(x => x.t === 'pen').acc;
    expect(t(readiness(c, gamall, { now: NOW }))).toBeGreaterThan(t(readiness(c, nyr, { now: NOW })));
  });

  it('skrifleg dæmi (HAG108G) gilda eftir stigum', () => {
    const c = byId.hag108g, S = fresh();
    const e = core(c, 'L09b').find(x => x.points);
    for (let i = 0; i < 5; i++) recordAnswer(S, e.gid, 0.5, { now: NOW, pts: e.points / 2, max: e.points });
    const x = readiness(c, S, { now: NOW }).topics.find(y => y.t === 'L09b');
    expect([x.n, x.items]).toEqual([5, 1]);
    expect(x.acc).toBeCloseTo(0.5);   // eitt dæmi, meðalstig 50%
  });

  it('mest að vinna: mikið vægi og lágt hlutfall; flokkur á 100% dettur út', () => {
    const c = byId.hag108g, S = fresh();
    allRight(S, c);
    for (const e of core(c, 'L09b').slice(0, 10)) recordAnswer(S, e.gid, 0, { now: NOW });   // 15% af prófinu, nú veikt
    const r = readiness(c, S, { now: NOW });
    expect(r.next).toEqual(['L09b']);
  });

  it('100% næst: öll séð dæmi rétt og nógu mörg í hverjum flokki; bilið helst opið', () => {
    const c = byId.hag107g, S = fresh();
    allRight(S, c);
    const r = readiness(c, S, { now: NOW });
    expect(r.est).toBeCloseTo(1);
    expect(r.lo).toBeLessThan(0.99);
    expect(r.next).toEqual([]);
    expect([priorFor(0), priorFor(FULL), priorFor(FULL / 2), priorFor(3, 3)]).toEqual([2, 0, 1, 0]);
  });

  it('staðan núna: dæmi sem var rangt en er nú rétt telst kunnað, gömlu villurnar gleymast', () => {
    const c = byId.hag103g, acc = S => readiness(c, S, { now: NOW }).topics.find(x => x.t === 'pen').acc;
    const lagt = fresh(), alltaf = fresh();
    for (const e of core(c, 'pen').slice(0, 6)) {
      for (let i = 0; i < 3; i++) recordAnswer(lagt, e.gid, 0, { now: NOW - 3 * DAY });
      recordAnswer(lagt, e.gid, 1, { now: NOW });
      recordAnswer(alltaf, e.gid, 1, { now: NOW });
    }
    expect(acc(lagt)).toBeCloseTo(acc(alltaf));
    expect(acc(lagt)).toBeCloseTo((6 + priorFor(6) / 2) / (6 + priorFor(6)));
  });

  it('kunnátta í dæmi: síðasta svarið ræður; rétt gisk telst hálft', () => {
    const S = fresh();
    recordAnswer(S, 'x:1', 1, { now: NOW }); recordAnswer(S, 'x:1', 0, { now: NOW });   // rétt, svo rangt
    recordAnswer(S, 'x:2', 0, { now: NOW }); recordAnswer(S, 'x:2', 1, { now: NOW });   // rangt, svo rétt
    recordAnswer(S, 'x:3', 1, { now: NOW, conf: 'gisk' });
    expect(['x:1', 'x:2', 'x:3'].map(g => known(S.items[g]))).toEqual([0, 1, 0.5]);
  });
});
