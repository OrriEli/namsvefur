// Æfing í einbeitingarham: valmynd og haus fagsins hverfa, efst er mjó stika með leið til baka, titli,
// framvindu lotunnar sem punktum og hnappnum „Sía“ (Esc lokar síunum). Síur á flokka, hluta, stig og uppruna; hættir fags (stigvaxandi og spjöld í 106/108, skrifleg dæmi
// og hraðæfing í 101); villubanki. Atriðið sjálft er teiknað af spilaranum (player.js). Formúlublaðið og töflurnar
// opnast við hliðina á dæminu (views/aids.js, flýtilykill T).
// Fyrirspurnir: ?t=flokkar ?s=uppruni ?m=háttur ?l=stig ?k=1 (aðeins eins og á prófi) ?r=due (villur á tíma) ?r=1 (allar villur)
// ?f=1 (erfiðu efnin, course.focus: aðeins dæmin í hópunum sem eru valdir, aðrar síur gilda ekki)
// Valið vegur hvern flokk eftir hlutdeild á prófinu og hvert dæmi eftir mikilvægi (engine/importance.js).
// Tvær viðbætur í síunum (6. des. 2026), ekki í villubanka eða spjöldum:
//   „Dæmi: Aðeins ný“ (P.fresh, ?n=1): aðeins dæmi sem þú hefur aldrei svarað (eins og „séð“ á yfirlitinu).
//   „Vægi: Jafnt“ (P.even, ?j=1): öll dæmin í pottinum jafn líkleg; vægi eftir mikilvægi og kunnáttu af.
// Í fagi með tegundum dæma (course.kinds, engine/kinds.js; HAG106G, 7. des. 2026), ekki í villubanka, erfiðu efnunum
// eða spjöldum:
//   „Tegund“ (P.kinds, ?y=f3-fisher,f3-prem): aðeins dæmi af þessum tegundum; ?y velur líka flokkana þeirra.
//   „Gerð“ (P.calc, ?g=r reikni, ?g=s skilnings): aðeins reikni- eða skilningsdæmi.

import { entriesOf, weightedPick, cardWeight, instantiate, sourceLabel, inMode, modeOf } from '../engine/practice.js';
import { inBank, isDue, nextDue, examOver } from '../engine/review.js';
import { SOURCES, SOURCE_LABELS } from '../schema.js';
import { F, fmtWhen, plural } from '../ui/format.js';
import { esc, setFocus, dotsHTML } from '../ui/dom.js';
import { createPlayer } from './player.js';
import { importanceWeight, hasImportance, tierOf } from '../engine/importance.js';
import { readiness } from '../engine/readiness.js';
import { hasKinds, kindOf, kindsOf, kindById, isCalc } from '../engine/kinds.js';
import { withAids, aidsButton, aidsClick, aidsKey, keepAidsScroll, aidCost, closeAids } from './aids.js';

const states = new Map();   // æfingastaða hvers fags lifir á milli flipa

function stateOf(c) {
  if (!states.has(c.id)) states.set(c.id, { mode: c.modes ? c.modes[0].id : null, topics: new Set(c.topics.filter(t => !t.off).map(t => t.id)), levels: new Set([1, 2, 3]), source: 'all', core: false, review: null, focus: false, fgroups: new Set((c.focus ? c.focus.groups : []).map(g => g.id)),
    fresh: false, even: false, kinds: null, calc: 'all', kOpen: null, player: null, n: 0, c: 0, res: [], recent: [], filtOpen: false });
  return states.get(c.id);
}

