// Tegundir dæma innan flokka (src/courses/kinds/): hvert dæmi og hver rafall í fagi með `course.kinds` er í einni
// tegund, og hvert dæmi er annað hvort reikni- eða skilningsdæmi. Aðeins merkingar ofan á dæmin: auðkenni og
// geymslan breytast ekki. Notað í views/practice.js (síur) og views/overview.js (staðan eftir tegundum).

const maps = new WeakMap();   // fag → { kind: auðkenni dæmis → tegund, text, calc, item: auðkenni → dæmi }

function mapOf(c) {
  if (!maps.has(c)) {
    const kind = new Map();
    for (const g of c.kinds.groups) for (const id of g.ids) kind.set(id, g);
    maps.set(c, { kind, text: new Set(c.kinds.text || []), calc: new Set(c.kinds.calc || []), item: new Map(c.items.map(x => [x.id, x])) });
  }
  return maps.get(c);
}

export const hasKinds = c => !!(c && c.kinds);
/** Auðkenni dæmis eða rafals án stigs (rafall `g-x@2` → `g-x`). */
const baseKey = e => (e.kind === 'gen' ? e.key.split('@')[0] : e.key);

/** Tegundin sem færslan (úr entriesOf) tilheyrir, eða null. */
export function kindOf(c, e) {
  if (!hasKinds(c)) return null;
  return mapOf(c).kind.get(baseKey(e)) || null;
}

/** Tegundir flokks (eða allra flokka) í röð. */
export const kindsOf = (c, topic) => (hasKinds(c) ? c.kinds.groups.filter(g => topic === undefined || g.topic === topic) : []);
export const kindById = (c, id) => (hasKinds(c) ? c.kinds.groups.find(g => g.id === id) || null : null);
/** Lausnaleið tegundar ({ cue, steps, traps, casio?, spot? }, kinds/<fag>-leidir.js), eða null. */
export const wayOf = (c, id) => (hasKinds(c) && c.kinds.ways && c.kinds.ways[id]) || null;
/** Kafli á útprentaða blaðinu sem leiðin vísar á ({ page, box, name }), eða null. */
export function spotOf(c, key) {
  const t = key && c.aids && c.aids.tabs.find(x => x.spots && x.spots[key]);
  return t ? t.spots[key] : null;
}

/**
 * Reiknidæmi? Rafalar, tölusvör og dæmi í skrefum eru reikni, spjöld skilnings, krossar reikni ef rétta svarið
 * inniheldur tölu (nema þeir séu taldir upp í `text`/`calc` í gögnunum).
 */
export function isCalc(c, e, item) {
  const m = hasKinds(c) ? mapOf(c) : null, key = baseKey(e);
  if (m && m.text.has(key)) return false;
  if (m && m.calc.has(key)) return true;
  if (e.kind === 'gen' || e.type === 'num' || e.type === 'steps') return true;
  if (e.type === 'card') return false;
  if (e.type === 'mc') {
    const it = item || (m ? m.item.get(e.key) : c.items.find(x => x.id === e.key));
    return !!it && /\d/.test(String(it.o[it.a]).replace(/<[^>]+>/g, ''));
  }
  return false;
}
