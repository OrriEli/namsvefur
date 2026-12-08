// Leiðir að svarinu í HAG106G (kinds/hag106g-leidir.js, views/leidir.js, views/ways.js, 8. des. 2026): lausnaleið
// fyrir hverja tegund, „Sjá á blaðinu“ sem opnar útprentaða blaðið við kaflann og leiðin undir skýringunni á Æfingu.

import { describe, it, expect, beforeAll } from 'vitest';
import { byId } from './helpers.js';
import { fresh } from '../src/store/store.js';
import { kindsOf, wayOf, spotOf } from '../src/engine/kinds.js';
import { SPOTS } from '../src/courses/kinds/hag106g-leidir.js';
import { render as leidir } from '../src/views/leidir.js';
import { render as practice } from '../src/views/practice.js';
import { withAids, showSpot, closeAids } from '../src/views/aids.js';

beforeAll(() => {
  globalThis.document ??= { documentElement: { hasAttribute: () => true, toggleAttribute() {} }, querySelector: () => null };
  globalThis.window ??= { innerWidth: 1200, innerHeight: 800, scrollTo() {} };
  globalThis.history ??= { replaceState() {} };
});

const c = byId.hag106g;
const mkEl = () => ({ innerHTML: '', querySelector: () => null, querySelectorAll: () => [] });

describe('leiðir að svarinu (HAG106G)', () => {
  it('hver tegund hefur leið: kennimerki, minnst tvö skref og kafla á blaðinu sem er til', () => {
    for (const k of kindsOf(c)) {
      const w = wayOf(c, k.id);
      expect(w, k.id).toBeTruthy();
      expect(w.cue.length, k.id).toBeGreaterThan(20);
      expect(w.steps.length, k.id).toBeGreaterThanOrEqual(2);
      if (w.spot) expect(spotOf(c, w.spot), `${k.id} → ${w.spot}`).toBeTruthy();
    }
    expect(Object.keys(c.kinds.ways).sort()).toEqual(kindsOf(c).map(k => k.id).sort());
    expect(kindsOf(c).filter(k => wayOf(c, k.id).spot).length).toBeGreaterThanOrEqual(30);
    expect(wayOf(byId.hag107g, 'f3-fisher')).toBe(null);
  });

  it('kaflarnir eru innan síðnanna og skarast ekki á sömu síðu', () => {
    const tab = c.aids.tabs.find(t => t.id === 'pdf');
    const all = Object.entries(SPOTS);
    for (const [k, s] of all) {
      const [x0, y0, x1, y1] = s.box;
      expect(x0 >= 0 && y0 >= 0 && x1 <= tab.w && y1 <= tab.h && x1 > x0 && y1 > y0, k).toBe(true);
      expect(s.page < tab.pages.length, k).toBe(true);
    }
    for (const [a, s] of all) for (const [b, t] of all) {
      if (a >= b || s.page !== t.page) continue;
      const ov = Math.min(s.box[2], t.box[2]) > Math.max(s.box[0], t.box[0]) && Math.min(s.box[3], t.box[3]) > Math.max(s.box[1], t.box[1]);
      expect(ov, `${a} og ${b}`).toBe(false);
    }
  });

  it('„Sjá á blaðinu“ opnar PDF-flipann og rammar kaflann inn', () => {
    expect(showSpot(c, 'fi')).toBe(true);
    const h = withAids(c, fresh(), '<p>dæmi</p>');
    expect(h).toContain('class="zspot"');
    expect(h).toContain('data-aid-tab="pdf" aria-pressed="true"');
    expect(showSpot(c, 'nei')).toBe(false);
    closeAids(c);
  });

  it('flipinn sýnir allar leiðirnar; „Æfa“ opnar tegundina á Æfingu', () => {
    const el = mkEl(), go = [];
    leidir({ el, course: c, store: { state: fresh(), save() {} }, query: new URLSearchParams(''), go: u => go.push(u) });
    expect(el.innerHTML.match(/class="panel waycard"/g).length).toBe(kindsOf(c).length);
    expect(el.innerHTML).toContain('data-spot="fi"');
    expect(el.innerHTML).toContain('Fisher, verðtrygging og verðbólguvæntingar');
    el.onclick({ target: { closest: s => (s === '[data-act="aefa"]' ? { dataset: { t: 'F3', y: 'f3-fisher', g: 'r' } } : null) } });
    expect(go).toEqual(['#/fag/hag106g/aefing?m=pick&t=F3&y=f3-fisher&g=r']);
  });

  it('á Æfingu birtist leiðin undir skýringunni, opin eftir rangt svar', () => {
    const S = fresh(); S.settings.prefs.confidence = false;
    const el = mkEl();
    practice({ el, course: c, store: { state: S, save() {} }, query: new URLSearchParams('m=pick&t=F3&y=f3-fisher&g=s') });
    expect(el.innerHTML).not.toContain('class="wayd"');
    // dæmi með valkostum (ekki spjald); sleppt þar til eitt kemur
    const opts = () => [...el.innerHTML.matchAll(/data-i="(\d)"[^>]*><span class="k">.<\/span><span>(.*?)<\/span>/g)];
    for (let k = 0; k < 30 && !opts().length; k++) el.onclick({ target: { closest: s => (s === '[data-act]' ? { dataset: { act: 'skip' } } : null) } });
    const it = c.items.find(i => i.type === 'mc' && el.innerHTML.includes(i.q));
    const idx = opts().find(m => m[2] !== it.o[it.a])[1];
    el.onclick({ target: { closest: s => (s === '.opt' ? { dataset: { i: idx } } : s === '#qc' ? {} : null) } });
    expect(el.innerHTML).toContain('<details class="wayd" open>');
    expect(el.innerHTML).toContain('Fisher, verðtrygging og verðbólguvæntingar');
    expect(el.innerHTML).toContain('data-spot="fi"');
    expect(el.innerHTML).toContain('#/fag/hag106g/leidir?y=f3-fisher');
  });
});
