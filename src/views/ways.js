// Lausnaleið tegundar (kinds/<fag>-leidir.js): hvernig dæmið þekkist, skrefin, gildrurnar og Casio. Sýnd á flipanum
// „Leiðir“ (views/leidir.js) og undir skýringunni á Æfingu (views/player.js). „Sjá á blaðinu“ (`data-spot`) opnar
// útprentaða formúlublaðið í spjaldinu við kaflann (views/aids.js); það virkar aðeins þar sem spjaldið er.

import { esc } from '../ui/dom.js';
import { wayOf, spotOf, kindOf } from '../engine/kinds.js';

/** Leiðin sjálf. `spot: false` sleppir hnappnum „Sjá á blaðinu“; `extra` eru fleiri hnappar aftast. */
export function wayHTML(c, k, { spot = true, extra = '' } = {}) {
  const w = wayOf(c, k.id); if (!w) return '';
  const s = spot && spotOf(c, w.spot);
  const btns = (s ? `<button class="btn small" data-spot="${w.spot}" title="Opnar formúlublaðið þitt við kaflann „${esc(s.name)}“">Sjá á blaðinu · ${esc(s.name)}</button>` : '') + extra;
  return `<div class="way">
    <p class="way-cue"><span class="eyebrow">Þekkist á</span> ${w.cue}</p>
    <ol class="way-steps">${w.steps.map(x => `<li>${x}</li>`).join('')}</ol>
    ${w.traps && w.traps.length ? `<div class="way-traps"><span class="eyebrow">Gildrur</span><ul>${w.traps.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
    ${w.casio ? `<p class="way-casio"><span class="eyebrow">Á Casio</span> ${w.casio}</p>` : ''}
    ${btns ? `<div class="row way-act">${btns}</div>` : ''}
  </div>`;
}

/** Tegund dæmis sem er á skjánum (instantiate gefur `key` og `source`). */
export const kindOfItem = (c, it) => kindOf(c, { kind: it.source === 'gen' ? 'gen' : 'item', key: it.key || it.id });

/** Fellanleg leið undir skýringunni: opin eftir rangt svar. */
export function wayDetails(c, it, { open = false, spot = true } = {}) {
  const k = kindOfItem(c, it); if (!k || !wayOf(c, k.id)) return '';
  return `<details class="wayd"${open ? ' open' : ''}><summary><span class="eyebrow">Leiðin</span> ${esc(k.name)}</summary>${wayHTML(c, k, { spot, extra: `<a class="btn small" href="#/fag/${c.id}/leidir?y=${k.id}">Allar leiðir</a>` })}</details>`;
}
