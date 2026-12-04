// HAG103G: breytingar á áætlun gömlu síðunnar (26. nóv. 2026). Fyrra fulla lokaprófið var 26. nóv., daginn eftir
// HAG101G og fimm dögum fyrir HAG108G (1. des.). Það er fært á 2. des., daginn eftir HAG108G, og yfirferð
// villnanna úr því fylgir sama dag. Dagarnir halda sæti sínu í áætluninni, því hök eru vistuð eftir númeri dags.
// Spurningar sem vísuðu í það sem sést ekki (myndir, MT-fyrirlestra, glærur) eru umorðaðar í `rewrite` (3. des.).


const rewrite = {
  // ---------- vantaði gögn ----------
  x13: { q: 'Tvö fyrirtæki velja samtímis hvort þau fjárfesta. Hagnaður (A, B):<table class="dt"><tr><th></th><th>B fjárfestir</th><th>B fjárfestir ekki</th></tr><tr><td>A fjárfestir</td><td>10, 10</td><td>−5, 2</td></tr><tr><td>A fjárfestir ekki</td><td>2, −5</td><td>2, 2</td></tr></table>Fjárfesting borgar sig aðeins ef hitt fyrirtækið fjárfestir líka. Hvað einkennir jafnvægin?' },
  d07: { q: `Tollur t er lagður á innflutta vöru, svo verðið innanlands hækkar úr heimsmarkaðsverðinu P<sub>W</sub> í P<sub>W</sub> + t. Hvert er allratapið?` },
  // ---------- háð mynd, minnisblaði eða fyrirlestri ----------
  d05: { q: `Land sem hefur ekki stundað viðskipti opnar fyrir þau. Heimsmarkaðsverð (P<sub>W</sub>) er HÆRRA en innlent jafnvægisverð (P<sub>D</sub>). Hvernig breytist ábatinn?` },
  'H25-18': { q: 'Hvert er EKKI eitt af almennum hlutverkum bindiskyldu í nútíma peningakerfi, eins og Seðlabanki Íslands lýsir þeim?' },
  p35: { q: 'Hver eru þrjú helstu hlutverk bindiskyldu í nútíma peningakerfi, að mati Seðlabanka Íslands?' },
  p22: { q: 'Hvaða hlutverk peninga uppfylla rafmyntir (t.d. Bitcoin)? Hafðu í huga hve sveiflukennt verð þeirra er og hve fáir taka við þeim sem greiðslu.' },
  p26: { q: 'Hvenær er talað um óðaverðbólgu, samkvæmt algengustu skilgreiningunni (Cagan)?' },
  p32: { q: 'Á árunum 2000–2009 óx M3 um ~19% á ári en verðbólga var aðeins ~6% og raunhagvöxtur um 4% að meðaltali. Hvernig má skýra þessa undantekningu frá peningamagnskenningunni?' },
  x08: { q: 'Hong Kong og Singapúr hafa nær engar náttúruauðlindir en mjög mikla framleiðni. Hvað sýna þessi hagkerfi?' },
  a02: { q: 'Halli AD-ferilsins skýrist af auðsáhrifum, vaxtaáhrifum og gengisáhrifum. Hver þeirra vega líklega mest, jafnvel í opnu hagkerfi eins og Íslandi?' },
  h13: { q: 'Hver var staða íslenska hagkerfisins eftir viðbrögðin við COVID-19 (lágir vextir og örvun 2020–21)?' },
  b08: { q: 'Á 10. áratugnum fylgdi Ísland framboðsstefnu: EES-samningurinn, einkavæðing og frjálsari fjármagnsmarkaðir. Hvaða lærdóm má draga af því sem gerðist í kjölfarið?' },
  e06: { q: 'Maastricht-skilyrðin og staða Íslands:<table class="dt"><tr><th>Skilyrði</th><th>Viðmið</th><th>Ísland</th></tr><tr><td>Verðbólga</td><td>≤ 2,7%</td><td>4,8%</td></tr><tr><td>Langtímavextir</td><td>≤ 5,1%</td><td>≈ 7,0%</td></tr><tr><td>Halli hins opinbera</td><td>≤ 3% af VLF</td><td>2,6%</td></tr><tr><td>Skuldir hins opinbera</td><td>≤ 60% af VLF</td><td>≈ 57%</td></tr><tr><td>ERM II</td><td>≥ 2 ár</td><td>engin aðild</td></tr></table>Hvaða skilyrði uppfyllir Ísland EKKI?' },
  // ---------- vísunin skipti engu ----------
  'L24-11': { q: 'Lorenz-kúrfan er bláa línan á myndinni. Stjórnvöld lækka mikið tekjuskatt á hæstu tekjur og lækka fjármagnstekjuskatt. Hvernig breytist teikningin?' },
  'L24-49': { q: 'Phillips-kúrfan á Íslandi 1960–1989 hliðraðist ítrekað til. Hvaða þættir geta gert það að verkum að Phillips-kúrfan hliðrist til?' },
  'L25-42': { q: 'AS-AD á Íslandi. Fyrir kosningar eykur ríkisstjórnin útgjöld varanlega án skattabreytinga, en nú hækkar Seðlabankinn stýrivexti í samræmi við áhrifin. Afleiðingar til skamms (1) og langs tíma (2)?' },
  p05: { q: 'Anna tók 100 kr. lán hjá Banka B og lánsféð var lagt inn á reikning hennar í sama banka. Ári síðar greiðir hún 10 kr. afborgun af láninu af þeim reikningi. Hvað gerist við peningamagn (M3)?' },
  p29: { q: 'Óvænt verðbólga verður meiri en búist var við. Hverjir tapa á þeirri endurdreifingu auðs sem hún veldur?' },
  p31: { q: 'Verðbólga ein og sér dregur ekki úr kaupmætti til lengri tíma. Hvað ræður kaupmætti launa til langs tíma?' },
  v17: { q: 'Hvað skýrir lág laun hjúkrunarfræðinga og kennara, út frá markaðsáhrifum vinnuveitenda?' },
  v18: { q: 'Vinnuafl er 100 ársverk (5.200 vikur). 3 eru atvinnulausir í heilt ár (156 vikur) og 52 eru atvinnulausir í eina viku hver (52 vikur). Hve stór hluti af heildaratvinnuleysinu (í vikum) er langtímaatvinnuleysi?' },
  o09: { q: 'Raungengi krónunnar lækkar. Hvað gerist?' },
  o12: { q: 'Hvert af eftirfarandi er EKKI takmörkun á kaupmáttarjafnvirðiskenningunni?' },
  r04: { q: 'Hvers vegna eykst VLF ekki þótt innflutningur dragist saman?' },
  r10: { q: 'Óverðtryggðir fastir vextir til 3 ára eru 8,75% en verðtryggðir 4,64%. Samkvæmt einfaldri nálgun, hvað endurspeglar munurinn?' },
  x12: { q: 'Hvers vegna sveiflast einkaneysla minna en fjárfesting?' },
  x14: { q: 'Hvað af eftirfarandi er EKKI einkenni misheppnaðs kapítalisma (t.d. í Argentínu)?' },
  x15: { q: 'Hvers vegna varð fyrsta iðnbyltingin í Bretlandi?' },
  x17: { q: 'Hvað er „creative destruction“ í tengslum við iðnbyltinguna?' },
  j08: { q: 'Hver er afstaða frjálshyggju (e. libertarianism) til endurdreifingar tekna?' },
  d03: { q: 'Nautgripabóndi framleiðir 1 kg af kjöti á kostnað 2 kg af kartöflum; kartöflubóndi á kostnað 4 kg. Hvert er mögulegt verð á 1 kg af kjöti í viðskiptum þeirra?' },
  d08: { q: 'Hvað greinir innflutningskvóta frá tolli?' },
  d09: { q: 'Hvert af eftirfarandi er EKKI eitt af helstu rökum fyrir viðskiptatakmörkunum?' },
  d10: { q: 'Bandaríkin (rík af fjármagni) og Kína (rík af vinnuafli) hefja viðskipti; Kína sérhæfir sig í vinnuaflsfrekum símum, BNA í fjármagnsfrekum flugvélum. Hverjir græða mest?' },
  g03: { q: 'Hagkerfi framleiðir fisk og minjagripi. Hvers vegna er framleiðslumöguleikajaðar þess boginn (en ekki bein lína)?' },
  g06: { q: 'Hvað er markaðsbrestur?' },
  g07: { q: 'Hvað segir „fallandi jaðarframleiðni“ um lærdóm, t.d. þegar þú bætir við sífellt fleiri klukkustundum af lestri fyrir próf?' },
  a03: { q: 'Hvers vegna eru auðsáhrifin veik á Íslandi?' },
  a13: { q: 'Hver er EKKI ein af þremur lykilstaðreyndum um hagsveiflur?' },
  a17: { q: 'Framleiðsla er undir framleiðslugetu eftir að AD hliðraðist til vinstri. Hvað færir hagkerfið sjálfkrafa aftur í langtímajafnvægi?' },
  h03: { q: 'Hvar ráðast vextir til skamms tíma og til langs tíma?' },
  h19: { q: 'Hvers vegna hjaðnar verðbólga hægt eftir langvarandi verðbólgu?' },
  f06: { q: 'Hvernig er hægt að lækka verðbólgu með litlum kostnaði?' },
  f09: { q: 'Hvers vegna hafa flest ríki sjálfstæða seðlabanka?' },
  f12: { q: 'Hvað gerðist í peningamálum Tyrklands 2020–2026?' },
  f14: { q: 'Verðbólguvæntingar (πᴱ) eru 2% og samið er um 2% launahækkun, en raunveruleg verðbólga verður 6%. Hvað gerist á tímabilinu?' },
  f15: { q: 'Árið 2026 hækkuðu bæði atvinnuleysi (4,4% → 6,4%) og verðbólga (4,1% → 5,4%) á Íslandi. Hvernig má túlka það?' },
  c01: { q: 'Hvernig byrjaði heimskreppan mikla?' },
  c02: { q: 'Hvað einkenndi fjármálakreppuna á Íslandi 2008?' },
  u06: { q: 'Hvert af eftirfarandi er EKKI leið til að leiðrétta ytri áhrif?' }
};

