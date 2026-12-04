// HAG103G: myndir og dæmi með myndum, eftir „Skipulagi lokaprófs 2026“ (Canvas, 4. des. 2026).
// Á lokaprófunum 2024 og 2025 fylgdi mynd um þriðjungi spurninganna (18 og 16 af 50): AS-AD, IS-LM, Keynesíski
// krossinn, Solow, Lorenz, lánsfjármarkaður, opið hagkerfi, vinnumarkaður, heimsmarkaðsverð og tollar, Phillips.
// Gamla síðan sleppti myndunum. Hér fá dæmin myndirnar úr prófunum aftur (FIGS), þau sem vantaði eru sett inn
// (L24-9 …, source 'old') og ný dæmi með sömu myndum (M-…) og um efni úr skipulaginu sem vantaði (S-…) bætast við.
// Myndirnar eru teknar beint úr PDF-skjölum prófanna; ppf og beveridge eru teiknaðar hér (SVG).

import asad from './h103-asad.png';
import islm from './h103-islm.png';
import kross from './h103-kross.png';
import solow from './h103-solow.png';
import solowK from './h103-solow-k.png';
import solowS from './h103-solow-s.png';
import lorenzP from './h103-lorenz.png';
import lorenz3 from './h103-lorenz3.png';
import lans from './h103-lans.png';
import opid from './h103-opid.png';
import vinnu from './h103-vinnu.png';
import lagmark from './h103-lagmark.png';
import vinnuAB from './h103-vinnu-ab.png';
import heimsInn from './h103-heims-inn.png';
import heimsUt from './h103-heims-ut.png';
import tollurP from './h103-tollur.png';
import phillips from './h103-phillips.png';
import phillipsV from './h103-phillips-vaent.png';
import phillipsIS from './h103-phillips-is.png';
import ppf from './h103-ppf.svg';
import beveridge from './h103-beveridge.svg';

// w, h: stærð myndarinnar; dw: breiddin sem hún er sýnd í (px)
export const IMG103 = {
  asad: { src: asad, w: 1123, h: 686, dw: 520, alt: 'AS-AD líkan í langtímajafnvægi í punkti A: lóðrétt AS til lengri tíma við náttúrulega framleiðslu, upphallandi AS til skemmri tíma og niðurhallandi AD' },
  islm: { src: islm, w: 910, h: 631, dw: 460, alt: 'IS-LM líkan: niðurhallandi IS og upphallandi LM skerast við vexti i_e og þjóðartekjur Y_e' },
  kross: { src: kross, w: 552, h: 448, dw: 380, alt: 'Keynesíski krossinn: 45° lína og útgjaldalínan C+I+G+(X−M) skerast í jafnvægi; útgjöld á lóðréttum ás, tekjur á láréttum' },
  solow: { src: solow, w: 1002, h: 641, dw: 500, alt: 'Solow-líkan: framleiðsla á mann Y = A·f(K,L), fjárfesting I og afskriftir δK sem fall af fjármagni á mann; jafnvægi þar sem I sker δK' },
  solowK: { src: solowK, w: 1320, h: 880, dw: 480, alt: 'Solow-líkan í jafnvægi: Y/L, I/L og δK/L; I/L sker δK/L við K*, framleiðsla á mann Y*' },
  solowS: { src: solowS, w: 1320, h: 880, dw: 480, alt: 'Solow-líkan: fjárfestingarferlarnir I/L = s₁Y/L og I/L = s₂Y/L; jafnvægi færist úr K* í K** og framleiðsla á mann úr Y* í Y**' },
  lorenzP: { src: lorenzP, w: 1400, h: 840, dw: 480, alt: 'Lorenz-kúrfa (blá) og 45° lína (appelsínugul); við 40% íbúa er uppsafnað hlutfall tekna um 15%' },
  lorenz3: { src: lorenz3, w: 1400, h: 747, dw: 520, alt: 'Þrjár Lorenz-kúrfur: L_A næst 45° línunni, L₀ (núverandi) í miðjunni og L_B fjærst' },
  lans: { src: lans, w: 985, h: 632, dw: 470, alt: 'Lánsfjármarkaður í lokuðu hagkerfi: framboð og eftirspurn lánsfjár skerast við 5% vexti og 1.200 í lánsfé' },
  opid: { src: opid, w: 681, h: 472, dw: 520, alt: 'Líkan af opnu hagkerfi: (a) lánsfjármarkaður, (b) hreint útstreymi fjármagns sem fall af raunvöxtum, (c) gjaldeyrismarkaður með lóðréttu framboði króna (NCO) og niðurhallandi eftirspurn (NX)' },
  vinnu: { src: vinnu, w: 935, h: 629, dw: 450, alt: 'Vinnumarkaður í jafnvægi: framboð og eftirspurn vinnuafls skerast við jafnvægislaun W og jafnvægisatvinnu L' },
  lagmark: { src: lagmark, w: 495, h: 421, dw: 360, alt: 'Vinnumarkaður með bindandi lágmarkslaunum yfir jafnvægislaunum; tveir punktar á lágmarkslaunalínunni við eftirspurn og framboð vinnuafls' },
  vinnuAB: { src: vinnuAB, w: 767, h: 377, dw: 520, alt: 'Tveir vinnumarkaðir í jafnvægi með sama framboð vinnuafls: á markaði A er eftirspurn eftir vinnuafli brött, á markaði B flöt' },
  heimsInn: { src: heimsInn, w: 829, h: 639, dw: 400, alt: 'Markaður með nautakjöt: innlent framboð og eftirspurn; heimsmarkaðsverð er undir innlendu jafnvægisverði' },
  heimsUt: { src: heimsUt, w: 551, h: 427, dw: 380, alt: 'Markaður með innlendu framboði og eftirspurn; heimsmarkaðsverð er yfir innlendu jafnvægisverði' },
  tollurP: { src: tollurP, w: 734, h: 555, dw: 440, alt: 'Innflutningstollur: heimsverð og verð með tolli; A + B undir eftirspurn ofan verðs með tolli, C á milli verðanna vinstra megin við framboð, D þríhyrningur hægra megin við framboð, E rétthyrningur yfir innflutningi, F þríhyrningur vinstra megin við eftirspurn, G undir heimsverði ofan framboðs' },
  phillips: { src: phillips, w: 738, h: 440, dw: 450, alt: 'Phillips-kúrfan: lóðrétt til lengri tíma við náttúrulegt atvinnuleysi og niðurhallandi til skemmri tíma' },
  phillipsV: { src: phillipsV, w: 1354, h: 1072, dw: 460, alt: 'Phillips-kúrfan til lengri tíma (lóðrétt við náttúrulegt atvinnuleysi) og þrjár skammtímakúrfur. π^e = 15%: A, B (15%), C (10%). π^e = 10%: D (15%), E (10%), F (5%). π^e = 5%: G (10%), H (5%), I. B, E og H eru á langtímakúrfunni' },
  phillipsIS: { src: phillipsIS, w: 1400, h: 778, dw: 560, alt: 'Verðbólga og atvinnuleysi á Íslandi 1960–1989: punktaský sem hliðrast upp á mismunandi tímabilum' },
  ppf: { src: ppf, w: 380, h: 350, dw: 380, alt: 'Framleiðslumöguleikajaðar fyrir fisk (tonn) og minjagripi (þús.): B = (60, 80) og C = (80, 60) á jaðrinum, A = (40, 40) innan hans og D = (85, 85) utan hans' },
  beveridge: { src: beveridge, w: 380, h: 340, dw: 380, alt: 'Beveridge-kúrfur: laus störf á lóðréttum ás og atvinnuleysi á láréttum. Á B₁ er X (lítið atvinnuleysi, mörg laus störf) og Y (mikið atvinnuleysi, fá laus störf); B₂ liggur utar' }
};

// myndir við dæmi sem eru til (úr prófunum og nýjar spurningar) og við nýju dæmin hér að neðan
const ON = {
  asad: ['L24-43', 'L24-44', 'L25-43', 'L24-45', 'L25-41', 'L25-42', 'L24-39', 'L25-39', 'L24-40', 'L25-40', 'L25-37',
    'a01', 'a02', 'a05', 'a06', 'a07', 'a09', 'a12', 'a15', 'a16', 'a17', 'h17', 'b03'],
  islm: ['L24-36', 'L24-37', 'L25-35', 'L25-36', 'k05', 'k06', 'k07', 'k08', 'k09', 'k10', 'k11'],
  kross: ['L24-35', 'L25-34', 'k01', 'k02', 'k03', 'k14'],
  solow: ['L25-8', 'L24-7', 'x01', 'x02', 'x06', 'x07'],
  solowK: ['H26-4'], solowS: ['H26-5'],
  lorenzP: ['L25-9'], lorenz3: ['H26-6'],
  lans: ['L24-20', 'L25-16', 'H26-11', 's07', 's08', 's11'],
  opid: ['L24-31', 'L25-28', 'L25-29', 'o16', 'o17', 'o18'],
  vinnu: ['L24-14', 'H25-8', 'H26-9', 'v13', 'v14'],
  phillips: ['L24-48', 'L25-45', 'f03', 'f04', 'f17'],
  phillipsIS: ['L24-49'],
  beveridge: ['v07'],
  ppf: ['g02', 'g03']
};
export const FIGS103 = Object.fromEntries(Object.entries(ON).flatMap(([k, ids]) => ids.map(id => [id, k])));

