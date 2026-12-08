// „Rétta formúlan“ (á flipanum Leiðir, ?d=2; gögn í kinds/hag106g-formulur.js): fjórar útgáfur af formúlu, ein rétt
// og þrjár með algengustu villunum. Eftir val sést af hverju valda útgáfan er röng, „Sjá á blaðinu“ og „Æfa“.
// 12 í umferð, engin formúla tvisvar í sömu umferð. Lyklar: 1–4 velja, Enter næsta. Ekkert vistast.

import katex from 'katex';
import { esc, setFocus } from '../ui/dom.js';
import { shuffle } from '../engine/practice.js';
import { kindById } from '../engine/kinds.js';
import { withAids, aidsButton, aidsClick, aidsKey, keepAidsScroll } from './aids.js';

export const ROUND = 12;
const runs = new Map();
const K = tex => katex.renderToString(tex, { output: 'html', throwOnError: false });
const inline = s => s.replace(/\\\((.+?)\\\)/g, (_, t) => K(t));

export function render(ctx) {
  const { el, course: c, store } = ctx;
  const S = store.state, all = c.kinds.formulas;
  setFocus(true);
  let D = runs.get(c.id);
  const fresh = () => ({ order: shuffle(all.map((_, i) => i)).slice(0, Math.min(ROUND, all.length)), i: 0, q: null, pick: null, ok: 0, miss: [], done: false });
  if (!D || D.done) { D = fresh(); runs.set(c.id, D); }

  function next() {
    if (D.i >= D.order.length) { D.done = true; return; }
    const f = all[D.order[D.i]];
    D.q = { f, opts: shuffle([{ tex: f.right, right: true }, ...f.wrong]) };
    D.pick = null;
  }
  if (!D.q) next();

  function choose(i) {
    if (!D.q || D.pick !== null || D.done) return;
    D.pick = i;
    if (D.q.opts[i].right) D.ok++; else D.miss.push(D.q.f);
    draw();
  }
  function advance() { D.i++; next(); draw(); }
  function again() { D = fresh(); runs.set(c.id, D); next(); draw(); window.scrollTo(0, 0); }

  function question() {
    const { f, opts } = D.q, done = D.pick !== null, got = done && opts[D.pick].right;
    const rows = opts.map((o, i) => {
      const cls = !done ? '' : o.right ? ' right' : i === D.pick ? ' wrong' : '';
      return `<button class="opt fopt${cls}" data-fo="${i}" ${done ? 'disabled' : ''}><span class="k">${i + 1}</span><span class="fx">${K(o.tex)}</span></button>`;
    }).join('');
    const k = kindById(c, f.kind);
    const why = !done ? '' : `<div class="expl"><p class="verdict ${got ? 'ok' : 'no'}" style="margin:0">${got ? 'Rétt.' : 'Rangt.'}</p>
      ${got ? '' : `<p style="margin:0">${inline(opts[D.pick].why)}</p>`}
      <details class="fwhy"><summary>Af hverju hinar eru rangar</summary><ul>${opts.filter((o, i) => !o.right && i !== D.pick).map(o => `<li><span class="fx">${K(o.tex)}</span> ${inline(o.why)}</li>`).join('')}</ul></details>
      <div class="row" style="gap:6px;flex-wrap:wrap">${f.spot ? `<button class="btn small" data-spot="${f.spot}">Sjá á blaðinu</button>` : ''}${k ? `<a class="btn small" href="#/fag/${c.id}/aefing?m=pick&t=${k.topic}&y=${k.id}">Æfa: ${esc(k.name)}</a>` : ''}</div></div>`;
    return `<div class="qcard c-${c.id}" id="qc">
      <div class="qmeta"><span class="eyebrow">${esc(f.name)}</span></div>
      <div class="qtext">${inline(f.q)}</div>
      <div class="opts">${rows}</div>${why}
      <div class="row" style="justify-content:flex-end">${done ? `<button class="btn primary" data-act="fnext">${D.i + 1 >= D.order.length ? 'Sjá niðurstöðu' : 'Næsta'} <kbd style="margin-left:6px">Enter</kbd></button>` : '<span class="hint">Veldu með 1–4</span>'}</div>
    </div>`;
  }

  function summary() {
    const n = D.order.length;
    const list = D.miss.map(f => `<li><b>${esc(f.name)}</b>: <span class="fx">${K(f.right)}</span></li>`).join('');
    return `<div class="qcard"><h2 style="margin-top:0">${D.ok} af ${n} rétt</h2>
      ${list ? `<h3>Formúlurnar sem þú misstir</h3><ul class="fmiss">${list}</ul><p class="hint">Skrifaðu þær einu sinni á blað. Þær eru á nýja formúlublaðinu.</p>` : '<p>Allar réttar. Vel gert.</p>'}
      <div class="row"><button class="btn primary" data-act="fagain">Ný umferð <kbd style="margin-left:6px">Enter</kbd></button><a class="btn" href="#/fag/${c.id}/leidir">Aftur í leiðirnar</a></div></div>`;
  }

  function draw() {
    const head = `<div class="fbar">
      <a class="fback" href="#/fag/${c.id}/leidir">← <span>Leiðir</span></a>
      <div class="ftitle"><h1>Rétta formúlan</h1><span class="hint">Ein rétt, þrjár með algengum villum · ${Math.min(D.i + 1, D.order.length)} af ${D.order.length}${D.i || D.pick !== null ? ` · ${D.ok} rétt` : ''}</span></div>
      <span class="row" style="gap:6px">${aidsButton(c)}</span>
    </div>`;
    const back = keepAidsScroll(el);
    el.innerHTML = withAids(c, S, `<div class="stack focus-sheet formulur">${head}${D.done ? summary() : question()}</div>`);
    back();
  }

  el.onclick = e => {
    if (aidsClick(e, c, draw)) return;
    const o = e.target.closest('[data-fo]'); if (o) return choose(+o.dataset.fo);
    const a = e.target.closest('[data-act]'); if (!a) return;
    if (a.dataset.act === 'fnext') advance();
    if (a.dataset.act === 'fagain') again();
  };

  draw();
  return {
    onKey(e) {
      if (aidsKey(e, c, draw)) return;
      if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (/^[1-4]$/.test(e.key) && !D.done && D.pick === null) { e.preventDefault(); choose(+e.key - 1); return; }
      if (e.key === 'Enter') { e.preventDefault(); if (D.done) again(); else if (D.pick !== null) advance(); }
    }
  };
}
