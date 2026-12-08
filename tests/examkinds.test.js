// Niðurstaða prófs eftir tegundum í HAG106G (views/exam.js, 8. des. 2026): veikustu tegundirnar með „Æfa“ og
// „Leiðin“, og leiðin undir hverri rangri spurningu í yfirferðinni.

import { describe, it, expect, beforeAll } from 'vitest';
import { byId } from './helpers.js';
import { fresh } from '../src/store/store.js';
import { render } from '../src/views/exam.js';

beforeAll(() => {
  globalThis.document ??= { documentElement: { hasAttribute: () => true, toggleAttribute() {}, style: { setProperty() {} } }, querySelector: () => null };
  globalThis.window ??= { innerWidth: 1200, innerHeight: 800, scrollTo() {} };
  globalThis.history ??= { replaceState() {} };
});

const mkEl = () => ({ innerHTML: '', querySelector: () => null, querySelectorAll: () => [] });
const act = (el, a) => el.onclick({ target: { closest: s => (s === '[data-act]' || s === `[data-act="${a}"]` ? { dataset: { act: a, sure: '1' }, closest: () => null } : null) } });

describe('niðurstaða prófs eftir tegundum', () => {
  it('HAG106G: „Eftir tegundum“ með Æfa og Leiðin; leiðin undir röngum svörum', () => {
    const c = byId.hag106g, el = mkEl(), S = fresh();
    const R = render({ el, course: c, store: { state: S, save() {}, onChange: () => () => {} }, query: new URLSearchParams('start=lok') });
    act(el, 'submit');
    expect(el.innerHTML).toContain('Eftir tegundum');
    expect(el.innerHTML).toMatch(/href="#\/fag\/hag106g\/aefing\?m=pick&t=F\d+&y=[\w-]+"/);
    expect(el.innerHTML).toContain('href="#/fag/hag106g/leidir?y=');
    expect(el.innerHTML).toContain('class="wayd"');
    if (R && R.cleanup) R.cleanup();
  });

  it('fög án tegunda fá ekki töfluna', () => {
    const c = byId.hag107g, el = mkEl(), S = fresh();
    render({ el, course: c, store: { state: S, save() {}, onChange: () => () => {} }, query: new URLSearchParams(`start=${c.examFormats.find(f => f.pick.by !== 'levels').id}`) });
    act(el, 'submit');
    expect(el.innerHTML).toContain('Eftir flokkum');
    expect(el.innerHTML).not.toContain('Eftir tegundum');
  });
});
