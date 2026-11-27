// Formúlublaðið við hliðina á dæmunum: spjald sem opnast á Æfingu og í prófum á tíma, svo ekki þurfi að skipta
// um flipa. Efnið er það sem fylgir prófinu (src/courses/aids): í HAG108G formúlublað kennarans og töflurnar,
// í HAG106G eigið A4-blað Orra (engine/a4sheet.js). Á breiðum skjá er spjaldið hægra megin við dæmið; á mjóum
// skjá rennur það upp neðan frá og dæmið skrunast fyrir ofan. Flýtilykill: T.
//
// Notkun í sýn:  html = withAids(c, state, efni) · smell: if (aidsClick(e, c, endurteikna)) return;
//                lykill: if (aidsKey(e, c, endurteikna)) return; · skrunstaða: const back = keepAidsScroll(el); …; back();

import { esc } from '../ui/dom.js';
import { buildA4, sheetChoice, children } from '../engine/a4sheet.js';

const ui = new Map();   // { open, tab, big } fyrir hvert fag; lifir á milli dæma og flipa
const uiOf = c => ui.get(c.id) || (ui.set(c.id, { open: false, tab: c.aids.tabs[0].id, big: false }), ui.get(c.id));
const a4cache = new Map();   // fag → { ts, pages }: blaðið er sett saman aðeins þegar valinu er breytt

export const hasAids = c => !!c.aids;
export const aidsOpen = c => hasAids(c) && uiOf(c).open;

/** Hnappurinn sem opnar og lokar spjaldinu (í stiku æfingar eða prófs). */
export function aidsButton(c) {
  if (!hasAids(c)) return '';
  const open = uiOf(c).open;
  return `<button class="btn small" data-act="aids" aria-expanded="${open}" aria-controls="aids" title="${esc(c.aids.title)} (T)">${open ? 'Loka blaði' : 'Blað'} <kbd>T</kbd></button>`;
}

function a4pages(c, state) {
  const mine = sheetChoice(state, c.id);
  const hit = a4cache.get(c.id);
  if (hit && hit.ts === mine.ts) return hit.pages;
  const pages = children(buildA4(c.sheet.a4.html, mine)).filter(x => x.startsWith('<article'));
  a4cache.set(c.id, { ts: mine.ts, pages });
  return pages;
}

function body(c, state, tab) {
  if (tab.html) return tab.html;
  if (tab.section) { const s = c.sheet.sections.find(x => x.id === tab.section); return s ? s.html : ''; }
  if (tab.page !== undefined) return `<div class="a4wrap aids-a4">${a4pages(c, state)[tab.page] || ''}</div>`;
  return '';
}

/** Vefur efni sýnar (dæmið) og spjaldið saman. Án blaðs er efninu skilað óbreyttu. */
export function withAids(c, state, inner) {
  if (!hasAids(c)) return inner;
  const u = uiOf(c);
  if (!u.open) return `<div class="aidlay">${inner}</div>`;
  const tab = c.aids.tabs.find(t => t.id === u.tab) || c.aids.tabs[0];
  const tabs = c.aids.tabs.map(t => `<button data-aid-tab="${t.id}" aria-pressed="${t.id === tab.id}">${esc(t.label)}</button>`).join('');
  return `<div class="aidlay open"><div class="aidmain">${inner}</div>
    <aside class="aids" id="aids" aria-label="${esc(c.aids.title)}">
      <div class="aids-head"><b>${esc(c.aids.title)}</b><span class="row" style="gap:6px">${c.aids.a4 ? `<button class="btn small" data-act="aid-big" aria-pressed="${u.big}">${u.big ? 'Minnka' : 'Stækka'}</button>` : ''}<button class="btn small" data-act="aids" aria-label="Loka blaðinu">×</button></span></div>
      <div class="seg aids-tabs" role="tablist">${tabs}</div>
      <div class="aids-body sheet${u.big ? ' big' : ''}">${body(c, state, tab)}</div>
    </aside></div>`;
}

/** Smellur í sýninni: skilar true ef hann tilheyrði spjaldinu. */
export function aidsClick(e, c, redraw) {
  if (!hasAids(c)) return false;
  const u = uiOf(c);
  if (e.target.closest('[data-act="aids"]')) { u.open = !u.open; redraw(); return true; }
  const t = e.target.closest('[data-aid-tab]'); if (t) { u.tab = t.dataset.aidTab; redraw(); return true; }
  if (e.target.closest('[data-act="aid-big"]')) { u.big = !u.big; redraw(); return true; }
  return !!e.target.closest('#aids');
}

/** T opnar og lokar spjaldinu (Esc lokar). */
export function aidsKey(e, c, redraw) {
  if (!hasAids(c)) return false;
  const u = uiOf(c);
  if (e.key === 't' || e.key === 'T') { e.preventDefault(); u.open = !u.open; redraw(); return true; }
  if (e.key === 'Escape' && u.open) { e.preventDefault(); u.open = false; redraw(); return true; }
  return false;
}

/** Heldur skrunstöðu spjaldsins þegar sýnin teiknar sig upp á nýtt (eftir hvert svar). */
export function keepAidsScroll(el) {
  const b = el.querySelector('.aids-body'); const y = b ? b.scrollTop : 0, x = b ? b.scrollLeft : 0;
  return () => { const n = el.querySelector('.aids-body'); if (n) { n.scrollTop = y; n.scrollLeft = x; } };
}
