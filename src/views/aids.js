// Formúlublaðið við hliðina á dæmunum: spjald sem opnast á Æfingu og í prófum á tíma, svo ekki þurfi að skipta
// um flipa. Efnið er það sem fylgir prófinu (src/courses/aids): í HAG108G formúlublað kennarans og töflurnar,
// í HAG106G eigið A4-blað Orra (engine/a4sheet.js). Á breiðum skjá er spjaldið hægra megin við dæmið; á mjóum
// skjá rennur það upp neðan frá og dæmið skrunast fyrir ofan. Flýtilykill: T.
// Síður sem eru myndir (flipi með `pages`) má þysja: hnapparnir − / + / Passa, Ctrl + skrun (eða klípa á
// snertifleti), klípa með tveimur fingrum, tvísmella; músin dregur blaðið til.
// Blað með `cost` (HAG103G) kostar: dæmi sem er svarað með blaðið opið gefur aðeins það hlutfall stiganna
// (views/player.js, engine/exam.js). Hnappurinn og spjaldið segja frá því og blaðið lokast við næsta dæmi.
//
// Notkun í sýn:  html = withAids(c, state, efni) · smell: if (aidsClick(e, c, endurteikna)) return;
//                lykill: if (aidsKey(e, c, endurteikna)) return; · skrunstaða: const back = keepAidsScroll(el); …; back();
// „Sjá á blaðinu“: hnappur með `data-spot="lykill"` (lykill í `spots` myndaflipa, t.d. HAG106G) opnar spjaldið á þeim
// flipa, þysjar að kaflanum og rammar hann inn. aidsClick sér um það; sýnin þarf ekkert annað.

import { esc } from '../ui/dom.js';
import { buildA4, sheetChoice, children } from '../engine/a4sheet.js';

const ui = new Map();   // { open, tab, big } fyrir hvert fag; lifir á milli dæma og flipa
const uiOf = c => ui.get(c.id) || (ui.set(c.id, { open: false, tab: c.aids.tabs[0].id, big: false, zoom: 1 }), ui.get(c.id));
const Z_MIN = 1, Z_MAX = 5, Z_STEP = 1.25;
const a4cache = new Map();   // fag → { ts, pages }: blaðið er sett saman aðeins þegar valinu er breytt

export const hasAids = c => !!c.aids;
export const aidsOpen = c => hasAids(c) && uiOf(c).open;
/** Hlutfall stiga sem dæmi gefur ef blaðið er opið á meðan því er svarað, eða null ef blaðið kostar ekkert. */
export const aidCost = c => (hasAids(c) && c.aids.cost) || null;
/** Er blaðið opið og kostar það stig (dæmið sem er á skjánum fær þá aðeins hluta stiganna)? */
export const aidCharged = c => !!aidCost(c) && aidsOpen(c);
/** Lokar spjaldinu (þegar næsta dæmi birtist, svo blaðið kosti ekki í því líka). */
export function closeAids(c) { if (hasAids(c)) uiOf(c).open = false; }
const costText = c => `Dæmi sem þú svarar með blaðið opið gefur ${c.aids.cost === 0.5 ? 'hálft stig' : `${Math.round(c.aids.cost * 100)}% stiga`}`;

/** Hnappurinn sem opnar og lokar spjaldinu (í stiku æfingar eða prófs). */
export function aidsButton(c) {
  if (!hasAids(c)) return '';
  const open = uiOf(c).open;
  return `<button class="btn small" data-act="aids" aria-expanded="${open}" aria-controls="aids" title="${esc(c.aids.title)} (T)${aidCost(c) ? `. ${costText(c)}.` : ''}">${open ? 'Loka blaði' : 'Blað'} <kbd>T</kbd></button>`;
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
  if (tab.pages) {
    const u = uiOf(c), z = u.zoom, sp = u.spot && tab.spots && tab.spots[u.spot];
    const mark = i => {
      if (!sp || sp.page !== i) return '';
      const [x0, y0, x1, y1] = sp.box, P = (v, d) => (100 * v / d).toFixed(2) + '%';
      return `<span class="zspot" style="left:${P(x0, tab.w)};top:${P(y0, tab.h)};width:${P(x1 - x0, tab.w)};height:${P(y1 - y0, tab.h)}" aria-hidden="true"></span>`;
    };
    return `<div class="zoompages" style="width:${z * 100}%">${tab.pages.map((src, i) =>
      `<div class="zpage"><img src="${src}" alt="${esc(tab.alt)}, bls. ${i + 1}" width="${tab.w}" height="${tab.h}" draggable="false" decoding="async"${i && !(sp && sp.page === i) ? ' loading="lazy"' : ''}>${mark(i)}</div>`).join('')}</div>`;
  }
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
  const zbar = tab.pages ? `<div class="zoombar"><button class="btn small" data-zoom="out" aria-label="Minnka">−</button><output class="zoompct" aria-live="polite">${Math.round(u.zoom * 100)}%</output><button class="btn small" data-zoom="in" aria-label="Stækka">+</button><button class="btn small" data-zoom="fit">Passa</button><span class="hint">Ctrl + skrun, klípa eða tvísmella</span></div>` : '';
  return `<div class="aidlay open"><div class="aidmain">${inner}</div>
    <aside class="aids" id="aids" data-aids="${c.id}" aria-label="${esc(c.aids.title)}">
      <div class="aids-head"><b>${esc(c.aids.title)}</b><span class="row" style="gap:6px">${c.aids.a4 ? `<button class="btn small" data-act="aid-big" aria-pressed="${u.big}">${u.big ? 'Minnka' : 'Stækka'}</button>` : ''}<button class="btn small" data-act="aids" aria-label="Loka blaðinu">×</button></span></div>
      ${aidCost(c) ? `<p class="hint aids-cost">${costText(c)}. Á prófinu eru engin hjálpargögn.</p>` : ''}${c.aids.tabs.length > 1 ? `<div class="seg aids-tabs" role="tablist">${tabs}</div>` : ''}
      ${zbar}<div class="aids-body sheet${u.big ? ' big' : ''}${tab.pages ? ' zoombody' : ''}">${body(c, state, tab)}</div>
    </aside></div>`;
}

