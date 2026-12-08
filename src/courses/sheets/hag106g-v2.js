// Nýja formúlublaðið í HAG106G (8. des. 2026): eitt A4-blað, tvær hliðir, eins og leyft er á lokaprófinu. Byggt á
// upprunalega blaðinu (course.sheet.a4) og öllum dæmunum í faginu: það sem dæmin þurfa en vantaði (meðalverðbólga,
// jafnar afborganir, innbyggður vöxtur í Gordon, ávöxtun yfir mörg ár, D/E úr vægi, skurðpunktur, hámarkstap varins
// söluréttar …), leiðavísir („orðið í spurningunni → leiðin“) og Casio-línur. Sama HTML-snið og upprunalega blaðið
// (engine/a4sheet.js: <article class="a4page"> → .a4cols → .a4b með h3, .r-línum og p.nt/p.w), svo Blaðið, spjaldið
// og prentunin virka óbreytt. Formúlurnar eru TeX, teiknaðar með KaTeX þegar skráin er lesin.
//
// Línur:  ['label', 'TeX']           formúlulína (merki vinstra megin)
//         ['', 'TeX']                 framhald af línunni á undan
//         'texti með \( TeX \)'       skýring (p.nt)
//         '!texti'                     gildra (p.w, ⚠)
// Titill sem byrjar á | hefur nýjan dálk.

import katex from 'katex';
import pdf from './formulublad106-nytt.pdf';

const K = tex => katex.renderToString(tex, { output: 'html', throwOnError: true });
const inline = s => s.replace(/\\\((.+?)\\\)/g, (_, t) => K(t));

// Titill sem byrjar á | byrjar nýjan dálk (.cb), svo hver dálkur sé einn kafli prófsins.
function box(tag, title, lines, cls = 'a4b') {
  if (title.startsWith('|')) { title = title.slice(1); cls += ' cb'; }
  const body = lines.map(x => {
    if (Array.isArray(x)) return `<div class="r"><span class="lb">${inline(x[0])}</span><span class="fx">${K(x[1])}</span></div>`;
    if (x.startsWith('!')) return `<p class="w">⚠ ${inline(x.slice(1))}</p>`;
    return `<p class="nt">${inline(x)}</p>`;
  }).join('');
  return `<div class="${cls}"><h3><span>${tag}</span>${title}</h3>${body}</div>`;
}
const page = (side, boxes) => `<article class="a4page a4v2" data-side="${side}"><div class="a4in"><header class="a4h"><b>HAG106G · Formúlublað</b><span>${side ? 'Bakhlið · 2/2' : 'Framhlið · 1/2'}</span></header><div class="a4cols">${boxes.join('')}</div></div></article>`;

