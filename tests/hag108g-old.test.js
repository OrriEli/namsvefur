// HAG108G: gömlu prófin fjögur (des. 2024 – jan. 2026) sem skrifleg dæmi og prófsnið.

import { describe, it, expect } from 'vitest';
import { byId } from './helpers.js';
import { validateCourse, validateItem } from '../src/schema.js';
import { buildExam, scoreExam, toGrade, finishExam } from '../src/engine/exam.js';
import { entriesOf } from '../src/engine/practice.js';
import { formatMeta } from '../src/views/exam.js';
import { RETOPIC } from '../src/courses/updates/hag108g.js';

const c = byId.hag108g;
const old = c.items.filter(i => i.paper);
const PAPERS = ['D24', 'J25', 'D25', 'J26'];
const fresh = () => ({ items: {}, exams: {}, hist: [], sessions: [], settings: {} });

describe('gömlu prófin í HAG108G', () => {
  it('60 dæmi, 15 úr hverju prófi, öll gild skrifleg dæmi merkt „Gömul próf“', () => {
    expect(old).toHaveLength(60);
    for (const p of PAPERS) expect(old.filter(i => i.paper === p).map(i => i.id)).toEqual(Array.from({ length: 15 }, (_, k) => `${p}-${k + 1}`));
    const topics = new Set(c.topics.map(t => t.id));
    for (const it of old) {
      expect(validateItem(it, { topics })).toEqual([]);
      expect([it.type, it.source, it.level]).toEqual(['steps', 'old', 2]);
    }
    expect(validateCourse(c)).toEqual([]);
  });

  it('R-dæmin (12–15) eru R-spurningar á L00', () => {
    for (const it of old) expect(!!it.r).toBe(+it.id.split('-')[1] >= 12);
    expect(old.filter(i => i.r).every(i => i.topic === 'L00')).toBe(true);
  });

  it('vægi hvers prófs er 100%; jan. 2025 hefur sitt eigið vægi', () => {
    for (const p of PAPERS) expect(old.filter(i => i.paper === p).reduce((s, i) => s + i.examWeight, 0)).toBeCloseTo(100);
    expect(c.items.find(i => i.id === 'J25-1').examWeight).toBe(6.5);
    expect(c.items.find(i => i.id === 'D25-1').src).toBe('Lokapróf desember 2025, dæmi 1 (vægi ekki gefið, um 5%)');
  });

  it('prófsniðin: blandað, fjögur gömul og sérsniðna æfingaprófið aftast', () => {
    expect(c.examFormats.map(f => f.id)).toEqual(['mix', 'D25', 'J26', 'D24', 'J25', 'blandad']);
    expect(c.examFormats.find(f => f.id === 'blandad').name).toBe('Sérsniðið æfingapróf');
    expect(formatMeta(c, c.examFormats[0])).toBe('15 dæmi · 3 klst.');
    expect(formatMeta(c, c.examFormats[1])).toBe('15 dæmi · 3 klst.');
  });

  it('blandaða prófið tekur dæmi n úr einhverju prófanna fjögurra og vegur 100', () => {
    let r = 0.13; const rnd = () => (r = (r * 9301 + 49297) % 233280 / 233280);
    for (let k = 0; k < 5; k++) {
      const x = buildExam(c, 'mix', fresh(), { rnd });
      expect(x.style).toBe('written');
      expect(x.items.map(i => +i.id.split('-')[1])).toEqual(Array.from({ length: 15 }, (_, i) => i + 1));
      expect(x.items.every(i => PAPERS.includes(i.paper))).toBe(true);
      expect(x.items.reduce((s, i) => s + i.w, 0)).toBe(100);
    }
  });

  it('gamalt próf: fast, á tíma, metið skref fyrir skref', () => {
    const S = fresh();
    const x = buildExam(c, 'J25', S, { now: 0 });
    expect([x.items.length, x.dur, x.items[0].w]).toEqual([15, 180 * 60e3, 6.5]);
    toGrade(x, { now: 60e3 });
    x.ans.forEach(a => { a.mk = a.mk.map(() => true); });
    expect(scoreExam(c, x).reduce((s, v) => s + v.pts, 0)).toBeCloseTo(100);
    const res = finishExam(S, c, x, { now: 120e3 });
    expect([res.score, res.max, S.hist.length]).toEqual([100, 100, 1]);
  });

  it('sérsniðna æfingaprófið tekur ekki heil gömul prófdæmi', () => {
    for (let k = 0; k < 10; k++) expect(buildExam(c, 'blandad', fresh()).items.some(i => i.paper)).toBe(false);
    expect(entriesOf(c).filter(e => e.paper)).toHaveLength(60);
  });

  it('sniðið er ekki lengur óstaðfest og Blaðið byrjar á sniði prófsins', () => {
    expect(c.examInfo.format).toMatch(/^Fjögur síðustu prófin hafa sama snið: 15 skrifleg dæmi/);
    expect(c.examInfo.callout).not.toContain('Snið lokaprófsins');
    expect(c.sheet.foot).not.toContain('Snið lokaprófsins');
    expect(c.sheet.sections[0]).toMatchObject({ id: 'hag108g-P', n: 'P', title: 'Snið lokaprófsins' });
    expect(c.examInfo.facts[1]).toEqual({ value: '15 dæmi', label: 'sama snið á fjórum síðustu prófum' });
  });

  it('HAG106G hefur engin heil skrifleg prófdæmi (paper); gömlu prófin þar eru krossar', () => {
    expect(byId.hag106g.items.some(i => i.paper)).toBe(false);
  });
});

