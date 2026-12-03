// HAG107G: spurningar sem vísuðu í það sem sést ekki í forritinu (önnur dæmi, myndir, töflur og listar á glærum)
// eru umorðaðar svo hver standi sjálfstæð. Auðkenni, valkostir og rétt svar haldast; scripts/extract-legacy.js
// setur þetta í meta.rewrite og millilagið (adapters/mcq.js) leggur það ofan á atriðin úr gömlu síðunni.

// Mynd af útflutningslandi (heimsmarkaðsverð P_W yfir jafnvægisverðinu án viðskipta P_D), svæðum lýst í orðum
export const EXPORT_AREAS = '<ul class="areas"><li><b>A</b>: undir eftirspurnarferlinum og ofan P<sub>W</sub>.</li><li><b>B</b>: á milli P<sub>D</sub> og P<sub>W</sub>, vinstra megin við eftirspurnarferilinn.</li><li><b>C</b>: undir P<sub>D</sub> og ofan framboðsferilsins.</li><li><b>D</b>: þríhyrningurinn á milli P<sub>D</sub> og P<sub>W</sub>, hægra megin við eftirspurnarferilinn og vinstra megin við framboðsferilinn.</li></ul>';
// Mynd af tolli á innflutning (P_W án tolls, P_W + t með tolli), svæðum lýst í orðum
export const TARIFF_AREAS = '<ul class="areas"><li><b>A + B</b>: undir eftirspurnarferlinum og ofan P<sub>W</sub> + t.</li><li><b>C</b>: á milli P<sub>W</sub> og P<sub>W</sub> + t, vinstra megin við framboðsferilinn.</li><li><b>D</b>: þríhyrningurinn á milli P<sub>W</sub> og P<sub>W</sub> + t, hægra megin við framboðsferilinn, á milli innlends framboðs fyrir og eftir toll.</li><li><b>E</b>: rétthyrningurinn á milli P<sub>W</sub> og P<sub>W</sub> + t, á milli innlends framboðs og eftirspurnar með tolli (yfir innflutningnum með tolli).</li><li><b>F</b>: þríhyrningurinn á milli P<sub>W</sub> og P<sub>W</sub> + t, vinstra megin við eftirspurnarferilinn, á milli eftirspurnar eftir og fyrir toll.</li><li><b>G</b>: undir P<sub>W</sub> og ofan framboðsferilsins.</li></ul>';

const BOOK = 'Bókaútgefandi greiðir höfundi fasta upphæð, $2 m., óháð sölu, og jaðarkostnaður er $10 á bók. Eftirspurnin er Q = 1.000.000 − 10.000P (P = $70 ⇒ 300.000 bækur, P = $60 ⇒ 400.000, P = $50 ⇒ 500.000). Hagnaðarhámarkið er P = $60, Q = 400.000 og hagnaður $18 m.';

