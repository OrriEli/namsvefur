// Spurningar sem vísuðu í það sem sést ekki í forritinu (önnur dæmi, myndir, töflur og listar á glærum) eru
// umorðaðar í src/courses/updates/ (rewrite, genText). Hér: auðkennin eru til, rétt svar helst og engin
// spurning í fögum með komandi próf vísar lengur út fyrir sig.

import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { byId } from './helpers.js';
import { UPDATES } from '../scripts/extract-legacy.js';

// Mynstur vísana sem nemandinn getur ekki flett upp
const REF = /\bDB\s?\d|\bAD\s?\d|[Dd]æmablað|glær|[Mm]yndin\b|á myndinni|[Mm]ynd sýnir|\bMT\d|sbr\.|samantektartöflu/;
const COURSES = ['hag107g', 'hag103g', 'hag106g'];

const texts = it => [it.q, ...(it.o || []), ...((it.rows || []).map(r => r.l || r))].filter(t => typeof t === 'string');
const math = s => [...s.matchAll(/\\\((.+?)\\\)/gs)].map(m => m[1]);

describe.each(COURSES)('%s', id => {
  const c = byId[id], RW = (UPDATES[id] || {}).rewrite || {};

  it('nýi textinn: auðkennin eru til, valkostir og rétt svar óbreytt, stærðfræðin teiknast', () => {
    const by = Object.fromEntries(c.items.map(i => [i.id, i]));
    for (const [k, r] of Object.entries(RW)) {
      const it = by[k];
      expect(it, k).toBeTruthy();
      expect(it.q.replace(/^<figure class="qfig">[\s\S]*?<\/figure>/, '')).toBe(r.q ?? it.q);   // mynd (figures/) má vera fyrir ofan
      for (const t of [r.q, ...(r.o || []), r.e].filter(Boolean)) for (const m of math(t)) expect(() => katex.renderToString(m, { throwOnError: true }), `${k}: ${m}`).not.toThrow();
    }
  });

  it('engin spurning vísar í dæmi, myndir eða glærur sem sjást ekki', () => {
    // spurning sem sýnir myndina sjálf (src/courses/figures/) má vísa í hana
    const bad = c.items.filter(it => !/^<figure/.test(it.q) && texts(it).some(t => REF.test(t))).map(it => `${it.id}: ${texts(it).find(t => REF.test(t)).slice(0, 90)}`);
    expect(bad).toEqual([]);
  });

  it('textaskiptin í rafölunum (genText) eiga sér stað', () => {
    for (const [g, pairs] of Object.entries((UPDATES[id] || {}).genText || {})) {
      const gen = c.gens.find(x => x.id === g);
      const out = [];
      for (let i = 0; i < 40; i++) for (const l of gen.levels || [undefined]) out.push(texts(gen.f(l)).join(' '));
      for (const [from, to] of pairs) {
        expect(out.some(t => t.includes(to)), `${g}: „${to}“`).toBe(true);
        expect(out.some(t => t.includes(from) && !to.includes(from)), `${g}: „${from}“ eftir`).toBe(false);
      }
    }
  });

  it('rafalarnir ekki heldur (tíu keyrslur hvers)', () => {
    const bad = new Set();
    for (const g of c.gens) for (let i = 0; i < 10; i++) for (const l of g.levels || [undefined]) {
      const b = g.f(l); if (texts(b).some(t => REF.test(t))) bad.add(g.id);
    }
    expect([...bad]).toEqual([]);
  });
});
