// Myndir sem fylgja dæmunum: klipptar úr annarprófunum í HAG107G (PDF teiknað í 160 dpi). Gamla síðan sleppti
// dæmum sem byggðu á mynd, og þau sem hún tók með sýndu enga mynd. Hér fá þau myndina aftur:
//   FIGS[fag][auðkenni] = mynd sem er sett fyrir ofan spurninguna (sama mynd má fylgja mörgum liðum)
//   EXTRA[fag] = [{ after, items }]: dæmin sem gamla síðan sleppti, á sniði gömlu síðunnar, sett inn á eftir `after`
// Ný auðkenni (A1-10a …) rekast ekki á gömlu auðkennin, svo framvindan helst.

import { body } from '../adapters/mcq.js';
import verdgolf from './ap1-verdgolf.png';
import appelsinur from './ap1-appelsinur.png';
import tekjuband from './ap2-tekjuband.png';
import kostnadur from './ap2-kostnadarferlar.png';
import jafngildi from './ap2-jafngildisferill.png';
import flug from './ap3-flug.png';
import tollur from './ap3-tollur.png';
import auglysingar from './ap3-auglysingar.png';
// teiknaðar hér (SVG) í stað svæða sem var lýst í orðum: tollur, útflutningur, Lorenz-kúrfa
import tollSvaedi from './tollur-svaedi.svg';
import utflSvaedi from './utflutningur-svaedi.svg';
import lorenz from './lorenz.svg';
// HAG103G: myndir úr lokaprófunum 2024–25 og hlutaprófunum, og dæmin sem byggja á þeim (figures/hag103g.js)
import { IMG103, FIGS103, EXTRA103 } from './hag103g.js';

// w, h: stærð myndarinnar í pixlum; hún er sýnd í hálfri stærð (skörp á þéttum skjám) nema dw (breidd) sé gefin
const IMG = {
  verdgolf: { src: verdgolf, w: 960, h: 652, alt: 'Markaður með verðgólfi: framboð, eftirspurn og verðgólf fyrir ofan jafnvægisverðið, svæðin A–I' },
  appelsinur: { src: appelsinur, w: 641, h: 621, alt: 'Eftirspurn eftir appelsínum: verð 50 og magn 90, verð 100 og magn 30' },
  tekjuband: { src: tekjuband, w: 548, h: 662, alt: 'Tekjuband Sæþórs: magn af tyggjói á y-ás og magn af hamborgurum á x-ás' },
  kostnadur: { src: kostnadur, w: 1021, h: 617, alt: 'Kostnaðarferlar: þrír bláir U-laga ferlar sem snerta rauðan feril, svæðin A, B og C' },
  jafngildi: { src: jafngildi, w: 938, h: 595, alt: 'Jafngildisferill fyrir Collab og samlokur: A = (10, 80), B = (20, 50), C = (40, 30)' },
  flug: { src: flug, w: 1048, h: 570, alt: 'Bitafylki Icelandair og Play' },
  tollur: { src: tollur, w: 1004, h: 613, alt: 'Markaður með tolli: innlent framboð og eftirspurn, heimsmarkaðsverð og verð + tollur, svæðin A–I' },
  auglysingar: { src: auglysingar, w: 824, h: 493, alt: 'Bitafylki Vísis og Morgunblaðsins' },
  tollSvaedi: { src: tollSvaedi, w: 960, h: 720, alt: 'Tollur á innflutning: framboð S og eftirspurn D, verðin P_W og P_W + t. A + B undir eftirspurn ofan P_W + t; C á milli verðanna vinstra megin við framboð; D þríhyrningur á milli verðanna hægra megin við framboð; E rétthyrningur yfir innflutningnum með tolli; F þríhyrningur vinstra megin við eftirspurn; G undir P_W ofan framboðs' },
  utflSvaedi: { src: utflSvaedi, w: 960, h: 720, alt: 'Útflutningur: framboð S og eftirspurn D, verðin P_D og P_W. A undir eftirspurn ofan P_W; B á milli P_D og P_W vinstra megin við eftirspurn; C undir P_D ofan framboðs; D þríhyrningur á milli verðanna á milli eftirspurnar og framboðs' },
  lorenz: { src: lorenz, w: 840, h: 700, alt: 'Lorenz-kúrfa (blá) undir 45° línu; svæði A á milli línanna og B undir Lorenz-kúrfunni' }
};

