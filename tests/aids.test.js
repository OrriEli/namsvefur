// Formúlublaðið við hliðina á dæmunum (src/courses/aids, src/views/aids.js).

import { describe, it, expect } from 'vitest';
import { byId, courses } from './helpers.js';
import { withAids, aidsClick, aidsKey, hasAids } from '../src/views/aids.js';
import { fresh } from '../src/store/store.js';

describe('formúlublaðið við hliðina á dæmunum', () => {
  it('aðeins HAG103G, HAG108G og HAG106G; kaflarnir sem flipar vísa í eru til á Blaðinu', () => {
    expect(courses.filter(hasAids).map(c => c.id).sort()).toEqual(['hag103g', 'hag106g', 'hag108g']);
    for (const c of courses.filter(hasAids)) for (const t of c.aids.tabs) {
      if (t.section) expect(c.sheet.sections.some(s => s.id === t.section), t.section).toBe(true);
      if (t.page !== undefined) expect(!!c.sheet.a4).toBe(true);
    }
  });

  it('lokað: dæmið óbreytt; T opnar, flipar skipta, Esc lokar', () => {
    const c = byId.hag108g, S = fresh();
    let n = 0; const redraw = () => n++;
    const key = k => aidsKey({ key: k, preventDefault() {} }, c, redraw);
    expect(withAids(c, S, '<p>dæmi</p>')).not.toContain('id="aids"');
    expect(key('t')).toBe(true);
    let html = withAids(c, S, '<p>dæmi</p>');
    expect(html).toContain('<p>dæmi</p>');
    expect(html).toContain('Formúlublað og töflur');
    expect(html).toContain('Þitt blað');
    expect(html).toMatch(/<img src="[^"]*hag108g-blad-1[^"]*\.png"/);
    expect(html).toContain('alt="Formúlublað HAG108G, bls. 2"');
    expect(html).toContain('data-zoom="in"');
    const click = sel => aidsClick({ target: { closest: s => (s === sel ? { dataset: { aidTab: 'F' } } : null) } }, c, redraw);
    expect(click('[data-aid-tab]')).toBe(true);
    html = withAids(c, S, '');
    expect(html).toContain('F-dreifing');
    expect(key('Escape')).toBe(true);
    expect(withAids(c, S, '')).not.toContain('id="aids"');
    expect(key('x')).toBe(false);
    expect(n).toBe(3);
  });

  it('þysjað inn í myndasíðurnar: haldið innan marka og prósentan uppfærð', async () => {
    const { zoomTo } = await import('../src/views/aids.js');
    const pages = { style: {} }, pct = { textContent: '' };
    const b = { scrollLeft: 0, scrollTop: 100, getBoundingClientRect: () => ({ left: 0, top: 0, width: 400, height: 300 }),
      querySelector: () => pages, closest: () => ({ querySelector: () => pct }) };
    const u = { zoom: 1 };
    zoomTo(b, u, 2);
    expect(u.zoom).toBe(2);
    expect(pages.style.width).toBe('200%');
    expect(pct.textContent).toBe('200%');
    expect(b.scrollLeft).toBe(200);          // miðjan helst á sama stað
    expect(b.scrollTop).toBe(350);
    zoomTo(b, u, 99); expect(u.zoom).toBe(5);
    zoomTo(b, u, 0.1); expect(u.zoom).toBe(1);
  });

  it('HAG106G opnar á PDF-blaðinu: báðar síður og þysjun', () => {
    const c = byId.hag106g;
    aidsKey({ key: 'T', preventDefault() {} }, c, () => {});
    const h = withAids(c, fresh(), '');
    expect(h).toMatch(/<img src="[^"]*hag106g-blad-1[^"]*\.png"/);
    expect(h).toMatch(/<img src="[^"]*hag106g-blad-2[^"]*\.png"/);
    expect(h).toContain('alt="Formúlublað HAG106G, bls. 2"');
    expect(h).toContain('data-zoom="in"');
    expect(h).toContain('data-aid-tab="p0"');
    aidsKey({ key: 'Escape', preventDefault() {} }, c, () => {});
  });

  it('HAG106G sýnir eigið blað: falinn kafli sést ekki í spjaldinu', () => {
    const c = byId.hag106g, S = fresh();
    aidsKey({ key: 'T', preventDefault() {} }, c, () => {});
    aidsClick({ target: { closest: s => (s === '[data-aid-tab]' ? { dataset: { aidTab: 'p0' } } : null) } }, c, () => {});
    expect(withAids(c, S, '')).toContain('Bankar (3.8)');
    S.settings.sheet.hag106g = { hide: ['F3 Bankar (3.8)'], side: {}, notes: [], ts: 5 };
    expect(withAids(c, S, '')).not.toContain('Bankar (3.8)');
    aidsKey({ key: 'Escape', preventDefault() {} }, c, () => {});
  });

  it('fög án blaðs fá dæmið óbreytt og engan hnapp', () => {
    const c = byId.hag107g;
    expect(withAids(c, fresh(), '<p>x</p>')).toBe('<p>x</p>');
    expect(aidsKey({ key: 't', preventDefault() {} }, c, () => {})).toBe(false);
  });
});
