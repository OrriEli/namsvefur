// Skrá yfir fögin. Nýtt fag: bæta því í scripts/extract-legacy.js (eða skrifa gagnaskrá í höndunum) og skrá það hér.

import hag101g from './hag101g.js';
import hag103g from './hag103g.js';
import hag106g from './hag106g.js';
import hag107g from './hag107g.js';
import hag108g from './hag108g.js';
import { IMPORTANCE } from './importance/index.js';
import { AIDS } from './aids/index.js';
import { applyFigures } from './figures/index.js';
import { FOCUS } from './focus/index.js';
import { KINDS } from './kinds/index.js';
import { A4ALT } from './sheets/index.js';

/** @type {import('../schema.js').Course[]} */
export const COURSES = [hag101g, hag108g, hag107g, hag103g, hag106g];

// mikilvægi dæma fyrir prófið (src/courses/importance/), utan við gögnin sem eru búin til úr gömlu síðunum
for (const c of COURSES) if (IMPORTANCE[c.id]) c.importance = IMPORTANCE[c.id];
// formúlublaðið og töflurnar sem fylgja prófinu, til að hafa við hliðina á dæmunum (views/aids.js)
for (const c of COURSES) if (AIDS[c.id]) c.aids = AIDS[c.id];
// myndirnar úr annarprófunum (src/courses/figures/) og dæmin sem byggja á þeim
for (const c of COURSES) applyFigures(c);
// „Erfiðu efnin“: efni sem Orri valdi að læra betur (src/courses/focus/, æfing með ?f=1)
for (const c of COURSES) if (FOCUS[c.id]) c.focus = FOCUS[c.id];
// tegundir dæma innan flokka og reikni/skilnings (src/courses/kinds/, engine/kinds.js)
for (const c of COURSES) if (KINDS[c.id]) c.kinds = KINDS[c.id];
// nýja A4-formúlublaðið (src/courses/sheets/, 8. des. 2026): önnur útgáfa við hlið blaðs Orra
for (const c of COURSES) if (A4ALT[c.id] && c.sheet && c.sheet.a4) c.sheet.a4.alt = A4ALT[c.id];

export const courseById = id => COURSES.find(c => c.id === id) || null;