// ---------- dæmi úr prófunum sem vantaði (gamla síðan sleppti þeim því myndina eða formúluna vantaði) ----------
const FROM_EXAMS = [
  { after: 'H26-5', items: [
    { id: 'L25-6', t: 'vox', src: 'L25 #6',
      q: 'Framleiðslufalli hagkerfis er lýst með Cobb-Douglas-fallinu Y = A·L<sup>0,5</sup>·K<sup>0,5</sup>. Hver er framleiðsla á mann (Y/L) ef A = 10, K = 20 og L = 5?',
      o: ['50', '3,5', '7', '20', '15'], a: 3,
      e: '<div class="f">Y/L = A·(K/L)<sup>0,5</sup> = 10·(20/5)<sup>0,5</sup> = 10·2 = 20</div>Eða: Y = 10·√(5·20) = 10·10 = 100 og Y/L = 100/5 = 20.' },
    { id: 'L25-7', t: 'vox', src: 'L25 #7',
      q: 'Y = A·L<sup>0,5</sup>·K<sup>0,5</sup>. Fjármagn afskrifast um 20% á ári (δ = 0,2) og sparnaðarhlutfallið er 50% (s = 0,5). Í langtímajafnvægi gildir K<sub>t+1</sub> − K<sub>t</sub> = sY<sub>t</sub> − δK<sub>t</sub> = 0. Hvert er fjármagn á mann (K/L) í jafnvægi ef A = 10?',
      o: ['750', '250', '625', '500', '100'], a: 2,
      e: '<div class="f">sY = δK ⇒ s·A·(K/L)<sup>0,5</sup> = δ·(K/L) ⇒ (K/L)<sup>0,5</sup> = sA/δ = 0,5·10/0,2 = 25 ⇒ K/L = 625</div>' },
    { id: 'L24-9', t: 'vox', src: 'L24 #9',
      q: 'Y = A·L<sup>0,5</sup>·K<sup>0,5</sup>. Fjármagn afskrifast um 5% á ári (δ = 0,05) og sparnaðarhlutfallið er 30% (s = 0,3). Í langtímajafnvægi gildir sY = δK. Hvert er fjármagn á mann (K/L) í jafnvægi ef A = 10?',
      o: ['3.900', '3.600', '3.200', '4.600', '4.200'], a: 1,
      e: '<div class="f">(K/L)<sup>0,5</sup> = sA/δ = 0,3·10/0,05 = 60 ⇒ K/L = 3.600</div>' },
    { id: 'H25-4', t: 'vox', src: 'H25 #4',
      q: 'Y = A·L<sup>0,5</sup>·K<sup>0,5</sup>. Fjármagn afskrifast um 10% á ári (δ = 0,1) og sparnaðarhlutfallið er 30% (s = 0,3). Í langtímajafnvægi gildir sY = δK. Hvert er fjármagn á mann (K/L) í jafnvægi ef A = 5?',
      o: ['250', '275', '325', '200', '225'], a: 4,
      e: '<div class="f">(K/L)<sup>0,5</sup> = sA/δ = 0,3·5/0,1 = 15 ⇒ K/L = 225</div>' }
  ] },
  { after: 'H26-9', items: [
    { id: 'L25-13', t: 'vin', src: 'L25 #13',
      q: 'Hvert eftirtalinna lýsir því hvernig reikna má atvinnuþátttöku?',
      o: ['Mannfjöldi / fjöldi atvinnulausra', 'Vinnuafl / mannfjöldi', 'Fjöldi atvinnulausra / vinnuafl', 'Fjöldi atvinnulausra / mannfjöldi', 'Fjöldi atvinnulausra / fjöldi starfandi'], a: 1,
      e: '<div class="f">Atvinnuþátttaka = vinnuafl / mannfjöldi á vinnualdri &nbsp;·&nbsp; atvinnuleysi = atvinnulausir / vinnuafl</div>Vinnuafl = starfandi + atvinnulausir (þeir sem leita að vinnu).' },
    { id: 'L24-17', t: 'vin', src: 'L24 #17', fig: 'lagmark',
      q: 'Myndin sýnir vinnumarkað þar sem lágmarkslaun eru lögbundin. Stjórnvöld íhuga að afnema lágmarkslaunin. Hvaða áhrif hefði það á laun og fjölda starfa?',
      o: ['Fjöldi starfa myndi aukast og laun myndu lækka', 'Fjöldi starfa myndi aukast og laun myndu hækka', 'Fjöldi starfa myndi dragast saman og laun myndu hækka', 'Fjöldi starfa myndi dragast saman og laun myndu lækka', 'Afnám lágmarkslauna hefur engin áhrif því lágmarkslaunin eru ekki bindandi'], a: 0,
      e: 'Lágmarkslaunin eru yfir jafnvægislaununum, svo þau eru bindandi: fjöldi starfa ræðst af eftirspurninni við lágmarkslaunin (vinstri punkturinn). Án þeirra fara laun niður í <b>jafnvægislaun</b> og fyrirtæki ráða fleiri, upp í jafnvægisatvinnu.' },
    { id: 'H25-11', t: 'vin', src: 'H25 #11', fig: 'vinnuAB',
      q: 'Myndin sýnir tvo vinnumarkaði í jafnvægi með fulla atvinnu. Nú eru sett á bindandi lágmarkslaun. Hver eru áhrifin á vinnumarkaði A og B?',
      o: ['Setning lágmarkslauna hefur engin áhrif á markaði A', 'Atvinnuleysi verður jafn mikið á mörkuðum A og B því framboð vinnuafls er það sama', 'Atvinnuleysi verður meira á markaði A því verðteygni eftirspurnar er meiri', 'Setning lágmarkslauna hefur engin áhrif á markaði B', 'Atvinnuleysi verður meira á markaði B því verðteygni eftirspurnar er meiri'], a: 4,
      e: 'Á markaði B er eftirspurnin eftir vinnuafli flöt, þ.e. <b>teygin</b>: við sömu launahækkun fækkar störfum miklu meira en á markaði A, þar sem eftirspurnin er brött (óteygin). Framboðið er það sama, svo atvinnuleysið (framboð − eftirspurn við lágmarkslaunin) verður meira á markaði B.' }
  ] },
  { after: 'H26-17', items: [
    { id: 'L24-33', t: 'vid', src: 'L24 #33', fig: 'heimsInn',
      q: 'Myndin sýnir markað með nautakjöt: innlent framboð, innlenda eftirspurn og heimsmarkaðsverð. Hingað til hafa alþjóðaviðskipti með nautakjöt ekki verið leyfð en nú er bæði innflutningur og útflutningur leyfður. Mun landið flytja inn eða út, og hvernig breytist ábati neytenda og framleiðenda?',
      o: ['Opnunin hefur engin áhrif; landið flytur hvorki inn né út', 'Landið flytur út; ábati neytenda eykst en ábati framleiðenda dregst saman', 'Landið flytur inn; ábati neytenda dregst saman en ábati framleiðenda eykst', 'Landið flytur inn; ábati neytenda eykst en ábati framleiðenda dregst saman', 'Landið flytur út; ábati neytenda dregst saman en ábati framleiðenda eykst'], a: 3,
      e: 'Heimsmarkaðsverðið er <b>undir</b> innlenda jafnvægisverðinu, svo verðið innanlands lækkar og landið <b>flytur inn</b>. Neytendur kaupa meira á lægra verði (ábati eykst), innlendir framleiðendur selja minna á lægra verði (ábati minnkar). Heildarábati eykst.' },
    { id: 'L25-25', t: 'vid', src: 'L25 #25', fig: 'heimsUt',
      q: 'Myndin sýnir markað með nautakjöt: innlent framboð, innlenda eftirspurn og heimsmarkaðsverð. Hingað til hafa alþjóðaviðskipti verið bönnuð en nú er bæði innflutningur og útflutningur leyfður. Mun landið flytja inn eða út, og hvernig breytist ábati neytenda og framleiðenda?',
      o: ['Landið flytur inn; ábati neytenda dregst saman en ábati framleiðenda eykst', 'Opnunin hefur engin áhrif; landið flytur hvorki inn né út', 'Landið flytur inn; ábati neytenda eykst en ábati framleiðenda dregst saman', 'Landið flytur út; ábati neytenda eykst en ábati framleiðenda dregst saman', 'Landið flytur út; ábati neytenda dregst saman en ábati framleiðenda eykst'], a: 4,
      e: 'Heimsmarkaðsverðið er <b>yfir</b> innlenda jafnvægisverðinu, svo verðið innanlands hækkar og landið <b>flytur út</b>. Neytendur borga meira og kaupa minna (ábati minnkar), framleiðendur fá hærra verð og selja meira (ábati eykst meira en neytendur tapa).' },
    { id: 'H26-18', t: 'vid', src: 'H26 #18', fig: 'heimsUt',
      q: 'Myndin sýnir markað með kaffi: innlent framboð, innlenda eftirspurn og heimsmarkaðsverð. Hingað til hafa alþjóðaviðskipti með kaffi ekki verið leyfð en nú er bæði innflutningur og útflutningur leyfður. Mun landið flytja inn eða út, og hvernig breytist ábatinn?',
      o: ['Landið flytur út; ábati neytenda dregst saman en ábati framleiðenda eykst', 'Landið flytur inn; ábati neytenda eykst en ábati framleiðenda dregst saman', 'Landið flytur út; ábati bæði neytenda og framleiðenda eykst', 'Landið flytur inn; ábati neytenda dregst saman en ábati framleiðenda eykst', 'Opnunin hefur engin áhrif'], a: 0,
      e: 'Heimsmarkaðsverðið er yfir innlenda jafnvægisverðinu: verðið hækkar og landið <b>flytur út</b>. Neytendur tapa, framleiðendur græða meira en það, svo heildarábati eykst.' },
    { id: 'L25-26', t: 'vid', src: 'L25 #26', fig: 'tollurP',
      q: 'Meðfylgjandi mynd sýnir áhrif innflutningstolls. Hver var ábati framleiðenda áður en tollurinn var settur á og hver er hann eftir það?',
      o: ['Fyrir toll: G + C + A. Eftir toll: G', 'Fyrir toll: G. Eftir toll: G + C', 'Fyrir toll: G. Eftir toll: G + C + D + E + F', 'Fyrir toll: G. Eftir toll: G + C + E', 'Fyrir toll: G + C. Eftir toll: G + C + D + E + F'], a: 1,
      e: 'Ábati framleiðenda er svæðið <b>undir verðinu og ofan framboðsferilsins</b>. Fyrir toll er verðið heimsverð: G. Með tolli hækkar verðið í heimsverð + tollur og ábatinn verður <b>G + C</b>. D er allratap (dýrari innlend framleiðsla) og E tolltekjur ríkisins.' }
  ] },
  { after: 'L24-49', items: [
    { id: 'L25-47', t: 'phi', src: 'L25 #47', fig: 'phillipsV',
      q: 'Myndin sýnir Phillips-kúrfuna til lengri og skemmri tíma miðað við mismunandi verðbólguvæntingar (π<sup>e</sup>). Verðbólguvæntingar eru 10% því verðbólga hefur verið 10% undanfarið. Nú kemur í ljós að verðbólgan er 5% en ekki 10% eins og fólk bjóst við. Með tímanum aðlagar fólk væntingar sínar að nýju verðbólgunni. Hvaða tilfærsla eftir skammtíma- og langtíma Phillips-kúrfunni á við?',
      o: ['E → H → E', 'E → F → E', 'H → G → E', 'E → F → H', 'F → E → H'], a: 3,
      e: 'Hagkerfið byrjar í <b>E</b> (10% verðbólga, væntingar 10%, náttúrulegt atvinnuleysi). Óvænt minni verðbólga færir það niður eftir skammtímakúrfunni fyrir π<sup>e</sup> = 10%, í <b>F</b>: 5% verðbólga en atvinnuleysi yfir náttúrulegu. Þegar væntingar lækka í 5% hliðrast skammtímakúrfan niður og hagkerfið fer í <b>H</b> á langtímakúrfunni.' }
  ] }
];