/** Smellur í sýninni: skilar true ef hann tilheyrði spjaldinu. */
export function aidsClick(e, c, redraw) {
  if (!hasAids(c)) return false;
  const u = uiOf(c);
  if (e.target.closest('[data-act="aids"]')) { u.open = !u.open; u.spot = null; redraw(); return true; }
  const t = e.target.closest('[data-aid-tab]'); if (t) { u.tab = t.dataset.aidTab; u.spot = null; if (c.aids.tabs.find(x => x.id === u.tab && x.pages)) u.ptab = u.tab; redraw(); return true; }
  const sp = e.target.closest('[data-spot]'); if (sp && showSpot(c, sp.dataset.spot)) { redraw(); setTimeout(() => focusSpot(c)); return true; }
  if (e.target.closest('[data-act="aid-big"]')) { u.big = !u.big; redraw(); return true; }
  const zb = e.target.closest('[data-zoom]');
  if (zb) {
    const b = zb.closest('#aids').querySelector('.zoombody'), d = zb.dataset.zoom;
    if (b) zoomTo(b, u, d === 'fit' ? Z_MIN : d === 'in' ? u.zoom * Z_STEP : u.zoom / Z_STEP);
    return true;
  }
  return !!e.target.closest('#aids');
}

/** Myndaflipinn sem „Sjá á blaðinu“ á að nota (Blaðið kallar á þetta þegar útgáfa blaðsins er valin). */
export function preferPages(c, tabId) {
  if (!hasAids(c) || !c.aids.tabs.some(t => t.id === tabId && t.pages)) return;
  const u = uiOf(c); u.ptab = tabId;
  if (c.aids.tabs.some(t => t.id === u.tab && t.pages)) u.tab = tabId;
}

/** Opnar spjaldið á myndaflipanum sem á kaflann `key` og merkir hann. Skilar false ef enginn flipi á hann. */
export function showSpot(c, key) {
  if (!hasAids(c)) return false;
  // blaðið sem síðast var skoðað (t.d. nýja blaðið) gengur fyrir, annars fyrsti myndaflipinn sem á kaflann
  const has = t => t.pages && t.spots && t.spots[key];
  const u0 = uiOf(c), tab = c.aids.tabs.find(t => t.id === u0.ptab && has(t)) || c.aids.tabs.find(has); if (!tab) return false;
  Object.assign(uiOf(c), { open: true, tab: tab.id, spot: key });
  return true;
}

/** Eftir teikningu: þysjar svo merkti kaflinn fylli breidd spjaldsins og skrunar að honum. */
export function focusSpot(c) {
  const u = uiOf(c), tab = c.aids.tabs.find(t => t.id === u.tab), sp = tab && tab.spots && tab.spots[u.spot];
  const b = typeof document !== 'undefined' && document.querySelector(`#aids[data-aids="${c.id}"] .zoombody`);
  if (!sp || !b) return;
  const f = (sp.box[2] - sp.box[0]) / tab.w;
  zoomTo(b, u, Math.min(Z_MAX, Math.max(Z_MIN, 0.94 / f)));
  const m = b.querySelector('.zspot'); if (!m) return;
  const go = () => {
    const r = b.getBoundingClientRect(), q = m.getBoundingClientRect();
    b.scrollLeft += q.left - r.left - 8; b.scrollTop += q.top - r.top - 8;
  };
  const img = m.parentElement.querySelector('img');
  if (img && !img.complete) img.addEventListener('load', go, { once: true });
  go();
}

