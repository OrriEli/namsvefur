// Villubanki með dreifðri endurtekningu, einn banki þvert á fög:
//  - rangt svar → hólf 1 (á tíma eftir 1 dag); rangt í hvaða hólfi sem er → aftur í hólf 1
//  - rétt svar þegar atriðið er á tíma → næsta hólf: 1, 3, 7, 16 dagar; rétt í hólfi 16 → út
//  - rétt svar áður en atriðið er á tíma breytir ekki hólfinu
//  - rétt svar merkt „Gisk“ → hólf 1 (kemur aftur eftir 1 dag), því það sýnir ekki að atriðið sé lært
//  - rétt svar með formúlublaðið opið (`aid`, HAG103G) gefur aðeins hluta stiganna og telst eins og „Gisk“:
//    hálft í matinu á prófinu og aftur á morgun, því það sýnir ekki að atriðið sé lært án blaðsins
//  - rangt svar þótt merkt væri „Viss“ fær sérmerki (sureWrong) sem fylgir atriðinu þar til það fer út
// Rafalar koma aftur með nýjum tölum, því hver keyrsla er nýtt tilvik sama rafals.
//  - þegar lokapróf fags er búið hverfa dæmi þess úr bankanum (síað, ekki eytt: framvindan helst óbreytt)

import { EXAMS } from '../config.js';

export const BOXES = [1, 3, 7, 16];
export const DAY = 864e5;

/**
 * Skráir svar á atriði og uppfærir bankann. Skilar true ef svarið telst rétt.
 * `pts`/`max`: stig skriflegs dæmis (HAG101G), svo staðan sé hlutfall stiga eins og á gömlu síðunni.
 * `conf`: öryggismat ('viss' | 'halfviss' | 'gisk').
 * `aid`: formúlublaðið var opið; hlutfall stiganna sem svarið gefur (0,5 í HAG103G). Rétt eða rangt ræðst af
 * fullu svarinu, en `score` og `pts` lækka og rétt svar er skráð eins og „Gisk“.
 */
export function recordAnswer(state, gid, score, { passScore = 1, now = Date.now(), pts, max, conf, aid } = {}) {
  const p = state.items[gid] || (state.items[gid] = { n: 0, c: 0, streak: 0 });
  const ok = score >= passScore - 1e-9;
  if (aid) { score *= aid; if (pts !== undefined) pts *= aid; if (ok) conf = 'gisk'; }
  p.n++; p.c += score; p.last = now;
  if (max !== undefined) { p.p = (p.p || 0) + pts; p.m = (p.m || 0) + max; }
  if (conf) p.conf = conf; else delete p.conf;
  if (ok) {
    p.streak++;
    if (conf === 'gisk') { p.box = BOXES[0]; p.due = now + BOXES[0] * DAY; }
    else if (p.box && isDue(p, now)) {
      const i = BOXES.indexOf(p.box);
      if (i < 0 || i === BOXES.length - 1) leaveBank(p);
      else { p.box = BOXES[i + 1]; p.due = now + p.box * DAY; }
    }
  } else {
    p.streak = 0; p.box = BOXES[0]; p.due = now + BOXES[0] * DAY;
    if (conf === 'viss') p.sureWrong = true;
  }
  delete p.hits;
  return ok;
}

function leaveBank(p) { delete p.box; delete p.due; delete p.sureWrong; delete p.hits; }

export const inBank = p => !!(p && p.box);
export const isDue = (p, now = Date.now()) => !!(p && p.box && (p.due ?? 0) <= now);

/** Er lokaprófi fagsins lokið (upphaf + lengd liðin)? Próf án dagsetningar er ekki búið. */
export function examOver(courseId, now = Date.now(), exams = EXAMS) {
  const x = exams.find(e => e.course === courseId && e.kind === 'loka' && e.at);
  return !!x && Date.parse(x.at) + (x.minutes || 0) * 60e3 <= now;
}
const courseOf = gid => gid.slice(0, gid.indexOf(':'));

/** Alþjóðleg auðkenni í bankanum, valkvætt aðeins fyrir eitt fag. Fög sem lokið hafa lokaprófi eru ekki með. */
export function bankIds(state, courseId, now = Date.now()) {
  return Object.keys(state.items).filter(gid => inBank(state.items[gid]) && (!courseId || gid.startsWith(courseId + ':')) && !examOver(courseOf(gid), now));
}

/** Auðkenni sem eru á tíma núna, elst fyrst. */
export function dueIds(state, courseId, now = Date.now()) {
  return bankIds(state, courseId, now).filter(g => isDue(state.items[g], now)).sort((a, b) => state.items[a].due - state.items[b].due);
}

/** Hvenær næsta atriði verður á tíma (ms), eða null. */
export function nextDue(state, courseId, now = Date.now()) {
  const t = bankIds(state, courseId, now).map(g => state.items[g].due ?? 0).filter(d => d > now);
  return t.length ? Math.min(...t) : null;
}
