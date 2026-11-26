// HAG106G fyrir lokaprófið 9. des.: gömlu prófin tvö, hlutarnir þrír og prófsniðið „Eins og lokaprófið“.

import { describe, it, expect } from 'vitest';
import { courses } from './helpers.js';
import { buildExam, scoreExam } from '../src/engine/exam.js';
import { validateCourse } from '../src/schema.js';
import { fresh } from '../src/store/store.js';
import { fmt } from '../src/courses/updates/hag106g.js';
import { EXAMS } from '../src/config.js';

const c = courses.find(x => x.id === 'hag106g');
const item = id => c.items.find(i => i.id === id);
const right = id => { const it = item(id); return it.o[it.a]; };
const seeded = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);

describe('HAG106G: lokaprófið 9. des.', () => {
  it('fagið stenst gagnasniðið', () => {
    expect(validateCourse(c)).toEqual([]);
  });

  it('prófdagurinn er kominn í stillingarnar', () => {
    expect(EXAMS.find(x => x.course === 'hag106g').at).toMatch(/^2026-12-09T/);
  });

  it('Lokapróf 2020: 43 spurningar, 50 stig eftir að liðir eru klofnir', () => {
    const l20 = c.items.filter(i => i.id.startsWith('L20-'));
    expect(l20.length).toBe(50);
    expect(new Set(l20.map(i => i.id.replace(/^L20-(\d+)[a-c]?$/, '$1'))).size).toBe(43);
    expect(l20.every(i => i.type === 'mc' && i.source === 'old')).toBe(true);
  });

  it('miðannarprófið: 29 krossar (26 sleppt), merkt sem miðannarpróf', () => {
    const m = c.items.filter(i => i.id.startsWith('M26-'));
    expect(m.length).toBe(29);
    expect(m.some(i => i.id === 'M26-26')).toBe(false);
    expect(m.every(i => i.origin === 'mid')).toBe(true);
  });

  it('lykilsvör: íslenska leiðin 2020, hreint verð, gíruð ávöxtun og WACC hluta 1', () => {
    expect(right('L20-18b')).toBe('1.029,7 kr.');
    expect(right('L20-20b')).toBe('−82,4%');
    expect(right('L20-41b')).toBe('11,05%');
    expect(right('M26-6')).toBe('93,87');
    expect(right('M26-18')).toBe('4,00 ár');
    expect(right('K1-3')).toBe('9,00%');
    expect(right('K1-9')).toBe('0,815');
    expect(right('K3-2')).toBe('64,41 kr.');
  });

  it('þrír hlutar með 12–13 spurningum; hver spurning vísar í sinn hluta', () => {
    expect(Object.keys(c.cases)).toEqual(['K1', 'K2', 'K3']);
    for (const k of Object.keys(c.cases)) {
      const n = c.items.filter(i => i.case === k).length;
      expect(n).toBeGreaterThanOrEqual(12); expect(n).toBeLessThanOrEqual(13);
    }
  });

  it('„Eins og lokaprófið“: tveir heilir hlutar í röð fremst, síðan 21 sjálfstæður kross', () => {
    const S = fresh();
    const x = buildExam(c, 'lok', S, { rnd: seeded, now: 0 });
    const ks = [...new Set(x.items.filter(i => i.case).map(i => i.case))];
    expect(ks.length).toBe(2);
    const head = x.items.slice(0, x.items.findIndex(i => !i.case));
    expect(head.map(i => i.id)).toEqual(ks.flatMap(k => c.items.filter(i => i.case === k).map(i => i.id)));
    const tail = x.items.slice(head.length);
    expect(tail.length).toBe(21);
    expect(tail.every(i => !i.case && i.type === 'mc')).toBe(true);
    expect(x.items.length).toBeGreaterThanOrEqual(40); expect(x.items.length).toBeLessThanOrEqual(50);
    expect(scoreExam(c, x).every(s => s.max === 1)).toBe(true);
  });

  it('hlutinn sem minnst hefur sést kemur fyrst', () => {
    const S = fresh();
    for (const it of c.items.filter(i => i.case === 'K1' || i.case === 'K2')) S.items[`hag106g:${it.id}`] = { n: 1, c: 1, streak: 1 };
    for (let i = 0; i < 5; i++) expect(buildExam(c, 'lok', S, { rnd: seeded, now: 0 }).items[0].case).toBe('K3');
  });

  it('gömlu prófin í réttri röð; sérsniðna prófið dregur ekki stakar spurningar úr hlutum', () => {
    expect(buildExam(c, 'l20', fresh(), { now: 0 }).items.map(i => i.id).slice(0, 4)).toEqual(['L20-1', 'L20-2', 'L20-3', 'L20-4']);
    expect(buildExam(c, 'm26', fresh(), { now: 0 }).dur).toBe(110 * 60e3);
    for (let i = 0; i < 10; i++) expect(buildExam(c, 'blandad', fresh(), { rnd: seeded, now: 0 }).items.some(it => it.case)).toBe(false);
  });

  it('íslensk talnaframsetning', () => {
    expect(fmt(1234567.891)).toBe('1.234.567,89');
    expect(fmt(-0.004)).toBe('0,00');
    expect(fmt(-82.4, 1)).toBe('−82,4');
  });
});
