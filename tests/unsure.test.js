// „Ekki viss?“ eftir rétt svar (src/views/player.js): svarið er skráð aftur með öryggismatinu „Gisk“, telst
// hálft í matinu á prófinu og dæmið fer í villubankann. Aftur G afturkallar.

import { describe, it, expect } from 'vitest';
import { courses } from './helpers.js';
import { createPlayer } from '../src/views/player.js';
import { entriesOf, instantiate } from '../src/engine/practice.js';
import { createStore, memoryBackend } from '../src/store/store.js';
import { recordAnswer, DAY } from '../src/engine/review.js';
import { known } from '../src/engine/readiness.js';

const G = { key: 'g', preventDefault() {} };

function setup(conf = false) {
  for (const c of courses) for (const e of entriesOf(c)) {
    const item = instantiate(c, e);
    if (item.type !== 'mc') continue;
    const store = createStore(memoryBackend());
    store.state.settings.prefs.confidence = conf;
    const p = createPlayer({ course: c, item, store, redraw() {} });
    return { item, S: store.state, p, right: { key: String(item.a + 1), preventDefault() {} } };
  }
  throw new Error('ekkert dæmi fannst');
}

describe('Ekki viss?', () => {
  it('rétt svar → G skráir það sem gisk: hálft í matinu, í bankann; aftur G afturkallar', () => {
    const { item, S, p, right } = setup();
    expect(p.html()).not.toContain('data-act="unsure"');   // ekki fyrir svar
    p.key(right);
    expect(p.st.ok).toBe(true);
    expect(p.html()).toContain('Ekki viss?');
    expect(known(S.items[item.gid])).toBe(1);
    expect(p.key(G)).toBe(true);
    const g = S.items[item.gid];
    expect(g).toMatchObject({ n: 1, c: 1, streak: 1, conf: 'gisk', box: 1 });
    expect(g.due).toBeGreaterThan(Date.now() + DAY - 5e3);
    expect(known(g)).toBe(0.5);
    expect(p.html()).toContain('✓ Ekki viss');
    p.key(G);
    expect(S.items[item.gid]).toMatchObject({ n: 1, c: 1, streak: 1 });
    expect(S.items[item.gid].box).toBeUndefined();
    expect(S.items[item.gid].conf).toBeUndefined();
    expect(known(S.items[item.gid])).toBe(1);
  });

  it('ekki í boði eftir rangt svar, né ef „Gisk“ var valið áður en svarað var', () => {
    const a = setup();
    a.p.key({ key: String(((a.item.a + 1) % a.item.o.length) + 1), preventDefault() {} });
    expect(a.p.st.ok).toBe(false);
    expect(a.p.html()).not.toContain('data-act="unsure"');
    expect(a.p.key(G)).toBe(false);
    const b = setup(true);
    b.p.key(b.right); b.p.key(G);   // öryggismatið: Gisk
    expect(b.p.st.ok).toBe(true);
    expect(b.S.items[b.item.gid]).toMatchObject({ conf: 'gisk', box: 1 });
    expect(b.p.html()).not.toContain('data-act="unsure"');
  });

  it('rétt gisk færir dæmi á tíma í bankanum ekki upp um hólf', () => {
    const S = { items: { 'x:1': { n: 2, c: 1, streak: 0, box: 3, due: 0 } } };
    recordAnswer(S, 'x:1', 1, { conf: 'gisk' });
    expect(S.items['x:1'].box).toBe(1);
    recordAnswer(S, 'x:1', 1, { now: Date.now() + 2 * DAY, conf: 'viss' });
    expect(S.items['x:1'].box).toBe(3);
  });
});
