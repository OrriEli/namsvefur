// Æfingapotturinn: færslur (föst atriði og rafalar), hættir, vegið úrtak, tilvik og staða eftir flokkum.
// Vélin veit ekki úr hvaða fagi færsla kemur; hún les aðeins Course-hlutinn.

import { inBank, isDue } from './review.js';
import { hasSelf, byPriority } from './self.js';
import { examShares } from './importance.js';

/** @typedef {Object} Entry
 *  @property {string} gid         alþjóðlegt auðkenni, 'hag103g:H25-1', 'hag106g:g-ev@2', 'hag101g:q:g-mul'
 *  @property {string} key         auðkenni innan fags, eins og í gömlu geymslunni
 *  @property {string} course
 *  @property {string} topic
 *  @property {number} [level]
 *  @property {import('../schema.js').Source} source
 *  @property {'item'|'gen'} kind
 *  @property {string} type         gerð fasts atriðis; 'gen' fyrir rafal
 *  @property {string[]} [types]    gerðir sem rafall getur skilað
 *  @property {boolean} quick
 *  @property {boolean} r           R-spurning (HAG108G)
 *  @property {number} [points]     heildarstig skrefadæmis
 *  @property {string} [paper]      gamalt próf sem dæmið kemur úr (HAG108G: 'D24', 'J25', …)
 *  @property {string} [case]       sameiginlegar upplýsingar sem spurningin byggir á (HAG106G: 'K1')
 */

const cache = new WeakMap();

/** Allar færslur fags. Rafall með stigum verður ein færsla á hvert stig. @returns {Entry[]} */
export function entriesOf(course) {
  if (cache.has(course)) return cache.get(course);
  const items = course.items.map(it => ({ gid: `${course.id}:${it.id}`, key: it.id, course: course.id, topic: it.topic, level: it.level, source: it.source, kind: 'item', type: it.type,
    quick: !!it.quick, r: !!it.r, points: it.steps ? it.steps.reduce((s, x) => s + x.p, 0) : undefined, paper: it.paper, case: it.case }));
  const gens = course.gens.flatMap(g => (g.levels || [undefined]).map(l => {
    const key = l === undefined ? g.id : `${g.id}@${l}`;
    return { gid: `${course.id}:${key}`, key, course: course.id, topic: g.topic, level: l, source: 'gen', kind: 'gen', type: 'gen', types: g.types,
      quick: !!g.quick, r: g.r === true || (Array.isArray(g.r) && g.r.includes(l)) };
  }));
  const list = [...items, ...gens];
  cache.set(course, list);
  return list;
}

export const entryByGid = (course, gid) => entriesOf(course).find(e => e.gid === gid);

/** Á færslan heima í æfingahættinum? Spjöld eru aðeins í spjaldahætti; HAG101G skiptir í skrifleg og hraðspurningar. */
export function inMode(e, mode) {
  if (mode && mode.cards) return e.type === 'card';
  if (e.type === 'card') return false;
  if (mode && mode.quick !== undefined) return e.quick === mode.quick;
  return true;
}

export const modeOf = (course, id) => (course.modes || []).find(m => m.id === id) || (course.modes || [])[0] || null;

// Vægi í úrtaki: villa á tíma 5, rafall 2, ósnert 3, villa sem er ekki á tíma 1, náð tvisvar í röð 0,25, annars 1.
export function weight(e, state, now = Date.now()) {
  const p = state.items[e.gid];
  if (isDue(p, now)) return 5;
  if (e.kind === 'gen') return 2;
  if (!p) return 3;
  if (inBank(p)) return 1;
  return p.streak >= 2 ? 0.25 : 1;
}

// Vægi eftir kunnáttu á Æfingu (importanceWeight): það sem Orri kann illa kemur oftar, það sem hann kann vel sjaldnar.
// Villa á tíma 5, ósnert 3, í bankanum en ekki á tíma 1,5, rétt 1 / 2 / 3+ sinnum í röð 0,8 / 0,35 / 0,15.
// Svar eldra en STALE_DAYS daga tvöfaldar vægið (mest upp í 1), því það gæti hafa gleymst. Rafalar fá aldrei minna
// en 0,6, því nýjar tölur gera endurtekningu gagnlega. Próf á tíma og upprifjun nota áfram weight().
export const STALE_DAYS = 14;
const DAY_MS = 864e5;
export function masteryWeight(e, state, now = Date.now()) {
  const p = state.items[e.gid];
  let w;
  if (isDue(p, now)) w = 5;
  else if (!p || !p.n) w = 3;
  else if (inBank(p)) w = 1.5;
  else {
    w = p.streak >= 3 ? 0.15 : p.streak === 2 ? 0.35 : p.streak === 1 ? 0.8 : 1.5;
    if (p.last && now - p.last > STALE_DAYS * DAY_MS) w = Math.min(1, w * 2);
  }
  return e.kind === 'gen' ? Math.max(0.6, w) : w;
}