// Skipulag lokaprófs 2026 (Canvas, 4. des.): gróf skipting eftir efni, hér miðgildi hvers bils af 50 spurningum.
//   Mikilvægustu stærðir 6–10% (rei 3, gru 1) · Hagvöxtur 6–10% (vox 4) · Ójöfnuður 4–6% (ojo 2)
//   Vinnumarkaður 6–10% (vin 4) · Sparnaður, peningar og bankar 16–18% (pen 5, spa 4)
//   Alþjóðaviðskipti og opin hagkerfi 16–18% (vid 4, opi 4) · Keynes og IS-LM 6–10% (key 4)
//   AS-AD 16–18% (asd 4, hag 3, frb 1, kre 1; MT32 er ekki nefnt í skiptingunni) · Phillips 6–10% (phi 4) · Myntsvæði 4–6% (evr 2)
//   MT34 (sjálfbærnihagfræði) er ekki til prófs: flokkurinn umh fær `off` og 0 spurningar.
const QUOTA = { key: 4, asd: 4, hag: 3, phi: 4, frb: 1, kre: 1, evr: 2, pen: 5, vin: 4, opi: 4, rei: 3, vox: 4, ojo: 2, spa: 4, vid: 4, gru: 1 };
const SECOND = { key: 4, asd: 4, hag: 3, phi: 4, frb: 1, kre: 1, evr: 2 };
const S2 = 'Seinni hlutinn · nýtt efni', F1 = 'Fyrri hlutinn · efni hlutaprófsins';
const topics = [
  { id: 'key', name: 'Keynes og IS-LM', ref: 'MT26–27', part: S2 },
  { id: 'asd', name: 'Heildarframboð og -eftirspurn', ref: 'MT28', part: S2 },
  { id: 'hag', name: 'Peningastefna og ríkisfjármál', ref: 'MT29', part: S2 },
  { id: 'phi', name: 'Phillips-kúrfan og Taylor-regla', ref: 'MT30', part: S2 },
  { id: 'frb', name: 'Framboðsstefna', ref: 'MT31', part: S2 },
  { id: 'kre', name: 'Fjármálakreppur', ref: 'MT32', part: S2 },
  { id: 'evr', name: 'Evran og myntsvæði', ref: 'MT33', part: S2 },
  { id: 'pen', name: 'Peningar, bankar og verðbólga', ref: 'MT24', part: F1 },
  { id: 'vin', name: 'Vinnumarkaður og atvinnuleysi', ref: 'MT15, 22', part: F1 },
  { id: 'opi', name: 'Opið hagkerfi', ref: 'MT25', part: F1 },
  { id: 'rei', name: 'Fastir reikningar og mælingar', ref: 'MT20, 23', part: F1 },
  { id: 'vox', name: 'Hagvöxtur og Solow', ref: 'MT20–21', part: F1 },
  { id: 'ojo', name: 'Ójöfnuður og fátækt', ref: 'MT16', part: F1 },
  { id: 'spa', name: 'Sparnaður og lánsfjármarkaður', ref: 'MT23', part: F1 },
  { id: 'vid', name: 'Alþjóðaviðskipti', ref: 'MT17, tollamál', part: F1 },
  { id: 'gru', name: 'Grunnhugtök', ref: 'MT1–2', part: F1 },
  { id: 'umh', name: 'Ytri áhrif og loftslag', ref: 'MT34', part: 'Ekki til prófs', off: true }
];

