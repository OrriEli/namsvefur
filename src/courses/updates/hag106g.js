// HAG106G fyrir lokaprófið 9. des. 2026. Gamla síðan í legacy/ er skrifvarin; scripts/extract-legacy.js bætir þessu ofan á.
//   1. Sniðið úr fyrirlestri 12 (17. nóv.): krossapróf í Inspera, 40–50 krossar í þremur hlutum. Hlutar 1 og 2 gefa fyrst
//      upplýsingar og síðan 10–15 spurningar sem byggja á þeim; hluti 3 eru sjálfstæðar spurningar.
//   2. Lokapróf 2020 (43 spurningar, 50 stig; spurningar með fleiri liðum eru klofnar í a, b, c) og allt miðannarprófið
//      6. okt. 2026 (30 krossar; 26 sleppt því tveir valkostir eru réttir).
//   3. Átta hlutar á sniði prófsins (K1–K3, og K4–K8 frá 8. des.): upplýsingar + 12–14 spurningar. Tölurnar eru reiknaðar
//      hér, ekki slegnar inn.
//   4. Prófsnið: „Eins og lokaprófið“ (tveir hlutar + 21 sjálfstæð), gömlu prófin tvö og reikningapróf úr rafölunum.
// Svör gömlu prófanna eru reiknuð sjálfstætt (enginn svarlykill fylgdi); valkostir eru orðréttir nema augljósar prentvillur.

import { REWRITE_106 } from './hag106g-rewrite.js';

const ITEMS = [];