/** Margfaldari flokks eftir kunnáttu núna (acc úr readiness): 0,5 + 1,5 × (1 − acc). 50% → 1,25, 90% → 0,65. */
export const topicFactor = acc => 0.5 + 1.5 * (1 - acc);

// Spjöld: merkt „sýna aftur“ 4, ósnert 3, séð 1 (eins og á gömlu síðunum).
export const cardWeight = (e, state) => { const p = state.items[e.gid]; return p && p.again ? 4 : p ? 1 : 3; };

/** Vegið úrtak úr `list`, framhjá gid-um í `avoid` ef hægt er. */
export function weightedPick(list, avoid, state, rnd = Math.random, w = weight) {
  const pool = list.filter(e => !avoid.includes(e.gid));
  const use = pool.length ? pool : list;
  const tot = use.reduce((s, e) => s + w(e, state), 0);
  let x = rnd() * tot;
  for (const e of use) { x -= w(e, state); if (x <= 0) return e; }
  return use[use.length - 1];
}

export function shuffle(a, rnd = Math.random) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Býr til tilvik færslu: fast atriði eða ný keyrsla rafals. Valkostum og (óröðuðum) pörunarröðum er stokkað. */
export function instantiate(course, e, rnd = Math.random) {
  let b;
  if (e.kind === 'gen') {
    const at = e.key.lastIndexOf('@');
    const id = at > 0 ? e.key.slice(0, at) : e.key, l = at > 0 ? +e.key.slice(at + 1) : undefined;
    const g = course.gens.find(x => x.id === id);
    b = { ...g.f(l), id: g.id, gid: e.gid, key: e.key, topic: g.topic, level: e.level, source: 'gen', quick: !!g.quick, src: `${course.genLabel || 'Rafall'} · ${g.name}` };
  } else {
    b = { ...course.items.find(x => x.id === e.key), gid: e.gid, key: e.key };
  }
  if (b.type === 'mc' || b.type === 'multi') {
    const idx = shuffle(b.o.map((_, i) => i), rnd);
    b = { ...b, o: idx.map(i => b.o[i]), a: b.type === 'mc' ? idx.indexOf(b.a) : b.a.map(x => idx.indexOf(x)).sort((x, y) => x - y) };
  }
  if (b.type === 'match' && !b.ord) b = { ...b, rows: shuffle(b.rows, rnd) };
  return b;
}

/** Staða flokks: tilraunir, rétt, hve margar færslur hafa sést og hlutfall réttra. Spjöld teljast ekki með.
 *  Skrifleg dæmi með stigum (HAG101G) gilda eftir stigum: hlutfall = Σ stig / Σ hámark, eins og á gömlu síðunni. */
export function topicStats(course, state, topic, filter = e => e.type !== 'card', level) {
  let n = 0, c = 0, seen = 0, total = 0, num = 0, den = 0;
  for (const e of entriesOf(course)) {
    if (e.topic !== topic || !filter(e) || (level !== undefined && e.level !== level)) continue;
    total++;
    const p = state.items[e.gid];
    if (p) { n += p.n; c += p.c; seen++; num += p.m ? p.p : p.c; den += p.m ? p.m : p.n; }
  }
  return { n, c, seen, total, pct: den ? num / den : null };
}

/** k veikustu flokkarnir (upprifjunarflokkar undanskildir), ósnertir taldir 50%; vegnir með vægi á prófi ef það er gefið.
 *  Í fagi með sjálfsmati (HAG101G) gildir forgangsröðin í engine/self.js í staðinn. */
export function weakest(course, state, k = 2, filter) {
  if (hasSelf(course)) return byPriority(course, state).slice(0, k);
  // með vægi á prófi: forgangur = (1 − hlutfall réttra) × hlutdeild á prófinu, eins og sjálfsmatið í 101
  const sh = examShares(course);
  if (sh) return course.topics.filter(t => !t.review && !t.off).map(t => ({ t: t.id, s: topicStats(course, state, t.id, filter) }))
    .map(x => ({ ...x, p: (1 - (x.s.pct ?? 0.5)) * sh[x.t] }))
    .sort((a, b) => (b.p - a.p) || (a.s.n - b.s.n)).slice(0, k).map(x => x.t);
  return course.topics.filter(t => !t.review && !t.off).map(t => ({ t: t.id, s: topicStats(course, state, t.id, filter) }))
    .sort((a, b) => ((a.s.pct ?? 0.5) - (b.s.pct ?? 0.5)) || (a.s.n - b.s.n)).slice(0, k).map(x => x.t);
}

/** Heiti uppruna í síum fags. */
export function sourceLabel(course, source, defaults) {
  return (course.sourceLabels && course.sourceLabels[source]) || defaults[source];
}