// ---------- ný dæmi með sömu myndum og á prófunum ----------
const AS = 'Meðfylgjandi mynd sýnir hagkerfið í langtímajafnvægi í punkti A.';
const NEW_FIGS = [
  { after: 'a17', items: [
    { id: 'M-ad1', t: 'hag', fig: 'asad', q: `${AS} Seðlabankinn lækkar stýrivexti mikið og ekkert annað breytist. Hvað gerist til skamms tíma (1) og langs tíma (2)?`,
      o: ['1. AD hliðrast til hægri: verðlag hækkar og framleiðsla fer yfir framleiðslugetu. 2. Laun og væntingar hækka, SRAS hliðrast til vinstri og framleiðsla fer aftur í framleiðslugetu við hærra verðlag',
        '1. AD hliðrast til hægri. 2. LRAS hliðrast til hægri svo framleiðsla helst varanlega meiri',
        '1. SRAS hliðrast til hægri: verðlag lækkar. 2. Ekkert breytist frekar',
        '1. AD hliðrast til vinstri: verðlag og framleiðsla lækka. 2. SRAS hliðrast til hægri',
        'Engin áhrif, því peningar eru hlutlausir líka til skamms tíma'], a: 0,
      e: 'Lægri vextir auka fjárfestingu og neyslu (og veikja gengið): <b>AD hliðrast til hægri</b>. Til skamms tíma hækkar verðlag og framleiðsla fer yfir framleiðslugetu (jákvæð framleiðsluspenna). Þá hækka laun og verðbólguvæntingar, <b>SRAS hliðrast til vinstri</b> og hagkerfið endar á LRAS við hærra verðlag. Til langs tíma breytist aðeins verðlagið.' },
    { id: 'M-ad2', t: 'asd', fig: 'asad', q: `${AS} Heimilin verða svartsýn og draga úr neyslu. Stjórnvöld og seðlabanki aðhafast ekkert. Hvað gerist til skamms tíma (1) og langs tíma (2)?`,
      o: ['1. AD hliðrast til vinstri: framleiðsla dregst saman og verðlag lækkar. 2. Laun og vænt verðlag lækka, SRAS hliðrast til hægri og framleiðsla fer aftur í framleiðslugetu við lægra verðlag',
        '1. AD hliðrast til vinstri. 2. AD hliðrast sjálfkrafa aftur til hægri og verðlag fer í upphaflegt horf',
        '1. SRAS hliðrast til vinstri: framleiðsla minnkar og verðlag hækkar. 2. SRAS fer aftur til hægri',
        '1. LRAS hliðrast til vinstri. 2. Framleiðslugeta verður varanlega minni',
        '1. AD hliðrast til hægri því sparnaður eykst og vextir lækka. 2. SRAS hliðrast til vinstri'], a: 0,
      e: 'Minni neysla dregur úr heildareftirspurn: <b>AD til vinstri</b>, framleiðsla fer niður fyrir framleiðslugetu og atvinnuleysi eykst. Án inngrips leiðréttir hagkerfið sig hægt: laun og vænt verðlag lækka, <b>SRAS hliðrast til hægri</b> og hagkerfið endar á LRAS við lægra verðlag.' },
    { id: 'M-ad3', t: 'frb', fig: 'asad', q: `${AS} Ný tækni eykur framleiðni varanlega í öllum greinum. Hvað gerist samkvæmt AS-AD líkaninu?`,
      o: ['LRAS og SRAS hliðrast til hægri: framleiðsla eykst varanlega og verðlag lækkar (að öðru óbreyttu)',
        'Aðeins SRAS hliðrast til hægri; til lengri tíma fer framleiðsla aftur í fyrri framleiðslugetu',
        'AD hliðrast til hægri: verðlag og framleiðsla hækka',
        'LRAS hliðrast til vinstri og verðlag hækkar',
        'Engin áhrif, því framleiðslugeta ræðst eingöngu af vinnuafli'], a: 0,
      e: 'Framleiðslugeta ræðst af vinnuafli, fjármagni, náttúruauðlindum og tækniþekkingu. Varanleg tækniframför eykur náttúrulega framleiðslu: <b>LRAS hliðrast til hægri</b>, og SRAS með. Við óbreytta AD lækkar verðlagið og framleiðslan er varanlega meiri.' },
    { id: 'M-ad4', t: 'hag', fig: 'asad', q: `${AS} Olíuverð hækkar tímabundið (framboðsskellur). Seðlabankinn eykur peningamagn til að verja atvinnu. Hver er niðurstaðan?`,
      o: ['SRAS hliðrast til vinstri og AD til hægri: framleiðsla fer aftur í framleiðslugetu en verðlag verður varanlega hærra',
        'SRAS hliðrast til vinstri og AD til vinstri: verðlag fer í upphaflegt horf en framleiðsla minnkar enn meira',
        'Aðeins SRAS hliðrast, því seðlabankinn getur ekki haft áhrif á AD',
        'LRAS hliðrast til vinstri og verðlag lækkar',
        'SRAS og AD hliðrast báðar til hægri: framleiðsla eykst langt umfram framleiðslugetu'], a: 0,
      e: 'Framboðsskellurinn hliðrar SRAS til vinstri (kreppuverðbólga). Með því að <b>auka peningamagn hliðrar seðlabankinn AD til hægri</b>: framleiðsla og atvinna fara aftur á fyrra stig, en á kostnað varanlega hærra verðlags. Hinn kosturinn, að hækka vexti (AD til vinstri), heldur verðlagi niðri en dýpkar samdráttinn.' },
    { id: 'M-ad5', t: 'asd', fig: 'asad', q: `${AS} Gengi krónunnar veikist mikið af ástæðum sem tengjast ekki innlendu verðlagi, og íslenskar vörur verða ódýrari erlendis. Hvað gerist til skamms tíma?`,
      o: ['Hreinn útflutningur eykst og AD hliðrast til hægri: framleiðsla og verðlag hækka',
        'AD hliðrast til vinstri: framleiðsla og verðlag lækka',
        'LRAS hliðrast til hægri',
        'Hreyfing niður eftir AD-kúrfunni, ekki hliðrun',
        'SRAS hliðrast til hægri: verðlag lækkar'], a: 0,
      e: 'Veikara gengi eykur útflutning og dregur úr innflutningi við hvert verðlag, svo NX eykst og <b>AD hliðrast til hægri</b>. Gengisáhrifin sem skýra <i>halla</i> AD stafa af breytingum á innlendu verðlagi; hér breytist gengið af öðrum ástæðum, svo kúrfan hliðrast.' },
    { id: 'M-ad6', t: 'asd', fig: 'asad', q: `${AS} Stéttarfélög semja um miklar launahækkanir því fólk býst við aukinni verðbólgu. Hvað gerist til skamms tíma?`,
      o: ['SRAS hliðrast til vinstri: verðlag hækkar og framleiðsla dregst saman',
        'AD hliðrast til hægri: verðlag og framleiðsla hækka',
        'LRAS hliðrast til vinstri: framleiðslugeta minnkar varanlega',
        'SRAS hliðrast til hægri: verðlag lækkar',
        'Engin áhrif, því laun eru nafnstærð'], a: 0,
      e: 'Hærra vænt verðlag og laun auka kostnað fyrirtækja við hvert verðlag: <b>SRAS hliðrast til vinstri</b>. Verðlag hækkar og framleiðsla dregst saman. LRAS breytist ekki, því framleiðslugeta ræðst af raunstærðum.' },
    { id: 'M-ad7', t: 'asd', fig: 'asad', q: `${AS} Hlutabréfa- og fasteignaverð lækkar mikið og heimilin finna að þau eru fátækari. Hvað gerist samkvæmt líkaninu?`,
      o: ['Neysla dregst saman (auðsáhrif) og AD hliðrast til vinstri: framleiðsla og verðlag lækka til skamms tíma',
        'Hreyfing upp eftir AD-kúrfunni',
        'SRAS hliðrast til vinstri',
        'AD hliðrast til hægri því heimilin spara minna',
        'LRAS hliðrast til vinstri'], a: 0,
      e: 'Lægra eignaverð dregur úr auði heimila og þar með neyslu við hvert verðlag: <b>AD hliðrast til vinstri</b>. Þetta er hliðrun, ekki hreyfing eftir kúrfunni, því það var ekki verðlagið sjálft sem breyttist fyrst.' },
    { id: 'M-ad8', t: 'hag', fig: 'asad', q: `${AS} Útflutningur dregst skyndilega saman og AD hliðrast til vinstri. Hvaða hlutverki gegna sjálfvirkir sveiflujafnarar, t.d. atvinnuleysisbætur og tekjuskattur?`,
      o: ['Þeir draga úr hliðrun AD: skatttekjur lækka og bætur hækka sjálfkrafa, svo ráðstöfunartekjur og neysla dragast minna saman',
        'Þeir hliðra LRAS til hægri',
        'Þeir auka sveifluna, því ríkið þarf að skera niður þegar tekjur þess lækka',
        'Þeir virka aðeins ef Alþingi samþykkir ný lög',
        'Þeir hliðra SRAS til hægri svo verðlag lækki'], a: 0,
      e: 'Sjálfvirkir sveiflujafnarar virka án nýrra ákvarðana: í niðursveiflu <b>lækka skatttekjur og útgjöld til atvinnuleysisbóta hækka</b>, svo ráðstöfunartekjur falla minna en framleiðslan. AD hliðrast því minna til vinstri og niðursveiflan verður mildari.' },
    { id: 'M-ad9', t: 'hag', fig: 'asad', q: `${AS} Árið 2020 draga samkomutakmarkanir úr eftirspurn og trufla framleiðslu á sama tíma. Hvað er víst samkvæmt AS-AD líkaninu?`,
      o: ['AD og SRAS hliðrast báðar til vinstri: framleiðsla dregst saman, en áhrifin á verðlag eru óviss',
        'AD og SRAS hliðrast báðar til vinstri: verðlag lækkar örugglega',
        'Aðeins LRAS hliðrast og framleiðslugeta minnkar varanlega',
        'AD hliðrast til hægri vegna mótvægisaðgerða og framleiðsla eykst',
        'Verðlag hækkar örugglega en framleiðsla er óbreytt'], a: 0,
      e: 'Minni eftirspurn: <b>AD til vinstri</b> (verðlag ↓, framleiðsla ↓). Framboðstruflanir: <b>SRAS til vinstri</b> (verðlag ↑, framleiðsla ↓). Framleiðslan minnkar í báðum tilvikum, en verðlagsáhrifin vega hvort annað upp, svo stefnan ræðst af því hvor hliðrunin er stærri.' },
    { id: 'M-ad10', t: 'hag', fig: 'asad', q: `${AS} Ríkið hækkar skatta og sker niður útgjöld til að draga úr halla. Hvað gerist til skamms tíma?`,
      o: ['AD hliðrast til vinstri: framleiðsla dregst saman og verðlag lækkar',
        'AD hliðrast til hægri vegna lægri vaxta',
        'SRAS hliðrast til hægri',
        'LRAS hliðrast til vinstri',
        'Engin áhrif, því sparnaður ríkisins eykst jafn mikið'], a: 0,
      e: 'Hærri skattar draga úr ráðstöfunartekjum og neyslu og minni útgjöld draga beint úr G: <b>AD til vinstri</b>. Lægri vextir (minni ruðningsáhrif) geta til lengri tíma aukið fjárfestingu, en til skamms tíma ráða beinu áhrifin á eftirspurn.' },
    { id: 'M-ad11', t: 'hag', fig: 'asad', q: `${AS} Verðbólga er yfir markmiði og seðlabankinn hækkar stýrivexti. Hvað gerist til skamms tíma samkvæmt líkaninu?`,
      o: ['Fjárfesting og neysla dragast saman og AD hliðrast til vinstri: verðbólga hjaðnar og framleiðsla dregst saman',
        'SRAS hliðrast til vinstri: verðlag hækkar',
        'AD hliðrast til hægri því sparnaður eykst',
        'LRAS hliðrast til hægri',
        'Framleiðsla eykst og verðlag lækkar'], a: 0,
      e: 'Hærri vextir gera lántöku dýrari og sparnað ábatasamari (og styrkja gengið), svo C, I og NX dragast saman: <b>AD til vinstri</b>. Fórnarkostnaðurinn er minni framleiðsla og meira atvinnuleysi til skamms tíma.' },
    { id: 'M-ad12', t: 'asd', fig: 'asad', q: 'Á myndinni er langtímajafnvægið í A. Gerum ráð fyrir að hagkerfið sé statt hægra megin við LRAS (framleiðsla yfir framleiðslugetu). Hvað þýðir það og hvað gerist án inngrips?',
      o: ['Jákvæð framleiðsluspenna: atvinnuleysi er undir náttúrulegu, laun hækka og SRAS hliðrast til vinstri þar til framleiðsla er aftur við framleiðslugetu',
        'Slaki í hagkerfinu: laun lækka og SRAS hliðrast til hægri',
        'LRAS hliðrast til hægri svo nýja framleiðslan verður varanleg',
        'AD hliðrast sjálfkrafa til hægri',
        'Ekkert gerist, því þetta er langtímajafnvægi'], a: 0,
      e: 'Hægra megin við LRAS er framleiðsla meiri en framleiðslugeta: <b>jákvæð framleiðsluspenna</b>. Vinnumarkaðurinn er þaninn, laun og vænt verðlag hækka og <b>SRAS hliðrast til vinstri</b> þar til hagkerfið er aftur á LRAS, við hærra verðlag.' }
  ] },
  { after: 'k14', items: [
    { id: 'M-is1', t: 'key', fig: 'islm', q: 'Myndin sýnir IS-LM líkanið í jafnvægi. Ríkið lækkar tekjuskatt. Hverjar eru afleiðingarnar?',
      o: ['IS-kúrfan hliðrast til hægri: vextir hækka og framleiðsla eykst', 'LM-kúrfan hliðrast til hægri: vextir lækka og framleiðsla eykst', 'IS-kúrfan hliðrast til vinstri: vextir og framleiðsla lækka', 'LM-kúrfan hliðrast til vinstri: vextir hækka og framleiðsla minnkar', 'Engin áhrif, því skattalækkunin er öll spöruð'], a: 0,
      e: 'Skattalækkun eykur ráðstöfunartekjur og neyslu við hverja vexti: <b>IS til hægri</b>. Meiri tekjur auka peningaeftirspurn, svo vextir hækka eftir LM og ryðja hluta fjárfestingar burt. Framleiðsla eykst, en minna en margfaldarinn einn segði til um.' },
    { id: 'M-is2', t: 'key', fig: 'islm', q: 'Myndin sýnir IS-LM líkanið í jafnvægi. Fólk vill eiga meira reiðufé við sömu tekjur og vexti (peningaeftirspurn eykst) en seðlabankinn heldur peningamagni óbreyttu. Hvað gerist?',
      o: ['LM-kúrfan hliðrast til vinstri (upp): vextir hækka og framleiðsla dregst saman', 'LM-kúrfan hliðrast til hægri: vextir lækka og framleiðsla eykst', 'IS-kúrfan hliðrast til hægri: vextir og framleiðsla hækka', 'IS-kúrfan hliðrast til vinstri: vextir lækka', 'Engin áhrif, því peningamagn er óbreytt'], a: 0,
      e: 'LM sýnir jafnvægi á peningamarkaði. Ef peningaeftirspurn eykst við gefnar tekjur þurfa vextir að vera hærri til að markaðurinn sé í jafnvægi: <b>LM til vinstri</b>. Hærri vextir draga úr fjárfestingu svo framleiðsla minnkar.' },
    { id: 'M-is3', t: 'key', fig: 'islm', q: 'Myndin sýnir IS-LM líkanið í jafnvægi. Fyrirtæki verða bjartsýnni og vilja fjárfesta meira við hverja vexti. Seðlabankinn vill halda vöxtunum óbreyttum. Hvað þarf hann að gera og hver verður niðurstaðan?',
      o: ['Auka peningamagn (LM til hægri) svo vextir haldist óbreyttir; framleiðsla eykst meira en ef peningamagn væri óbreytt', 'Draga úr peningamagni (LM til vinstri); framleiðsla helst óbreytt', 'Ekkert, því hliðrun IS hefur ekki áhrif á vexti', 'Auka peningamagn; framleiðsla minnkar', 'Hækka skatta svo IS fari aftur til vinstri'], a: 0,
      e: 'Bjartsýni eykur fjárfestingu: IS til hægri, sem myndi hækka vexti. Til að halda vöxtunum föstum eykur seðlabankinn peningamagn: <b>LM til hægri</b>. Þá verða engin ruðningsáhrif og framleiðsla eykst um fullan margfaldara.' },
    { id: 'M-kr1', t: 'key', fig: 'kross', q: 'Myndin sýnir Keynesíska krossinn í jafnvægi. Jaðarneysluhneigð er 0,75. Ríkið eykur útgjöld um 10 ma.kr. Hve mikið eykst jafnvægisframleiðslan?',
      o: ['40 ma.kr.', '10 ma.kr.', '7,5 ma.kr.', '13,3 ma.kr.', '30 ma.kr.'], a: 0,
      e: '<div class="f">Margfaldari = 1/(1 − MPC) = 1/(1 − 0,75) = 4 &nbsp;⇒&nbsp; ΔY = 4 · 10 = 40</div>Útgjaldalínan C+I+G+(X−M) hliðrast upp um 10. Nýtt jafnvægi er þar sem hún sker 45° línuna, 40 ma.kr. hægra megin við það gamla.' },
    { id: 'M-kr2', t: 'key', fig: 'kross', q: 'Í Keynesíska krossinum á myndinni: hvað sýnir halli útgjaldalínunnar C+I+G+(X−M)?',
      o: ['Jaðarneysluhneigðina (MPC): hve mikið af hverri viðbótarkrónu tekna fer í neyslu', 'Margfaldarann', 'Vextina', 'Sparnaðarhlutfallið, sem er alltaf 1', 'Hallinn er alltaf 45° eins og hjálparlínunnar'], a: 0,
      e: 'Í einfaldasta líkaninu eru I, G og NX óháð tekjum, svo útgjöldin aukast aðeins í gegnum neysluna: halli línunnar er <b>MPC</b> (< 1), og því sker hún 45° línuna. Því brattari sem línan er, því stærri er margfaldarinn 1/(1 − MPC).' },
    { id: 'M-kr3', t: 'key', fig: 'kross', q: 'Í Keynesíska krossinum á myndinni dregst útflutningur saman um 20 ma.kr. Jaðarneysluhneigð er 0,5. Hvað gerist?',
      o: ['Útgjaldalínan hliðrast niður um 20 og framleiðsla dregst saman um 40 ma.kr.', 'Útgjaldalínan hliðrast niður og framleiðsla dregst saman um 20 ma.kr.', '45° línan hliðrast niður', 'Framleiðsla dregst saman um 10 ma.kr.', 'Engin áhrif, því innflutningur minnkar jafn mikið'], a: 0,
      e: '<div class="f">ΔY = ΔNX / (1 − MPC) = −20 / 0,5 = −40</div>Minni útflutningur lækkar útgjöld við hverjar tekjur, svo línan færist niður. Tekjutapið dregur úr neyslu, sem dregur aftur úr tekjum: <b>margfeldisáhrif</b>.' }
  ] },
  { after: 'x07', items: [
    { id: 'M-so1', t: 'vox', fig: 'solow', q: 'Myndin sýnir hagkerfi í jafnvægi samkvæmt Solow-líkaninu. Stríð eyðileggur hluta fjármagnsins, en vinnuafl, tækni (A) og sparnaðarhlutfall eru óbreytt. Hvað gerist?',
      o: ['Fjármagn á mann fer niður fyrir jafnvægið; fjárfesting verður meiri en afskriftir og hagkerfið vex hratt aftur í sama jafnvægi', 'Hagkerfið helst varanlega með minna fjármagn á mann', 'Jafnvægið færist til hægri því endurreisn eykur fjárfestingu', 'A lækkar og framleiðsla verður varanlega minni', 'Engin áhrif, því fjármagn hefur minnkandi jaðarafurð'], a: 0,
      e: 'Með minna K/L er fjárfestingin I meiri en afskriftirnar δK, svo fjármagn á mann vex aftur að <b>sama jafnvægi</b> og hagvöxtur er tímabundið mikill. Annað gildir ef A lækkar (sbr. eldgosið): þá færist framleiðslufallið og jafnvægið sjálft niður.' },
    { id: 'M-so2', t: 'vox', fig: 'solow', q: 'Á myndinni hækkar afskriftarhlutfallið δ varanlega (fjármagn úreldist hraðar). Hvað gerist í nýju jafnvægi?',
      o: ['δK-línan verður brattari: fjármagn á mann og framleiðsla á mann verða lægri', 'Fjárfestingarferillinn hliðrast upp og jafnvægið færist til hægri', 'Engin áhrif í langtímajafnvægi', 'Varanlega neikvæður hagvöxtur', 'Framleiðsla á mann hækkar því meira er fjárfest'], a: 0,
      e: 'Afskriftir eru δK, bein lína um núllpunkt. Hærra δ gerir hana brattari, svo hún sker fjárfestingarferilinn fyrr: <b>lægra fjármagn og lægri framleiðsla á mann</b>. Hagvöxtur er neikvæður á leiðinni í nýja jafnvægið en núll í því.' },
    { id: 'M-so3', t: 'vox', fig: 'solowS', q: 'Myndin sýnir Solow-hagkerfi þar sem sparnaðarhlutfallið hefur hækkað úr s₁ í s₂. Hvað er rétt um hagvöxtinn?',
      o: ['Hagvöxtur er jákvæður meðan K/L fer úr K* í K**, en minnkar smám saman og er núll í nýja jafnvæginu', 'Hagvöxtur er varanlega hærri', 'Hagvöxtur er neikvæður á leiðinni því neysla minnkar', 'Hagvöxtur er jafn mikill alla leiðina frá K* til K**', 'Hækkun sparnaðar hefur engin áhrif á K/L'], a: 0,
      e: 'Í K* er nú s₂Y/L > δK/L, svo fjármagn á mann vex. Vegna <b>minnkandi jaðarafurðar fjármagns</b> verður bilið minna eftir því sem K/L vex, svo hagvöxturinn minnkar og hverfur í K**. Hærra sparnaðarhlutfall hækkar því <i>stig</i> framleiðslu á mann, ekki varanlegan vöxt.' }
  ] },
  { after: 'j01', items: [
    { id: 'M-lo1', t: 'ojo', fig: 'lorenz3', q: 'Myndin sýnir núverandi Lorenz-kúrfu lands, L₀, ásamt tveimur öðrum mögulegum kúrfum, L_A og L_B. Hver kúrfanna lýsir mestum ójöfnuði?',
      o: ['L_B, því hún liggur fjærst 45° línunni og Gini-stuðullinn er hæstur', 'L_A, því hún liggur næst 45° línunni', 'L₀, því hún er í miðjunni', '45° línan', 'Allar lýsa sama ójöfnuði því heildartekjur eru þær sömu'], a: 0,
      e: 'Því fjær 45° línunni sem kúrfan liggur, því minni hlut fá tekjulægri hóparnir og því stærra er svæðið á milli línanna. Gini-stuðullinn er því hæstur fyrir <b>L_B</b>.' },
    { id: 'M-lo2', t: 'ojo', fig: 'lorenz3', q: 'Á myndinni er núverandi Lorenz-kúrfa L₀. Hátekjufólk fær stærri hlut heildartekna eftir að skattar á fjármagnstekjur eru lækkaðir. Hvert færist kúrfan?',
      o: ['Úr L₀ í L_B og Gini-stuðullinn hækkar', 'Úr L₀ í L_A og Gini-stuðullinn lækkar', 'Úr L₀ í L_B og Gini-stuðullinn lækkar', '45° línan færist niður', 'Kúrfan breytist ekki því heildartekjur breytast ekki'], a: 0,
      e: 'Ef tekjuhæstu fá stærri hlut fá aðrir minni: kúrfan sígur frá 45° línunni, í átt að <b>L_B</b>, og <b>Gini hækkar</b>.' },
    { id: 'M-lo3', t: 'ojo', fig: 'lorenzP', q: 'Myndin sýnir Lorenz-kúrfu lands. Um það bil hve stóran hluta heildartekna fá tekjulægstu 40% íbúanna?',
      o: ['Um 15%', 'Um 40%', 'Um 60%', 'Um 2%', 'Um 85%'], a: 0,
      e: 'Lesið af kúrfunni við 40% á lárétta ásnum: hún er þar í um 15% á lóðrétta ásnum. Ef jöfnuður væri fullkominn fengju 40% íbúanna 40% teknanna (45° línan).' },
    { id: 'M-lo4', t: 'ojo', fig: 'lorenz', q: 'Á myndinni er A svæðið á milli 45° línunnar og Lorenz-kúrfunnar og B svæðið undir kúrfunni. Hvernig er Gini-stuðullinn skilgreindur?',
      o: ['G = A/(A + B), á bilinu 0 til 1', 'G = B/(A + B)', 'G = A/B', 'G = A + B', 'G = (A − B)/A'], a: 0,
      e: 'A + B er allt svæðið undir 45° línunni. Ef tekjum er jafnt skipt fellur kúrfan á 45° línuna, A = 0 og G = 0. Ef einn fær allt er B nánast 0 og G nálgast 1.' }
  ] },
  { after: 's11', items: [
    { id: 'M-la1', t: 'spa', fig: 'lans', q: 'Myndin sýnir lánsfjármarkað í lokuðu hagkerfi í jafnvægi. Ríkið fer úr halla í afgang. Hver eru áhrifin?',
      o: ['Framboð lánsfjár eykst (þjóðhagslegur sparnaður eykst): vextir lækka og lánsfé í umferð (fjárfesting) eykst', 'Eftirspurn eftir lánsfé eykst: vextir hækka', 'Framboð lánsfjár minnkar: vextir hækka og fjárfesting minnkar', 'Eftirspurn minnkar: vextir lækka og lánsfé minnkar', 'Engin áhrif, því ríkið tekur ekki þátt í lánsfjármarkaði'], a: 0,
      e: 'Afgangur ríkissjóðs (T − G > 0) er opinber sparnaður og eykur þjóðhagslegan sparnað: <b>framboðið hliðrast til hægri</b>. Vextir fara undir 5% og lánsfé í umferð yfir 1.200, þ.e. fjárfesting eykst.' },
    { id: 'M-la2', t: 'spa', fig: 'lans', q: 'Á lánsfjármarkaðnum á myndinni verða fyrirtæki svartsýn á arðsemi nýrra fjárfestinga. Hver eru áhrifin?',
      o: ['Eftirspurn eftir lánsfé hliðrast til vinstri: vextir lækka og lánsfé í umferð minnkar', 'Framboð hliðrast til vinstri: vextir hækka', 'Eftirspurn hliðrast til hægri: vextir hækka og lánsfé eykst', 'Framboð hliðrast til hægri: vextir lækka og lánsfé eykst', 'Vextir hækka en lánsfé er óbreytt'], a: 0,
      e: 'Eftirspurn eftir lánsfé ræðst af fjárfestingu. Minni fjárfestingarvilji við hverja vexti: <b>eftirspurn til vinstri</b>, vextir lækka og jafnvægismagn lánsfjár minnkar.' }
  ] },
  { after: 'o18', items: [
    { id: 'M-op1', t: 'opi', fig: 'opid', q: 'Myndin sýnir líkan af opnu hagkerfi í jafnvægi. Fjármagnsflótti verður: fjárfestar vilja færa fé úr landi við hvert vaxtastig. Hver eru áhrifin?',
      o: ['NCO-ferillinn hliðrast til hægri: eftirspurn eftir lánsfé eykst og raunvextir hækka, framboð króna á gjaldeyrismarkaði eykst, raungengið lækkar og NX eykst', 'NCO minnkar: raunvextir lækka og raungengið hækkar', 'Aðeins gjaldeyrismarkaðurinn breytist og raungengið hækkar', 'Framboð lánsfjár eykst og raunvextir lækka', 'Engin áhrif, því sparnaður og fjárfesting eru óbreytt'], a: 0,
      e: 'Í líkaninu er NCO hluti eftirspurnar á lánsfjármarkaði (a). Meira NCO við hverja vexti: <b>eftirspurn eftir lánsfé eykst og r hækkar</b>. Meira NCO þýðir líka meira framboð af krónum á gjaldeyrismarkaði (c): <b>raungengið lækkar</b> og NX eykst þar til NX = NCO.' },
    { id: 'M-op2', t: 'opi', fig: 'opid', q: 'Á myndinni setur ríkið innflutningskvóta á bíla. Sparnaður, fjárfesting og vextir eru óbreytt. Hvað gerist samkvæmt líkaninu?',
      o: ['Eftirspurn eftir krónum eykst, raungengið hækkar og NX er á endanum óbreytt; NCO og raunvextir eru óbreytt', 'NX eykst varanlega og viðskiptajöfnuður batnar', 'Raungengið lækkar og NX eykst', 'Raunvextir hækka og NCO minnkar', 'Framboð króna minnkar og NX minnkar'], a: 0,
      e: 'Kvótinn minnkar innflutning við hvert gengi, svo eftirspurn eftir krónum (NX) hliðrast til hægri og <b>raungengið hækkar</b>. Framboð króna er NCO, sem ræðst af S, I og r og breytist ekki. Því helst <b>NX = NCO óbreytt</b>: hærra gengi dregur úr öðrum útflutningi og eykur annan innflutning.' },
    { id: 'M-op3', t: 'opi', fig: 'opid', q: 'Á myndinni fá fyrirtæki skattaafslátt vegna fjárfestinga. Hvað gerist samkvæmt líkaninu af opnu hagkerfi?',
      o: ['Eftirspurn eftir lánsfé eykst og raunvextir hækka; NCO minnkar, framboð króna minnkar, raungengið hækkar og NX minnkar', 'Framboð lánsfjár eykst og raunvextir lækka; NCO eykst og raungengið lækkar', 'Raunvextir hækka en raungengið breytist ekki', 'NCO eykst og NX eykst', 'Aðeins innlend fjárfesting breytist; önnur áhrif eru engin'], a: 0,
      e: 'Meiri fjárfestingareftirspurn hliðrar eftirspurn á lánsfjármarkaði til hægri: <b>r hækkar</b>. Hærri vextir gera innlendar eignir eftirsóknarverðari, svo <b>NCO minnkar</b> (b). Minna framboð af krónum á gjaldeyrismarkaði hækkar <b>raungengið</b> og NX minnkar.' },
    { id: 'M-op4', t: 'opi', fig: 'opid', q: 'Á gjaldeyrismarkaðnum (c) á myndinni er framboðsferill króna lóðréttur. Hvers vegna?',
      o: ['Framboð króna er jafnt NCO, sem ræðst af raunvöxtunum en ekki af raungenginu', 'Seðlabankinn ákveður framboð króna', 'Útflytjendur bregðast ekki við gengi', 'Framboð króna ræðst af NX', 'Raungengið er fast í líkaninu'], a: 0,
      e: 'Til að kaupa erlendar eignir þarf að skipta krónum í gjaldeyri, svo <b>framboð króna = NCO</b>. NCO ræðst af raunvöxtunum (b) og þeir ráðast á lánsfjármarkaði (a). Raungengið hefur ekki áhrif á NCO í líkaninu, svo ferillinn er lóðréttur. Eftirspurn eftir krónum ræðst hins vegar af NX, sem minnkar þegar gengið hækkar.' },
    { id: 'M-op5', t: 'opi', fig: 'opid', q: 'Á myndinni eykst fjárlagahalli ríkisins mikið. Hver eru áhrifin á viðskiptajöfnuð samkvæmt líkaninu?',
      o: ['Viðskiptahalli eykst (NX minnkar): þjóðhagslegur sparnaður minnkar, raunvextir hækka, NCO minnkar og raungengið hækkar', 'Viðskiptajöfnuður batnar því ríkið kaupir innlendar vörur', 'Engin áhrif á NX, aðeins á vexti', 'Raungengið lækkar og NX eykst', 'NCO eykst og viðskiptajöfnuður batnar'], a: 0,
      e: 'Þetta eru <b>tvíburahallarnir</b>: halli ríkissjóðs → S ↓ → r ↑ → NCO ↓ → framboð króna ↓ → raungengi ↑ → NX ↓. Þar sem NX = NCO minnkar hreinn útflutningur jafn mikið og NCO.' }
  ] },
  { after: 'd08', items: [
    { id: 'M-ve1', t: 'vid', fig: 'heimsInn', q: 'Myndin sýnir markað með nautakjöt þar sem heimsmarkaðsverð er undir innlendu jafnvægisverði. Landið opnar fyrir viðskipti. Hvað gerist við innlenda framleiðslu og neyslu?',
      o: ['Innlend framleiðsla minnkar, neysla eykst og mismunurinn er fluttur inn', 'Innlend framleiðsla eykst, neysla minnkar og mismunurinn er fluttur út', 'Bæði framleiðsla og neysla aukast', 'Ekkert breytist því innlent framboð ræður verðinu', 'Framleiðsla og neysla minnka báðar'], a: 0,
      e: 'Verðið innanlands lækkar í heimsmarkaðsverð. Við lægra verð framleiða innlendir framleiðendur minna (eftir framboðsferlinum) en neytendur kaupa meira (eftir eftirspurnarferlinum). <b>Innflutningur = eftirspurt magn − innlent framboð</b> við heimsmarkaðsverðið.' },
    { id: 'M-ve2', t: 'vid', fig: 'heimsUt', q: 'Á myndinni er heimsmarkaðsverð yfir innlendu jafnvægisverði og landið opnar fyrir viðskipti. Hvað er rétt um heildarábata?',
      o: ['Heildarábati eykst: ábati framleiðenda eykst meira en ábati neytenda minnkar', 'Heildarábati minnkar því neytendur greiða hærra verð', 'Heildarábati er óbreyttur, aðeins tilfærsla', 'Ábati neytenda eykst', 'Ábati framleiðenda minnkar'], a: 0,
      e: 'Verðið hækkar í heimsmarkaðsverð og landið flytur út. Neytendur tapa svæðinu á milli verðanna vinstra megin við eftirspurnina, en framleiðendur fá það og <b>auk þess þríhyrninginn</b> á milli eftirspurnar og framboðs. Sá þríhyrningur er nettóábatinn af viðskiptunum.' },
    { id: 'M-ve3', t: 'vid', fig: 'tollurP', q: 'Meðfylgjandi mynd sýnir áhrif innflutningstolls. Hverjar eru tolltekjur ríkisins?',
      o: ['E', 'D + F', 'C', 'C + D + E + F', 'G + C'], a: 0,
      e: 'Tolltekjur = tollur × innflutningur með tolli: rétthyrningurinn <b>E</b> á milli heimsverðs og verðs með tolli, yfir innflutta magninu.' },
    { id: 'M-ve4', t: 'vid', fig: 'tollurP', q: 'Meðfylgjandi mynd sýnir áhrif innflutningstolls. Um hve mikið minnkar ábati neytenda?',
      o: ['C + D + E + F', 'C', 'E', 'D + F', 'A + B'], a: 0,
      e: 'Fyrir toll er neytendaábati allt svæðið undir eftirspurn og ofan heimsverðs: A + B + C + D + E + F. Eftir toll er hann aðeins ofan verðs með tolli: A + B. Hann minnkar því um <b>C + D + E + F</b>: C fer til framleiðenda, E til ríkisins og D + F er allratap.' },
    { id: 'M-ve5', t: 'vid', fig: 'heimsInn', q: 'Á myndinni opnar landið fyrir innflutning á nautakjöti en setur innflutningskvóta sem er minni en innflutningurinn yrði án hans. Hvað gerist við verðið innanlands?',
      o: ['Það verður á milli heimsmarkaðsverðs og innlends jafnvægisverðs; innlendir framleiðendur og kvótahafar græða', 'Það verður jafnt heimsmarkaðsverði', 'Það hækkar upp fyrir innlenda jafnvægisverðið', 'Það lækkar niður fyrir heimsmarkaðsverð', 'Það verður jafnt innlenda jafnvægisverðinu því kvótinn bannar innflutning'], a: 0,
      e: 'Með kvóta getur innflutningur ekki orðið meiri en kvótinn, svo verðið hækkar þar til <b>eftirspurn − innlent framboð = kvótinn</b>. Það verð er yfir heimsmarkaðsverði en undir verðinu án viðskipta. Innlendir framleiðendur fá hærra verð og kvótahafar fá mismuninn á innanlands- og heimsmarkaðsverði (í stað tolltekna ríkisins).' }
  ] },
  { after: 'v14', items: [
    { id: 'M-vi1', t: 'vin', fig: 'vinnu', q: 'Myndin sýnir vinnumarkað í jafnvægi. Eftirspurn eftir afurðum greinarinnar minnkar og verð þeirra lækkar. Hvað gerist?',
      o: ['Eftirspurn eftir vinnuafli minnkar (verðmæti jaðarframleiðni lækkar): laun lækka og störfum fækkar', 'Framboð vinnuafls minnkar: laun hækka', 'Eftirspurn eftir vinnuafli eykst: laun hækka', 'Framboð eykst: laun lækka og störfum fjölgar', 'Ekkert breytist, því laun eru föst'], a: 0,
      e: 'Fyrirtæki ráða þar til laun = verðmæti jaðarframleiðni (P · MPL). Lægra afurðaverð lækkar P · MPL við hvern fjölda starfsmanna: <b>eftirspurn eftir vinnuafli til vinstri</b>, laun og fjöldi starfa lækka.' },
    { id: 'M-vi2', t: 'vin', fig: 'vinnu', q: 'Á vinnumarkaðnum á myndinni ákveður stór hópur að fara út á vinnumarkaðinn (t.d. eftir að leikskólaplássum fjölgar). Hvað gerist?',
      o: ['Framboð vinnuafls eykst: laun lækka og störfum fjölgar', 'Eftirspurn eftir vinnuafli eykst: laun hækka og störfum fjölgar', 'Framboð minnkar: laun hækka og störfum fækkar', 'Laun hækka og störfum fækkar', 'Atvinnuleysi eykst varanlega en laun eru óbreytt'], a: 0,
      e: 'Fleiri vilja vinna við hver laun: <b>framboðsferillinn hliðrast til hægri</b>. Nýtt jafnvægi er við lægri laun og fleiri störf.' },
    { id: 'M-vi3', t: 'vin', fig: 'lagmark', q: 'Myndin sýnir vinnumarkað með bindandi lágmarkslaunum. Hvað sýnir bilið á milli punktanna tveggja á lágmarkslaunalínunni?',
      o: ['Atvinnuleysi: fleiri vilja vinna við lágmarkslaunin en fyrirtæki vilja ráða', 'Laus störf sem ekki tekst að manna', 'Störfin sem bætast við vegna lágmarkslaunanna', 'Allratapið í krónum', 'Launamun á milli kynja'], a: 0,
      e: 'Vinstri punkturinn er eftirspurn eftir vinnuafli við lágmarkslaunin (fjöldi starfa) og sá hægri framboðið. Lágmarkslaunin eru yfir jafnvægislaunum, svo <b>framboð &gt; eftirspurn</b>: munurinn er atvinnuleysi.' },
    { id: 'M-vi4', t: 'vin', fig: 'beveridge', q: 'Myndin sýnir Beveridge-kúrfur. Hagkerfið færist eftir B₁ úr Y í X. Hvað lýsir því best?',
      o: ['Uppsveifla: lausum störfum fjölgar og atvinnuleysi minnkar', 'Niðursveifla: atvinnuleysi eykst', 'Vinnumarkaðurinn verður minna skilvirkur', 'Náttúrulegt atvinnuleysi eykst', 'Kúrfan hliðrast til hægri'], a: 0,
      e: 'Hreyfing <b>eftir</b> Beveridge-kúrfunni fylgir hagsveiflunni: í uppsveiflu fjölgar lausum störfum og atvinnuleysi minnkar (upp og til vinstri). <b>Hliðrun</b> kúrfunnar, t.d. í B₂, lýsir breytingu á því hve vel vinnumarkaðurinn parar saman fólk og störf.' }
  ] },
  { after: 'f17', items: [
    { id: 'M-ph1', t: 'phi', fig: 'phillipsV', q: 'Myndin sýnir Phillips-kúrfuna til lengri og skemmri tíma. Verðbólguvæntingar eru 10% og hagkerfið er í E. Nú reynist verðbólgan 15%, og með tímanum aðlaga allir væntingar sínar að henni. Hvaða leið lýsir þessu?',
      o: ['E → D → B', 'E → F → H', 'E → B → D', 'E → C → B', 'D → E → H'], a: 0,
      e: 'Óvænt meiri verðbólga færir hagkerfið upp eftir skammtímakúrfunni fyrir π<sup>e</sup> = 10%, í <b>D</b>: atvinnuleysi undir náttúrulegu. Þegar væntingar hækka í 15% hliðrast skammtímakúrfan upp og atvinnuleysi fer aftur í náttúrulegt: <b>B</b>, á langtímakúrfunni.' },
    { id: 'M-ph2', t: 'phi', fig: 'phillipsV', q: 'Á myndinni er verðbólga 15% og hagkerfið í B. Seðlabankinn ætlar að lækka verðbólguna í 10% en nýtur ekki trúverðugleika, svo væntingar lækka ekki fyrr en verðbólgan hefur lækkað. Hvaða leið fer hagkerfið?',
      o: ['B → C → E', 'B → E', 'B → A → D', 'B → D → E', 'B → C → F'], a: 0,
      e: 'Meðan væntingar eru enn 15% færist hagkerfið niður eftir skammtímakúrfunni fyrir π<sup>e</sup> = 15%, í <b>C</b>: verðbólga 10% en atvinnuleysi yfir náttúrulegu. Það er <b>kostnaðurinn við að draga úr verðbólgu</b>. Þegar væntingar lækka í 10% fer hagkerfið í <b>E</b>.' },
    { id: 'M-ph3', t: 'phi', fig: 'phillipsV', q: 'Á myndinni er hagkerfið í B (verðbólga 15%). Seðlabankinn tilkynnir nýtt verðbólgumarkmið, 10%, og allir trúa honum strax. Hvaða leið fer hagkerfið?',
      o: ['B → E, án aukins atvinnuleysis', 'B → C → E', 'B → D → E', 'B → A', 'B → H'], a: 0,
      e: 'Ef væntingar lækka um leið og verðbólgan hliðrast skammtímakúrfan strax niður og hagkerfið fer beint niður langtímakúrfuna í <b>E</b>. Þess vegna skipta <b>trúverðugleiki og sjálfstæði seðlabanka</b> máli: þau lækka kostnaðinn við að ná niður verðbólgu.' },
    { id: 'M-ph4', t: 'phi', fig: 'phillipsV', q: 'Á myndinni: hvað lýsir punktur G?',
      o: ['Verðbólga er 10% en væntingar 5%, svo atvinnuleysi er undir náttúrulegu', 'Verðbólga og væntingar eru báðar 10% og atvinnuleysi er náttúrulegt', 'Verðbólga er 5% en væntingar 10%, svo atvinnuleysi er yfir náttúrulegu', 'Langtímajafnvægi með 10% verðbólgu', 'Verðbólga er 15% og væntingar 10%'], a: 0,
      e: 'G er á skammtímakúrfunni fyrir π<sup>e</sup> = 5%, við 10% verðbólgu. Verðbólgan er meiri en vænst var, raunlaun lægri en samið var um og fyrirtæki ráða fleiri: <b>atvinnuleysi undir náttúrulegu</b>. Þetta er ekki langtímajafnvægi, því væntingar munu hækka.' },
    { id: 'M-ph5', t: 'phi', fig: 'phillips', q: 'Myndin sýnir Phillips-kúrfuna til lengri og skemmri tíma. Hvers vegna er langtímakúrfan lóðrétt við náttúrulegt atvinnuleysi?',
      o: ['Til lengri tíma aðlagast verðbólguvæntingar raunverulegri verðbólgu, svo atvinnuleysi fer í náttúrulegt óháð verðbólgustiginu', 'Því seðlabankinn ákveður atvinnuleysið', 'Því verðbólga er alltaf núll til lengri tíma', 'Því laun eru föst til lengri tíma', 'Því peningamagn hefur áhrif á raunstærðir til lengri tíma'], a: 0,
      e: 'Friedman og Phelps: atvinnuleysi víkur aðeins frá náttúrulegu meðan verðbólgan kemur á óvart. Þegar væntingar hafa aðlagast ræðst atvinnuleysið af raunþáttum (leitar- og skipulagsatvinnuleysi), <b>ekki af verðbólgunni</b>.' },
    { id: 'M-ph6', t: 'phi', fig: 'phillips', q: 'Á myndinni lækkar náttúrulegt atvinnuleysi, t.d. vegna betri atvinnumiðlunar. Hvað gerist?',
      o: ['Bæði langtíma- og skammtímakúrfan hliðrast til vinstri', 'Aðeins skammtímakúrfan hliðrast niður', 'Langtímakúrfan hliðrast til hægri', 'Hagkerfið færist upp eftir skammtímakúrfunni', 'Engin áhrif, því verðbólguvæntingar eru óbreyttar'], a: 0,
      e: 'Langtímakúrfan er lóðrétt við náttúrulegt atvinnuleysi, svo hún færist til vinstri þegar það lækkar. Skammtímakúrfan sker hana við vænta verðbólgu og færist því með henni.' },
    { id: 'M-ph7', t: 'phi', fig: 'phillips', q: 'Hagkerfið er þar sem kúrfurnar á myndinni skerast. Seðlabankinn eykur peningamagn óvænt. Hvað gerist til skamms tíma?',
      o: ['Hagkerfið færist upp eftir skammtímakúrfunni: verðbólga eykst og atvinnuleysi minnkar', 'Langtímakúrfan hliðrast til vinstri', 'Hagkerfið færist niður eftir skammtímakúrfunni', 'Verðbólga og atvinnuleysi aukast bæði', 'Ekkert gerist til skamms tíma'], a: 0,
      e: 'Meiri eftirspurn (AD til hægri) eykur verðbólgu umfram væntingar og framleiðslu, svo atvinnuleysi minnkar: <b>hreyfing upp og til vinstri eftir skammtímakúrfunni</b>. Til lengri tíma hækka væntingar og atvinnuleysi fer aftur í náttúrulegt, við hærri verðbólgu.' }
  ] },
  { after: 'g03', items: [
    { id: 'M-pp1', t: 'gru', fig: 'ppf', q: 'Myndin sýnir framleiðslumöguleikajaðar hagkerfis sem framleiðir fisk og minjagripi. Hver er fórnarkostnaðurinn við að fara úr B í C, og hvað má segja um punkta A og D?',
      o: ['20 þús. minjagripir fyrir 20 tonn af fiski; A er óhagkvæmur og D er ekki mögulegur með núverandi framleiðsluþáttum', 'Enginn fórnarkostnaður því B og C eru báðir á jaðrinum; A og D eru báðir mögulegir', '20 tonn af fiski; A er ekki mögulegur og D er óhagkvæmur', '60 þús. minjagripir; A og D eru hagkvæmir', '20 þús. minjagripir; D er hagkvæmasti punkturinn'], a: 0,
      e: 'Úr B (60 t, 80 þús.) í C (80 t, 60 þús.) fást 20 tonn af fiski en 20 þús. minjagripir tapast: það er <b>fórnarkostnaðurinn</b>. A er innan jaðarsins (ónýttir framleiðsluþættir) og D utan hans; þangað kemst hagkerfið aðeins með hagvexti, þ.e. fleiri framleiðsluþáttum eða betri tækni.' }
  ] }
];

