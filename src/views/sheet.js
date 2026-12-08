// Blaðið: orðrétt HTML gömlu síðunnar, samsett úr köflum. HAG106G hefur líka A4-formúlublað til að prenta,
// sem Orri getur breytt í sitt eigið (engine/a4sheet.js): fela kafla og línur, færa kafla á milli hliða og bæta
// við eigin línum. Valið vistast í settings.sheet[fag]; viðvörun birtist ef hlið rúmar ekki allt.
// Tenglar í Blaði HAG101G (data-toc, data-sgo, data-sq, data-exam) opna kafla, æfingu, hraðæfingu eða próf.
// ?k=<kafli> skrunar að kafla. Fag með annarri útgáfu blaðsins (`sheet.a4.alt`, HAG106G: nýja blaðið 8. des.) fær
// valið „Þitt blað · Nýja blaðið“; nýja blaðinu er ekki breytt. ?a4=nytt (eða ?a4=mitt) opnar A4-flipann í þeirri útgáfu.
// ?k=<kafli> skrunar að kafla. Í fagi með sjálfsmati (HAG101G) fær hver kafli sem tilheyrir flokki reit fyrir
// mat 0–10 í fyrirsögninni; það vistast strax (engine/self.js).

import { hasSelf, selfOf, setSelf, selfCls } from '../engine/self.js';
import { buildA4, isCustom, sheetChoice } from '../engine/a4sheet.js';
import { topicStats } from '../engine/practice.js';
import { esc } from '../ui/dom.js';
import { preferPages } from './aids.js';

const tabs = new Map();   // valinn flipi (listi eða A4) hvers fags
const edits = new Set();  // fög þar sem A4-blaðið er í breytingaham
const vers = new Map();   // útgáfa A4-blaðsins sem er sýnd: 'mine' (blað Orra) eða 'alt' (nýja blaðið)
const EMPTY = { hide: [], side: {}, notes: [], ts: 0 };

function colorSelf(lab, v) { lab.classList.remove('lo', 'mid', 'hi'); const k = selfCls(v); if (k) lab.classList.add(k); }

