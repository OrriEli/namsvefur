// HAG106G: lausnaleið fyrir hverja tegund dæma (kinds/hag106g.js), sýnd á flipanum „Leiðir“ (views/leidir.js)
// og undir skýringunni á Æfingu þegar dæmi hefur verið svarað. Hver leið hefur:
//   cue   — hvernig dæmið þekkist (orðin í spurningunni),
//   steps — skrefin í réttri röð,
//   traps — gildrurnar sem röngu valkostirnir byggja á,
//   casio — (valfrjálst) hvernig það er slegið inn á Casio fx-350ES PLUS,
//   spot  — kafli á útprentaða formúlublaðinu (SPOTS), svo „Sjá á blaðinu“ opni blaðið þar.
// SPOTS: síða (0 framhlið, 1 bakhlið) og rammi í dílum myndanna aids/hag106g-blad-1/2.png (1785 × 2526).

export const SPOTS = {
  sv: { page: 0, box: [46, 127, 586, 666], name: 'Sérvenjur námskeiðsins' },
  mv: { page: 0, box: [46, 682, 586, 1102], name: 'Markaðsvextir' },
  fi: { page: 0, box: [46, 1113, 586, 1573], name: 'Fisher og verðtrygging' },
  vr: { page: 0, box: [46, 1590, 586, 1954], name: 'Vaxtaróf' },
  ba: { page: 0, box: [46, 1958, 586, 2453], name: 'Bankar (3.8)' },
  sg: { page: 0, box: [614, 121, 1157, 512], name: 'Stök greiðsla' },
  ti: { page: 0, box: [614, 528, 1157, 869], name: 'Tíðni og virkir vextir' },
  da: { page: 0, box: [614, 880, 1157, 1232], name: 'Tímabil í dögum' },
  jg: { page: 0, box: [614, 1249, 1157, 1876], name: 'Jafngreiðslur' },
  jl: { page: 0, box: [614, 1887, 1157, 2156], name: 'Jafngreiðslulán' },
  sk: { page: 0, box: [1183, 121, 1736, 704], name: 'Verð skuldabréfs' },
  af: { page: 0, box: [1183, 715, 1736, 1028], name: 'Áfallnir vextir og krafa' },
  dd: { page: 0, box: [1183, 1034, 1736, 1491], name: 'Hlutabréf (DDM)' },
  ak: { page: 0, box: [1183, 1507, 1736, 1946], name: 'Ávöxtun og kennitölur' },
  ve: { page: 1, box: [46, 121, 586, 693], name: 'Væntigildi, efnahagur, gengi' },
  gv: { page: 1, box: [46, 710, 586, 1089], name: 'Gírun og veðkall' },
  vv: { page: 1, box: [46, 1100, 586, 1658], name: 'Valréttir og viðskipti' },
  ut: { page: 1, box: [46, 1667, 586, 1976], name: 'Útboð' },
  aa: { page: 1, box: [614, 121, 1157, 926], name: 'Ávöxtun og áhætta' },
  ca: { page: 1, box: [614, 930, 1157, 1434], name: 'CAPM' },
  am: { page: 1, box: [614, 1447, 1157, 2299], name: 'Arðsemismat' },
  fk: { page: 1, box: [1183, 121, 1736, 720], name: 'Fjármagnskostnaður' },
  ar: { page: 1, box: [1183, 726, 1736, 1084], name: 'Ákvörðunarreglur' },
  gi: { page: 1, box: [1183, 1397, 1736, 1812], name: 'Gildrur' }
};