Object.assign(IMG, IMG103);

export const figHTML = k => { const f = IMG[k], w = f.dw || f.w / 2; return `<figure class="qfig"><img src="${f.src}" alt="${f.alt}" width="${Math.round(w)}" height="${Math.round(f.h * w / f.w)}" decoding="async" loading="lazy"></figure>`; };

const FLUG = 'Icelandair og Play ákveða hvort þau fljúga 30 eða 60 sinnum í mánuði til Kaupmannahafnar. Í bitafylkinu er hagnaður Play rauður (neðst til vinstri í hverjum reit) og hagnaður Icelandair blár (efst til hægri).';
const AUGL = 'Vísir og Morgunblaðið ákveða hvort þau auglýsa eða ekki. Í bitafylkinu er hagnaður Vísis neðst til vinstri í hverjum reit (gulur) og hagnaður Morgunblaðsins efst til hægri (blár).';
const TOLL = 'Myndin sýnir markað þar sem settur hefur verið á tollur.';
const KOST = 'Myndin sýnir kostnaðarferla fyrirtækis.';

export const FIGS = {
  hag103g: { d05: 'utflSvaedi', d07: 'tollSvaedi', 'L24-11': 'lorenz', ...FIGS103 },
  hag107g: {
    v02: 'utflSvaedi', v17: 'tollSvaedi',
    'A1-16a': 'appelsinur', 'A1-16b': 'appelsinur',
    'A2-7a': 'tekjuband', 'A2-7b': 'tekjuband', 'A2-7c': 'tekjuband',
    'A1-10a': 'verdgolf', 'A1-10b': 'verdgolf', 'A1-10c': 'verdgolf',
    'A2-11a': 'kostnadur', 'A2-11b': 'kostnadur', 'A2-11c': 'kostnadur',
    'A2-16': 'jafngildi',
    'A3-10a': 'flug', 'A3-10b': 'flug', 'A3-10c': 'flug', 'A3-10d': 'flug',
    'A3-15a': 'tollur', 'A3-15b': 'tollur', 'A3-15c': 'tollur', 'A3-15d': 'tollur', 'A3-15e': 'tollur',
    'A3-19a': 'auglysingar', 'A3-19b': 'auglysingar', 'A3-19c': 'auglysingar'
  }
};