// ---------- efni úr skipulaginu sem vantaði eða var lítið æft (án mynda) ----------
const GAPS = [
  { after: 'x06', items: [
    { id: 'S-tilr', t: 'vox', q: 'Hvað er „náttúruleg tilraun“ í hagfræði og hvert er dæmi um hana í umfjöllun um hagvöxt?',
      o: ['Aðstæður þar sem söguleg tilviljun skiptir sambærilegum hópum, t.d. Norður- og Suður-Kóreu, svo meta má áhrif stofnana', 'Tilraun sem hagfræðingar gera á rannsóknarstofu', 'Þegar náttúruauðlindir ráða hagvexti', 'Þegar hagkerfi vex án afskipta ríkisins', 'Spá um hagvöxt út frá veðurfari'], a: 0,
      e: 'Hagfræðingar geta sjaldan gert tilraunir á heilum hagkerfum. Í náttúrulegri tilraun skapa sögulegar aðstæður samanburðarhópa sem voru líkir í upphafi. Kórea var eitt land með sömu menningu og landfræði, en eftir skiptinguna fengu hlutarnir ólíkar <b>stofnanir</b> (markaðshagkerfi og áætlunarbúskap) og lífskjör þróuðust gjörólíkt.' }
  ] },
  { after: 'j01', items: [
    { id: 'S-eign', t: 'ojo', q: 'Hver er munurinn á tekjuójöfnuði og eignaójöfnuði?',
      o: ['Tekjur eru flæði á tímabili en eignir staða á tilteknum tíma; eignaójöfnuður er yfirleitt mun meiri en tekjuójöfnuður', 'Enginn munur; Gini-stuðullinn er sá sami', 'Tekjuójöfnuður er alltaf meiri en eignaójöfnuður', 'Eignir eru flæði en tekjur staða', 'Eignaójöfnuður mælir aðeins fasteignir'], a: 0,
      e: 'Tekjur eru <b>flæðistærð</b>, eignir (auður) <b>stöðustærð</b> sem safnast upp yfir ævina og erfist. Margir eiga litlar eða neikvæðar eignir, svo Gini-stuðull eigna er yfirleitt mun hærri en tekna.' },
    { id: 'S-aevi', t: 'ojo', q: 'Hvers vegna getur Gini-stuðull eins árs ofmetið ójöfnuð yfir ævina?',
      o: ['Tekjur sveiflast yfir ævina (nemar og eftirlaunaþegar hafa tímabundið lágar tekjur), svo árstekjur sýna meiri ójöfnuð en ævitekjur', 'Því Gini tekur ekki tillit til verðbólgu', 'Því Gini mælir aðeins eignir', 'Því tekjuhæstu einstaklingarnir eru alltaf þeir sömu', 'Því Gini getur orðið hærri en 1'], a: 0,
      e: 'Námsfólk, fólk á miðjum aldri og eftirlaunaþegar eru á ólíkum stöðum í <b>æviferli tekna</b>. Jafnvel samfélag þar sem allir hefðu sömu ævitekjur mældist með jákvæðan Gini-stuðul á einu ári. Tímabundnar sveiflur, t.d. atvinnumissir eða gott ár, ýkja líka ársójöfnuðinn.' },
    { id: 'S-hreyf', t: 'ojo', q: 'Hvað er efnahagslegur hreyfanleiki og hvers vegna skiptir hann máli þegar ójöfnuður er metinn?',
      o: ['Hve auðveldlega fólk (eða börn þess) færist á milli tekjuhópa; mikill hreyfanleiki þýðir að ójöfnuður á hverjum tíma er síður varanlegur', 'Hve auðveldlega fólk flytur á milli landa', 'Hve hratt hagkerfið vex', 'Hve mikið verð breytist á milli ára', 'Hve mikið fjármagn flæðir á milli landa'], a: 0,
      e: 'Ef hreyfanleiki er mikill eru tekjulágir í dag ekki fastir í þeim hópi. Oft er hann mældur sem fylgni tekna foreldra og barna: lítil fylgni þýðir mikinn <b>hreyfanleika á milli kynslóða</b>.' }
  ] },
  { after: 'v14', items: [
    { id: 'S-frvi', t: 'vin', q: 'Laun hækka. Hvers vegna getur framboð vinnuafls einstaklings ýmist aukist eða minnkað?',
      o: ['Staðkvæmdaráhrif: frítími verður dýrari, svo fólk vinnur meira. Tekjuáhrif: fólk er efnaðra og vill meiri frítíma. Heildaráhrifin ráðast af því hvor vegur meira', 'Framboð vinnuafls eykst alltaf þegar laun hækka', 'Framboð minnkar alltaf, því fólk þarf að vinna minna', 'Launahækkun hefur aðeins áhrif á eftirspurn eftir vinnuafli', 'Fólk velur vinnutíma eingöngu út frá vöxtum'], a: 0,
      e: 'Fórnarkostnaður frítíma eru launin sem tapast. Hærri laun gera frítíma dýrari (<b>staðkvæmdaráhrif</b>: meiri vinna) en gera fólk líka efnaðra svo það vill meira af öllu, líka frítíma (<b>tekjuáhrif</b>: minni vinna). Framboðsferill einstaklings getur því jafnvel sveigst aftur á bak við há laun.' },
    { id: 'S-laun', t: 'vin', q: 'Hvað skýrir launamun á milli starfa og einstaklinga?',
      o: ['Mannauður, ólík vinnuskilyrði (t.d. áhætta eða næturvinna), hæfileikar og mismunun', 'Aðeins mismunun', 'Launamunur getur ekki verið til á samkeppnismarkaði', 'Aðeins stéttarfélög', 'Verðbólguvæntingar'], a: 0,
      e: 'Launamunur á sér margar skýringar: <b>mannauður</b> (menntun og reynsla auka framleiðni), <b>jöfnunarlaun</b> (óþægileg eða hættuleg störf þarf að greiða meira fyrir), hæfileikar og heppni, og einnig <b>mismunun</b>.' },
    { id: 'S-timi', t: 'vin', q: 'Flestir sem verða atvinnulausir finna vinnu fljótt, en á hverjum tíma eru margir hinna atvinnulausu búnir að vera lengi án vinnu. Hvernig getur hvort tveggja verið rétt?',
      o: ['Þeir sem eru lengi atvinnulausir eru taldir í hverri mælingu, en hinir hverfa fljótt úr henni', 'Það getur ekki verið rétt', 'Mælingin telur aðeins þá sem hafa verið atvinnulausir í ár eða lengur', 'Langtímaatvinnulausir eru taldir tvisvar', 'Skammtímaatvinnulausir eru ekki taldir með'], a: 0,
      e: 'Atvinnuleysi er <b>tímaháð</b>: flest tilfelli eru stutt (leitaratvinnuleysi), en þeir sem eru lengi atvinnulausir mælast aftur og aftur. Því er stór hluti atvinnulausra á hverjum tíma langtímaatvinnulaus, og það er alvarlegra vandamál.' },
    { id: 'S-stor', t: 'vin', q: 'Hvað sýna gögn um sköpun og eyðingu starfa?',
      o: ['Á hverju ári verða til og hverfa mjög mörg störf samtímis; nettóbreytingin er lítil miðað við heildarflæðið', 'Störf verða aðeins til í uppsveiflu og hverfa aðeins í niðursveiflu', 'Fjöldi starfa er fastur til lengri tíma', 'Störf hverfa aðeins vegna tækniframfara', 'Sköpun starfa er alltaf meiri en eyðing'], a: 0,
      e: 'Hagkerfið er í stöðugri endurnýjun: fyrirtæki vaxa, minnka, verða til og hætta. Brúttóflæði starfa er margfalt meira en <b>nettóbreytingin</b>, svo jafnvel í uppsveiflu tapast mörg störf. Það er ein ástæða þess að leitaratvinnuleysi er alltaf til.' }
  ] },
  { after: 'H25-14', items: [
    { id: 'S-efn1', t: 'pen', q: 'Hvað er á eignahlið og skuldahlið í efnahagsreikningi venjulegs viðskiptabanka?',
      o: ['Eignir: útlán, varasjóðir og verðbréf. Skuldir: innlán (auk eigin fjár)', 'Eignir: innlán. Skuldir: útlán', 'Eignir: eigið fé. Skuldir: varasjóðir', 'Eignir: seðlar Seðlabankans. Skuldir: útlán', 'Útlán eru bæði eign og skuld'], a: 0,
      e: 'Innlán eru <b>skuld</b> bankans við innstæðueigendur. Það sem bankinn gerir við féð, útlán, verðbréf og varasjóðir (þ.m.t. innstæða í Seðlabankanum), eru <b>eignir</b>. Eigið fé er mismunur eigna og skulda.' },
    { id: 'S-efn2', t: 'pen', q: 'Banki fær 1.000 kr. ný innlán og bindiskylda er 10%. Hvernig breytist efnahagsreikningur hans ef hann lánar allt sem hann má?',
      o: ['Innlán +1.000 (skuld); varasjóðir +100 og útlán +900 (eignir)', 'Innlán +1.000; útlán +1.000', 'Varasjóðir +1.000; útlán +100', 'Innlán +100; útlán +900', 'Útlán +10.000 vegna margfaldarans'], a: 0,
      e: 'Bankinn heldur 10% sem varasjóð (100 kr.) og lánar afganginn (900 kr.). Báðar hliðar stækka um 1.000. Útlánin verða að nýjum innlánum annars staðar, sem er upphaf <b>peningamargfaldarans</b> (1/0,1 = 10).' },
    { id: 'S-eignh', t: 'pen', q: 'Hver eru helstu rökin gegn því að ríkið eigi viðskiptabanka?',
      o: ['Hætta á að pólitísk sjónarmið ráði útlánum og að tap lendi á skattgreiðendum, auk minni hvata til hagkvæmni', 'Ríkisbankar geta ekki tekið við innlánum', 'Ríkið má ekki eiga fyrirtæki samkvæmt EES-samningnum', 'Ríkisbankar valda alltaf verðhjöðnun', 'Ríkiseign hækkar sjálfkrafa vexti'], a: 0,
      e: 'Rökin <b>með</b> ríkiseign eru helst stöðugleiki og traust, sbr. bankahrunið 2008. Rökin <b>gegn</b> eru pólitísk áhrif á lánveitingar, minni hvati til hagkvæmni og að tap lendi á ríkissjóði. Eftir 2008 eignaðist ríkið stóra hluti í bönkunum og hefur selt hluta þeirra síðan.' },
    { id: 'S-vskatt', t: 'pen', q: 'Hvað er verðbólguskattur?',
      o: ['Tekjur ríkisins af peningaprentun: verðbólgan rýrir verðgildi peninganna sem fólk á, eins og skattur', 'Virðisaukaskattur sem hækkar með verðbólgu', 'Skattur á verðbætur', 'Sekt sem seðlabankinn greiðir ef verðbólga fer yfir markmið', 'Skattur á innflutning þegar gengið veikist'], a: 0,
      e: 'Þegar ríkið fjármagnar sig með peningaprentun hækkar verðlag og <b>kaupmáttur peninganna sem fólk geymir</b> rýrnar. Ríkið fær raunverðmæti en almenningur greiðir með rýrnun peninganna, eins og skatt. Mest áberandi í óðaverðbólgu.' },
    { id: 'S-vkostn', t: 'pen', q: 'Hvað af eftirfarandi er EKKI talið til kostnaðar við verðbólgu?',
      o: ['Varanlega minni framleiðslugeta, því meiri peningar draga úr raunframleiðslu til lengri tíma', 'Skósólakostnaður: fólk heldur minna reiðufé og fer oftar í bankann', 'Matseðlakostnaður: kostnaður við að breyta verðum', 'Skattabrenglun: skattur er lagður á nafnávöxtun', 'Ófyrirséð tilfærsla auðs á milli lánveitenda og lántakenda'], a: 0,
      e: 'Samkvæmt klassísku tvískiptingunni ræður peningamagn ekki raunframleiðslu til lengri tíma. Kostnaður verðbólgu felst í <b>skósóla- og matseðlakostnaði</b>, brengluðum hlutfallslegum verðum, <b>skattabrenglun</b>, rugli og <b>ófyrirséðri tilfærslu</b> auðs þegar verðbólgan verður önnur en vænst var.' }
  ] },
  { after: 'o16', items: [
    { id: 'S-gengi', t: 'opi', q: 'Lítið opið hagkerfi vill bæði fast gengi og frjálst flæði fjármagns. Hvað getur það þá ekki haft?',
      o: ['Sjálfstæða peningastefnu', 'Fljótandi gengi', 'Viðskipti við útlönd', 'Ríkisfjármálastefnu', 'Verðtryggð lán'], a: 0,
      e: 'Aðeins tvennt af þrennu gengur: <b>fast gengi, frjálst fjármagnsflæði og sjálfstæð peningastefna</b>. Með föstu gengi og frjálsu flæði verða vextir að fylgja vöxtum í akkerislandinu, annars streymir fjármagn inn eða út og gengið heldur ekki.' }
  ] },
  { after: 'f17', items: [
    { id: 'S-sjalf', t: 'phi', q: 'Hvers vegna er talið að sjálfstæður seðlabanki nái betri árangri gegn verðbólgu?',
      o: ['Hann er síður undir þrýstingi að örva hagkerfið, t.d. fyrir kosningar, svo verðbólguvæntingar verða lægri og trúverðugri', 'Því hann getur ákveðið fjárlög', 'Því hann þarf ekki að fylgja verðbólgumarkmiði', 'Því hann getur prentað peninga til að fjármagna ríkissjóð', 'Því hann ákveður laun á vinnumarkaði'], a: 0,
      e: 'Stjórnmálamenn hafa hvata til að örva hagkerfið til skamms tíma. Ef fólk veit það verða <b>verðbólguvæntingar</b> hærri. Sjálfstæður seðlabanki með skýrt verðbólgumarkmið er <b>trúverðugri</b>, svo væntingar haldast nálægt markmiðinu og minna þarf að fórna í atvinnuleysi til að halda verðbólgu niðri.' }
  ] },
  { after: 'e06', items: [
    { id: 'S-maas', t: 'evr', q: 'Hvert eftirtalinna er EKKI eitt af Maastricht-skilyrðunum fyrir upptöku evru?',
      o: ['Atvinnuleysi undir 5%', 'Fjárlagahalli ekki meiri en 3% af VLF', 'Opinberar skuldir ekki meiri en 60% af VLF (eða lækki nægilega hratt)', 'Verðbólga ekki meira en 1,5 prósentustigum yfir meðaltali þeirra þriggja ríkja þar sem hún er lægst', 'Stöðugt gengi í ERM II í a.m.k. tvö ár'], a: 0,
      e: 'Maastricht-skilyrðin snúa að <b>verðbólgu, langtímavöxtum, fjárlagahalla, opinberum skuldum og gengisstöðugleika</b>. Atvinnuleysi er ekki á meðal þeirra, sem er ein gagnrýnin: skilyrðin mæla nafnstærðir en ekki hvort hagsveiflur ríkjanna fari saman.' }
  ] },
  { after: 'L25-1', items: [
    { id: 'S-innfl', t: 'rei', q: 'Íslendingar kaupa fleiri innflutta bíla en áður og ekkert annað breytist. Hvaða áhrif hefur það á VLF?',
      o: ['Engin bein áhrif: kaupin auka C en innflutningur (M) eykst jafn mikið, svo NX lækkar á móti', 'VLF eykst um verðmæti bílanna', 'VLF minnkar um verðmæti bílanna', 'VLF eykst því neysla er stærsti liðurinn', 'VLF minnkar því viðskiptahalli eykst'], a: 0,
      e: '<div class="f">Y = C + I + G + (X − M)</div>Innfluttu bílarnir eru taldir í C, en þeir eru ekki framleiddir innanlands, svo þeir eru dregnir frá í M. Áhrifin á VLF eru því <b>engin</b>: innflutningur er dreginn frá svo innlend framleiðsla sé ekki oftalin, ekki af því að hann dragi úr framleiðslu.' }
  ] },
  { after: 'g03', items: [
    { id: 'S-stadr', t: 'gru', q: 'Er fullyrðingin „Hækkun lágmarkslauna eykur atvinnuleysi ungs fólks“ staðreyndagreining (e. positive) eða stefnugreining (e. normative)?',
      o: ['Staðreyndagreining: fullyrðing um hvernig heimurinn er, sem má prófa með gögnum', 'Stefnugreining: hún segir hvað ætti að gera', 'Hvorug, því hún fjallar um laun', 'Stefnugreining, því hún snýr að stjórnvöldum', 'Bæði jafnt'], a: 0,
      e: '<b>Staðreyndagreining</b> lýsir því hvernig hagkerfið virkar og hana má hrekja með gögnum, jafnvel þótt hún sé röng. <b>Stefnugreining</b> felur í sér gildismat, t.d. „Stjórnvöld <i>ættu</i> að hækka lágmarkslaun“.' }
  ] },
  { after: 'h17', items: [
    { id: 'S-covid', t: 'hag', q: 'Hvað einkenndi þróunina á Íslandi 2021–2023 í AS-AD líkaninu?',
      o: ['Eftirspurn jókst hratt eftir faraldurinn (AD til hægri) samhliða framboðstruflunum (SRAS til vinstri); verðbólga jókst og Seðlabankinn hækkaði stýrivexti mikið', 'Verðhjöðnun var mikil og Seðlabankinn lækkaði vexti niður í núll', 'LRAS hliðraðist til hægri svo verðlag lækkaði', 'Ríkisfjármál voru aðhaldssöm og AD hliðraðist til vinstri', 'Engar hliðranir urðu; verðbólgan stafaði eingöngu af gengisveikingu'], a: 0,
      e: 'Eftir 2020 hliðruðu lágir vextir, stuðningsaðgerðir og uppsöfnuð eftirspurn <b>AD til hægri</b>, á sama tíma og framboðskeðjur og orkuverð hliðruðu <b>SRAS til vinstri</b>. Verðbólga fór í um 10% snemma árs 2023 og Seðlabankinn hækkaði stýrivexti úr 0,75% í 9,25%. Aðhaldinu er ætlað að hliðra AD aftur til vinstri.' }
  ] }
];

// dæmin úr prófunum eru 'old' (kjarni); nýju dæmin 'new'
export const EXTRA103 = [...FROM_EXAMS,
  ...NEW_FIGS.map(g => ({ ...g, items: g.items.map(i => ({ src: 'Ný · með mynd', source: 'new', ...i })) })),
  ...GAPS.map(g => ({ ...g, items: g.items.map(i => ({ src: 'Ný · skipulag lokaprófs 2026', source: 'new', ...i })) }))];