export function render({ el, course: c, query, go, store }) {
  const sh = c.sheet;
  const qa = query && query.get('a4');
  if (sh.a4 && qa) { tabs.set(c.id, 'a4'); if (sh.a4.alt) vers.set(c.id, qa === 'mitt' ? 'mine' : 'alt'); }
  const tab = sh.a4 ? tabs.get(c.id) || 'list' : 'list';
  const alt = sh.a4 && sh.a4.alt && (vers.get(c.id) || 'alt') === 'alt';
  const editing = edits.has(c.id) && !alt;
  const mine = sh.a4 ? (alt ? EMPTY : sheetChoice(store.state, c.id)) : null;
  const a4html = alt ? sh.a4.alt.html : sh.a4 && sh.a4.html;
  const vseg = sh.a4 && sh.a4.alt ? `<div class="row" style="gap:10px;flex-wrap:wrap"><span class="eyebrow">Útgáfa</span><div class="seg" role="group" aria-label="Útgáfa blaðsins">${[['mine', 'Þitt blað'], ['alt', sh.a4.alt.label]].map(([k, v]) => `<button data-a4v="${k}" aria-pressed="${(alt ? 'alt' : 'mine') === k}">${v}</button>`).join('')}</div>${alt && sh.a4.alt.pdf ? `<a class="btn small" href="${sh.a4.alt.pdf}" download>Sækja PDF</a>` : ''}</div>${alt && sh.a4.alt.note ? `<p class="hint" style="max-width:70ch">${sh.a4.alt.note}</p>` : ''}` : '';
  const seg = sh.a4 ? `<div class="row" style="justify-content:space-between;gap:10px"><div class="seg" role="tablist">${[['list', 'Yfirlit'], ['a4', 'A4 formúlublað']].map(([k, v]) => `<button data-tab="${k}" aria-pressed="${tab === k}">${v}</button>`).join('')}</div>${tab === 'a4' ? `<span class="row" style="gap:8px">${alt ? '' : `<button class="btn small" data-act="a4edit" aria-pressed="${editing}">${editing ? 'Lokið' : 'Breyta blaðinu'}</button>`}<button class="btn small" data-act="print">Prenta / vista PDF</button></span>` : ''}</div>` : '';
  if (tab === 'a4') {
    if (sh.a4.alt && sh.a4.alt.aidsTab) preferPages(c, alt ? sh.a4.alt.aidsTab : sh.a4.alt.mineTab);   // „Sjá á blaðinu“ fylgir útgáfunni
    const custom = !alt && isCustom(mine);
    const pages = buildA4(a4html, mine, { edit: editing, extra: b => pctChip(c, store.state, b.h3), mark: custom ? 'þín útgáfa' : '' });
    el.innerHTML = `<div class="sheet a4mode${editing ? ' a4edit' : ''}">${sh.a4.head}${seg}${vseg}${editing ? editorHTML(mine) : ''}<p class="a4warn" role="status" hidden></p><div class="a4wrap">${pages}</div></div>`;
    // eftir að síðan er komin í útlit, og aftur þegar letur formúlanna (KaTeX) hefur hlaðist: þá stækka þær
    // (letrið byrjar fyrst að hlaðast þegar formúlurnar eru komnar í útlit, svo beðið er eftir því á eftir)
    const recheck = () => { if (el.querySelector('.a4warn')) checkFit(el, a4html, mine); };
    requestAnimationFrame(recheck);
    if (document.fonts) document.fonts.addEventListener('loadingdone', recheck, { once: true });
    setTimeout(recheck, 1500);   // til vara ef letrið var þegar komið
  }
  else {
    el.innerHTML = `<div class="sheet">${sh.head}${sh.sections.map(s => s.html).join('\n\n')}${sh.foot || ''}</div>`;
    if (seg) el.querySelector('.sheet > .stack').insertAdjacentHTML('afterend', seg);
    el.querySelectorAll('.sheet > section').forEach((node, i) => { if (!node.id) node.id = sh.sections[i].id; });
    if (hasSelf(c)) {
      const mine = selfOf(c, store.state).v;
      el.querySelectorAll('.sheet > section').forEach(sec => {
        const n = +sec.id.slice(1); if (!c.self.sections[n]) return;
        const v = mine[n], h = sec.querySelector('h2'); if (!h) return;
        const lab = document.createElement('label'); lab.className = 'selfr';
        lab.innerHTML = `<span>Mat</span><input type="number" id="self-${n}" data-self="${n}" min="0" max="10" step="0.5" inputmode="decimal" value="${v ?? ''}" aria-label="Sjálfsmat á kafla ${n}, 0 til 10"><span>/10</span>`;
        const g = h.querySelector('.go'); if (g) h.insertBefore(lab, g); else h.appendChild(lab);
        colorSelf(lab, v);
      });
    }
  }
  const k = query.get('k');
  if (k) { const node = el.querySelector('#' + CSS.escape(k)); if (node) setTimeout(() => node.scrollIntoView({ block: 'start' }), 50); }

  el.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'a4note') { e.preventDefault(); el.querySelector('[data-act="a4add"]').click(); } };
  el.oninput = e => {
    const n = e.target.dataset.self; if (!n || !hasSelf(c)) return;
    const v = setSelf(c, store.state, n, e.target.value === '' ? null : e.target.value);
    store.save(); colorSelf(e.target.parentNode, v);
  };
  const again = () => { const y = window.scrollY; render({ el, course: c, query: new URLSearchParams(), go, store }); window.scrollTo(0, y); };
  const save = () => { mine.ts = Date.now(); store.save(); again(); };
  el.onchange = e => {
    const box = e.target.closest('[data-a4-box]');
    if (box) { const id = box.dataset.a4Box; mine.hide = box.checked ? mine.hide.filter(x => x !== id) : [...mine.hide, id]; return save(); }
  };
  el.onclick = e => {
    const t = e.target.closest('[data-tab]'); if (t) { tabs.set(c.id, t.dataset.tab); return render({ el, course: c, query: new URLSearchParams(), go, store }); }
    const av = e.target.closest('[data-a4v]'); if (av) { vers.set(c.id, av.dataset.a4v); edits.delete(c.id); return again(); }
    if (e.target.closest('[data-act="print"]')) { if (edits.has(c.id)) { edits.delete(c.id); again(); } return window.print(); }
    if (e.target.closest('[data-act="a4edit"]')) { if (edits.has(c.id)) edits.delete(c.id); else edits.add(c.id); return again(); }
    const ln = e.target.closest('[data-a4-line]');
    if (ln) { const k = ln.dataset.a4Line; mine.hide = mine.hide.includes(k) ? mine.hide.filter(x => x !== k) : [...mine.hide, k]; return save(); }
    const sd = e.target.closest('[data-a4-side]');
    if (sd) { mine.side = { ...mine.side, [sd.dataset.a4Side]: +sd.dataset.to }; return save(); }
    if (e.target.closest('[data-act="a4add"]')) {
      const inp = el.querySelector('#a4note'), side = +el.querySelector('#a4noteside').value;
      if (!inp.value.trim()) return inp.focus();
      mine.notes = [...mine.notes, { side, text: inp.value.trim() }]; save(); return el.querySelector('#a4note')?.focus();
    }
    const del = e.target.closest('[data-a4-del]'); if (del) { mine.notes = mine.notes.filter((_, i) => i !== +del.dataset.a4Del); return save(); }
    if (e.target.closest('[data-act="a4reset"]')) {
      if (!window.confirm('Setja upprunalega blaðið aftur? Faldir kaflar, færslur og eigin línur hverfa.')) return;
      Object.assign(mine, { hide: [], side: {}, notes: [] }); return save();
    }
    const toc = e.target.closest('[data-toc]'); if (toc) { const node = el.querySelector('#' + CSS.escape(toc.dataset.toc)); if (node) node.scrollIntoView({ block: 'start', behavior: 'auto' }); return; }
    const sgo = e.target.closest('[data-sgo]'); if (sgo) { const kind = sgo.dataset.kind; return go(`#/fag/${c.id}/aefing?m=written&t=${sgo.dataset.sgo}${kind && kind !== 'all' ? '&s=' + ({ blad: 'sheet' }[kind] || kind) : ''}`); }
    const sq = e.target.closest('[data-sq]'); if (sq) return go(`#/fag/${c.id}/aefing?m=quick${sq.dataset.sq === 'all' ? '' : '&t=' + sq.dataset.sq}`);
    const x = e.target.closest('[data-exam]'); if (x) return go(`#/fag/${c.id}/prof?start=${x.dataset.exam}`);
  };
}


