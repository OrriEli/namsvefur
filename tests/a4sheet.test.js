// Eigið A4-formúlublað í HAG106G (src/engine/a4sheet.js): brotið upp, sett saman aftur eftir vali og sameinað í afriti.

import { describe, it, expect } from 'vitest';
import { byId } from './helpers.js';
import { boxesOf, buildA4, isCustom, children } from '../src/engine/a4sheet.js';
import { mergeStates } from '../src/store/backup.js';
import { fresh } from '../src/store/store.js';

const html = byId.hag106g.sheet.a4.html;
const count = s => (s.match(/class="a4b/g) || []).length;
const sideOf = (out, id) => boxesOf(out).find(p => p.boxes.some(b => b.id === id)).side;

describe('A4-blaðið brotið upp', () => {
  it('26 kaflar á tveimur hliðum, auðkenni eftir fyrirsögn, öll ólík', () => {
    const p = boxesOf(html);
    expect(p.map(x => x.boxes.length)).toEqual([14, 12]);
    const ids = p.flatMap(x => x.boxes.map(b => b.id));
    expect(new Set(ids).size).toBe(26);
    expect(ids).toContain('F3 Markaðsvextir');
    expect(p[0].boxes[1].lines.length).toBeGreaterThan(3);
  });

  it('óbreytt val skilar nákvæmlega upprunalega blaðinu', () => {
    expect(buildA4(html, {}).replace(/\s+/g, '')).toBe(html.replace(/\s+/g, ''));
    expect(isCustom({ hide: [], side: {}, notes: [] })).toBe(false);
  });

  it('children ræður við tómar einingar og sjálflokaða merkimiða', () => {
    expect(children('<p>a</p><br><svg><path d="x"/></svg> <div><div></div></div>')).toEqual(['<p>a</p>', '<br>', '<svg><path d="x"/></svg>', '<div><div></div></div>']);
  });
});

describe('eigin útgáfa', () => {
  it('falinn kafli og falin lína hverfa', () => {
    const lines = boxesOf(html)[0].boxes[1].lines.length;
    const out = buildA4(html, { hide: ['F4 Stök greiðsla', 'F3 Markaðsvextir#0'] });
    expect(count(out)).toBe(25);
    expect(out).not.toContain('Stök greiðsla');
    expect(boxesOf(out)[0].boxes.find(b => b.id === 'F3 Markaðsvextir').lines.length).toBe(lines - 1);
    expect(isCustom({ hide: ['F4 Stök greiðsla'] })).toBe(true);
  });

  it('kafli færður á hina hliðina lendir aftast þar', () => {
    const out = buildA4(html, { side: { 'F3 Markaðsvextir': 1 } });
    expect(sideOf(out, 'F3 Markaðsvextir')).toBe(1);
    expect(boxesOf(out)[1].boxes.at(-1).id).toBe('F3 Markaðsvextir');
    expect(count(out)).toBe(26);
  });

  it('„Mín atriði“ kemur á rétta hlið og texti er öruggur', () => {
    const out = buildA4(html, { notes: [{ side: 1, text: 'Gordon \\(P_0 = D_1/(r-g)\\) <b>' }, { side: 0, text: '  ' }] });
    const back = boxesOf(out)[1].boxes.at(-1);
    expect(back.id).toBe('✎ Mín atriði');
    expect(back.lines[0]).toContain('\\(P_0 = D_1/(r-g)\\) &lt;b&gt;');
    expect(boxesOf(out)[0].boxes.some(b => b.id.includes('Mín atriði'))).toBe(false);
  });

  it('auðkenni sem eru ekki lengur til eru hunsuð', () => {
    const out = buildA4(html, { hide: ['Ekki til', 'Ekki til#3'], side: { 'Ekki til': 0 } });
    expect(out.replace(/\s+/g, '')).toBe(html.replace(/\s+/g, ''));
  });

  it('breytingahamur sýnir falið dofið með stjórnhnöppum, merkið birtist í hausnum', () => {
    const out = buildA4(html, { hide: ['F4 Stök greiðsla'] }, { edit: true, mark: 'þín útgáfa' });
    expect(count(out)).toBe(26);
    expect(out).toContain('class="a4b off"');
    expect(out).toContain('data-a4-line="F3 Markaðsvextir#0"');
    expect(out).toContain('Formúlublað · þín útgáfa</b>');
  });
});

describe('afrit og innflutningur', () => {
  it('nýrri breyting á blaðinu ræður; blað sem vantar bætist við', () => {
    const a = fresh(), b = fresh();
    a.settings.sheet.hag106g = { hide: ['x'], side: {}, notes: [], ts: 10 };
    b.settings.sheet.hag106g = { hide: ['y'], side: {}, notes: [], ts: 20 };
    mergeStates(a, b);
    expect(a.settings.sheet.hag106g.hide).toEqual(['y']);
    const c = fresh(); delete c.settings.sheet;
    mergeStates(c, b);
    expect(c.settings.sheet.hag106g.ts).toBe(20);
  });
});
