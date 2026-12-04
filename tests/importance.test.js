// Mikilvægi æfinga: hlutdeild flokka á prófinu, flokkun dæma og vegið úrtak á Æfingu (src/engine/importance.js).

import { describe, it, expect } from 'vitest';
import { byId, courses } from './helpers.js';
import { entriesOf, weightedPick, weakest } from '../src/engine/practice.js';
import { recordAnswer } from '../src/engine/review.js';
import { examShares, importanceOf, importanceWeight, tierOf, TIERS, MIN_SHARE } from '../src/engine/importance.js';
import { IMPORTANCE } from '../src/courses/importance/index.js';
import { itemMeta } from '../src/views/itemmeta.js';
import { instantiate } from '../src/engine/practice.js';

const fresh = () => ({ items: {}, exams: {}, hist: [], sessions: [], settings: {} });
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const c8 = byId.hag108g;

describe('hlutdeild flokka á prófinu', () => {
  it('öll fög með komandi prófi hafa hlutdeild sem leggst saman í 1, minnst 3% á hvern flokk', () => {
    for (const c of courses) {
      const sh = examShares(c);
      expect(sh).not.toBe(null);
      expect(Object.values(sh).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
      for (const t of c.topics.filter(x => !x.review && !x.off)) expect(sh[t.id]).toBeGreaterThanOrEqual(MIN_SHARE * 0.9);
    }
  });

  it('HAG108G: tvö úrtök um 15%, samdreifing um 20%, X̄ (L07) fær lágmarkið', () => {
    const sh = examShares(c8);
    expect(sh.L09b).toBeCloseTo(0.146, 2);
    expect(sh.L06 + sh.L06c).toBeCloseTo(0.194, 2);
    expect(sh.L07).toBeLessThan(0.03);
  });

  it('HAG107G og HAG103G fylgja kvótum lokaprófsins', () => {
    const sh = examShares(byId.hag107g), q = byId.hag107g.examFormats[0].pick.quota;
    const tot = Object.values(q).reduce((a, b) => a + b, 0);
    expect(sh.fe).toBeCloseTo(q.fe / tot, 2);
    expect(examShares(byId.hag103g).pen).toBeGreaterThan(examShares(byId.hag103g).frb * 3);
  });
});

describe('flokkun dæma', () => {
  for (const [id, m] of Object.entries(IMPORTANCE)) {
    const c = byId[id];
    it(`${id}: öll auðkenni til, gild stig, ekkert spjald flokkað`, () => {
      const items = new Map(c.items.map(i => [i.id, i])), gens = new Set(c.gens.map(g => g.id));
      for (const [k, [tier]] of Object.entries(m)) {
        expect(items.has(k) || gens.has(k), k).toBe(true);
        expect(Object.keys(TIERS)).toContain(tier);
        if (items.has(k)) expect(items.get(k).type).not.toBe('card');
      }
    });
    it(`${id}: gömul prófdæmi eru kjarni; minnst 30% kjarni og hver flokkur sem gömlu prófin spyrja oft um á fleiri kjarnadæmi`, () => {
      const es = entriesOf(c).filter(e => e.type !== 'card');
      expect(es.filter(e => e.source === 'old').every(e => tierOf(c, e) === 'kjarni')).toBe(true);
      expect(es.filter(e => tierOf(c, e) === 'kjarni').length / es.length).toBeGreaterThan(0.3);
      // flokkur með minnst þrjú gömul prófdæmi á líka ný dæmi sem líkjast þeim (í 103G á kre aðeins eitt, fyrstu markaðsbóluna)
      for (const t of c.topics.filter(x => !x.review && es.filter(e => e.topic === x.id && e.source === 'old').length >= 3))
        expect(es.some(e => e.topic === t.id && e.source !== 'old' && tierOf(c, e) === 'kjarni'), t.id).toBe(true);
    });
  }

  it('HAG108G: dæmi bera tilvísun í prófdæmið; rafall á stigi les flokkun rafalsins', () => {
    expect(importanceOf(c8, { key: 'L06-hv-2', source: 'sheet', type: 'num' })).toEqual({ tier: 'kjarni', ref: 'dæmi 7' });
    expect(importanceOf(c8, { key: 'g-welch@3', source: 'gen', type: 'gen' })).toEqual({ tier: 'kjarni', ref: 'dæmi 10' });
    expect(tierOf(c8, { key: 'L01-gl-11', source: 'slides', type: 'mc' })).toBe('jadar');   // Monty Hall
    expect(tierOf(c8, { key: 'L02-gl-1', source: 'slides', type: 'num' })).toBe('grunnur');   // ekki í skránni
    expect(importanceOf(c8, { key: 'x', type: 'card' })).toBe(null);
  });
});

describe('vegið úrtak á Æfingu', () => {
  const es = entriesOf(c8).filter(e => e.type !== 'card');

  it('allir flokkar: hlutdeild flokka í 20.000 dráttum innan ±2% af vægi á prófinu', () => {
    const S = fresh(), w = importanceWeight(c8, es), sh = examShares(c8), n = {};
    for (let i = 0; i < 20000; i++) { const e = weightedPick(es, [], S, rnd, w); n[e.topic] = (n[e.topic] || 0) + 1; }
    for (const t of c8.topics) expect(Math.abs(n[t.id] / 20000 - sh[t.id]), t.id).toBeLessThan(0.02);
  });

  it('innan flokks kemur kjarni 12 sinnum oftar en jaðar; framvindan vegur áfram', () => {
    const S = fresh(), w = importanceWeight(c8, es);
    const k = es.find(e => e.topic === 'L05' && tierOf(c8, e) === 'kjarni' && e.kind === 'item');
    const j = es.find(e => e.topic === 'L05' && tierOf(c8, e) === 'jadar' && e.kind === 'item');
    expect(w(k, S) / w(j, S)).toBeCloseTo(12);
    recordAnswer(S, k.gid, 1); recordAnswer(S, k.gid, 1);   // náð tvisvar í röð: vægið lækkar
    expect(w(k, S)).toBeLessThan(importanceWeight(c8, es)(k, fresh()));
  });

  it('veikustu flokkarnir: mikið vægi og 60% rétt kemur á undan litlu vægi og 50% rétt', () => {
    const S = fresh();
    const hit = (t, ok, n) => es.filter(e => e.topic === t && e.kind === 'item').slice(0, n).forEach((e, i) => recordAnswer(S, e.gid, i < ok ? 1 : 0));
    for (const t of c8.topics) hit(t.id, 9, 10);   // allir 90%
    hit('L09b', 6, 10); hit('L02', 5, 10);
    expect(weakest(c8, S, 2)).toEqual(['L09b', 'L02']);
  });
});

describe('merki á spjaldinu', () => {
  it('kjarni og jaðar fá merki, undirstaða og gömul prófdæmi ekki', () => {
    const meta = key => itemMeta(c8, instantiate(c8, entriesOf(c8).find(e => e.key === key)));
    expect(meta('L06-hv-2')).toContain('Eins og á prófi · dæmi 7');
    expect(meta('L01-gl-11')).toContain('Sjaldan á prófi');
    expect(meta('L02-gl-1')).not.toContain('tag imp');
    expect(meta('D24-7')).not.toContain('tag imp');
    expect(itemMeta(byId.hag103g, instantiate(byId.hag103g, entriesOf(byId.hag103g)[0]))).not.toContain('tag imp');
  });
});