// =====================================================================================================
// Framhlið: F3–F5, reikningsþyngsta efnið (um 60% prófsins)
// =====================================================================================================
const FRONT = [
  box('!', 'Sérvenjur námskeiðsins', [
    '<b>Tvær greiðslur á ári:</b> íslenska leiðin, \\(\\mathrm{CF}_t/(1+r)^t\\) með \\(t = 0{,}5;\\ 1;\\ 1{,}5 \\ldots\\) (aldrei \\(r/2\\)). Bandaríska aðeins ef beðið er um hana; brú \\(\\mathrm{EAY} = (1+r/m)^m - 1\\).',
    '<b>RIKB − RIKS:</b> frádráttur. <b>Raunvextir láns/innláns og \\(\\pi^*\\):</b> nákvæm Fisher.',
    '<b>360 daga ár.</b> Vextir árlegir, greiddir í <b>lok</b> tímabils nema annað sé sagt.',
    '<b>Saga:</b> deilt með \\(T-1\\). <b>Sviðsmyndir:</b> vegið með líkum, ekkert −1.',
    '<b>Vigtir á markaðsvirði;</b> \\(k_d\\) = YTM eftir skatt.'
  ], 'a4b box'),
  box('F3', 'Markaðsvextir', [
    ['Markaðsvextir', 'r = \\mathrm{RR} + \\mathrm{IP} + \\mathrm{DRP} + \\mathrm{MRP} + \\mathrm{LP}'],
    ['Ríkisvíxill', 'r = \\mathrm{RR} + \\mathrm{IP}'],
    ['Langt ríkisbréf', 'r = \\mathrm{RR} + \\mathrm{IP} + \\mathrm{MRP}'],
    ['Fyrirtæki − ríki', 'r_{\\text{fyrirt.}} - r_{\\text{ríki}} = \\mathrm{DRP} + \\mathrm{LP}'],
    ['IP að meðaltali', '\\mathrm{IP}_n = r_n - \\mathrm{RR}'],
    ['IP ár \\(k{+}1\\ldots n\\)', '\\dfrac{n\\,\\mathrm{IP}_n - k\\,\\mathrm{IP}_k}{n-k}'],
    '!Sami líftími. Deilt með árum í bilinu, ekki \\(n\\).'
  ]),
  box('F3', 'Fisher og verðtrygging', [
    ['Fisher', '(1+i) = (1+r)(1+\\pi)'],
    ['Raunvextir', 'r = \\dfrac{1+i}{1+\\pi} - 1 \\quad (r \\approx i - \\pi)'],
    ['Verðbólga', '\\pi = \\dfrac{1+i}{1+r} - 1'],
    ['Jafnstöðu-π', '\\pi^* = \\dfrac{1+i_{\\text{óverðtr.}}}{1+r_{\\text{verðtr.}}} - 1'],
    ['Meðalverðbólga', '\\bar\\pi = \\big[(1+\\pi_1)\\cdots(1+\\pi_n)\\big]^{1/n} - 1'],
    '\\(\\pi > \\pi^*\\): lántaki velur óverðtryggt, fjárfestir verðtryggt; öfugt ef \\(\\pi < \\pi^*\\).',
    'Verðtryggt: höfuðstóll \\(\\times(1+\\pi)\\), raunvextir af verðbættum höfuðstól.'
  ]),
  box('F3', 'Vaxtaróf', [
    ['Framvirkir', 'f_{1,2} = \\dfrac{(1+r_2)^2}{1+r_1} - 1'],
    ['Almennt', '(1+r_n)^n = (1+r_k)^k(1+f)^{n-k}'],
    ['Línuleg brúun', 'r(t) = r_a + \\dfrac{t-t_a}{t_b-t_a}(r_b - r_a)'],
    'Væntingak. (MRP = 0) · seljanleikak. (upphallandi) · markaðsskipting; geta gilt samtímis. Niðurhallandi ⇒ vænta lægri vaxta.'
  ]),
  box('F3', 'Bankar (3.8)', [
    ['Common equity', '\\dfrac{\\text{almennt EF}}{\\text{heildareignir}}'],
    ['Tier 1', '\\mathrm{EF} + \\text{forgangs} + \\mathrm{TP} - \\text{óefnisl.}'],
    ['Kröfur', '\\tfrac{\\mathrm{T1}}{\\mathrm{RWA}} \\ge 6\\%,\\ \\ \\tfrac{\\mathrm{T1}+\\mathrm{T2}}{\\mathrm{RWA}} \\ge 8\\%'],
    ['Nýtt hlutafé', '\\dfrac{E+X}{A+X} = k \\Rightarrow X = \\dfrac{kA - E}{1-k}'],
    ['Minnka eignir', 'A = E/k'],
    'Vogir: sjóður, ríki 0% · millibanka 20% · fasteignaveð 50% · önnur útlán, fastafjárm. 100%. Tap lækkar E og A.'
  ]),

  box('F4', '|Stök greiðsla', [
    ['Framtíðarvirði', '\\mathrm{FV} = \\mathrm{PV}(1+r)^t'],
    ['Núvirði', '\\mathrm{PV} = \\mathrm{FV}/(1+r)^t'],
    ['Vextir', 'r = (\\mathrm{FV}/\\mathrm{PV})^{1/t} - 1'],
    ['Tími', 't = \\ln(\\mathrm{FV}/\\mathrm{PV}) / \\ln(1+r)'],
    ['Regla 72 · flatir', 't \\approx 72/r\\% \\qquad \\mathrm{FV} = \\mathrm{PV}(1+rt)'],
    ['Raunvirði', '\\mathrm{FV}/(1+\\pi)^t'],
    'Tveir kostir: núvirtu báða með sömu kröfu og berðu saman.'
  ]),
  box('F4', 'Tíðni og virkir vextir', [
    ['m sinnum á ári', '\\mathrm{FV} = \\mathrm{PV}\\,(1 + r/m)^{tm}'],
    ['Virkir ársvextir', '\\mathrm{EAR} = (1 + \\mathrm{APR}/m)^m - 1'],
    ['Samfelldir', '\\mathrm{FV} = \\mathrm{PV}e^{rt}, \\ \\ \\mathrm{EAR} = e^r - 1'],
    ['Samf. ↔ ósamf.', 'r_s = \\ln(1+r_{\\text{ó}}), \\ \\ r_{\\text{ó}} = e^{r_s} - 1'],
    ['Með m', 'r_s = m\\ln(1 + r_{\\text{ó}}/m)']
  ]),
  box('F4', 'Tímabil í dögum', [
    ['Flatir', '\\mathrm{PV}(1 + r\\,d/360)'],
    ['Ósamfelldir', '\\mathrm{PV}(1+r)^{d/360}'],
    ['Samfelldir', '\\mathrm{PV}\\,e^{r d/360}'],
    ['EAR úr dögum', '(\\text{lok}/\\text{upphaf})^{360/d} - 1'],
    ['Hlutfall yfir d', '\\text{vextir}/\\text{höfuðstóll} \\ \\ (\\text{ekki á ári})'],
    'Undir einu ári: flatir gefa hærri EAR en ósamfelldir; samfelldir hæstir.'
  ]),
  box('F4', 'Jafngreiðslur', [
    ['FVIFA', '\\dfrac{(1+r)^t - 1}{r}'],
    ['PVIFA', '\\dfrac{1 - (1+r)^{-t}}{r}'],
    ['FVA og PVA', '\\mathrm{PMT}\\cdot\\mathrm{FVIFA}, \\ \\ \\mathrm{PMT}\\cdot\\mathrm{PVIFA}'],
    ['Greitt í upphafi', '\\mathrm{FVAD} = \\mathrm{FVA}(1+r)'],
    ['', '\\mathrm{PVAD} = \\mathrm{PVA}(1+r)'],
    ['Greiðsla', '\\mathrm{PMT} = \\mathrm{PVA}/\\mathrm{PVIFA} = \\mathrm{FVA}/\\mathrm{FVIFA}'],
    ['t úr FVA', 't = \\dfrac{\\ln(1 + \\mathrm{FVA}\\,r/\\mathrm{PMT})}{\\ln(1+r)}'],
    ['t úr PVA', 't = -\\dfrac{\\ln(1 - \\mathrm{PVA}\\,r/\\mathrm{PMT})}{\\ln(1+r)}'],
    ['Eilífð', '\\mathrm{PV} = \\dfrac{\\mathrm{PMT}}{r}, \\ \\ \\text{vaxandi: } \\dfrac{\\mathrm{PMT}_1}{r-g}'],
    'Mánaðarlegt: \\(r/12\\) og \\(t \\times 12\\).'
  ]),
  box('F4', 'Lán', [
    ['Jafngreiðslulán', '\\mathrm{PMT} = L/\\mathrm{PVIFA}(r;n)'],
    ['Vextir, afborgun', 'I_t = B_{t-1}\\,r, \\ \\ A_t = \\mathrm{PMT} - I_t'],
    ['Eftirstöðvar', 'B_t = \\mathrm{PMT}\\cdot\\mathrm{PVIFA}(r;\\,n-t)'],
    ['Jafnar afborganir', 'A = L/n, \\ \\ \\text{greiðsla}_t = A + B_{t-1}r'],
    '!Vextir af eftirstöðvum. Jafngreiðslulán ≠ jafnar afborganir.'
  ]),

  box('F5', '|Verð skuldabréfs', [
    ['Verð', 'P = c\\cdot\\mathrm{PVIFA}(r;n) + \\dfrac{\\mathrm{Par}}{(1+r)^n}'],
    ['Íslenska, hálfsárs', 'P = \\sum_{k=1}^{2n}\\dfrac{c/2}{(1+r)^{k/2}} + \\dfrac{\\mathrm{Par}}{(1+r)^n}'],
    ['Bandaríska', 'P = \\tfrac{c}{2}\\mathrm{PVIFA}(\\tfrac{r}{2};2n) + \\dfrac{\\mathrm{Par}}{(1+r/2)^{2n}}'],
    ['Kúlubréf', 'P = \\mathrm{Par}/(1+r)^n'],
    ['Verðbreyting', 'P_{\\text{nýtt}}/P - 1 \\ \\ (\\text{reikna bæði verðin})'],
    'Krafa > nafnv. ⇒ undir pari; = ⇒ á pari. Lengri líftími, lægri nafnvextir ⇒ meiri vaxtanæmni.'
  ]),
  box('F5', 'Áfallnir vextir og krafa', [
    ['Áfallnir vextir', 'c\\cdot\\dfrac{\\text{dagar frá gjalddaga}}{360}'],
    ['Clean price', '\\text{dirty} - \\text{áfallnir}'],
    ['Current yield', '\\mathrm{CY} = c/P'],
    ['YTM (nálgun)', '\\mathrm{YTM} \\approx \\dfrac{c + (\\mathrm{Par}-P)/n}{(\\mathrm{Par}+P)/2}'],
    '!Milli gjalddaga: raunverulegur tími, t.d. \\(\\mathrm{Par}/(1+r)^{3{,}5}\\).'
  ]),
  box('F5', 'Hlutabréf (DDM)', [
    ['Fastur arður', 'P_0 = D/r'],
    ['Gordon', 'P_0 = \\dfrac{D_1}{r-g}, \\ \\ D_1 = D_0(1+g)'],
    ['Krafa', 'r = D_1/P_0 + g'],
    ['Innbyggður g', 'g = \\dfrac{P_0\\,r - D_0}{P_0 + D_0}'],
    ['Eftir t ár', 'P_t = P_0(1+g)^t'],
    ['Tvö þrep', 'D_t = D_0(1+g_1)^t, \\ \\ P_n = \\dfrac{D_n(1+g_2)}{r-g_2}'],
    ['', 'P_0 = \\sum_{t=1}^{n}\\dfrac{D_t}{(1+r)^t} + \\dfrac{P_n}{(1+r)^n}'],
    '!\\(D_1\\), ekki \\(D_0\\). \\(P_n\\) núvirt með \\((1+r)^n\\).'
  ]),
  box('F5', 'Ávöxtun og kennitölur', [
    ['Ávöxtun', 'R = \\dfrac{P_1 - P_0 + D}{P_0}'],
    ['Á ársgrundvelli', '(1+R)^{1/T} - 1, \\ \\ T = \\text{mán}/12'],
    ['Yfir mörg ár', '\\textstyle\\prod(1+R_t) - 1; \\ \\text{á ári } [\\,\\cdot\\,]^{1/T} - 1'],
    ['V/H · V/I', '\\dfrac{P}{\\mathrm{EPS}}, \\ \\ \\dfrac{\\mathrm{Mcap}}{\\text{bókf. EF}}'],
    ['Arðgr. · útborgun', '\\dfrac{\\text{arður}}{P}, \\ \\ \\dfrac{\\mathrm{DPS}}{\\mathrm{EPS}}'],
    'Jöfnunarbréf k%: verð/(1+k), fjöldi ×(1+k). Skipting 1→s: verð/s. Arðleysisdagur: verð lækkar um D.'
  ]),
  box('✓', 'Sjálfspróf', [
    'NPV við IRR = 0 · Σ afborgana = höfuðstóll · Σw = 1 · krafa = nafnvextir ⇔ \\(P = \\mathrm{Par}\\).',
    'MIRR milli WACC og IRR · \\(\\sigma_p\\) ≤ vegið meðaltal · rúmfr. meðaltal ≤ einfalt.'
  ])
];