/** Hlutfall rétts í flokki kaflans (F3, F7–8, F1–2 …), svo auðvelt sé að sleppa því sem er kunnugt. */
function pctChip(c, state, h3) {
  const m = /<span>F(\d+)(?:–(\d+))?<\/span>/.exec(h3); if (!m) return '';
  const from = +m[1], to = m[2] ? +m[2] : from;
  let n = 0, k = 0;
  for (let i = from; i <= to; i++) if (c.topics.some(t => t.id === 'F' + i)) { const s = topicStats(c, state, 'F' + i); n += s.n; k += s.c; }
  return `<span class="a4pct">${n ? Math.round(100 * k / n) + '% rétt' : 'óæft'}</span>`;
}

function editorHTML(mine) {
  const side = s => s === 0 ? 'Framhlið' : 'Bakhlið';
  return `<div class="panel stack a4tools" style="gap:10px">
    <p class="hint">Hakaðu af kafla til að sleppa honum, færðu hann á hina hliðina eða feldu einstakar línur með ×. Þú getur líka bætt við eigin línum; <code>\\( … \\)</code> verður að formúlu.</p>
    <div class="row a4add"><label class="vh" for="a4note">Eigin lína</label><input id="a4note" type="text" placeholder="t.d. Gordon: \\(P_0 = D_1/(r - g)\\)" autocomplete="off">
      <label class="vh" for="a4noteside">Hlið</label><select id="a4noteside"><option value="0">Framhlið</option><option value="1">Bakhlið</option></select>
      <button class="btn small" data-act="a4add">Bæta við</button></div>
    ${mine.notes.length ? `<ul class="a4notes">${mine.notes.map((n, i) => `<li><span class="hint">${side(n.side)}</span> <span>${esc(n.text)}</span> <button class="btn small" data-a4-del="${i}" aria-label="Eyða línunni">Eyða</button></li>`).join('')}</ul>` : ''}
    <div><button class="btn small" data-act="a4reset">Upprunalega blaðið</button></div>
  </div>`;
}

/** Mælir hvort hvor hlið rúmi sitt (afrit án stjórnhnappa, utan skjás) og birtir viðvörun ef ekki. */
function checkFit(el, html, mine) {
  const warn = el.querySelector('.a4warn'); if (!warn) return;
  // mælt bæði í breiddinni sem sést og í prentbreidd (210 mm ≈ 794 px): blaðið skalast með breiddinni,
  // en kafli á mörkunum getur lent hvorum megin eftir námundun
  const shown = el.querySelector('.a4wrap .a4page')?.getBoundingClientRect().width;
  if (!shown) return;   // ekki í útliti (t.d. annar flipi kominn í staðinn)
  const cut = [[], []];
  for (const w of new Set([Math.round(shown), 794])) {
    const probe = document.createElement('div');
    probe.className = 'a4wrap a4probe'; probe.setAttribute('aria-hidden', 'true'); probe.style.width = w + 'px';
    probe.innerHTML = buildA4(html, mine);
    (el.querySelector('.sheet') || document.body).appendChild(probe);   // sömu stílar og blaðið sem sést
    // kafli sem lendir í dálki hægra megin við blaðið sést hvorki á skjá né á prenti
    probe.querySelectorAll('.a4cols').forEach((col, i) => {
      const right = col.getBoundingClientRect().right - 2;
      for (const b of col.querySelectorAll(':scope > .a4b')) if (b.getBoundingClientRect().left >= right) {
        const name = `„${b.querySelector('h3').textContent.replace(/^(\S+?)(?=[A-ZÁÉÍÓÚÝÞÆÖ])/, '$1 ').trim()}“`;
        if (cut[i] && !cut[i].includes(name)) cut[i].push(name);
      }
    });
    probe.remove();
  }
  const msg = ['Framhliðin', 'Bakhliðin'].map((n, i) => cut[i] && cut[i].length ? `${n} er full: ${cut[i].join(', ')} ${cut[i].length > 1 ? 'komast' : 'kemst'} ekki fyrir.` : '').filter(Boolean);
  warn.hidden = !msg.length;
  warn.textContent = msg.length ? `${msg.join(' ')} Slepptu einhverju eða færðu á hina hliðina.` : '';
}
