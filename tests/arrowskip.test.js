// Hægri pílan (→) í æfingu: sleppir dæminu án þess að skrá svar, og fer í næsta eftir svar (src/views/player.js).

import { describe, it, expect } from 'vitest';
import { courses } from './helpers.js';
import { createPlayer } from '../src/views/player.js';
import { entriesOf, instantiate } from '../src/engine/practice.js';
import { createStore, memoryBackend } from '../src/store/store.js';

const RIGHT = { key: 'ArrowRight', preventDefault() {} };

function setup(type) {
  const c = courses.find(x => x.id === 'hag107g');
  const e = entriesOf(c).find(x => x.type === type);
  const store = createStore(memoryBackend());
  store.state.settings.prefs.confidence = false;
  const log = [];
  const item = instantiate(c, e);
  const p = createPlayer({ course: c, item, store, redraw() {}, onNext: () => log.push('next'), onDone: () => log.push('done') });
  return { item, S: store.state, p, log };
}

describe('→ sleppir dæminu', () => {
  it('áður en svarað er: fer í næsta dæmi og ekkert er skráð', () => {
    const { item, S, p, log } = setup('mc');
    expect(p.html()).toContain('Sleppa <kbd>→</kbd>');
    expect(p.key(RIGHT)).toBe(true);
    expect(log).toEqual(['next']);
    expect(S.items[item.gid]).toBeUndefined();
  });

  it('eftir svar: fer í næsta dæmi eins og Enter', () => {
    const { p, log } = setup('num');
    p.st.resp = p.item.parts ? p.item.parts.map(() => '987654321') : '987654321';
    p.key({ key: 'Enter', preventDefault() {} });
    expect(p.st.done).toBe(true);
    p.key(RIGHT);
    expect(log).toEqual(['done', 'next']);
  });
});
