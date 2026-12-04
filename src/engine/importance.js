// Mikilvægi æfinga fyrir prófið. Tvennt ræður:
//   1. hlutdeild flokks á prófinu (examShares): úr examWeights (101), blueprint (108G), quota (103G, 107G) eða
//      parts (106G). Flokkur sem prófið spyr ekki beint um fær lágmarkið MIN_SHARE svo hann hverfi ekki.
//   2. stig dæmisins (tierOf) úr flokkunarskrá fagsins (src/courses/importance/<fag>.js):
//      kjarni = eins og á prófi, grunnur = undirstaða (sjálfgefið), jadar = sjaldan á prófi.
//      Gömul prófdæmi eru alltaf kjarni; spjöld eru ekki flokkuð.
// Vægisfallið (importanceWeight) lætur hvern flokk fá hlutdeild eftir vægi á prófinu, sama hve mörg dæmi hann hefur;
// innan flokks ráða stig dæmisins og kunnáttan (masteryWeight í practice.js). Með `acc` (hlutfall rétts í hverjum
// flokki núna, úr readiness) fær veikur flokkur meira en hlutdeild hans á prófinu og sterkur minna (topicFactor).

import { masteryWeight, topicFactor } from './practice.js';

export const TIERS = {
  kjarni: { f: 3, label: 'Eins og á prófi' },
  grunnur: { f: 1, label: 'Undirstaða' },
  jadar: { f: 0.25, label: 'Sjaldan á prófi' }
};
export const MIN_SHARE = 0.03;

export const hasImportance = course => !!course.importance;

const shareCache = new WeakMap();

/** Hlutdeild hvers flokks á prófinu (summa 1), eða null ef fagið gefur ekkert vægi. Upprifjunarflokkar fá 0. */
export function examShares(course) {
  if (shareCache.has(course)) return shareCache.get(course);
  let raw = null;
  if (course.examWeights) raw = { ...course.examWeights };
  else {
    const f = (course.examFormats || []).find(x => x.pick && ['blueprint', 'quota', 'parts'].includes(x.pick.by));
    if (f && f.pick.by === 'blueprint') {
      raw = {};
      for (const s of f.pick.sections) {
        // dæmi n á prófunum getur verið í mismunandi flokkum eftir árum: vægið skiptist á þá
        const ts = s.ids.map(id => (course.items.find(i => i.id === id) || {}).topic).filter(Boolean);
        for (const t of ts) raw[t] = (raw[t] || 0) + s.weight / ts.length;
      }
    } else if (f) raw = { ...f.pick.quota };
  }
  let out = null;
  if (raw) {
    const ts = course.topics.filter(t => !t.review && !t.off).map(t => t.id);   // off: ekki til prófs
    const tot = ts.reduce((s, t) => s + (raw[t] || 0), 0);
    const sh = Object.fromEntries(ts.map(t => [t, Math.max((raw[t] || 0) / tot, MIN_SHARE)]));
    const n = Object.values(sh).reduce((a, b) => a + b, 0);
    out = Object.fromEntries(course.topics.map(t => [t.id, (sh[t.id] || 0) / n]));
  }
  shareCache.set(course, out);
  return out;
}

/** Flokkun færslu eða atriðis: {tier, ref}. Rafall á stigi l les fyrst 'id@l', svo 'id'. */
export function importanceOf(course, e) {
  if (e.type === 'card') return null;
  if (e.source === 'old') return { tier: 'kjarni', ref: null };
  const m = course.importance;
  if (!m) return null;
  const key = e.key || e.id;
  const base = key && key.includes('@') ? key.slice(0, key.lastIndexOf('@')) : key;
  const x = m[key] || m[base];
  return x ? { tier: x[0], ref: x[1] || null } : { tier: 'grunnur', ref: null };
}

export const tierOf = (course, e) => (importanceOf(course, e) || { tier: 'grunnur' }).tier;

/**
 * Vægisfall fyrir weightedPick yfir `list`:
 *   masteryWeight(e) × þáttur(stig) × hlutdeild(flokks) / Σ þátta flokksins í listanum × topicFactor(acc flokks).
 * `acc` = { flokkur: hlutfall rétts núna } (readiness(...).topics); án þess er margfaldari flokks 1.
 */
export function importanceWeight(course, list, now = Date.now(), acc = null) {
  const sh = examShares(course), imp = hasImportance(course);
  const tf = t => acc && acc[t] !== undefined ? topicFactor(acc[t]) : 1;
  const f = e => imp ? TIERS[tierOf(course, e)].f : 1;
  const mass = {};
  for (const e of list) mass[e.topic] = (mass[e.topic] || 0) + f(e);
  return (e, state) => masteryWeight(e, state, now) * f(e) * tf(e.topic) * (sh ? (sh[e.topic] || MIN_SHARE) / mass[e.topic] : 1);
}
