// Tvær viðbætur í síunum á Æfingu (views/practice.js, 6. des. 2026):
//   „Dæmi: Aðeins ný“: aðeins dæmi sem hafa aldrei verið svöruð (eins og „séð“ á yfirlitinu).
//   „Vægi: Jafnt“: öll dæmin í pottinum jafn líkleg, án vægis eftir mikilvægi og kunnáttu.

import { describe, it, expect, beforeAll } from 'vitest';
import { byId } from './helpers.js';
import { fresh } from '../src/store/store.js';
import { entriesOf } from '../src/engine/practice.js';
import { render } from '../src/views/practice.js';

beforeAll(() => {
  globalThis.document ??= { documentElement: { hasAttribute: () => true, toggleAttribute() {} }, querySelector: () => null };
  globalThis.window ??= { innerWidth: 1200, innerHeight: 800, scrollTo() {} };
});

const mkEl = () => ({ innerHTML: '', querySelector: () => null, querySelectorAll: () => [] });
const click = (el, attr, val) => el.onclick({ target: { closest: s => (s.includes(`data-${attr}`) ? { dataset: { [attr]: val } } : null) } });
const plain = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

describe('Æfing: aðeins ný dæmi og jafnt vægi', () => {
  it('„Aðeins ný“ velur aðeins ósvöruð dæmi og segir frá þegar öll eru búin', () => {
    const c = byId.hag103g, S = fresh();
    const es = entriesOf(c).filter(e => e.type !== 'card' && !c.topics.find(t => t.id === e.topic).off);
    const left = es.filter(e => e.type === 'mc' && e.source !== 'gen').slice(0, 1);
    for (const e of es) if (!left.includes(e)) S.items[e.gid] = { n: 1, c: 1, streak: 1, last: 1 };
    const el = mkEl();
    render({ el, course: c, store: { state: S, save() {} }, query: new URLSearchParams('n=1') });
    expect(el.innerHTML).toContain('Aðeins ný (1)');
    expect(el.innerHTML).toContain('aðeins ný');
    const q = plain(c.items.find(i => `${c.id}:${i.id}` === left[0].gid).q).trim().slice(0, 25);
    for (let k = 0; k < 5; k++) { click(el, 'fresh', '1'); expect(plain(el.innerHTML)).toContain(q); }
    S.items[left[0].gid] = { n: 1, c: 0, streak: 0, last: 2 };
    click(el, 'fresh', '1');
    expect(el.innerHTML).toContain('Þú hefur svarað öllum dæmunum í valinu');
    click(el, 'fresh', '0');                     // „Öll“ aftur: venjulegt val
    expect(el.innerHTML).not.toContain('Þú hefur svarað öllum');
    expect(el.innerHTML).toContain('aria-pressed="true">Öll</button>');
  });

  it('„Jafnt“ slekkur á væginu og sést í síunum og undir titlinum', () => {
    const c = byId.hag107g, S = fresh(), el = mkEl();
    render({ el, course: c, store: { state: S, save() {} }, query: new URLSearchParams('') });
    expect(el.innerHTML).toContain('veikt efni kemur oftar');
    expect(el.innerHTML).toContain('Eftir mikilvægi og kunnáttu');
    click(el, 'even', '1');
    expect(el.innerHTML).toContain('öll dæmin jafn líkleg');
    expect(el.innerHTML).toContain('jafnt vægi');
    click(el, 'even', '0');
    expect(el.innerHTML).toContain('veikt efni kemur oftar');
  });

  it('villubankinn hefur hvorugt', () => {
    const c = byId.hag106g, el = mkEl();
    render({ el, course: c, store: { state: fresh(), save() {} }, query: new URLSearchParams('r=1') });
    expect(el.innerHTML).not.toContain('data-fresh');
    expect(el.innerHTML).not.toContain('data-even');
  });
});
