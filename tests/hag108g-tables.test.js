// HAG108G: formúlublaðið og töflurnar sem fylgja lokaprófinu (Φ, χ², t, F 5% og 1%).

import { describe, it, expect } from 'vitest';
import { byId } from './helpers.js';
import { validateItem } from '../src/schema.js';
import { T_TABLE, CHI_UPPER, CHI_LOWER, F05, F01, tCrit, fCrit, chiCrit } from '../src/courses/tables/sbe.js';

const c = byId.hag108g;
const step = (id, h) => c.items.find(i => i.id === id).steps.find(s => s.h.startsWith(h)).body;

describe('töflur prófsins', () => {
  it('sömu raðir og á prófinu', () => {
    expect(T_TABLE.map(r => r[0]).slice(-4)).toEqual([40, 60, 100, Infinity]);
    expect(T_TABLE.every(r => r.length === 7)).toBe(true);
    expect([CHI_UPPER.length, CHI_LOWER.length]).toEqual([37, 37]);
    for (const T of [F05, F01]) { expect(T).toHaveLength(33); expect(T.every(r => r.length === 21)).toBe(true); }
  });

  it('þekkt gildi úr töflunum', () => {
    expect(tCrit(10, 0.10).v).toBe(1.372);
    expect(tCrit(44, 0.025)).toEqual({ v: 2.021, df: 40 });
    expect(chiCrit(10, 0.10).v).toBe(15.987);
    expect(chiCrit(10, 0.90).v).toBe(4.865);
    expect(fCrit(3, 7, 0.05).v).toBe(4.347);
    expect(fCrit(27, 19, 0.05)).toEqual({ v: 2.155, nu1: 20, nu2: 19 });
    expect(fCrit(10, 20, 0.01).v).toBe(3.368);
    expect(() => fCrit(5, 5, 0.10)).toThrow();
  });
});

describe('Blaðið og gömlu prófin fylgja töflunum', () => {
  it('kafli A um formúlublaðið kemur á eftir sniði prófsins; F-tafla á eftir χ²', () => {
    const ids = c.sheet.sections.map(s => s.id);
    expect(ids.slice(0, 2)).toEqual(['hag108g-P', 'hag108g-A']);
    expect(ids.indexOf('hag108g-F')).toBe(ids.indexOf('hag108g-χ²') + 1);
    const A = c.sheet.sections[1].html;
    expect(A).toContain('Engin væntigildi, dreifnir, öryggisbil eða prófstærðir');
    expect(A).toContain('Kunna utanbókar');
    expect(c.sheet.head).not.toContain('Óstaðfest hvort formúlublaðið');
    expect(c.examInfo.callout).not.toContain('Hvort formúlublaðið er eigið');
  });

  it('t-taflan hefur 0,001-dálkinn og χ²-töflurnar gefa efri hala eins og á prófinu', () => {
    const t = c.sheet.sections.find(s => s.id === 'hag108g-t').html, x = c.sheet.sections.find(s => s.id === 'hag108g-χ²').html;
    expect(t).toContain('318,313'); expect(t).toContain('<th>100</th>');
    expect(x).toContain('15,987'); expect(x).toContain('4,865'); expect(x).toContain('P(χ² &gt; gildið) = α');
    expect(c.sheet.sections.find(s => s.id === 'hag108g-F').html).toContain('4,347');
  });

  it('lausnir gömlu prófanna nota aðeins gildi sem eru í töflunum', () => {
    expect(step('J25-10', 'c)')).toContain('F_{18,22;\\,0{,}05}=2{,}098');
    expect(step('D24-10', 'c)')).toContain('F_{20,19;\\,0{,}05}=2{,}155');
    expect(step('D24-10', 'b)')).toContain('t_{40;\\,0{,}025}=2{,}021');
    expect(step('J25-10', 'b)')).toContain('t_{29;\\,0{,}025}=2{,}045');
    expect(step('D25-6', 'b)')).toContain('0{,}0918');
    expect(step('J26-6', 'c)')).toContain('0{,}3783');
  });
});

describe('rafalar með töflum prófsins', () => {
  const g = id => c.gens.find(x => x.id === id);

  it('F-próf (stig 2): gild fjölvalsdæmi, gagnrýnigildi úr 5%- eða 1%-töflunni', () => {
    const vals = new Set([...F05, ...F01].flatMap(r => r.slice(1)).map(v => v.toFixed(3).replace('.', ',')));
    for (let i = 0; i < 200; i++) {
      const o = g('g-ftest').f(2);
      expect(validateItem(o, { generated: true })).toEqual([]);
      expect(new Set(o.o).size).toBe(5);
      const m = o.e.match(/F_\{\d+,\d+;\\,0\{,\}0[15]\}=(\d+)\{,\}(\d+)/);
      expect(vals.has(`${m[1]},${m[2]}`)).toBe(true);
    }
  });

  it('t-próf (stig 2): frígráður gefna t-gildisins eru alltaf röð í t-töflunni', () => {
    const rows = new Set(T_TABLE.map(r => r[0]));
    for (let i = 0; i < 100; i++) expect(rows.has(+g('g-ttest').f(2).q.match(/t_\{(\d+),/)[1])).toBe(true);
  });

  it('hin stigin halda gömlu rafölunum', () => {
    expect(g('g-ftest').f(1).type).toBe('num');
    expect(g('g-ttest').f(1).type).toBe('num');
  });
});

describe('lausnir í skrefum eins og í HAG101G', () => {
  const item = id => c.items.find(i => i.id === id);
  const g = id => c.gens.find(x => x.id === id);

  it('tölusvör með tveimur eða fleiri reikniskrefum verða skrifleg; eitt skref helst tölusvar', () => {
    const it = item('L05-hv-1');
    expect([it.type, it.stepped]).toEqual(['steps', true]);
    expect(it.steps.map(s => s.h)).toEqual(['Dreifni: \\(\\mathrm{Var}[X]\\)', 'Staðalfrávik: \\(SD\\)']);
    expect(it.steps.at(-1).body).toContain('<b>Svar:</b> 1,1547');
    expect(item('L09-hv-2').type).toBe('num');
    expect(c.items.filter(i => i.stepped).length).toBeGreaterThan(60);
    expect(c.items.filter(i => i.r && i.stepped)).toEqual([]);
  });

  it('rafalar: reikningur í skrefum, R-stig og stök skref haldast tölusvör', () => {
    const o = g('g-clt').f(2);
    expect([o.type, o.steps.map(s => s.h.split(':')[0])]).toEqual(['steps', ['Dreifing', 'Staðla', 'Líkurnar']]);
    expect(o.q).toContain('Notaðu töflurnar á Blaðinu');
    expect(g('g-ttest').f(3).type).toBe('num');
    expect(g('g-clt').f(1).type).toBe('num');
  });

  it('fyrirsagnir gefa ekki útreikninginn upp og öll dæmin eru gild', () => {
    for (let k = 0; k < 3; k++) for (const x of c.gens) for (const l of [1, 2, 3]) {
      const o = x.f(l);
      expect(validateItem(o, { generated: true })).toEqual([]);
      if (o.stepped) for (const s of o.steps) { const m = s.h.match(/\\\((.*)\\\)$/); if (m) expect(/[A-Za-z]/.test(m[1].replace(/\\(frac|dfrac|tfrac|cdot|sqrt|left|right|times|quad|,|;)/g, ''))).toBe(true); }
    }
  });
});