export function render(ctx) {
  const { el, course: c, store, query } = ctx;
  const S = store.state;
  const P = stateOf(c);
  const allTopics = c.topics.filter(t => !t.off).map(t => t.id);   // „Allir“: flokkar til prófs (off: ekki til prófs)
  const validTopic = t => c.topics.some(x => x.id === t);
  const isAll = () => P.topics.size === allTopics.length && allTopics.every(t => P.topics.has(t));
  const tname = id => c.topics.find(t => t.id === id).name;
  const parts = [...new Set(c.topics.map(t => t.part).filter(Boolean))];
  const adapt = () => S.settings.adapt[c.id] || (S.settings.adapt[c.id] = { lvl: 1, up: 0, down: 0, msg: '' });
  const reset = () => { P.player = null; };

  // fyrirspurn úr slóð
  if (query.has('m') && modeOf(c, query.get('m')) && P.mode !== query.get('m')) { P.mode = query.get('m'); P.review = null; reset(); P.n = P.c = 0; P.res = []; }
  if (query.has('t')) { const ts = query.get('t').split(',').filter(validTopic); if (ts.length) { P.topics = new Set(ts); P.source = 'all'; P.review = null; reset(); } }
  else if (query.has('m') || query.has('s') || query.has('k')) { P.topics = new Set(allTopics); }
  if (query.has('s') && SOURCES.includes(query.get('s'))) { P.source = query.get('s'); P.review = null; reset(); }
  if (query.has('l')) { const ls = query.get('l').split(',').map(Number).filter(l => [1, 2, 3].includes(l)); if (ls.length) { P.levels = new Set(ls); reset(); } }
  if (query.has('k')) { const k = query.get('k') === '1'; if (P.core !== k) { P.core = k; reset(); } }
  if (c.focus && query.get('f') === '1') { if (!P.focus) { P.focus = true; P.review = null; reset(); } }
  else if (P.focus && [...query.keys()].length) { P.focus = false; reset(); }
  if (query.has('n')) { const v = query.get('n') === '1'; if (P.fresh !== v) { P.fresh = v; reset(); } }
  if (query.has('j')) { const v = query.get('j') === '1'; if (P.even !== v) { P.even = v; reset(); } }
  if (query.has('r')) { const r = query.get('r') === 'due' ? 'due' : 'all'; if (P.review !== r) { P.review = r; reset(); } }
  if (hasKinds(c)) {
    const ys = query.has('y') ? query.get('y').split(',').map(id => kindById(c, id)).filter(Boolean) : [];
    if (ys.length) { P.kinds = new Set(ys.map(k => k.id)); if (!query.has('t')) P.topics = new Set(ys.map(k => k.topic)); P.review = null; P.focus = false; reset(); }
    else if (query.has('t') || query.has('m') || query.has('k')) { if (P.kinds) reset(); P.kinds = null; }   // nýr flokkur úr slóð: allar tegundir
    if (query.has('g')) { const g = { r: 'calc', s: 'text' }[query.get('g')] || 'all'; if (P.calc !== g) { P.calc = g; reset(); } }
  }

  const mode = () => modeOf(c, P.mode);
  const focusSet = () => new Set(c.focus.groups.filter(g => P.fgroups.has(g.id)).flatMap(g => g.ids.map(id => `${c.id}:${id}`)));
  // „Aðeins ný“ og „Jafnt“ gilda á Æfingu og í erfiðu efnunum, ekki í villubankanum eða spjöldum
  const extrasOn = () => !P.review && !(mode() && mode().cards);
  const isNew = e => { const p = S.items[e.gid]; return !p || !p.n; };
  const pool = () => { const l = basePool(); return P.fresh && extrasOn() ? l.filter(isNew) : l; };
  // „Tegund“ og „Gerð“ (engine/kinds.js): gilda eins og „Aðeins ný“, ekki í villubanka eða spjöldum
  const kindsOn = () => hasKinds(c) && extrasOn() && !P.focus;
  const kindOk = e => !P.kinds || P.kinds.has((kindOf(c, e) || {}).id);
  const calcOk = e => P.calc === 'all' || isCalc(c, e) === (P.calc === 'calc');
  const basePool = (anyKind = false) => {
    const m = mode();
    if (P.focus && !P.review) { const fs = focusSet(); return entriesOf(c).filter(e => fs.has(e.gid)); }
    if (P.review) return examOver(c.id) ? [] : entriesOf(c).filter(e => (P.review === 'due' ? isDue(S.items[e.gid]) : inBank(S.items[e.gid])) && (!m || m.cards || inMode(e, m)));
    return entriesOf(c).filter(e => inMode(e, m) && P.topics.has(e.topic)
      && (m && m.cards ? true : P.source === 'all' || e.source === P.source)
      && (!P.core || (m && m.cards) || tierOf(c, e) === 'kjarni')
      && (!c.levels || (m && m.cards) ? true : m && m.adapt ? e.level === adapt().lvl : P.levels.has(e.level))
      && (!kindsOn() || ((anyKind || kindOk(e)) && calcOk(e))));
  };
  /** Velur eða afvelur tegund; fyrsti smellur (allar valdar) velur aðeins hana. Flokkur tegundarinnar bætist við. */
  function toggleKind(id) {
    const k = kindById(c, id); if (!k) return;
    if (!P.kinds) P.kinds = new Set([id]); else if (P.kinds.has(id)) P.kinds.delete(id); else P.kinds.add(id);
    if (!P.kinds.size) P.kinds = null;
    if (P.kinds && !P.topics.has(k.topic)) { if (isAll()) P.topics = new Set([k.topic]); else P.topics.add(k.topic); }
  }
  /** Tegundir í flokkum sem eru ekki lengur valdir detta út. */
  const pruneKinds = () => { if (P.kinds) { P.kinds = new Set([...P.kinds].filter(id => P.topics.has(kindById(c, id).topic))); if (!P.kinds.size) P.kinds = null; } };

  const hooks = () => ({
    redraw: draw,
    tally: it => it.type === 'card' ? '<span class="hint">Spjöld telja ekki í einkunn</span>' : '',
    onDone: (score, ok) => { if (P.player.item.type === 'card') return; P.n++; P.c += score; P.res.push(!!ok); P.adaptWas = null; const mm = mode(); if (mm && mm.adapt && !P.review) { P.adaptWas = { ...adapt() }; adaptAfter(ok); } },
    // „Merkja sem rétt“: einkunn æfingarinnar og aðlögun stigs eins og svarið hefði verið rétt frá upphafi
    onFix: (old, nv = 1) => { P.c += nv - old; P.res[P.res.length - 1] = true; if (P.adaptWas) { S.settings.adapt[c.id] = P.adaptWas; P.adaptWas = null; adaptAfter(true); } else store.save(); },
    onNext: () => { next(); draw(); window.scrollTo(0, 0); }
  });

  function next() {
    const list = pool(); const m = mode();
    if (!list.length) { P.player = null; return; }
    const cards = m && m.cards && !P.review;
    const R = cards || P.review || (P.even && extrasOn()) ? null : readiness(c, S);   // kunnátta í hverjum flokki núna: veikt kemur oftar
    const acc = R ? Object.fromEntries(R.topics.map(x => [x.t, x.acc])) : null;
    const even = P.even && extrasOn();
    const e = weightedPick(list, P.recent, S, Math.random, cards ? cardWeight : P.review ? undefined : even ? () => 1 : importanceWeight(c, list, Date.now(), acc));
    if (aidCost(c)) closeAids(c);   // blað sem kostar stig lokast við hvert nýtt dæmi (views/aids.js)
    P.player = createPlayer({ course: c, item: instantiate(c, e), store, aids: true, ...hooks() });
    P.recent.push(e.gid);
    const keep = cards ? 8 : m && m.quick ? 20 : 12;
    if (P.recent.length > Math.min(keep, Math.floor(list.length / 2))) P.recent.shift();
  }

  function adaptAfter(ok) {
    const A = adapt();
    if (ok) { A.up++; A.down = 0; if (A.up >= 3) { if (A.lvl < 3) { A.lvl++; A.msg = `Þrjú rétt í röð: upp á stig ${A.lvl}.`; } else A.msg = 'Þrjú rétt í röð á stigi 3.'; A.up = 0; } else A.msg = ''; }
    else { A.down++; A.up = 0; if (A.down >= 2) { if (A.lvl > 1) { A.lvl--; A.msg = `Tvö röng í röð: niður á stig ${A.lvl}.`; } else A.msg = 'Tvö röng í röð; áfram á stigi 1.'; A.down = 0; } else A.msg = ''; }
    store.save();
  }

  // „Dæmi“ og „Vægi“: línurnar tvær sem bættust við síurnar
  function extrasHTML() {
    if (!extrasOn()) return '';
    const nNew = basePool().filter(isNew).length;
    return `<div class="frow"><span class="eyebrow">Dæmi</span><div class="seg"><button data-fresh="0" aria-pressed="${!P.fresh}">Öll</button><button data-fresh="1" aria-pressed="${P.fresh}">Aðeins ný (${nNew})</button></div></div>
      <div class="frow"><span class="eyebrow">Vægi</span><div class="seg"><button data-even="0" aria-pressed="${!P.even}">Eftir mikilvægi og kunnáttu</button><button data-even="1" aria-pressed="${P.even}">Jafnt</button></div></div>`;
  }
  // „Gerð“ og „Tegund“ (fag með course.kinds)
  function kindsHTML() {
    if (!kindsOn()) return '';
    const any = basePool(true), per = {};
    for (const e of any) { const k = kindOf(c, e); if (k) per[k.id] = (per[k.id] || 0) + 1; }
    const shown = c.topics.filter(t => P.topics.has(t.id)).map(t => ({ t, ks: kindsOf(c, t.id) })).filter(x => x.ks.length);
    const open = P.kOpen ?? (!!P.kinds || !isAll());
    const kchip = k => `<button class="chip" data-kind="${k.id}" aria-pressed="${!!P.kinds && P.kinds.has(k.id)}">${esc(k.name)} <span class="mono">${per[k.id] || 0}</span></button>`;
    const sel = P.kinds ? plural(P.kinds.size, 'tegund valin', 'tegundir valdar') : `allar ${kindsOf(c).filter(k => P.topics.has(k.topic)).length}`;
    return `<div class="frow"><span class="eyebrow">Gerð</span><div class="seg"><button data-calc="all" aria-pressed="${P.calc === 'all'}">Öll</button><button data-calc="calc" aria-pressed="${P.calc === 'calc'}">Reikni</button><button data-calc="text" aria-pressed="${P.calc === 'text'}">Skilnings</button></div></div>
      <div class="frow"><span class="eyebrow">Tegund</span><div class="tpick"><div class="chips"><button class="chip" data-act="kall" aria-pressed="${!P.kinds}">Allar</button></div>
        <button class="tsel" data-act="kopen" aria-expanded="${open}" aria-controls="kgrps">${open ? '▾' : '▸'} Tegundir dæma <span class="hint">${sel}</span></button>
        ${open ? `<div id="kgrps" class="tgrps">${shown.map(x => `<div class="tgrp">${shown.length > 1 ? `<span class="hint">${esc(x.t.label || x.t.id)} · ${esc(x.t.name)}</span>` : ''}<div class="chips">${x.ks.map(kchip).join('')}</div></div>`).join('')}</div>` : ''}</div></div>`;
  }
  const weighHint = () => P.even ? 'öll dæmin jafn líkleg' : 'veikt efni kemur oftar, það sem þú kannt sjaldnar';

  function filtersHTML() {
    const m = mode();
    if (P.review) {
      const over = examOver(c.id);   // lokaprófi lokið: bankinn er tómur fyrir þetta fag
      const due = over ? 0 : entriesOf(c).filter(e => isDue(S.items[e.gid])).length, all = over ? 0 : entriesOf(c).filter(e => inBank(S.items[e.gid])).length;
      return `<div class="row"><span class="tag" style="background:var(--bad-weak);color:var(--bad)">Villubanki · ${pool().length} eftir</span><div class="seg"><button data-rv="due" aria-pressed="${P.review === 'due'}">Á tíma (${due})</button><button data-rv="all" aria-pressed="${P.review === 'all'}">Allar villur (${all})</button></div><button class="btn small" data-act="exitrev">Hætta í villubanka</button></div>`;
    }
    if (P.focus) {
      return `<div class="fsheet panel" id="fsheet" ${P.filtOpen ? '' : 'hidden'}><div class="filters">
        <div class="frow"><span class="eyebrow">Efni</span><div class="chips">${c.focus.groups.map(g => `<button class="chip" data-fg="${g.id}" aria-pressed="${P.fgroups.has(g.id)}">${esc(g.name)}</button>`).join('')}<button class="chip" data-act="fgall">Öll</button></div></div>
        ${extrasHTML()}
        <div class="frow"><span class="eyebrow"></span><span class="row" style="justify-content:space-between;flex:1"><span class="hint mono">${pool().length} í pottinum · ${P.even ? 'öll dæmin jafn líkleg' : 'veikt efni kemur oftar'}</span><span class="row" style="gap:6px"><button class="btn small" data-act="exitfocus">Öll æfingin</button><button class="btn small" data-act="filt">Loka <kbd>Esc</kbd></button></span></span></div>
      </div></div>`;
    }
    const srcs = SOURCES.filter(s => entriesOf(c).some(e => e.source === s && inMode(e, m)));
    const partChips = parts.map(p => { const ts = c.topics.filter(t => t.part === p).map(t => t.id);
      return `<button class="chip" data-part="${esc(p)}" aria-pressed="${ts.length === P.topics.size && ts.every(t => P.topics.has(t))}">${esc(p.split(' · ')[0])}</button>`; }).join('');
    // Flokkar: „Allir“ og hlutarnir efst; einstakir flokkar faldir undir „Einstakir flokkar“, flokkaðir eftir hluta.
    // Opið sjálfkrafa ef valið er hvorki allt né einn hluti, svo valið sjáist.
    const allSel = isAll();
    const partSel = parts.some(p => { const ts = c.topics.filter(t => t.part === p); return ts.length === P.topics.size && ts.every(t => P.topics.has(t.id)); });
    const topOpen = P.topOpen ?? !(allSel || partSel);
    const groups = parts.length ? [...parts.map(p => ({ name: p.split(' · ')[0], ts: c.topics.filter(t => t.part === p) })), { name: 'Annað', ts: c.topics.filter(t => !t.part) }].filter(g => g.ts.length) : [{ name: '', ts: c.topics }];
    const tchip = t => `<button class="chip" data-t="${t.id}" aria-pressed="${P.topics.has(t.id)}">${esc(t.label || t.name)}</button>`;
    const tpick = `<div class="tpick"><div class="chips"><button class="chip" data-act="allt" aria-pressed="${allSel}">Allir</button>${partChips}</div>
        <button class="tsel" data-act="topen" aria-expanded="${topOpen}" aria-controls="tgrps">${topOpen ? '▾' : '▸'} Einstakir flokkar <span class="hint">${allSel ? plural(allTopics.length, 'flokkur', 'flokkar') : `${P.topics.size} af ${allTopics.length} valdir`}</span></button>
        ${topOpen ? `<div id="tgrps" class="tgrps">${groups.map(g => `<div class="tgrp">${g.name ? `<span class="hint">${esc(g.name)}</span>` : ''}<div class="chips">${g.ts.map(tchip).join('')}</div></div>`).join('')}</div>` : ''}</div>`;
    return `<div class="fsheet panel" id="fsheet" ${P.filtOpen ? '' : 'hidden'}><div class="filters">
      <div class="frow"><span class="eyebrow">Flokkar</span>${tpick}</div>
      ${c.modes ? `<div class="frow"><span class="eyebrow">Háttur</span><div class="seg">${c.modes.map(x => `<button data-mode="${x.id}" aria-pressed="${P.mode === x.id}">${x.label}</button>`).join('')}</div></div>` : ''}
      ${c.levels && !(m && (m.cards || m.adapt)) ? `<div class="frow"><span class="eyebrow">Stig</span><div class="chips">${[1, 2, 3].map(l => `<button class="chip l${l}" data-lv="${l}" aria-pressed="${P.levels.has(l)}">${l} · ${c.levels[l].name}</button>`).join('')}</div></div>` : ''}
      ${m && m.cards ? '' : `<div class="frow"><span class="eyebrow">Uppruni</span><div class="seg">${['all', ...srcs].map(s => `<button data-s="${s}" aria-pressed="${P.source === s}">${s === 'all' ? 'Allt' : esc(sourceLabel(c, s, SOURCE_LABELS))}</button>`).join('')}</div></div>`}
      ${hasImportance(c) && !(m && m.cards) ? `<div class="frow"><span class="eyebrow">Mikilvægi</span><div class="seg"><button data-core="0" aria-pressed="${!P.core}">Allt</button><button data-core="1" aria-pressed="${P.core}">Eins og á prófi</button></div></div>` : ''}
      ${kindsHTML()}
      ${extrasHTML()}
      <div class="frow"><span class="eyebrow"></span><span class="row" style="justify-content:space-between;flex:1"><span class="hint mono">${pool().length} í pottinum · ${weighHint()}</span><button class="btn small" data-act="filt">Loka <kbd>Esc</kbd></button></span></div>
    </div></div>`;
  }

  /** Stutt lýsing á valinu, undir titlinum. */
  function summary() {
    const m = mode();
    if (P.review) return `${pool().length} eftir í villubankanum`;
    const ks = kindsOn() && P.kinds ? [...P.kinds].map(id => kindById(c, id).name) : [];
    const kx = kindsOn() ? `${ks.length === 1 ? ' · ' + esc(ks[0]) : ks.length ? ` · ${ks.length} tegundir` : ''}${P.calc === 'calc' ? ' · reikni' : P.calc === 'text' ? ' · skilnings' : ''}` : '';
    const ex = kx + (extrasOn() ? `${P.fresh ? ' · aðeins ný' : ''}${P.even ? ' · jafnt vægi' : ''}` : '');
    if (P.focus) return `${P.fgroups.size === c.focus.groups.length ? `Öll ${c.focus.groups.length} efnin` : plural(P.fgroups.size, 'efni', 'efni') + ' af ' + c.focus.groups.length} · ${pool().length} dæmi${ex}`;
    return `${isAll() ? 'Allir flokkar' : [...P.topics].map(tname).map(esc).join(', ')}${c.levels && !(m && (m.cards || m.adapt)) ? ' · stig ' + [...P.levels].sort().join(', ') : ''}${P.core && !(m && m.cards) ? ' · eins og á prófi' : ''}${ex}`;
  }

  function draw() {
    const m = mode();
    const A = adapt();
    const adaptBar = m && m.adapt && !P.review ? `<div class="panel adapt"><span class="lv lv${A.lvl}">Stig ${A.lvl} · ${c.levels[A.lvl].name}</span><span>Upp: <span class="pips">${[0, 1, 2].map(i => `<i class="${i < A.up ? 'on' : ''}"></i>`).join('')}</span></span><span>Niður: <span class="pips">${[0, 1].map(i => `<i class="${i < A.down ? 'x' : ''}"></i>`).join('')}</span></span>${A.msg ? `<b>${A.msg}</b>` : ''}</div>` : '';
    let body;
    if (P.player) body = P.player.html();
    else if (P.review === 'due') { const t = nextDue(S, c.id); body = `<div class="qcard empty">Engin villa er á tíma núna.${t ? ` Næsta verður á tíma ${fmtWhen(t)}.` : ''} <button class="btn small" data-rv="all">Æfa allar villur</button></div>`; }
    else if (kindsOn() && (P.kinds || P.calc !== 'all') && !basePool().length) body = `<div class="qcard empty">Engin dæmi í þessu vali. <button class="btn small" data-act="kreset">Allar tegundir og gerðir</button></div>`;
    else if (P.fresh && extrasOn() && basePool().length) body = `<div class="qcard empty">Þú hefur svarað öllum dæmunum í valinu. <button class="btn small" data-fresh="0">Sýna öll dæmi</button></div>`;
    else body = `<div class="qcard empty">${P.review ? 'Villubankinn er tómur. Vel gert.' : 'Ekkert passar við valið. Veldu fleiri flokka eða stig.'}</div>`;
    const title = P.review ? 'Villurnar þínar' + (m ? ': ' + m.label.toLowerCase() : '') : P.focus ? c.focus.label : m ? m.label : 'Æfing';
    const fbar = `<div class="fbar">
      <a class="fback" href="#/fag/${c.id}">← <span>${c.code}</span></a>
      <div class="ftitle"><h1>${esc(title)}</h1><span class="hint">${summary()}</span></div>
      <span class="fprog">${dotsHTML(P.res, { current: !!P.player && !(m && m.cards) })}${P.n ? `<span class="hint mono">${F.n(Math.round(P.c * 10) / 10)}/${P.n}</span>` : ''}</span>
      <span class="row" style="gap:6px">${aidsButton(c)}${P.review ? '' : `<button class="btn small" data-act="filt" aria-expanded="${P.filtOpen}" aria-controls="fsheet">Sía</button>`}</span>
    </div>`;
    const back = keepAidsScroll(el);
    el.innerHTML = withAids(c, S, `<div class="stack focus-sheet">${fbar}${filtersHTML()}${adaptBar}${body}</div>`);
    back();
    if (P.player) P.player.afterDraw(el);
  }

  el.onclick = e => {
    if (aidsClick(e, c, draw)) return;
    if (P.player && P.player.click(e)) return;
    const rv = e.target.closest('[data-rv]'); if (rv) { P.review = rv.dataset.rv; next(); return draw(); }
    const fg = e.target.closest('.chip[data-fg]');
    if (fg) { const g = fg.dataset.fg; if (P.fgroups.has(g) && P.fgroups.size > 1) P.fgroups.delete(g); else P.fgroups.add(g); next(); return draw(); }
    const chip = e.target.closest('.chip[data-t]');
    if (chip) { const t = chip.dataset.t;   // allt valið: smellur velur aðeins þennan flokk; annars kveikt/slökkt
      if (isAll()) P.topics = new Set([t]); else if (P.topics.has(t) && P.topics.size > 1) P.topics.delete(t); else P.topics.add(t); pruneKinds(); next(); return draw(); }
    const pc = e.target.closest('.chip[data-part]'); if (pc) { P.topics = new Set(c.topics.filter(t => t.part === pc.dataset.part).map(t => t.id)); pruneKinds(); next(); return draw(); }
    const kc = e.target.closest('.chip[data-kind]'); if (kc) { toggleKind(kc.dataset.kind); next(); return draw(); }
    const cl = e.target.closest('.seg button[data-calc]'); if (cl) { P.calc = cl.dataset.calc; next(); return draw(); }
    const lv = e.target.closest('[data-lv]'); if (lv) { const l = +lv.dataset.lv; if (P.levels.has(l) && P.levels.size > 1) P.levels.delete(l); else P.levels.add(l); next(); return draw(); }
    const md = e.target.closest('[data-mode]'); if (md) { P.mode = md.dataset.mode; P.source = 'all'; P.review = null; P.n = P.c = 0; P.res = []; next(); return draw(); }
    const seg = e.target.closest('.seg button[data-s]'); if (seg) { P.source = seg.dataset.s; next(); return draw(); }
    const core = e.target.closest('.seg button[data-core]'); if (core) { P.core = core.dataset.core === '1'; next(); return draw(); }
    const fr = e.target.closest('[data-fresh]'); if (fr) { P.fresh = fr.dataset.fresh === '1'; next(); return draw(); }
    const ev = e.target.closest('.seg button[data-even]'); if (ev) { P.even = ev.dataset.even === '1'; next(); return draw(); }
    const a = e.target.closest('[data-act]'); if (!a || a.disabled) return;
    if (a.dataset.act === 'filt') { P.filtOpen = !P.filtOpen; draw(); if (P.filtOpen) el.querySelector('#fsheet button')?.focus(); else el.querySelector('.fbar [data-act="filt"]')?.focus(); return; }
    if (a.dataset.act === 'allt') { P.topics = new Set(allTopics); next(); draw(); }
    if (a.dataset.act === 'kall') { P.kinds = null; next(); draw(); }
    if (a.dataset.act === 'kreset') { P.kinds = null; P.calc = 'all'; next(); draw(); }
    if (a.dataset.act === 'kopen') { P.kOpen = a.getAttribute('aria-expanded') !== 'true'; draw(); el.querySelector('[data-act="kopen"]')?.focus(); }
    if (a.dataset.act === 'topen') { const on = a.getAttribute('aria-expanded') !== 'true'; P.topOpen = on; draw(); el.querySelector('[data-act="topen"]')?.focus(); }
    if (a.dataset.act === 'exitrev') { P.review = null; next(); draw(); }
    if (a.dataset.act === 'fgall') { P.fgroups = new Set(c.focus.groups.map(g => g.id)); next(); draw(); }
    if (a.dataset.act === 'exitfocus') { P.focus = false; P.filtOpen = false; history.replaceState(null, '', `#/fag/${c.id}/aefing`); next(); draw(); }
  };
  el.oninput = e => { if (P.player) P.player.input(e); };

  setFocus(true);
  if (!P.player || P.player.st.done) next(); else P.player.bind(hooks());
  draw();

  return {
    onKey(e) {
      if (e.key === 'Escape' && P.filtOpen) { e.preventDefault(); P.filtOpen = false; draw(); el.querySelector('.fbar [data-act="filt"]')?.focus(); return; }
      if (aidsKey(e, c, draw)) return;
      if (P.player) P.player.key(e);
    }
  };
}
