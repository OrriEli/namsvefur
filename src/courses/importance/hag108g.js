// HAG108G: mikilvægi hvers dæmis fyrir lokaprófið (sjá src/engine/importance.js).
// Borið saman við fjögur síðustu prófin, sem hafa öll sama snið (SLOTS í src/courses/updates/hag108g.js).
// kjarni = sama gerð og dæmi n á prófunum; jadar = smáatriði úr glærum, útleiðslur og efni sem prófin spyrja ekki um.
// Það sem er ekki talið upp er grunnur (undirstaða). Gömul prófdæmi eru alltaf kjarni.
// Formúlublaðið gefur PMF, PDF og CDF staðlaðra dreifinga (ekki E, Var eða öryggisbil): dæmi sem snúast aðeins um
// að muna þær formúlur eru grunnur.

const K = (ref, ids) => Object.fromEntries(ids.trim().split(/\s+/).map(id => [id, ['kjarni', ref]]));
const J = ids => Object.fromEntries(ids.trim().split(/\s+/).map(id => [id, ['jadar']]));

export default {
  // L01 · dæmi 1–2
  ...K('dæmi 1', 'L01-gl-1 L01-hv-7 L01-hv-9 L01-hv-11 L01-hv-13 L01-hv-16 L01-hv-20 L01-ny-4 L01-ny-5 g-count g-union g-cond2x2 g-atleast'),
  ...K('dæmi 2', 'L01-hv-14 L01-hv-15 L01-hv-18 L01-hv-19 L01-hv-21 L01-gl-5 L01-gl-9 L01-ny-2 g-bayes'),
  ...J('L01-gl-3 L01-gl-6 L01-gl-8 L01-gl-11 L01-ny-1'),

  // L02 · dæmi 3
  ...K('dæmi 3', 'L02-hv-1 L02-hv-2 L02-hv-3 L02-hv-4 L02-hv-5 L02-hv-9 L02-hv-13 L02-hv-18 L02-hv-19 g-pmf'),
  ...J('L02-gl-8 L02-gl-9 L02-gl-10 L02-hv-8 L02-hv-17 L02-ny-1 L02-ny-2 g-interp'),

  // L04 · dæmi 4
  ...K('dæmi 4', 'L04-gl-3 L04-gl-4 L04-gl-7 L04-gl-8 L04-gl-9 L04-gl-10 L04-gl-11 L04-hv-1 L04-hv-3 L04-hv-4 L04-hv-5 L04-hv-6 L04-hv-7 L04-hv-8 L04-hv-9 L04-hv-10 L04-hv-11 L04-hv-12 L04-hv-13 L04-hv-15 L04-hv-16 L04-hv-18 L04-hv-19 L04-ny-1 L04-ny-2 g-kxn g-pdf4'),
  ...J('L04-ny-3 L04-ny-4'),

  // L03 · dæmi 5–6
  ...K('dæmi 5–6', 'L03-gl-1 L03-gl-2 L03-gl-3 L03-gl-7 L03-hv-1 L03-hv-2 L03-hv-3 L03-hv-5 L03-hv-7 L03-hv-8 L03-hv-9 L03-hv-10 L03-hv-11 L03-hv-12 L03-hv-13 L03-hv-14 L03-hv-15 L03-hv-16 L03-hv-17 L03-hv-18 L03-hv-19 L03-hv-25 g-binom g-pois g-poisscale'),
  ...J('L03-gl-9 L03-gl-10 L03-hv-20 L03-hv-23 L03-hv-24'),

  // L05 · dæmi 5–6
  ...K('dæmi 5–6', 'L05-gl-1 L05-gl-2 L05-gl-3 L05-gl-4 L05-gl-5 L05-gl-9 L05-gl-10 L05-gl-11 L05-gl-12 L05-gl-13 L05-gl-14 L05-gl-22 L05-hv-1 L05-hv-2 L05-hv-3 L05-hv-4 L05-hv-5 L05-hv-6 L05-hv-7 L05-hv-8 L05-hv-9 L05-hv-10 L05-hv-11 L05-hv-12 L05-hv-13 L05-hv-14 L05-hv-15 L05-hv-16 L05-hv-17 L05-hv-18 L05-hv-19 L05-hv-20 L05-hv-21 L05-hv-22 L05-hv-23 L05-hv-24 L05-hv-25 L05-hv-27 L05-hv-28 g-unif g-exp g-norm g-normsum'),
  ...J('L05-gl-8 L05-gl-15 L05-gl-16 L05-gl-17 L05-gl-18 L05-gl-19 L05-gl-20 L05-gl-21 L05-gl-23 L05-gl-24 L05-ny-1 g-ctf'),

  // L06 · dæmi 7
  ...K('dæmi 7', 'L06-gl-1 L06-gl-2 L06-hv-1 L06-hv-2 L06-hv-3 L06-hv-4 L06-hv-5 g-joint'),
  ...J('L06-gl-5 L06-gl-7 L06-ny-2'),

  // L06c · dæmi 8
  ...K('dæmi 8', 'L06-gl-9 L06-gl-10 L06-gl-11 L06-gl-15 L06-gl-18 L06-hv-6 L06-hv-7 L06-hv-9 L06-hv-10 L06-hv-11 g-joint8'),

  // L07 · grunnur dæma 9–10; meðaltal, s² og s eru sjálfur liður í dæmi 9
  ...K('dæmi 9', 'L07-gl-6 L07-hv-1 L07-hv-2 L07-hv-3 g-xbar'),
  ...K('dæmi 10', 'L07-hv-11 g-tstat'),
  ...J('L07-gl-1 L07-gl-2 L07-gl-14 L07-gl-15 L07-gl-16 L07-hv-4 L07-ny-1'),

  // L09 · dæmi 9
  ...K('dæmi 9', 'L09-gl-11 L09-hv-1 L09-hv-2 g-ci'),
  ...J('L09-gl-20'),

  // L09b · dæmi 10 (og túlkun á R-úttaki, dæmi 15)
  ...K('dæmi 10', 'L09-gl-6 L09-gl-12 L09-gl-13 L09-gl-14 L09-gl-15 L09-gl-22 L09-hv-5 L09-hv-6 L09-hv-9 L09-hv-10 L09-hv-11 L09-hv-12 g-ttest g-welch g-ftest'),
  ...K('dæmi 15', 'L09-gl-8 L09-gl-9 L09-gl-16'),
  ...J('L09-gl-17 L09-ny-2'),

  // L08 · dæmi 11
  ...K('dæmi 11', 'L08-gl-6 L08-gl-11 L08-gl-12 L08-gl-13 L08-gl-14 L08-hv-2 L08-hv-6 L08-hv-9 L08-ny-3 g-mle g-ols'),
  ...J('L08-gl-8 L08-gl-9 L08-gl-17 L08-gl-18 L08-gl-19 L08-hv-8 L08-hv-10 L08-hv-11'),

  // L00 · dæmi 12–15
  ...K('dæmi 12', 'L00-gl-2 L00-gl-7 L00-gl-8 L00-gl-14 L00-hv-3 L00-hv-14 L00-hv-15 L00-hv-16 L00-hv-19 g-r-index'),
  ...K('dæmi 13', 'L00-gl-5 L00-ny-2'),
  ...K('dæmi 14', 'L00-gl-6 L00-gl-9 L00-hv-4 L00-ny-1 g-r-args'),
  ...K('dæmi 15', 'L00-hv-5'),
  ...J('L00-gl-3 L00-gl-16 L00-gl-17 L00-hv-9 L00-hv-17 L00-hv-18 L00-ny-3 L00-ny-4')
};