export const LEIDIR = {
  // F1 · Fjármálaumhverfið
  'f1-ev': {
    spot: 've',
    cue: 'Tveir kostir með líkum („40% líkur á …“), spurt um væntigildi, hvor er betri eða við hvaða líkur þeir jafnast.',
    steps: ['Væntigildi hvors kosts: E(X) = Σ p<sub>i</sub> x<sub>i</sub>.', 'Jafnvægislíkur: settu E(A) = E(B) og leystu fyrir p, t.d. (1 − p) · x<sub>góð</sub> = E(B).', 'Áhættusamari kosturinn er sá sem dreifist meira, ekki sá með lægra væntigildi.'],
    traps: ['Líkur á gjaldþroti eru p, líkur á góðri niðurstöðu 1 − p.', 'Hærra væntigildi þýðir ekki minni áhætta.']
  },
  'f1-hug': {
    cue: 'Hugtakaspurning: sex lögmál fjármála, umboðsvandi, upplýsingaósamhverfa, hlutverk og skilvirkni markaða.',
    steps: ['Finndu hvaða lögmál eða hugtak er lýst í dæminu (tímavirði, áhætta og ávöxtun, dreifing, umboðsvandi, upplýsingar, orðspor).', 'Umboðsvandi: hvati umboðsmanns samræmdur við langtímahag eiganda (t.d. kaupréttir til langs tíma).', 'Útilokaðu valkosti sem lýsa öðru lögmáli.'],
    traps: ['„Ekki“-spurningar: lestu spurninguna tvisvar.']
  },

  // F2 · Markaðir, peningakerfi og stofnanir
  'f2-ltv': {
    spot: 've',
    cue: 'Íbúð eða eign keypt með láni; spurt um veðsetningarhlutfall, eigið fé eftir verðbreytingu eða hve mikið verð má falla.',
    steps: ['LTV = lán / virði; eiginfjárhlutfall = 1 − LTV.', 'Eftir verðfall: nýtt virði V(1 − d), lánið óbreytt; nýtt LTV = lán / [V(1 − d)].', 'Breyting eigin fjár: (V(1 − d) − lán) / (V − lán) − 1. Gírunin magnar sveifluna.', 'Hámarksfall áður en eigið fé hverfur = 1 − LTV.'],
    traps: ['Lánið breytist ekki þótt eignin falli.', 'Hlutfallsleg breyting eigin fjár er ekki sama og verðbreytingin.']
  },
  'f2-fx': {
    spot: 've',
    cue: 'Erlend eign keypt í krónum, gengi á dollara breytist; eða fyrirtæki með tekjur í erlendri mynt.',
    steps: ['Ávöxtun í ISK: (1 + R<sub>erl</sub>) · S<sub>1</sub> / S<sub>0</sub> − 1, þar sem S = krónur á einingu.', 'Krónan styrkist (S lækkar) ⇒ íslenskur fjárfestir í erlendri eign tapar á genginu.', 'Til að finna gengi sem núllar ávöxtun: S<sub>1</sub> = S<sub>0</sub> / (1 + R<sub>erl</sub>).'],
    traps: ['Ekki leggja ávöxtun og gengisbreytingu saman; margfalda.', 'S er krónur á dollara: hærra S = veikari króna.']
  },
  'f2-bank': {
    spot: 've',
    cue: 'Gjaldþrot með lista yfir kröfur, eða efnahagsreikningur banka og eigið fé eftir tap.',
    steps: ['Kröfuröð: skiptakostnaður → veðtryggðir → laun → óveðtryggðir (skuldabréf) → forgangshluthafar → almennir hluthafar.', 'Greiddu hverjum flokki að fullu áður en næsti fær nokkuð; sá sem lendir á mörkunum fær afganginn.', 'Endurheimt = það sem flokkur fær / krafa hans.', 'Banki: tap á eignum dregst beint frá eigin fé.'],
    traps: ['Röð í spurningunni er oft handahófskennd; raðaðu sjálfur.', 'Hluthafar fá aðeins það sem er eftir þegar allir kröfuhafar hafa fengið sitt.']
  },
  'f2-hug': {
    cue: 'Hugtakaspurning: tegundir markaða og verðbréfa, fjármálastofnanir, peningakerfið og kreppan 2008.',
    steps: ['Flokkaðu: peningamarkaður (< 1 ár) eða fjármagnsmarkaður; frum- eða eftirmarkaður; innlánsstofnun, samningsbundinn sparnaður eða fjárfestingarbanki.', 'Kreppan 2008: verðfall húsnæðis + gírun + verðbréfun + skortur á lausafé.'],
    traps: ['Lífeyrissjóðir og tryggingafélög eru ekki innlánsstofnanir.', 'Hlutabréf hafa engan gjalddaga.']
  },

  // F3 · Vextir
  'f3-prem': {
    spot: 'mv',
    cue: 'Gefnir eru sumir liðir í r = RR + IP + DRP + MRP + LP og spurt um þann sem vantar, eða borin saman ríkis- og fyrirtækjabréf.',
    steps: ['Skrifaðu jöfnuna og settu inn alla liði sem eru gefnir.', 'Ríkisbréf: DRP = LP = 0. Ríkisvíxill: aðeins RR + IP.', 'Fyrirtæki − ríki (sami líftími) = DRP + LP.', 'Verðbólguálag yfir ár k + 1 … n: (n · IP<sub>n</sub> − k · IP<sub>k</sub>) / (n − k).'],
    traps: ['Mismunur fyrirtækja- og ríkisbréfs er DRP + LP, ekki aðeins DRP.', 'Berðu saman bréf með sama líftíma.', 'Deildu með fjölda ára í bilinu, ekki n.']
  },
  'f3-fisher': {
    spot: 'fi',
    cue: 'Nafnvextir og verðbólga; raunvextir láns eða innláns; verðtryggt á móti óverðtryggðu; RIKB og RIKS.',
    steps: ['Raunvextir láns eða innláns: nákvæm Fisher, r = (1 + i) / (1 + π) − 1.', 'Verðbólguvæntingar úr RIKB og RIKS: einfaldur frádráttur, IP = r<sub>RIKB</sub> − r<sub>RIKS</sub>.', 'Jafnstöðuverðbólga: π* = (1 + i<sub>óverðtr.</sub>) / (1 + r<sub>verðtr.</sub>) − 1.', 'π > π* ⇒ lántaki velur óverðtryggt, fjárfestir verðtryggt; öfugt ef π < π*.'],
    traps: ['Nálgunin r ≈ i − π á aðeins við þegar beðið er um hana.', 'Fisher á RIKB/RIKS er röng; þar er frádráttur.', 'Lántaki og fjárfestir velja öfugt.'],
    casio: 'Sláðu inn (1 + i) ÷ (1 + π) − 1 í einu lagi, t.d. 1,085 ÷ 1,035 − 1.'
  },
  'f3-loan': {
    spot: 'da',
    cue: 'Lán eða innlán í dögum (120, 400 dagar), flatir vextir, vaxtakostnaður í krónum eða sem hlutfall.',
    steps: ['Flatir vextir: vextir = PV · r · d / 360.', 'Ósamfelldir vaxtavextir: PV(1 + r)<sup>d/360</sup>; samfelldir: PV · e<sup>r·d/360</sup>.', 'Hlutfall yfir lánstímann (ekki á ári) = vextir / höfuðstóll.', 'EAR úr dögum: (lok / upphaf)<sup>360/d</sup> − 1.'],
    traps: ['360 daga ár, ekki 365.', 'Hlutfall yfir tímabilið er ekki það sama og EAR.']
  },
  'f3-curve': {
    spot: 'vr',
    cue: 'Vaxtaróf / vaxtaferill: kenningarnar þrjár, framvirkir vextir milli ára eða hallandi ferill.',
    steps: ['Framvirkir 1 árs vextir frá ári 1 til 2: f = (1 + r<sub>2</sub>)² / (1 + r<sub>1</sub>) − 1.', 'Almennt: (1 + r<sub>n</sub>)<sup>n</sup> = (1 + r<sub>k</sub>)<sup>k</sup>(1 + f)<sup>n−k</sup>.', 'Væntingakenning: langir vextir = vænt skammtímavextir. Seljanleikakenning: álag eykst með líftíma. Markaðsskipting: aðskildir markaðir.'],
    traps: ['Framvirkir vextir eru ekki einfalt meðaltal.', 'Allar þrjár kenningarnar geta gilt samtímis.']
  },
  'f3-bank': {
    spot: 'ba',
    cue: 'Efnahagsreikningur banka: common equity, Tier 1, áhættuvegnar eignir, nýtt hlutafé eftir tap.',
    steps: ['Common equity ratio = almennt eigið fé / heildareignir.', 'Áhættuvegnar eignir: sjóður og ríki 0%, millibanka 20%, fasteignaveð 50%, önnur útlán 100%.', 'Tap á eignum dregst frá eigin fé og eignum.', 'Nýtt hlutafé X: (E + X) / (A + X) = k ⇒ X = (kA − E) / (1 − k).'],
    traps: ['Tapið lækkar bæði eigið fé og eignir.', 'Óefnislegar eignir dragast frá í Tier 1.']
  },

  // F4 · Tímavirði peninga
  'f4-single': {
    spot: 'sg',
    cue: 'Ein upphæð í dag eða í framtíð; finna FV, PV, vexti eða fjölda ára.',
    steps: ['FV = PV(1 + r)<sup>t</sup>, PV = FV / (1 + r)<sup>t</sup>.', 'Vextir: r = (FV / PV)<sup>1/t</sup> − 1.', 'Tími: t = ln(FV / PV) / ln(1 + r). Regla 72: t ≈ 72 / r%.'],
    traps: ['Flatir vextir FV = PV(1 + rt) aðeins ef þeir eru nefndir.'],
    casio: 'Brotið veldi: x<sup>■</sup> og svo (1 ÷ t). Tími: ln(FV ÷ PV) ÷ ln(1 + r).'
  },
  'f4-ear': {
    spot: 'ti',
    cue: 'Vextir greiddir m sinnum á ári, mánaðarlega, samfellt, eða EAR og APR borin saman.',
    steps: ['FV = PV(1 + r/m)<sup>t·m</sup>.', 'EAR = (1 + APR/m)<sup>m</sup> − 1; samfellt: EAR = e<sup>r</sup> − 1.', 'Úr samfelldum í ósamfellda: r<sub>ó</sub> = e<sup>r<sub>s</sub></sup> − 1, öfugt r<sub>s</sub> = ln(1 + r<sub>ó</sub>).', 'Dagar: notaðu 360 daga ár (Tímabil í dögum).'],
    traps: ['APR/m er vextir á tímabili, ekki á ári.', 'Undir einu ári gefa flatir vextir hærri EAR en ósamfelldir; samfelldir hæstir.'],
    casio: 'e<sup>x</sup> er SHIFT ln.'
  },
  'f4-ann': {
    spot: 'jg',
    cue: 'Sama upphæð á hverju ári eða mánuði: sparnaður, greiðslur, eilífðargreiðsla.',
    steps: ['FVA = PMT · [(1 + r)<sup>t</sup> − 1] / r; PVA = PMT · [1 − (1 + r)<sup>−t</sup>] / r.', 'Greitt í upphafi hvers tímabils: margfaldaðu með (1 + r).', 'Greiðsla: PMT = PVA / PVIFA eða FVA / FVIFA.', 'Mánaðarlegt: r/12 og t × 12. Eilífð: PV = PMT / r, vaxandi PMT<sub>1</sub> / (r − g).'],
    traps: ['FVIFA fyrir upphæð í framtíð, PVIFA fyrir upphæð í dag.', 'Gleyma (1 + r) ef greitt er í upphafi.']
  },
  'f4-loan': {
    spot: 'jl',
    cue: 'Jafngreiðslulán: greiðsla, vextir og afborgun einstakrar greiðslu eða eftirstöðvar eftir t greiðslur.',
    steps: ['PMT = lán / PVIFA(r; n).', 'Vextir greiðslu t: I<sub>t</sub> = B<sub>t−1</sub> · r; afborgun A<sub>t</sub> = PMT − I<sub>t</sub>.', 'Eftirstöðvar: B<sub>t</sub> = PMT · PVIFA(r; n − t), núvirði greiðslnanna sem eftir eru.'],
    traps: ['Vextir af eftirstöðvum, ekki upphaflegum höfuðstól.', 'Jafngreiðslulán ≠ jafnar afborganir.']
  },

  // F5 · Skuldabréf og hlutabréf
  'f5-bond': {
    spot: 'sk',
    cue: 'Verð skuldabréfs út frá nafnvöxtum og kröfu; tvær greiðslur á ári; íslenska eða bandaríska leiðin; YTM.',
    steps: ['Ein greiðsla á ári: P = c · PVIFA(r; n) + Par / (1 + r)<sup>n</sup>.', 'Tvær greiðslur á ári, íslenska leiðin: hver greiðsla c/2 núvirt með (1 + r)<sup>k/2</sup>.', 'Bandaríska leiðin aðeins ef beðið er um hana: r/2 og 2n; brúin EAY = (1 + r/2)² − 1.', 'Krafa > nafnvextir ⇒ undir pari; krafa = nafnvextir ⇒ á pari.'],
    traps: ['Aldrei r/2 nema bandaríska leiðin sé nefnd.', 'Gleyma nafnverðinu í lokin.']
  },
  'f5-brisk': {
    spot: 'af',
    cue: 'Bréf milli gjalddaga (hálft ár liðið), áfallnir vextir, clean og dirty price, vaxtaáhætta, verðtryggð bréf.',
    steps: ['Milli gjalddaga: núvirtu hverja greiðslu með raunverulegum tíma (0,5; 1,5; …).', 'Áfallnir vextir = c · dagar frá gjalddaga / 360; clean = dirty − áfallnir.', 'Vaxtanæmni eykst með lengri líftíma og lægri nafnvöxtum.', 'Verð og krafa hreyfast alltaf í öfuga átt.'],
    traps: ['Dirty price er það sem greitt er; clean er skráð.', 'Síðasta greiðsla eftir 3,5 ár ⇒ Par / (1 + r)<sup>3,5</sup>.']
  },
  'f5-ddm': {
    spot: 'dd',
    cue: 'Arður á hlut og vöxtur arðs: Gordon, fastur arður, tveggja þrepa vöxtur eða innbyggð krafa/vöxtur.',
    steps: ['Gordon: P<sub>0</sub> = D<sub>1</sub> / (r − g), D<sub>1</sub> = D<sub>0</sub>(1 + g).', 'Tvö þrep: arður hvers árs í fyrra þrepi; P<sub>n</sub> = D<sub>n+1</sub> / (r − g<sub>2</sub>).', 'P<sub>0</sub> = Σ D<sub>t</sub> / (1 + r)<sup>t</sup> + P<sub>n</sub> / (1 + r)<sup>n</sup>.', 'Innbyggð krafa: r = D<sub>1</sub> / P<sub>0</sub> + g.'],
    traps: ['D<sub>1</sub>, ekki D<sub>0</sub>.', 'P<sub>n</sub> byggir á D<sub>n+1</sub> og er núvirt með (1 + r)<sup>n</sup>, ekki n + 1.']
  },
  'f5-ret': {
    spot: 'ak',
    cue: 'Verð í upphafi og lok og arður; ávöxtun á tímabili eða á ári; V/H, arðgreiðsluávöxtun.',
    steps: ['R = (P<sub>1</sub> − P<sub>0</sub> + D) / P<sub>0</sub>.', 'Á ársgrundvelli: (1 + R)<sup>1/T</sup> − 1 með T í árum (mánuðir / 12).', 'Yfir mörg ár: margfaldaðu (1 + R<sub>t</sub>) saman.', 'V/H = verð / hagnaður á hlut; arðgreiðsluávöxtun = arður / verð.'],
    traps: ['Deildu með verðinu í upphafi.', 'Ekki deila eða margfalda ávöxtun beint með árum.'],
    casio: '(1 + R) x<sup>■</sup> (12 ÷ mánuðir) − 1.'
  },

  // F6 · Útboð, viðskipti og afleiður
  'f6-ipo': {
    spot: 'ut',
    cue: 'Frumútboð: sölutrygging, gengismunur, undirverðlagning eða hollenskt uppboð.',
    steps: ['Útgefandi fær P<sub>útb</sub>(1 − s) · n; útgáfukostnaður = s · P<sub>útb</sub> · n + beinn kostnaður.', 'Undirverðlagning = (P<sub>1</sub> − P<sub>útb</sub>) / P<sub>útb</sub>.', 'Hollenskt uppboð: raðaðu tilboðum frá hæsta verði; útboðsverð er verðið þar sem uppsafnað magn nær útboðnum fjölda; allir greiða það.'],
    traps: ['Undirverðlagning deilir með útboðsverðinu.', 'Í hollensku uppboði greiða allir sama verð, ekki sitt tilboð.']
  },
  'f6-trade': {
    spot: 'vv',
    cue: 'Kaup- og sölutilboð, pantanir (markaðs-, mark-, stöðvunarpantanir) eða skortsala.',
    steps: ['Kaupir á ask (sölutilboði), selur á bid (kauptilboði).', 'Spread = (ask − bid) / [(ask + bid)/2].', 'Skortsala: hagnaður = (P<sub>sala</sub> − P<sub>kaup</sub>) · n; skortsali tapar ef verð hækkar, ótakmarkað.'],
    traps: ['Seljandi fær bid, ekki ask.', 'Spread deilir með miðgildinu.']
  },
  'f6-margin': {
    spot: 'gv',
    cue: 'Hlutabréf keypt að hluta með láni: margin, veðkall, ávöxtun á eigið fé.',
    steps: ['Margin = (P · n − L) / (P · n).', 'Veðkall: P* = L / [n(1 − mm)].', 'Eigið fé í lok: EF<sub>1</sub> = P<sub>1</sub> · n − L(1 + i)<sup>t</sup>; ávöxtun = EF<sub>1</sub> / EF<sub>0</sub> − 1.', 'Innborgun til að ná viðhaldskröfu: X = L − P · n(1 − mm).'],
    traps: ['Vextir á láni: skuldin við sölu er L(1 + i)<sup>t</sup>. Engir vextir gefnir ⇒ i = 0.', 'Veðkall ræðst af láninu, ekki kaupverðinu.']
  },
  'f6-opt': {
    spot: 'vv',
    cue: 'Kaupréttur eða söluréttur með innlausnarverði og iðgjaldi; hagnaður, jafnvægisverð, varinn söluréttur.',
    steps: ['Virði á lokadegi: kaupréttur max(S − K; 0), söluréttur max(K − S; 0).', 'Hagnaður kaupanda = (virði − iðgjald) · n.', 'Jafnvægisverð: K + iðgjald (kaupréttur), K − iðgjald (söluréttur).', 'Varinn söluréttur: (S − P<sub>kaup</sub>) + max(K − S; 0) − iðgjald.'],
    traps: ['Virði réttarins er ekki hagnaður; dragðu iðgjaldið frá.', 'Hámarkstap kaupanda = iðgjald; seljandi kaupréttar: ótakmarkað.']
  },

  // F7–F8 · Ávöxtun og áhætta
  'f7-hist': {
    spot: 'aa',
    cue: 'Tafla með ávöxtun nokkurra ára: meðaltal, staðalfrávik, CV, bil.',
    steps: ['R̄ = Σ R<sub>t</sub> / T.', 's = √[Σ(R<sub>t</sub> − R̄)² / (T − 1)].', 'CV = s / R̄ (áhætta á hverja einingu ávöxtunar).', 'Bil: ±1s um 68%, ±2s um 95%, ±3s um 99,7%.'],
    traps: ['Söguleg gögn: deilt með T − 1. Sviðsmyndir: ekkert −1.', 'Dreifni er ekki staðalfrávik.', '2s, ekki 1,96s.'],
    casio: 'STAT-hamur (1-VAR): sláðu inn ávöxtunina; x̄ er meðaltalið, sx með T − 1 og σx með T.'
  },
  'f7-scen': {
    spot: 'aa',
    cue: 'Sviðsmyndir með líkum, eða eignasafn tveggja eigna með vigtum og fylgni.',
    steps: ['E(R) = Σ p<sub>i</sub>R<sub>i</sub>; σ² = Σ p<sub>i</sub>(R<sub>i</sub> − E(R))².', 'Safn: E(R<sub>p</sub>) = Σ w<sub>i</sub>E(R<sub>i</sub>).', 'σ<sub>p</sub>² = w<sub>1</sub>²σ<sub>1</sub>² + w<sub>2</sub>²σ<sub>2</sub>² + 2w<sub>1</sub>w<sub>2</sub>ρσ<sub>1</sub>σ<sub>2</sub>; svo rót.'],
    traps: ['σ<sub>p</sub> er vegið meðaltal aðeins ef ρ = 1.', 'Gleyma fylgniliðnum eða rótinni.']
  },
  'f7-capm': {
    spot: 'ca',
    cue: 'Áhættulausir vextir, beta og markaðsávöxtun eða áhættuálag; beta úr samdreifni; vanmetið eða ofmetið.',
    steps: ['E(R<sub>i</sub>) = RFR + β · [E(R<sub>M</sub>) − RFR]. Ef áhættuálagið er gefið: RFR + β · ERP.', 'β = Cov(R<sub>i</sub>, R<sub>M</sub>) / σ<sub>M</sub>² = ρ · σ<sub>i</sub> / σ<sub>M</sub>.', 'Beta safns = Σ w<sub>i</sub>β<sub>i</sub>.', 'Vænt ávöxtun > krafa ⇒ vanmetið (kaupa).'],
    traps: ['β × E(R<sub>M</sub>) í stað β × álag.', 'Áhættuálag markaðarins er þegar E(R<sub>M</sub>) − RFR.']
  },
  'f7-emh': {
    spot: 'ca',
    cue: 'Kerfis- eða fyrirtækjaáhætta, dreifing, eða skilvirkir markaðir (veikt, hálfsterkt, sterkt).',
    steps: ['Heildaráhætta = kerfisáhætta + fyrirtækjaáhætta. Dreifing eyðir aðeins fyrirtækjaáhættu; β mælir kerfisáhættu.', 'Veikt form: söguleg verð í verðinu (tæknigreining gagnast ekki).', 'Hálfsterkt: allar opinberar upplýsingar (hvorki tækni- né grunngreining). Sterkt: líka innherjaupplýsingar.'],
    traps: ['Aðeins kerfisáhætta er verðlögð.']
  },

  // F9 · Arðsemismat fjárfestinga
  'f9-npv': {
    spot: 'am',
    cue: 'Sjóðstreymi verkefnis og krafa: NPV, PI eða endurgreiðslutími.',
    steps: ['NPV = −C<sub>0</sub> + Σ CF<sub>t</sub> / (1 + r)<sup>t</sup>; jafnt flæði: −C<sub>0</sub> + CF · PVIFA(r; T).', 'PI = PV innflæðis / C<sub>0</sub> = 1 + NPV / C<sub>0</sub>.', 'Endurgreiðslutími = heil ár + eftirstöðvar / flæði næsta árs (ónúvirt).', 'Krafan: WACC ef verkefnið hefur sömu áhættu og fyrirtækið.'],
    traps: ['Núvirða með WACC, ekki k<sub>e</sub> eða k<sub>d</sub>.', 'Ekki leggja ónúvirt flæði saman.']
  },
  'f9-irr': {
    spot: 'am',
    cue: 'Spurt um innri ávöxtun (IRR) eða MIRR verkefnis.',
    steps: ['Eitt innflæði: IRR = (FV / C)<sup>1/n</sup> − 1.', 'Jafnt flæði: finndu r þar sem PVIFA(r; T) = C / CF.', 'Annars: prófaðu valkostina; IRR er þar sem NPV = 0.', 'MIRR: TV = Σ CF<sub>t</sub>(1 + r)<sup>T−t</sup>; MIRR = (TV / C)<sup>1/T</sup> − 1.'],
    traps: ['MIRR er á ári: (TV / C)<sup>1/T</sup>, ekki TV / C − 1.', 'IRR > WACC ⇔ NPV > 0.'],
    casio: 'Prófaðu valkost: sláðu NPV-línuna inn einu sinni og breyttu aðeins vöxtunum (◀ í línunni). Ef vélin hefur TABLE-ham má setja NPV sem f(X) og lesa hvar formerkið skiptir um.'
  },
  'f9-rank': {
    spot: 'ar',
    cue: 'Tvö eða fleiri verkefni, óháð eða ósamrýmanleg; hvaða sjóðstreymi telst; áhættuleiðrétt krafa.',
    steps: ['Óháð verkefni: öll með NPV > 0.', 'Ósamrýmanleg: hæsta NPV, jafnvel þótt IRR annars sé hærri.', 'Aðeins viðbótarsjóðstreymi eftir skatt: sokkinn kostnaður telst ekki; fórnarkostnaður og sjálfsát teljast.', 'Önnur áhætta en fyrirtækisins: krafa = RFR + β<sub>verkefnis</sub> · ERP.'],
    traps: ['IRR og NPV geta raðað öfugt þegar tímasetning eða stærð er ólík.', 'Sokkinn kostnaður telst aldrei.']
  },

  // F10 · Fjármagnsskipan og fjármagnskostnaður
  'f10-kd': {
    spot: 'fk',
    cue: 'Kostnaður skulda, skattaskjöldur vaxta eða áhrif lána á arðsemi eigin fjár.',
    steps: ['k<sub>d</sub> = YTM · (1 − T).', 'Skattaskjöldur = vaxtagjöld × T.', 'ROE = (EBIT − vextir)(1 − T) / EF.'],
    traps: ['YTM, ekki nafnvextir.', 'T er skatthlutfall hér, ekki fjöldi ára.']
  },
  'f10-wacc': {
    spot: 'fk',
    cue: 'Skuldir og eigið fé með kröfum: veginn fjármagnskostnaður.',
    steps: ['Vigtir á markaðsvirði: w<sub>d</sub> = D / (D + E); E = fjöldi hluta × gengi.', 'k<sub>e</sub> = RFR + β<sub>G</sub> · ERP; k<sub>d</sub> = YTM(1 − T).', 'WACC = w<sub>d</sub>k<sub>d</sub> + w<sub>e</sub>k<sub>e</sub>.'],
    traps: ['Bókfært eigið fé í stað markaðsvirðis.', 'k<sub>d</sub> fyrir skatt.', 'D/E í stað D/(D + E).']
  },
  'f10-beta': {
    spot: 'fk',
    cue: 'Gíruð og ógíruð beta: breytt skuldahlutfall, eða beta sambærilegs fyrirtækis.',
    steps: ['Afgíra við gamla D/E: β<sub>Ó</sub> = β<sub>G</sub> / [1 + (1 − T) · D/E].', 'Gíra upp við nýja D/E: β<sub>G</sub> = β<sub>Ó</sub>[1 + (1 − T) · D/E].', 'Ný k<sub>e</sub> = RFR + nýja β<sub>G</sub> · ERP.'],
    traps: ['D/E, ekki D/(D + E): skuldahlutfall 40% ⇒ D/E = 40/60.', 'Gleyma (1 − T).']
  },
  'f10-hug': {
    spot: 'fk',
    cue: 'Hugtakaspurning um fjármagnsskipan: skuldir og eigið fé, áhætta af skuldum, U-laga WACC.',
    steps: ['Skuldir eru ódýrari (skattaskjöldur) en auka fjárhagslega áhættu; k<sub>e</sub> hækkar með gírun.', 'WACC lækkar fyrst með skuldum og hækkar svo þegar gjaldþrotakostnaður vex (U-lögun).'],
    traps: ['Fjármagnsskipan (langtíma) ≠ fjármálaskipan (allar skuldir).']
  }
};
