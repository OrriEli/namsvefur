// Eigið A4-formúlublað: HTML-ið sem gamla síðan teiknaði (course.sheet.a4.html: tvær <article class="a4page">,
// hvor með kafla <div class="a4b"> og línum) er brotið upp og sett saman aftur eftir vali Orra.
//
// Valið er geymt í state.settings.sheet[fag] = { hide: [auðkenni], side: {kafli: 0|1}, notes: [{side, text}], ts }:
//   kafli  = texti fyrirsagnarinnar, t.d. „F3 Markaðsvextir“ (sama fyrirsögn tvisvar fær „#2“)
//   lína   = „kafli#n“, n-ta lína kaflans á eftir fyrirsögninni (0 = fyrsta)
//   side   = hliðin sem kaflinn fer á (0 framhlið, 1 bakhlið), ef hún er önnur en upphaflega
//   notes  = eigin línur í kaflanum „Mín atriði“ á valinni hlið; \( … \) er teiknað með KaTeX
// Auðkenni sem eru ekki lengur til eru hunsuð.

const VOID = /^(br|hr|img|input|wbr|col|meta|link|area|source)$/i;

/** Efsta stigs einingar í HTML-búti (texti á milli eininga sem er aðeins bil er hunsaður). */
export function children(html) {
  const out = [];
  const re = /<(\/?)([a-zA-Z][\w-]*)\b[^>]*?(\/?)>/g;
  let depth = 0, start = -1, m;
  while ((m = re.exec(html))) {
    const [tag, close, name, self] = m;
    if (close) { depth--; if (depth === 0 && start >= 0) { out.push(html.slice(start, m.index + tag.length)); start = -1; } }
    else if (self || VOID.test(name)) { if (depth === 0) out.push(tag); }
    else { if (depth === 0) start = m.index; depth++; }
  }
  return out;
}

const openTag = el => el.slice(0, el.indexOf('>') + 1);
const inner = el => el.slice(el.indexOf('>') + 1, el.lastIndexOf('</'));
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/** Hliðarnar: [{ side, head, open, boxes: [{ id, cls, h3, lines: [html] }] }]. */
export function boxesOf(html) {
  const seen = {};
  return children(html).filter(a => a.startsWith('<article')).map((art, side) => {
    const [a4in] = children(inner(art));
    const parts = children(inner(a4in));
    const head = parts.find(p => p.startsWith('<header')) || '';
    const cols = parts.find(p => /class="a4cols"/.test(openTag(p)));
    const boxes = children(inner(cols)).map(b => {
      const [h3, ...lines] = children(inner(b));
      let id = text(h3);
      seen[id] = (seen[id] || 0) + 1; if (seen[id] > 1) id += '#' + seen[id];
      return { id, side, open: openTag(b), h3, lines };
    });
    return { side, artOpen: openTag(art), inOpen: openTag(a4in), head, colsOpen: openTag(cols), boxes };
  });
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Er eitthvað frábrugðið upprunalega blaðinu? */
export const isCustom = mine => !!mine && ((mine.hide || []).length > 0 || Object.keys(mine.side || {}).length > 0 || (mine.notes || []).some(n => n.text && n.text.trim()));

/**
 * Setur blaðið saman eftir valinu. `edit` bætir við stjórnhnöppum (data-a4-*) við hvern kafla og línu,
 * og földu kaflarnir/línurnar eru þá sýnd dofin í stað þess að hverfa. `extra(box)` skilar HTML-i sem bætist
 * við fyrirsögn kaflans í breytingaham (t.d. hlutfall rétts í flokknum).
 */
export function buildA4(html, mine = {}, { edit = false, extra = () => '', mark = '' } = {}) {
  const pages = boxesOf(html);
  const hide = new Set(mine.hide || []), want = mine.side || {};
  // kaflar halda sinni röð; færðir kaflar fara aftast á hina hliðina
  const bySide = pages.map(() => []), moved = pages.map(() => []);
  for (const p of pages) for (const b of p.boxes) {
    const s = want[b.id] === 0 || want[b.id] === 1 ? want[b.id] : b.side;
    if (s < bySide.length) (s === b.side ? bySide : moved)[s].push(b);
  }
  moved.forEach((m, s) => bySide[s].push(...m));
  return pages.map((p, s) => {
    const boxes = bySide[s].map(b => {
      const off = hide.has(b.id);
      if (off && !edit) return '';
      const lines = b.lines.map((l, n) => {
        const key = `${b.id}#${n}`, gone = hide.has(key);
        if (gone && !edit) return '';
        if (!edit) return l;
        return `<div class="a4line${gone ? ' off' : ''}">${l}<button class="a4x" data-a4-line="${esc(key)}" aria-label="${gone ? 'Taka línuna aftur inn' : 'Fela línuna'}" title="${gone ? 'Taka aftur inn' : 'Fela línuna'}">${gone ? '↺' : '×'}</button></div>`;
      }).join('');
      const ctl = edit ? `<div class="a4ctl"><label><input type="checkbox" data-a4-box="${esc(b.id)}"${off ? '' : ' checked'}> Með</label><button data-a4-side="${esc(b.id)}" data-to="${1 - s}">${s === 0 ? 'Á bakhlið' : 'Á framhlið'}</button>${extra(b)}</div>` : '';
      const open = edit && off ? b.open.replace('class="a4b', 'class="a4b off') : b.open;
      return `${open}${ctl}${b.h3}${lines}</div>`;
    }).join('');
    const notes = (mine.notes || []).filter(n => n.side === s && n.text && n.text.trim());
    const own = notes.length ? `<div class="a4b mine"><h3><span>✎</span>Mín atriði</h3>${notes.map(n => `<p>${esc(n.text.trim())}</p>`).join('')}</div>` : '';
    const head = mark ? p.head.replace(/<\/b>/, ` · ${mark}</b>`) : p.head;
    return `${p.artOpen}${p.inOpen}${head}${p.colsOpen}${boxes}${own}</div></div></article>`;
  }).join('');
}

/** Val Orra á A4-blaðinu fags (búið til tómt ef ekkert er vistað). */
export function sheetChoice(state, id) {
  const all = state.settings.sheet || (state.settings.sheet = {});
  const m = all[id] || (all[id] = { hide: [], side: {}, notes: [], ts: 0 });
  m.hide = m.hide || []; m.side = m.side || {}; m.notes = m.notes || [];
  return m;
}