export const rewrite = {
  // ---------- vantaði gögn ----------
  f16: { q: 'Rússland og Suður-Afríka hafa samráð um demantaframleiðslu: P = $7.000, 3.000 demantar hvort og JK = $1.000, svo hvort fær $18 m. Ef Suður-Afríka eykur framleiðsluna í 4.000 (verðið fer í $6.000) en Rússland heldur sig við samkomulagið, fer hagnaður Suður-Afríku úr $18 m. í $20 m. Hvað sýnir þetta um samráð?' },
  e33: { q: 'Bókaútgefandi selur 300.000 bækur á $70 og 400.000 á $60. Hverjar eru jaðartekjurnar á bók á þessu bili?' },
  e34: { q: `${BOOK} Nú fær höfundurinn $3 m. í stað $2 m. Hvað verður um verð bókarinnar?`,
    e: 'Greiðsla til höfundar breytist ekki með fjölda seldra bóka, svo JK og JT haldast óbreytt og þar með magn og verð. Aðeins hagnaðurinn lækkar um $1 m. (í $17 m.). Fastur kostnaður hefur aldrei áhrif á hagnaðarhámarkandi magn, aðeins á það hvort borgar sig að starfa.' },
  e35: { q: `${BOOK} Ef útgefandinn hámarkaði skilvirkni í stað hagnaðar, hvaða verð myndi hann setja og hver yrði hagnaðurinn?` },
  e14: { q: 'Einokunarfyrirtæki selur á Grænlandi (P<sub>G</sub> = 120 − Q<sub>G</sub>) og Íslandi (P<sub>Í</sub> = 140 − 2,75Q<sub>Í</sub>) með kostnaðarfallið C = 20Q + 0,25Q². Án verðmismununar er eitt verð, um 86,1; með verðmismunun um 83,4 á Grænlandi og 93,4 á Íslandi. Berðu saman niðurstöðurnar með og án verðmismununar. Hvað er rétt?' },
  v02: { q: `Land byrjar að flytja út vöru, svo verðið hækkar úr jafnvægisverðinu án viðskipta (P<sub>D</sub>) í heimsmarkaðsverðið (P<sub>W</sub>). Á framboðs- og eftirspurnarmynd eru fjögur svæði:${EXPORT_AREAS}Hver er breytingin á neytenda-, framleiðenda- og heildarábata?` },
  v17: { q: `Settur er tollur t á innflutta vöru, svo verðið innanlands hækkar úr heimsmarkaðsverðinu P<sub>W</sub> í P<sub>W</sub> + t. Á framboðs- og eftirspurnarmynd eru svæðin:${TARIFF_AREAS}Hvaða svæði mælir allratapið?` },
  f20: { q: 'Tveir bændur beita kúm á sameiginlegt beitiland og velja hvor 10 eða 20 kýr. Hagnaður: báðir 10 kýr gefa 30.000 hvor; ef annar er með 20 og hinn 10 fær sá með 20 kýr 40.000 og hinn 20.000; báðir 20 kýr gefa 20.000 hvor. Hvaða útkoma er hagkvæmust og hver er líklegust?' },
  // ---------- háð lista á glærum ----------
  i07: { q: 'Hvaða tveggja spurninga ætti að spyrja áður en stjórnvöld grípa inn í markað?' },
  b11: { q: 'Hvað tryggir jafnvægi á markaði með fullkominni samkeppni hvað hagkvæmni varðar? (Veldu allt sem á við.)' },
  n16: { q: 'Atferlishagfræði lýsir takmarkaðri skynsemi: fólk hagar sér ekki alltaf eins og hefðbundna líkanið gerir ráð fyrir. Hvað af eftirfarandi er frávik frá hefðbundna líkaninu? (Veldu allt sem á við.)' },
  e02: { q: 'Aðalorsök einokunar eru aðgangshindranir: stærðarhagkvæmni, eignarhald á nauðsynlegum framleiðsluþætti, leyfi ríkisvalds og yfirtökur á keppinautum. Hvað af eftirfarandi er <b>EKKI</b> uppspretta aðgangshindrana?' },
  e25: { q: 'Ríkið hefur fjórar algengar leiðir gegn einokun: samkeppnislög, reglugerðir, ríkisrekstur eða að aðhafast ekkert ef bresturinn er lítill. Hvað af eftirfarandi er <b>EKKI</b> ein þeirra?' },
  f29: { q: 'Berðu saman markaðsgerðirnar fjórar: fullkomna samkeppni, einokunarsamkeppni, fákeppni og einokun. Hvað á aðeins við fákeppni og einokunarsamkeppni, en ekki einokun og fullkomna samkeppni?' },
  o17: { q: 'Hrakval í tryggingum: þeir sem eru í lítilli áhættu hætta að kaupa tryggingu, svo eftir sitja þeir sem eru í mikilli áhættu. Hvaða leið vinnur gegn <b>freistnivanda</b> fremur en hrakvali?' },
  // ---------- vísunin skipti engu ----------
  'A3-3b': { q: 'Skriffærabúðin Pappír er eina búðin sem selur blýanta í bænum. Pappír þekkir greiðsluvilja hvers viðskiptavinar og rukkar hvern um hann (fullkomin verðaðgreining). Hvernig breytast ábati og allratap miðað við eitt verð?' },
  'QZ2-4': { q: 'Lagður er einingaskattur á ljósaperur. Hvort eru seljendur eða kaupendur ljósapera líklegri til að bera meiri byrðar af skattinum?' },
  i05: { q: 'Hver er munurinn á <b>hagkvæmni</b> og <b>réttlæti</b>?' },
  i06: { q: 'Hvað af eftirfarandi er <b>EKKI</b> markaðsbrestur?' },
  i09: { q: 'Af hverju leiða verð yfirleitt til ákvarðana sem hámarka hag samfélagsins?' },
  h02: { q: 'Q<sub>S</sub> = −10 + 0,5P og Q<sub>D</sub> = 200 − 2P. Með 35 kr. einingaskatti á framleiðendur fer verð kaupenda úr 84 í 91, seljendur fá 56 og magnið fer úr 32 í 18. Finndu skattbyrði neytenda alls, skatttekjur ríkisins og allratapið.' },
  y10: { q: 'Hvað af eftirfarandi er <b>EKKI</b> aðgerð einkaaðila gagnvart ytri áhrifum?' },
  y15: { q: 'Hvaða forsendu gefur Pigou-lausnin sér?' },
  e05: { q: 'Einokunarfyrirtæki selur 1 einingu á 10 kr. og verðið lækkar um 1 kr. fyrir hverja viðbótareiningu (M = 2 ⇒ V = 9, M = 3 ⇒ V = 8 o.s.frv.). Af hvaða einingu eru jaðartekjurnar núll?' },
  e08: { q: 'Einokunarfyrirtæki hefur eftirspurn P = 110 − Q og kostnaðarfall C = 30 + 6Q, og framleiðir Q = 52 á P = 58. Hver er hagnaður þess?' },
  e13: { q: 'Einokunarfyrirtæki (P<sub>G</sub> = 120 − Q<sub>G</sub> á Grænlandi, P<sub>Í</sub> = 140 − 2,75Q<sub>Í</sub> á Íslandi, C = 20Q + 0,25Q²) getur aðgreint markaðina. Hvaða verð setur það?' },
  e21: { q: 'Bæði einokun og skattar valda allratapi. Hver er munurinn?' },
  e26: { q: 'Hvað af eftirfarandi er <b>EKKI</b> vandamál við að stýra einokunarfyrirtækjum?' },
  m02: { q: 'Hvaða markaður er dæmi um einokunarsamkeppni?' },
  m08: { q: 'Hvaða tvö atriði greina langtímajafnvægi einokunarsamkeppni frá fullkominni samkeppni?' },
  m12: { q: 'Hvaða fullyrðing um einokunarsamkeppni og velferð er rétt?' },
  m16: { q: 'Hvaða rök styðja vörumerki?' },
  m18: { q: 'Tvö verkjalyfjafyrirtæki: A er með þekkt vörumerki og trygga viðskiptavini, B selur ódýrast. Hvort hefur meiri hvata til að huga að gæðum vöru sinnar?' },
  m20: { q: 'Hvað af eftirfarandi er <b>EKKI</b> leið sem fyrirtæki í einokunarsamkeppni nota til að halda í hagnað?' },
  m22: { q: 'Í langtímajafnvægi einokunarsamkeppni: hvar snertir eftirspurnarkúrfan MHK-kúrfuna?' },
  f02: { q: 'Hvað er lykilatriði við greiningu á fákeppnismarkaði?' },
  f04: { q: 'Eftirspurn eftir pizzum er P = 120 − Q og JK = 0. Tveir pizzastaðir velja magn samtímis (Cournot). Hvert er heildarmagn og verð í Nash-jafnvægi?' },
  f18: { q: 'Hugbúnaðarfyrirtæki A og B velja stóran eða lítinn rannsóknarsjóð. Hagnaður í m. kr. (A, B):<table class="dt"><tr><th></th><th>A stór</th><th>A lítill</th></tr><tr><td>B stór</td><td>20, 30</td><td>0, 70</td></tr><tr><td>B lítill</td><td>30, 0</td><td>40, 50</td></tr></table>Hvert er Nash-jafnvægið?' },
  f28: { q: 'Hvaða fullyrðing um viðbrögð stjórnvalda við samkeppnishömlum er rétt?' },
  v12: { q: 'Gulrætur: heimsmarkaðsverð er 8. Í stað 40% tolls er settur innflutningskvóti upp á 35,2 einingar, svo innlenda verðið verður 11,2. Hve miklu væru hagsmunahópar sem fengju kvótann tilbúnir að eyða til að fá hann?' },
  v13: { q: 'Gulrætur: Q<sub>D</sub> = 100 − 2P, Q<sub>S</sub> = 20 + 2P, heimsmarkaðsverð 8. Settur er 200% tollur. Hvað gerist?' },
  v21: { q: 'Auk ábatans af hlutfallslegum yfirburðum hafa alþjóðaviðskipti aðra kosti. Hvað af eftirfarandi er <b>EKKI</b> einn þeirra?' },
  v22: { q: 'Hvaða rök eru oft færð fyrir viðskiptahömlum?' },
  o12: { q: 'Hvað af eftirfarandi er <b>EKKI</b> leið til að forðast áhættu?' },
  g06: { q: 'Á samkeppnismarkaði hefur hvert fyrirtæki TC = 2q² + 5q + 50, svo langtímaverðið er 25 og hvert fyrirtæki framleiðir q = 5. Markaðseftirspurn hliðrast úr P = 1025 − 2Q í P = 1525 − 2Q. Hvað gildir í nýja langtímajafnvæginu?' }
};

export default { rewrite };
