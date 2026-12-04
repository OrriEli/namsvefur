// „Erfiðu efnin“ (src/courses/focus/): hver hópur vísar aðeins í dæmi sem eru til í faginu.

import { describe, it, expect } from 'vitest';
import { courses } from './helpers.js';
import { entriesOf } from '../src/engine/practice.js';
import { FOCUS } from '../src/courses/focus/index.js';

describe('erfiðu efnin', () => {
  for (const [id, f] of Object.entries(FOCUS)) {
    it(`${id}: öll auðkenni eru til, engin tvítekin, hver hópur hefur dæmi`, () => {
      const c = courses.find(x => x.id === id);
      expect(c.focus).toBe(f);
      const gids = new Set(entriesOf(c).map(e => e.gid));
      const all = f.groups.flatMap(g => g.ids);
      expect(all.filter(x => !gids.has(`${id}:${x}`))).toEqual([]);
      expect(new Set(all).size).toBe(all.length);
      expect(new Set(f.groups.map(g => g.id)).size).toBe(f.groups.length);
      for (const g of f.groups) expect(g.ids.length).toBeGreaterThan(0);
    });
  }
});
