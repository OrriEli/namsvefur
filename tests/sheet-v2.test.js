// Nýja formúlublaðið í HAG106G (courses/sheets/hag106g-v2.js, 8. des. 2026): tvær A4-hliðir á sama sniði og blað
// Orra, val á útgáfu á Blaðinu, PDF til að prenta og myndaflipi í spjaldinu þar sem „Sjá á blaðinu“ virkar.

import { describe, it, expect, beforeAll } from 'vitest';
import { byId } from './helpers.js';
import { fresh } from '../src/store/store.js';
import { boxesOf } from '../src/engine/a4sheet.js';
import { wayOf, kindsOf } from '../src/engine/kinds.js';
import { SPOTS_V2 } from '../src/courses/sheets/hag106g-v2.js';
import { render as sheet } from '../src/views/sheet.js';
import { withAids, showSpot, closeAids, preferPages } from '../src/views/aids.js';

beforeAll(() => {
  globalThis.document ??= { documentElement: { hasAttribute: () => true, toggleAttribute() {} }, querySelector: () => null };
  globalThis.window ??= { innerWidth: 1200, innerHeight: 800, scrollTo() {} };
  globalThis.requestAnimationFrame ??= () => 0;
});

const c = byId.hag106g;
const mkEl = () => ({ innerHTML: '', querySelector: () => null, querySelectorAll: () => [] });

describe('nýja formúlublaðið (HAG106G)', () => {
  it('tvær hliðir; allt sem var á blaði Orra er með, auk nýju kaflanna og línanna', () => {
    const alt = c.sheet.a4.alt;
    const pages = boxesOf(alt.html);
    expect(pages.length).toBe(2);
    const heads = pages.flatMap(p => p.boxes.map(b => b.id));
    for (const h of ['Markaðsvextir', 'Fisher og verðtrygging', 'Jafngreiðslur', 'Hlutabréf (DDM)', 'Gírun og veðkall', 'Arðsemismat', 'Fjármagnskostnaður', 'Gildrur'])
      expect(heads.some(x => x.endsWith(h)), h).toBe(true);
    for (const h of ['Hvaða leið?', 'Á prófinu', 'Sjálfspróf', 'Casio og tákn']) expect(heads.some(x => x.endsWith(h)), h).toBe(true);
    const text = alt.html.replace(/<span class="katex">[\s\S]*?<\/span>/g, ' ');
    for (const w of ['Meðalverðbólga', 'Jafnar afborganir', 'Innbyggður g', 'D/E úr vægi', 'Skurðpunktur', 'Raunvirði']) expect(text, w).toContain(w);
    expect(alt.pdf).toMatch(/\.pdf/);
  });

  it('kaflarnir á prentaða blaðinu: innan síðnanna, skarast ekki, og allar leiðir með kafla finna hann', () => {
    const tab = c.aids.tabs.find(t => t.id === 'nytt');
    for (const [k, s] of Object.entries(SPOTS_V2)) {
      const [x0, y0, x1, y1] = s.box;
      expect(x0 >= 0 && y0 >= 0 && x1 <= tab.w && y1 <= tab.h && x1 > x0 && y1 > y0, k).toBe(true);
    }
    const all = Object.entries(SPOTS_V2);
    for (const [a, s] of all) for (const [b, t] of all) {
      if (a >= b || s.page !== t.page) continue;
      expect(Math.min(s.box[2], t.box[2]) > Math.max(s.box[0], t.box[0]) && Math.min(s.box[3], t.box[3]) > Math.max(s.box[1], t.box[1]), `${a}/${b}`).toBe(false);
    }
    for (const k of kindsOf(c)) { const w = wayOf(c, k.id); if (w.spot) expect(SPOTS_V2[w.spot], `${k.id} → ${w.spot}`).toBeTruthy(); }
  });

  it('Blaðið: ?a4=nytt sýnir nýja blaðið með PDF; „Þitt blað“ er áfram til og því má breyta', () => {
    const el = mkEl(), S = fresh();
    sheet({ el, course: c, query: new URLSearchParams('a4=nytt'), go() {}, store: { state: S, save() {} } });
    expect(el.innerHTML).toContain('a4v2');
    expect(el.innerHTML).toContain('data-a4v="alt" aria-pressed="true"');
    expect(el.innerHTML).toContain('Sækja PDF');
    expect(el.innerHTML).not.toContain('data-act="a4edit"');
    sheet({ el, course: c, query: new URLSearchParams('a4=mitt'), go() {}, store: { state: S, save() {} } });
    expect(el.innerHTML).not.toContain('a4v2');
    expect(el.innerHTML).toContain('data-act="a4edit"');
  });

  it('„Sjá á blaðinu“ notar blaðið sem var valið', () => {
    preferPages(c, 'nytt');
    showSpot(c, 'fi');
    expect(withAids(c, fresh(), '')).toContain('data-aid-tab="nytt" aria-pressed="true"');
    preferPages(c, 'pdf');
    showSpot(c, 'fi');
    expect(withAids(c, fresh(), '')).toContain('data-aid-tab="pdf" aria-pressed="true"');
    closeAids(c);
  });
});
