// Greining: „Hvaða leið?“ (á flipanum Leiðir, ?d=1). Spurning úr faginu birtist án valkosta og þú velur hvaða leið
// (tegund) á við. Þjálfar fyrsta skrefið á prófinu: að þekkja dæmið strax. 15 spurningar í umferð; eftir hverja
// sést rétta leiðin með skrefunum og „Sjá á blaðinu“; í lokin hvaða leiðum þú ruglaðir saman. Lyklar: 1–4 velja,
// Enter næsta. Staðan lifir í minni (ekkert vistað, svo framvinda dæmanna breytist ekki).

import { esc, setFocus } from '../ui/dom.js';
import { instantiate } from '../engine/practice.js';
import { drillQuestion } from '../engine/greining.js';
import { withAids, aidsButton, aidsClick, aidsKey, keepAidsScroll } from './aids.js';
import { wayHTML } from './ways.js';
import { caseHTML } from './itemmeta.js';

export const ROUND = 15;
const runs = new Map();   // fag → staða umferðar

function fresh(c, topics) {
  return { topics: topics || new Set(c.topics.filter(t => !t.off).map(t => t.id)), q: null, it: null, pick: null, n: 0, ok: 0, ms: 0, t0: 0, recent: [], miss: new Map(), done: false };
}