export const EXTRA = {
  hag103g: EXTRA103,
  hag107g: [
    { after: 'A1-9', items: [
      { id: 'A1-10a', t: 'ihl', src: 'Annarpróf 1 #10', pts: 2,
        q: 'Myndin sýnir markað með verðgólfi. Verðgólfið leiðir til:',
        o: ['Umframsamkeppni', 'Niðurgreiðslu', 'Verðlækkunar', 'Umframeftirspurnar', 'Jafnvægishámarks', 'Skatts', 'Skilvirkni', 'Umframframboðs'], a: 7,
        e: 'Verðgólfið er fyrir ofan jafnvægisverðið, svo það er bindandi. Við hærra verð vilja seljendur selja meira (að hægri lóðréttu línunni) en kaupendur kaupa minna (að vinstri línunni): <b>umframframboð</b>.' },
      { id: 'A1-10b', t: 'ihl', src: 'Annarpróf 1 #10', pts: 2,
        q: 'Myndin sýnir markað með verðgólfi. Skapar verðgólfið allratap? Ef svo er, hvaða svæði á myndinni samsvarar allratapinu?',
        o: ['Já, A', 'Já, F+G', 'Nei, verðgólfið er ekki bindandi', 'Já, G', 'Já, C+E', 'Já, B+C', 'Já, B+D', 'Já, F', 'Já, D', 'Já, D+E', 'Já, H', 'Já, B+C+D+E'], a: 9,
        e: 'Selt magn ræðst af eftirspurninni við verðgólfið (vinstri lóðrétta línan). Viðskiptin á milli þess magns og jafnvægismagnsins tapast: þríhyrningurinn milli eftirspurnar og framboðs, <b>D+E</b>. D var hluti af neytendaábatanum og E hluti af framleiðendaábatanum.' },
      { id: 'A1-10c', t: 'ihl', src: 'Annarpróf 1 #10', pts: 2,
        q: 'Myndin sýnir markað með verðgólfi. Hvernig breytist neytendaábatinn við innleiðingu verðgólfsins?',
        o: ['Minnkar um D+E', 'Stækkar um F+G', 'Stækkar um B+D', 'Stækkar um C+E', 'Minnkar um A', 'Minnkar um C+E', 'Stækkar um D+E', 'Hann er óbreyttur þar sem verðgólfið er ekki bindandi', 'Minnkar um B+D', 'Stækkar um A'], a: 8,
        e: '<div class="f">Fyrir: A+B+D (undir eftirspurn, yfir jafnvægisverði)<br>Eftir: A (undir eftirspurn, yfir verðgólfinu)</div>Neytendaábatinn minnkar um <b>B+D</b>: B færist til framleiðenda (hærra verð á því sem enn er keypt) og D verður allratap.' }
    ] },
    { after: 'A2-10', items: [
      { id: 'A2-11a', t: 'kos', src: 'Annarpróf 2 #11', pts: 2,
        q: `${KOST} Hvað tákna bláu ferlarnir?`,
        o: ['Meðalheildarkostnaður til langs tíma', 'Meðalheildarkostnaður til skamms tíma', 'Breytilegur kostnaður til skamms tíma', 'Jaðarkostnaður til skamms tíma', 'Fastur kostnaður til langs tíma'], a: 1,
        e: 'Hver blár ferill er <b>MHK til skamms tíma</b> fyrir eina stærð verksmiðju (fast fjármagn). Til langs tíma má velja stærðina, svo langtímaferillinn liggur undir þeim öllum og snertir hvern þeirra í einum punkti.' },
      { id: 'A2-11b', t: 'kos', src: 'Annarpróf 2 #11', pts: 2,
        q: `${KOST} Ein af eftirfarandi fullyrðingum er rétt. Hver?`,
        o: ['Á svæði B á rauða ferlinum er minnkandi stærðarhagkvæmni', 'Á svæði A á rauða ferlinum er vaxandi stærðarhagkvæmni', 'Á svæði C á rauða ferlinum er vaxandi stærðarhagkvæmni', 'Á svæði B á rauða ferlinum er vaxandi stærðarhagkvæmni', 'Á svæði A á rauða ferlinum er minnkandi stærðarhagkvæmni'], a: 1,
        e: 'Á svæði A <b>lækkar</b> MHK til langs tíma þegar framleiðslan eykst: vaxandi stærðarhagkvæmni. Á B er ferillinn láréttur (föst stærðarhagkvæmni) og á C hækkar hann (minnkandi stærðarhagkvæmni).' },
      { id: 'A2-11c', t: 'kos', src: 'Annarpróf 2 #11', pts: 2,
        q: `${KOST} Hvað táknar rauði ferillinn?`,
        o: ['Meðal fastan kostnað til langs tíma', 'Meðalheildarkostnað til skamms tíma', 'Hagnað til langs tíma', 'Jaðarkostnað til langs tíma', 'Meðalheildarkostnað til langs tíma'], a: 4,
        e: 'Rauði ferillinn liggur undir öllum bláu skammtímaferlunum og snertir þá: hann er <b>MHK til langs tíma</b>, lægsti meðalkostnaður við hvert magn þegar stærð verksmiðjunnar má velja.' }
    ] },
    { after: 'A2-15', items: [
      { id: 'A2-16', t: 'nyt', src: 'Annarpróf 2 #16', ty: 'num', pts: 4,
        q: 'Myndin sýnir jafngildisferil fyrir Collab (y-ás) og samlokur (x-ás). Hvert er staðkvæmdarhlutfallið (MRS) við að færast úr A í B, og úr B í C? Svaraðu með algildi (jákvæðri tölu).',
        p: [{ l: 'MRS úr A í B', a: 3 }, { l: 'MRS úr B í C', a: 1 }],
        e: '<div class="f">A → B: |ΔCollab / Δsamlokur| = |50 − 80| / (20 − 10) = 30 / 10 = 3<br>B → C: |30 − 50| / (40 − 20) = 20 / 20 = 1</div>MRS lækkar eftir því sem neytandinn á fleiri samlokur: hann lætur minna af Collab fyrir hverja viðbótarsamloku (kúptur jafngildisferill).' }
    ] },
    { after: 'A3-9', items: [
      { id: 'A3-10a', t: 'fak', src: 'Annarpróf 3 #10', pts: 2,
        q: `${FLUG} Hefur Play einhverja ríkjandi leikáætlun?`,
        o: ['Já, Q=30', 'Nei', 'Ekki hægt að segja til um það með þeim upplýsingum sem eru gefnar', 'Já, Q=60'], a: 3,
        e: '<div class="f">Ef Icelandair flýgur 60: Play fær 80 með 60 en 50 með 30<br>Ef Icelandair flýgur 30: Play fær 150 með 60 en 100 með 30</div>60 er betra hvað sem Icelandair gerir: ríkjandi leikáætlun <b>Q=60</b>.' },
      { id: 'A3-10b', t: 'fak', src: 'Annarpróf 3 #10', pts: 2,
        q: `${FLUG} Hefur Icelandair einhverja ríkjandi leikáætlun?`,
        o: ['Já, Q=60', 'Nei', 'Ekki hægt að segja til um það út frá þeim upplýsingum sem eru gefnar', 'Já, Q=30'], a: 0,
        e: '<div class="f">Ef Play flýgur 60: Icelandair fær 80 með 60 en 50 með 30<br>Ef Play flýgur 30: Icelandair fær 150 með 60 en 100 með 30</div>Leikurinn er samhverfur: <b>Q=60</b> er ríkjandi hjá Icelandair líka.' },
      { id: 'A3-10c', t: 'fak', src: 'Annarpróf 3 #10', pts: 2,
        q: `${FLUG} Hefur leikurinn Nash-jafnvægi?`,
        o: ['Já, þegar bæði félögin fljúga 60 sinnum', 'Ekki hægt að segja til um það út frá þeim upplýsingum sem eru gefnar', 'Já, þegar bæði félögin fljúga 30 sinnum', 'Nei', 'Já, þegar Play flýgur 30 sinnum og Icelandair 60 sinnum', 'Já, þegar Play flýgur 60 sinnum og Icelandair 30 sinnum'], a: 0,
        e: 'Bæði hafa ríkjandi leikáætlun, 60, svo Nash-jafnvægið er <b>(60, 60)</b> með 80 hvort. Bæði fengju meira við (30, 30), 100 hvort, en hvort um sig græðir á að svíkja í 60 (150): valkreppa fangans.' },
      { id: 'A3-10d', t: 'fak', src: 'Annarpróf 3 #10', pts: 2,
        q: `${FLUG} Ef samráð væri löglegt og fyrirtækin gerðu bindandi samning um jafnmargar ferðir hvort og hámörkuðu samanlagðan hagnað í hverjum mánuði (endurtekinn leikur), hver væri líkleg niðurstaða?`,
        o: ['Ekki hægt að segja til um það út frá þeim upplýsingum sem eru gefnar', 'Play velur Q=30 og Icelandair velur Q=60', 'Bæði fyrirtækin velja Q=60', 'Icelandair velur Q=30 og Play velur Q=60', 'Bæði fyrirtækin velja Q=30'], a: 4,
        e: '<div class="f">Jafnmargar ferðir: (60, 60) gefur 80 + 80 = 160, (30, 30) gefur 100 + 100 = 200</div>Samanlagður hagnaður er mestur þegar <b>bæði velja Q=30</b>. Bindandi samningur tekur burt hvatann til að svíkja.' }
    ] },
    { after: 'A3-14', items: [
      { id: 'A3-15a', t: 'vid', src: 'Annarpróf 3 #15', pts: 2,
        q: `${TOLL} Er landið í innflutningi eða útflutningi?`,
        o: ['Landið flytur út', 'Landið flytur inn', 'Það er ekki hægt að segja til um hvort landið flytur inn eða út'], a: 1,
        e: 'Heimsmarkaðsverðið er <b>undir</b> jafnvægisverðinu innanlands, svo eftirspurt magn er meira en innlent framboð við það verð. Mismunurinn (M₁ᶠ til M₁ᴱ) er fluttur inn. Tollur er lagður á innflutning.' },
      { id: 'A3-15b', t: 'vid', src: 'Annarpróf 3 #15', pts: 2,
        q: `${TOLL} Hver var framleiðendaábatinn fyrir tollinn?`,
        o: ['A+C', 'G+C', 'G', 'A', 'G+D', 'A+B', 'B+D+E+F', 'D', 'B'], a: 2,
        e: 'Fyrir tollinn fá innlendir framleiðendur heimsmarkaðsverðið. Framleiðendaábatinn er svæðið undir því verði og yfir innlenda framboðinu: <b>G</b>. Tollurinn bætir C við, svo eftir tollinn er hann G+C.' },
      { id: 'A3-15c', t: 'vid', src: 'Annarpróf 3 #15', pts: 2,
        q: `${TOLL} Hver er neytendaábatinn eftir tollinn?`,
        o: ['D', 'A+B', 'A+C', 'A', 'A+B+C+D+E+F', 'G+C', 'B', 'G', 'C'], a: 1,
        e: '<div class="f">Fyrir toll: A+B+C+D+E+F (undir eftirspurn, yfir heimsmarkaðsverði)<br>Eftir toll: <b>A+B</b> (undir eftirspurn, yfir verði + tolli)</div>C fer til framleiðenda, E til ríkisins og D+F er allratap.' },
      { id: 'A3-15d', t: 'vid', src: 'Annarpróf 3 #15', pts: 2,
        q: `${TOLL} Hvert er allratapið vegna tollsins?`,
        o: ['D+F', 'G', 'A+B', 'E', 'F', 'C', 'D', 'B', 'B+D+E+F'], a: 0,
        e: '<b>D+F</b>. D: innlend framleiðsla á milli M₁ᶠ og M₂ᶠ kostar meira en að kaupa á heimsmarkaðsverði (óhagkvæm framleiðsla). F: neytendur á milli M₂ᴱ og M₁ᴱ hætta að kaupa þótt greiðsluviljinn sé yfir heimsmarkaðsverðinu.' },
      { id: 'A3-15e', t: 'vid', src: 'Annarpróf 3 #15', pts: 2,
        q: `${TOLL} Hverjar eru tolltekjurnar?`,
        o: ['E', 'D+F', 'G+C', 'F', 'B+D+E+F', 'D', 'A+B', 'A', 'B+E'], a: 0,
        e: 'Tolltekjur = tollur á einingu × innflutt magn eftir tollinn (H, frá M₂ᶠ til M₂ᴱ). Það er rétthyrningurinn <b>E</b> á milli heimsmarkaðsverðsins og verðs + tolls.' }
    ] },
    { after: 'A3-18', items: [
      { id: 'A3-19a', t: 'fak', src: 'Annarpróf 3 #19', pts: 2,
        q: `${AUGL} Hefur Vísir einhverja ríkjandi leikáætlun?`,
        o: ['Já, að auglýsa', 'Það eru ekki nægar upplýsingar í dæminu til að segja til um það', 'Já, að auglýsa ekki', 'Nei'], a: 0,
        e: '<div class="f">Ef Morgunblaðið auglýsir: Vísir fær 90 með auglýsingum en 50 án<br>Ef Morgunblaðið auglýsir ekki: Vísir fær 140 með auglýsingum en 110 án</div>Að <b>auglýsa</b> er betra hvað sem Morgunblaðið gerir.' },
      { id: 'A3-19b', t: 'fak', src: 'Annarpróf 3 #19', pts: 2,
        q: `${AUGL} Hefur Morgunblaðið einhverja ríkjandi leikáætlun?`,
        o: ['Það eru ekki nægar upplýsingar í dæminu til að segja til um það', 'Já, að auglýsa ekki', 'Já, að auglýsa', 'Nei'], a: 2,
        e: '<div class="f">Ef Vísir auglýsir: Morgunblaðið fær 90 með auglýsingum en 50 án<br>Ef Vísir auglýsir ekki: Morgunblaðið fær 140 með auglýsingum en 110 án</div>Leikurinn er samhverfur: að <b>auglýsa</b> er ríkjandi.' },
      { id: 'A3-19c', t: 'fak', src: 'Annarpróf 3 #19', pts: 2,
        q: `${AUGL} Er Nash-jafnvægi í leiknum?`,
        o: ['Já, þegar Vísir auglýsir en Morgunblaðið auglýsir ekki', 'Nei, það er ekki Nash-jafnvægi í leiknum', 'Já, þegar báðir miðlar auglýsa', 'Já, þegar Morgunblaðið auglýsir en Vísir auglýsir ekki', 'Já, þegar báðir miðlar auglýsa ekki', 'Það eru ekki nægar upplýsingar í dæminu til að segja til um það'], a: 2,
        e: 'Bæði hafa ríkjandi leikáætlun, að auglýsa, svo Nash-jafnvægið er að <b>báðir auglýsi</b> (90, 90). Bæði fengju 110 ef hvorugt auglýsti, en hvort um sig græðir á að byrja að auglýsa (140): valkreppa fangans.' }
    ] }
  ]
};

/** Auðkenni dæmanna sem bætast við hér (ekki á gömlu síðunni). */
export const extraIds = id => new Set((EXTRA[id] || []).flatMap(g => g.items.map(q => q.id)));

/** Setur dæmin sem vantaði inn í fagið og myndirnar fyrir ofan spurningarnar. */
const done = new WeakSet();
export function applyFigures(c) {
  if (done.has(c)) return;   // HMR keyrir courses/index.js aftur á sama fagahlutnum
  done.add(c);
  for (const g of EXTRA[c.id] || []) {
    const at = c.items.findIndex(it => it.id === g.after);
    const add = g.items.map(q => ({ id: q.id, topic: q.t, source: q.source || 'old', src: q.src, ...body(q, c.points) }));
    c.items.splice(at < 0 ? c.items.length : at + 1, 0, ...add);
  }
  // mynd dæmis: úr FIGS, eða `fig` á dæmi sem bætist við hér
  const figs = { ...(FIGS[c.id] || {}), ...Object.fromEntries((EXTRA[c.id] || []).flatMap(g => g.items.filter(q => q.fig).map(q => [q.id, q.fig]))) };
  for (const it of c.items) if (figs[it.id]) it.q = figHTML(figs[it.id]) + it.q;
}
