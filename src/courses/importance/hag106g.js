// HAG106G: mikilvægi hvers dæmis fyrir lokaprófið (sjá src/engine/importance.js).
// Borið saman við gömlu prófin: lokapróf 2020 og miðannarpróf 2026 (og eldri miðannarprófsspurningar).
// Hlutarnir K1–K8 eru á sniði lokaprófsins (upplýsingar og svo spurningar sem byggja á þeim) og teljast kjarni.
// kjarni = sama gerð og spurning á gömlu prófunum; jadar = upptalningar „samkvæmt glærunum/töflunni“ og efni sem
// prófin spyrja ekki um (t.d. betumat úr mánaðargögnum, sem þarf Excel en Excel er ekki leyft á prófinu).
// Það sem er ekki talið upp er grunnur (undirstaða). Gömul prófdæmi eru alltaf kjarni.

const K = (ref, ids) => Object.fromEntries(ids.trim().split(/\s+/).map(id => [id, ['kjarni', ref]]));
const J = ids => Object.fromEntries(ids.trim().split(/\s+/).map(id => [id, ['jadar']]));

export default {
  // F1 · Fjármálaumhverfið
  ...J('F1-1-1 F1-1-3 F1-1-4 F1-2-5'),

  // F2 · Markaðir, peningakerfi og stofnanir
  ...K('lokapróf 2020', 'F2-1-1 F2-1-3 F2-1-7 F2-2-7'),
  ...J('F2-1-2 F2-1-4 F2-1-5 F2-2-6'),

  // F3 · Vextir
  ...K('miðannarpróf 2026', 'F3-DB2-1a F3-DB2-2a F3-DB2-2b F3-DB2-3a F3-DB2-3b F3-DB2-4a F3-G-DRP F3-G-inv F3-G-olafur F3-G-liq F3-R13 g-fisher g-prem g-curve'),
  ...K('hlutar 1–2', 'K2-1 K2-2 K2-3 K2-4 K2-10 K2-12'),
  ...J('F3-G-QE F3-G-30y'),

  // F4 · Tímavirði peninga
  ...K('miðannarpróf 2026', 'F4-DB3-1b F4-DB3-1d F4-DB3-2a F4-DB3-2b F4-DB3-3a F4-DB3-3b F4-DB3-3c F4-DB3-3d F4-DB3-4a F4-DB3-4b F4-DB3-4c F4-DB3-5a F4-DB3-5bc F4-DB3-6 F4-DB3-7ab F4-DB3-7c F4-DB3-8b F4-G-jg F4-N-pmtdue g-tv g-ann g-days g-loan'),

  // F5 · Skuldabréf og hlutabréf
  ...K('miðannarpróf 2026', 'F5-DB4-1a F5-DB4-1b F5-DB4-1c F5-DB4-1d F5-DB4-2a F5-DB4-2b F5-DB4-3c F5-DB4-3 F5-DB4-6d F5-DB4-7a F5-DB4-7b F5-DB4-7d F5-DB4-7e F5-DB4-8c F5-DB4-8 F5-G-gordon F5-G-fixed F5-G-9m F5-G-2stage F5-G-ig g-bond g-ddm g-hpr'),
  ...K('hlutar 1–2', 'K2-5 K2-6 K2-7 K2-8 K2-9 K2-11 K3-2 K3-3 K3-4 K3-5 K3-6 K3-7'),

  // F6 · Útboð, viðskipti og afleiður
  ...K('lokapróf 2020', 'F6-DB5-4a F6-DB5-4b F6-DB5-4d F6-DB5-4e F6-N-lev g-margin F6-DB5-5a F6-DB5-5c F6-DB5-5d F6-G-exxon F6-G-good g-opt'),

  // F7 · Ávöxtun og áhætta
  ...K('lokapróf 2020', 'F7-G-ret F7-G-2y F7-G-capm F7-G-beta F7-G-emh F7-G-sys F7-G-port F7-G-info F7-G-scen F7-G-neg F7-DB6b-1a F7-DB6b-1b F7-DB6b-1c F7-DB6b-1d F7-DB6b-1e F7-DB7-1a F7-DB7-1c F7-N-bp g-hist g-scen g-capm'),
  ...K('hlutar 1–2', 'K1-2 K3-1 K3-8 K3-9 K3-10 K3-11 K3-12 K3-13'),
  ...J('F7-DB7-2'),

  // F9 · Arðsemismat fjárfestinga
  ...K('lokapróf 2020', 'F9-G-npv F9-G-pi F9-G-pp F9-G-irr F9-G-mirr F9-DB8-1 F9-DB8-2 F9-DB8-3 F9-DB8-4 F9-DB8-4x F9-DB8-5b F9-DB8-5ac F9-DB8-6 F9-G-rules F9-G-excl F9-N-irr2 F9-N-rank F9-N-capm g-npv g-irr g-mirr'),
  ...K('hlutar 1–2', 'K1-4 K1-5 K1-6 K1-7 K1-8 K1-12'),
  ...J('F9-G-swot F9-G-moat'),

  // F10 · Fjármagnsskipan og fjármagnskostnaður
  ...K('lokapróf 2020', 'F10-G-simple F10-G-kd F10-G-lev F10-G-shield F10-G-wacc1 F10-G-wacc2 F10-G-wacc3 F10-G-waccS F10-G-weights F10-G-cs F10-N-relev F10-N-peer F10-N-DE F10-N-npv F10-N-stepW g-wacc g-beta g-shield'),
  ...K('hlutar 1–2', 'K1-1 K1-3 K1-9 K1-10 K1-11'),
  ...J('F10-G-names F10-G-riskint'),

  // Hlutar K4–K8 (8. des. 2026): sama snið og hlutar lokaprófsins
  ...K('hlutar 1–2', `K4-1 K4-2 K4-3 K4-4 K4-5 K4-6 K4-7 K4-8 K4-9 K4-10 K4-11 K4-12 K4-13 K5-1 K5-2 K5-3 K5-4 K5-5 K5-6 K5-7 K5-8
    K5-9 K5-10 K5-11 K5-12 K5-13 K5-14 K6-1 K6-2 K6-3 K6-4 K6-5 K6-6 K6-7 K6-8 K6-9 K6-10 K6-11 K6-12 K6-13 K7-1 K7-2 K7-3 K7-4
    K7-5 K7-6 K7-7 K7-8 K7-9 K7-10 K7-11 K7-12 K7-13 K7-14 K8-1 K8-2 K8-3 K8-4 K8-5 K8-6 K8-7 K8-8 K8-9 K8-10 K8-11 K8-12 K8-13`)
};
