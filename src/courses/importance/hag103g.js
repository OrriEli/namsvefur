// HAG103G: mikilvægi hvers dæmis fyrir lokaprófið (sjá src/engine/importance.js).
// Borið saman við gömlu prófin: lokapróf 2024 og 2025, hlutapróf 2025 og 2026.
// kjarni = sama gerð og spurning á gömlu prófunum (hliðranir í líkönum, sömu reikningar, sömu sögulegu staðreyndir);
// jadar = smáatriði úr einstökum glærum (MT-númer) sem prófin spyrja ekki um.
// Það sem er ekki talið upp er grunnur (undirstaða). Gömul prófdæmi eru alltaf kjarni.
// Framboðsstefna, fjármálakreppur og grunnhugtök eiga engin sambærileg prófdæmi og eru því undirstaða.

const K = (ref, ids) => Object.fromEntries(ids.trim().split(/\s+/).map(id => [id, ['kjarni', ref]]));
const J = ids => Object.fromEntries(ids.trim().split(/\s+/).map(id => [id, ['jadar']]));

export default {
  // Seinni hlutinn (nýtt efni, lokaprófin 2024–25)
  ...K('lokapróf 2024–25', 'k03 k07 k08 k09 k10 k11 k12 gen-kross gen-kgap'),
  ...K('lokapróf 2024–25', 'a01 a06 a07 a08 a10 a11 a12 a15 a16 a17 a18'),
  ...K('lokapróf 2024', 'gen-okun'),
  ...J('a02 a03 a13'),
  ...K('lokapróf 2024–25', 'h04 h05 h06 h07 h17 h20 gen-mult gen-crowd'),
  ...K('lokapróf 2024–25', 'f02 f03 f04 f10 f14 gen-phil gen-taylor'),
  ...J('f01 f12'),
  ...K('lokapróf 2025', 'e01 e12'),
  ...K('lokapróf 2025', 'u01'),

  // Fyrri hlutinn (efni hlutaprófsins)
  ...K('gömlu prófin', 'p01 p04 p05 p06 p07 p11 p12 p22 p27 p29 p33 p34 p35 p37 gen-qtm'),
  ...K('gömlu prófin', 'v03 v04 v08 v13 v14 gen-u gen-part gen-vmpl'),
  ...J('v17 v20'),
  ...K('gömlu prófin', 'o05 o06 o08 o10 o11 o16 o17 o18 o19 o22 gen-nx gen-E gen-ppp'),
  ...J('o12 o15'),
  ...K('gömlu prófin', 'r09 r10 gen-vlf gen-vnv gen-man gen-fisher gen-pv gen-pvs gen-real'),
  ...J('r08'),
  ...K('gömlu prófin', 'x01 x02 x06 x07 x10 gen-solowk'),
  ...J('x08 x12 x13 x14 x15'),
  ...K('gömlu prófin', 'j02 j04 j05 gen-gini'),
  ...K('gömlu prófin', 's07 s08 s09 s10 s14 gen-sav'),
  ...K('gömlu prófin', 'd01 d02 d03 d06 d07 d08 gen-comp'),
  ...J('d09 d11')
};
