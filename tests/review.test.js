// Villubankinn: fög með lokið lokapróf eru síuð úr honum (engu eytt).

import { describe, it, expect } from 'vitest';
import { bankIds, dueIds, examOver } from '../src/engine/review.js';


describe('fög með lokið lokapróf fara úr villubankanum', () => {
  const S = () => ({ items: { 'hag101g:a': { n: 1, c: 0, streak: 0, box: 1, due: 0 }, 'hag108g:b': { n: 1, c: 0, streak: 0, box: 1, due: 0 } } });
  const before = Date.UTC(2026, 10, 25, 13), after = Date.UTC(2026, 10, 25, 16, 31);
  it('HAG101G (25. nóv. 13:30, 3 klst.) er í bankanum á meðan prófið stendur og hverfur þegar því lýkur', () => {
    expect(bankIds(S(), undefined, before).sort()).toEqual(['hag101g:a', 'hag108g:b']);
    expect(bankIds(S(), undefined, after)).toEqual(['hag108g:b']);
    expect(dueIds(S(), 'hag101g', after)).toEqual([]);
    expect(examOver('hag101g', after)).toBe(true);
    expect(examOver('hag108g', after)).toBe(false);
  });
  it('gögnunum er ekki eytt; síunin breytir engu í stöðunni', () => {
    const s = S(); bankIds(s, undefined, after);
    expect(s.items['hag101g:a'].box).toBe(1);
  });
  it('próf án dagsetningar telst ekki búið', () => {
    expect(examOver('x', after, [{ course: 'x', kind: 'loka', at: null }])).toBe(false);
  });
});
