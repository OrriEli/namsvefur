// „Rétta formúlan“ (views/formulur.js, á flipanum Leiðir, ?d=2): fjórar útgáfur af formúlu, ein rétt og þrjár með
// algengustu villunum í dæmunum (D₀ í stað D₁, r/2, T í stað T − 1, gleymdur skattur, D/(D + E) …). Hver röng útgáfa
// hefur skýringu. `spot` er kafli á formúlublaðinu (sömu lyklar og í hag106g-leidir.js), `kind` tegundin sem æfa má.
// F(nafn, spurning, rétt, [[rangt, af hverju], …], spot, kind)

const F = (name, q, right, wrong, spot, kind) => ({ name, q, right, wrong: wrong.map(([tex, why]) => ({ tex, why })), spot, kind });

export const FORMULAS = [
  F('Gordon', 'Verð hlutabréfs með föstum vexti arðs til eilífðar:', 'P_0 = \\dfrac{D_1}{r-g}', [
    ['P_0 = \\dfrac{D_0}{r-g}', 'Teljarinn er arður <b>næsta</b> árs, \\(D_1 = D_0(1+g)\\).'],
    ['P_0 = \\dfrac{D_1}{r+g}', 'Vöxturinn dregst frá kröfunni: hærri vöxtur ⇒ hærra verð.'],
    ['P_0 = \\dfrac{D_1}{r} - g', 'Nefnarinn er \\(r - g\\), ekki \\(r\\).']], 'dd', 'f5-ddm'),
  F('Tvö þrep', 'Lokavirðið í tveggja þrepa arðgreiðslulíkani, og hvernig það er núvirt:', 'P_0 = \\ldots + \\dfrac{D_{n+1}/(r-g_2)}{(1+r)^n}', [
    ['P_0 = \\ldots + \\dfrac{D_{n}/(r-g_2)}{(1+r)^n}', '\\(P_n\\) byggir á arði <b>næsta</b> árs, \\(D_{n+1} = D_n(1+g_2)\\).'],
    ['P_0 = \\ldots + \\dfrac{D_{n+1}/(r-g_2)}{(1+r)^{n+1}}', '\\(P_n\\) er virðið í lok árs \\(n\\) og er núvirt um \\(n\\) ár.'],
    ['P_0 = \\ldots + \\dfrac{D_{n+1}/(r-g_1)}{(1+r)^n}', 'Eftir \\(n\\) gildir síðari vöxturinn, \\(g_2\\).']], 'dd', 'f5-ddm'),
  F('Innbyggður vöxtur', 'Vöxturinn sem gengið \\(P_0\\) felur í sér, þegar síðasti arður \\(D_0\\) og krafan \\(r\\) eru gefin:', 'g = \\dfrac{P_0\\,r - D_0}{P_0 + D_0}', [
    ['g = r - \\dfrac{D_0}{P_0}', 'Á aðeins við ef <b>næsti</b> arður er gefinn: \\(g = r - D_1/P_0\\).'],
    ['g = \\dfrac{P_0\\,r - D_0}{P_0}', 'Leystu \\(P_0(r - g) = D_0(1+g)\\): \\(g\\) kemur fyrir báðum megin.'],
    ['g = \\dfrac{P_0\\,r + D_0}{P_0 - D_0}', 'Formerkin snúa öfugt.']], 'dd', 'f5-ddm'),
  F('Raunvextir', 'Raunvextir láns eða innláns (sérvenja námskeiðsins):', 'r = \\dfrac{1+i}{1+\\pi} - 1', [
    ['r = (1+i)(1+\\pi) - 1', 'Margfaldar í stað þess að deila; þetta er nafnvaxtastig ofan á verðbólgu.'],
    ['r = \\dfrac{1+\\pi}{1+i} - 1', 'Öfugt brot: gefur neikvæða raunvexti þegar \\(i > \\pi\\).'],
    ['r = \\dfrac{1+i}{1-\\pi} - 1', 'Fisher: \\((1+i) = (1+r)(1+\\pi)\\), með plús.']], 'fi', 'f3-fisher'),
  F('Jafnstöðuverðbólga', 'Verðbólgan sem gerir verðtryggt og óverðtryggt lán jafndýr:', '\\pi^* = \\dfrac{1+i_{\\text{óverðtr.}}}{1+r_{\\text{verðtr.}}} - 1', [
    ['\\pi^* = \\dfrac{1+r_{\\text{verðtr.}}}{1+i_{\\text{óverðtr.}}} - 1', 'Öfugt brot.'],
    ['\\pi^* = (1+i_{\\text{óverðtr.}})(1+r_{\\text{verðtr.}}) - 1', 'Deila, ekki margfalda.'],
    ['\\pi^* = i_{\\text{óverðtr.}} / r_{\\text{verðtr.}}', 'Hlutfall vaxtanna er ekki verðbólga.']], 'fi', 'f3-fisher'),
  F('RIKB og RIKS', 'Verðbólguvæntingar markaðarins úr ríkisbréfum (sérvenja námskeiðsins):', '\\mathrm{IP} = r_{\\mathrm{RIKB}} - r_{\\mathrm{RIKS}}', [
    ['\\mathrm{IP} = \\dfrac{1+r_{\\mathrm{RIKB}}}{1+r_{\\mathrm{RIKS}}} - 1', 'Nákvæm Fisher er fyrir raunvexti láns; RIKB − RIKS er einfaldur frádráttur.'],
    ['\\mathrm{IP} = r_{\\mathrm{RIKS}} - r_{\\mathrm{RIKB}}', 'Óverðtryggða krafan er hærri; frádrátturinn snýr öfugt.'],
    ['\\mathrm{IP} = \\tfrac12(r_{\\mathrm{RIKB}} + r_{\\mathrm{RIKS}})', 'Meðaltal krafnanna er ekki verðbólguálag.']], 'sv', 'f3-fisher'),
  F('Framvirkir vextir', '1 árs framvirkir vextir frá ári 1 til árs 2:', 'f_{1,2} = \\dfrac{(1+r_2)^2}{1+r_1} - 1', [
    ['f_{1,2} = \\tfrac12(r_1 + r_2)', 'Meðaltal er ekki framvirkir vextir.'],
    ['f_{1,2} = \\dfrac{1+r_2}{1+r_1} - 1', '2 ára krafan gildir í tvö ár: \\((1+r_2)^2\\).'],
    ['f_{1,2} = (1+r_2)^2(1+r_1) - 1', 'Deila með fyrsta árinu, ekki margfalda.']], 'vr', 'f3-curve'),
  F('EAR', 'Virkir ársvextir þegar vextir eru greiddir m sinnum á ári:', '\\mathrm{EAR} = \\Big(1 + \\dfrac{\\mathrm{APR}}{m}\\Big)^m - 1', [
    ['\\mathrm{EAR} = (1 + \\mathrm{APR})^m - 1', 'Vextir hvers tímabils eru APR/m.'],
    ['\\mathrm{EAR} = \\Big(1 + \\dfrac{\\mathrm{APR}}{m}\\Big)^{1/m} - 1', 'Veldið er fjöldi tímabila á ári, m.'],
    ['\\mathrm{EAR} = e^{\\mathrm{APR}/m} - 1', 'Þetta er hvorki ósamfellt né samfellt (samfellt væri \\(e^{\\mathrm{APR}} - 1\\)).']], 'ti', 'f4-ear'),
  F('Samfelldir vextir', 'Virkir ársvextir samfelldra vaxta r:', '\\mathrm{EAR} = e^{r} - 1', [
    ['\\mathrm{EAR} = \\ln(1+r)', 'Þetta er öfuga áttin: samfelldir vextir úr ósamfelldum.'],
    ['\\mathrm{EAR} = e^{r}', 'Muna −1: \\(e^r\\) er lokavirði einnar krónu, ekki vextirnir.'],
    ['\\mathrm{EAR} = (1+r)^{e} - 1', 'Veldisfallið er \\(e^r\\).']], 'ti', 'f4-ear'),
  F('Flatir vextir í dögum', 'Lokavirði með flötum vöxtum í d daga (sérvenja námskeiðsins):', '\\mathrm{FV} = \\mathrm{PV}\\Big(1 + r\\,\\dfrac{d}{360}\\Big)', [
    ['\\mathrm{FV} = \\mathrm{PV}(1+r)^{d/360}', 'Þetta eru ósamfelldir vaxtavextir, ekki flatir.'],
    ['\\mathrm{FV} = \\mathrm{PV}\\Big(1 + r\\,\\dfrac{d}{365}\\Big)', '360 daga ár í námskeiðinu.'],
    ['\\mathrm{FV} = \\mathrm{PV}(1 + r\\,d)', 'r er á ári: margfalda með hlutfalli úr ári.']], 'da', 'f3-loan'),
  F('PVIFA', 'Núvirðisstuðull jafngreiðslu:', '\\mathrm{PVIFA} = \\dfrac{1 - (1+r)^{-t}}{r}', [
    ['\\dfrac{(1+r)^{t} - 1}{r}', 'Þetta er FVIFA, fyrir framtíðarvirði.'],
    ['\\dfrac{1 - (1+r)^{t}}{r}', 'Veldið er neikvætt: \\((1+r)^{-t}\\).'],
    ['\\dfrac{1}{(1+r)^t}', 'Þetta er núvirði einnar greiðslu.']], 'jg', 'f4-ann'),
  F('Greitt í upphafi', 'Núvirði jafngreiðslu sem greidd er í upphafi hvers árs:', '\\mathrm{PVAD} = \\mathrm{PVA}\\,(1+r)', [
    ['\\mathrm{PVAD} = \\mathrm{PVA}/(1+r)', 'Hver greiðsla kemur ári fyrr, svo virðið hækkar.'],
    ['\\mathrm{PVAD} = \\mathrm{PVA} + r', 'Margfalda með \\((1+r)\\).'],
    ['\\mathrm{PVAD} = \\mathrm{PVA}\\,(1+r)^t', 'Aðeins eitt tímabil færist.']], 'jg', 'f4-ann'),
  F('Eftirstöðvar', 'Eftirstöðvar jafngreiðsluláns eftir t af n greiðslum:', 'B_t = \\mathrm{PMT}\\cdot\\mathrm{PVIFA}(r;\\,n-t)', [
    ['B_t = \\mathrm{PMT}\\cdot\\mathrm{PVIFA}(r;\\,t)', 'Núvirði greiðslnanna sem <b>eftir eru</b>, \\(n - t\\).'],
    ['B_t = L - t\\cdot\\mathrm{PMT}', 'Greiðslurnar eru líka vextir, ekki aðeins afborgun.'],
    ['B_t = L - t \\cdot L/n', 'Það á við jafnar afborganir, ekki jafngreiðslulán.']], 'jl', 'f4-loan'),
  F('Íslenska leiðin', 'Verð skuldabréfs með tveimur greiðslum á ári (sérvenja námskeiðsins):', 'P = \\sum_{k=1}^{2n}\\dfrac{c/2}{(1+r)^{k/2}} + \\dfrac{\\mathrm{Par}}{(1+r)^n}', [
    ['P = \\sum_{k=1}^{2n}\\dfrac{c/2}{(1+r/2)^{k}} + \\dfrac{\\mathrm{Par}}{(1+r/2)^{2n}}', 'Þetta er bandaríska leiðin; aðeins ef beðið er um hana.'],
    ['P = \\sum_{k=1}^{2n}\\dfrac{c}{(1+r)^{k/2}} + \\dfrac{\\mathrm{Par}}{(1+r)^n}', 'Hver greiðsla er hálfir ársvextir, c/2.'],
    ['P = \\sum_{k=1}^{2n}\\dfrac{c/2}{(1+r)^{k}} + \\dfrac{\\mathrm{Par}}{(1+r)^{2n}}', 'Tíminn er í árum: 0,5; 1; 1,5 … ár.']], 'sk', 'f5-bond'),
  F('Áfallnir vextir', 'Áfallnir vextir d dögum eftir síðustu greiðslu:', 'c\\cdot\\dfrac{d}{360}', [
    ['c\\cdot\\dfrac{d}{365}', '360 daga ár í námskeiðinu.'],
    ['c\\cdot\\dfrac{360-d}{360}', 'Það eru dagarnir <b>frá</b> síðustu greiðslu sem telja.'],
    ['c\\cdot d', 'c er á ári.']], 'af', 'f5-brisk'),
  F('YTM-nálgun', 'Nálgun á ávöxtunarkröfu skuldabréfs:', '\\mathrm{YTM} \\approx \\dfrac{c + (\\mathrm{Par}-P)/n}{(\\mathrm{Par}+P)/2}', [
    ['\\mathrm{YTM} \\approx c/P', 'Þetta er current yield; hún sleppir hækkuninni upp í nafnverð.'],
    ['\\mathrm{YTM} \\approx \\dfrac{c + (\\mathrm{Par}-P)/n}{P}', 'Nefnarinn er meðaltal verðs og nafnverðs.'],
    ['\\mathrm{YTM} \\approx \\dfrac{c + (P-\\mathrm{Par})/n}{(\\mathrm{Par}+P)/2}', 'Bréf undir pari hækkar upp í Par: \\((\\mathrm{Par} - P)\\).']], 'af', 'f5-bond'),
  F('Á ársgrundvelli', 'Ávöxtun R á T árum (t.d. T = 4/12) umreiknuð á ár:', '(1+R)^{1/T} - 1', [
    ['R/T', 'Ávöxtun er margfölduð saman, ekki deilt línulega.'],
    ['(1+R)^{T} - 1', 'Veldið er 1/T.'],
    ['(1 + R/T)^{T} - 1', 'Þetta blandar saman tveimur aðferðum.']], 'ak', 'f5-ret'),
  F('Sögulegt staðalfrávik', 'Staðalfrávik ávöxtunar úr T árum af gögnum:', 's = \\sqrt{\\dfrac{\\sum(R_t - \\bar R)^2}{T-1}}', [
    ['s = \\sqrt{\\dfrac{\\sum(R_t - \\bar R)^2}{T}}', 'Söguleg gögn: deilt með T − 1. (Sviðsmyndir: vegið með líkum.)'],
    ['s = \\dfrac{\\sum(R_t - \\bar R)^2}{T-1}', 'Þetta er dreifnin; muna rótina.'],
    ['s = \\dfrac{\\sum|R_t - \\bar R|}{T-1}', 'Frávikin eru sett í annað veldi.']], 'aa', 'f7-hist'),
  F('Staðalfrávik safns', 'Dreifni safns tveggja eigna:', '\\sigma_p^2 = w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho\\sigma_1\\sigma_2', [
    ['\\sigma_p = w_1\\sigma_1 + w_2\\sigma_2', 'Á aðeins við ef ρ = 1.'],
    ['\\sigma_p^2 = w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2', 'Fylgniliðinn vantar.'],
    ['\\sigma_p^2 = w_1\\sigma_1^2 + w_2\\sigma_2^2 + 2w_1w_2\\rho\\sigma_1\\sigma_2', 'Vigtirnar eru í öðru veldi.']], 'aa', 'f7-scen'),
  F('CAPM', 'Ávöxtunarkrafa samkvæmt CAPM:', 'E(R_i) = \\mathrm{RFR} + \\beta_i\\,[E(R_M) - \\mathrm{RFR}]', [
    ['E(R_i) = \\mathrm{RFR} + \\beta_i\\,E(R_M)', 'Beta margfaldar <b>áhættuálagið</b>, ekki markaðsávöxtunina.'],
    ['E(R_i) = \\beta_i\\,[E(R_M) - \\mathrm{RFR}]', 'Áhættulausu vextina vantar.'],
    ['E(R_i) = E(R_M) + \\beta_i\\,\\mathrm{RFR}', 'Hlutverkunum er víxlað.']], 'ca', 'f7-capm'),
  F('Beta', 'Beta út frá gögnum:', '\\beta = \\dfrac{\\mathrm{Cov}(R_i, R_M)}{\\sigma_M^2}', [
    ['\\beta = \\dfrac{\\mathrm{Cov}(R_i, R_M)}{\\sigma_i\\,\\sigma_M}', 'Þetta er fylgnin ρ.'],
    ['\\beta = \\dfrac{\\mathrm{Cov}(R_i, R_M)}{\\sigma_i^2}', 'Deilt með dreifni <b>markaðarins</b>.'],
    ['\\beta = \\sigma_i / \\sigma_M', 'Á aðeins við ef ρ = 1.']], 'ca', 'f7-capm'),
  F('WACC', 'Veginn fjármagnskostnaður (YTM skulda gefin fyrir skatt):', '\\mathrm{WACC} = w_d\\,\\mathrm{YTM}(1-T) + w_e\\,k_e', [
    ['\\mathrm{WACC} = w_d\\,\\mathrm{YTM} + w_e\\,k_e', 'Skattaskjöldurinn: kostnaður skulda eftir skatt.'],
    ['\\mathrm{WACC} = (w_d\\,\\mathrm{YTM} + w_e\\,k_e)(1-T)', 'Aðeins vextir skulda eru frádráttarbærir.'],
    ['\\mathrm{WACC} = \\tfrac12[\\mathrm{YTM}(1-T) + k_e]', 'Vegið með markaðsvirði, ekki jafnt.']], 'fk', 'f10-wacc'),
  F('Ógíruð beta', 'Beta án skulda:', '\\beta_{\\text{Ó}} = \\dfrac{\\beta_G}{1 + (1-T)\\,D/E}', [
    ['\\beta_{\\text{Ó}} = \\dfrac{\\beta_G}{1 + (1-T)\\,D/(D+E)}', 'D/E, ekki skuldahlutfallið D/(D + E).'],
    ['\\beta_{\\text{Ó}} = \\dfrac{\\beta_G}{1 + D/E}', 'Muna \\((1-T)\\).'],
    ['\\beta_{\\text{Ó}} = \\beta_G\\,[1 + (1-T)\\,D/E]', 'Þetta er að gíra upp, ekki aflétta.']], 'fk', 'f10-beta'),
  F('MIRR', 'Breytt innri ávöxtun á T árum:', '\\mathrm{MIRR} = \\Big(\\dfrac{\\mathrm{TV}}{\\mathrm{PV}_{\\text{útfl.}}}\\Big)^{1/T} - 1', [
    ['\\mathrm{MIRR} = \\dfrac{\\mathrm{TV}}{\\mathrm{PV}_{\\text{útfl.}}} - 1', 'Þetta er heildarávöxtun yfir T ár, ekki á ári.'],
    ['\\mathrm{MIRR} = \\Big(\\dfrac{\\mathrm{PV}_{\\text{útfl.}}}{\\mathrm{TV}}\\Big)^{1/T} - 1', 'Öfugt brot.'],
    ['\\mathrm{MIRR} = \\Big(\\dfrac{\\mathrm{TV}}{\\mathrm{PV}_{\\text{útfl.}}}\\Big)^{T} - 1', 'Veldið er 1/T.']], 'am', 'f9-irr'),
  F('Veðkall', 'Gengið þar sem fjárfestir með lán L og n hluti fær veðkall:', 'P^* = \\dfrac{L}{n(1 - mm)}', [
    ['P^* = \\dfrac{L}{n\\cdot mm}', 'Eigið fé er hlutfallið mm: \\((Pn - L)/(Pn) = mm\\).'],
    ['P^* = P_0(1 - mm)', 'Veðkallið ræðst af láninu, ekki kaupverðinu.'],
    ['P^* = \\dfrac{L}{n}(1 + mm)', 'Leystu \\((Pn - L)/(Pn) = mm\\) fyrir P.']], 'gv', 'f6-margin'),
  F('Ávöxtun á eigið fé', 'Gíruð ávöxtun á eigið fé eftir t ár (lán L á vöxtum i):', '\\dfrac{P_1 n - L(1+i)^t}{\\mathrm{EF}_0} - 1', [
    ['\\dfrac{P_1 n - L}{\\mathrm{EF}_0} - 1', 'Vöxtum lánsins er sleppt.'],
    ['\\dfrac{P_1 - P_0}{P_0}', 'Þetta er ávöxtun bréfsins sjálfs, án gírunar.'],
    ['\\dfrac{P_1 n - L(1+i)^t}{P_1 n} - 1', 'Deilt með eigin fé í upphafi.']], 'gv', 'f6-margin'),
  F('Varinn söluréttur', 'Hámarkstap þess sem á hlut (keyptan á P) og söluréttinn (K, iðgjald):', 'P - K + \\text{iðgjald}', [
    ['\\text{iðgjald}', 'Iðgjaldið er hámarkstap þess sem á <b>aðeins</b> réttinn.'],
    ['P - K', 'Iðgjaldið bætist við tapið.'],
    ['K - P + \\text{iðgjald}', 'Formerkin snúa öfugt; tapið er frá kaupverði niður í K.']], 'vv', 'f6-opt'),
  F('Undirverðlagning', 'Undirverðlagning í frumútboði:', '\\dfrac{P_1 - P_{\\text{útb}}}{P_{\\text{útb}}}', [
    ['\\dfrac{P_1 - P_{\\text{útb}}}{P_1}', 'Deilt með útboðsverðinu.'],
    ['\\dfrac{P_{\\text{útb}} - P_1}{P_{\\text{útb}}}', 'Formerkið snýr öfugt.'],
    ['P_{\\text{útb}}(1 - s)', 'Þetta er það sem útgefandinn fær á hlut.']], 'ut', 'f6-ipo'),
  F('Hámarksfall', 'Hve mikið má eignaverð falla áður en eigið fé í henni hverfur (veðsetningarhlutfall LTV):', '1 - \\mathrm{LTV}', [
    ['\\mathrm{LTV}', 'LTV er hlutur lánsins; eigið fé er afgangurinn.'],
    ['1/\\mathrm{LTV}', 'Fallið er hlutfall eigin fjár af virðinu.'],
    ['\\dfrac{1-\\mathrm{LTV}}{\\mathrm{LTV}}', 'Það er eigið fé sem hlutfall af láninu, ekki af virðinu.']], 've', 'f2-ltv'),
  F('D/E úr skuldahlutfalli', 'Skuldahlutfallið er \\(w_d = D/(D+E)\\). Hvert er D/E?', 'D/E = \\dfrac{w_d}{1 - w_d}', [
    ['D/E = w_d', 'Það er D/(D + E), ekki D/E.'],
    ['D/E = \\dfrac{1 - w_d}{w_d}', 'Það er E/D.'],
    ['D/E = 1 - w_d', 'Það er vægi eigin fjár.']], 'fk', 'f10-beta')
];
