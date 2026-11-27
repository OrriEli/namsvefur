// HAG107G: mikilvægi hvers dæmis fyrir lokaprófið (sjá src/engine/importance.js).
// Borið saman við gömlu prófdæmin: annarpróf 1–3 og stöðuprófin úr teygni og framboði/eftirspurn.
// kjarni = sama gerð og spurning á annarprófi; jadar = upptalningar „samkvæmt glærunum“ sem prófin spyrja ekki um.
// Það sem er ekki talið upp er grunnur (undirstaða). Gömul prófdæmi eru alltaf kjarni.

const K = (ref, ids) => Object.fromEntries(ids.trim().split(/\s+/).map(id => [id, ['kjarni', ref]]));
const J = ids => Object.fromEntries(ids.trim().split(/\s+/).map(id => [id, ['jadar']]));

export default {
  // Hluti 1: annarpróf 1 og stöðupróf
  ...K('annarpróf 1', 'i02 i03 i06'),
  ...J('i07'),
  ...K('annarpróf 1', 'd01 d02 d03 d04 d05 d06 d08 d11 d12 d15 d16 d17 gen-eq gen-shift'),
  ...K('annarpróf 1', 't01 t02 t06 t11 t12 gen-mid gen-pctq'),
  ...K('annarpróf 3', 'b02 b03 b04 gen-surplus gen-wtp'),
  ...K('annarpróf 1', 'h01 h02 h03 h04 h09 gen-tax gen-incid h05 h06 gen-subs'),

  // Hluti 2: annarpróf 2
  ...K('annarpróf 2', 'y01 y03 y05 y12 y14'),
  ...J('y10 y15'),
  ...K('annarpróf 2', 'n01 n02 n03 n04 n05 n13 n15 gen-budget'),
  ...J('n14 n16'),
  ...K('annarpróf 2', 'k03 k05 k06 k07 gen-costtab'),
  ...K('annarpróf 3', 'g01 g02 gen-mcac'),
  ...K('annarpróf 2', 's01 s02 s03 s04 s05 s08 s12 gen-shut gen-pcprof'),
  ...K('annarpróf 3', 'g04'),

  // Hluti 3: annarpróf 3
  ...K('annarpróf 3', 'e03 e04 e06 e07 e08 e16 e20 gen-mono-p gen-mono-profit gen-mono-dwl gen-mr e10 gen-lerner'),
  ...J('e02 e21 e25 e26'),
  ...K('annarpróf 3', 'm01 m04 m05 m06 m07 m08 m09 m11 m13 m15 m21'),
  ...J('m02 m16 m20'),
  ...K('annarpróf 3', 'f01 f08 f09 f10 f11 f12 f17 f18 f24 f25 f26 f29 gen-nash gen-hhi'),
  ...J('f02 f28'),
  ...K('annarpróf 3', 'v01 v02 v03 v06 v07 v08 v18 v19 v20 v24 gen-imports gen-tradegain'),
  ...J('v21 v22'),
  ...K('annarpróf 3', 'o04 o05 o06 o07 o19 o20 o21 o23 gen-eu'),
  ...J('o12 o17')
};