// =====================================================================================================
// Bakhlið: F1–F2, F6–F10, reglur, leiðavísir, gildrur
// =====================================================================================================
const BACK = [
  box('F1–2', 'Væntigildi, efnahagur, gengi', [
    ['Væntigildi', 'E(X) = \\textstyle\\sum p_i x_i'],
    ['Jafnvægislíkur', '(1-p)\\,x_{\\text{góð}} = E(B)'],
    ['LTV', '\\dfrac{\\text{lán}}{\\text{virði}}, \\ \\ \\text{hámarksfall} = 1 - \\mathrm{LTV}'],
    ['Nýtt LTV', '\\dfrac{\\text{lán}}{V(1-d)}, \\ \\ \\Delta\\mathrm{EF} = \\dfrac{V(1-d) - L}{V - L} - 1'],
    ['Ávöxtun í ISK', 'R_{\\mathrm{ISK}} = (1 + R_{\\text{erl.}})\\dfrac{S_1}{S_0} - 1'],
    'S = krónur á einingu. Krónan styrkist ⇒ íslenskur fjárfestir í erlendri eign tapar.',
    'Kröfuröð: skiptakostn. → veðtryggðir → laun → óveðtryggðir → forgangs → almenn. Endurheimt = fær/krafa.'
  ]),
  box('F6', 'Gírun og veðkall', [
    ['Margin', '\\dfrac{Pn - L}{Pn}, \\ \\ L = P_0 n(1 - m_0)'],
    ['Ávöxtun á EF', '\\dfrac{\\mathrm{EF}_1}{\\mathrm{EF}_0} - 1, \\ \\ \\mathrm{EF}_1 = P_1 n - L(1+i)^t'],
    ['Veðkall', 'P^* = \\dfrac{L}{n(1 - mm)}'],
    ['Innborgun', 'X = L - Pn(1 - mm)'],
    '!Skuldin við sölu er \\(L(1+i)^t\\); engir vextir gefnir ⇒ \\(i = 0\\).'
  ]),
  box('F6', 'Valréttir og viðskipti', [
    ['Kaup- · söluréttur', '\\max(S-K;0), \\ \\ \\max(K-S;0)'],
    ['Hagnaður kaupanda', '(\\text{virði} - \\text{iðgjald}) \\times n'],
    ['Jafnvægisverð', 'K + \\text{iðgj. (kaupr.)}, \\ \\ K - \\text{iðgj. (sölur.)}'],
    ['Varinn söluréttur', '(S - P_{\\text{kaup}}) + \\max(K-S;0) - \\text{iðgj.}'],
    ['', '\\text{hámarkstap} = P_{\\text{kaup}} - K + \\text{iðgj.}'],
    ['Skortsala', '(P_{\\text{sala}} - P_{\\text{kaup}}) \\times n'],
    ['Spread', '\\dfrac{\\text{ask} - \\text{bid}}{(\\text{ask}+\\text{bid})/2}'],
    'Kaupa á ask, selja á bid. Hámarkstap kaupanda = iðgjald; seljandi kaupréttar og skortsali: ótakmarkað.'
  ]),
  box('F6', 'Útboð', [
    ['Útgefandi fær', 'P_{\\text{útb}}(1-s)\\,n'],
    ['Útgáfukostnaður', 's\\,P_{\\text{útb}}\\,n + \\text{beinn}'],
    ['Undirverðlagning', '(P_1 - P_{\\text{útb}})/P_{\\text{útb}}'],
    'Hollenskt uppboð: raða frá hæsta verði; útboðsverð = verð þar sem uppsafnað magn ≥ Q; allir greiða það.'
  ]),
  box('▶', 'Á prófinu', [
    '<b>Hlutar 1–2:</b> skrifaðu millistigin niður (\\(k_e\\), \\(k_d\\), WACC, NPV); villa smitast áfram.',
    '<b>IRR, n, g:</b> prófaðu valkostina í stað þess að leysa jöfnuna.',
    '<b>Tími:</b> um 3½ mín. á spurningu. Stendur dæmi á sér? Merktu það, haltu áfram og komdu aftur.',
    '<b>Rangir valkostir eru algengar villur:</b> áður en þú velur, athugaðu skatt, \\((1+r)\\), −1 og rót.'
  ]),

  box('F7–8', '|Ávöxtun og áhætta', [
    ['Meðaltal', '\\bar R = \\tfrac{1}{T}\\textstyle\\sum R_t'],
    ['Staðalfrávik', 's = \\sqrt{\\dfrac{\\sum(R_t - \\bar R)^2}{T-1}}'],
    ['Fráviksstuðull', '\\mathrm{CV} = s/\\bar R'],
    ['95% bil', '\\bar R \\pm 2s \\ \\ (\\pm 1s{:}\\,68\\%,\\ \\pm 3s{:}\\,99{,}7\\%)'],
    ['Sviðsmyndir', 'E(R) = \\textstyle\\sum p_iR_i, \\ \\ \\sigma^2 = \\sum p_i(R_i - E(R))^2'],
    ['Samdreifni', '\\mathrm{Cov} = \\dfrac{\\sum(R_1 - \\bar R_1)(R_2 - \\bar R_2)}{T-1}, \\ \\ \\rho = \\dfrac{\\mathrm{Cov}}{s_1 s_2}'],
    ['Eignasafn', 'E(R_p) = \\textstyle\\sum w_iE(R_i)'],
    ['', '\\sigma_p^2 = w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho\\sigma_1\\sigma_2'],
    '!\\(\\sigma_p\\) er vegið meðaltal aðeins ef \\(\\rho = 1\\). Muna rótina.'
  ]),
  box('F7–8', 'CAPM og skilvirkni', [
    ['CAPM', 'E(R_i) = \\mathrm{RFR} + \\beta_i[E(R_M) - \\mathrm{RFR}]'],
    ['Beta', '\\beta = \\dfrac{\\mathrm{Cov}(R_i,R_M)}{\\sigma_M^2} = \\rho\\dfrac{\\sigma_i}{\\sigma_M}'],
    ['Beta safns', '\\beta_p = \\textstyle\\sum w_i\\beta_i'],
    ['Áhættuálag', '\\mathrm{ERP} = E(R_M) - \\mathrm{RFR}'],
    'Vænt > krafa ⇒ vanmetið (kaupa). β > 1 sveiflukennt · 0–1 varnar · < 0 gull, söluréttir.',
    'Dreifing eyðir aðeins fyrirtækjaáhættu; β mælir kerfisáhættu, sem ein er verðlögð.',
    'Skilvirkni: veik (ekki tæknigr.) · hálfsterk (hvorug) · sterk (ekkert, ekki innherjar).'
  ]),
  box('F9', 'Arðsemismat', [
    ['NPV', '-C_0 + \\sum_{t=1}^{T}\\dfrac{\\mathrm{CF}_t}{(1+r)^t}'],
    ['Jafnt flæði', '-C_0 + \\mathrm{CF}\\cdot\\mathrm{PVIFA}(r;T)'],
    ['IRR', '0 = -C_0 + \\textstyle\\sum \\mathrm{CF}_t/(1+\\mathrm{IRR})^t'],
    ['IRR, eingreiðsla', '(\\mathrm{FV}/C)^{1/n} - 1'],
    ['IRR, tvö ár', '\\dfrac{a + \\sqrt{a^2 + 4Cb}}{2C} = 1 + \\mathrm{IRR}'],
    ['PI', '\\dfrac{\\mathrm{PV}_{\\text{inn}}}{C_0} = 1 + \\dfrac{\\mathrm{NPV}}{C_0}'],
    ['MIRR', '\\Big(\\dfrac{\\mathrm{TV}}{\\mathrm{PV}_{\\text{útfl.}}}\\Big)^{1/T} - 1, \\ \\mathrm{TV} = \\textstyle\\sum \\mathrm{CF}_t(1+r)^{T-t}'],
    ['Endurgreiðslut.', '\\text{heil ár} + \\dfrac{\\text{eftirst.}}{\\mathrm{CF}_{\\text{næsta árs}}}'],
    ['Skurðpunktur', '\\text{IRR mismunarflæðis } (B - A)'],
    ['Áhættuleiðr. krafa', '\\mathrm{RFR} + \\beta_{\\text{verk.}}\\mathrm{ERP} \\ \\text{eða } k + \\text{álag}'],
    'IRR tvö ár: \\(-C, +a, +b\\). Aðeins viðbótarflæði eftir skatt; sokkinn kostn. telst ekki, fórnarkostn. og sjálfsát teljast.'
  ]),

  box('F10', '|Fjármagnskostnaður', [
    ['WACC', 'w_d k_d + w_e k_e, \\ \\ w_d = \\dfrac{D}{D+E}'],
    ['Kostnaður', 'k_d = \\mathrm{YTM}(1-T), \\ \\ k_e = \\mathrm{RFR} + \\beta_G\\,\\mathrm{ERP}'],
    ['Gíruð beta', '\\beta_G = \\beta_{\\text{Ó}}\\big[1 + (1-T)D/E\\big]'],
    ['Ógíruð beta', '\\beta_{\\text{Ó}} = \\beta_G/\\big[1 + (1-T)D/E\\big]'],
    ['D/E úr vægi', 'D/E = w_d/(1 - w_d)'],
    ['Skattaskjöldur', '\\text{vextir} \\times T'],
    ['ROE', '\\dfrac{(\\mathrm{EBIT} - \\text{vextir})(1-T)}{\\mathrm{EF}}'],
    'Nýtt skuldahlutfall: (1) aflétta við gamla D/E, (2) gíra við nýja. \\(E\\) = hlutir × gengi.',
    '!\\(D/E\\), ekki \\(D/(D+E)\\). \\(k_d\\) eftir skatt. YTM, ekki nafnvextir.'
  ]),
  box('✓', 'Ákvörðunarreglur', [
    'NPV > 0 · IRR > krafa · MIRR > krafa · PI > 1 · endurgr.tími < hámark.',
    'Ósamrýmanleg ⇒ hæsta NPV. Óháð ⇒ öll með NPV > 0. IRR > WACC ⇔ NPV > 0.',
    'Uppgreiðanleg/víkjandi ⇒ hærri vextir. Innkallanleg/veðtryggð/breytanleg ⇒ lægri.'
  ]),
  box('→', 'Hvaða leið?', [
    '<b>„dagar“, „360“</b> → Tímabil í dögum · <b>„tvisvar á ári“</b> → íslenska leiðin · <b>„RIKB/RIKS“</b> → frádráttur · <b>„lán/innlán + verðbólga“</b> → nákvæm Fisher · <b>„jafndýr“</b> → \\(\\pi^*\\).',
    '<b>„í upphafi hvers árs“</b> → ×(1+r) · <b>„eftirstöðvar“</b> → PVIFA(n − t) · <b>„dirty“</b> → + áfallnir · <b>„síðasti arður“</b> → \\(D_0\\), margfalda með (1+g).',
    '<b>„ár 2021–25“</b> (gögn) → T − 1 · <b>„líkur“</b> → sviðsmyndir · <b>„ósamrýmanleg“</b> → NPV · <b>„nýtt skuldahlutfall“</b> → aflétta, gíra.'
  ]),
  box('✗', 'Gildrur', [
    'Fisher á RIKB/RIKS · nálgun Fisher á láni · lántaki og fjárfestir rugluð saman.',
    '\\(D_0\\) í Gordon · \\(D_n\\) í \\(P_n\\) · \\((1+r)^{n+1}\\) á \\(P_n\\) · gleyma \\((1+r)\\) ef greitt í upphafi.',
    'Bandaríska leiðin á skuldabréf · dirty fyrir clean · 365 í stað 360.',
    'DRP án LP · \\(\\beta \\times E(R_M)\\) í stað \\(\\beta \\times \\mathrm{ERP}\\) · bókfært EF í vigtum.',
    'Virði valréttar í stað hagnaðar · vöxtum á gírunarláni sleppt · \\(1{,}96s\\) í stað \\(2s\\).'
  ]),
  box('#', 'Casio og tákn', [
    'Brotið veldi: \\(x^{\\blacksquare}\\) og \\((1 \\div T)\\) · \\(e^x\\) = SHIFT ln · ◀ breytir síðustu línu (prófa valkosti fyrir IRR).',
    'STAT 1-VAR: \\(\\bar x\\), \\(s_x\\) (T − 1), \\(\\sigma_x\\) (T).',
    'T = tímabil í F7, F9; skatthlutfall í F10. S = verð bréfs í F6, gengi í F2. Gírun: upphafskr. ≥ 50%, viðhaldskr. ≥ 25%; investment grade ≥ BBB−/Baa3.'
  ])
];