// ---------- framsetning ----------
/** Íslensk tala: punktur í þúsundum, komma í aukastöfum, alvöru mínus. */
export function fmt(x, d = 2) {
  const s = Math.abs(x).toFixed(d);
  const [i, f] = s.split('.');
  return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (f ? ',' + f : '');
}
const pct = (x, d = 2) => fmt(x * 100, d) + '%';
const kr = (x, d = 0) => fmt(x, d) + ' kr.';
/** Útreikningur í línum: [vinstri hlið, gildi, gildi, …] → „vinstri = gildi = gildi“. */
const calc = rows => `<div class="f"><table class="cl">${rows.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td class="eq">=</td><td>${v}</td>`).join('')}</tr>`).join('')}</table></div>`;
const traps = li => li.length ? `<ul class="traps">${li.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
const tbl = (head, rows) => `<div class="scroll"><table class="tt"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((v, i) => i ? `<td class="mono">${v}</td>` : `<th>${v}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const pva = (r, n) => (1 - (1 + r) ** -n) / r;

// ---------- gömlu prófin ----------
const PAPERS = {
  L20: { name: 'Lokapróf 2020' },
  M26: { name: 'Miðannarpróf okt. 2026', origin: 'mid' }
};
/** Krossaspurning úr gömlu prófi. Fyrsti valkosturinn er sá rétti (stokkað við birtingu). */
function old(paper, n, topic, level, q, o, e) {
  const P = PAPERS[paper];
  ITEMS.push({ id: `${paper}-${n}`, topic, level, source: 'old', origin: P.origin, src: `${P.name}, spurning ${n}`, q, type: 'mc', o, a: 0, e });
}

// =====================================================================================================
// Lokapróf 2020
// =====================================================================================================

old('L20', 1, 'F4', 2, 'Hvert er framtíðarvirði eftir 4 ár ef lagðar eru 10.000.000 kr. inn á bankareikning sem ber 2,5% ársvexti og greiðir vexti þrisvar sinnum á ári?',
  ['11.047.131 kr.', '10.768.906 kr.', '10.083.333 kr.', '10.252.089 kr.', '13.448.888 kr.'],
  calc([['FV', '10.000.000 · (1 + 0,025/3)<sup>3·4</sup>', '10.000.000 · 1,008333<sup>12</sup>', '11.047.131 kr.']]) +
  traps(['<b>13.448.888</b> notar 2,5% á hvert tímabil í stað 2,5%/3.', '<b>10.252.089</b> reiknar aðeins eitt ár (3 tímabil).']));

old('L20', 2, 'F2', 1, 'Hver eftirfarandi fjármálastofnana flokkast sem innlánsstofnun?',
  ['Sparisjóðir', 'Lífeyrissjóðir', 'Verðbréfafyrirtæki', 'Fjárfestingarbankar', 'Tryggingafélög'],
  'Innlánsstofnanir taka við innlánum og lána til einstaklinga og fyrirtækja: viðskiptabankar og sparisjóðir. Lífeyrissjóðir og tryggingafélög eru samningsbundnir sparnaðaraðilar; fjárfestingarbankar og verðbréfafyrirtæki gefa út, selja og miðla verðbréfum (fyrirlestur 12, glæra 9).');

old('L20', 3, 'F2', 1, 'Hver eftirtalinna fjármálagerninga hefur <b>ekki</b> ákveðinn líftíma?',
  ['Hlutabréf fyrirtækja', 'Framvirkur samningur', 'Skuldabréf sveitarfélaga', 'Ríkisskuldabréf', 'Ríkisvíxlar'],
  'Hlutabréf hafa engan gjalddaga: félagið greiðir hlutaféð aldrei til baka. Víxlar og skuldabréf hafa lokagjalddaga og framvirkur samningur hefur lokadag.');

old('L20', 4, 'F3', 2, 'Hvað af eftirfarandi er <b>ekki</b> uppspretta lánsfjár samkvæmt klassískum kenningum um samband vaxta og framboðs lánsfjár?',
  ['Sala seðlabanka á ríkisskuldabréfum', 'Kaup seðlabanka á ríkisskuldabréfum', 'Aukning á innlánum hjá innlánsstofnunum', 'Núverandi sparnaður', 'Allir möguleikar réttir'],
  'Framboð lánsfjár kemur úr sparnaði, úr minni peningaeign og úr aukningu peningamagns (innlánsstofnanir lána út innlán, seðlabanki kaupir bréf og setur fé í umferð). Þegar seðlabankinn <b>selur</b> bréf dregur hann fé úr umferð og framboð lánsfjár minnkar.');

old('L20', 5, 'F2', 1, 'Hvert er hlutverk peningakerfisins (e. monetary system) í skilvirku fjármálakerfi?',
  ['Búa til og flytja peninga', 'Safna fjármagni og lána eða fjárfesta sparnaði', 'Allir möguleikar réttir', 'Markaðssetja og greiða fyrir flutningi á fjármálagerningum'],
  'Fjórir þættir kerfisins hafa hver sitt hlutverk: peningakerfið býr til og flytur peninga, fjármálastofnanir safna sparnaði og lána hann, fjármálamarkaðir greiða fyrir viðskiptum með gerninga, og löggjöf og eftirlit setja leikreglurnar.');

old('L20', 6, 'F1', 1, 'Hvað af eftirfarandi er raunveruleg eign (e. real asset)?',
  ['Góðmálmar (e. precious metals)', 'Bitcoin', 'Fasteignatryggð skuldabréf', 'Ríkisskuldabréf', 'Hlutabréf'],
  'Raunverulegar eignir eru áþreifanlegar: fasteignir, vélar, hrávörur og góðmálmar. Hlutabréf og skuldabréf (líka fasteignatryggð) eru fjáreignir, þ.e. kröfur á aðra. Bitcoin er ekki áþreifanleg eign.');

old('L20', 7, 'F3', 1, 'Áhættulausa vexti (e. risk-free interest rate) má rita sem fall af hverju eftirfarandi?',
  ['Áhættulausum raunvöxtum og verðbólguálagi', 'Áhættulausum raunvöxtum, verðbólguálagi og gjaldþrotaálagi', 'Verðhjöðnunarálagi, raunvöxtum og gjaldþrotaálagi', 'Nafnvöxtum og verðbólguálagi', 'Gjaldþrotaálagi, markaðsálagi og lausafjárálagi'],
  calc([['RFR', 'RR + IP']]) + 'Ríkisbréf bera hvorki gjaldþrotaálag né seljanleikaálag (DRP = LP = 0), svo eftir standa raunvextir og verðbólguálag.');

old('L20', 8, 'F3', 2, 'Áhættulausir raunvextir eru 0,35%, vænt verðbólguálag 2,8%, ávöxtunarkrafa á fyrirtækjaskuldabréfi 6,5% og lausafjárálag 1,0%. Hvert er gjaldþrotaálagið á fyrirtækjaskuldabréfinu?',
  ['2,35%', '3,15%', '5,15%', '7,95%', '3,35%'],
  calc([['r', 'RR + IP + DRP + LP'], ['DRP', '6,5 − 0,35 − 2,8 − 1,0', '2,35%']]) + traps(['<b>3,35%</b> gleymir að draga lausafjárálagið frá.']));

const Q9 = 'Ávöxtunarkrafa á 5 ára ríkisbréfi er 2,30%. Ávöxtunarkrafa fyrirtækjabréfs með sambærilegan gjalddaga og lánshæfiseinkunnina Aaa er 3,15%. Annað fyrirtækjabréf með sambærilegan gjalddaga en einkunnina Bbb hefur ávöxtunarkröfuna 6,75%, sem felur í sér lausafjárálag upp á 1,5% og seljanleikaálag upp á 0,5%.';
old('L20', '9a', 'F3', 2, `${Q9}<br><br>Hvert er gjaldþrotaálagið á Aaa-fyrirtækjabréfinu?`,
  ['0,85%', '0,75%', '−0,25%', '2,5%', '−0,65%'],
  calc([['DRP<sub>Aaa</sub>', 'krafa fyrirtækjabréfs − krafa ríkisbréfs', '3,15 − 2,30', '0,85%']]) + 'Ríkisbréfið er með sama líftíma, svo gjalddagaálagið fellur út og mismunurinn er gjaldþrotaálag.');
old('L20', '9b', 'F3', 2, `${Q9}<br><br>Hvert er gjaldþrotaálagið á fyrirtækjabréfinu með lægri lánshæfiseinkunnina?`,
  ['2,45%', '1,60%', '4,45%', '3,95%', '2,95%'],
  calc([['DRP<sub>Bbb</sub>', '6,75 − 2,30 − 1,5 − 0,5', '2,45%']]) + traps(['<b>4,45%</b> dregur aðeins ríkisbréfið frá.', '<b>2,95%</b> gleymir seljanleikaálaginu; <b>3,95%</b> gleymir lausafjárálaginu.']));

old('L20', 10, 'F4', 2, 'Þú færð greiddar 1.500.000 kr. á ári (í lok hvers árs) í 3 ár og áhættulausir vextir eru 3,5% á ári. Hvert er núvirði greiðsluflæðisins? <span class="hint">Námundað að heilli tölu.</span>',
  ['4.202.455 kr.', '4.822.414 kr.', '4.347.826 kr.', '3.707.856 kr.'],
  calc([['PVA', '1.500.000 · [1 − 1,035<sup>−3</sup>] / 0,035', '1.500.000 · 2,8016', '4.202.455 kr.']]) + traps(['<b>4.347.826</b> núvirðir allar þrjár greiðslurnar um aðeins eitt ár (4.500.000 / 1,035).']));

old('L20', 11, 'F4', 2, 'Ársvextir eru 9,5% (APR) og greiddir mánaðarlega. Hverjir eru virkir ársvextir (EAR)?',
  ['9,92%', '9,36%', '9,17%', '10,0%', '9,5%'],
  calc([['EAR', '(1 + 0,095/12)<sup>12</sup> − 1', '9,92%']]) + 'Því oftar sem vextir reiknast, því hærri eru virkir ársvextir; EAR er því alltaf ≥ APR.');

old('L20', 12, 'F4', 1, 'Ef vextir í dag eru 0%, þá er virði dollara í dag …',
  ['… það sama og dollars á morgun', '… ekki hægt að segja; upplýsingar vantar', '… minna en dollars á morgun', '… meira en dollars á morgun'],
  calc([['PV', 'FV / (1 + 0)<sup>t</sup>', 'FV']]) + 'Með 0% vöxtum er enginn afvöxtunarstuðull: dollar í dag og dollar á morgun eru jafnverðmætir.');

old('L20', 13, 'F5', 1, 'Hver eftirfarandi fullyrðinga er <b>ekki</b> rétt um almenna hluthafa í fyrirtæki?',
  ['Þeir hafa forgang umfram skuldabréfaeigendur að eignum félagsins verði það gjaldþrota', 'Þeir geta kosið í stjórn fyrirtækisins', 'Þeir eru eigendur fyrirtækisins', 'Þeir geta greitt atkvæði á hluthafafundum', 'Þeir geta fengið greitt úr fyrirtækinu í formi arðs'],
  'Kröfuröð við gjaldþrot: skuldabréfaeigendur fyrst, svo forgangshluthafar, almennir hluthafar síðast.');

old('L20', 14, 'F5', 1, 'Hver eftirfarandi fullyrðinga er rétt um forgangshlutabréf (e. preferred shares)?',
  ['Þau veita eigendum forgang að eignum og arðgreiðslum umfram eigendur almennra hlutabréfa', 'Þau eru algengasta form hlutabréfaútgáfu hjá fyrirtækjum', 'Þau veita forgang umfram skuldabréfaeigendur að eignum félagsins komi til gjaldþrots', 'Þau greiða alltaf hærri arð en almenn hlutabréf'],
  'Forgangshluthafar eru á milli skuldabréfaeigenda og almennra hluthafa: á undan almennum, á eftir skuldabréfaeigendum. Arðurinn er oft fastur en ekki endilega hærri, og þeir hafa almennt ekki atkvæðisrétt.');

old('L20', 15, 'F7', 1, 'Hver er heildaráhættan í vel dreifðu eignasafni?',
  ['Kerfisáhætta (e. systematic risk)', 'Fyrirtækjaáhætta (e. unsystematic risk)', 'Fyrirtækjaáhætta, kerfisáhætta og óþekkt áhætta', 'Fyrirtækjaáhætta mínus kerfisáhætta', 'Fyrirtækjaáhætta plús kerfisáhætta'],
  'Heildaráhætta = kerfisbundin + ókerfisbundin. Í vel dreifðu safni (20–30 ólíkar eignir) hverfur ókerfisbundna áhættan og eftir stendur aðeins kerfisáhætta. Því er aðeins hún verðlögð (β).');

old('L20', 16, 'F5', 2, 'Ávöxtun af fjárfestingu er 56% yfir 1,5 ár (e. holding period return). Hver er árleg ávöxtun fjárfestingarinnar?',
  ['34,51%', '41,45%', '37,33%', '94,84%', '56%'],
  calc([['Árleg ávöxtun', '(1 + 0,56)<sup>1/1,5</sup> − 1', '34,51%']]) + traps(['<b>37,33%</b> deilir einfaldlega 56 með 1,5 og hunsar vaxtavexti.']));

old('L20', 17, 'F5', 1, 'Hvað af eftirfarandi leiðir til hærra verðs á skuldabréfi, að öðru óbreyttu?',
  ['Hærri nafnvextir', 'Bréfin eru uppgreiðanleg af útgefanda', 'Hærri ávöxtunarkrafa', 'Minni tíðni vaxtagreiðslna', 'Enginn valmöguleiki réttur'],
  'Hærri nafnvextir = hærri greiðslur = hærra núvirði. Uppgreiðsluheimild er útgefandanum í hag og lækkar verðið; hærri krafa lækkar verðið; sjaldnari greiðslur koma síðar og lækka núvirðið.');

const Q18 = 'Skuldabréf hefur nafnverð 1.000 kr., 7,5% árlega nafnvexti og 3 ár til lokagjalddaga. Ávöxtunarkrafan er 6,5%.';
old('L20', '18a', 'F5', 2, `${Q18}<br><br>Hvert er markaðsverð bréfsins ef vextir eru greiddir einu sinni á ári?`,
  ['1.026,5 kr.', '1.000,0 kr.', '974,0 kr.', '965,7 kr.', '1.150,2 kr.'],
  calc([['P', '75 · [1 − 1,065<sup>−3</sup>] / 0,065 + 1.000 / 1,065<sup>3</sup>', '198,64 + 827,85', '1.026,5 kr.']]) + 'Nafnvextir (7,5%) eru hærri en krafan (6,5%), svo bréfið selst yfir pari.');
old('L20', '18b', 'F5', 3, `${Q18}<br><br>Hvert er markaðsverð bréfsins ef vextir eru greiddir tvisvar á ári (íslenska leiðin)?`,
  ['1.029,7 kr.', '1.026,5 kr.', '968,2 kr.', '1.195,9 kr.', '1.000,0 kr.'],
  '<p>Íslenska leiðin: 37,5 kr. á hálfs árs fresti og hver greiðsla núvirt með árlegu kröfunni, 1,065<sup>t</sup>.</p>' +
  calc([['P', '37,5/1,065<sup>0,5</sup> + 37,5/1,065<sup>1</sup> + … + 1.037,5/1,065<sup>3</sup>', '1.029,7 kr.']]) +
  '<p>Bandaríska leiðin (3,25% á hálfu ári, 6 tímabil) gefur 1.026,9 kr., sem er ekki meðal valkostanna: prófið 2020 notaði íslensku leiðina, eins og námskeiðið kennir.</p>' +
  traps(['<b>1.026,5</b> er verðið með einni greiðslu á ári. Tíðari greiðslur koma fyrr og hækka verðið aðeins.']));

old('L20', 19, 'F3', 2, 'Óverðtryggt ríkisskuldabréf til 5 ára (RIKB25) selst á ávöxtunarkröfunni 2,31% og 10 ára óverðtryggt (RIKB31) á 3,09%. 5 ára verðtryggt ríkisskuldabréf selst á 0,03% og 10 ára verðtryggt á 0,65%. Verðbólga síðustu 12 mánuði var 2,9% og Seðlabankinn spáir 3,8% næstu 12 mánuði. Hverjar eru verðbólguvæntingar til næstu 5 ára?',
  ['2,28%', '1,66%', '2,31%', '3,06%', '2,44%'],
  calc([['π<sup>e</sup><sub>5 ár</sub>', 'RIKB 5 ára − RIKS 5 ára', '2,31 − 0,03', '2,28%']]) + 'Einfaldur frádráttur (sérvenja námskeiðsins); nákvæm Fisher gefur líka 2,28%. Verðbólgutölurnar eru truflun: væntingar markaðarins sjást í kröfunum.' +
  traps(['<b>3,06%</b> blandar líftímum (10 ára óverðtryggt − 5 ára verðtryggt).', '<b>2,44%</b> er 10 ára væntingin (3,09 − 0,65).']));

const Q20 = 'Fjárfestir kaupir hlutabréf í Arion banka fyrir 100.000.000 kr. Hann leggur fram 25.000.000 kr. í eigið fé og fær 75.000.000 kr. lánaðar hjá Íslandsbanka á 6,5% árlegum vöxtum.';
old('L20', '20a', 'F6', 3, `${Q20} Eftir 3 ár hafa bréfin hækkað um 30% og hann selur. Hver er ávöxtun eigin fjár hans?`,
  ['57,6%', '10,0%', '15,6%', '120,0%', '30,0%'],
  calc([['Skuld eftir 3 ár', '75 · 1,065<sup>3</sup>', '90,60 m.kr.'], ['Eigið fé við sölu', '130 − 90,60', '39,40 m.kr.'], ['Ávöxtun', '39,40 / 25 − 1', '57,6%']]) +
  traps(['<b>120%</b> gleymir vöxtunum af láninu.', '<b>30%</b> er ávöxtun bréfanna sjálfra; gírunin magnar hana.']));
old('L20', '20b', 'F6', 3, `${Q20} Eftir 3 ár hafa bréfin lækkað um 5% og hann selur. Hver er ávöxtun eigin fjár hans?`,
  ['−82,4%', '−11,2%', '−20,0%', '−5,0%', '−16,4%'],
  calc([['Eigið fé við sölu', '95 − 75 · 1,065<sup>3</sup>', '95 − 90,60', '4,40 m.kr.'], ['Ávöxtun', '4,40 / 25 − 1', '−82,4%']]) +
  traps(['<b>−20%</b> gleymir vöxtunum. Gírun magnar tap jafnt sem hagnað.']));

old('L20', 21, 'F5', 3, 'Gengi hlutabréfa í TM er 47,5 kr. á hlut. Síðasti arður var 2,5 kr. á hlut og gert er ráð fyrir 8% vexti arðs næstu 2 árin og síðan 3,5% vexti til eilífðar. Ávöxtunarkrafa á eigið fé TM er 9%. Hvert er innra virði hlutarins (tveggja þrepa arðgreiðslulíkan)?',
  ['51,1 kr.', '47,3 kr.', '47,5 kr.', '46,2 kr.', '54,9 kr.'],
  calc([['D<sub>1</sub>', '2,5 · 1,08', '2,700'], ['D<sub>2</sub>', '2,700 · 1,08', '2,916'], ['D<sub>3</sub>', '2,916 · 1,035', '3,018'],
    ['P<sub>2</sub>', 'D<sub>3</sub> / (0,09 − 0,035)', '54,87'], ['P<sub>0</sub>', '2,700/1,09 + (2,916 + 54,87)/1,09<sup>2</sup>', '51,1 kr.']]) +
  traps(['<b>54,9</b> er P<sub>2</sub> ónúvirt.', 'P<sub>n</sub> byggir á D<sub>n+1</sub> og er núvirt með (1 + r)<sup>n</sup>.']));

old('L20', 22, 'F3', 2, 'Hver er 1 árs raunávöxtun á bankareikningi sem greiðir 3,75% nafnvexti þegar verðbólga er 2,60%?',
  ['1,12%', '1,15%', '3,75%', '2,60%', '1,0%'],
  calc([['r', '1,0375 / 1,026 − 1', '1,12%']]) + traps(['<b>1,15%</b> er nálgunin i − π. Sérvenja námskeiðsins: raunvextir af innláni með nákvæmri Fisher.']));

old('L20', 23, 'F6', 1, 'Til hvers eru markaðsvísitölur notaðar?',
  ['Allir valmöguleikar réttir', 'Til að bera saman árangur ólíkra fjárfestingarstefna', 'Til að fylgjast með þróun á tilteknum markaði', 'Til að bera saman árangur sjóða við markaðinn'],
  'Vísitala mælir markaðinn í heild: hún sýnir þróunina og er viðmið fyrir sjóði og fjárfestingarstefnur.');

old('L20', 24, 'F7', 2, 'Hver eftirfarandi fullyrðinga um þrjár útgáfur kenningarinnar um skilvirka markaði er <b>ekki</b> rétt?',
  ['Samkvæmt sterku útgáfunni geta innherjar náð umframhagnaði vegna þeirra upplýsinga sem þeir búa yfir', 'Samkvæmt hálfsterku útgáfunni endurspeglast allar opinberar upplýsingar þegar í verði bréfa, þar með talið upplýsingar um framtíðarhorfur', 'Prófanir benda í meginatriðum til þess að markaðir séu það skilvirkir að sjóðstjórar geri almennt ekki betur en markaðurinn', 'Samkvæmt veiku útgáfunni er ekki hægt að ná umframhagnaði með því að rannsaka söguleg gögn, þ.e. tæknigreining virkar ekki'],
  'Í sterku útgáfunni endurspeglar verðið <b>allar</b> upplýsingar, líka innherjaupplýsingar, svo enginn getur náð umframávöxtun. Hún stenst ekki í raun.');

const Q25 = `Hlutabréfasjóður og skuldabréfasjóður:${tbl(['', 'Vænt ávöxtun', 'Staðalfrávik'], [['Hlutabréfasjóður', '16,0%', '18,0%'], ['Skuldabréfasjóður', '5,5%', '4,5%']])}<p>Fylgni sjóðanna er 0,25.</p>`;
old('L20', '25a', 'F7', 2, `${Q25}Hver er vænt ávöxtun safns sem fjárfestir 60% í skuldabréfasjóðnum og 40% í hlutabréfasjóðnum?`,
  ['9,70%', '10,23%', '11,28%', '10,75%'],
  calc([['E(R<sub>p</sub>)', '0,6 · 5,5 + 0,4 · 16,0', '3,30 + 6,40', '9,70%']]));
old('L20', '25b', 'F7', 2, `Hlutabréfasjóðurinn hefur eftirfarandi sviðsmyndir:${tbl(['', 'Niðursveifla', 'Venjulegt ástand', 'Uppsveifla'], [['Líkur', '15%', '60%', '25%'], ['Ávöxtun', '−18%', '16%', '30%']])}Hver er vænt ávöxtun hlutabréfasjóðsins?`,
  ['14,4%', '9,3%', '16,0%', '11,5%'],
  calc([['E(R)', '0,15 · (−18) + 0,60 · 16 + 0,25 · 30', '−2,7 + 9,6 + 7,5', '14,4%']]) + traps(['<b>9,3%</b> er einfalt meðaltal sviðsmyndanna án líkinda.']));
old('L20', '25c', 'F7', 2, `${Q25}Hvað má fullyrða um staðalfrávik safnsins (60% skuldabréf, 40% hlutabréf) út frá þessum upplýsingum?`,
  ['Það er lægra en vegið meðaltal staðalfrávika sjóðanna', 'Það er hærra en vegið meðaltal staðalfrávika sjóðanna', 'Það er það sama og staðalfrávik skuldabréfasjóðsins', 'Það er það sama og staðalfrávik hlutabréfasjóðsins'],
  '<p>Þegar fylgnin er minni en 1 er staðalfrávik safnsins alltaf minna en vegið meðaltal; það er ávinningurinn af dreifingu.</p>' +
  calc([['σ<sub>p</sub>', '√(0,6²·4,5² + 0,4²·18² + 2·0,6·0,4·0,25·4,5·18)', '√68,85', '8,30%'], ['Vegið meðaltal', '0,6 · 4,5 + 0,4 · 18', '9,90%']]));

old('L20', 26, 'F7', 1, 'Hver eftirtalinna fullyrðinga um betu í CAPM er <b>röng</b>?',
  ['Beta fyrirtækis er fasti yfir tíma', 'Beta > 1 þýðir að eignin er áhættusamari en markaðssafnið', 'Beta er mælikvarði á kerfisáhættu', 'Markaðssafnið hefur alltaf beta jafnt og 1,0', 'Enginn valmöguleiki réttur'],
  'Beta er metin úr sögulegum gögnum og breytist með rekstri og skuldsetningu fyrirtækisins (gíruð beta hækkar með D/E).');

old('L20', 27, 'F9', 1, 'Hvað hefur MIRR-aðferðin umfram IRR-aðferðina?',
  ['Hún gefur aðeins eina niðurstöðu, öfugt við það sem getur gerst með IRR', 'Hún segir til um virðisbreytinguna fyrir hluthafa og er því betri en hlutfallslegur mælikvarði', 'Hún gefur nákvæmara svar en IRR', 'Auðveldara er að leysa hana stærðfræðilega en IRR', 'Hún er betur til þess fallin að raða verkefnum eftir arðsemi en IRR'],
  'Óhefðbundið sjóðstreymi (formerki breytist oftar en einu sinni) getur gefið fleiri en eina IRR. MIRR núvirðir útflæði og færir innflæði til lokaárs á kröfunni, svo lausnin er alltaf ein. Virðisbreyting í krónum er NPV, ekki MIRR.');

old('L20', 28, 'F9', 2, 'Fjárfestingarverkefni kostar 20.000 kr. og skilar sjóðstreymi: ár 1: 3.000 kr., ár 2: 10.000 kr., ár 3: 3.000 kr., ár 4: 3.000 kr. og ár 5: 7.000 kr. Hver er endurgreiðslutími verkefnisins?',
  ['4,14 ár', '5,0 ár', '3,27 ár', '4,0 ár', '4,5 ár'],
  calc([['Uppsafnað eftir ár 4', '3.000 + 10.000 + 3.000 + 3.000', '19.000'], ['Vantar', '1.000 af 7.000 á ári 5', '0,14 ár'], ['Endurgreiðslutími', '4 + 1/7', '4,14 ár']]) + 'Endurgreiðslutími notar ónúvirt flæði.');

old('L20', 29, 'F9', 2, `Fjármálastjóri velur á milli tveggja fjárfestingarkosta með NPV-aðferðinni. Fjármagnskostnaður fyrirtækisins er 9% og áhætta verkefnanna sú sama og fyrirtækisins.${tbl(['Ár', 'Verkefni A', 'Verkefni B'], [['0', '−10.000', '−16.000'], ['1', '4.000', '8.000'], ['2', '4.000', '4.000'], ['3', '4.000', '8.000']])}Hvort verkefnið ætti hann að velja?`,
  ['Verkefni B', 'Verkefni A', 'Ekki hægt að segja til um', 'Þau eru jafngóð'],
  calc([['NPV<sub>A</sub>', '−10.000 + 4.000 · 2,5313', '125'], ['NPV<sub>B</sub>', '−16.000 + 8.000/1,09 + 4.000/1,09² + 8.000/1,09³', '884']]) + 'Veljið hæsta NPV.');

old('L20', 30, 'F9', 2, 'Fyrirtæki íhugar þrjú verkefni með sömu áhættu og fyrirtækið. Verkefni A hefur 8,5% IRR og verður fjármagnað með skuldum á 4,5% vöxtum. Verkefni B hefur 12% IRR og verður fjármagnað með eigin fé á 14% kröfu. Verkefni C hefur 10% IRR og verður fjármagnað með eigin fé á 14% kröfu. Veginn fjármagnskostnaður fyrirtækisins er 9,5%. Hvaða verkefni á að samþykkja?',
  ['Verkefni B og C', 'Verkefni A, B og C', 'Verkefni B', 'Verkefni C', 'Verkefni A', 'Verkefni A og B'],
  'Verkefni með sömu áhættu og fyrirtækið eru metin á móti WACC (9,5%), ekki á móti þeirri fjármögnun sem verður fyrir valinu. B (12%) og C (10%) eru yfir 9,5%; A (8,5%) er undir.' +
  traps(['Að bera A saman við 4,5% skuldirnar og B og C við 14% kröfuna gefur „aðeins A“. Fjármögnunarleiðin breytir ekki áhættu verkefnisins.']));

old('L20', 31, 'F10', 1, 'Á hverju ætti vægi skulda og eigin fjár í WACC að byggja?',
  ['Markaðsvirði eigin fjár og markaðsvirði vaxtaberandi skulda', 'Meðalhlutfalli skulda og eigin fjár hjá samanburðarfyrirtækjum', 'Bókfærðu virði eigin fjár og skulda', 'Hlutfalli eigin fjár og skulda á móti markaðsvirði hlutafjár', 'Langtímaskuldum og útgefnu hlutafé'],
  'WACC notar markaðsvirðishlutföll, því krafa fjárfesta miðast við það sem þeir greiða í dag, ekki bókfært virði.');

old('L20', 32, 'F6', 2, 'Fjárfestir kaupir 6 mánaða sölurétt (e. put option) á hlutabréf í Símanum með samningsgengi 8,0 kr. á hlut. Samningurinn kostar 0,8 kr. á hlut og veitir rétt til að selja 10.000.000 hluti á lokadegi. Á lokadegi er gengi Símans 6,7 kr. Hver er hagnaður eða tap fjárfestisins ef hann nýtir söluréttinn?',
  ['5.000.000 kr.', '0 kr.', '−13.000.000 kr.', '−21.000.000 kr.', '13.000.000 kr.'],
  calc([['Virði sölurétts', 'max(K − S, 0)', '8,0 − 6,7', '1,3 kr. á hlut'], ['Hagnaður', '(1,3 − 0,8) · 10.000.000', '5.000.000 kr.']]) +
  traps(['<b>13.000.000</b> gleymir kostnaðinum við samninginn.']) + '<p class="hint">Á prófinu 2020 stóð „rétt á að kaupa“; söluréttur veitir rétt til að selja.</p>');

old('L20', 33, 'F6', 1, 'Hvað af eftirfarandi er forsenda þess að markaður teljist góður markaður (e. good market)?',
  ['Allir valmöguleikar réttir', 'Seljanleiki (magn og dýpt)', 'Lítill kostnaður', 'Fljót og einföld framkvæmd viðskipta', 'Einföld og sanngjörn skilyrði fyrir skráningu á markað'],
  'Góður markaður: seljanleiki og dýpt, hröð framkvæmd, sanngjörn skráningarskilyrði og lítill kostnaður (fyrirlestur 12, glæra 23).');

old('L20', 34, 'F5', 2, 'Fjárfestir kaupir hlutabréf í Icelandair á genginu 1,4 kr. á hlut. 18 mánuðum síðar selur hann bréfin á genginu 2,3 kr. á hlut. Hver er ávöxtunin á ársgrundvelli?',
  ['39,2%', '64,3%', '22,4%', '110,6%', '42,6%'],
  calc([['Heildarávöxtun', '2,3 / 1,4 − 1', '64,3%'], ['Á ári', '1,643<sup>1/1,5</sup> − 1', '39,2%']]) + traps(['<b>64,3%</b> er ávöxtun alls tímabilsins, ekki á ári.']));

old('L20', 35, 'F7', 2, 'Fjárfestir skoðar hlutabréf í bandarísku orkufyrirtæki. Beta fyrirtækisins er 0,55, vænt ávöxtun hlutabréfamarkaðarins 8,5% og áhættulausir vextir 2,5%. Hver er vænt ávöxtun bréfanna samkvæmt CAPM?',
  ['5,80%', '3,30%', '8,50%', '7,18%', '7,90%'],
  calc([['E(R)', '2,5 + 0,55 · (8,5 − 2,5)', '5,80%']]) + traps(['<b>7,18%</b> notar 8,5% sem áhættuálag (2,5 + 0,55 · 8,5).']));

old('L20', 36, 'F3', 2, 'Hvað gefur brattari, upphallandi vaxtaferill (e. steepening yield curve) til kynna?',
  ['Væntingar um batnandi efnahagshorfur', 'Væntingar um lægri verðbólgu', 'Væntingar um lægri vexti', 'Enginn valmöguleiki réttur', 'Væntingar um versnandi efnahagshorfur'],
  'Brattari ferill: markaðurinn væntir hærri skammtímavaxta, sem fylgja vexti og verðbólgu í uppsveiflu. Niðurhallandi ferill er oft fyrirboði samdráttar.');

old('L20', 37, 'F10', 1, 'Úr hvaða þáttum samanstendur fjármagnsskipan (e. capital structure) fyrirtækja?',
  ['Langtímaskuldum og eigin fé', 'Veltufjármunum, fastafjármunum, skammtímaskuldum og langtímaskuldum', 'Veltufjármunum og fastafjármunum', 'Langtímaskuldum, fastafjármunum og eigin fé', 'Hlutafé, viðskiptaskuldum og fastafjármunum'],
  'Fjármagnsskipan er hvernig langtímafjármögnunin skiptist á milli skulda og eigin fjár. Eignir (veltu- og fastafjármunir) eru hinum megin á efnahagsreikningnum.');

old('L20', 38, 'F10', 2, 'Reiknaðu veginn fjármagnskostnað Símans eftir skatt (WACC). Markaðsvirði skulda er 55% og markaðsvirði eigin fjár 45%. Ávöxtunarkrafa eigin fjár er 10,5%, ávöxtunarkrafa skulda 3,2% og tekjuskattur 22%.',
  ['6,10%', '6,49%', '6,90%', '6,50%', '6,85%'],
  calc([['WACC', '0,55 · 3,2 · (1 − 0,22) + 0,45 · 10,5', '1,37 + 4,73', '6,10%']]) + traps(['<b>6,49%</b> gleymir skattaskildinum á skuldunum.']));

old('L20', 39, 'F2', 1, 'Hvað af eftirfarandi telst <b>ekki</b> hlutverk Seðlabanka Íslands?',
  ['Að leggja fram fjármálastefnu ríkisins', 'Að varðveita gjaldeyrisforðann', 'Að gefa út peningaseðla og mynt', 'Að stuðla að stöðugu verðlagi', 'Að vera lánveitandi til þrautavara'],
  'Fjármálastefnan (ríkisfjármálin) er á hendi ríkisstjórnar og Alþingis. Seðlabankinn sér um peningastefnu, verðstöðugleika, gjaldeyrisforða, útgáfu seðla og myntar og er lánveitandi til þrautavara.');

old('L20', 40, 'F4', 2, 'Jón og Gunna leggja 7.000.000 kr. inn á sparnaðarreikning með 2,5% samfelldum vöxtum (e. continuous compounding). Hve mikið eiga þau á reikningnum eftir 5 ár?',
  ['7.932.039 kr.', '7.875.000 kr.', '7.698.714 kr.', '7.779.532 kr.', '7.919.857 kr.'],
  calc([['FV', '7.000.000 · e<sup>0,025·5</sup>', '7.000.000 · 1,13315', '7.932.039 kr.']]) +
  traps(['<b>7.919.857</b> notar ósamfellda árlega vexti (1,025<sup>5</sup>).', '<b>7.875.000</b> notar flata vexti (1 + 0,025 · 5).']));

const Q41 = `Ávöxtun hlutabréfa ABC og XYZ:${tbl(['Ár', 'ABC', 'XYZ'], [['2014', '−5%', '7%'], ['2015', '8%', '12%'], ['2016', '19%', '18%'], ['2017', '−9%', '−15%'], ['2018', '3%', '5%']])}`;
old('L20', '41a', 'F7', 2, `${Q41}Hver er meðalávöxtun ABC og XYZ?`,
  ['3,2% og 5,4%', '8,0% og 8,70%', '5,2% og 7,5%', '3,5% og 9,7%', '7,5% og 12,5%'],
  calc([['R̄<sub>ABC</sub>', '(−5 + 8 + 19 − 9 + 3) / 5', '3,2%'], ['R̄<sub>XYZ</sub>', '(7 + 12 + 18 − 15 + 5) / 5', '5,4%']]));
old('L20', '41b', 'F7', 2, `${Q41}Hvert er staðalfrávik ávöxtunar ABC?`,
  ['11,05%', '9,89%', '12,14%', '10,41%', '9,27%'],
  calc([['Σ(R − R̄)²', '8,2² + 4,8² + 15,8² + 12,2² + 0,2²', '488,8'], ['s', '√(488,8 / (5 − 1))', '11,05%']]) + traps(['<b>9,89%</b> deilir með T = 5 í stað T − 1 = 4.']));
old('L20', '41c', 'F7', 3, `${Q41}Á hvaða bili eru 95% líkur á að ávöxtun XYZ lendi, ef staðalfrávikið er 12,46% og ávöxtunin fylgir normaldreifingu?`,
  ['Frá −19,52% til 30,32%', 'Frá −7,06% til 17,86%', 'Frá −4,84% til 27,64%', 'Frá −17,89% til 29,87%', 'Frá −31,99% til 42,79%'],
  calc([['Bil', 'R̄ ± 2σ', '5,4 ± 2 · 12,46', '−19,52% til 30,32%']]) + '<p>Prófið notar þumalregluna ±2 staðalfrávik ≈ 95%. Með 1,96 fæst −19,02% til 29,82%, sem er ekki valkostur.</p>' + traps(['<b>−7,06% til 17,86%</b> er ±1σ (um 68%).']));

old('L20', 42, 'F7', 2, 'Í hvaða tilviki gæti fjárfestir náð áhættuleiðréttri umframávöxtun ef hálfsterka útgáfa kenningarinnar um skilvirka markaði gildir?',
  ['Með því að fjárfesta út frá innherjaupplýsingum sem eru ekki orðnar opinberar', 'Með því að greina fjárhagsgögn og uppgjör fyrirtækis og fjárfesta í samræmi við niðurstöðurnar', 'Með því að fjárfesta í vísitölusjóði með lágar þóknanir', 'Með því að greina verðgögn og skoða stefnu markaðarins'],
  'Hálfsterk: allar <b>opinberar</b> upplýsingar eru þegar í verðinu, svo hvorki grunngreining (uppgjör) né tæknigreining (verðgögn) skilar umframávöxtun. Aðeins upplýsingar sem eru ekki opinberar geta það.');

old('L20', 43, 'F5', 1, 'Lánshæfismat á skuldabréfi er leið fyrir fjárfesta til að meta hvað?',
  ['Gjaldþrotaáhættu (e. credit risk) bréfsins', 'Hvort skuldabréfið sé góð fjárfesting', 'Lánshæfismat á útgefanda skuldabréfsins', 'Gæði fyrirtækisins sem gefur út bréfið'],
  'Lánshæfiseinkunn mælir líkurnar á að útgefandi standi ekki í skilum. BBB−/Baa3 og hærra er fjárfestingarflokkur, lægra eru ruslbréf; lægri einkunn → hærra gjaldþrotaálag.');

// =====================================================================================================
// Miðannarpróf 6. okt. 2026 (30 krossar á 110 mín.)
// =====================================================================================================

old('M26', 1, 'F3', 2, 'Verðbólga síðustu 12 mánaða er 8,0%. Vara kostaði 10.000 kr. fyrir ári og hefur síðan hækkað um 2,5% að raunvirði. Hvað kostar hún í dag?',
  ['11.070 kr.', '10.250 kr.', '10.930 kr.', '11.180 kr.'],
  calc([['Verð í dag', '10.000 · 1,08 · 1,025', '11.070 kr.']]) + 'Raunhækkun kemur ofan á verðbólguna (Fisher margfaldar, leggur ekki saman).' + traps(['<b>10.250</b> gleymir verðbólgunni.']));
old('M26', 2, 'F5', 1, 'Ávöxtunarkrafa skuldabréfs er:',
  ['Vextirnir sem gera núvirt greiðsluflæði bréfsins jafnt verði þess', 'Nafnvextirnir sem tilgreindir eru á bréfinu við útgáfu', 'Sú sama og verðbólga á hverjum tíma', 'Föst stærð sem breytist aldrei yfir líftíma bréfsins'],
  'Ávöxtunarkrafan (YTM) er innri ávöxtun bréfsins á markaðsverði. Nafnvextir eru fastir; krafan breytist með markaðnum.');
old('M26', 3, 'F5', 1, 'Af hverju er núllvaxtabréf (e. zero-coupon bond) sagt algjörlega laust við endurfjárfestingaráhættu, ólíkt vaxtaberandi skuldabréfi með sama gjalddaga?',
  ['Því enga vaxtagreiðslu þarf að endurfjárfesta á leiðinni', 'Því núllvaxtabréf hafa alltaf ríkisábyrgð', 'Því núllvaxtabréf hafa enga vaxtanæmni', 'Því ávöxtunarkrafa núllvaxtabréfa breytist aldrei eftir kaup'],
  'Endurfjárfestingaráhætta: vaxtagreiðslur þarf að endurfjárfesta á óþekktum vöxtum. Núllvaxtabréf greiðir ekkert fyrr en á gjalddaga. Það hefur hins vegar <b>mesta</b> vaxtanæmni allra bréfa með sama líftíma.');
old('M26', 4, 'F4', 2, 'Fjárfesting kostar 2.500.000 kr. í dag og greiðir 1.000.000 kr. í lok hvers árs næstu 3 árin. Hver er árleg ávöxtunarkrafa (innri ávöxtun) fjárfestingarinnar?',
  ['9,70%', '8,00%', '10,50%', '9,00%'],
  calc([['2.500.000', '1.000.000 · [1 − (1 + r)<sup>−3</sup>] / r'], ['r = 9,70%', '1.000.000 · 2,5000', '2.500.000 ✓']]) + 'Á prófi er fljótlegast að prófa valkostina: setja hvern inn í núvirðisstuðulinn og sjá hver gefur 2,5.');
old('M26', 5, 'F3', 2, 'Á skuldabréfamarkaði eru í boði: verðtryggt ríkisskuldabréf til 10 ára með ávöxtunarkröfuna 3,00%, óverðtryggt ríkisskuldabréf til 7 ára með 7,00% og óverðtryggt ríkisskuldabréf til 11 ára með 8,00%. Hverjar eru verðbólguvæntingar markaðarins til næstu 10 ára?',
  ['4,75%', '4,25%', '5,00%', '4,50%'],
  calc([['Óverðtryggt 10 ára (brúað)', '7,00 + (10 − 7)/(11 − 7) · (8,00 − 7,00)', '7,75%'], ['π<sup>e</sup><sub>10 ár</sub>', '7,75 − 3,00', '4,75%']]) +
  'Ekkert óverðtryggt 10 ára bréf er til, svo krafan er brúuð línulega milli 7 og 11 ára. Síðan einfaldur frádráttur (sérvenja námskeiðsins um RIKB og RIKS).');
old('M26', 6, 'F5', 3, `Skuldabréf greiðir 3% vexti árlega til lokadags. Reiknaðu hreint verð (e. clean price) bréfsins miðað við 5,0% ávöxtunarkröfu. Hreint verð = óhreint verð − áfallnir vextir.${tbl(['Tími til greiðslu (ár)', 'Vextir', 'Höfuðstóll', 'Greiðsluflæði'], [['0,4', '3', '', '3'], ['1,4', '3', '', '3'], ['2,4', '3', '', '3'], ['3,4', '3', '100', '103']])}`,
  ['93,87', '94,47', '95,67', '91,11'],
  calc([['Óhreint verð', '3/1,05<sup>0,4</sup> + 3/1,05<sup>1,4</sup> + 3/1,05<sup>2,4</sup> + 103/1,05<sup>3,4</sup>', '95,67'], ['Áfallnir vextir', '3 · (1 − 0,4)', '1,80'], ['Hreint verð', '95,67 − 1,80', '93,87']]) +
  traps(['<b>95,67</b> er óhreina verðið.', 'Áfallnir vextir eru fyrir þann hluta tímabilsins sem er <b>liðinn</b> (0,6 ár), ekki þann sem er eftir.']));
old('M26', 7, 'F3', 2, 'Ávöxtunarkrafa 1 árs ríkisbréfs er 4,0% en 2 ára ríkisbréfs 5,0%. Hverjir eru innbyggðir 1 árs framvirkir vextir frá ári 1 til árs 2?',
  ['6,01%', '5,50%', '6,50%', '4,50%'],
  calc([['f<sub>1,2</sub>', '1,05² / 1,04 − 1', '6,01%']]) + 'Væntingakenningin: að binda í 2 ár á 5% á að gefa það sama og 1 ár á 4% og síðan 1 ár á framvirku vöxtunum.');
old('M26', 8, 'F4', 1, 'Lánveitandi auglýsir „aðeins 1% vexti á mánuði“ á neysluláni. Margir túlka þetta sem 12% ársvexti. Hverjir eru raunverulegir virkir ársvextir (EAR)?',
  ['12,68%', '13,00%', '11,50%', '12,00%'],
  calc([['EAR', '1,01<sup>12</sup> − 1', '12,68%']]) + traps(['<b>12,00%</b> er APR, ekki EAR.']));
old('M26', 9, 'F3', 2, 'Notaðu r = RR + IP + DRP + MRP. Ávöxtunarkrafan á 30 ára ríkisskuldabréfi er 4,5% og á 10 ára ríkisskuldabréfi 3,0%. MRP er 0,1% fyrir 10 ára bréfið og 0,5% fyrir 30 ára bréfið. Verðbólguvæntingar (IP) til 10 ára eru 2,5%. a) Hver er vænt raunávöxtun (RR) 10 ára bréfsins? b) Ef RR er sú sama fyrir bæði bréfin, hvert er verðbólguálagið á 30 ára bréfið?',
  ['0,4% og 3,6%', '−0,4% og 3,6%', '0,6% og 3,2%', '0,6% og 3,4%'],
  calc([['RR', '3,0 − 2,5 − 0,1', '0,4%'], ['IP<sub>30</sub>', '4,5 − 0,4 − 0,5', '3,6%']]) + 'Ríkisbréf: DRP = 0.');
old('M26', 10, 'F4', 1, 'Tveir fjárfestar fá sama greiðsluflæði (10 árlegar greiðslur af 1.000.000 kr.), en fjárfestir A notar 5% ávöxtunarkröfu og B 9%. Hvor reiknar hærra núvirði?',
  ['Fjárfestir A', 'Fjárfestir B', 'Þeir fá sama svar', 'Ekki eru nægar upplýsingar gefnar'],
  'Lægri krafa = minni afvöxtun = hærra núvirði.');
old('M26', 11, 'F5', 3, 'Fyrirtæki er nýbúið að greiða 1.500.000.000 kr. í arð. Gert er ráð fyrir að arður hækki um 5% á ári næstu 5 árin en haldist eftir það <b>óbreyttur</b> til eilífðar. Ávöxtunarkrafan er 15%. Hvert er innra virði fyrirtækisins?',
  ['12.101.409.372 kr.', '12.000.000.000 kr.', '12.105.550.000 kr.', '12.220.259.245 kr.'],
  calc([['NV arðs ár 1–5', 'Σ 1,5 · 1,05<sup>t</sup> / 1,15<sup>t</sup>', '5,756 ma.kr.'], ['P<sub>5</sub>', 'D<sub>5</sub> / r', '1,9144 / 0,15', '12,763 ma.kr.'], ['NV P<sub>5</sub>', '12,763 / 1,15<sup>5</sup>', '6,345 ma.kr.'], ['Innra virði', '5,756 + 6,345', '12,101 ma.kr.']]) +
  'Óbreyttur arður eftir ár 5: g = 0, svo P<sub>5</sub> = D<sub>6</sub>/r með D<sub>6</sub> = D<sub>5</sub>.');
old('M26', 12, 'F4', 1, 'Fjórir bankar bjóða allir 8,0% vexti (APR) en með mismunandi vaxtatímabilum: A (árlega), B (hálfsárslega), C (ársfjórðungslega) og D (mánaðarlega). Hver gefur hæstu virku ársvextina (EAR)?',
  ['Banki D', 'Banki A', 'Banki B', 'Banki C', 'Ekki eru nægar upplýsingar gefnar'],
  'Sama APR: því oftar sem vextir reiknast, því hærri EAR. D: 1,00667<sup>12</sup> − 1 = 8,30%.');
old('M26', 13, 'F5', 1, 'Hvað af eftirtöldu leiðir til hærra verðs skuldabréfs, að öðru óbreyttu?',
  ['Hærri nafnvextir', 'Minni seljanleiki bréfanna', 'Hærri ávöxtunarkrafa', 'Uppgreiðsluheimild útgefanda'],
  'Hærri nafnvextir hækka greiðslurnar. Minni seljanleiki og uppgreiðsluheimild hækka kröfuna og lækka verðið.');
old('M26', 14, 'F5', 2, 'Hlutabréf er metið á 40 kr. í dag. Væntur arður næsta árs (D<sub>1</sub>) er 2 kr. og ávöxtunarkrafa fjárfesta 10%. Hver er vöxtur arðs til framtíðar samkvæmt Gordon-líkaninu?',
  ['5,0%', '3,0%', '6,5%', 'Ekki eru gefnar nægar upplýsingar'],
  calc([['P<sub>0</sub>', 'D<sub>1</sub> / (r − g)'], ['g', 'r − D<sub>1</sub>/P<sub>0</sub>', '10% − 2/40', '5,0%']]));
old('M26', 15, 'F4', 2, 'Í dag er fjárfest fyrir 100.000 kr. Fyrstu 5 árin eru vextir 5,5% árlegir vaxtavextir. Næstu 5 ár þar á eftir eru vextir 6,5% árlegir flatir vextir. Hvert er framtíðarvirðið eftir 10 ár?',
  ['173.172 kr.', '174.186 kr.', '170.814 kr.', '171.129 kr.'],
  calc([['Eftir 5 ár', '100.000 · 1,055<sup>5</sup>', '130.696 kr.'], ['Eftir 10 ár', '130.696 · (1 + 0,065 · 5)', '173.172 kr.']]) + 'Flatir vextir reiknast aðeins af upphæðinni í upphafi tímabilsins: 1 + r · t.');
old('M26', 16, 'F4', 1, 'Núvirði (e. present value) fjárfestingar lýsir:',
  ['Virði fjárfestingarinnar í dag', 'Heildarupphæð allra greiðslna án tillits til vaxta', 'Ávöxtunarkröfu fjárfestingarinnar', 'Virði fjárfestingarinnar á ákveðnum tímapunkti í framtíðinni'],
  'Núvirði = framtíðargreiðslur afvaxtaðar til dagsins í dag. Virði í framtíðinni er framtíðarvirði.');
old('M26', 17, 'F5', 1, 'Skuldabréf selst nákvæmlega á nafnverði (100 kr.) og ávöxtunarkrafan er 6,5%. Hverjir eru nafnvextirnir?',
  ['Nákvæmlega 6,5%', 'Lægri en 6,5%', 'Hærri en 6,5%', 'Ekki eru gefnar nægar upplýsingar'],
  'Á pari eru nafnvextir = krafa. Yfir pari: nafnvextir > krafa. Undir pari: nafnvextir < krafa.');
old('M26', 18, 'F4', 3, 'Árleg leiga á búnaði er 900.000 kr. og greidd í upphafi hvers árs. Núvirði leigusamningsins er metið 3.199.857 kr. og ávöxtunarkrafan er 8,47%. Hve langur er leigusamningurinn?',
  ['4,00 ár', '5,00 ár', '4,41 ár', '3,56 ár'],
  calc([['PVAD', '900.000 · [1 − 1,0847<sup>−n</sup>] / 0,0847 · 1,0847'], ['n = 4', '900.000 · 3,2776 · 1,0847', '3.199.857 kr. ✓']]) + 'Greitt í upphafi tímabils: PVAD = PVA · (1 + r). Fljótlegast er að prófa heilu árin.');
old('M26', 19, 'F5', 3, 'Fyrirtæki í fjárhagslegri endurskipulagningu greiddi síðast 2,00 kr. í arð á hlut. Vænt er að arður lækki um 5% á ári næstu 3 árin en vaxi svo um 4% á ári til frambúðar. Ávöxtunarkrafan er 11%. Hvert er innra virði hlutarins?',
  ['23,06 kr.', '20,15 kr.', '25,40 kr.', '18,20 kr.'],
  calc([['D<sub>1</sub>, D<sub>2</sub>, D<sub>3</sub>', '1,900; 1,805; 1,715'], ['D<sub>4</sub>', '1,715 · 1,04', '1,783'], ['P<sub>3</sub>', '1,783 / (0,11 − 0,04)', '25,48'],
    ['P<sub>0</sub>', '1,900/1,11 + 1,805/1,11² + (1,715 + 25,48)/1,11³', '23,06 kr.']]) + 'Neikvæður vöxtur fyrst: sama tveggja þrepa aðferð, g<sub>1</sub> = −5%.');
old('M26', 20, 'F4', 2, 'Reiknaðu framtíðarvirði 100.000 kr. greiðslu í dag eftir 5 ár miðað við 8% samfellda ársvexti (e. continuously compounded).',
  ['149.182 kr.', '149.188 kr.', '146.182 kr.', '140.000 kr.'],
  calc([['FV', '100.000 · e<sup>0,08·5</sup>', '100.000 · 1,49182', '149.182 kr.']]) + traps(['<b>140.000</b> notar flata vexti. 149.188 er rúnunarvilla í e<sup>0,4</sup>.']));
old('M26', 21, 'F5', 2, 'Skuldabréf X er til þriggja ára með 2% árlega vexti og nafnverð 100 kr. Skuldabréf Y er til þriggja ára með 8% árlega vexti og nafnverð 100 kr. Bæði seljast á 5% ávöxtunarkröfu. Krafan hækkar svo í 6% á báðum. Hvort bréfið lækkar hlutfallslega meira og hvers vegna?',
  ['Skuldabréf X, því lægri vaxtagreiðslur þýða að meira af virði bréfsins er bundið í fjarlægu höfuðstólsgreiðslunni', 'Skuldabréf Y, því hærri vextir þýða hærra verð sem hefur meira að tapa', 'Skuldabréf Y, því hærri vextir þýða meiri endurfjárfestingaráhættu', 'Þau lækka jafnmikið, því bæði eru til þriggja ára'],
  calc([['X', '91,83 → 89,31', '−2,75%'], ['Y', '108,17 → 105,35', '−2,61%']]) + 'Lægri nafnvextir og lengri líftími auka vaxtanæmni.');
old('M26', 22, 'F3', 2, 'Seðlabankinn tilkynnir að hann muni hækka stýrivexti verulega næstu 2 árin til að kveða niður verðbólgu, en markaðurinn væntir þess að vextir verði lækkaðir hratt árin þar á eftir. Hvernig lítur vaxtarófið út samkvæmt væntingakenningunni?',
  ['Kúpt: markaðurinn verðleggur hækkandi skammtímavexti fyrstu 2 árin og lækkandi vexti eftir það', 'Fullkomlega flatt, því markaðurinn verðleggur nú þegar allar væntar breytingar', 'Upphallandi, því fjárfestar krefjast meiri áhættuþóknunar eftir því sem líftími lengist', 'Ekki hægt að spá fyrir um lögunina, því aðskildir fjárfestahópar ráða hverjum líftíma'],
  'Væntingakenningin: langtímavextir eru meðaltal væntra skammtímavaxta. Hækkun fyrst og lækkun síðan gefur róf sem rís og fellur. Hinir valkostirnir lýsa seljanleikakenningunni og kenningunni um aðskilda markaði.');
old('M26', 23, 'F3', 2, 'Íslenskir lífeyrissjóðir selja mikið magn hlutabréfa og kaupa í staðinn íslensk ríkisskuldabréf. Hver verða áhrifin á ávöxtunarkröfu ríkisskuldabréfanna, að öðru óbreyttu?',
  ['Krafan lækkar því verð bréfanna hækkar', 'Krafan breytist ekki því verð bréfanna breytist ekki', 'Krafan lækkar en verð bréfanna hvorki hækkar né lækkar', 'Krafan hækkar því verð bréfanna hækkar'],
  'Meiri eftirspurn hækkar verðið; verð og krafa hreyfast alltaf í öfuga átt.');
old('M26', 24, 'F3', 2, 'Á sama tíma og vaxtaróf ríkisskuldabréfa verður flatara breikkar vaxtaálag (e. credit spread) fyrirtækjabréfa með lakari lánshæfiseinkunn verulega. Hvað bendir þessi samsetning líklegast til um væntingar markaðarins?',
  ['Minnkandi hagvaxtar og aukins greiðslufalls', 'Aukins hagvaxtar og lægri verðbólgu samtímis', 'Hærri stýrivaxta til lengri tíma', 'Þetta er tilviljanakennd samsetning sem gefur enga vísbendingu'],
  'Flatara (eða niðurhallandi) róf: væntingar um lægri vexti, oft fyrirboði samdráttar. Breiðara álag á lakari bréf: meiri líkur á greiðslufalli. Saman: samdráttur.');
old('M26', 25, 'F3', 2, 'Vara kostaði 80.000 kr. fyrir hálfu ári. Síðan hefur vísitala neysluverðs hækkað um 5,0%. Í dag kostar varan 81.000 kr. Hver er verðhækkun vörunnar í prósentum a) að nafnvirði og b) að raunvirði?',
  ['a) 1,25% og b) −3,57%', 'a) 1,25% og b) −3,75%', 'a) 2,52% og b) −7,02%', 'a) 3,57% og b) 1,25%'],
  calc([['Nafnvirði', '81.000 / 80.000 − 1', '1,25%'], ['Raunvirði', '1,0125 / 1,05 − 1', '−3,57%']]) + traps(['<b>−3,75%</b> er nálgunin 1,25 − 5,0. Nákvæm Fisher er sérvenja námskeiðsins.']));
old('M26', 27, 'F5', 1, 'Skuldabréf selst á yfirverði (e. premium). Hvað segir það um samband nafnvaxta og ávöxtunarkröfu?',
  ['Nafnvextir eru hærri en ávöxtunarkrafan', 'Nafnvextir eru jafnháir ávöxtunarkröfunni', 'Nafnvextir eru lægri en ávöxtunarkrafan', 'Ekki eru gefnar nægar upplýsingar'],
  'Yfir pari: bréfið greiðir meira en markaðurinn krefst, svo fjárfestar greiða meira en 100 fyrir það.');
old('M26', 28, 'F4', 2, '1.000.000 kr. innstæða ávaxtast með 5,0% árlegum vaxtavöxtum og er 1.102.500 kr. eftir 2 ár. Hvaða samfelldu ársvextir jafngilda þessum vöxtum?',
  ['4,879%', '5,017%', '4,909%', '4,891%'],
  calc([['r<sub>s</sub>', 'ln(1 + r)', 'ln(1,05)', '4,879%']]) + 'Samfelldir vextir eru alltaf aðeins lægri en ósamfelldir sem gefa sömu lokastöðu.');
old('M26', 29, 'F4', 2, 'Ef 500.000 kr. eru lagðar inn á reikning með 7% ársvöxtum, eftir hve mörg ár verður upphæðin orðin 1.200.000 kr.?',
  ['12,9 ár', '11,5 ár', '14,0 ár', '20,0 ár'],
  calc([['1,07<sup>t</sup>', '1.200.000 / 500.000', '2,4'], ['t', 'ln 2,4 / ln 1,07', '12,9 ár']]) + traps(['<b>20,0 ár</b> notar flata vexti (1,4 / 0,07).']));
old('M26', 30, 'F4', 1, 'Virkir ársvextir (EAR) eru hærri en nafnvextir (APR) þegar:',
  ['Vextir eru reiknaðir oftar en einu sinni á ári', 'Verðbólga er neikvæð', 'Vextir eru reiknaðir sjaldnar en einu sinni á ári', 'EAR og nafnvextir eru alltaf jafnháir'],
  'EAR = (1 + APR/m)<sup>m</sup> − 1 > APR þegar m > 1.');

// =====================================================================================================
// Hlutar á sniði lokaprófsins: upplýsingar og síðan 12–13 spurningar sem byggja á þeim
// =====================================================================================================

const CASES = {};
/** Spurning í hluta. Fyrsti valkosturinn er réttur; tvíteknir valkostir eru ekki leyfðir (schema prófar það). */
function part(k, n, topic, level, q, o, e) {
  ITEMS.push({ id: `${k}-${n}`, topic, level, source: 'new', src: `${CASES[k].title}, spurning ${n}`, q, type: 'mc', o, a: 0, e, case: k });
}

// ---------- K1: fjárfestingarverkefni, WACC og beta ----------
CASES.K1 = {
  title: 'Fjörður hf.',
  html: `<p>Fjörður hf. íhugar nýja framleiðslulínu. Hún kostar 50 m.kr. í dag og skilar eftirfarandi sjóðstreymi eftir skatt:</p>
${tbl(['Ár', '0', '1', '2', '3', '4', '5'], [['m.kr.', '−50', '12', '15', '18', '15', '10']])}
<p>Fjármagnsskipan Fjarðar á markaðsvirði er 40% vaxtaberandi skuldir og 60% eigið fé. Ávöxtunarkrafa skulda fyrir skatt er 7,5% og tekjuskattur 20%. Áhættulausir vextir eru 3,5%, áhættuálag markaðarins 6% og beta hlutabréfa Fjarðar (gíruð) 1,25. Verkefnið hefur sömu áhættu og fyrirtækið í heild.</p>`
};
{
  const CF = [-50, 12, 15, 18, 15, 10], T = 0.2, kd = 0.075, rf = 0.035, erp = 0.06, bL = 1.25, wd = 0.4, we = 0.6;
  const kdA = kd * (1 - T), ke = rf + bL * erp, wacc = wd * kdA + we * ke;
  const npv = r => CF.reduce((s, c, t) => s + c / (1 + r) ** t, 0);
  const pvIn = npv(wacc) + 50;
  let lo = 0, hi = 1; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (npv(m) > 0) lo = m; else hi = m; }
  const irr = lo;
  const tv = CF.slice(1).reduce((s, c, i) => s + c * (1 + wacc) ** (4 - i), 0);
  const mirr = (tv / 50) ** (1 / 5) - 1;
  const bU = bL / (1 + (1 - T) * wd / we), bL2 = bU * (1 + (1 - T) * 1.5), ke2 = rf + bL2 * erp;

  part('K1', 1, 'F10', 1, 'Hver er kostnaður skulda Fjarðar eftir skatt?',
    [pct(kdA, 1), pct(kd, 1), pct(kd * T, 1), pct(kd / (1 - T), 1)],
    calc([['k<sub>d</sub> eftir skatt', '7,5% · (1 − 0,20)', pct(kdA, 1)]]) + 'Vaxtagjöld eru frádráttarbær frá skatti: skattaskjöldurinn lækkar kostnaðinn.');
  part('K1', 2, 'F7', 1, 'Hver er ávöxtunarkrafa eigin fjár Fjarðar samkvæmt CAPM?',
    [pct(ke), pct(bL * erp), pct(rf + bL * (erp - rf)), pct(rf + erp)],
    calc([['k<sub>e</sub>', 'RFR + β · ERP', '3,5% + 1,25 · 6%', pct(ke)]]) + traps([`<b>${pct(rf + bL * (erp - rf))}</b> dregur RFR frá áhættuálaginu, en 6% er þegar álagið (ekki markaðsávöxtunin).`]));
  part('K1', 3, 'F10', 2, 'Hver er veginn fjármagnskostnaður Fjarðar (WACC)?',
    [pct(wacc), pct(wd * kd + we * ke), pct(we * kdA + wd * ke), pct((kd + ke) / 2)],
    calc([['WACC', '0,40 · 6,0% + 0,60 · 11,0%', '2,40% + 6,60%', pct(wacc)]]) +
    traps([`<b>${pct(wd * kd + we * ke)}</b> notar kostnað skulda fyrir skatt.`, `<b>${pct(we * kdA + wd * ke)}</b> víxlar vægjunum.`]));
  part('K1', 4, 'F9', 2, 'Hvert er núvirði (NPV) verkefnisins?',
    [`${fmt(npv(wacc))} m.kr.`, `${fmt(npv(ke))} m.kr.`, `${fmt(npv(kdA))} m.kr.`, `${fmt(CF.reduce((a, b) => a + b))} m.kr.`],
    calc([['NPV', '−50 + 12/1,09 + 15/1,09² + 18/1,09³ + 15/1,09⁴ + 10/1,09⁵', `−50 + ${fmt(pvIn)}`, `${fmt(npv(wacc))} m.kr.`]]) +
    'Verkefni með sömu áhættu og fyrirtækið er núvirt með WACC.' + traps([`<b>${fmt(npv(ke))}</b> núvirðir með kröfu eigin fjár (11%).`, `<b>${fmt(CF.reduce((a, b) => a + b))}</b> er ónúvirt summa.`]));
  part('K1', 5, 'F9', 2, 'Hver er arðsemisvísitala (PI) verkefnisins?',
    [fmt(pvIn / 50), fmt(70 / 50), fmt(npv(wacc) / 50), fmt(50 / pvIn)],
    calc([['PI', 'PV innflæðis / upphafsfjárfesting', `${fmt(pvIn)} / 50`, fmt(pvIn / 50)]]) + 'PI > 1 ⇔ NPV > 0.' + traps(['<b>1,40</b> notar ónúvirt innflæði (70 / 50).']));
  part('K1', 6, 'F9', 3, 'Hver er innri ávöxtun (IRR) verkefnisins?',
    [pct(irr, 1), pct(wacc, 1), pct(irr + 0.03, 1), pct(20 / 50 / 5, 1)],
    calc([['0', '−50 + 12/(1 + IRR) + … + 10/(1 + IRR)⁵'], ['IRR', pct(irr, 1)]]) +
    `<p>Á prófi: NPV við 9% er jákvætt (${fmt(npv(wacc))}), svo IRR er yfir 9%. Prófaðu valkostina: NPV við ${pct(irr, 1)} er um 0.</p>` + 'IRR > WACC ⇔ NPV > 0.');
  part('K1', 7, 'F9', 2, 'Hver er endurgreiðslutími verkefnisins?',
    [`${fmt(3 + 5 / 15)} ár`, '4,00 ár', '3,00 ár', `${fmt(50 / 18)} ár`],
    calc([['Uppsafnað eftir ár 3', '12 + 15 + 18', '45 m.kr.'], ['Vantar', '5 af 15 á ári 4', `${fmt(5 / 15)} ár`], ['Endurgreiðslutími', '3 + 5/15', `${fmt(3 + 5 / 15)} ár`]]) + 'Notar ónúvirt flæði og hunsar allt eftir endurgreiðslu.');
  part('K1', 8, 'F9', 3, 'Hver er breytt innri ávöxtun (MIRR) verkefnisins, ef innflæði er endurfjárfest á WACC?',
    [pct(mirr, 1), pct(irr, 1), pct(tv / 50 - 1, 1), pct(wacc, 1)],
    calc([['TV', '12·1,09⁴ + 15·1,09³ + 18·1,09² + 15·1,09 + 10', `${fmt(tv)} m.kr.`], ['MIRR', `(${fmt(tv)} / 50)<sup>1/5</sup> − 1`, pct(mirr, 1)]]) +
    'MIRR liggur alltaf á milli WACC og IRR þegar IRR > WACC, því innflæðið ávaxtast aðeins á WACC.' + traps([`<b>${pct(tv / 50 - 1, 1)}</b> er heildarávöxtun yfir 5 ár, ekki á ári.`]));
  part('K1', 9, 'F10', 2, 'Hver er ógíruð beta Fjarðar?',
    [fmt(bU, 3), fmt(bL / (1 + wd / we), 3), fmt(bL / (1 + (1 - T) * wd), 3), fmt(bL * (1 + (1 - T) * wd / we), 3)],
    calc([['D/E', '40 / 60', '0,667'], ['β<sub>Ó</sub>', 'β<sub>G</sub> / [1 + (1 − T) · D/E]', '1,25 / [1 + 0,8 · 0,667]', fmt(bU, 3)]]) +
    traps([`<b>${fmt(bL / (1 + wd / we), 3)}</b> gleymir skattinum.`, `<b>${fmt(bL / (1 + (1 - T) * wd), 3)}</b> notar D/V = 0,40 í stað D/E.`]));
  part('K1', 10, 'F10', 3, 'Fjörður hækkar skuldahlutfallið í 60% (40% eigið fé) án þess að reksturinn breytist. Hver verður ný ávöxtunarkrafa eigin fjár?',
    [pct(ke2), pct(ke), pct(rf + bU * (1 + 1.5) * erp), pct(rf + bU * erp)],
    calc([['β<sub>Ó</sub>', fmt(bU, 4)], ['Nýtt D/E', '60 / 40', '1,5'], ['β<sub>G</sub>', `${fmt(bU, 4)} · [1 + 0,8 · 1,5]`, fmt(bL2, 3)], ['k<sub>e</sub>', `3,5% + ${fmt(bL2, 3)} · 6%`, pct(ke2)]]) +
    'Tvö skref: afgíra með gamla D/E, gíra aftur með nýja.' + traps([`<b>${pct(rf + bU * erp)}</b> er krafan án skulda (ógíruð).`]));
  part('K1', 11, 'F10', 2, 'Vaxtaberandi skuldir Fjarðar eru 200 m.kr. Hver er árlegur skattaskjöldur vaxtanna?',
    ['3,0 m.kr.', '15,0 m.kr.', '40,0 m.kr.', '12,0 m.kr.'],
    calc([['Vaxtagjöld', '200 · 7,5%', '15,0 m.kr.'], ['Skattaskjöldur', '15,0 · 20%', '3,0 m.kr.']]) + traps(['<b>12,0</b> eru vaxtagjöldin eftir skatt, ekki skjöldurinn.']));
  part('K1', 12, 'F9', 2, `Fjörður getur aðeins ráðist í annað af tveimur verkefnum (ósamrýmanleg). Hitt verkefnið hefur IRR 18% og NPV 3 m.kr. við WACC. Hvort á að velja?`,
    [`Framleiðslulínuna, því NPV hennar (${fmt(npv(wacc))} m.kr.) er hærra`, 'Hitt verkefnið, því IRR þess (18%) er hærri', 'Bæði, því bæði hafa NPV > 0', 'Hvorugt, því IRR framleiðslulínunnar er undir 18%'],
    'Ósamrýmanleg verkefni: veljið hæsta NPV, því það mælir virðisaukningu hluthafa í krónum. IRR segir til um hlutfall, ekki stærð. Óháð verkefni: öll með NPV > 0.');
}

// ---------- K2: vextir, vaxtaróf og skuldabréf ----------
CASES.K2 = {
  title: 'Skuldabréfamarkaðurinn',
  html: `<p>Í dag er ávöxtunarkrafa ríkisbréfa eftirfarandi:</p>
${tbl(['Líftími', 'Óverðtryggt (RIKB)', 'Verðtryggt (RIKS)'], [['1 ár', '7,0%', '–'], ['2 ár', '6,6%', '–'], ['5 ár', '6,2%', '2,4%'], ['10 ár', '6,5%', '2,6%']])}
<p>Hraun hf. hefur gefið út óverðtryggt skuldabréf til 5 ára, nafnverð 100, með 8% árlegum nafnvöxtum (ein greiðsla á ári). Ávöxtunarkrafa markaðarins á bréfið er 7,9%, þar af er seljanleikaálag 0,5%. Seðlabankinn spáir 3,5% verðbólgu næstu 12 mánuði.</p>
<p>Nema annað sé tekið fram gilda sérvenjur námskeiðsins: árlegir vaxtavextir og íslenska leiðin.</p>`
};
{
  const y = 0.079, price = r => 8 * pva(r, 5) + 100 / (1 + r) ** 5;
  let semi = 0; for (let k = 1; k <= 10; k++) semi += 4 / (1 + y) ** (k / 2); semi += 100 / (1 + y) ** 5;
  const us = 4 * pva(y / 2, 10) + 100 / (1 + y / 2) ** 10;
  const p0 = price(y), p1 = price(y + 0.01);

  part('K2', 1, 'F3', 2, 'Hverjar eru verðbólguvæntingar markaðarins til næstu 5 ára?',
    ['3,80%', pct(1.062 / 1.024 - 1), '3,50%', '3,90%'],
    calc([['π<sup>e</sup><sub>5</sub>', 'RIKB 5 ára − RIKS 5 ára', '6,2 − 2,4', '3,80%']]) + 'Sérvenja námskeiðsins: verðbólguvæntingar úr RIKB og RIKS með einföldum frádrætti. Spá Seðlabankans er aðeins til 12 mánaða.');
  part('K2', 2, 'F3', 2, 'Hverjir eru innbyggðir 1 árs framvirkir vextir frá ári 1 til árs 2?',
    [pct(1.066 ** 2 / 1.07 - 1), '6,80%', '6,60%', '7,00%'],
    calc([['f<sub>1,2</sub>', '1,066² / 1,07 − 1', pct(1.066 ** 2 / 1.07 - 1)]]) + traps(['<b>6,80%</b> er einfalt meðaltal 1 og 2 ára vaxta, ekki framvirkir vextir.']));
  part('K2', 3, 'F3', 2, 'Krafan lækkar frá 1 ári (7,0%) til 5 ára (6,2%). Hvað segir væntingakenningin um það?',
    ['Markaðurinn væntir þess að skammtímavextir lækki, t.d. að Seðlabankinn lækki stýrivexti', 'Fjárfestar krefjast lægra álags fyrir löng bréf en stutt', 'Lífeyrissjóðir kaupa aðeins stutt bréf', 'Verðbólga verður hærri eftir 5 ár en næsta árið'],
    'Væntingakenningin: langir vextir endurspegla vænta skammtímavexti. Niðurhallandi stuttur endi = væntingar um lægri vexti, oft fyrirboði hægari hagvaxtar.');
  part('K2', 4, 'F3', 2, 'Hvert er gjaldþrotaálag (DRP) Hraunsbréfsins?',
    ['1,20%', '1,70%', '0,90%', '5,50%'],
    calc([['DRP', 'krafa Hrauns − krafa ríkisbréfs (sami líftími) − LP', '7,9 − 6,2 − 0,5', '1,20%']]) +
    traps(['<b>1,70%</b> gleymir seljanleikaálaginu.', '<b>0,90%</b> notar 10 ára ríkisbréfið.', '<b>5,50%</b> notar verðtryggða bréfið.']));
  part('K2', 5, 'F5', 2, 'Hvert er verð Hraunsbréfsins?',
    [fmt(p0), '100,00', fmt(price(0.062)), fmt(price(0.08 + 0.004))],
    calc([['P', '8 · [1 − 1,079<sup>−5</sup>] / 0,079 + 100 / 1,079<sup>5</sup>', fmt(p0)]]) +
    traps([`<b>${fmt(price(0.062))}</b> núvirðir með kröfu ríkisbréfsins; áhættuálögin eiga heima í kröfunni.`]));
  part('K2', 6, 'F5', 1, 'Selst Hraunsbréfið yfir, á eða undir pari?',
    ['Yfir pari, því nafnvextirnir (8%) eru hærri en krafan (7,9%)', 'Á pari, því bréfið er nýútgefið', 'Undir pari, því bréfið ber gjaldþrotaáhættu', 'Undir pari, því krafan er yfir verðbólgunni'],
    'Nafnvextir > krafa → yfir pari; nafnvextir = krafa → á pari; nafnvextir < krafa → undir pari.');
  part('K2', 7, 'F5', 3, 'Ef Hraun greiddi 4 kr. í vexti á hálfs árs fresti í stað 8 kr. einu sinni á ári (sama krafa, 7,9%), hvert væri verð bréfsins samkvæmt íslensku leiðinni?',
    [fmt(semi), fmt(p0), fmt(us), fmt(semi + 1.5)],
    calc([['P', '4/1,079<sup>0,5</sup> + 4/1,079<sup>1</sup> + … + 104/1,079<sup>5</sup>', fmt(semi)]]) +
    `<p>Íslenska leiðin: hver greiðsla núvirt með árlegu kröfunni í brotnu veldi. Bandaríska leiðin (3,95% á hálfu ári, 10 tímabil) gæfi ${fmt(us)}.</p>` +
    traps([`<b>${fmt(us)}</b> er bandaríska leiðin; hún á aðeins við ef beðið er um hana.`]));
  part('K2', 8, 'F5', 2, 'Á bandarískum markaði er krafa bréfs með greiðslum tvisvar á ári gefin upp sem 7,9% (bond equivalent yield). Hverjir eru samsvarandi virkir ársvextir (EAY)?',
    [pct((1 + y / 2) ** 2 - 1), '7,90%', pct(Math.sqrt(1 + y) * 2 - 2), '15,80%'],
    calc([['EAY', '(1 + 0,079/2)² − 1', pct((1 + y / 2) ** 2 - 1)]]) + 'EAY-brúin tengir bandarísku leiðina við árlega vaxtavexti.');
  part('K2', 9, 'F5', 3, 'Krafan á Hraunsbréfið hækkar úr 7,9% í 8,9%. Hver er hlutfallsleg breyting á verði bréfsins (ein greiðsla á ári)?',
    [pct(p1 / p0 - 1), '−1,00%', pct(-(p1 / p0 - 1)), pct((p1 / p0 - 1) * 2.6)],
    calc([['Verð við 7,9%', fmt(p0)], ['Verð við 8,9%', fmt(p1)], ['Breyting', `${fmt(p1)} / ${fmt(p0)} − 1`, pct(p1 / p0 - 1)]]) +
    'Verð og krafa hreyfast alltaf í öfuga átt; 5 ára bréf lækkar um nær 4% við 1 prósentustigs hækkun.');
  part('K2', 10, 'F3', 2, 'Hverjir eru væntir raunvextir á 1 árs innláni með sömu vöxtum og 1 árs ríkisbréfið, miðað við spá Seðlabankans?',
    [pct(1.07 / 1.035 - 1), '3,50%', pct(1.07 * 1.035 - 1), '7,00%'],
    calc([['r', '1,07 / 1,035 − 1', pct(1.07 / 1.035 - 1)]]) + traps(['<b>3,50%</b> er nálgunin 7,0 − 3,5. Sérvenja námskeiðsins: raunvextir af innláni með nákvæmri Fisher.']));
  part('K2', 11, 'F5', 2, 'Hvert eftirfarandi bréfa ber mesta vaxtaáhættu?',
    ['10 ára núllvaxtabréf', '10 ára RIKB með 6,5% nafnvöxtum', 'Hraunsbréfið (5 ár, 8% nafnvextir)', '1 árs ríkisvíxill'],
    'Vaxtanæmni eykst með lengri líftíma og lægri nafnvöxtum. Núllvaxtabréfið hefur allt sitt virði bundið í einni greiðslu eftir 10 ár.');
  part('K2', 12, 'F3', 1, '10 ára krafan (6,5%) er hærri en 5 ára krafan (6,2%), þótt verðbólguvæntingar til 5 og 10 ára séu nánast þær sömu. Hvaða kenning um vaxtarófið skýrir það best?',
    ['Seljanleikakenningin: fjárfestar krefjast álags fyrir lengri bréf', 'Væntingakenningin: markaðurinn væntir hærri verðbólgu eftir 5 ár', 'Kenningin um aðskilda markaði: bankar kaupa aðeins löng bréf', 'Engin: vaxtaróf á alltaf að vera flatt'],
    'Seljanleikakenningin: lengri bréf bera meiri vaxtaáhættu og minni seljanleika, svo rófið hallar almennt upp. Allar þrjár kenningarnar geta átt við samtímis.');
}

// ---------- K3: hlutabréf, sviðsmyndir og eignasafn ----------
CASES.K3 = {
  title: 'Jökull hf. og eignasafnið',
  html: `<p>Jökull hf. greiddi nýlega 4,00 kr. í arð á hlut. Greiningaraðilar vænta 10% vaxtar arðs næstu tvö árin og 4% árlegs vaxtar eftir það til frambúðar. Beta Jökuls er 1,2, áhættulausir vextir 4% og vænt ávöxtun markaðarins 10%.</p>
<p>Gengi Jökuls í Kauphöllinni er 60 kr. á hlut. Fyrir ári var það 52 kr. og arðurinn (4 kr.) var greiddur á árinu. Hagnaður á hlut síðustu 12 mánuði var 8 kr.</p>
<p>Sviðsmyndir fyrir ávöxtun Jökuls næsta árið:</p>
${tbl(['Sviðsmynd', 'Líkur', 'Ávöxtun'], [['Samdráttur', '0,25', '−12%'], ['Venjulegt árferði', '0,50', '12%'], ['Uppsveifla', '0,25', '30%']])}
<p>Skuldabréfasjóður: vænt ávöxtun 5%, staðalfrávik 4% og beta 0,2. Fylgni milli Jökuls og sjóðsins er 0,2.</p>`
};
{
  const rf = 0.04, rm = 0.10, b = 1.2, r = rf + b * (rm - rf), D0 = 4, g1 = 0.10, g2 = 0.04;
  const D1 = D0 * (1 + g1), D2 = D1 * (1 + g1), D3 = D2 * (1 + g2), P2 = D3 / (r - g2);
  const v = D1 / (1 + r) + (D2 + P2) / (1 + r) ** 2;
  const P2w = D2 / (r - g2), vw = D1 / (1 + r) + (D2 + P2w) / (1 + r) ** 2;
  const gImp = (60 * r - D0) / (60 + D0);
  const S = [[0.25, -12], [0.5, 12], [0.25, 30]];
  const ER = S.reduce((s, [p, x]) => s + p * x, 0), V = S.reduce((s, [p, x]) => s + p * (x - ER) ** 2, 0), sd = Math.sqrt(V);
  const w = 0.6, sB = 4, rho = 0.2;
  const sp = Math.sqrt(w ** 2 * V + (1 - w) ** 2 * sB ** 2 + 2 * w * (1 - w) * rho * sd * sB);
  const sp0 = Math.sqrt(w ** 2 * V + (1 - w) ** 2 * sB ** 2);

  part('K3', 1, 'F7', 1, 'Hver er ávöxtunarkrafa á hlutabréf Jökuls samkvæmt CAPM?',
    [pct(r, 1), pct(rf + b * rm, 1), pct(b * rm, 1), pct(rm, 1)],
    calc([['E(R)', '4% + 1,2 · (10% − 4%)', pct(r, 1)]]) + traps([`<b>${pct(rf + b * rm, 1)}</b> notar markaðsávöxtunina sem áhættuálag; álagið er E(R<sub>m</sub>) − RFR.`]));
  part('K3', 2, 'F5', 3, 'Hvert er innra virði hlutar í Jökli samkvæmt tveggja þrepa arðgreiðslulíkani?',
    [kr(v, 2), kr(P2, 2), kr(D0 * (1 + g2) / (r - g2), 2), kr(vw, 2)],
    calc([['D<sub>1</sub>, D<sub>2</sub>', '4,40; 4,84'], ['D<sub>3</sub>', '4,84 · 1,04', fmt(D3, 4)], ['P<sub>2</sub>', `D<sub>3</sub> / (${fmt(r * 100, 1)}% − 4%)`, fmt(P2)],
      ['P<sub>0</sub>', `4,40/1,112 + (4,84 + ${fmt(P2)})/1,112²`, kr(v, 2)]]) +
    traps([`<b>${kr(P2, 2)}</b> er P<sub>2</sub> ónúvirt.`, `<b>${kr(vw, 2)}</b> byggir P<sub>2</sub> á D<sub>2</sub> í stað D<sub>3</sub>.`, `<b>${kr(D0 * (1 + g2) / (r - g2), 2)}</b> er Gordon með 4% vexti frá byrjun.`]));
  part('K3', 3, 'F5', 2, 'Hvað segir verðmatið um gengi Jökuls í Kauphöllinni (60 kr.)?',
    ['Bréfið er vanmetið: innra virði er hærra en gengið, svo kaupa', 'Bréfið er ofmetið: innra virði er lægra en gengið, svo selja', 'Bréfið er rétt verðlagt', 'Ekki er hægt að bera innra virði saman við gengi'],
    `Innra virði (${kr(v, 2)}) > markaðsverð (60 kr.) → vanmetið. Á skilvirkum markaði myndi gengið hækka þar til munurinn hverfur, nema markaðurinn noti aðrar forsendur.`);
  part('K3', 4, 'F5', 2, 'Hver var ávöxtun hluthafa í Jökli síðasta árið?',
    [pct((60 - 52 + 4) / 52), pct((60 - 52) / 52), pct((60 - 52 + 4) / 60), pct(4 / 52)],
    calc([['R', '(P<sub>1</sub> − P<sub>0</sub> + D) / P<sub>0</sub>', '(60 − 52 + 4) / 52', pct((60 - 52 + 4) / 52)]]) +
    traps([`<b>${pct((60 - 52) / 52)}</b> gleymir arðinum.`, `<b>${pct((60 - 52 + 4) / 60)}</b> deilir með verðinu í lok tímabils.`]));
  part('K3', 5, 'F5', 1, 'Hvert er V/H-hlutfall (P/E) Jökuls?',
    ['7,5', '15,0', '6,5', '0,13'],
    calc([['V/H', 'gengi / hagnaður á hlut', '60 / 8', '7,5']]) + traps(['<b>15,0</b> deilir með arðinum (60 / 4).']));
  part('K3', 6, 'F5', 1, 'Hver er arðgreiðsluávöxtun Jökuls miðað við síðasta arð og núverandi gengi?',
    [pct(4 / 60), pct(4 / 52), '50,00%', pct(D1 / 60)],
    calc([['Arðgreiðsluávöxtun', 'arður / markaðsverð', '4 / 60', pct(4 / 60)]]) + traps(['<b>50,00%</b> er útborgunarhlutfallið (arður / hagnaður = 4 / 8).']));
  part('K3', 7, 'F5', 3, `Hvaða fasta vöxt arðs til eilífðar (Gordon) verðleggur markaðurinn inn, miðað við gengið 60 kr. og ${pct(r, 1)} ávöxtunarkröfu?`,
    [pct(gImp), pct(r - D0 / 60), '4,00%', pct(D0 / 60)],
    calc([['60', `4 · (1 + g) / (${fmt(r, 3)} − g)`], ['g', `(60 · ${fmt(r, 3)} − 4) / (60 + 4)`, pct(gImp)]]) +
    traps([`<b>${pct(r - D0 / 60)}</b> notar D<sub>0</sub> sem D<sub>1</sub>: g = r − D/P á aðeins við þegar arður næsta árs er gefinn.`]));
  part('K3', 8, 'F7', 1, 'Hver er vænt ávöxtun Jökuls samkvæmt sviðsmyndunum?',
    [pct(ER / 100, 1), '10,0%', '12,0%', pct(r, 1)],
    calc([['E(R)', '0,25 · (−12) + 0,50 · 12 + 0,25 · 30', '−3 + 6 + 7,5', pct(ER / 100, 1)]]) + traps(['<b>10,0%</b> er einfalt meðaltal án líkinda.']));
  part('K3', 9, 'F7', 2, 'Hvert er staðalfrávik ávöxtunar Jökuls samkvæmt sviðsmyndunum?',
    [pct(sd / 100), fmt(V), pct(Math.sqrt(S.reduce((s, [, x]) => s + (x - 10) ** 2, 0) / 2) / 100), pct(Math.sqrt(S.reduce((s, [p, x]) => s + p * x * x, 0)) / 100)],
    calc([['σ²', '0,25 · (−22,5)² + 0,50 · 1,5² + 0,25 · 19,5²', fmt(V)], ['σ', `√${fmt(V)}`, pct(sd / 100)]]) + traps([`<b>${fmt(V)}</b> er dreifnin, ekki staðalfrávikið.`]));
  part('K3', 10, 'F7', 2, 'Hver er fráviksstuðull (CV) Jökuls samkvæmt sviðsmyndunum?',
    [fmt(sd / ER), fmt(ER / sd), fmt(V / ER), fmt(sd / (r * 100))],
    calc([['CV', 'σ / E(R)', `${fmt(sd)} / ${fmt(ER, 1)}`, fmt(sd / ER)]]) + 'Áhætta á hverja einingu ávöxtunar: lægra er betra.');
  part('K3', 11, 'F7', 2, 'Fjárfestir setur 60% í Jökul og 40% í skuldabréfasjóðinn. Hver er vænt ávöxtun safnsins (sviðsmyndirnar fyrir Jökul)?',
    [pct((w * ER + (1 - w) * 5) / 100), pct((ER + 5) / 200), pct((w * r * 100 + (1 - w) * 5) / 100), pct(((1 - w) * ER + w * 5) / 100)],
    calc([['E(R<sub>p</sub>)', `0,6 · ${fmt(ER, 1)} + 0,4 · 5`, pct((w * ER + (1 - w) * 5) / 100)]]));
  part('K3', 12, 'F7', 3, 'Hvert er staðalfrávik safnsins (60% Jökull, 40% skuldabréfasjóður)?',
    [pct(sp / 100), pct((w * sd + (1 - w) * sB) / 100), pct(sp0 / 100), pct((w * ER + (1 - w) * 5) / 100)],
    calc([['σ<sub>p</sub>²', `0,6² · ${fmt(V)} + 0,4² · 4² + 2 · 0,6 · 0,4 · 0,2 · ${fmt(sd)} · 4`, fmt(sp ** 2)], ['σ<sub>p</sub>', pct(sp / 100)]]) +
    traps([`<b>${pct((w * sd + (1 - w) * sB) / 100)}</b> er vegið meðaltal staðalfrávikanna, sem á aðeins við ef fylgnin er 1.`, `<b>${pct(sp0 / 100)}</b> sleppir fylgniliðnum.`]));
  part('K3', 13, 'F7', 2, 'Hver er beta safnsins (60% Jökull, 40% skuldabréfasjóður)?',
    [fmt(w * b + (1 - w) * 0.2), fmt((b + 0.2) / 2), fmt(b + 0.2), fmt(w * b)],
    calc([['β<sub>p</sub>', 'Σ w<sub>i</sub>β<sub>i</sub>', '0,6 · 1,2 + 0,4 · 0,2', fmt(w * b + (1 - w) * 0.2)]]) + 'Beta safns er vegið meðaltal, ólíkt staðalfrávikinu.');
}

// ---------- K4: íbúðakaup, verðtryggt eða óverðtryggt lán (bætt við 8. des. 2026) ----------
CASES.K4 = {
  title: 'Íbúðakaup Söru',
  html: `<p>Sara kaupir íbúð á 70 m.kr. Hún á 14 m.kr. í útborgun og tekur 56 m.kr. lán til 25 ára. Bankinn býður tvo kosti:</p>
<ul><li><b>Óverðtryggt jafngreiðslulán</b> með 8,5% föstum nafnvöxtum á ári, greitt mánaðarlega (vextir 8,5%/12 á mánuði, 300 greiðslur).</li>
<li><b>Verðtryggt lán</b> með 3,9% föstum raunvöxtum; höfuðstóllinn hækkar með vísitölu neysluverðs.</li></ul>
<p>Seðlabankinn spáir 3,5% verðbólgu á ári næstu árin.</p>`
};
{
  const L = 56e6, r = 0.085 / 12, n = 300, pmt = L * r / (1 - (1 + r) ** -n), I1 = L * r;
  const B60 = pmt * pva(r, n - 60), pmtY = L / pva(0.085, 25), B5Y = pmtY * pva(0.085, 20);
  const ear = (1 + r) ** 12 - 1, star = 1.085 / 1.039 - 1, real = 1.085 / 1.035 - 1;
  const fvifa = (1.06 ** 5 - 1) / 0.06, save = 14 / fvifa;
  const mkr = (x, d = 2) => fmt(x, d) + ' m.kr.';

  part('K4', 1, 'F2', 1, 'Hvert er veðsetningarhlutfall (LTV) íbúðarinnar við kaupin?',
    ['80,00%', '20,00%', '125,00%', '25,00%'],
    calc([['LTV', 'lán / virði', '56 / 70', '80,00%']]) + traps(['<b>20,00%</b> er eiginfjárhlutfallið (14 / 70).', '<b>25,00%</b> deilir eigin fé með láninu (14 / 56).']));
  part('K4', 2, 'F2', 2, 'Íbúðaverð lækkar um 15%. Hvert verður veðsetningarhlutfallið?',
    [pct(56 / 59.5), '95,00%', '68,00%', '80,00%'],
    calc([['Nýtt virði', '70 · (1 − 0,15)', '59,5 m.kr.'], ['LTV', '56 / 59,5', pct(56 / 59.5)]]) + 'Lánið breytist ekki þótt verðið falli; hlutfallið hækkar.' +
    traps(['<b>95,00%</b> leggur lækkunina við hlutfallið (80 + 15).', '<b>68,00%</b> margfaldar hlutfallið með 0,85 í stað þess að deila.']));
  part('K4', 3, 'F2', 2, 'Hversu mörg prósent af eigin fé sínu í íbúðinni tapar Sara við 15% lækkunina?',
    ['−75,00%', '−15,00%', '−18,75%', '−10,50%'],
    calc([['EF fyrir', '70 − 56', '14 m.kr.'], ['EF eftir', '59,5 − 56', '3,5 m.kr.'], ['Breyting', '3,5 / 14 − 1', '−75,00%']]) +
    'Gírun: með 80% láni magnast 15% verðlækkun fimmfalt á eigið fé (15% · 70 / 14).' +
    traps(['<b>−15,00%</b> er breyting íbúðaverðsins, ekki eigin fjárins.', '<b>−18,75%</b> deilir tapinu (10,5 m.kr.) með láninu.']));
  part('K4', 4, 'F2', 1, 'Hversu mikið má íbúðaverðið lækka áður en eigið fé Söru í íbúðinni verður að engu?',
    ['20,00%', '80,00%', '25,00%', '14,00%'],
    calc([['Hámarksfall', '1 − LTV', '1 − 0,80', '20,00%']]) + traps(['<b>25,00%</b> deilir eigin fé með láninu (14 / 56).']));
  part('K4', 5, 'F4', 2, 'Hver er mánaðarleg greiðsla af óverðtryggða láninu?',
    [kr(pmt), kr(pmtY / 12), kr(L / n + I1), kr(L / n)],
    calc([['r', '0,085 / 12', fmt(r, 6)], ['PMT', `56.000.000 · r / [1 − (1 + r)<sup>−300</sup>]`, kr(pmt)]]) +
    traps([`<b>${kr(pmtY / 12)}</b> reiknar árlega greiðslu (8,5%, 25 greiðslur) og deilir með 12.`, `<b>${kr(L / n + I1)}</b> er fyrsta greiðsla láns með jöfnum afborgunum, ekki jafngreiðsluláns.`]));
  part('K4', 6, 'F4', 2, 'Hve mikið af fyrstu mánaðarlegu greiðslunni er afborgun af höfuðstólnum?',
    [kr(pmt - I1), kr(I1), kr(L / n), kr(pmt)],
    calc([['Vextir 1. mánaðar', '56.000.000 · 0,085 / 12', kr(I1)], ['Afborgun', `${kr(pmt)} − ${kr(I1)}`, kr(pmt - I1)]]) +
    'Í jafngreiðsluláni eru vextirnir stærsti hluti fyrstu greiðslnanna; afborgunin vex með tímanum.' +
    traps([`<b>${kr(I1)}</b> eru vextirnir, ekki afborgunin.`, `<b>${kr(L / n)}</b> er afborgun láns með jöfnum afborgunum.`]));
  part('K4', 7, 'F4', 3, 'Hverjar eru eftirstöðvar óverðtryggða lánsins eftir 5 ár (60 greiðslur)?',
    [mkr(B60 / 1e6), mkr(L * 20 / 25 / 1e6), mkr((L - 60 * pmt) / 1e6), mkr(B5Y / 1e6)],
    calc([['B<sub>60</sub>', 'PMT · PVIFA(r; 300 − 60)', `${kr(pmt)} · [1 − (1 + r)<sup>−240</sup>] / r`, mkr(B60 / 1e6)]]) +
    'Eftirstöðvar = núvirði þeirra greiðslna sem eftir eru. Eftir 5 af 25 árum hefur Sara aðeins greitt um 7% af höfuðstólnum.' +
    traps([`<b>${mkr(L * 20 / 25 / 1e6)}</b> gerir ráð fyrir jöfnum afborgunum.`, `<b>${mkr((L - 60 * pmt) / 1e6)}</b> dregur allar greiðslurnar frá, líka vextina.`, `<b>${mkr(B5Y / 1e6)}</b> reiknar með árlegum greiðslum; lánið er greitt mánaðarlega.`]));
  part('K4', 8, 'F4', 2, 'Hverjir eru virkir ársvextir (EAR) óverðtryggða lánsins?',
    [pct(ear), '8,50%', pct(Math.exp(0.085) - 1), pct(r)],
    calc([['EAR', '(1 + 0,085/12)<sup>12</sup> − 1', pct(ear)]]) + traps([`<b>${pct(Math.exp(0.085) - 1)}</b> eru samfelldir vextir (e<sup>0,085</sup> − 1).`, `<b>${pct(r)}</b> eru vextir á mánuði.`]));
  part('K4', 9, 'F3', 2, 'Við hvaða verðbólgu eru lánin tvö jafndýr (jafnstöðuverðbólga)?',
    [pct(star), '4,60%', '3,50%', pct(1.085 * 1.039 - 1)],
    calc([['π*', '1,085 / 1,039 − 1', pct(star)]]) + 'Sérvenja námskeiðsins: jafnstöðuverðbólga með nákvæmri Fisher.' +
    traps(['<b>4,60%</b> er nálgunin 8,5 − 3,9.', '<b>3,50%</b> er spá Seðlabankans, ekki jafnstöðuverðbólgan.']));
  part('K4', 10, 'F3', 2, 'Hvort lánið er hagstæðara fyrir Söru ef spá Seðlabankans gengur eftir?',
    [`Verðtryggða lánið, því vænt verðbólga (3,5%) er undir jafnstöðuverðbólgunni (${pct(star)})`, `Óverðtryggða lánið, því vænt verðbólga (3,5%) er undir jafnstöðuverðbólgunni (${pct(star)})`, 'Óverðtryggða lánið, því höfuðstóll þess hækkar ekki með verðbólgu', 'Lánin eru jafndýr, því raunvextir eru alltaf þeir sömu'],
    `π &lt; π*: verðbætur og raunvextir verðtryggða lánsins (um 1,039 · 1,035 − 1 = ${pct(1.039 * 1.035 - 1)}) verða lægri en 8,5% nafnvextirnir. Lántaki velur óverðtryggt þegar π > π*. Verðtryggða lánið ber þó verðbólguáhættuna.`);
  part('K4', 11, 'F3', 2, 'Hverjir eru væntir raunvextir óverðtryggða lánsins ef verðbólgan verður 3,5%?',
    [pct(real), '5,00%', '3,90%', pct(1.085 * 1.035 - 1)],
    calc([['r', '1,085 / 1,035 − 1', pct(real)]]) + 'Sérvenja námskeiðsins: raunvextir láns með nákvæmri Fisher.' + traps(['<b>5,00%</b> er nálgunin 8,5 − 3,5.']));
  part('K4', 12, 'F3', 3, 'Sara tekur verðtryggða lánið og verðbólgan fyrsta árið er 3,5%. Hverjir eru vextir ársins ef þeir eru reiknaðir einu sinni, í lok árs, af verðbættum höfuðstól (engar afborganir)?',
    [mkr(L * 1.035 * 0.039 / 1e6), mkr(L * 0.039 / 1e6), mkr(L * 0.035 / 1e6), mkr(L * 0.074 / 1e6)],
    calc([['Verðbættur höfuðstóll', '56 · 1,035', '57,96 m.kr.'], ['Vextir', '57,96 · 0,039', mkr(L * 1.035 * 0.039 / 1e6)]]) +
    'Verðtryggt: höfuðstóllinn er verðbættur og raunvextirnir reiknast af verðbættum höfuðstól.' +
    traps([`<b>${mkr(L * 0.039 / 1e6)}</b> reiknar vextina af upphaflegum höfuðstól.`, `<b>${mkr(L * 0.035 / 1e6)}</b> eru verðbæturnar, ekki vextirnir.`]));
  part('K4', 13, 'F4', 2, 'Hve mikið hefði Sara þurft að leggja inn í lok hvers árs í 5 ár, á 6% vöxtum, til að eiga 14 m.kr. í útborgun?',
    [mkr(save, 3), mkr(14 / 5, 3), mkr(14 / pva(0.06, 5), 3), mkr(save / 1.06, 3)],
    calc([['FVIFA(6%; 5)', '(1,06<sup>5</sup> − 1) / 0,06', fmt(fvifa, 4)], ['PMT', `14 / ${fmt(fvifa, 4)}`, mkr(save, 3)]]) +
    traps([`<b>${mkr(14 / pva(0.06, 5), 3)}</b> notar PVIFA; 14 m.kr. eru framtíðarvirði.`, `<b>${mkr(save / 1.06, 3)}</b> á við ef lagt er inn í <b>upphafi</b> hvers árs.`]));
}

// ---------- K5: hlutabréfaviðskipti, gírun, valréttir og útboð (bætt við 8. des. 2026) ----------
CASES.K5 = {
  title: 'Kári og Hekla hf.',
  html: `<p>Kári keypti 2.000 hluti í Heklu hf. á 4.000 kr. á hlut (8 m.kr.). Hann lagði fram 4 m.kr. í eigið fé og fékk 4 m.kr. að láni hjá verðbréfafyrirtæki á 8% ársvöxtum. Viðhaldskrafan er 30%. Hekla greiðir ekki arð.</p>
<p>Í Kauphöllinni er kauptilboð (bid) í Heklu nú 3.980 kr. og sölutilboð (ask) 4.020 kr.</p>
<p>Valréttir á Heklu til eins árs: kaupréttur með innlausnarverð 4.200 kr. kostar 150 kr. á hlut og söluréttur með innlausnarverð 3.800 kr. kostar 120 kr. á hlut.</p>
<p>Hekla var skráð á markað fyrir ári. Þá voru seldar 5 milljónir nýrra hluta á útboðsverðinu 3.200 kr., þóknun fjárfestingarbankans (spread) var 4% og gengið í lok fyrsta viðskiptadags var 3.520 kr.</p>`
};
{
  const n = 2000, L = 4e6, P0 = 4000, E0 = 4e6, i = 0.08;
  const roe = P => (P * n - L * (1 + i)) / E0 - 1, roe0 = P => (P * n - L) / E0 - 1;
  const call = 4200 - 4000, ann = 1.075 ** 3 - 1;

  part('K5', 1, 'F6', 2, 'Gengi Heklu fellur í 3.000 kr. Hvert er eiginfjárhlutfall (margin) Kára á reikningnum, áður en vextir bætast við?',
    [pct((3000 * n - L) / (3000 * n)), '25,00%', '50,00%', pct(L / (3000 * n))],
    calc([['Margin', '(P · n − L) / (P · n)', '(6.000.000 − 4.000.000) / 6.000.000', pct((3000 * n - L) / (3000 * n))]]) + 'Enn yfir 30% viðhaldskröfunni, svo ekkert veðkall.' +
    traps(['<b>25,00%</b> er lækkun gengisins.', `<b>${pct(L / (3000 * n))}</b> er hlutfall lánsins af virðinu.`]));
  part('K5', 2, 'F6', 2, 'Við hvaða gengi fær Kári veðkall? Horfðu fram hjá vöxtum lánsins.',
    [kr(L / (n * 0.7), 2), kr(4000 * 0.7, 2), kr(L / n, 2), kr(L * 1.08 / (n * 0.7), 2)],
    calc([['P*', 'L / [n · (1 − mm)]', '4.000.000 / (2.000 · 0,70)', kr(L / (n * 0.7), 2)]]) +
    traps(['<b>2.800,00 kr.</b> margfaldar kaupverðið með 0,7; veðkallið ræðst af láninu, ekki kaupverðinu.', `<b>${kr(L * 1.08 / (n * 0.7), 2)}</b> notar skuldina eftir eitt ár með vöxtum; hér er horft fram hjá vöxtunum.`]));
  part('K5', 3, 'F6', 2, 'Kári selur eftir eitt ár á 4.400 kr. og greiðir lánið með vöxtum. Hver er ávöxtun hans á eigið fé?',
    [pct(roe(4400)), pct(roe0(4400)), '10,00%', '4,00%'],
    calc([['EF<sub>1</sub>', '4.400 · 2.000 − 4.000.000 · 1,08', '8.800.000 − 4.320.000', kr(4400 * n - L * 1.08)], ['R<sub>EF</sub>', '4.480.000 / 4.000.000 − 1', pct(roe(4400))]]) +
    traps([`<b>${pct(roe0(4400))}</b> sleppir vöxtunum af láninu.`, '<b>10,00%</b> er ávöxtun bréfsins sjálfs, án gírunar.']));
  part('K5', 4, 'F6', 2, 'Ef gengið væri í staðinn 3.600 kr. eftir eitt ár, hver yrði ávöxtun Kára á eigið fé (lánið greitt með vöxtum)?',
    [pct(roe(3600)), pct(roe0(3600)), '−10,00%', '−14,00%'],
    calc([['EF<sub>1</sub>', '3.600 · 2.000 − 4.320.000', kr(3600 * n - L * 1.08)], ['R<sub>EF</sub>', '2.880.000 / 4.000.000 − 1', pct(roe(3600))]]) +
    'Gírun magnar bæði hagnað og tap: −10% á bréfið verður −28% á eigið fé.' + traps([`<b>${pct(roe0(3600))}</b> sleppir vöxtunum.`]));
  part('K5', 5, 'F6', 1, 'Hvert er verðbilið (spread) í Heklu sem hlutfall?',
    ['1,00%', pct(40 / 3980), '2,00%', '0,50%'],
    calc([['Spread', '(ask − bid) / [(ask + bid)/2]', '40 / 4.000', '1,00%']]) + traps([`<b>${pct(40 / 3980)}</b> deilir með kauptilboðinu, ekki miðgildinu.`, '<b>0,50%</b> er hálft bilið.']));
  part('K5', 6, 'F6', 2, 'Lilja skortselur 1.000 hluti í Heklu á núverandi markaði og kaupir þá til baka þremur mánuðum síðar á 3.600 kr. Hver er hagnaður hennar (án kostnaðar)?',
    [kr(380000), kr(400000), kr(420000), kr(-380000)],
    calc([['Hagnaður', '(P<sub>sala</sub> − P<sub>kaup</sub>) · n', '(3.980 − 3.600) · 1.000', kr(380000)]]) +
    'Sá sem selur fær kauptilboðið (bid). Skortsali hagnast þegar verðið lækkar; hámarkstap hans er ótakmarkað.' +
    traps(['<b>420.000 kr.</b> selur á sölutilboðinu (ask); seljandi fær bid.', '<b>400.000 kr.</b> notar miðgildið 4.000 kr.']));
  part('K5', 7, 'F6', 2, 'Gengi Heklu er 4.400 kr. á lokadegi kaupréttarins. Hver er hagnaður kaupanda kaupréttarins á hlut?',
    ['50 kr.', '200 kr.', '400 kr.', '−150 kr.'],
    calc([['Virði', 'max(4.400 − 4.200; 0)', '200 kr.'], ['Hagnaður', '200 − 150', '50 kr.']]) + traps(['<b>200 kr.</b> er virði réttarins, ekki hagnaðurinn: iðgjaldið gleymist.']));
  part('K5', 8, 'F6', 1, 'Við hvaða gengi á lokadegi er kaupandi kaupréttarins á sléttu (jafnvægisverð)?',
    ['4.350 kr.', '4.200 kr.', '4.050 kr.', '4.150 kr.'],
    calc([['Jafnvægisverð kauprétts', 'K + iðgjald', '4.200 + 150', '4.350 kr.']]) + traps(['<b>4.050 kr.</b> er reglan fyrir sölurétt (K − iðgjald).']));
  part('K5', 9, 'F6', 3, 'Fjárfestir á hlut í Heklu sem hann keypti á 4.000 kr. og kaupir söluréttinn (K = 3.800 kr.) til að verja sig. Hver er hagnaður hans á hlut ef gengið er 3.500 kr. á lokadegi?',
    ['−320 kr.', '−500 kr.', '−200 kr.', '−620 kr.'],
    calc([['Hlutur', '3.500 − 4.000', '−500'], ['Söluréttur', 'max(3.800 − 3.500; 0) − 120', '180'], ['Samtals', '−500 + 180', '−320 kr.']]) +
    'Varinn söluréttur: tapið getur aldrei orðið meira en 4.000 − 3.800 + 120 = 320 kr., sama hve langt gengið fellur.' +
    traps(['<b>−500 kr.</b> sleppir söluréttinum.', '<b>−200 kr.</b> gleymir iðgjaldinu.']));
  part('K5', 10, 'F6', 1, 'Hvert er hámarkstap þess sem <b>selur</b> (skrifar) kaupréttinn á Heklu?',
    ['Ótakmarkað', '150 kr. á hlut', '4.200 kr. á hlut', '4.350 kr. á hlut'],
    'Seljandi kaupréttar fær iðgjaldið (150 kr.) en verður að afhenda hlutinn á 4.200 kr. hve hátt sem gengið fer. Hámarkstap <b>kaupanda</b> er iðgjaldið.');
  part('K5', 11, 'F6', 1, 'Hver var undirverðlagningin í útboði Heklu?',
    ['10,00%', pct(320 / 3520), '4,00%', '6,00%'],
    calc([['Undirverðlagning', '(P<sub>1</sub> − P<sub>útb</sub>) / P<sub>útb</sub>', '(3.520 − 3.200) / 3.200', '10,00%']]) + traps([`<b>${pct(320 / 3520)}</b> deilir með lokagenginu.`, '<b>4,00%</b> er þóknun bankans.']));
  part('K5', 12, 'F6', 2, 'Hve mikið fékk Hekla í sinn hlut úr útboðinu, áður en beinn kostnaður er dreginn frá?',
    ['15,36 ma.kr.', '16,00 ma.kr.', '0,64 ma.kr.', fmt(3520 * 0.96 * 5 / 1000) + ' ma.kr.'],
    calc([['Hekla fær', 'P<sub>útb</sub> · (1 − s) · n', '3.200 · 0,96 · 5.000.000', '15,36 ma.kr.']]) + 'Bankinn heldur eftir 4% (0,64 ma.kr.). Undirverðlagningin er óbeinn kostnaður sem Hekla fær aldrei.' +
    traps(['<b>16,00 ma.kr.</b> er heildarandvirðið fyrir þóknun.', '<b>16,90 ma.kr.</b> notar gengi fyrsta dags.']));
  part('K5', 13, 'F5', 2, 'Gengi Heklu hækkar úr 4.000 kr. í 4.300 kr. á fjórum mánuðum. Hver er ávöxtunin á ársgrundvelli?',
    [pct(ann), '22,50%', '7,50%', pct(1.075 ** 4 - 1)],
    calc([['R (4 mán.)', '4.300 / 4.000 − 1', '7,50%'], ['Á ári', '(1,075)<sup>12/4</sup> − 1', pct(ann)]]) +
    traps(['<b>22,50%</b> margfaldar með 3 í stað þess að nota vaxtavexti.', `<b>${pct(1.075 ** 4 - 1)}</b> notar T = 1/4; fjórir mánuðir eru T = 4/12.`]));
  part('K5', 14, 'F7', 2, 'Kári ætlar að finna vanmetin bréf með því að lesa ársreikninga og fréttatilkynningar Heklu. Hvað segir tilgátan um skilvirka markaði á <b>hálfsterku</b> formi um það?',
    ['Hann getur ekki vænst umframávöxtunar af því; opinberar upplýsingar eru þegar í verðinu', 'Það virkar, því hálfsterkt form útilokar aðeins tæknigreiningu', 'Það virkar aðeins ef hann notar líka söguleg verð', 'Enginn getur náð umframávöxtun, ekki heldur innherjar'],
    'Veikt form: söguleg verð eru í verðinu (tæknigreining gagnast ekki). Hálfsterkt: allar opinberar upplýsingar (hvorki tækni- né grunngreining). Sterkt: líka innherjaupplýsingar (ekkert gagnast).');
}

// ---------- K6: tvö ósamrýmanleg verkefni, WACC á markaðsvirði (bætt við 8. des. 2026) ----------
CASES.K6 = {
  title: 'Verkefni Sindra hf.',
  html: `<p>Sindri hf. hefur 4 milljónir hluta útistandandi á genginu 250 kr. Bókfært eigið fé er 400 m.kr. Vaxtaberandi skuldir eru 500 m.kr. að markaðsvirði; ávöxtunarkrafa (YTM) skuldabréfa Sindra er 7% en nafnvextir þeirra 6%. Tekjuskattur er 20%, áhættulausir vextir 4%, áhættuálag markaðarins 5% og beta hlutabréfa Sindra 1,4.</p>
<p>Sindri getur aðeins ráðist í annað af tveimur verkefnum (ósamrýmanleg). Bæði hafa sömu áhættu og fyrirtækið í heild. Sjóðstreymi eftir skatt, m.kr.:</p>
${tbl(['Ár', '0', '1', '2', '3', '4'], [['Verkefni A', '−100', '36', '36', '36', '36'], ['Verkefni B', '−100', '0', '0', '0', '175']])}
<p>Sindri hefur þegar greitt 8 m.kr. fyrir markaðsrannsókn vegna verkefnanna.</p>`
};
{
  const ke = 0.04 + 1.4 * 0.05, kdA = 0.07 * 0.8, wd = 500 / 1500, wacc = wd * kdA + (1 - wd) * ke;
  const A = [-100, 36, 36, 36, 36], B = [-100, 0, 0, 0, 175];
  const npv = (f, r) => f.reduce((s, c, t) => s + c / (1 + r) ** t, 0);
  const root = (f, lo = 0, hi = 1) => { for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return lo; };
  const irrA = root(r => npv(A, r)), irrB = 1.75 ** 0.25 - 1, cross = root(r => npv(B, r) - npv(A, r), 0.05, 0.2);
  const mkr = (x, d = 2) => fmt(x, d) + ' m.kr.';
  const W = fmt(wacc * 100, 1).replace(/,0$/, ''), F = `1,${fmt(wacc * 1000, 0).padStart(3, '0')}`;

  part('K6', 1, 'F7', 1, 'Hver er ávöxtunarkrafa eigin fjár Sindra samkvæmt CAPM?',
    ['11,00%', '7,00%', '9,60%', '9,00%'],
    calc([['k<sub>e</sub>', 'RFR + β · ERP', '4% + 1,4 · 5%', '11,00%']]) + traps(['<b>7,00%</b> sleppir áhættulausu vöxtunum.', '<b>9,60%</b> dregur RFR frá áhættuálaginu; 5% er þegar álagið.']));
  part('K6', 2, 'F10', 2, 'Hvert er vægi skulda (w<sub>d</sub>) í WACC Sindra?',
    ['33,33%', pct(500 / 900), '50,00%', '125,00%'],
    calc([['E (markaðsvirði)', '4.000.000 · 250', '1.000 m.kr.'], ['w<sub>d</sub>', 'D / (D + E)', '500 / 1.500', '33,33%']]) + 'Vigtir eru á markaðsvirði, ekki bókfærðu virði.' +
    traps([`<b>${pct(500 / 900)}</b> notar bókfært eigið fé (400 m.kr.).`, '<b>50,00%</b> er D/E, ekki D/(D + E).']));
  part('K6', 3, 'F10', 1, 'Hver er kostnaður skulda Sindra eftir skatt?',
    ['5,60%', '4,80%', '7,00%', '6,00%'],
    calc([['k<sub>d</sub>', 'YTM · (1 − T)', '7% · 0,8', '5,60%']]) + traps(['<b>4,80%</b> notar nafnvextina (6%); kostnaður skulda er ávöxtunarkrafan, ekki nafnvextirnir.']));
  part('K6', 4, 'F10', 2, 'Hver er veginn fjármagnskostnaður Sindra (WACC)?',
    [pct(wacc), pct(wd * 0.07 + (1 - wd) * ke), pct((5 / 9) * kdA + (4 / 9) * ke), pct(wd * 0.048 + (1 - wd) * ke)],
    calc([['WACC', '1/3 · 5,6% + 2/3 · 11%', '1,87% + 7,33%', pct(wacc)]]) +
    traps([`<b>${pct(wd * 0.07 + (1 - wd) * ke)}</b> notar kostnað skulda fyrir skatt.`, `<b>${pct((5 / 9) * kdA + (4 / 9) * ke)}</b> notar bókfærðar vigtir.`, `<b>${pct(wd * 0.048 + (1 - wd) * ke)}</b> notar nafnvextina.`]));
  part('K6', 5, 'F9', 2, 'Hvert er núvirði (NPV) verkefnis A?',
    [mkr(npv(A, wacc)), mkr(44), mkr(npv(A, ke)), mkr(npv(A, 0.07))],
    calc([['NPV<sub>A</sub>', `−100 + 36 · PVIFA(${W}%; 4)`, `−100 + 36 · ${fmt(pva(wacc, 4), 4)}`, mkr(npv(A, wacc))]]) + 'Jafnt flæði: ein jafngreiðsla í stað fjögurra brota.' +
    traps(['<b>44,00 m.kr.</b> er ónúvirt summa.', `<b>${mkr(npv(A, ke))}</b> núvirðir með kröfu eigin fjár.`, `<b>${mkr(npv(A, 0.07))}</b> núvirðir með kostnaði skulda fyrir skatt.`]));
  part('K6', 6, 'F9', 2, 'Hvert er núvirði (NPV) verkefnis B?',
    [mkr(npv(B, wacc)), mkr(75), mkr(npv(B, ke)), mkr(175 / (1 + wacc) - 100)],
    calc([['NPV<sub>B</sub>', `−100 + 175 / ${F}<sup>4</sup>`, mkr(npv(B, wacc))]]) +
    traps(['<b>75,00 m.kr.</b> er ónúvirt.', `<b>${mkr(175 / (1 + wacc) - 100)}</b> núvirðir aðeins um eitt ár.`]));
  part('K6', 7, 'F9', 2, 'Hver er innri ávöxtun (IRR) verkefnis B?',
    [pct(irrB), '18,75%', pct(1.75 ** 0.2 - 1), '75,00%'],
    calc([['IRR', '(FV / C)<sup>1/n</sup> − 1', '(175 / 100)<sup>1/4</sup> − 1', pct(irrB)]]) + 'Eitt innflæði: IRR leysist beint, eins og vextir stakrar greiðslu.' +
    traps(['<b>18,75%</b> deilir 75% með 4, eins og um flata vexti væri að ræða.', `<b>${pct(1.75 ** 0.2 - 1)}</b> notar 5 ár; flæðið kemur í lok árs 4.`]));
  part('K6', 8, 'F9', 3, 'Hver er innri ávöxtun (IRR) verkefnis A?',
    [pct(irrA, 1), '11,0%', '36,0%', pct(cross, 1)],
    calc([['PVIFA(IRR; 4)', '100 / 36', '2,7778'], ['IRR', 'prófa valkostina', pct(irrA, 1)]]) +
    `<p>Á prófi: finndu r þar sem PVIFA(r; 4) = 2,778. Við ${pct(irrA, 1)} er 36 · PVIFA ≈ 100.</p>` +
    traps(['<b>11,0%</b> er ónúvirt meðalávöxtun (44 / 4 / 100).', '<b>36,0%</b> er árlegt flæði sem hlutfall af fjárfestingunni.']));
  part('K6', 9, 'F9', 2, 'Hvort verkefnið á Sindri að velja?',
    [`B, því NPV þess (${mkr(npv(B, wacc))}) er hærra`, `A, því IRR þess (${pct(irrA, 1)}) er hærri`, 'A, því endurgreiðslutíminn er styttri', 'Bæði, því bæði hafa NPV > 0'],
    'Ósamrýmanleg verkefni: hæsta NPV ræður. IRR A er hærri, en B skapar meira virði í krónum við WACC. IRR-reglan getur villt um þegar tímasetning flæðis er ólík.');
  part('K6', 10, 'F9', 3, 'Við hvaða ávöxtunarkröfu gefa verkefnin tvö sama NPV (skurðpunktur)?',
    [pct(cross, 1), pct(irrB, 1), pct(irrA, 1), pct(wacc, 1)],
    calc([['Mismunarflæði B − A', '0; −36; −36; −36; +139'], ['Skurðpunktur', 'IRR mismunarflæðisins', pct(cross, 1)]]) +
    `<p>Undir ${pct(cross, 1)} er B betra (síðbúið flæði vegur meira þegar krafan er lág); yfir honum er A betra. WACC (${pct(wacc, 1)}) er undir skurðpunktinum, svo B.</p>`);
  part('K6', 11, 'F9', 1, 'Hver er endurgreiðslutími verkefnis A?',
    [`${fmt(100 / 36)} ár`, '4,00 ár', '3,00 ár', `${fmt(2 + 28 / 100)} ár`],
    calc([['Endurgreiðslutími', '2 + (100 − 72) / 36', `${fmt(100 / 36)} ár`]]) + 'B endurgreiðist ekki fyrr en á ári 4. Endurgreiðslutíminn hunsar tímavirði og flæði eftir endurgreiðslu.' + traps(['<b>2,28 ár</b> deilir því sem vantar (28) með fjárfestingunni í stað flæðis ársins.']));
  part('K6', 12, 'F9', 2, 'Hvernig á að fara með 8 m.kr. markaðsrannsóknina í NPV-útreikningnum?',
    ['Sleppa henni: hún er sokkinn kostnaður sem breytist ekki hvort sem verkefnið er valið', 'Bæta henni við upphafsfjárfestingu beggja verkefna', 'Draga hana aðeins frá NPV verkefnisins sem er valið', 'Dreifa henni jafnt á árin 1–4'],
    'Aðeins viðbótarsjóðstreymi sem ræðst af ákvörðuninni telst með. Sokkinn kostnaður er þegar greiddur; fórnarkostnaður og sjálfsát teljast hins vegar.');
  part('K6', 13, 'F10', 2, 'Hver er ógíruð beta Sindra?',
    ['1,00', fmt(1.4 / 1.5), fmt(1.4 / (1 + 0.8 / 3)), fmt(1.4 * 1.4)],
    calc([['D/E', '500 / 1.000', '0,5'], ['β<sub>Ó</sub>', 'β<sub>G</sub> / [1 + (1 − T) · D/E]', '1,4 / (1 + 0,8 · 0,5)', '1,00']]) +
    traps([`<b>${fmt(1.4 / 1.5)}</b> gleymir skattinum.`, `<b>${fmt(1.4 / (1 + 0.8 / 3))}</b> notar D/(D + E) í stað D/E.`]));
}

// ---------- K7: söguleg ávöxtun, beta og eignasafn (bætt við 8. des. 2026) ----------
CASES.K7 = {
  title: 'Ísfold hf. og markaðurinn',
  html: `<p>Árleg ávöxtun hlutabréfa Ísfoldar hf. og markaðsvísitölunnar síðustu fimm ár:</p>
${tbl(['Ár', '2021', '2022', '2023', '2024', '2025'], [['Ísfold', '14%', '−6%', '20%', '2%', '10%'], ['Markaðurinn', '10%', '−6%', '14%', '4%', '8%']])}
<p>Áhættulausir vextir eru 4% og spáð er að markaðurinn skili 9% næsta ár. Greiningaraðili spáir 12% ávöxtun Ísfoldar næsta ár.</p>
<p>Skuldabréfasjóður hefur vænta ávöxtun 5%, staðalfrávik 3% og beta 0,1. Fylgni sjóðsins við Ísfold er −0,2.</p>`
};
{
  const I = [14, -6, 20, 2, 10], M = [10, -6, 14, 4, 8], T = 5;
  const mean = a => a.reduce((x, y) => x + y) / a.length;
  const mI = mean(I), mM = mean(M);
  const ss = (a, m) => a.reduce((x, y) => x + (y - m) ** 2, 0);
  const sI = Math.sqrt(ss(I, mI) / (T - 1)), sIp = Math.sqrt(ss(I, mI) / T), sM = Math.sqrt(ss(M, mM) / (T - 1));
  const cov = I.reduce((x, y, k) => x + (y - mI) * (M[k] - mM), 0) / (T - 1);
  const beta = cov / sM ** 2, rho = cov / (sI * sM), req = 4 + beta * 5;
  const cum = I.reduce((p, x) => p * (1 + x / 100), 1) - 1, geo = (1 + cum) ** (1 / T) - 1;
  const w = 0.7, sB = 3, rB = -0.2;
  const sp = Math.sqrt(w ** 2 * sI ** 2 + (1 - w) ** 2 * sB ** 2 + 2 * w * (1 - w) * rB * sI * sB), sp0 = Math.sqrt(w ** 2 * sI ** 2 + (1 - w) ** 2 * sB ** 2);
  const p = (x, d = 2) => pct(x / 100, d);
  const band = (m, s) => `${p(m - s)} til ${p(m + s)}`;

  part('K7', 1, 'F7', 1, 'Hver var meðalávöxtun Ísfoldar á ári 2021–2025?',
    ['8,00%', '40,00%', '6,00%', p(geo * 100)],
    calc([['R̄', '(14 − 6 + 20 + 2 + 10) / 5', '8,00%']]) + traps(['<b>40,00%</b> er summan, ekki meðaltalið.', `<b>${p(geo * 100)}</b> er rúmfræðilegt meðaltal; spurt er um einfalt meðaltal.`]));
  part('K7', 2, 'F7', 2, 'Hvert er sögulegt staðalfrávik ávöxtunar Ísfoldar?',
    [p(sI), p(sIp), fmt(sI ** 2), p(sM)],
    calc([['Σ(R − R̄)²', '36 + 196 + 144 + 36 + 4', '416'], ['s', '√(416 / (5 − 1))', p(sI)]]) +
    traps([`<b>${p(sIp)}</b> deilir með T í stað T − 1; sögulegt úrtak deilir með T − 1.`, `<b>${fmt(sI ** 2)}</b> er dreifnin.`]));
  part('K7', 3, 'F7', 2, 'Hver er fráviksstuðull (CV) Ísfoldar?',
    [fmt(sI / mI), fmt(mI / sI), fmt(sIp / mI), fmt(sI ** 2 / mI)],
    calc([['CV', 's / R̄', `${fmt(sI)} / 8`, fmt(sI / mI)]]) + 'Áhætta á hverja einingu ávöxtunar.' + traps([`<b>${fmt(mI / sI)}</b> deilir öfugt.`]));
  part('K7', 4, 'F7', 2, 'Ef ávöxtun Ísfoldar er normaldreifð með sama meðaltal og staðalfrávik og áður, á hvaða bili lendir hún með um 95% líkum?',
    [band(mI, 2 * sI), band(mI, sI), band(mI, 3 * sI), band(mI, 2 * sIp)],
    calc([['95% bil', 'R̄ ± 2s', `8% ± 2 · ${fmt(sI)}%`, band(mI, 2 * sI)]]) + '±1s nær yfir um 68%, ±2s um 95% og ±3s um 99,7%.' +
    traps([`<b>${band(mI, sI)}</b> er ±1s (68%).`]));
  part('K7', 5, 'F7', 2, 'Hver er samdreifni (Cov) ávöxtunar Ísfoldar og markaðarins, sem tugabrot?',
    [fmt(cov / 1e4, 4), fmt(cov * 4 / 5 / 1e4, 4), fmt(sM ** 2 / 1e4, 4), fmt(sI ** 2 / 1e4, 4)],
    calc([['Σ(R<sub>I</sub> − R̄<sub>I</sub>)(R<sub>M</sub> − R̄<sub>M</sub>)', '6·4 + (−14)(−12) + 12·8 + (−6)(−2) + 2·2', '304 (%²)'], ['Cov', '304 / 4', `76 %² = ${fmt(cov / 1e4, 4)}`]]) +
    traps([`<b>${fmt(cov * 4 / 5 / 1e4, 4)}</b> deilir með T = 5.`, `<b>${fmt(sM ** 2 / 1e4, 4)}</b> er dreifni markaðarins.`]));
  part('K7', 6, 'F7', 2, 'Hver er beta Ísfoldar út frá sögulegu gögnunum?',
    [fmt(beta), fmt(rho), fmt(sI / sM), fmt(sM ** 2 / cov)],
    calc([['σ<sub>M</sub>²', '(16 + 144 + 64 + 4 + 4) / 4', fmt(sM ** 2, 0)], ['β', 'Cov / σ<sub>M</sub>²', `76 / ${fmt(sM ** 2, 0)}`, fmt(beta)]]) +
    traps([`<b>${fmt(rho)}</b> er fylgnin.`, `<b>${fmt(sI / sM)}</b> er s<sub>I</sub> / s<sub>M</sub>; það er beta aðeins ef fylgnin er 1.`]));
  part('K7', 7, 'F7', 2, 'Hver er fylgni (ρ) ávöxtunar Ísfoldar og markaðarins?',
    [fmt(rho), fmt(beta), fmt(cov * 4 / 5 / (sI * sM)), fmt(cov / sI ** 2)],
    calc([['ρ', 'Cov / (s<sub>I</sub> · s<sub>M</sub>)', `76 / (${fmt(sI)} · ${fmt(sM)})`, fmt(rho)]]) + 'Fylgni er alltaf á milli −1 og 1; beta getur verið hvað sem er.');
  part('K7', 8, 'F7', 2, 'Hver er ávöxtunarkrafa Ísfoldar samkvæmt CAPM, með betunni úr gögnunum?',
    [p(req), p(4 + beta * 9), p(beta * 9), '8,00%'],
    calc([['k', `4% + ${fmt(beta)} · (9% − 4%)`, p(req)]]) +
    traps([`<b>${p(4 + beta * 9)}</b> notar markaðsávöxtunina (9%) sem áhættuálag.`, '<b>8,00%</b> er söguleg meðalávöxtun, ekki krafa.']));
  part('K7', 9, 'F7', 2, 'Hvað segir spá greiningaraðilans (12%) um hlutabréf Ísfoldar?',
    [`Þau eru vanmetin: vænt ávöxtun (12%) er yfir kröfunni (${p(req)}), svo kaupa`, `Þau eru ofmetin: vænt ávöxtun (12%) er yfir kröfunni (${p(req)}), svo selja`, 'Þau eru rétt verðlögð, því beta er yfir 1', 'Þau eru ofmetin, því söguleg ávöxtun (8%) er undir spánni'],
    'Vænt ávöxtun > krafa ⇒ vanmetið: verðið er of lágt miðað við væntingarnar og á eftir að hækka.');
  part('K7', 10, 'F5', 2, 'Hver var heildarávöxtun Ísfoldar yfir öll fimm árin (með vaxtavöxtum)?',
    [p(cum * 100), '40,00%', p((1.08 ** 5 - 1) * 100), '8,00%'],
    calc([['R', '1,14 · 0,94 · 1,20 · 1,02 · 1,10 − 1', p(cum * 100)]]) + traps(['<b>40,00%</b> leggur árin saman í stað þess að margfalda.', `<b>${p((1.08 ** 5 - 1) * 100)}</b> ávaxtar meðaltalið.`]));
  part('K7', 11, 'F5', 2, 'Hver var ávöxtun Ísfoldar á ársgrundvelli yfir fimm árin (rúmfræðilegt meðaltal)?',
    [p(geo * 100), '8,00%', p(cum * 100 / 5), p(((1 + cum) ** (1 / 4) - 1) * 100)],
    calc([['Á ári', `(1 + ${fmt(cum * 100)}%)<sup>1/5</sup> − 1`, p(geo * 100)]]) + 'Rúmfræðilegt meðaltal er alltaf lægra en einfalt meðaltal þegar ávöxtunin sveiflast.' +
    traps([`<b>${p(cum * 100 / 5)}</b> deilir heildarávöxtuninni með 5.`, '<b>8,00%</b> er einfalt meðaltal.']));
  part('K7', 12, 'F7', 2, 'Fjárfestir setur 70% í Ísfold og 30% í skuldabréfasjóðinn. Hver er vænt ávöxtun safnsins, miðað við spá greiningaraðilans?',
    ['9,90%', '7,10%', '8,50%', '17,00%'],
    calc([['E(R<sub>p</sub>)', '0,7 · 12% + 0,3 · 5%', '9,90%']]) + traps(['<b>7,10%</b> víxlar vigtunum.', '<b>8,50%</b> er einfalt meðaltal án vigta.']));
  part('K7', 13, 'F7', 3, 'Hvert er staðalfrávik safnsins (70% Ísfold, 30% skuldabréfasjóður), með sögulega staðalfrávikinu fyrir Ísfold?',
    [p(sp), p(w * sI + (1 - w) * sB), p(sp0), fmt(sp ** 2)],
    calc([['σ<sub>p</sub>²', `0,7² · ${fmt(sI ** 2)} + 0,3² · 3² + 2 · 0,7 · 0,3 · (−0,2) · ${fmt(sI)} · 3`, fmt(sp ** 2)], ['σ<sub>p</sub>', p(sp)]]) +
    'Neikvæð fylgni lækkar áhættu safnsins enn frekar.' +
    traps([`<b>${p(w * sI + (1 - w) * sB)}</b> er vegið meðaltal staðalfrávikanna (á aðeins við ef ρ = 1).`, `<b>${p(sp0)}</b> sleppir fylgniliðnum.`, `<b>${fmt(sp ** 2)}</b> er dreifnin.`]));
  part('K7', 14, 'F7', 1, 'Hver er beta safnsins (70% Ísfold, 30% skuldabréfasjóður)?',
    [fmt(w * beta + (1 - w) * 0.1), fmt(beta + 0.1), fmt((beta + 0.1) / 2), fmt(w * beta)],
    calc([['β<sub>p</sub>', `0,7 · ${fmt(beta)} + 0,3 · 0,1`, fmt(w * beta + (1 - w) * 0.1)]]) + 'Beta safns er vegið meðaltal.' + traps([`<b>${fmt(w * beta)}</b> gleymir betu sjóðsins.`]));
}

// ---------- K8: ríkisbréfamarkaðurinn, framvirkir vextir og skuldabréf (bætt við 8. des. 2026) ----------
CASES.K8 = {
  title: 'Ríkisbréfamarkaðurinn í desember',
  html: `<p>Ávöxtunarkrafa ríkisbréfa í dag (árlegir vaxtavextir):</p>
${tbl(['Líftími', 'Óverðtryggt (RIKB)', 'Verðtryggt (RIKS)'], [['1 ár', '8,0%', '–'], ['2 ár', '7,5%', '–'], ['3 ár', '7,2%', '3,0%']])}
<p><b>RIKB 29</b>: nafnverð 100, 6% nafnvextir greiddir einu sinni á ári, þrjú ár eftir og næsta vaxtagreiðsla eftir nákvæmlega eitt ár. Ávöxtunarkrafa þess er 7,2%.</p>
<p><b>Lón hf.</b> hefur gefið út óverðtryggt fyrirtækjabréf til þriggja ára með 9,0% ávöxtunarkröfu; seljanleikaálag þess er 0,6%.</p>
<p><b>Bjarg hf.</b>: skuldabréf með nafnverð 100, 5% árlegum nafnvöxtum og fjögur ár eftir kostar 96,50 kr.</p>
<p>Nema annað sé tekið fram gilda sérvenjur námskeiðsins: árlegir vaxtavextir, íslenska leiðin og 360 daga ár.</p>`
};
{
  const P = 6 * pva(0.072, 3) + 100 / 1.072 ** 3, par = 100 / 1.072 ** 3, p8 = 6 * pva(0.08, 3) + 100 / 1.08 ** 3;
  let semi = 0; for (let k = 1; k <= 6; k++) semi += 3 / 1.072 ** (k / 2); semi += 100 / 1.072 ** 3;
  const us = 3 * pva(0.036, 6) + 100 / 1.036 ** 6, f12 = 1.075 ** 2 / 1.08 - 1, ytm = (5 + 3.5 / 4) / 98.25;

  part('K8', 1, 'F3', 2, 'Hverjir eru innbyggðir 1 árs framvirkir vextir frá ári 1 til árs 2?',
    [pct(f12), '7,75%', '7,50%', pct(1.075 ** 2 - 1)],
    calc([['f<sub>1,2</sub>', '1,075² / 1,08 − 1', pct(f12)]]) + traps(['<b>7,75%</b> er einfalt meðaltal 1 og 2 ára krafna.', `<b>${pct(1.075 ** 2 - 1)}</b> er heildarávöxtun 2 ára bréfsins, ekki framvirkir vextir.`]));
  part('K8', 2, 'F3', 2, 'Krafan lækkar með líftíma (8,0% → 7,2%). Hvað segir væntingakenningin um það?',
    ['Markaðurinn væntir þess að skammtímavextir lækki', 'Fjárfestar krefjast lægra álags fyrir löng bréf', 'Löng bréf eru seljanlegri en stutt', 'Verðbólga verður hærri eftir þrjú ár en næsta árið'],
    'Væntingakenningin: langir vextir endurspegla vænta skammtímavexti. Niðurhallandi ferill = væntingar um lægri vexti (oft fyrirboði samdráttar). Framvirku vextirnir (7,0%) eru undir 1 árs vöxtunum (8,0%).');
  part('K8', 3, 'F3', 1, 'Hverjar eru verðbólguvæntingar markaðarins til næstu þriggja ára?',
    ['4,20%', pct(1.072 / 1.03 - 1), '5,00%', '3,00%'],
    calc([['π<sup>e</sup><sub>3</sub>', 'RIKB 3 ára − RIKS 3 ára', '7,2 − 3,0', '4,20%']]) + 'Sérvenja námskeiðsins: verðbólguvæntingar úr RIKB og RIKS með einföldum frádrætti.' +
    traps([`<b>${pct(1.072 / 1.03 - 1)}</b> notar nákvæma Fisher; hún á við raunvexti láns, ekki RIKB − RIKS.`, '<b>5,00%</b> notar 1 árs kröfuna.']));
  part('K8', 4, 'F3', 2, 'Hvert er gjaldþrotaálag (DRP) skuldabréfs Lóns?',
    ['1,20%', '1,80%', '1,00%', '2,40%'],
    calc([['DRP', 'krafa Lóns − krafa ríkisbréfs (3 ár) − LP', '9,0 − 7,2 − 0,6', '1,20%']]) +
    traps(['<b>1,80%</b> gleymir seljanleikaálaginu (það er DRP + LP).', '<b>1,00%</b> ber saman við 1 árs ríkisbréfið; líftíminn verður að vera sá sami.']));
  part('K8', 5, 'F5', 2, 'Hvert er verð RIKB 29?',
    [fmt(P), '100,00', fmt(par), fmt(p8)],
    calc([['P', '6 · [1 − 1,072<sup>−3</sup>] / 0,072 + 100 / 1,072³', `${fmt(6 * pva(0.072, 3))} + ${fmt(par)}`, fmt(P)]]) +
    traps([`<b>${fmt(par)}</b> er aðeins núvirði nafnverðsins; vaxtagreiðslurnar vantar.`, `<b>${fmt(p8)}</b> núvirðir með 1 árs kröfunni (8%).`]));
  part('K8', 6, 'F5', 1, 'Selst RIKB 29 yfir, á eða undir pari?',
    ['Undir pari, því krafan (7,2%) er hærri en nafnvextirnir (6%)', 'Yfir pari, því krafan (7,2%) er hærri en nafnvextirnir (6%)', 'Á pari, því ríkisbréf eru áhættulaus', 'Undir pari, því ferillinn er niðurhallandi'],
    'Krafa &gt; nafnvextir ⇒ P &lt; par; krafa = nafnvextir ⇒ P = par; krafa &lt; nafnvextir ⇒ P &gt; par.');
  part('K8', 7, 'F5', 2, 'Hverjir eru áfallnir vextir af RIKB 29 þegar 90 dagar eru liðnir frá síðustu vaxtagreiðslu?',
    ['1,50 kr.', fmt(6 * 90 / 365) + ' kr.', '4,50 kr.', '6,00 kr.'],
    calc([['Áfallnir vextir', 'c · dagar frá gjalddaga / 360', '6 · 90 / 360', '1,50 kr.']]) +
    traps([`<b>${fmt(6 * 90 / 365)} kr.</b> notar 365 daga ár.`, '<b>4,50 kr.</b> notar dagana sem eru eftir að næstu greiðslu (270).']));
  part('K8', 8, 'F5', 2, 'Kaupandi RIKB 29 greiðir 98,36 kr. (dirty price) 90 dögum eftir síðustu vaxtagreiðslu. Hvert er hreina verðið (clean price)?',
    ['96,86 kr.', '99,86 kr.', '98,36 kr.', '92,36 kr.'],
    calc([['Clean', 'dirty − áfallnir vextir', '98,36 − 1,50', '96,86 kr.']]) + 'Skráða verðið er hreint verð; kaupandinn greiðir seljanda líka áfallnu vextina.' +
    traps(['<b>99,86 kr.</b> leggur áfallnu vextina við í stað þess að draga þá frá.', '<b>92,36 kr.</b> dregur frá heila vaxtagreiðslu.']));
  part('K8', 9, 'F5', 1, 'Hver er vaxtaávöxtun (current yield) RIKB 29?',
    [pct(6 / P), '6,00%', '7,20%', '1,20%'],
    calc([['CY', 'c / P', `6 / ${fmt(P)}`, pct(6 / P)]]) + 'Current yield tekur aðeins vaxtagreiðsluna; YTM (7,2%) tekur líka hækkunina upp í nafnverð.');
  part('K8', 10, 'F5', 2, 'Nálgið ávöxtunarkröfu (YTM) skuldabréfs Bjargs.',
    [pct(ytm), pct(5 / 96.5), '5,00%', pct((5 + 0.875) / 96.5)],
    calc([['YTM', '[c + (Par − P)/n] / [(Par + P)/2]', '[5 + 3,50/4] / 98,25', pct(ytm)]]) +
    traps([`<b>${pct(5 / 96.5)}</b> er vaxtaávöxtunin (current yield); hún sleppir hækkuninni upp í nafnverð.`, `<b>${pct((5 + 0.875) / 96.5)}</b> deilir með verðinu í stað meðaltals verðs og nafnverðs.`]));
  part('K8', 11, 'F5', 3, 'Ef RIKB 29 greiddi 3 kr. á hálfs árs fresti í stað 6 kr. einu sinni á ári (sama krafa, 7,2%), hvert væri verðið samkvæmt íslensku leiðinni?',
    [fmt(semi), fmt(us), fmt(P), fmt(semi + 1.5)],
    calc([['P', '3/1,072<sup>0,5</sup> + 3/1,072<sup>1</sup> + … + 103/1,072<sup>3</sup>', fmt(semi)]]) +
    `<p>Íslenska leiðin: hver greiðsla núvirt með árlegu kröfunni í brotnu veldi. Bandaríska leiðin (3,6% á hálfu ári, 6 tímabil) gæfi ${fmt(us)}.</p>` +
    traps([`<b>${fmt(us)}</b> er bandaríska leiðin; hún á aðeins við ef beðið er um hana.`, `<b>${fmt(P)}</b> er verðið með einni greiðslu á ári.`]));
  part('K8', 12, 'F5', 2, 'Á bandarískum markaði er krafa bréfs með greiðslum tvisvar á ári gefin upp sem 7,2%. Hverjir eru samsvarandi virkir ársvextir (EAY)?',
    [pct(1.036 ** 2 - 1), '7,20%', pct(Math.exp(0.072) - 1), '3,60%'],
    calc([['EAY', '(1 + 0,072/2)² − 1', pct(1.036 ** 2 - 1)]]) + 'Íslenska leiðin með EAY gefur sama verð og bandaríska leiðin með r.' +
    traps([`<b>${pct(Math.exp(0.072) - 1)}</b> eru samfelldir vextir.`, '<b>3,60%</b> er krafan á hálfu ári.']));
  part('K8', 13, 'F5', 1, 'Hvert er verð 3 ára núllvaxtabréfs (kúlubréfs) ríkisins með nafnverð 100?',
    [fmt(par), fmt(100 / 1.08 ** 3), fmt(100 / (1 + 0.072 * 3)), fmt(P)],
    calc([['P', 'Par / (1 + r)<sup>n</sup>', '100 / 1,072³', fmt(par)]]) +
    traps([`<b>${fmt(100 / 1.08 ** 3)}</b> notar 1 árs kröfuna; 3 ára bréf er núvirt með 3 ára kröfunni.`, `<b>${fmt(100 / (1 + 0.072 * 3))}</b> notar flata vexti.`]));
}


// ---------- áætlun síðustu tveggja daganna (8. des. 2026) ----------
// `go.to` er slóð innan fagsins (views/plan.js): Leiðir og greiningin „Hvaða leið?“.
const PLAN = [
  {d:'2026-12-08', h:'Þriðjudagur 8. des.', cal:'Síðasti heili dagurinn', note:'Fullt próf á tíma með nýju hlutunum, svo veikustu tegundirnar. Kvöldið er létt.', items:[
   {m:15, h:'Prenta blaðið og hita upp', p:'Prentaðu nýja formúlublaðið (Blaðið → A4 → Nýja blaðið → Sækja PDF; A4, 100%, báðum megin) eða þitt eigið. Svo ein umferð af „Hvaða leið?“: engir útreikningar, sjá leiðina á fáeinum sekúndum.', go:{to:'bladid?a4=nytt'}},
   {m:180, h:'Eins og lokaprófið, á tíma', p:'Tveir hlutar með sameiginlegum upplýsingum og 21 sjálfstæður kross. Nýju hlutarnir (Sara, Kári, Sindri, Ísfold) koma fyrst. Útprentaða blaðið og Casio-vélin; sími í annað herbergi.', go:{v:'exam', start:'lok'}, exam:true},
   {m:45, h:'Hádegismatur', brk:true},
   {m:40, h:'Veikustu tegundirnar', p:'„Eftir tegundum“ í niðurstöðu prófsins, eða „Staðan eftir tegundum“ neðst á yfirlitinu. Taktu þrjár veikustu: lestu leiðina fyrst, svo Æfa.', go:{to:'yfirlit'}},
   {m:30, h:'Villubankinn', p:'Röngu svörin úr prófinu eru komin þangað. Lestu leiðina undir skýringunni þegar svar er rangt.', go:{v:'wrong'}},
   {m:10, h:'Hlé', brk:true},
   {m:45, h:'Reikningapróf', p:'15 reikningsdæmi með nýjum tölum á 45 mín.: tímavirði, vextir, skuldabréf, arðgreiðslulíkön, CAPM, NPV og IRR, WACC og beta. Æfir hraðann.', go:{v:'exam', start:'gen'}, exam:true},
   {m:30, h:'Rétta formúlan og gildrurnar', p:'Ein umferð af „Rétta formúlan“ (12 formúlur með algengustu villunum), svo gildrurnar í Leiðum fyrir F3, F4 og F5 (um helmingur prófsins).', go:{to:'leidir?d=2'}},
   {m:10, h:'Hvaða leið? aftur', p:'Önnur umferð. Berðu saman við morguninn.', go:{to:'leidir?d=1'}},
   {m:20, h:'Pakka og sofa', p:'Útprentaða formúlublaðið, Casio fx-350ES PLUS og skilríki. Snemma að sofa: svefn gefur meira en síðasta klukkutíminn.'}]},
  {d:'2026-12-09', h:'Miðvikudagur 9. des.', cal:'Lokaprófið kl. 9:00', note:'Ekkert nýtt efni í dag. Svefn gengur fyrir: stuttur morgunn og bara upphitun.', items:[
   {m:15, h:'Hvaða leið?', p:'Ein umferð til að koma heilanum í gang.', go:{to:'leidir?d=1'}},
   {m:30, h:'Villur á tíma', p:'Aðeins það sem villubankinn segir að sé á tíma.', go:{v:'wrong'}},
   {m:15, h:'Sérvenjur, „Hvaða leið?“ og gildrur á blaðinu', p:'Íslenska leiðin, 360 daga ár, Fisher eða frádráttur, T − 1 í sögulegum gögnum: það sem gleymist helst undir álagi. Á nýja blaðinu eru þau efst á framhlið og aftast á bakhlið.', go:{to:'bladid?a4=nytt'}},
   {m:45, h:'Morgunmatur og á prófstað', p:'Casio-vélin, útprentaða blaðið, skilríki og hlaðin tölva. Mættu tímanlega.', brk:true},
   {at:'09:00', m:180, h:'Lokaprófið', p:'Í hlutum 1 og 2: skrifaðu millistigin niður (k_e, WACC, NPV), því þau smitast áfram. Ef dæmi stendur á sér: prófaðu valkostina og haltu áfram.', exam:true}]}
];

// ---------- prófsnið ----------
const ids = p => ITEMS.filter(it => it.id.startsWith(p + '-')).map(it => it.id);

export default {
  items: ITEMS,
  // spurningar gömlu síðunnar sem vísuðu í glærur, kafla, dæmablöð eða fyrri liði (sjá hag106g-rewrite.js)
  rewrite: REWRITE_106,
  genText: {
    'g-claims': [['samkvæmt staðfestu röðinni í námskeiðinu', 'í hefðbundinni kröfuröð']],
    'g-bond': [['samkvæmt venju námskeiðsins', 'með íslensku leiðinni (hver greiðsla núvirt með árlegu kröfunni)']],
    'g-flat': [[' flötum ársvöxtum', ' flötum ársvöxtum (360 daga ár)'], ['á flötum vöxtum', 'á flötum vöxtum (360 daga ár)']],
    'g-days': [[' daga á ', ' daga (360 daga ár) á '], [' dögum með ', ' dögum (360 daga ár) með '], [' daga. Banki X', ' daga (360 daga ár). Banki X']]
  },
  cases: CASES,
  plan: { eyebrow: '8.–9. des.', title: 'Síðustu tveir dagarnir', intro: 'Lokaprófið er 9. des. kl. 9:00. Einn heill dagur: fullt próf á tíma með nýju hlutunum, veikustu tegundirnar, villubankinn og leiðirnar. Prófdagurinn er bara upphitun. Hakaðu við jafnóðum; næsti liður sést líka á Í dag.', days: PLAN },
  sourceLabels: { old: 'Gömul próf', new: 'Nýjar og hlutar' },
  examFormats: {
    prepend: [
      { id: 'lok', name: 'Eins og lokaprófið', desc: 'Tveir hlutar með sameiginlegum upplýsingum, síðan 21 sjálfstæður kross. Sama snið og 9. des.',
        style: 'inspera', minutes: 180, pick: { by: 'parts', cases: 2, types: ['mc'], quota: { F1: 1, F2: 2, F3: 3, F4: 3, F5: 3, F6: 2, F7: 3, F9: 2, F10: 2 } } },
      { id: 'l20', name: 'Lokapróf 2020', desc: 'Allar 43 spurningarnar í réttri röð; spurningar með fleiri liðum eru klofnar, svo þær verða 50 (eitt stig hver, eins og á prófinu). Engir hlutar með sameiginlegum upplýsingum þá.',
        style: 'inspera', minutes: 180, pick: { by: 'fixed', ids: ids('L20') } },
      { id: 'm26', name: 'Miðannarprófið', desc: 'Prófið 6. okt. í réttri röð og á sama tíma (110 mín.). Spurningu 26 er sleppt því tveir valkostir eru réttir.',
        style: 'inspera', minutes: 110, pick: { by: 'fixed', ids: ids('M26') } },
      { id: 'gen', name: 'Reikningapróf', desc: '15 reikningsdæmi með nýjum tölum: tímavirði, vextir, skuldabréf, arðgreiðslulíkön, CAPM, NPV og IRR, WACC og beta.',
        style: 'inspera', minutes: 45, pick: { by: 'gens', n: 15 } }
    ],
    edit: { blandad: { name: 'Sérsniðið æfingapróf', desc: 'Veldu fyrirlestra, lengd og erfiðleika.' } }
  },
  examInfo: {
    format: 'Krossapróf í Inspera, 40–50 spurningar í þremur hlutum. Í hlutum 1 og 2 eru fyrst gefnar upplýsingar og síðan 10–15 spurningar sem byggja á þeim; hluti 3 eru sjálfstæðar spurningar. Lokað umhverfi.',
    aids: 'Vasareiknir (Casio fx-350ES PLUS) og eitt A4 formúlublað, skrifað báðum megin. Ekki Excel.',
    facts: [
      { value: '9. des.', label: 'lokapróf í Inspera kl. 9:00' },
      { value: '40–50', label: 'krossar í þremur hlutum' },
      { value: 'A4', label: 'eitt formúlublað báðum megin og Casio fx-350ES PLUS' },
      { value: '50%', label: 'af einkunn; þarf að standast' }
    ]
  },
  sheetSections: {
    prepend: [{
      id: 'hag106g-P', n: 'P', title: 'Snið lokaprófsins',
      html: `<section><h2><span class="n">P</span>Snið lokaprófsins</h2><div class="scroll">
<p>Úr fyrirlestri 12 (17. nóv.): krossapróf 9. des., 40–50 krossar í þremur hlutum. Hlutar 1 og 2 byrja á upplýsingum (t.d. sjóðstreymi verkefnis, markaðsgögnum eða sviðsmyndum) og síðan koma 10–15 spurningar sem byggja á þeim. Hluti 3 eru sjálfstæðar spurningar. „Kunna vel allar glærur og kunna mjög vel öll dæmi sem þið hafið séð í áfanganum.“</p>
${tbl(['Fyrirlestur', 'Lokapróf 2020', 'Miðannarpróf 2026'], [['F1 Fjármálaumhverfið', '1', '–'], ['F2 Markaðir og stofnanir', '4', '–'], ['F3 Vextir', '8', '10'], ['F4 Tímavirði', '5', '11'], ['F5 Skuldabréf og hlutabréf', '9', '9'], ['F6 Útboð, viðskipti og afleiður', '5', '–'], ['F7–F8 Ávöxtun og áhætta', '11', '–'], ['F9 Arðsemismat', '4', '–'], ['F10 Fjármagnsskipan', '3', '–']])}
<p class="hint">Fjöldi spurninga (liðir taldir sér). Miðannarprófið náði aðeins yfir F3–F5.</p>
<h3>Kemur aftur og aftur</h3>
<ul><li>EAR og vextir m sinnum á ári; samfelldir vextir (e<sup>rt</sup> og ln(1 + r)).</li><li>Nákvæm Fisher fyrir raunvexti; einfaldur frádráttur fyrir RIKB − RIKS.</li><li>Álagsjafnan r = RR + IP + DRP + MRP + LP: leysa fyrir einn lið.</li><li>Verð skuldabréfs, íslenska leiðin við tvær greiðslur á ári (2020: 1.029,7 kr.).</li><li>Ávöxtun á tímabili og á ári: (1 + R)<sup>1/T</sup> − 1.</li><li>Tveggja þrepa arðgreiðslulíkan; líka með neikvæðum eða engum vexti í síðara þrepi.</li><li>CAPM, WACC eftir skatt og beta safns.</li><li>NPV, IRR á móti WACC, endurgreiðslutími og MIRR.</li><li>Sviðsmyndir: E(R) og σ; safn tveggja eigna og áhrif fylgni.</li><li>Valréttir með kostnaði og gíruð ávöxtun eigin fjár (lán með vöxtum).</li><li>Skilvirkir markaðir: hvaða upplýsingar hver útgáfa útilokar.</li></ul>
<h3>Á prófinu</h3>
<ul><li>Í hlutum 1 og 2 eru spurningarnar tengdar: rangt k<sub>e</sub> smitast í WACC og NPV. Reiknaðu millistigin vandlega og skrifaðu þau niður.</li><li>Valkostirnir eru oft algengar villur: gleymdur skattur, ónúvirt P<sub>n</sub>, einföld deiling í stað (1 + R)<sup>1/T</sup>, dreifni í stað staðalfráviks.</li><li>IRR og n: prófaðu valkostina í stað þess að leysa jöfnuna.</li><li>Ekkert Excel: æfðu útreikningana á Casio-vélinni (ln, e<sup>x</sup>, veldi og brotin veldi).</li></ul>
</div></section>`
    }]
  }
};