describe('HAG108G: dæmi 4 og 8 með nýjum tölum og áætlun að prófi', () => {
  const g = id => c.gens.find(x => x.id === id);

  it('rafalarnir skila heilu skriflegu dæmi með liðum a)–e) og 7–9 stigum', () => {
    for (const id of ['g-pdf4', 'g-joint8']) for (const l of [2, 3]) for (let i = 0; i < 50; i++) {
      const out = g(id).f(l);
      expect(validateItem(out, { generated: true })).toEqual([]);
      expect(out.type).toBe('steps');
      expect(out.steps.map(s => s.h[0])).toEqual(['a', 'b', 'c', 'd', 'e']);
      expect(out.steps.reduce((s, x) => s + x.p, 0)).toBeGreaterThanOrEqual(7);
    }
  });

  it('samþéttleikinn x + y á [0, 1]²: Cov = −1/144, og þáttanlegur þéttleiki gefur Cov = 0', () => {
    let lin = null, prod = null;
    for (let i = 0; i < 2000 && !(lin && prod); i++) {
      const out = g('g-joint8').f(2);
      if (!lin && out.q.includes('{cases}x + y & 0&lt;x<1,\\;0&lt;y<1')) lin = out;
      if (!prod && /Óháðar/.test(out.steps[4].h)) prod = out;
    }
    expect(lin.x).toBeCloseTo(-1 / 144, 10);
    expect(prod.x).toBe(0);
  });

  it('blandaða prófið getur dregið dæmi 4 og 8 úr rafölunum', () => {
    const mix = c.examFormats.find(f => f.id === 'mix');
    expect(mix.pick.sections[3].ids).toEqual(expect.arrayContaining(['g-pdf4@2', 'g-pdf4@3']));
    expect(mix.pick.sections[7].ids).toEqual(expect.arrayContaining(['g-joint8@2', 'g-joint8@3']));
    expect(validateCourse(c)).toEqual([]);
    let seen = false;
    for (let i = 0; i < 60 && !seen; i++) seen = buildExam(c, 'mix', fresh(), { now: 0 }).items[3].source === 'gen';
    expect(seen).toBe(true);
  });

  it('áætlun frá 26. nóv. til prófdags með tveimur heilum prófum á tíma', () => {
    expect(c.plan.days.map(d => d.date)).toEqual(['2026-11-26', '2026-11-27', '2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01']);
    expect(c.plan.days.flatMap(d => d.items).filter(s => s.go && s.go.start).map(s => s.go.start)).toEqual(['D25', 'J26']);
  });
});

describe('HAG108G: flokkar eftir efni prófsins', () => {
  const t = id => c.items.find(i => i.id === id).topic;

  it('12 flokkar í röð prófdæmanna, R aftast', () => {
    expect(c.topics.map(x => x.id)).toEqual(['L01', 'L02', 'L04', 'L03', 'L05', 'L06', 'L06c', 'L07', 'L09', 'L09b', 'L08', 'L00']);
    expect(c.topics.every(x => x.label && /^Fyrirlestur \d/.test(x.ref))).toBe(true);
    expect(c.topicNoun.one).toBe('Efni');
    expect(validateCourse(c)).toEqual([]);
  });

  it('gömlu prófdæmin 7–10 lenda hvert í sínum flokki', () => {
    for (const p of PAPERS) expect([7, 8, 9, 10].map(n => t(`${p}-${n}`))).toEqual(['L06', 'L06c', 'L09', 'L09b']);
  });

  it('tafla og samfellt f(x, y) skiljast að; öryggisbil og tilgátupróf líka', () => {
    expect(['L06-hv-1', 'L06-ny-4', 'L06-gl-16'].map(t)).toEqual(['L06', 'L06', 'L06']);
    expect(['L06-gl-9', 'L06-hv-9', 'L06-gl-15'].map(t)).toEqual(['L06c', 'L06c', 'L06c']);
    expect(['L09-gl-2', 'L09-hv-2', 'L09-gl-20'].map(t)).toEqual(['L09', 'L09', 'L09']);
    expect(['L09-gl-6', 'L09-gl-12', 'L09-hv-11'].map(t)).toEqual(['L09b', 'L09b', 'L09b']);
    const g = id => c.gens.find(x => x.id === id).topic;
    expect(['g-joint', 'g-joint8', 'g-iter', 'g-ci', 'g-welch', 'g-ftest'].map(g)).toEqual(['L06', 'L06c', 'L06c', 'L09', 'L09b', 'L09b']);
  });

  it('auðkenni dæma óbreytt og tenglar áætlunarinnar vísa í flokka sem eru til', () => {
    const all = new Set([...c.items.map(i => i.id), ...c.gens.map(g => g.id)]);
    expect(Object.keys(RETOPIC).filter(k => !all.has(k))).toEqual([]);
    expect(c.items.filter(i => /^L0[69]-/.test(i.id))).toHaveLength(79);
    const ids = new Set(c.topics.map(x => x.id));
    for (const s of c.plan.days.flatMap(d => d.items)) for (const x of (s.go && s.go.topics) || []) expect(ids.has(x)).toBe(true);
  });
});