export default {
  rewrite,
  topics,
  examFormats: { prepend: [], edit: {
    mix: { desc: 'Sama lengd og vægi og alvöru prófið samkvæmt skipulagi lokaprófs 2026: um 19 spurningar úr seinni hlutanum og 31 úr þeim fyrri. Ný samsetning í hvert sinn.', pick: { by: 'quota', quota: QUOTA } },
    second: { desc: 'Aðeins seinni hlutinn: Keynes og IS-LM 4, AS-AD og hagstjórn 9, Phillips og Taylor 4, myntsvæði 2.', pick: { by: 'quota', quota: SECOND } },
    l25: { desc: 'Raunverulega prófið í réttri röð, með myndunum. Aðeins endurteknar spurningar og efni utan prófs vantar.', minutes: 169,
      pick: { by: 'fixed', ids: ['L25-1', 'L25-2', 'L25-3', 'L25-4', 'L25-5', 'L25-6', 'L25-7', 'L25-8', 'L25-9', 'L25-10', 'L25-11', 'L25-12', 'L25-13', 'L25-14', 'L25-15', 'L25-16', 'L25-17', 'L25-18', 'L25-19', 'L25-20', 'L25-21', 'L25-22', 'L25-23', 'L25-24', 'L25-25', 'L25-26', 'L25-27', 'L25-28', 'L25-29', 'L25-30', 'L25-31', 'L25-32', 'L25-34', 'L25-35', 'L25-36', 'L25-37', 'L25-38', 'L25-39', 'L25-40', 'L25-41', 'L25-42', 'L25-43', 'L25-44', 'L25-45', 'L25-47', 'L25-49', 'L25-50'] } },
    l24: { desc: 'Sama, með myndunum. Margar spurningar komu aftur 2025, svo þetta segir mikið um hvað kemur aftur.', minutes: 144,
      pick: { by: 'fixed', ids: ['L24-1', 'L24-2', 'L24-3', 'L24-4', 'L24-5', 'L24-6', 'L24-7', 'L24-9', 'L24-10', 'L24-11', 'L24-14', 'L24-17', 'L24-19', 'L24-20', 'L24-21', 'L24-23', 'L24-24', 'L24-26', 'L24-27', 'L24-29', 'L24-30', 'L24-31', 'L24-33', 'L24-34', 'L24-35', 'L24-36', 'L24-37', 'L24-38', 'L24-39', 'L24-40', 'L24-41', 'L24-42', 'L24-43', 'L24-44', 'L24-45', 'L24-46', 'L24-47', 'L24-48', 'L24-49', 'L24-50'] } }
  } },
  examInfo: {
    note: 'Vægið fylgir „Skipulagi lokaprófs 2026“ á Canvas (miðgildi hvers bils). Allt efni á Canvas er til prófs nema MT34 (sjálfbærnihagfræði) og glærur merktar „Ítarefni – ekki til prófs“ í MT23. MT32 er ekki nefnt í skiptingunni og fær eina spurningu með AS-AD. Um þriðjungi spurninga fylgir mynd.',
    facts: [
      { value: '50', label: 'krossaspurningar, 5 valkostir' },
      { value: '3 klst.', label: 'um 3,6 mín. á spurningu' },
      { value: '0', label: 'dregið frá fyrir rangt svar' },
      { value: '+4%', label: 'bónusspurning um gestafyrirlestra og efnahagsumræðuna' }
    ]
  },
  genText: { 'gen-taylor': [['Taylor-reglan í MT30:', 'Taylor-reglan:']] },
  planIntroAppend: ' Fyrra fulla prófið var fært 26. nóv. → 2. des. svo HAG108G hafi dagana fram að 1. des.',
  planDays: {
    '2026-11-26': { title: 'Fært á 2. des.', note: 'Fullt lokapróf 1 er fært á miðvikudaginn 2. des., daginn eftir HAG108G. Dagurinn í dag fer í HAG108G.', items: [] },
    '2026-11-28': { title: 'Veikustu flokkarnir', note: 'Stutt, því HAG108G er 1. des. Villurnar úr fullu prófi koma 2. des.', items: [
      { m: 30, h: 'Æfa tvo veikustu flokkana', go: { v: 'weak' } }] },
    '2026-12-02': { title: 'Fullt lokapróf 1', note: 'Daginn eftir HAG108G, síðdegis fyrir Laugó. Það sýnir hvar þú stendur; prófið 5. des. sýnir hvort það hefur lagast.', items: [
      { m: 180, h: 'Fullt lokapróf á tíma', p: '50 spurningar, 3 klst. Taktu 5 mín. hlé eftir 25 spurningar eins og þú ætlar að gera í prófinu.', go: { v: 'exam' } },
      { m: 15, h: 'Hlé', brk: true },
      { m: 30, h: 'Villurnar úr lokaprófi 1', go: { v: 'wrong' } }] }
  }
};
