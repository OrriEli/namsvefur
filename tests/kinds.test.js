// Tegundir dæma í HAG106G (src/courses/kinds/, engine/kinds.js, 7. des. 2026): hvert dæmi í einni tegund innan
// síns flokks, reikni/skilnings, síurnar „Tegund“ (?y=) og „Gerð“ (?g=) á Æfingu og staðan eftir tegundum á yfirlitinu.

import { describe, it, expect, beforeAll } from 'vitest';
import { byId } from './helpers.js';
import { fresh } from '../src/store/store.js';
import { entriesOf, inMode, modeOf } from '../src/engine/practice.js';
import { hasKinds, kindOf, kindsOf, isCalc } from '../src/engine/kinds.js';
import { render } from '../src/views/practice.js';
import { render as overview } from '../src/views/overview.js';

beforeAll(() => {
  globalThis.document ??= { documentElement: { hasAttribute: () => true, toggleAttribute() {} }, querySelector: () => null };
  globalThis.window ??= { innerWidth: 1200, innerHeight: 800, scrollTo() {} };
  globalThis.history ??= { replaceState() {} };
});

const c = byId.hag106g;
const mkEl = () => ({ innerHTML: '', querySelector: () => null, querySelectorAll: () => [] });
const click = (el, attr, val) => el.onclick({ target: { closest: s => (s.includes(`data-${attr}`) ? { dataset: { [attr]: val } } : null) } });
const act = (el, a) => el.onclick({ target: { closest: s => (s === '[data-act]' ? { dataset: { act: a } } : null) } });
const plain = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const potti = h => +(h.match(/(\d+) í pottinum/) || [])[1];
const pick = modeOf(c, 'pick');

describe('tegundir dæma í HAG106G', () => {
  it('hvert dæmi og hver rafall er í nákvæmlega einni tegund, innan síns flokks', () => {
    expect(hasKinds(c)).toBe(true);
    expect(hasKinds(byId.hag107g)).toBe(false);
    const seen = new Map();
    for (const k of kindsOf(c)) for (const id of k.ids) { expect(seen.has(id), `${id} tvisvar`).toBe(false); seen.set(id, k); }
    const all = [...c.items.map(i => [i.id, i.topic]), ...c.gens.map(g => [g.id, g.topic])];
    for (const [id, t] of all) { expect(seen.get(id), `${id} vantar`).toBeTruthy(); expect(seen.get(id).topic, id).toBe(t); }
    expect(seen.size).toBe(all.length);
    for (const e of entriesOf(c)) expect(kindOf(c, e), e.gid).toBeTruthy();
    for (const t of c.topics) expect(kindsOf(c, t.id).length, t.id).toBeGreaterThanOrEqual(2);
  });

  it('reikni eða skilnings: tölusvör, skref og rafalar reikni, spjöld skilnings', () => {
    for (const e of entriesOf(c)) {
      if (e.type === 'num' || e.type === 'steps' || e.kind === 'gen') expect(isCalc(c, e), e.gid).toBe(true);
      if (e.type === 'card') expect(isCalc(c, e), e.gid).toBe(false);
    }
    for (const id of [...c.kinds.text, ...c.kinds.calc]) expect(c.items.find(i => i.id === id).type, id).toBe('mc');
    const e = id => entriesOf(c).find(x => x.key === id);
    expect(isCalc(c, e('L20-8'))).toBe(true);          // 2,35%
    expect(isCalc(c, e('F3-G-liq'))).toBe(false);      // kenning
    expect(isCalc(c, e('K2-6'))).toBe(false);          // yfir pari: skilningur þótt svarið nefni tölur
    expect(isCalc(c, e('L20-29'))).toBe(true);         // „Verkefni B“ en þarf NPV
  });

  it('Æfing með ?y: aðeins dæmi af tegundinni, flokkurinn valinn og tegundin í samantektinni', () => {
    const el = mkEl();
    render({ el, course: c, store: { state: fresh(), save() {} }, query: new URLSearchParams('m=pick&t=F2&y=f2-hug') });
    const want = entriesOf(c).filter(e => inMode(e, pick) && kindOf(c, e).id === 'f2-hug');
    expect(potti(el.innerHTML)).toBe(want.length);
    expect(el.innerHTML).toContain('Markaðir, stofnanir og kreppan 2008');
    expect(el.innerHTML).toContain('data-kind="f2-hug" aria-pressed="true"');
    const qs = want.map(e => plain(c.items.find(i => i.id === e.key).q).trim().slice(0, 25));
    for (let k = 0; k < 6; k++) { click(el, 'calc', 'all'); expect(qs.some(q => plain(el.innerHTML).includes(q))).toBe(true); }
    act(el, 'kall');                           // „Allar“ tegundir í F2
    expect(potti(el.innerHTML)).toBe(entriesOf(c).filter(e => inMode(e, pick) && e.topic === 'F2').length);
  });

  it('Gerð: ?g=s gefur aðeins skilningsdæmi, ?g=r aðeins reikni; tómt val segir frá því', () => {
    const el = mkEl(), base = entriesOf(c).filter(e => inMode(e, pick) && e.topic === 'F4');
    render({ el, course: c, store: { state: fresh(), save() {} }, query: new URLSearchParams('m=pick&t=F4&g=s') });
    expect(potti(el.innerHTML)).toBe(base.filter(e => !isCalc(c, e)).length);
    expect(el.innerHTML).toContain('· skilnings');
    click(el, 'calc', 'calc');
    expect(potti(el.innerHTML)).toBe(base.filter(e => isCalc(c, e)).length);
    click(el, 'kind', 'f4-loan'); click(el, 'calc', 'text');   // jafngreiðslulán: engir skilningskrossar
    expect(el.innerHTML).toContain('Engin dæmi í þessu vali');
    act(el, 'kreset');
    expect(potti(el.innerHTML)).toBe(base.length);
  });

  it('nýr flokkur úr slóð (?t án ?y) hreinsar tegundirnar', () => {
    const el = mkEl(), S = fresh();
    render({ el, course: c, store: { state: S, save() {} }, query: new URLSearchParams('m=pick&t=F3&y=f3-fisher') });
    render({ el, course: c, store: { state: S, save() {} }, query: new URLSearchParams('m=pick&t=F9') });
    expect(potti(el.innerHTML)).toBe(entriesOf(c).filter(e => inMode(e, pick) && e.topic === 'F9').length);
  });

  it('yfirlitið sýnir stöðuna eftir tegundum í 106 en ekki í 107', () => {
    const go = []; const el = {};
    overview({ el, course: c, store: { state: fresh(), save() {} }, go: u => go.push(u) });
    expect(el.innerHTML).toContain('Staðan eftir tegundum');
    expect(el.innerHTML).toContain('data-y="f3-fisher"');
    el.onclick({ target: { closest: s => (s === '[data-act]' ? { dataset: { act: 'kind', t: 'F3', y: 'f3-fisher' } } : null) } });
    expect(go).toEqual(['#/fag/hag106g/aefing?m=pick&t=F3&y=f3-fisher']);
    const el7 = {}; overview({ el: el7, course: byId.hag107g, store: { state: fresh(), save() {} }, go() {} });
    expect(el7.innerHTML).not.toContain('Staðan eftir tegundum');
  });
});
