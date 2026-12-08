// Flipinn „Leiðir“ (fög með `course.kinds.ways`, nú HAG106G): ein lausnaleið fyrir hverja tegund dæma, raðað eftir
// flokkum. Hver leið segir hvernig dæmið þekkist, skrefin, gildrurnar og (stundum) hvernig það er slegið inn á
// Casio-vélina. „Sjá á blaðinu“ opnar útprentaða formúlublaðið í spjaldinu við kaflann (views/aids.js) og „Æfa“ opnar
// Æfingu í tegundinni einni (?y=). ?y=<tegund> í slóðinni skrunar að leiðinni (tengillinn „Allar leiðir“ á Æfingu).
// ?d=1 er greiningin „Hvaða leið?“ (views/greining.js), ?d=2 „Rétta formúlan“ (views/formulur.js).

import { esc, bar, setFocus } from '../ui/dom.js';
import { kindsOf, kindOf } from '../engine/kinds.js';
import { topicStats } from '../engine/practice.js';
import { withAids, aidsButton, aidsClick, aidsKey, keepAidsScroll } from './aids.js';
import { wayHTML } from './ways.js';
import * as greining from './greining.js';
import * as formulur from './formulur.js';

const pctTxt = p => `${Math.round(p * 100)}%`;

export function render(ctx) {
  const { el, course: c, store, query, go } = ctx;
  if (query && query.get('d') === '1') return greining.render(ctx);
  if (query && query.get('d') === '2' && c.kinds.formulas) return formulur.render(ctx);
  const S = store.state;
  const want = query && query.get('y');
  setFocus(false);

  function card(t, k) {
    const s = topicStats(c, S, t.id, e => e.type !== 'card' && kindOf(c, e) === k);
    const state = s.seen ? `<span class="hint mono">${s.seen}/${s.total} séð</span><span class="waybar">${bar(s.pct, pctTxt(s.pct))}</span>` : `<span class="hint">${s.total} dæmi, óæft</span>`;
    const extra = `<button class="btn small primary" data-act="aefa" data-t="${t.id}" data-y="${k.id}">Æfa</button><button class="btn small" data-act="aefa" data-t="${t.id}" data-y="${k.id}" data-g="r">Aðeins reikni</button>`;
    return `<article class="panel waycard" id="way-${k.id}" tabindex="-1">
      <header class="waytop"><h4>${esc(k.name)}</h4><span class="row waystat">${state}</span></header>
      ${wayHTML(c, k, { extra })}
    </article>`;
  }

  function draw() {
    const topics = c.topics.filter(t => !t.off && kindsOf(c, t.id).some(k => c.kinds.ways[k.id]));
    const jump = topics.map(t => `<button class="chip" data-jump="${t.id}">${esc(t.label || t.id)}</button>`).join('');
    const body = `<div class="stack leidir">
      <div class="row" style="justify-content:space-between;align-items:flex-start">
        <div class="stack" style="gap:6px"><h2>Leiðir að svarinu</h2>
          <p class="muted" style="max-width:62ch;margin:0">Ein leið fyrir hverja af ${c.kinds.groups.length} tegundum dæma: hvernig dæmið þekkist, skrefin í röð og gildrurnar sem röngu valkostirnir byggja á. <b>Sjá á blaðinu</b> opnar formúlublaðið þitt þar sem formúlurnar eru.</p></div>
        <span>${aidsButton(c)}</span>
      </div>
      <div class="actions"><a class="action main drill" href="#/fag/${c.id}/leidir?d=1"><h3>Hvaða leið? <span class="mono">${greining.ROUND} spurningar</span></h3><p>Spurning birtist án valkosta og þú velur leiðina, án þess að reikna. Þjálfar fyrsta skrefið á prófinu: að þekkja dæmið strax og vita hvar formúlan er á blaðinu.</p></a>${c.kinds.formulas ? `<a class="action drill" href="#/fag/${c.id}/leidir?d=2"><h3>Rétta formúlan <span class="mono">${formulur.ROUND} formúlur</span></h3><p>Fjórar útgáfur af formúlu: ein rétt, þrjár með algengustu villunum (D₀ í stað D₁, r/2, T í stað T − 1, gleymdur skattur). Þú sérð af hverju hver er röng.</p></a>` : ''}</div>
      <div class="chips" role="navigation" aria-label="Flokkar">${jump}</div>
      ${topics.map(t => `<section class="stack waysec" id="wt-${t.id}" style="gap:10px"><h3><span class="tag">${esc(t.label || t.id)}</span> ${esc(t.name)}</h3>
        ${kindsOf(c, t.id).filter(k => c.kinds.ways[k.id]).map(k => card(t, k)).join('')}</section>`).join('')}
    </div>`;
    const back = keepAidsScroll(el);
    el.innerHTML = withAids(c, S, body);
    back();
  }

  el.onclick = e => {
    if (aidsClick(e, c, draw)) return;
    const j = e.target.closest('[data-jump]'); if (j) { el.querySelector(`#wt-${j.dataset.jump}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const a = e.target.closest('[data-act="aefa"]');
    if (a) go(`#/fag/${c.id}/aefing?m=pick&t=${a.dataset.t}&y=${a.dataset.y}${a.dataset.g ? `&g=${a.dataset.g}` : ''}`);
  };

  draw();
  if (want) {
    const n = c.kinds.ways[want] && el.querySelector(`#way-${want}`);
    // leiðsögnin skrunar efst eftir teikningu (main.js), svo skrunað er á eftir henni
    if (n) setTimeout(() => { n.scrollIntoView({ block: "start" }); n.classList.add("flash"); n.focus({ preventScroll: true }); });
  }
  return { onKey(e) { aidsKey(e, c, draw); } };
}
