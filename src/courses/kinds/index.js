// Tegundir dæma innan flokka (engine/kinds.js): síur á Æfingu (?y=, ?g=), staðan eftir tegundum á yfirlitinu og
// lausnaleið hverrar tegundar (`ways`, flipinn „Leiðir“ og undir skýringunni á Æfingu).
import hag106g from './hag106g.js';
import { LEIDIR } from './hag106g-leidir.js';
import { FORMULAS } from './hag106g-formulur.js';

export const KINDS = { hag106g: { ...hag106g, ways: LEIDIR, formulas: FORMULAS } };
