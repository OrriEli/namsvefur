// Greiningin „Hvaða leið?“ (engine/greining.js, views/greining.js, 8. des. 2026): spurning án valkosta, val á milli
// fjögurra leiða (helst úr sama flokki), 15 í umferð og samantekt á því sem ruglaðist.

import { describe, it, expect, beforeAll } from 'vitest';
import { byId } from './helpers.js';
import { fresh } from '../src/store/store.js';
import { kindsOf } from '../src/engine/kinds.js';
import { drillQuestion, distractors, drillKinds } from '../src/engine/greining.js';
import { render as leidir } from '../src/views/leidir.js';
import { ROUND } from '../src/views/greining.js';

beforeAll(() => {
  globalThis.document ??= { documentElement: { hasAttribute: () => true, toggleAttribute() {} }, querySelector: () => null };
  globalThis.window ??= { innerWidth: 1200, innerHeight: 800, scrollTo() {} };
});

const c = byId.hag106g;
const seeded = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(11);
const mkEl = () => ({ innerHTML: '', querySelector: () => null, querySelectorAll: () => [] });

describe('greining: hvaða leið?', () => {
  it('fjórar ólíkar leiðir, rétta með, tvær úr sama flokki ef til eru', () => {
    for (let i = 0; i < 200; i++) {
      const q = drillQuestion(c, null, [], seeded);
      expect(q.opts.length).toBe(4);
      expect(new Set(q.opts).size).toBe(4);
      expect(q.opts).toContain(q.kind);
      expect(q.e.type).not.toBe('card');
      const same = q.opts.filter(k => k !== q.kind && k.topic === q.kind.topic).length;
      expect(same).toBe(Math.min(2, kindsOf(c, q.kind.topic).length - 1));
    }
    expect(distractors(c, kindsOf(c, 'F1')[0], seeded).length).toBe(3);
  });

  it('allar tegundir koma fyrir og sama tegund kemur ekki tvisvar í röð', () => {
    const seen = new Set(), recent = [];
    for (let i = 0; i < 600; i++) {
      const q = drillQuestion(c, null, recent, seeded);
      expect(recent.slice(-2)).not.toContain(q.kind.id);
      recent.push(q.kind.id); seen.add(q.kind.id);
    }
    expect(seen.size).toBe(kindsOf(c).length);
    expect([...drillKinds(c, new Set(['F9'])).keys()].every(k => k.topic === 'F9')).toBe(true);
  });

  it('umferð: val sýnir leiðina; eftir 15 kemur samantekt með því sem ruglaðist', () => {
    const el = mkEl(), S = fresh();
    const R = leidir({ el, course: c, store: { state: S, save() {} }, query: new URLSearchParams('d=1') });
    expect(el.innerHTML).toContain('Hvaða leið?');
    expect(el.innerHTML.match(/data-dk="/g).length).toBe(4);
    const key = k => R.onKey({ key: k, target: { tagName: 'BODY' }, preventDefault() {} });
    for (let i = 0; i < ROUND; i++) {
      // kostir 1–4 til skiptis; eftir val sést leiðin
      key(String(1 + (i % 4)));
      expect(el.innerHTML).toContain('class="way"');
      key('Enter');
    }
    expect(el.innerHTML).toMatch(/\d+ af 15 rétt/);
    key('Enter');   // ný umferð
    expect(el.innerHTML).toContain('1 af 15');
  });
});

describe('Rétta formúlan', () => {
  it('30 formúlur, hver með þrjár ólíkar rangar útgáfur, skýringu, kafla á blaðinu og tegund', async () => {
    const { FORMULAS } = await import('../src/courses/kinds/hag106g-formulur.js');
    const katex = (await import('katex')).default;
    const { SPOTS } = await import('../src/courses/kinds/hag106g-leidir.js');
    expect(FORMULAS.length).toBeGreaterThanOrEqual(30);
    for (const f of FORMULAS) {
      const all = [f.right, ...f.wrong.map(w => w.tex)];
      expect(new Set(all).size, f.name).toBe(4);
      for (const t of all) expect(() => katex.renderToString(t, { throwOnError: true }), `${f.name}: ${t}`).not.toThrow();
      for (const w of f.wrong) expect(w.why.length, f.name).toBeGreaterThan(8);
      expect(SPOTS[f.spot], f.name).toBeTruthy();
      expect(c.kinds.groups.some(g => g.id === f.kind), f.name).toBe(true);
    }
  });

  it('umferð: 12 formúlur; röng útgáfa sýnir skýringuna; samantekt í lokin', () => {
    const el = mkEl();
    const R = leidir({ el, course: c, store: { state: fresh(), save() {} }, query: new URLSearchParams('d=2') });
    expect(el.innerHTML).toContain('Rétta formúlan');
    expect(el.innerHTML.match(/data-fo="/g).length).toBe(4);
    const key = k => R.onKey({ key: k, target: { tagName: 'BODY' }, preventDefault() {} });
    for (let i = 0; i < 12; i++) { key('1'); expect(el.innerHTML).toContain('class="expl"'); key('Enter'); }
    expect(el.innerHTML).toMatch(/\d+ af 12 rétt/);
  });
});