/** T opnar og lokar spjaldinu (Esc lokar). */
export function aidsKey(e, c, redraw) {
  if (!hasAids(c)) return false;
  const u = uiOf(c);
  if (e.key === 't' || e.key === 'T') { e.preventDefault(); u.open = !u.open; u.spot = null; redraw(); return true; }
  if (e.key === 'Escape' && u.open) { e.preventDefault(); u.open = false; u.spot = null; redraw(); return true; }
  return false;
}

/** Heldur skrunstöðu spjaldsins þegar sýnin teiknar sig upp á nýtt (eftir hvert svar). */
export function keepAidsScroll(el) {
  const b = el.querySelector('.aids-body'); const y = b ? b.scrollTop : 0, x = b ? b.scrollLeft : 0;
  return () => { const n = el.querySelector('.aids-body'); if (n) { n.scrollTop = y; n.scrollLeft = x; } };
}

/**
 * Þysjar myndasíðurnar í `b` (.zoombody) í `z` sinnum breidd spjaldsins, svo punkturinn (cx, cy) á skjánum
 * (miðjan ef hann vantar) haldist á sama stað. Breytir aðeins DOM-inu, sýnin er ekki teiknuð upp á nýtt.
 */
export function zoomTo(b, u, z, cx, cy) {
  const pages = b.querySelector('.zoompages'); if (!pages) return;
  z = Math.min(Z_MAX, Math.max(Z_MIN, Math.round(z * 100) / 100));
  if (z === u.zoom) return;
  const r = b.getBoundingClientRect();
  const ox = cx == null ? r.width / 2 : cx - r.left, oy = cy == null ? r.height / 2 : cy - r.top;
  const k = z / u.zoom, x = (b.scrollLeft + ox) * k - ox, y = (b.scrollTop + oy) * k - oy;
  u.zoom = z; pages.style.width = z * 100 + '%';
  b.scrollLeft = x; b.scrollTop = y;
  const pct = b.closest('#aids')?.querySelector('.zoompct'); if (pct) pct.textContent = Math.round(z * 100) + '%';
}

// Bendingar á myndasíðunum. Sýnirnar teikna innihaldið upp á nýtt eftir hvert svar, svo hlustað er á skjalinu.
function installZoom() {
  const at = e => { const b = e.target.closest && e.target.closest('.zoombody'); const a = b && b.closest('#aids'); const u = a && ui.get(a.dataset.aids); return u ? { b, u } : null; };
  document.addEventListener('wheel', e => {   // Ctrl + skrun; klíp á snertifleti kemur líka svona í Chrome/Firefox
    if (!e.ctrlKey) return; const h = at(e); if (!h) return;
    e.preventDefault(); zoomTo(h.b, h.u, h.u.zoom * Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY);
  }, { passive: false });
  let g = null;   // Safari: klíp á snertifleti
  document.addEventListener('gesturestart', e => { const h = at(e); if (!h) return; e.preventDefault(); g = { ...h, z0: h.u.zoom }; });
  document.addEventListener('gesturechange', e => { if (!g) return; e.preventDefault(); zoomTo(g.b, g.u, g.z0 * e.scale, e.clientX, e.clientY); });
  document.addEventListener('gestureend', () => { g = null; });
  document.addEventListener('dblclick', e => {
    const h = at(e); if (!h) return;
    e.preventDefault(); zoomTo(h.b, h.u, h.u.zoom > 1.05 ? Z_MIN : 2.5, e.clientX, e.clientY);
  });
  // tveir fingur klípa; músin dregur blaðið til (fingur skruna sjálfir)
  const pts = new Map(); let pinch = null, drag = null;
  const dist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const mid = () => { const [a, b] = [...pts.values()]; return [(a.x + b.x) / 2, (a.y + b.y) / 2]; };
  document.addEventListener('pointerdown', e => {
    const h = at(e); if (!h) return;
    if (e.pointerType === 'touch') {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) pinch = { ...h, d0: dist(), z0: h.u.zoom };
    } else if (e.button === 0 && e.target.tagName === 'IMG') {
      drag = { b: h.b, x: e.clientX, y: e.clientY, l: h.b.scrollLeft, t: h.b.scrollTop };
      h.b.classList.add('dragging'); e.preventDefault();
    }
  });
  document.addEventListener('pointermove', e => {
    if (pts.has(e.pointerId)) {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size === 2) { const [x, y] = mid(); zoomTo(pinch.b, pinch.u, pinch.z0 * dist() / pinch.d0, x, y); }
    } else if (drag) { drag.b.scrollLeft = drag.l - (e.clientX - drag.x); drag.b.scrollTop = drag.t - (e.clientY - drag.y); }
  });
  const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (drag) { drag.b.classList.remove('dragging'); drag = null; } };
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}
if (typeof document !== 'undefined') installZoom();
