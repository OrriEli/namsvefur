// „Merkja sem rétt“ eftir rangt innslegið svar (src/views/player.js): skráningunni er snúið við og svarið
// skráð aftur sem rétt, eins og það hefði verið rétt frá upphafi.

import { describe, it, expect } from 'vitest';
import { courses } from './helpers.js';
import { createPlayer } from '../src/views/player.js';
import { entriesOf, instantiate } from '../src/engine/practice.js';
import { createStore, memoryBackend } from '../src/store/store.js';
import { DAY } from '../src/engine/review.js';

const ENTER = { key: 'Enter', preventDefault() {} };
const M = { key: 'm', preventDefault() {} };

function setup(pick = it => it.type === 'num' && !it.parts) {
  for (const c of courses) for (const e of entriesOf(c)) {
    const item = instantiate(c, e);
    if (!pick(item)) continue;
    const store = createStore(memoryBackend());
    store.state.settings.prefs.confidence = false;
    const log = [];
    const p = createPlayer({ course: c, item, store, redraw() {}, onDone: (s, ok) => log.push(['done', s, ok]), onFix: old => log.push(['fix', old]) });
    return { c, item, store, S: store.state, p, log };
  }
  throw new Error('ekkert dæmi fannst');
}

describe('Merkja sem rétt', () => {
  it('rangt svar → hnappurinn birtist; M skráir svarið sem rétt og hnappurinn hverfur', () => {
    const { item, S, p, log } = setup();
    p.st.resp = '987654321';
    p.key(ENTER);
    expect(p.st.ok).toBe(false);
    expect(S.items[item.gid]).toMatchObject({ n: 1, c: 0, streak: 0, box: 1 });
    expect(p.html()).toContain('data-act="fix"');
    expect(p.key(M)).toBe(true);
    expect(p.st.ok).toBe(true);
    const g = S.items[item.gid];
    expect(g).toMatchObject({ n: 1, c: 1, streak: 1 });
    expect(g.box).toBeUndefined();
    expect(S.sessions.at(-1)).toMatchObject({ n: 1, c: 1 });
    expect(log).toEqual([['done', 0, false], ['fix', 0]]);
    const html = p.html();
    expect(html).not.toContain('data-act="fix"');
    expect(html).toContain('Merkt sem rétt');
    p.markRight(); expect(S.items[item.gid].n).toBe(1);   // aðeins einu sinni
  });

  it('fyrri framvinda helst: dæmi á tíma í bankanum færist upp um hólf; athugasemd helst', () => {
    const { item, S, p } = setup();
    const now = Date.now();
    S.items[item.gid] = { n: 4, c: 2, streak: 0, box: 3, due: now - DAY, last: now - 3 * DAY };
    p.st.resp = '987654321';
    p.key(ENTER);
    expect(S.items[item.gid].box).toBe(1);
    S.items[item.gid].note = 'sló inn vitlaust';
    p.markRight();
    expect(S.items[item.gid]).toMatchObject({ n: 5, c: 3, streak: 1, box: 7, note: 'sló inn vitlaust' });
  });

  it('ekki í boði í krossaspurningum', () => {
    const mc = setup(it => it.type === 'mc');
    mc.p.key({ key: '1', preventDefault() {} });
    expect(mc.p.st.done).toBe(true);
    expect(mc.p.html()).not.toContain('data-act="fix"');
    expect(mc.p.key(M)).toBe(false);
  });
});
