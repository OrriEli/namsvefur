// HAG106G fyrir lokaprófið 9. des.: gömlu prófin tvö, hlutarnir þrír og prófsniðið „Eins og lokaprófið“.

import { describe, it, expect } from 'vitest';
import { courses } from './helpers.js';
import { buildExam, scoreExam } from '../src/engine/exam.js';
import { validateCourse } from '../src/schema.js';
import { fresh } from '../src/store/store.js';
import { fmt } from '../src/courses/updates/hag106g.js';
import { EXAMS } from '../src/config.js';
import { goHref } from '../src/views/plan.js';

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

  it('lykilsvör nýju hlutanna (8. des.): lán Söru, gírun Kára, WACC Sindra, beta Ísfoldar og RIKB 29', () => {
    expect(right('K4-5')).toBe('450.927 kr.');        // 56 m.kr., 8,5%/12, 300 greiðslur
    expect(right('K4-9')).toBe('4,43%');              // 1,085 / 1,039 − 1
    expect(right('K5-3')).toBe('12,00%');             // (8,8 − 4,32) / 4 − 1
    expect(right('K5-2')).toBe('2.857,14 kr.');       // 4 m.kr. / (2.000 · 0,7)
    expect(right('K6-4')).toBe('9,20%');              // 1/3 · 5,6% + 2/3 · 11%
    expect(right('K6-6')).toBe('23,07 m.kr.');        // 175 / 1,092⁴ − 100
    expect(right('K7-2')).toBe('10,20%');             // √(416 / 4)
    expect(right('K7-6')).toBe('1,31');               // 76 / 58
    expect(right('K8-5')).toBe('96,86');              // 6 · PVIFA(7,2%; 3) + 100 / 1,072³
    expect(right('K8-11')).toBe('97,14');             // íslenska leiðin, hálfsárs
    for (const it of c.items.filter(i => /^K[4-8]-/.test(i.id))) {
      expect(new Set(it.o).size, it.id).toBe(it.o.length);
      expect(it.o.length, it.id).toBeGreaterThanOrEqual(4);
    }
  });

  it('átta hlutar með 12–14 spurningum; hver spurning vísar í sinn hluta', () => {
    expect(Object.keys(c.cases)).toEqual(['K1', 'K2', 'K3', 'K4', 'K5', 'K6', 'K7', 'K8']);
    for (const k of Object.keys(c.cases)) {
      const n = c.items.filter(i => i.case === k).length;
      expect(n).toBeGreaterThanOrEqual(12); expect(n).toBeLessThanOrEqual(14);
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
    for (const it of c.items.filter(i => i.case && i.case !== 'K3')) S.items[`hag106g:${it.id}`] = { n: 1, c: 1, streak: 1 };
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

  it('áætlun 8.–9. des.: tengir í Leiðir, greininguna, prófin og villubankann', () => {
    expect(c.plan.days.map(d => d.date)).toEqual(['2026-12-08', '2026-12-09']);
    const hrefs = c.plan.days.flatMap(d => d.items.filter(s => s.go).map(s => goHref(c, s.go, fresh())));
    expect(hrefs).toContain('#/fag/hag106g/leidir?d=1');
    expect(hrefs).toContain('#/fag/hag106g/prof?start=lok');
    expect(hrefs).toContain('#/fag/hag106g/aefing?r=1');
    expect(c.plan.days[1].items.at(-1)).toMatchObject({ at: '09:00', exam: true });
  });
});

describe('niðurtalning síðasta sólarhringinn', () => {
  it('klst:mín:sek innan sólarhrings, annars null; prófið er kl. 9:00', async () => {
    const { clockLeft } = await import('../src/engine/time.js');
    const { EXAMS } = await import('../src/config.js');
    const x = EXAMS.find(e => e.course === 'hag106g');
    expect(x.at).toBe('2026-12-09T09:00:00Z');
    const at = Date.parse(x.at);
    expect(clockLeft(x, at - (7 * 3600 + 8 * 60 + 42) * 1000)).toBe('7:08:42');
    expect(clockLeft(x, at - 500)).toBe('0:00:01');
    expect(clockLeft(x, at - 25 * 3600e3)).toBe(null);
    expect(clockLeft(x, at + 1000)).toBe(null);
  });
});