export function render(ctx) {
  const { el, course: c, store } = ctx;
  const S = store.state;
  setFocus(true);
  let D = runs.get(c.id);
  if (!D || D.done) { D = fresh(c, D && D.topics); runs.set(c.id, D); }

  function next() {
    if (D.n >= ROUND) { D.done = true; return; }
    D.q = drillQuestion(c, D.topics, D.recent);
    D.it = D.q ? instantiate(c, D.q.e) : null;
    D.pick = null; D.t0 = Date.now();
  }
  if (!D.q || D.pick) next();

  function choose(i) {
    if (!D.q || D.pick !== null) return;
    D.pick = i; D.n++;
    const right = D.q.opts[i] === D.q.kind;
    D.ms += Date.now() - D.t0;
    if (right) D.ok++;
    else { const key = `${D.q.kind.id}|${D.q.opts[i].id}`; D.miss.set(key, (D.miss.get(key) || 0) + 1); }
    D.recent.push(D.q.kind.id);
    draw();
  }

  function head() {
    const chips = c.topics.filter(t => !t.off).map(t => `<button class="chip" data-dt="${t.id}" aria-pressed="${D.topics.has(t.id)}">${esc(t.label || t.id)}</button>`).join('');
    return `<div class="fbar">
      <a class="fback" href="#/fag/${c.id}/leidir">← <span>Leiðir</span></a>
      <div class="ftitle"><h1>Hvaða leið?</h1><span class="hint">Þekktu dæmið án þess að leysa það · ${Math.min(D.n + (D.pick === null && !D.done ? 1 : 0), ROUND)} af ${ROUND}${D.n ? ` · ${D.ok} rétt` : ''}</span></div>
      <span class="row" style="gap:6px">${aidsButton(c)}</span>
    </div>
    <div class="chips" aria-label="Flokkar í greiningunni">${chips}</div>`;
  }

  function question() {
    if (!D.q) return `<div class="qcard empty">Engin dæmi í völdum flokkum.</div>`;
    const it = D.it, done = D.pick !== null, right = done && D.q.opts[D.pick] === D.q.kind;
    const opts = D.q.opts.map((k, i) => {
      const cls = !done ? '' : k === D.q.kind ? ' right' : i === D.pick ? ' wrong' : '';
      return `<button class="opt${cls}" data-dk="${i}" ${done ? 'disabled' : ''}><span class="k">${i + 1}</span><span>${esc(k.name)}</span></button>`;
    }).join('');
    const sec = D.n ? Math.round(D.ms / D.n / 1000) : 0;
    const after = !done ? '' : `<div class="expl"><p class="verdict ${right ? 'ok' : 'no'}" style="margin:0">${right ? 'Rétt leið.' : `Rangt: þetta er <b>${esc(D.q.kind.name)}</b>.`} <span class="hint">Meðaltími ${sec} sek. á spurningu.</span></p>
      ${wayHTML(c, D.q.kind, { extra: `<a class="btn small" href="#/fag/${c.id}/aefing?m=pick&t=${D.q.kind.topic}&y=${D.q.kind.id}">Æfa þessa tegund</a>` })}</div>`;
    return `<div class="qcard c-${c.id}" id="qc">
      <div class="qmeta"><span class="hint">Hvaða leið notar þú? Ekki reikna.</span>${done ? `<span class="tag">${esc(it.src || '')}</span>` : ''}</div>
      ${caseHTML(c, it, { open: false })}<div class="qtext">${it.q}</div>
      <div class="opts">${opts}</div>${after}
      <div class="row" style="justify-content:flex-end">${done ? `<button class="btn primary" data-act="dnext">${D.n >= ROUND ? 'Sjá niðurstöðu' : 'Næsta'} <kbd style="margin-left:6px">Enter</kbd></button>` : '<span class="hint">Veldu með 1–4</span>'}</div>
    </div>`;
  }

  function summary() {
    const name = id => esc(c.kinds.groups.find(g => g.id === id).name);
    const miss = [...D.miss.entries()].sort((a, b) => b[1] - a[1]);
    const rows = miss.map(([key, n]) => { const [a, b] = key.split('|'); return `<li><b>${name(a)}</b> <span class="hint">en þú valdir</span> ${name(b)}${n > 1 ? ` <span class="tag">${n}×</span>` : ''} <a class="btn small" href="#/fag/${c.id}/leidir?y=${a}">Leiðin</a></li>`; }).join('');
    return `<div class="qcard"><h2 style="margin-top:0">${D.ok} af ${ROUND} rétt</h2>
      <p class="hint" style="margin:0">Meðaltími ${Math.round(D.ms / Math.max(1, D.n) / 1000)} sek. á spurningu. Á prófinu er markmiðið að sjá leiðina á fáeinum sekúndum.</p>
      ${rows ? `<h3>Þú ruglaðir saman</h3><ul class="dmiss">${rows}</ul>` : '<p>Enginn ruglingur. Vel gert.</p>'}
      <div class="row"><button class="btn primary" data-act="dagain">Ný umferð <kbd style="margin-left:6px">Enter</kbd></button><a class="btn" href="#/fag/${c.id}/leidir">Aftur í leiðirnar</a></div></div>`;
  }

  function draw() {
    const back = keepAidsScroll(el);
    el.innerHTML = withAids(c, S, `<div class="stack focus-sheet greining">${head()}${D.done ? summary() : question()}</div>`);
    back();
  }

  function again() { D = fresh(c, D.topics); runs.set(c.id, D); next(); draw(); window.scrollTo(0, 0); }
  function advance() { next(); draw(); if (!D.done) el.querySelector?.('#qc')?.scrollIntoView?.({ block: 'nearest' }); }

  el.onclick = e => {
    if (aidsClick(e, c, draw)) return;
    const o = e.target.closest('[data-dk]'); if (o) return choose(+o.dataset.dk);
    const t = e.target.closest('[data-dt]');
    if (t) { const id = t.dataset.dt; if (D.topics.has(id) && D.topics.size > 1) D.topics.delete(id); else D.topics.add(id); if (D.pick === null) next(); return draw(); }
    const a = e.target.closest('[data-act]'); if (!a) return;
    if (a.dataset.act === 'dnext') advance();
    if (a.dataset.act === 'dagain') again();
  };

  draw();
  return {
    onKey(e) {
      if (aidsKey(e, c, draw)) return;
      if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (/^[1-4]$/.test(e.key) && D.q && D.pick === null && !D.done) { e.preventDefault(); choose(+e.key - 1); return; }
      if (e.key === 'Enter') { e.preventDefault(); if (D.done) again(); else if (D.pick !== null) advance(); }
    }
  };
}