// Kaflarnir á prentaða blaðinu (myndirnar aids/hag106g-nytt-1/2.png, 1785 × 2526, úr formulublad106-nytt.pdf), fundnir
// út frá strikunum undir fyrirsögnunum. Sömu lyklar og SPOTS í kinds/hag106g-leidir.js, svo „Sjá á blaðinu“ virki á
// báðum blöðunum.
export const SPOTS_V2 = {
  sv: { page: 0, box: [41, 116, 604, 628], name: 'Sérvenjur námskeiðsins' },
  mv: { page: 0, box: [41, 628, 604, 1047], name: 'Markaðsvextir' },
  fi: { page: 0, box: [41, 1057, 604, 1594], name: 'Fisher og verðtrygging' },
  vr: { page: 0, box: [41, 1604, 604, 1981], name: 'Vaxtaróf' },
  ba: { page: 0, box: [41, 1991, 604, 2463], name: 'Bankar (3.8)' },
  sg: { page: 0, box: [611, 115, 1174, 541], name: 'Stök greiðsla' },
  ti: { page: 0, box: [611, 551, 1174, 834], name: 'Tíðni og virkir vextir' },
  da: { page: 0, box: [611, 844, 1174, 1196], name: 'Tímabil í dögum' },
  jg: { page: 0, box: [611, 1206, 1174, 1918], name: 'Jafngreiðslur' },
  jl: { page: 0, box: [611, 1928, 1174, 2272], name: 'Lán' },
  sk: { page: 0, box: [1181, 115, 1744, 658], name: 'Verð skuldabréfs' },
  af: { page: 0, box: [1181, 668, 1744, 1032], name: 'Áfallnir vextir og krafa' },
  dd: { page: 0, box: [1181, 1042, 1744, 1590], name: 'Hlutabréf (DDM)' },
  ak: { page: 0, box: [1181, 1600, 1744, 2082], name: 'Ávöxtun og kennitölur' },
  sj: { page: 0, box: [1181, 2092, 1744, 2300], name: 'Sjálfspróf' },
  ve: { page: 1, box: [41, 115, 604, 705], name: 'Væntigildi, efnahagur, gengi' },
  gv: { page: 1, box: [41, 715, 604, 1131], name: 'Gírun og veðkall' },
  vv: { page: 1, box: [41, 1141, 604, 1740], name: 'Valréttir og viðskipti' },
  ut: { page: 1, box: [41, 1750, 604, 2051], name: 'Útboð' },
  ap: { page: 1, box: [41, 2061, 604, 2420], name: 'Á prófinu' },
  aa: { page: 1, box: [611, 115, 1174, 744], name: 'Ávöxtun og áhætta' },
  ca: { page: 1, box: [611, 754, 1174, 1270], name: 'CAPM og skilvirkni' },
  am: { page: 1, box: [611, 1280, 1174, 2164], name: 'Arðsemismat' },
  fk: { page: 1, box: [1181, 115, 1744, 710], name: 'Fjármagnskostnaður' },
  ar: { page: 1, box: [1181, 720, 1744, 996], name: 'Ákvörðunarreglur' },
  hl: { page: 1, box: [1181, 1006, 1744, 1421], name: 'Hvaða leið?' },
  gi: { page: 1, box: [1181, 1431, 1744, 1860], name: 'Gildrur' },
  cs: { page: 1, box: [1181, 1870, 1744, 2187], name: 'Casio og tákn' }
};

export const A4V2 = {
  label: 'Nýja blaðið (8. des.)',
  pdf,
  aidsTab: 'nytt', mineTab: 'pdf',   // myndaflipar blaðanna í spjaldinu (aids/index.js)
  note: 'Byggt á þínu blaði og öllum dæmunum í faginu. Nýtt: meðalverðbólga, jafnar afborganir, raunvirði, innbyggður vöxtur í Gordon, ávöxtun yfir mörg ár, D/E úr vægi, hámarkstap varins söluréttar, skurðpunktur, ERP, leiðavísirinn „Hvaða leið?“, „Á prófinu“, „Sjálfspróf“ og Casio-línur. Letrið er um 10% stærra. Prentaðu PDF-skjalið (A4, 100%, báðum megin).',
  html: page(0, FRONT) + page(1, BACK)
};
