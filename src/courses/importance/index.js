// Flokkun dæma eftir mikilvægi fyrir lokaprófið, ein skrá á fag (sjá src/engine/importance.js).
// Fag sem er ekki hér (HAG101G, prófinu lokið) fær enga flokkun: valið vegur þá aðeins eftir hlutdeild flokka á prófinu.

import hag103g from './hag103g.js';
import hag106g from './hag106g.js';
import hag107g from './hag107g.js';
import hag108g from './hag108g.js';

export const IMPORTANCE = { hag103g, hag106g, hag107g, hag108g };
