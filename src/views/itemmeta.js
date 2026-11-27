// Haus spurningaspjalds: flokkamerki í lit fagsins (flokkur eða fyrirlestur), gerð og stig, erfiðleikastig og upprunamerki.

import { esc } from '../ui/dom.js';
import { ptsTxt } from '../engine/items/index.js';
import { importanceOf, TIERS } from '../engine/importance.js';

const TY = { multi: 'Veldu allt sem á við', match: 'Pörun', num: 'Tölusvar' };
const TAG = { old: 'old', gen: 'gen', sheet: 'db' };

/** Orð yfir flokka fagsins í fyrirsögnum: fyrirlestrar sjálfgefið, „Efni“ þar sem flokkar fylgja prófinu (HAG108G). */
export const topicNoun = c => c.topicNoun || { one: 'Fyrirlestur', many: 'Fyrirlestrar', all: 'allir fyrirlestrar' };

export function topicLabel(c, id) {
  const t = c.topics.find(x => x.id === id);
  return c.engine === 'lecture' ? (t.label || t.id) : t.name;
}

/** Sameiginlegar upplýsingar sem spurningin byggir á (hlutar 1 og 2 á lokaprófi HAG106G). Tómt ef engar. */
export function caseHTML(c, it, { open = true } = {}) {
  const k = it.case && c.cases && c.cases[it.case];
  if (!k) return '';
  return `<details class="case"${open ? ' open' : ''}><summary><span class="eyebrow">Upplýsingar</span> <b>${esc(k.title)}</b></summary><div class="case-body">${k.html}</div></details>`;
}

export function itemMeta(c, it, num) {
  const typ = it.pts !== undefined && TY[it.type] ? ' · ' + TY[it.type] : '';
  const pts = it.pts !== undefined ? ` · ${ptsTxt(it.pts)} st.` : '';
  const lv = it.level && c.levels ? `<span class="lv lv${it.level}">Stig ${it.level} · ${esc(c.levels[it.level].name)}</span>` : '';
  const tag = it.origin === 'mid' ? 'mid' : TAG[it.source] || '';
  // mikilvægi fyrir prófið: kjarni og jaðar fá merki, undirstaða ekki (gömul prófdæmi segja það sjálf í upprunanum)
  const im = c.importance && it.source !== 'old' ? importanceOf(c, it) : null;
  const imp = im && im.tier !== 'grunnur' ? `<span class="tag imp ${im.tier}">${TIERS[im.tier].label}${im.ref ? ' · ' + esc(im.ref) : ''}</span>` : '';
  return `<div class="qmeta"><span class="row" style="gap:8px">${num ? `<span class="eyebrow">${num}</span>` : ''}<span class="ttag">${esc(topicLabel(c, it.topic))}</span>${typ || pts ? `<span class="eyebrow">${(typ + pts).replace(/^ · /, '')}</span>` : ''}${lv}${imp}</span><span class="tag ${tag}">${esc(it.src)}${it.r ? ' · R' : ''}</span></div>`;
}
