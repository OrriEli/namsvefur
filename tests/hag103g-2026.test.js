// HAG103G eftir „Skipulagi lokaprófs 2026“ (updates/hag103g.js, figures/hag103g.js): skipting eftir efni,
// MT34 ekki til prófs, myndir með um þriðjungi spurninga og dæmin sem bættust við.

import { describe, it, expect } from 'vitest';
import { byId } from './helpers.js';
import { examShares } from '../src/engine/importance.js';
import { readiness } from '../src/engine/readiness.js';
import { EXTRA103, FIGS103, IMG103 } from '../src/courses/figures/hag103g.js';

const c = byId.hag103g;
const quota = c.examFormats.find(f => f.id === 'mix').pick.quota;
const pct = ts => ts.reduce((s, t) => s + (quota[t] || 0), 0) * 2;   // 50 spurningar, 2% hver

describe('HAG103G: skipulag lokaprófs 2026', () => {
  it('50 spurningar og hver efnisþáttur innan bilsins í skipulaginu', () => {
    expect(Object.values(quota).reduce((a, b) => a + b, 0)).toBe(50);
    const bands = [
      [['rei', 'gru'], 6, 10], [['vox'], 6, 10], [['ojo'], 4, 6], [['vin'], 6, 10], [['pen', 'spa'], 16, 18],
      [['vid', 'opi'], 16, 18], [['key'], 6, 10], [['asd', 'hag', 'frb', 'kre'], 16, 18], [['phi'], 6, 10], [['evr'], 4, 6]
    ];
    for (const [ts, lo, hi] of bands) { const p = pct(ts); expect(p >= lo && p <= hi, `${ts}: ${p}%`).toBe(true); }
  });

  it('MT34 (umh) er ekki til prófs: ekkert vægi, ekki í matinu, ekki í prófsniðum', () => {
    expect(c.topics.find(t => t.id === 'umh').off).toBe(true);
    expect(examShares(c).umh).toBe(0);
    expect(quota.umh).toBeUndefined();
    const R = readiness(c, { items: {}, exams: {}, hist: [], sessions: [], settings: {} }, { now: Date.UTC(2026, 11, 5) });
    expect(R.topics.some(x => x.t === 'umh')).toBe(false);
    expect(R.topics.some(x => x.t === 'gru')).toBe(true);   // grunnhugtök (MT1–2) eru til prófs
  });

  it('mynd fylgir um þriðjungi spurninga (á prófunum 2024–25: 18 og 16 af 50)', () => {
    const fig = c.items.filter(i => /^<figure class="qfig">/.test(i.q)).length;
    expect(fig / c.items.length).toBeGreaterThan(0.27);
    expect(fig / c.items.length).toBeLessThan(0.4);
  });

  it('allar myndir eru til og hver vísar í dæmi sem er til', () => {
    const ids = new Set(c.items.map(i => i.id));
    for (const [id, k] of Object.entries(FIGS103)) { expect(ids.has(id), id).toBe(true); expect(IMG103[k], k).toBeTruthy(); }
    for (const g of EXTRA103) {
      expect(ids.has(g.after), g.after).toBe(true);
      for (const q of g.items) if (q.fig) expect(IMG103[q.fig] || q.fig === 'lorenz', `${q.id}: ${q.fig}`).toBeTruthy();
    }
  });

  it('nýju dæmin: fimm kostir eins og á prófinu, rétt svar til, dæmi úr prófum eru „old“', () => {
    for (const g of EXTRA103) for (const q of g.items) {
      const it = c.items.find(i => i.id === q.id);
      expect(it.o, q.id).toHaveLength(5);
      expect(it.a >= 0 && it.a < 5, q.id).toBe(true);
      expect(it.source, q.id).toBe(/^[LH]2\d-/.test(q.id) ? 'old' : 'new');
    }
  });

  it('gömlu prófin í réttri röð með dæmunum sem vantaði', () => {
    const l25 = c.examFormats.find(f => f.id === 'l25').pick.ids;
    expect(l25).toContain('L25-26'); expect(l25).toContain('L25-47');
    expect(l25.indexOf('L25-6')).toBe(l25.indexOf('L25-5') + 1);
  });
});
