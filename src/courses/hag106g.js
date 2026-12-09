// Búið til af scripts/extract-legacy.js úr legacy/HAG106G prófæfing.html. Ekki breyta í höndunum.
import * as L from './legacy/hag106g.js';
import adapt from './adapters/lecture.js';

export const meta = {
  "id": "hag106g",
  "code": "HAG106G",
  "name": "Fjármálahagfræði I",
  "short": "Fjármál",
  "color": "--c-hag106g",
  "engine": "lecture",
  "topics": [
    {
      "id": "F1",
      "name": "Fjármálaumhverfið",
      "ref": "Kafli 1"
    },
    {
      "id": "F2",
      "name": "Markaðir, peningakerfi og stofnanir",
      "ref": "1.5, 2, 3.1–3.3, 3.7"
    },
    {
      "id": "F3",
      "name": "Vextir",
      "ref": "3.8, 8"
    },
    {
      "id": "F4",
      "name": "Tímavirði peninga",
      "ref": "9"
    },
    {
      "id": "F5",
      "name": "Skuldabréf og hlutabréf",
      "ref": "10"
    },
    {
      "id": "F6",
      "name": "Útboð, viðskipti og afleiður",
      "ref": "11 + afleiður"
    },
    {
      "id": "F7",
      "label": "F7–F8",
      "name": "Ávöxtun og áhætta",
      "ref": "12",
      "members": [
        "F7",
        "F8"
      ]
    },
    {
      "id": "F9",
      "name": "Arðsemismat fjárfestinga",
      "ref": "17"
    },
    {
      "id": "F10",
      "name": "Fjármagnsskipan og fjármagnskostnaður",
      "ref": "18.1–18.4"
    }
  ],
  "levels": {
    "1": {
      "name": "Grunnur",
      "desc": "Skilgreining, hugtak eða ein formúla með beinni innsetningu."
    },
    "2": {
      "name": "Prófstig",
      "desc": "2–4 skref, ein sérvenja eða gildra sem þarf að varast."
    },
    "3": {
      "name": "Erfitt",
      "desc": "Margþrepa, öfug spurning, tenging fyrirlestra eða túlkun."
    }
  },
  "modes": [
    {
      "id": "pick",
      "label": "Valin stig"
    },
    {
      "id": "adapt",
      "label": "Stigvaxandi",
      "adapt": true
    },
    {
      "id": "cards",
      "label": "Aðeins spjöld",
      "cards": true
    }
  ],
  "examFormats": [
    {
      "id": "lok",
      "name": "Eins og lokaprófið",
      "desc": "Tveir hlutar með sameiginlegum upplýsingum, síðan 21 sjálfstæður kross. Sama snið og 9. des.",
      "style": "inspera",
      "minutes": 180,
      "pick": {
        "by": "parts",
        "cases": 2,
        "types": [
          "mc"
        ],
        "quota": {
          "F1": 1,
          "F2": 2,
          "F3": 3,
          "F4": 3,
          "F5": 3,
          "F6": 2,
          "F7": 3,
          "F9": 2,
          "F10": 2
        }
      }
    },
    {
      "id": "l20",
      "name": "Lokapróf 2020",
      "desc": "Allar 43 spurningarnar í réttri röð; spurningar með fleiri liðum eru klofnar, svo þær verða 50 (eitt stig hver, eins og á prófinu). Engir hlutar með sameiginlegum upplýsingum þá.",
      "style": "inspera",
      "minutes": 180,
      "pick": {
        "by": "fixed",
        "ids": [
          "L20-1",
          "L20-2",
          "L20-3",
          "L20-4",
          "L20-5",
          "L20-6",
          "L20-7",
          "L20-8",
          "L20-9a",
          "L20-9b",
          "L20-10",
          "L20-11",
          "L20-12",
          "L20-13",
          "L20-14",
          "L20-15",
          "L20-16",
          "L20-17",
          "L20-18a",
          "L20-18b",
          "L20-19",
          "L20-20a",
          "L20-20b",
          "L20-21",
          "L20-22",
          "L20-23",
          "L20-24",
          "L20-25a",
          "L20-25b",
          "L20-25c",
          "L20-26",
          "L20-27",
          "L20-28",
          "L20-29",
          "L20-30",
          "L20-31",
          "L20-32",
          "L20-33",
          "L20-34",
          "L20-35",
          "L20-36",
          "L20-37",
          "L20-38",
          "L20-39",
          "L20-40",
          "L20-41a",
          "L20-41b",
          "L20-41c",
          "L20-42",
          "L20-43"
        ]
      }
    },
    {
      "id": "m26",
      "name": "Miðannarprófið",
      "desc": "Prófið 6. okt. í réttri röð og á sama tíma (110 mín.). Spurningu 26 er sleppt því tveir valkostir eru réttir.",
      "style": "inspera",
      "minutes": 110,
      "pick": {
        "by": "fixed",
        "ids": [
          "M26-1",
          "M26-2",
          "M26-3",
          "M26-4",
          "M26-5",
          "M26-6",
          "M26-7",
          "M26-8",
          "M26-9",
          "M26-10",
          "M26-11",
          "M26-12",
          "M26-13",
          "M26-14",
          "M26-15",
          "M26-16",
          "M26-17",
          "M26-18",
          "M26-19",
          "M26-20",
          "M26-21",
          "M26-22",
          "M26-23",
          "M26-24",
          "M26-25",
          "M26-27",
          "M26-28",
          "M26-29",
          "M26-30"
        ]
      }
    },
    {
      "id": "gen",
      "name": "Reikningapróf",
      "desc": "15 reikningsdæmi með nýjum tölum: tímavirði, vextir, skuldabréf, arðgreiðslulíkön, CAPM, NPV og IRR, WACC og beta.",
      "style": "inspera",
      "minutes": 45,
      "pick": {
        "by": "gens",
        "n": 15
      }
    },
    {
      "id": "blandad",
      "name": "Sérsniðið æfingapróf",
      "desc": "Veldu fyrirlestra, lengd og erfiðleika.",
      "style": "mixed",
      "pick": {
        "by": "levels",
        "mixes": [
          {
            "id": "exam",
            "name": "Eins og prófið",
            "w": [
              0.2,
              0.5,
              0.3
            ]
          },
          {
            "id": "hard",
            "name": "Erfitt",
            "w": [
              0.1,
              0.3,
              0.6
            ]
          }
        ],
        "lengths": [
          {
            "id": "short",
            "minutes": 90,
            "n": 12,
            "cards": 1
          },
          {
            "id": "long",
            "minutes": 180,
            "n": 24,
            "cards": 2
          }
        ],
        "defaultLength": "long",
        "explain": true,
        "stepCapL3": 0.3333333333333333,
        "points": {
          "mc": 1,
          "num": 1,
          "steps": 3,
          "card": 0
        }
      }
    }
  ],
  "sheet": {
    "head": "\n    <div class=\"stack\" style=\"gap:6px\"><span class=\"eyebrow\">Formúlublað · sérvenjur · gildrur</span><h1>Blaðið</h1><p class=\"muted\" style=\"max-width:64ch\">Allt sem þarf að muna, eftir fyrirlestrum. Sérvenjur námskeiðsins eru efst því þær kosta flest stig.</p></div>\n    ",
    "sections": [
      {
        "id": "hag106g-P",
        "n": "P",
        "title": "Snið lokaprófsins",
        "html": "<section><h2><span class=\"n\">P</span>Snið lokaprófsins</h2><div class=\"scroll\">\n<p>Úr fyrirlestri 12 (17. nóv.): krossapróf 9. des., 40–50 krossar í þremur hlutum. Hlutar 1 og 2 byrja á upplýsingum (t.d. sjóðstreymi verkefnis, markaðsgögnum eða sviðsmyndum) og síðan koma 10–15 spurningar sem byggja á þeim. Hluti 3 eru sjálfstæðar spurningar. „Kunna vel allar glærur og kunna mjög vel öll dæmi sem þið hafið séð í áfanganum.“</p>\n<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Fyrirlestur</th><th>Lokapróf 2020</th><th>Miðannarpróf 2026</th></tr></thead><tbody><tr><th>F1 Fjármálaumhverfið</th><td class=\"mono\">1</td><td class=\"mono\">–</td></tr><tr><th>F2 Markaðir og stofnanir</th><td class=\"mono\">4</td><td class=\"mono\">–</td></tr><tr><th>F3 Vextir</th><td class=\"mono\">8</td><td class=\"mono\">10</td></tr><tr><th>F4 Tímavirði</th><td class=\"mono\">5</td><td class=\"mono\">11</td></tr><tr><th>F5 Skuldabréf og hlutabréf</th><td class=\"mono\">9</td><td class=\"mono\">9</td></tr><tr><th>F6 Útboð, viðskipti og afleiður</th><td class=\"mono\">5</td><td class=\"mono\">–</td></tr><tr><th>F7–F8 Ávöxtun og áhætta</th><td class=\"mono\">11</td><td class=\"mono\">–</td></tr><tr><th>F9 Arðsemismat</th><td class=\"mono\">4</td><td class=\"mono\">–</td></tr><tr><th>F10 Fjármagnsskipan</th><td class=\"mono\">3</td><td class=\"mono\">–</td></tr></tbody></table></div>\n<p class=\"hint\">Fjöldi spurninga (liðir taldir sér). Miðannarprófið náði aðeins yfir F3–F5.</p>\n<h3>Kemur aftur og aftur</h3>\n<ul><li>EAR og vextir m sinnum á ári; samfelldir vextir (e<sup>rt</sup> og ln(1 + r)).</li><li>Nákvæm Fisher fyrir raunvexti; einfaldur frádráttur fyrir RIKB − RIKS.</li><li>Álagsjafnan r = RR + IP + DRP + MRP + LP: leysa fyrir einn lið.</li><li>Verð skuldabréfs, íslenska leiðin við tvær greiðslur á ári (2020: 1.029,7 kr.).</li><li>Ávöxtun á tímabili og á ári: (1 + R)<sup>1/T</sup> − 1.</li><li>Tveggja þrepa arðgreiðslulíkan; líka með neikvæðum eða engum vexti í síðara þrepi.</li><li>CAPM, WACC eftir skatt og beta safns.</li><li>NPV, IRR á móti WACC, endurgreiðslutími og MIRR.</li><li>Sviðsmyndir: E(R) og σ; safn tveggja eigna og áhrif fylgni.</li><li>Valréttir með kostnaði og gíruð ávöxtun eigin fjár (lán með vöxtum).</li><li>Skilvirkir markaðir: hvaða upplýsingar hver útgáfa útilokar.</li></ul>\n<h3>Á prófinu</h3>\n<ul><li>Í hlutum 1 og 2 eru spurningarnar tengdar: rangt k<sub>e</sub> smitast í WACC og NPV. Reiknaðu millistigin vandlega og skrifaðu þau niður.</li><li>Valkostirnir eru oft algengar villur: gleymdur skattur, ónúvirt P<sub>n</sub>, einföld deiling í stað (1 + R)<sup>1/T</sup>, dreifni í stað staðalfráviks.</li><li>IRR og n: prófaðu valkostina í stað þess að leysa jöfnuna.</li><li>Ekkert Excel: æfðu útreikningana á Casio-vélinni (ln, e<sup>x</sup>, veldi og brotin veldi).</li></ul>\n</div></section>"
      },
      {
        "id": "hag106g-!",
        "n": "!",
        "title": "Sérvenjur námskeiðsins",
        "html": "<section><h2><span class=\"n\">!</span>Sérvenjur námskeiðsins</h2><div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Þegar…</th><th>…þá</th></tr></thead><tbody><tr><td>Skuldabréf með fleiri en eina greiðslu á ári</td><td>Íslenska leiðin: árlegir vaxtavextir, (1 + r)<sup>0,5</sup>. Bandaríska aðeins ef beðið er um hana.</td></tr><tr><td>Raunvextir af láni eða innláni</td><td>Nákvæm Fisher</td></tr><tr><td>Jafnvægisverðbólga verðtryggt vs óverðtryggt</td><td>Nákvæm Fisher</td></tr><tr><td>Verðbólguvæntingar úr RIKB og RIKS</td><td><b>Einfaldur frádráttur</b> (6,74 − 2,88 = 3,86%)</td></tr><tr><td>IP í r = RR + IP + DRP + MRP + LP</td><td>Einfaldur frádráttur</td></tr><tr><td>Tímabil í dögum</td><td>360 daga ár</td></tr><tr><td>Ekkert tekið fram</td><td>Ársvextir, reiknaðir einu sinni á ári, greitt í lok tímabils</td></tr><tr><td>Tveggja þrepa DDM</td><td>P<sub>n</sub> byggir á D<sub>n+1</sub> og er núvirt með (1 + r)<sup>n</sup></td></tr><tr><td>Greitt í upphafi tímabils</td><td>PVAD = PVA × (1 + r) og FVAD = FVA × (1 + r)</td></tr><tr><td>Kenningar um vaxtaróf</td><td>Allar þrjár geta átt við samtímis</td></tr><tr><td>Afvöxtunarstuðlar</td><td>Óbrúnaðir (NPV A = 1.987, glæra 1.982)</td></tr><tr><td>Beta og WACC (F10)</td><td>Óbrúnuð millistig (β<sub>Ó</sub> = 0,8824, glæra 0,88); lokasvarið rúnast eins (8,6%)</td></tr></tbody></table></div></section>"
      },
      {
        "id": "hag106g-F1",
        "n": "F1",
        "title": "Fjármálaumhverfið",
        "html": "<section><h2><span class=\"n\">F1</span>Fjármálaumhverfið</h2><div class=\"scroll\"><ul><li>Sex lögmál: tímavirði · áhætta krefst ávöxtunar · dreifing · skilvirkir markaðir · umboðsvandi · orðspor</li><li>Fjórir þættir kerfisins: löggjöf og eftirlit · peningakerfið · fjármálastofnanir · fjármálamarkaðir</li></ul>\n    <div class=\"f\"><table class=\"cl\"><tr><td>E(X)</td><td class=\"eq\">=</td><td>Σ p<sub>i</sub> x<sub>i</sub></td></tr><tr><td>Jafnvægislíkur: (1 − p) × x<sub>góð</sub></td><td class=\"eq\">=</td><td>E(B)</td></tr></table></div></div></section>"
      },
      {
        "id": "hag106g-F2",
        "n": "F2",
        "title": "Markaðir, peningakerfi og stofnanir",
        "html": "<section><h2><span class=\"n\">F2</span>Markaðir, peningakerfi og stofnanir</h2><div class=\"scroll\"><div class=\"f\"><table class=\"cl\"><tr><td>Eiginfjárhlutfall</td><td class=\"eq\">=</td><td>(virði − lán) / virði</td></tr><tr><td>LTV</td><td class=\"eq\">=</td><td>lán / virði · hámarksfall</td><td class=\"eq\">=</td><td>1 − LTV</td></tr><tr><td>Endurheimt</td><td class=\"eq\">=</td><td>það sem kröfuhafi fær / krafa</td></tr><tr><td>R<sub>ISK</sub></td><td class=\"eq\">=</td><td>(1 + R<sub>USD</sub>) × S<sub>1</sub>/S<sub>0</sub> − 1</td></tr></table></div><ul><li>Kröfuröð (staðfest): veðtryggðir → óveðtryggðir (skuldabréf) → forgangshluthafar → almennir hluthafar</li><li>Repo og seðlabankafé: enginn eftirmarkaður</li></ul></div></section>"
      },
      {
        "id": "hag106g-F3",
        "n": "F3",
        "title": "Vextir",
        "html": "<section><h2><span class=\"n\">F3</span>Vextir</h2><div class=\"scroll\"><div class=\"f\"><table class=\"cl\"><tr><td>r</td><td class=\"eq\">=</td><td>RR + IP + DRP + MRP + LP</td></tr><tr><td>Ríkisvíxill: r</td><td class=\"eq\">=</td><td>RR + IP · langt ríkisbréf: r</td><td class=\"eq\">=</td><td>RR + IP + MRP</td></tr><tr><td>r<sub>fyrirtæki</sub> − r<sub>ríki</sub> (sami líftími)</td><td class=\"eq\">=</td><td>DRP + LP</td></tr><tr><td>(1 + i)</td><td class=\"eq\">=</td><td>(1 + r)(1 + π)</td></tr><tr><td>r</td><td class=\"eq\">=</td><td>(1 + i)/(1 + π) − 1 · π*</td><td class=\"eq\">=</td><td>(1 + i)/(1 + r) − 1</td></tr><tr><td>IP markaðarins</td><td class=\"eq\">=</td><td>RIKB − RIKS (frádráttur)</td></tr><tr><td>Flatir vextir: P × r × d/360</td></tr><tr><td>Common equity</td><td class=\"eq\">=</td><td>EF / eignir · Tier 1</td><td class=\"eq\">=</td><td>(EF + TP − óefnisl.) / RWA ≥ 6% · Total ≥ 8%</td></tr><tr><td>Nýtt hlutafé: (E + X)/(A + X)</td><td class=\"eq\">=</td><td>k</td></tr></table></div></div></section>"
      },
      {
        "id": "hag106g-F4",
        "n": "F4",
        "title": "Tímavirði peninga",
        "html": "<section><h2><span class=\"n\">F4</span>Tímavirði peninga</h2><div class=\"scroll\"><div class=\"f\"><table class=\"cl\"><tr><td>FV</td><td class=\"eq\">=</td><td>PV(1 + r)<sup>t</sup> · PV</td><td class=\"eq\">=</td><td>FV/(1 + r)<sup>t</sup></td></tr><tr><td>FV</td><td class=\"eq\">=</td><td>PV(1 + r/m)<sup>t·m</sup> · EAR</td><td class=\"eq\">=</td><td>(1 + r/m)<sup>m</sup> − 1</td></tr><tr><td>FVA</td><td class=\"eq\">=</td><td>PMT[(1 + r)<sup>t</sup> − 1]/r · PVA</td><td class=\"eq\">=</td><td>PMT[1 − (1 + r)<sup>−t</sup>]/r</td></tr><tr><td>FVAD</td><td class=\"eq\">=</td><td>FVA(1 + r) · PVAD</td><td class=\"eq\">=</td><td>PVA(1 + r)</td></tr><tr><td>r</td><td class=\"eq\">=</td><td>(FV/PV)<sup>1/t</sup> − 1 · t</td><td class=\"eq\">=</td><td>ln(FV/PV)/ln(1 + r)</td></tr><tr><td>Flatir: 1 + r·d/360 · ósamfelldir: (1 + r)<sup>d/360</sup> · samfelldir: e<sup>r·d/360</sup></td></tr><tr><td>r<sub>s</sub></td><td class=\"eq\">=</td><td>m ln(1 + r<sub>ó</sub>/m) · r<sub>ó</sub></td><td class=\"eq\">=</td><td>e<sup>r<sub>s</sub></sup> − 1</td></tr><tr><td>EAR úr dögum</td><td class=\"eq\">=</td><td>(Lok/Upphaf)<sup>360/d</sup> − 1</td></tr></table></div></div></section>"
      },
      {
        "id": "hag106g-F5",
        "n": "F5",
        "title": "Skuldabréf og hlutabréf",
        "html": "<section><h2><span class=\"n\">F5</span>Skuldabréf og hlutabréf</h2><div class=\"scroll\"><div class=\"f\"><table class=\"cl\"><tr><td>P</td><td class=\"eq\">=</td><td>Σ c/(1 + r)<sup>t</sup> + Par/(1 + r)<sup>n</sup></td></tr><tr><td>ÍSL: hálfsárs greiðsla núvirt með (1 + r)<sup>0,5</sup></td></tr><tr><td>US: r/m og n·m tímabil · EAY</td><td class=\"eq\">=</td><td>(1 + r/m)<sup>m</sup> − 1</td></tr><tr><td>Áfallnir vextir</td><td class=\"eq\">=</td><td>c × liðinn tími · Clean</td><td class=\"eq\">=</td><td>Dirty − áfallnir</td></tr><tr><td>YTM ≈ [c + (Par − P)/n] / [(Par + P)/2]</td></tr><tr><td>P<sub>0</sub></td><td class=\"eq\">=</td><td>D/r (fastur) · P<sub>0</sub></td><td class=\"eq\">=</td><td>D<sub>1</sub>/(r − g) · r</td><td class=\"eq\">=</td><td>D<sub>1</sub>/P<sub>0</sub> + g</td></tr><tr><td>P<sub>n</sub></td><td class=\"eq\">=</td><td>D<sub>n</sub>(1 + g<sub>2</sub>)/(r − g<sub>2</sub>), núvirt með (1 + r)<sup>n</sup></td></tr><tr><td>R<sub>ár</sub></td><td class=\"eq\">=</td><td>(1 + R)<sup>1/T</sup> − 1</td></tr><tr><td>V/H</td><td class=\"eq\">=</td><td>Mcap/hagnaður · V/I</td><td class=\"eq\">=</td><td>Mcap/bókf. EF · A/V</td><td class=\"eq\">=</td><td>arður/Mcap</td></tr></table></div></div></section>"
      },
      {
        "id": "hag106g-F6",
        "n": "F6",
        "title": "Útboð, viðskipti og afleiður",
        "html": "<section><h2><span class=\"n\">F6</span>Útboð, viðskipti og afleiður</h2><div class=\"scroll\"><div class=\"f\"><table class=\"cl\"><tr><td>Margin</td><td class=\"eq\">=</td><td>(verð × fjöldi − lán) / (verð × fjöldi)</td></tr><tr><td>Veðkall: P</td><td class=\"eq\">=</td><td>Lán / [n(1 − viðhaldskrafa)]</td></tr><tr><td>Kaupréttur</td><td class=\"eq\">=</td><td>max(S − K; 0) · söluréttur</td><td class=\"eq\">=</td><td>max(K − S; 0)</td></tr><tr><td>Break-even: kaupr. K + verð · sölur. K − verð</td></tr><tr><td>Útgáfukostn.</td><td class=\"eq\">=</td><td>gengismunur + beinn kostn.; undirverðlagning</td><td class=\"eq\">=</td><td>(P<sub>1</sub> − P<sub>útb</sub>)/P<sub>útb</sub></td></tr></table></div><ul><li>Hollenskt uppboð: raða frá hæsta verði; útboðsverð = hæsta verð sem kemur öllu magni út; allir greiða það</li><li>Market order kaupir á ask, selur á bid</li></ul></div></section>"
      },
      {
        "id": "hag106g-F7–F8",
        "n": "F7–F8",
        "title": "Ávöxtun og áhætta",
        "html": "<section><h2><span class=\"n\">F7–F8</span>Ávöxtun og áhætta</h2><div class=\"scroll\"><div class=\"f\"><table class=\"cl\"><tr><td>R<sub>t</sub></td><td class=\"eq\">=</td><td>(P<sub>t</sub> − P<sub>t−1</sub> + D<sub>t</sub>)/P<sub>t−1</sub></td></tr><tr><td>R̄</td><td class=\"eq\">=</td><td>ΣR/T · s</td><td class=\"eq\">=</td><td>√[Σ(R − R̄)²/(T − 1)] · CV</td><td class=\"eq\">=</td><td>s/R̄</td></tr><tr><td>E(R)</td><td class=\"eq\">=</td><td>Σ p<sub>i</sub> R<sub>i</sub> · σ²</td><td class=\"eq\">=</td><td>Σ p<sub>i</sub>(R<sub>i</sub> − E(R))²</td></tr><tr><td>E(R<sub>p</sub>)</td><td class=\"eq\">=</td><td>Σ w<sub>i</sub> E(R<sub>i</sub>) · β<sub>p</sub></td><td class=\"eq\">=</td><td>Σ w<sub>i</sub> β<sub>i</sub></td></tr><tr><td>E(R<sub>i</sub>)</td><td class=\"eq\">=</td><td>RFR + β<sub>i</sub>[E(R<sub>M</sub>) − RFR]</td></tr><tr><td>β</td><td class=\"eq\">=</td><td>Cov(R<sub>i</sub>, R<sub>M</sub>)/σ²<sub>M</sub></td><td class=\"eq\">=</td><td>ρ σ<sub>i</sub>/σ<sub>M</sub></td></tr></table></div><ul><li>Veik: tæknigreining virkar ekki · hálfsterk: hvorki tækni- né grunngreining (US) · sterk: ekkert (ekki til í raun)</li></ul></div></section>"
      },
      {
        "id": "hag106g-F9",
        "n": "F9",
        "title": "Arðsemismat fjárfestinga",
        "html": "<section><h2><span class=\"n\">F9</span>Arðsemismat fjárfestinga</h2><div class=\"scroll\"><div class=\"f\"><table class=\"cl\"><tr><td>NPV</td><td class=\"eq\">=</td><td>−C<sub>0</sub> + Σ CF<sub>t</sub>/(1 + r)<sup>t</sup></td></tr><tr><td>0</td><td class=\"eq\">=</td><td>−C<sub>0</sub> + Σ CF<sub>t</sub>/(1 + IRR)<sup>t</sup></td></tr><tr><td>PI</td><td class=\"eq\">=</td><td>Σ CF<sub>t</sub>/(1 + r)<sup>t</sup> / C<sub>0</sub></td></tr><tr><td>TV</td><td class=\"eq\">=</td><td>Σ CIF<sub>t</sub>(1 + r)<sup>T−t</sup> · MIRR</td><td class=\"eq\">=</td><td>(TV/PV<sub>útfl.</sub>)<sup>1/T</sup> − 1</td></tr><tr><td>IRR 2 ára: −C x² + a x + b</td><td class=\"eq\">=</td><td>0, x</td><td class=\"eq\">=</td><td>1 + IRR</td></tr></table></div></div></section>"
      },
      {
        "id": "hag106g-F10",
        "n": "F10",
        "title": "Fjármagnsskipan og fjármagnskostnaður",
        "html": "<section><h2><span class=\"n\">F10</span>Fjármagnsskipan og fjármagnskostnaður</h2><div class=\"scroll\"><div class=\"f\"><table class=\"cl\"><tr><td>WACC</td><td class=\"eq\">=</td><td>w<sub>d</sub>k<sub>d</sub> + w<sub>e</sub>k<sub>e</sub></td></tr><tr><td>w<sub>d</sub></td><td class=\"eq\">=</td><td>D / (D + E), markaðsvirði · w<sub>e</sub></td><td class=\"eq\">=</td><td>1 − w<sub>d</sub></td></tr><tr><td>k<sub>d</sub></td><td class=\"eq\">=</td><td>YTM × (1 − T)</td></tr><tr><td>k<sub>e</sub></td><td class=\"eq\">=</td><td>RFR + β<sub>G</sub> × ERP</td></tr><tr><td>β<sub>G</sub></td><td class=\"eq\">=</td><td>β<sub>Ó</sub>[1 + (D/E)(1 − T)]</td></tr><tr><td>β<sub>Ó</sub></td><td class=\"eq\">=</td><td>β<sub>G</sub> / [1 + (D/E)(1 − T)]</td></tr><tr><td>Skattaskjöldur</td><td class=\"eq\">=</td><td>vextir × T</td></tr></table></div><ul><li>Nýtt skuldahlutfall: (1) aflétta við gamla D/E, (2) gíra upp við nýja D/E</li><li>WACC sem fall af gírun er U-laga; lágmarkið er kjörfjármagnsskipan</li><li>Óráðstafað eigið fé kostar k<sub>e</sub> (fórnarkostnaður)</li><li>Meðaláhættusamt verkefni: WACC fyrirtækisins, óháð því hvernig verkefnið er fjármagnað · áhættumeira verkefni: hærri krafa</li></ul></div></section>"
      },
      {
        "id": "hag106g-✓",
        "n": "✓",
        "title": "Ákvörðunarreglur",
        "html": "<section><h2><span class=\"n\">✓</span>Ákvörðunarreglur</h2><div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Aðferð</th><th>Samþykkja / regla</th><th>Athugið</th></tr></thead><tbody><tr><td><b>NPV</b></td><td class=\"mono\">> 0</td><td>Virðisauki í krónum; fræðilega réttust</td></tr><tr><td><b>IRR</b></td><td class=\"mono\">> krafa</td><td>Getur gefið margar lausnir</td></tr><tr><td><b>MIRR</b></td><td class=\"mono\">> krafa</td><td>Alltaf ein lausn</td></tr><tr><td><b>PI</b></td><td class=\"mono\">> 1</td><td>Getur raðað misstórum verkefnum ólíkt NPV</td></tr><tr><td><b>Endurgreiðslutími</b></td><td class=\"mono\">< hámarkstími</td><td>Hunsar tímavirði og flæði eftir PP</td></tr><tr><td><b>Ósamrýmanleg verkefni</b></td><td class=\"mono\">hæsta NPV</td><td></td></tr><tr><td><b>Óháð verkefni</b></td><td class=\"mono\">öll með NPV > 0</td><td></td></tr><tr><td><b>Skuldabréf</b></td><td class=\"mono\">krafa > coupon ⇒ < 100</td><td>krafa = coupon ⇒ 100</td></tr><tr><td><b>CAPM</b></td><td class=\"mono\">vænt > krafa ⇒ vanmetið</td><td>vænt < krafa ⇒ ofmetið</td></tr><tr><td><b>Fjárfesting (F10)</b></td><td class=\"mono\">IRR > WACC ⇔ NPV(WACC) > 0</td><td>Krafa = WACC fyrir meðaláhættusamt verkefni</td></tr></tbody></table></div></section>"
      },
      {
        "id": "hag106g-✗",
        "n": "✗",
        "title": "Gildrulisti",
        "html": "<section><h2><span class=\"n\">✗</span>Gildrulisti</h2><ul><li>Fisher á verðbólguvæntingar úr RIKB/RIKS (á að draga frá)</li><li>Nálgun Fisher þegar spurt er um raunvexti láns</li><li>Lántaki vs fjárfestir í verðtryggingarvali: áttin snýst við</li><li>D<sub>0</sub> í stað D<sub>1</sub> í Gordon</li><li>D<sub>n</sub> í stað D<sub>n+1</sub> í P<sub>n</sub>; núvirða P<sub>n</sub> með (1 + r)<sup>n+1</sup></li><li>Gleyma (1 + r) í óhefðbundinni jafngreiðslu</li><li>Dirty price þegar beðið er um clean; áfallnir af tíma sem er eftir</li><li>Nafnverðið á ári 4 þegar síðasta greiðsla er á ári 3,5</li><li>Bandaríska leiðin við skuldabréfaverð</li><li>365 dagar í stað 360</li><li>Krafan á n ára bréfi er meðaltal, ekki verðbólga á ári n; deila með árum í bilinu</li><li>r<sub>fyrirtæki</sub> − r<sub>ríki</sub> = DRP + LP, ekki DRP</li><li>Vextir af upphaflegum höfuðstól í greiðsluáætlun</li><li>Deila með T í stað T − 1 (söguleg gögn) / deila með n − 1 í sviðsmyndum</li><li>β × allri markaðsávöxtun í stað áhættuálagsins</li><li>Staðalfrávik safns = vegið meðaltal (aðeins ef ρ = 1)</li><li>Hæsta IRR hjá ósamrýmanlegum verkefnum (á að vera hæsta NPV)</li><li>Eiginfjárhlutfall af skuldum í stað eigna; nýtt hlutafé hækkar líka eignir</li><li>Ávöxtun bréfs í stað ávöxtunar á eigið fé við gírun</li><li>Virði valréttar í stað hagnaðar (draga verð réttarins frá)</li><li>k<sub>d</sub> fyrir skatta í WACC; nafnvextir (coupon) í stað YTM</li><li>D/(D + E) í stað D/E í Hamada-formúlunni</li><li>Gamla betan notuð eftir að skuldahlutfall breytist (gleyma að aflétta og gíra upp)</li><li>Bókfært virði í stað markaðsvirðis í vigtum WACC</li><li>Kostnaður þeirrar fjármögnunar sem verkefnið fær í stað WACC</li></ul></section>"
      }
    ],
    "foot": "\n    <p class=\"foot\">Óstaðfest: hvar skiptakostnaður og laun lenda gagnvart veðtryggðum kröfum í kröfuröð. Staðfest röð: veðtryggðir → óveðtryggðir → forgangshluthafar → almennir.</p>\n  ",
    "a4": {
      "head": "<div class=\"stack\" style=\"gap:6px\"><span class=\"eyebrow\">Eitt A4-blað · tvær hliðir · til að afrita í höndunum</span><h1>Formúlublaðið</h1><p class=\"muted\" style=\"max-width:66ch\">Allar formúlur úr F1–F10, sérvenjur, ákvörðunarreglur og gildrur. Framhliðin er reikningsþyngsta efnið (F3–F5). Ef aðeins má skrifa á aðra hliðina skaltu velja úr bakhliðinni það sem þú kannt síst.</p></div>"
    }
  },
  "examInfo": {
    "title": "Lokaprófið",
    "format": "Krossapróf í Inspera, 40–50 spurningar í þremur hlutum. Í hlutum 1 og 2 eru fyrst gefnar upplýsingar og síðan 10–15 spurningar sem byggja á þeim; hluti 3 eru sjálfstæðar spurningar. Lokað umhverfi.",
    "aids": "Vasareiknir (Casio fx-350ES PLUS) og eitt A4 formúlublað, skrifað báðum megin. Ekki Excel.",
    "facts": [
      {
        "value": "9. des.",
        "label": "lokapróf í Inspera kl. 9:00"
      },
      {
        "value": "40–50",
        "label": "krossar í þremur hlutum"
      },
      {
        "value": "A4",
        "label": "eitt formúlublað báðum megin og Casio fx-350ES PLUS"
      },
      {
        "value": "50%",
        "label": "af einkunn; þarf að standast"
      }
    ]
  },
  "passScore": 0.7,
  "sourceLabels": {
    "slides": "Glærur og próf",
    "old": "Gömul próf",
    "new": "Nýjar og hlutar"
  },
  "legacy": {
    "key": "hag106g-profaefing-v1",
    "file": "HAG106G prófæfing.html"
  },
  "plan": {
    "eyebrow": "8.–9. des.",
    "title": "Síðustu tveir dagarnir",
    "intro": "Lokaprófið er 9. des. kl. 9:00. Einn heill dagur: fullt próf á tíma með nýju hlutunum, veikustu tegundirnar, villubankinn og leiðirnar. Prófdagurinn er bara upphitun. Hakaðu við jafnóðum; næsti liður sést líka á Í dag.",
    "days": [
      {
        "date": "2026-12-08",
        "label": "Þriðjudagur 8. des.",
        "cal": "Síðasti heili dagurinn",
        "note": "Fullt próf á tíma með nýju hlutunum, svo veikustu tegundirnar. Kvöldið er létt.",
        "items": [
          {
            "m": 15,
            "h": "Prenta blaðið og hita upp",
            "p": "Prentaðu nýja formúlublaðið (Blaðið → A4 → Nýja blaðið → Sækja PDF; A4, 100%, báðum megin) eða þitt eigið. Svo ein umferð af „Hvaða leið?“: engir útreikningar, sjá leiðina á fáeinum sekúndum.",
            "go": {
              "to": "bladid?a4=nytt"
            }
          },
          {
            "m": 180,
            "h": "Eins og lokaprófið, á tíma",
            "p": "Tveir hlutar með sameiginlegum upplýsingum og 21 sjálfstæður kross. Nýju hlutarnir (Sara, Kári, Sindri, Ísfold) koma fyrst. Útprentaða blaðið og Casio-vélin; sími í annað herbergi.",
            "go": {
              "v": "exam",
              "start": "lok"
            },
            "exam": true
          },
          {
            "m": 45,
            "h": "Hádegismatur",
            "brk": true
          },
          {
            "m": 40,
            "h": "Veikustu tegundirnar",
            "p": "„Eftir tegundum“ í niðurstöðu prófsins, eða „Staðan eftir tegundum“ neðst á yfirlitinu. Taktu þrjár veikustu: lestu leiðina fyrst, svo Æfa.",
            "go": {
              "to": "yfirlit"
            }
          },
          {
            "m": 30,
            "h": "Villubankinn",
            "p": "Röngu svörin úr prófinu eru komin þangað. Lestu leiðina undir skýringunni þegar svar er rangt.",
            "go": {
              "v": "wrong"
            }
          },
          {
            "m": 10,
            "h": "Hlé",
            "brk": true
          },
          {
            "m": 45,
            "h": "Reikningapróf",
            "p": "15 reikningsdæmi með nýjum tölum á 45 mín.: tímavirði, vextir, skuldabréf, arðgreiðslulíkön, CAPM, NPV og IRR, WACC og beta. Æfir hraðann.",
            "go": {
              "v": "exam",
              "start": "gen"
            },
            "exam": true
          },
          {
            "m": 30,
            "h": "Rétta formúlan og gildrurnar",
            "p": "Ein umferð af „Rétta formúlan“ (12 formúlur með algengustu villunum), svo gildrurnar í Leiðum fyrir F3, F4 og F5 (um helmingur prófsins).",
            "go": {
              "to": "leidir?d=2"
            }
          },
          {
            "m": 10,
            "h": "Hvaða leið? aftur",
            "p": "Önnur umferð. Berðu saman við morguninn.",
            "go": {
              "to": "leidir?d=1"
            }
          },
          {
            "m": 20,
            "h": "Pakka og sofa",
            "p": "Útprentaða formúlublaðið, Casio fx-350ES PLUS og skilríki. Snemma að sofa: svefn gefur meira en síðasta klukkutíminn."
          }
        ]
      },
      {
        "date": "2026-12-09",
        "label": "Miðvikudagur 9. des.",
        "cal": "Lokaprófið kl. 9:00",
        "note": "Ekkert nýtt efni í dag. Svefn gengur fyrir: stuttur morgunn og bara upphitun.",
        "items": [
          {
            "m": 15,
            "h": "Hvaða leið?",
            "p": "Ein umferð til að koma heilanum í gang.",
            "go": {
              "to": "leidir?d=1"
            }
          },
          {
            "m": 30,
            "h": "Villur á tíma",
            "p": "Aðeins það sem villubankinn segir að sé á tíma.",
            "go": {
              "v": "wrong"
            }
          },
          {
            "m": 15,
            "h": "Sérvenjur, „Hvaða leið?“ og gildrur á blaðinu",
            "p": "Íslenska leiðin, 360 daga ár, Fisher eða frádráttur, T − 1 í sögulegum gögnum: það sem gleymist helst undir álagi. Á nýja blaðinu eru þau efst á framhlið og aftast á bakhlið.",
            "go": {
              "to": "bladid?a4=nytt"
            }
          },
          {
            "m": 45,
            "h": "Morgunmatur og á prófstað",
            "p": "Casio-vélin, útprentaða blaðið, skilríki og hlaðin tölva. Mættu tímanlega.",
            "brk": true
          },
          {
            "at": "09:00",
            "m": 180,
            "h": "Lokaprófið",
            "p": "Í hlutum 1 og 2: skrifaðu millistigin niður (k_e, WACC, NPV), því þau smitast áfram. Ef dæmi stendur á sér: prófaðu valkostina og haltu áfram.",
            "exam": true
          }
        ]
      }
    ]
  },
  "extraItems": [
    {
      "id": "L20-1",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 1",
      "q": "Hvert er framtíðarvirði eftir 4 ár ef lagðar eru 10.000.000 kr. inn á bankareikning sem ber 2,5% ársvexti og greiðir vexti þrisvar sinnum á ári?",
      "type": "mc",
      "o": [
        "11.047.131 kr.",
        "10.768.906 kr.",
        "10.083.333 kr.",
        "10.252.089 kr.",
        "13.448.888 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>FV</td><td class=\"eq\">=</td><td>10.000.000 · (1 + 0,025/3)<sup>3·4</sup></td><td class=\"eq\">=</td><td>10.000.000 · 1,008333<sup>12</sup></td><td class=\"eq\">=</td><td>11.047.131 kr.</td></tr></table></div><ul class=\"traps\"><li><b>13.448.888</b> notar 2,5% á hvert tímabil í stað 2,5%/3.</li><li><b>10.252.089</b> reiknar aðeins eitt ár (3 tímabil).</li></ul>"
    },
    {
      "id": "L20-2",
      "topic": "F2",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 2",
      "q": "Hver eftirfarandi fjármálastofnana flokkast sem innlánsstofnun?",
      "type": "mc",
      "o": [
        "Sparisjóðir",
        "Lífeyrissjóðir",
        "Verðbréfafyrirtæki",
        "Fjárfestingarbankar",
        "Tryggingafélög"
      ],
      "a": 0,
      "e": "Innlánsstofnanir taka við innlánum og lána til einstaklinga og fyrirtækja: viðskiptabankar og sparisjóðir. Lífeyrissjóðir og tryggingafélög eru samningsbundnir sparnaðaraðilar; fjárfestingarbankar og verðbréfafyrirtæki gefa út, selja og miðla verðbréfum (fyrirlestur 12, glæra 9)."
    },
    {
      "id": "L20-3",
      "topic": "F2",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 3",
      "q": "Hver eftirtalinna fjármálagerninga hefur <b>ekki</b> ákveðinn líftíma?",
      "type": "mc",
      "o": [
        "Hlutabréf fyrirtækja",
        "Framvirkur samningur",
        "Skuldabréf sveitarfélaga",
        "Ríkisskuldabréf",
        "Ríkisvíxlar"
      ],
      "a": 0,
      "e": "Hlutabréf hafa engan gjalddaga: félagið greiðir hlutaféð aldrei til baka. Víxlar og skuldabréf hafa lokagjalddaga og framvirkur samningur hefur lokadag."
    },
    {
      "id": "L20-4",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 4",
      "q": "Hvað af eftirfarandi er <b>ekki</b> uppspretta lánsfjár samkvæmt klassískum kenningum um samband vaxta og framboðs lánsfjár?",
      "type": "mc",
      "o": [
        "Sala seðlabanka á ríkisskuldabréfum",
        "Kaup seðlabanka á ríkisskuldabréfum",
        "Aukning á innlánum hjá innlánsstofnunum",
        "Núverandi sparnaður",
        "Allir möguleikar réttir"
      ],
      "a": 0,
      "e": "Framboð lánsfjár kemur úr sparnaði, úr minni peningaeign og úr aukningu peningamagns (innlánsstofnanir lána út innlán, seðlabanki kaupir bréf og setur fé í umferð). Þegar seðlabankinn <b>selur</b> bréf dregur hann fé úr umferð og framboð lánsfjár minnkar."
    },
    {
      "id": "L20-5",
      "topic": "F2",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 5",
      "q": "Hvert er hlutverk peningakerfisins (e. monetary system) í skilvirku fjármálakerfi?",
      "type": "mc",
      "o": [
        "Búa til og flytja peninga",
        "Safna fjármagni og lána eða fjárfesta sparnaði",
        "Allir möguleikar réttir",
        "Markaðssetja og greiða fyrir flutningi á fjármálagerningum"
      ],
      "a": 0,
      "e": "Fjórir þættir kerfisins hafa hver sitt hlutverk: peningakerfið býr til og flytur peninga, fjármálastofnanir safna sparnaði og lána hann, fjármálamarkaðir greiða fyrir viðskiptum með gerninga, og löggjöf og eftirlit setja leikreglurnar."
    },
    {
      "id": "L20-6",
      "topic": "F1",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 6",
      "q": "Hvað af eftirfarandi er raunveruleg eign (e. real asset)?",
      "type": "mc",
      "o": [
        "Góðmálmar (e. precious metals)",
        "Bitcoin",
        "Fasteignatryggð skuldabréf",
        "Ríkisskuldabréf",
        "Hlutabréf"
      ],
      "a": 0,
      "e": "Raunverulegar eignir eru áþreifanlegar: fasteignir, vélar, hrávörur og góðmálmar. Hlutabréf og skuldabréf (líka fasteignatryggð) eru fjáreignir, þ.e. kröfur á aðra. Bitcoin er ekki áþreifanleg eign."
    },
    {
      "id": "L20-7",
      "topic": "F3",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 7",
      "q": "Áhættulausa vexti (e. risk-free interest rate) má rita sem fall af hverju eftirfarandi?",
      "type": "mc",
      "o": [
        "Áhættulausum raunvöxtum og verðbólguálagi",
        "Áhættulausum raunvöxtum, verðbólguálagi og gjaldþrotaálagi",
        "Verðhjöðnunarálagi, raunvöxtum og gjaldþrotaálagi",
        "Nafnvöxtum og verðbólguálagi",
        "Gjaldþrotaálagi, markaðsálagi og lausafjárálagi"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>RFR</td><td class=\"eq\">=</td><td>RR + IP</td></tr></table></div>Ríkisbréf bera hvorki gjaldþrotaálag né seljanleikaálag (DRP = LP = 0), svo eftir standa raunvextir og verðbólguálag."
    },
    {
      "id": "L20-8",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 8",
      "q": "Áhættulausir raunvextir eru 0,35%, vænt verðbólguálag 2,8%, ávöxtunarkrafa á fyrirtækjaskuldabréfi 6,5% og lausafjárálag 1,0%. Hvert er gjaldþrotaálagið á fyrirtækjaskuldabréfinu?",
      "type": "mc",
      "o": [
        "2,35%",
        "3,15%",
        "5,15%",
        "7,95%",
        "3,35%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>r</td><td class=\"eq\">=</td><td>RR + IP + DRP + LP</td></tr><tr><td>DRP</td><td class=\"eq\">=</td><td>6,5 − 0,35 − 2,8 − 1,0</td><td class=\"eq\">=</td><td>2,35%</td></tr></table></div><ul class=\"traps\"><li><b>3,35%</b> gleymir að draga lausafjárálagið frá.</li></ul>"
    },
    {
      "id": "L20-9a",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 9a",
      "q": "Ávöxtunarkrafa á 5 ára ríkisbréfi er 2,30%. Ávöxtunarkrafa fyrirtækjabréfs með sambærilegan gjalddaga og lánshæfiseinkunnina Aaa er 3,15%. Annað fyrirtækjabréf með sambærilegan gjalddaga en einkunnina Bbb hefur ávöxtunarkröfuna 6,75%, sem felur í sér lausafjárálag upp á 1,5% og seljanleikaálag upp á 0,5%.<br><br>Hvert er gjaldþrotaálagið á Aaa-fyrirtækjabréfinu?",
      "type": "mc",
      "o": [
        "0,85%",
        "0,75%",
        "−0,25%",
        "2,5%",
        "−0,65%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>DRP<sub>Aaa</sub></td><td class=\"eq\">=</td><td>krafa fyrirtækjabréfs − krafa ríkisbréfs</td><td class=\"eq\">=</td><td>3,15 − 2,30</td><td class=\"eq\">=</td><td>0,85%</td></tr></table></div>Ríkisbréfið er með sama líftíma, svo gjalddagaálagið fellur út og mismunurinn er gjaldþrotaálag."
    },
    {
      "id": "L20-9b",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 9b",
      "q": "Ávöxtunarkrafa á 5 ára ríkisbréfi er 2,30%. Ávöxtunarkrafa fyrirtækjabréfs með sambærilegan gjalddaga og lánshæfiseinkunnina Aaa er 3,15%. Annað fyrirtækjabréf með sambærilegan gjalddaga en einkunnina Bbb hefur ávöxtunarkröfuna 6,75%, sem felur í sér lausafjárálag upp á 1,5% og seljanleikaálag upp á 0,5%.<br><br>Hvert er gjaldþrotaálagið á fyrirtækjabréfinu með lægri lánshæfiseinkunnina?",
      "type": "mc",
      "o": [
        "2,45%",
        "1,60%",
        "4,45%",
        "3,95%",
        "2,95%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>DRP<sub>Bbb</sub></td><td class=\"eq\">=</td><td>6,75 − 2,30 − 1,5 − 0,5</td><td class=\"eq\">=</td><td>2,45%</td></tr></table></div><ul class=\"traps\"><li><b>4,45%</b> dregur aðeins ríkisbréfið frá.</li><li><b>2,95%</b> gleymir seljanleikaálaginu; <b>3,95%</b> gleymir lausafjárálaginu.</li></ul>"
    },
    {
      "id": "L20-10",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 10",
      "q": "Þú færð greiddar 1.500.000 kr. á ári (í lok hvers árs) í 3 ár og áhættulausir vextir eru 3,5% á ári. Hvert er núvirði greiðsluflæðisins? <span class=\"hint\">Námundað að heilli tölu.</span>",
      "type": "mc",
      "o": [
        "4.202.455 kr.",
        "4.822.414 kr.",
        "4.347.826 kr.",
        "3.707.856 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>PVA</td><td class=\"eq\">=</td><td>1.500.000 · [1 − 1,035<sup>−3</sup>] / 0,035</td><td class=\"eq\">=</td><td>1.500.000 · 2,8016</td><td class=\"eq\">=</td><td>4.202.455 kr.</td></tr></table></div><ul class=\"traps\"><li><b>4.347.826</b> núvirðir allar þrjár greiðslurnar um aðeins eitt ár (4.500.000 / 1,035).</li></ul>"
    },
    {
      "id": "L20-11",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 11",
      "q": "Ársvextir eru 9,5% (APR) og greiddir mánaðarlega. Hverjir eru virkir ársvextir (EAR)?",
      "type": "mc",
      "o": [
        "9,92%",
        "9,36%",
        "9,17%",
        "10,0%",
        "9,5%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>EAR</td><td class=\"eq\">=</td><td>(1 + 0,095/12)<sup>12</sup> − 1</td><td class=\"eq\">=</td><td>9,92%</td></tr></table></div>Því oftar sem vextir reiknast, því hærri eru virkir ársvextir; EAR er því alltaf ≥ APR."
    },
    {
      "id": "L20-12",
      "topic": "F4",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 12",
      "q": "Ef vextir í dag eru 0%, þá er virði dollara í dag …",
      "type": "mc",
      "o": [
        "… það sama og dollars á morgun",
        "… ekki hægt að segja; upplýsingar vantar",
        "… minna en dollars á morgun",
        "… meira en dollars á morgun"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>PV</td><td class=\"eq\">=</td><td>FV / (1 + 0)<sup>t</sup></td><td class=\"eq\">=</td><td>FV</td></tr></table></div>Með 0% vöxtum er enginn afvöxtunarstuðull: dollar í dag og dollar á morgun eru jafnverðmætir."
    },
    {
      "id": "L20-13",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 13",
      "q": "Hver eftirfarandi fullyrðinga er <b>ekki</b> rétt um almenna hluthafa í fyrirtæki?",
      "type": "mc",
      "o": [
        "Þeir hafa forgang umfram skuldabréfaeigendur að eignum félagsins verði það gjaldþrota",
        "Þeir geta kosið í stjórn fyrirtækisins",
        "Þeir eru eigendur fyrirtækisins",
        "Þeir geta greitt atkvæði á hluthafafundum",
        "Þeir geta fengið greitt úr fyrirtækinu í formi arðs"
      ],
      "a": 0,
      "e": "Kröfuröð við gjaldþrot: skuldabréfaeigendur fyrst, svo forgangshluthafar, almennir hluthafar síðast."
    },
    {
      "id": "L20-14",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 14",
      "q": "Hver eftirfarandi fullyrðinga er rétt um forgangshlutabréf (e. preferred shares)?",
      "type": "mc",
      "o": [
        "Þau veita eigendum forgang að eignum og arðgreiðslum umfram eigendur almennra hlutabréfa",
        "Þau eru algengasta form hlutabréfaútgáfu hjá fyrirtækjum",
        "Þau veita forgang umfram skuldabréfaeigendur að eignum félagsins komi til gjaldþrots",
        "Þau greiða alltaf hærri arð en almenn hlutabréf"
      ],
      "a": 0,
      "e": "Forgangshluthafar eru á milli skuldabréfaeigenda og almennra hluthafa: á undan almennum, á eftir skuldabréfaeigendum. Arðurinn er oft fastur en ekki endilega hærri, og þeir hafa almennt ekki atkvæðisrétt."
    },
    {
      "id": "L20-15",
      "topic": "F7",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 15",
      "q": "Hver er heildaráhættan í vel dreifðu eignasafni?",
      "type": "mc",
      "o": [
        "Kerfisáhætta (e. systematic risk)",
        "Fyrirtækjaáhætta (e. unsystematic risk)",
        "Fyrirtækjaáhætta, kerfisáhætta og óþekkt áhætta",
        "Fyrirtækjaáhætta mínus kerfisáhætta",
        "Fyrirtækjaáhætta plús kerfisáhætta"
      ],
      "a": 0,
      "e": "Heildaráhætta = kerfisbundin + ókerfisbundin. Í vel dreifðu safni (20–30 ólíkar eignir) hverfur ókerfisbundna áhættan og eftir stendur aðeins kerfisáhætta. Því er aðeins hún verðlögð (β)."
    },
    {
      "id": "L20-16",
      "topic": "F5",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 16",
      "q": "Ávöxtun af fjárfestingu er 56% yfir 1,5 ár (e. holding period return). Hver er árleg ávöxtun fjárfestingarinnar?",
      "type": "mc",
      "o": [
        "34,51%",
        "41,45%",
        "37,33%",
        "94,84%",
        "56%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Árleg ávöxtun</td><td class=\"eq\">=</td><td>(1 + 0,56)<sup>1/1,5</sup> − 1</td><td class=\"eq\">=</td><td>34,51%</td></tr></table></div><ul class=\"traps\"><li><b>37,33%</b> deilir einfaldlega 56 með 1,5 og hunsar vaxtavexti.</li></ul>"
    },
    {
      "id": "L20-17",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 17",
      "q": "Hvað af eftirfarandi leiðir til hærra verðs á skuldabréfi, að öðru óbreyttu?",
      "type": "mc",
      "o": [
        "Hærri nafnvextir",
        "Bréfin eru uppgreiðanleg af útgefanda",
        "Hærri ávöxtunarkrafa",
        "Minni tíðni vaxtagreiðslna",
        "Enginn valmöguleiki réttur"
      ],
      "a": 0,
      "e": "Hærri nafnvextir = hærri greiðslur = hærra núvirði. Uppgreiðsluheimild er útgefandanum í hag og lækkar verðið; hærri krafa lækkar verðið; sjaldnari greiðslur koma síðar og lækka núvirðið."
    },
    {
      "id": "L20-18a",
      "topic": "F5",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 18a",
      "q": "Skuldabréf hefur nafnverð 1.000 kr., 7,5% árlega nafnvexti og 3 ár til lokagjalddaga. Ávöxtunarkrafan er 6,5%.<br><br>Hvert er markaðsverð bréfsins ef vextir eru greiddir einu sinni á ári?",
      "type": "mc",
      "o": [
        "1.026,5 kr.",
        "1.000,0 kr.",
        "974,0 kr.",
        "965,7 kr.",
        "1.150,2 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>P</td><td class=\"eq\">=</td><td>75 · [1 − 1,065<sup>−3</sup>] / 0,065 + 1.000 / 1,065<sup>3</sup></td><td class=\"eq\">=</td><td>198,64 + 827,85</td><td class=\"eq\">=</td><td>1.026,5 kr.</td></tr></table></div>Nafnvextir (7,5%) eru hærri en krafan (6,5%), svo bréfið selst yfir pari."
    },
    {
      "id": "L20-18b",
      "topic": "F5",
      "level": 3,
      "source": "old",
      "src": "Lokapróf 2020, spurning 18b",
      "q": "Skuldabréf hefur nafnverð 1.000 kr., 7,5% árlega nafnvexti og 3 ár til lokagjalddaga. Ávöxtunarkrafan er 6,5%.<br><br>Hvert er markaðsverð bréfsins ef vextir eru greiddir tvisvar á ári (íslenska leiðin)?",
      "type": "mc",
      "o": [
        "1.029,7 kr.",
        "1.026,5 kr.",
        "968,2 kr.",
        "1.195,9 kr.",
        "1.000,0 kr."
      ],
      "a": 0,
      "e": "<p>Íslenska leiðin: 37,5 kr. á hálfs árs fresti og hver greiðsla núvirt með árlegu kröfunni, 1,065<sup>t</sup>.</p><div class=\"f\"><table class=\"cl\"><tr><td>P</td><td class=\"eq\">=</td><td>37,5/1,065<sup>0,5</sup> + 37,5/1,065<sup>1</sup> + … + 1.037,5/1,065<sup>3</sup></td><td class=\"eq\">=</td><td>1.029,7 kr.</td></tr></table></div><p>Bandaríska leiðin (3,25% á hálfu ári, 6 tímabil) gefur 1.026,9 kr., sem er ekki meðal valkostanna: prófið 2020 notaði íslensku leiðina, eins og námskeiðið kennir.</p><ul class=\"traps\"><li><b>1.026,5</b> er verðið með einni greiðslu á ári. Tíðari greiðslur koma fyrr og hækka verðið aðeins.</li></ul>"
    },
    {
      "id": "L20-19",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 19",
      "q": "Óverðtryggt ríkisskuldabréf til 5 ára (RIKB25) selst á ávöxtunarkröfunni 2,31% og 10 ára óverðtryggt (RIKB31) á 3,09%. 5 ára verðtryggt ríkisskuldabréf selst á 0,03% og 10 ára verðtryggt á 0,65%. Verðbólga síðustu 12 mánuði var 2,9% og Seðlabankinn spáir 3,8% næstu 12 mánuði. Hverjar eru verðbólguvæntingar til næstu 5 ára?",
      "type": "mc",
      "o": [
        "2,28%",
        "1,66%",
        "2,31%",
        "3,06%",
        "2,44%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>π<sup>e</sup><sub>5 ár</sub></td><td class=\"eq\">=</td><td>RIKB 5 ára − RIKS 5 ára</td><td class=\"eq\">=</td><td>2,31 − 0,03</td><td class=\"eq\">=</td><td>2,28%</td></tr></table></div>Einfaldur frádráttur (sérvenja námskeiðsins); nákvæm Fisher gefur líka 2,28%. Verðbólgutölurnar eru truflun: væntingar markaðarins sjást í kröfunum.<ul class=\"traps\"><li><b>3,06%</b> blandar líftímum (10 ára óverðtryggt − 5 ára verðtryggt).</li><li><b>2,44%</b> er 10 ára væntingin (3,09 − 0,65).</li></ul>"
    },
    {
      "id": "L20-20a",
      "topic": "F6",
      "level": 3,
      "source": "old",
      "src": "Lokapróf 2020, spurning 20a",
      "q": "Fjárfestir kaupir hlutabréf í Arion banka fyrir 100.000.000 kr. Hann leggur fram 25.000.000 kr. í eigið fé og fær 75.000.000 kr. lánaðar hjá Íslandsbanka á 6,5% árlegum vöxtum. Eftir 3 ár hafa bréfin hækkað um 30% og hann selur. Hver er ávöxtun eigin fjár hans?",
      "type": "mc",
      "o": [
        "57,6%",
        "10,0%",
        "15,6%",
        "120,0%",
        "30,0%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Skuld eftir 3 ár</td><td class=\"eq\">=</td><td>75 · 1,065<sup>3</sup></td><td class=\"eq\">=</td><td>90,60 m.kr.</td></tr><tr><td>Eigið fé við sölu</td><td class=\"eq\">=</td><td>130 − 90,60</td><td class=\"eq\">=</td><td>39,40 m.kr.</td></tr><tr><td>Ávöxtun</td><td class=\"eq\">=</td><td>39,40 / 25 − 1</td><td class=\"eq\">=</td><td>57,6%</td></tr></table></div><ul class=\"traps\"><li><b>120%</b> gleymir vöxtunum af láninu.</li><li><b>30%</b> er ávöxtun bréfanna sjálfra; gírunin magnar hana.</li></ul>"
    },
    {
      "id": "L20-20b",
      "topic": "F6",
      "level": 3,
      "source": "old",
      "src": "Lokapróf 2020, spurning 20b",
      "q": "Fjárfestir kaupir hlutabréf í Arion banka fyrir 100.000.000 kr. Hann leggur fram 25.000.000 kr. í eigið fé og fær 75.000.000 kr. lánaðar hjá Íslandsbanka á 6,5% árlegum vöxtum. Eftir 3 ár hafa bréfin lækkað um 5% og hann selur. Hver er ávöxtun eigin fjár hans?",
      "type": "mc",
      "o": [
        "−82,4%",
        "−11,2%",
        "−20,0%",
        "−5,0%",
        "−16,4%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Eigið fé við sölu</td><td class=\"eq\">=</td><td>95 − 75 · 1,065<sup>3</sup></td><td class=\"eq\">=</td><td>95 − 90,60</td><td class=\"eq\">=</td><td>4,40 m.kr.</td></tr><tr><td>Ávöxtun</td><td class=\"eq\">=</td><td>4,40 / 25 − 1</td><td class=\"eq\">=</td><td>−82,4%</td></tr></table></div><ul class=\"traps\"><li><b>−20%</b> gleymir vöxtunum. Gírun magnar tap jafnt sem hagnað.</li></ul>"
    },
    {
      "id": "L20-21",
      "topic": "F5",
      "level": 3,
      "source": "old",
      "src": "Lokapróf 2020, spurning 21",
      "q": "Gengi hlutabréfa í TM er 47,5 kr. á hlut. Síðasti arður var 2,5 kr. á hlut og gert er ráð fyrir 8% vexti arðs næstu 2 árin og síðan 3,5% vexti til eilífðar. Ávöxtunarkrafa á eigið fé TM er 9%. Hvert er innra virði hlutarins (tveggja þrepa arðgreiðslulíkan)?",
      "type": "mc",
      "o": [
        "51,1 kr.",
        "47,3 kr.",
        "47,5 kr.",
        "46,2 kr.",
        "54,9 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>D<sub>1</sub></td><td class=\"eq\">=</td><td>2,5 · 1,08</td><td class=\"eq\">=</td><td>2,700</td></tr><tr><td>D<sub>2</sub></td><td class=\"eq\">=</td><td>2,700 · 1,08</td><td class=\"eq\">=</td><td>2,916</td></tr><tr><td>D<sub>3</sub></td><td class=\"eq\">=</td><td>2,916 · 1,035</td><td class=\"eq\">=</td><td>3,018</td></tr><tr><td>P<sub>2</sub></td><td class=\"eq\">=</td><td>D<sub>3</sub> / (0,09 − 0,035)</td><td class=\"eq\">=</td><td>54,87</td></tr><tr><td>P<sub>0</sub></td><td class=\"eq\">=</td><td>2,700/1,09 + (2,916 + 54,87)/1,09<sup>2</sup></td><td class=\"eq\">=</td><td>51,1 kr.</td></tr></table></div><ul class=\"traps\"><li><b>54,9</b> er P<sub>2</sub> ónúvirt.</li><li>P<sub>n</sub> byggir á D<sub>n+1</sub> og er núvirt með (1 + r)<sup>n</sup>.</li></ul>"
    },
    {
      "id": "L20-22",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 22",
      "q": "Hver er 1 árs raunávöxtun á bankareikningi sem greiðir 3,75% nafnvexti þegar verðbólga er 2,60%?",
      "type": "mc",
      "o": [
        "1,12%",
        "1,15%",
        "3,75%",
        "2,60%",
        "1,0%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>r</td><td class=\"eq\">=</td><td>1,0375 / 1,026 − 1</td><td class=\"eq\">=</td><td>1,12%</td></tr></table></div><ul class=\"traps\"><li><b>1,15%</b> er nálgunin i − π. Sérvenja námskeiðsins: raunvextir af innláni með nákvæmri Fisher.</li></ul>"
    },
    {
      "id": "L20-23",
      "topic": "F6",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 23",
      "q": "Til hvers eru markaðsvísitölur notaðar?",
      "type": "mc",
      "o": [
        "Allir valmöguleikar réttir",
        "Til að bera saman árangur ólíkra fjárfestingarstefna",
        "Til að fylgjast með þróun á tilteknum markaði",
        "Til að bera saman árangur sjóða við markaðinn"
      ],
      "a": 0,
      "e": "Vísitala mælir markaðinn í heild: hún sýnir þróunina og er viðmið fyrir sjóði og fjárfestingarstefnur."
    },
    {
      "id": "L20-24",
      "topic": "F7",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 24",
      "q": "Hver eftirfarandi fullyrðinga um þrjár útgáfur kenningarinnar um skilvirka markaði er <b>ekki</b> rétt?",
      "type": "mc",
      "o": [
        "Samkvæmt sterku útgáfunni geta innherjar náð umframhagnaði vegna þeirra upplýsinga sem þeir búa yfir",
        "Samkvæmt hálfsterku útgáfunni endurspeglast allar opinberar upplýsingar þegar í verði bréfa, þar með talið upplýsingar um framtíðarhorfur",
        "Prófanir benda í meginatriðum til þess að markaðir séu það skilvirkir að sjóðstjórar geri almennt ekki betur en markaðurinn",
        "Samkvæmt veiku útgáfunni er ekki hægt að ná umframhagnaði með því að rannsaka söguleg gögn, þ.e. tæknigreining virkar ekki"
      ],
      "a": 0,
      "e": "Í sterku útgáfunni endurspeglar verðið <b>allar</b> upplýsingar, líka innherjaupplýsingar, svo enginn getur náð umframávöxtun. Hún stenst ekki í raun."
    },
    {
      "id": "L20-25a",
      "topic": "F7",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 25a",
      "q": "Hlutabréfasjóður og skuldabréfasjóður:<div class=\"scroll\"><table class=\"tt\"><thead><tr><th></th><th>Vænt ávöxtun</th><th>Staðalfrávik</th></tr></thead><tbody><tr><th>Hlutabréfasjóður</th><td class=\"mono\">16,0%</td><td class=\"mono\">18,0%</td></tr><tr><th>Skuldabréfasjóður</th><td class=\"mono\">5,5%</td><td class=\"mono\">4,5%</td></tr></tbody></table></div><p>Fylgni sjóðanna er 0,25.</p>Hver er vænt ávöxtun safns sem fjárfestir 60% í skuldabréfasjóðnum og 40% í hlutabréfasjóðnum?",
      "type": "mc",
      "o": [
        "9,70%",
        "10,23%",
        "11,28%",
        "10,75%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>E(R<sub>p</sub>)</td><td class=\"eq\">=</td><td>0,6 · 5,5 + 0,4 · 16,0</td><td class=\"eq\">=</td><td>3,30 + 6,40</td><td class=\"eq\">=</td><td>9,70%</td></tr></table></div>"
    },
    {
      "id": "L20-25b",
      "topic": "F7",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 25b",
      "q": "Hlutabréfasjóðurinn hefur eftirfarandi sviðsmyndir:<div class=\"scroll\"><table class=\"tt\"><thead><tr><th></th><th>Niðursveifla</th><th>Venjulegt ástand</th><th>Uppsveifla</th></tr></thead><tbody><tr><th>Líkur</th><td class=\"mono\">15%</td><td class=\"mono\">60%</td><td class=\"mono\">25%</td></tr><tr><th>Ávöxtun</th><td class=\"mono\">−18%</td><td class=\"mono\">16%</td><td class=\"mono\">30%</td></tr></tbody></table></div>Hver er vænt ávöxtun hlutabréfasjóðsins?",
      "type": "mc",
      "o": [
        "14,4%",
        "9,3%",
        "16,0%",
        "11,5%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>E(R)</td><td class=\"eq\">=</td><td>0,15 · (−18) + 0,60 · 16 + 0,25 · 30</td><td class=\"eq\">=</td><td>−2,7 + 9,6 + 7,5</td><td class=\"eq\">=</td><td>14,4%</td></tr></table></div><ul class=\"traps\"><li><b>9,3%</b> er einfalt meðaltal sviðsmyndanna án líkinda.</li></ul>"
    },
    {
      "id": "L20-25c",
      "topic": "F7",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 25c",
      "q": "Hlutabréfasjóður og skuldabréfasjóður:<div class=\"scroll\"><table class=\"tt\"><thead><tr><th></th><th>Vænt ávöxtun</th><th>Staðalfrávik</th></tr></thead><tbody><tr><th>Hlutabréfasjóður</th><td class=\"mono\">16,0%</td><td class=\"mono\">18,0%</td></tr><tr><th>Skuldabréfasjóður</th><td class=\"mono\">5,5%</td><td class=\"mono\">4,5%</td></tr></tbody></table></div><p>Fylgni sjóðanna er 0,25.</p>Hvað má fullyrða um staðalfrávik safnsins (60% skuldabréf, 40% hlutabréf) út frá þessum upplýsingum?",
      "type": "mc",
      "o": [
        "Það er lægra en vegið meðaltal staðalfrávika sjóðanna",
        "Það er hærra en vegið meðaltal staðalfrávika sjóðanna",
        "Það er það sama og staðalfrávik skuldabréfasjóðsins",
        "Það er það sama og staðalfrávik hlutabréfasjóðsins"
      ],
      "a": 0,
      "e": "<p>Þegar fylgnin er minni en 1 er staðalfrávik safnsins alltaf minna en vegið meðaltal; það er ávinningurinn af dreifingu.</p><div class=\"f\"><table class=\"cl\"><tr><td>σ<sub>p</sub></td><td class=\"eq\">=</td><td>√(0,6²·4,5² + 0,4²·18² + 2·0,6·0,4·0,25·4,5·18)</td><td class=\"eq\">=</td><td>√68,85</td><td class=\"eq\">=</td><td>8,30%</td></tr><tr><td>Vegið meðaltal</td><td class=\"eq\">=</td><td>0,6 · 4,5 + 0,4 · 18</td><td class=\"eq\">=</td><td>9,90%</td></tr></table></div>"
    },
    {
      "id": "L20-26",
      "topic": "F7",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 26",
      "q": "Hver eftirtalinna fullyrðinga um betu í CAPM er <b>röng</b>?",
      "type": "mc",
      "o": [
        "Beta fyrirtækis er fasti yfir tíma",
        "Beta > 1 þýðir að eignin er áhættusamari en markaðssafnið",
        "Beta er mælikvarði á kerfisáhættu",
        "Markaðssafnið hefur alltaf beta jafnt og 1,0",
        "Enginn valmöguleiki réttur"
      ],
      "a": 0,
      "e": "Beta er metin úr sögulegum gögnum og breytist með rekstri og skuldsetningu fyrirtækisins (gíruð beta hækkar með D/E)."
    },
    {
      "id": "L20-27",
      "topic": "F9",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 27",
      "q": "Hvað hefur MIRR-aðferðin umfram IRR-aðferðina?",
      "type": "mc",
      "o": [
        "Hún gefur aðeins eina niðurstöðu, öfugt við það sem getur gerst með IRR",
        "Hún segir til um virðisbreytinguna fyrir hluthafa og er því betri en hlutfallslegur mælikvarði",
        "Hún gefur nákvæmara svar en IRR",
        "Auðveldara er að leysa hana stærðfræðilega en IRR",
        "Hún er betur til þess fallin að raða verkefnum eftir arðsemi en IRR"
      ],
      "a": 0,
      "e": "Óhefðbundið sjóðstreymi (formerki breytist oftar en einu sinni) getur gefið fleiri en eina IRR. MIRR núvirðir útflæði og færir innflæði til lokaárs á kröfunni, svo lausnin er alltaf ein. Virðisbreyting í krónum er NPV, ekki MIRR."
    },
    {
      "id": "L20-28",
      "topic": "F9",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 28",
      "q": "Fjárfestingarverkefni kostar 20.000 kr. og skilar sjóðstreymi: ár 1: 3.000 kr., ár 2: 10.000 kr., ár 3: 3.000 kr., ár 4: 3.000 kr. og ár 5: 7.000 kr. Hver er endurgreiðslutími verkefnisins?",
      "type": "mc",
      "o": [
        "4,14 ár",
        "5,0 ár",
        "3,27 ár",
        "4,0 ár",
        "4,5 ár"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Uppsafnað eftir ár 4</td><td class=\"eq\">=</td><td>3.000 + 10.000 + 3.000 + 3.000</td><td class=\"eq\">=</td><td>19.000</td></tr><tr><td>Vantar</td><td class=\"eq\">=</td><td>1.000 af 7.000 á ári 5</td><td class=\"eq\">=</td><td>0,14 ár</td></tr><tr><td>Endurgreiðslutími</td><td class=\"eq\">=</td><td>4 + 1/7</td><td class=\"eq\">=</td><td>4,14 ár</td></tr></table></div>Endurgreiðslutími notar ónúvirt flæði."
    },
    {
      "id": "L20-29",
      "topic": "F9",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 29",
      "q": "Fjármálastjóri velur á milli tveggja fjárfestingarkosta með NPV-aðferðinni. Fjármagnskostnaður fyrirtækisins er 9% og áhætta verkefnanna sú sama og fyrirtækisins.<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Ár</th><th>Verkefni A</th><th>Verkefni B</th></tr></thead><tbody><tr><th>0</th><td class=\"mono\">−10.000</td><td class=\"mono\">−16.000</td></tr><tr><th>1</th><td class=\"mono\">4.000</td><td class=\"mono\">8.000</td></tr><tr><th>2</th><td class=\"mono\">4.000</td><td class=\"mono\">4.000</td></tr><tr><th>3</th><td class=\"mono\">4.000</td><td class=\"mono\">8.000</td></tr></tbody></table></div>Hvort verkefnið ætti hann að velja?",
      "type": "mc",
      "o": [
        "Verkefni B",
        "Verkefni A",
        "Ekki hægt að segja til um",
        "Þau eru jafngóð"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>NPV<sub>A</sub></td><td class=\"eq\">=</td><td>−10.000 + 4.000 · 2,5313</td><td class=\"eq\">=</td><td>125</td></tr><tr><td>NPV<sub>B</sub></td><td class=\"eq\">=</td><td>−16.000 + 8.000/1,09 + 4.000/1,09² + 8.000/1,09³</td><td class=\"eq\">=</td><td>884</td></tr></table></div>Veljið hæsta NPV."
    },
    {
      "id": "L20-30",
      "topic": "F9",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 30",
      "q": "Fyrirtæki íhugar þrjú verkefni með sömu áhættu og fyrirtækið. Verkefni A hefur 8,5% IRR og verður fjármagnað með skuldum á 4,5% vöxtum. Verkefni B hefur 12% IRR og verður fjármagnað með eigin fé á 14% kröfu. Verkefni C hefur 10% IRR og verður fjármagnað með eigin fé á 14% kröfu. Veginn fjármagnskostnaður fyrirtækisins er 9,5%. Hvaða verkefni á að samþykkja?",
      "type": "mc",
      "o": [
        "Verkefni B og C",
        "Verkefni A, B og C",
        "Verkefni B",
        "Verkefni C",
        "Verkefni A",
        "Verkefni A og B"
      ],
      "a": 0,
      "e": "Verkefni með sömu áhættu og fyrirtækið eru metin á móti WACC (9,5%), ekki á móti þeirri fjármögnun sem verður fyrir valinu. B (12%) og C (10%) eru yfir 9,5%; A (8,5%) er undir.<ul class=\"traps\"><li>Að bera A saman við 4,5% skuldirnar og B og C við 14% kröfuna gefur „aðeins A“. Fjármögnunarleiðin breytir ekki áhættu verkefnisins.</li></ul>"
    },
    {
      "id": "L20-31",
      "topic": "F10",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 31",
      "q": "Á hverju ætti vægi skulda og eigin fjár í WACC að byggja?",
      "type": "mc",
      "o": [
        "Markaðsvirði eigin fjár og markaðsvirði vaxtaberandi skulda",
        "Meðalhlutfalli skulda og eigin fjár hjá samanburðarfyrirtækjum",
        "Bókfærðu virði eigin fjár og skulda",
        "Hlutfalli eigin fjár og skulda á móti markaðsvirði hlutafjár",
        "Langtímaskuldum og útgefnu hlutafé"
      ],
      "a": 0,
      "e": "WACC notar markaðsvirðishlutföll, því krafa fjárfesta miðast við það sem þeir greiða í dag, ekki bókfært virði."
    },
    {
      "id": "L20-32",
      "topic": "F6",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 32",
      "q": "Fjárfestir kaupir 6 mánaða sölurétt (e. put option) á hlutabréf í Símanum með samningsgengi 8,0 kr. á hlut. Samningurinn kostar 0,8 kr. á hlut og veitir rétt til að selja 10.000.000 hluti á lokadegi. Á lokadegi er gengi Símans 6,7 kr. Hver er hagnaður eða tap fjárfestisins ef hann nýtir söluréttinn?",
      "type": "mc",
      "o": [
        "5.000.000 kr.",
        "0 kr.",
        "−13.000.000 kr.",
        "−21.000.000 kr.",
        "13.000.000 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Virði sölurétts</td><td class=\"eq\">=</td><td>max(K − S, 0)</td><td class=\"eq\">=</td><td>8,0 − 6,7</td><td class=\"eq\">=</td><td>1,3 kr. á hlut</td></tr><tr><td>Hagnaður</td><td class=\"eq\">=</td><td>(1,3 − 0,8) · 10.000.000</td><td class=\"eq\">=</td><td>5.000.000 kr.</td></tr></table></div><ul class=\"traps\"><li><b>13.000.000</b> gleymir kostnaðinum við samninginn.</li></ul><p class=\"hint\">Á prófinu 2020 stóð „rétt á að kaupa“; söluréttur veitir rétt til að selja.</p>"
    },
    {
      "id": "L20-33",
      "topic": "F6",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 33",
      "q": "Hvað af eftirfarandi er forsenda þess að markaður teljist góður markaður (e. good market)?",
      "type": "mc",
      "o": [
        "Allir valmöguleikar réttir",
        "Seljanleiki (magn og dýpt)",
        "Lítill kostnaður",
        "Fljót og einföld framkvæmd viðskipta",
        "Einföld og sanngjörn skilyrði fyrir skráningu á markað"
      ],
      "a": 0,
      "e": "Góður markaður: seljanleiki og dýpt, hröð framkvæmd, sanngjörn skráningarskilyrði og lítill kostnaður (fyrirlestur 12, glæra 23)."
    },
    {
      "id": "L20-34",
      "topic": "F5",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 34",
      "q": "Fjárfestir kaupir hlutabréf í Icelandair á genginu 1,4 kr. á hlut. 18 mánuðum síðar selur hann bréfin á genginu 2,3 kr. á hlut. Hver er ávöxtunin á ársgrundvelli?",
      "type": "mc",
      "o": [
        "39,2%",
        "64,3%",
        "22,4%",
        "110,6%",
        "42,6%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Heildarávöxtun</td><td class=\"eq\">=</td><td>2,3 / 1,4 − 1</td><td class=\"eq\">=</td><td>64,3%</td></tr><tr><td>Á ári</td><td class=\"eq\">=</td><td>1,643<sup>1/1,5</sup> − 1</td><td class=\"eq\">=</td><td>39,2%</td></tr></table></div><ul class=\"traps\"><li><b>64,3%</b> er ávöxtun alls tímabilsins, ekki á ári.</li></ul>"
    },
    {
      "id": "L20-35",
      "topic": "F7",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 35",
      "q": "Fjárfestir skoðar hlutabréf í bandarísku orkufyrirtæki. Beta fyrirtækisins er 0,55, vænt ávöxtun hlutabréfamarkaðarins 8,5% og áhættulausir vextir 2,5%. Hver er vænt ávöxtun bréfanna samkvæmt CAPM?",
      "type": "mc",
      "o": [
        "5,80%",
        "3,30%",
        "8,50%",
        "7,18%",
        "7,90%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>E(R)</td><td class=\"eq\">=</td><td>2,5 + 0,55 · (8,5 − 2,5)</td><td class=\"eq\">=</td><td>5,80%</td></tr></table></div><ul class=\"traps\"><li><b>7,18%</b> notar 8,5% sem áhættuálag (2,5 + 0,55 · 8,5).</li></ul>"
    },
    {
      "id": "L20-36",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 36",
      "q": "Hvað gefur brattari, upphallandi vaxtaferill (e. steepening yield curve) til kynna?",
      "type": "mc",
      "o": [
        "Væntingar um batnandi efnahagshorfur",
        "Væntingar um lægri verðbólgu",
        "Væntingar um lægri vexti",
        "Enginn valmöguleiki réttur",
        "Væntingar um versnandi efnahagshorfur"
      ],
      "a": 0,
      "e": "Brattari ferill: markaðurinn væntir hærri skammtímavaxta, sem fylgja vexti og verðbólgu í uppsveiflu. Niðurhallandi ferill er oft fyrirboði samdráttar."
    },
    {
      "id": "L20-37",
      "topic": "F10",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 37",
      "q": "Úr hvaða þáttum samanstendur fjármagnsskipan (e. capital structure) fyrirtækja?",
      "type": "mc",
      "o": [
        "Langtímaskuldum og eigin fé",
        "Veltufjármunum, fastafjármunum, skammtímaskuldum og langtímaskuldum",
        "Veltufjármunum og fastafjármunum",
        "Langtímaskuldum, fastafjármunum og eigin fé",
        "Hlutafé, viðskiptaskuldum og fastafjármunum"
      ],
      "a": 0,
      "e": "Fjármagnsskipan er hvernig langtímafjármögnunin skiptist á milli skulda og eigin fjár. Eignir (veltu- og fastafjármunir) eru hinum megin á efnahagsreikningnum."
    },
    {
      "id": "L20-38",
      "topic": "F10",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 38",
      "q": "Reiknaðu veginn fjármagnskostnað Símans eftir skatt (WACC). Markaðsvirði skulda er 55% og markaðsvirði eigin fjár 45%. Ávöxtunarkrafa eigin fjár er 10,5%, ávöxtunarkrafa skulda 3,2% og tekjuskattur 22%.",
      "type": "mc",
      "o": [
        "6,10%",
        "6,49%",
        "6,90%",
        "6,50%",
        "6,85%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>WACC</td><td class=\"eq\">=</td><td>0,55 · 3,2 · (1 − 0,22) + 0,45 · 10,5</td><td class=\"eq\">=</td><td>1,37 + 4,73</td><td class=\"eq\">=</td><td>6,10%</td></tr></table></div><ul class=\"traps\"><li><b>6,49%</b> gleymir skattaskildinum á skuldunum.</li></ul>"
    },
    {
      "id": "L20-39",
      "topic": "F2",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 39",
      "q": "Hvað af eftirfarandi telst <b>ekki</b> hlutverk Seðlabanka Íslands?",
      "type": "mc",
      "o": [
        "Að leggja fram fjármálastefnu ríkisins",
        "Að varðveita gjaldeyrisforðann",
        "Að gefa út peningaseðla og mynt",
        "Að stuðla að stöðugu verðlagi",
        "Að vera lánveitandi til þrautavara"
      ],
      "a": 0,
      "e": "Fjármálastefnan (ríkisfjármálin) er á hendi ríkisstjórnar og Alþingis. Seðlabankinn sér um peningastefnu, verðstöðugleika, gjaldeyrisforða, útgáfu seðla og myntar og er lánveitandi til þrautavara."
    },
    {
      "id": "L20-40",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 40",
      "q": "Jón og Gunna leggja 7.000.000 kr. inn á sparnaðarreikning með 2,5% samfelldum vöxtum (e. continuous compounding). Hve mikið eiga þau á reikningnum eftir 5 ár?",
      "type": "mc",
      "o": [
        "7.932.039 kr.",
        "7.875.000 kr.",
        "7.698.714 kr.",
        "7.779.532 kr.",
        "7.919.857 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>FV</td><td class=\"eq\">=</td><td>7.000.000 · e<sup>0,025·5</sup></td><td class=\"eq\">=</td><td>7.000.000 · 1,13315</td><td class=\"eq\">=</td><td>7.932.039 kr.</td></tr></table></div><ul class=\"traps\"><li><b>7.919.857</b> notar ósamfellda árlega vexti (1,025<sup>5</sup>).</li><li><b>7.875.000</b> notar flata vexti (1 + 0,025 · 5).</li></ul>"
    },
    {
      "id": "L20-41a",
      "topic": "F7",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 41a",
      "q": "Ávöxtun hlutabréfa ABC og XYZ:<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Ár</th><th>ABC</th><th>XYZ</th></tr></thead><tbody><tr><th>2014</th><td class=\"mono\">−5%</td><td class=\"mono\">7%</td></tr><tr><th>2015</th><td class=\"mono\">8%</td><td class=\"mono\">12%</td></tr><tr><th>2016</th><td class=\"mono\">19%</td><td class=\"mono\">18%</td></tr><tr><th>2017</th><td class=\"mono\">−9%</td><td class=\"mono\">−15%</td></tr><tr><th>2018</th><td class=\"mono\">3%</td><td class=\"mono\">5%</td></tr></tbody></table></div>Hver er meðalávöxtun ABC og XYZ?",
      "type": "mc",
      "o": [
        "3,2% og 5,4%",
        "8,0% og 8,70%",
        "5,2% og 7,5%",
        "3,5% og 9,7%",
        "7,5% og 12,5%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>R̄<sub>ABC</sub></td><td class=\"eq\">=</td><td>(−5 + 8 + 19 − 9 + 3) / 5</td><td class=\"eq\">=</td><td>3,2%</td></tr><tr><td>R̄<sub>XYZ</sub></td><td class=\"eq\">=</td><td>(7 + 12 + 18 − 15 + 5) / 5</td><td class=\"eq\">=</td><td>5,4%</td></tr></table></div>"
    },
    {
      "id": "L20-41b",
      "topic": "F7",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 41b",
      "q": "Ávöxtun hlutabréfa ABC og XYZ:<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Ár</th><th>ABC</th><th>XYZ</th></tr></thead><tbody><tr><th>2014</th><td class=\"mono\">−5%</td><td class=\"mono\">7%</td></tr><tr><th>2015</th><td class=\"mono\">8%</td><td class=\"mono\">12%</td></tr><tr><th>2016</th><td class=\"mono\">19%</td><td class=\"mono\">18%</td></tr><tr><th>2017</th><td class=\"mono\">−9%</td><td class=\"mono\">−15%</td></tr><tr><th>2018</th><td class=\"mono\">3%</td><td class=\"mono\">5%</td></tr></tbody></table></div>Hvert er staðalfrávik ávöxtunar ABC?",
      "type": "mc",
      "o": [
        "11,05%",
        "9,89%",
        "12,14%",
        "10,41%",
        "9,27%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Σ(R − R̄)²</td><td class=\"eq\">=</td><td>8,2² + 4,8² + 15,8² + 12,2² + 0,2²</td><td class=\"eq\">=</td><td>488,8</td></tr><tr><td>s</td><td class=\"eq\">=</td><td>√(488,8 / (5 − 1))</td><td class=\"eq\">=</td><td>11,05%</td></tr></table></div><ul class=\"traps\"><li><b>9,89%</b> deilir með T = 5 í stað T − 1 = 4.</li></ul>"
    },
    {
      "id": "L20-41c",
      "topic": "F7",
      "level": 3,
      "source": "old",
      "src": "Lokapróf 2020, spurning 41c",
      "q": "Ávöxtun hlutabréfa ABC og XYZ:<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Ár</th><th>ABC</th><th>XYZ</th></tr></thead><tbody><tr><th>2014</th><td class=\"mono\">−5%</td><td class=\"mono\">7%</td></tr><tr><th>2015</th><td class=\"mono\">8%</td><td class=\"mono\">12%</td></tr><tr><th>2016</th><td class=\"mono\">19%</td><td class=\"mono\">18%</td></tr><tr><th>2017</th><td class=\"mono\">−9%</td><td class=\"mono\">−15%</td></tr><tr><th>2018</th><td class=\"mono\">3%</td><td class=\"mono\">5%</td></tr></tbody></table></div>Á hvaða bili eru 95% líkur á að ávöxtun XYZ lendi, ef staðalfrávikið er 12,46% og ávöxtunin fylgir normaldreifingu?",
      "type": "mc",
      "o": [
        "Frá −19,52% til 30,32%",
        "Frá −7,06% til 17,86%",
        "Frá −4,84% til 27,64%",
        "Frá −17,89% til 29,87%",
        "Frá −31,99% til 42,79%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Bil</td><td class=\"eq\">=</td><td>R̄ ± 2σ</td><td class=\"eq\">=</td><td>5,4 ± 2 · 12,46</td><td class=\"eq\">=</td><td>−19,52% til 30,32%</td></tr></table></div><p>Prófið notar þumalregluna ±2 staðalfrávik ≈ 95%. Með 1,96 fæst −19,02% til 29,82%, sem er ekki valkostur.</p><ul class=\"traps\"><li><b>−7,06% til 17,86%</b> er ±1σ (um 68%).</li></ul>"
    },
    {
      "id": "L20-42",
      "topic": "F7",
      "level": 2,
      "source": "old",
      "src": "Lokapróf 2020, spurning 42",
      "q": "Í hvaða tilviki gæti fjárfestir náð áhættuleiðréttri umframávöxtun ef hálfsterka útgáfa kenningarinnar um skilvirka markaði gildir?",
      "type": "mc",
      "o": [
        "Með því að fjárfesta út frá innherjaupplýsingum sem eru ekki orðnar opinberar",
        "Með því að greina fjárhagsgögn og uppgjör fyrirtækis og fjárfesta í samræmi við niðurstöðurnar",
        "Með því að fjárfesta í vísitölusjóði með lágar þóknanir",
        "Með því að greina verðgögn og skoða stefnu markaðarins"
      ],
      "a": 0,
      "e": "Hálfsterk: allar <b>opinberar</b> upplýsingar eru þegar í verðinu, svo hvorki grunngreining (uppgjör) né tæknigreining (verðgögn) skilar umframávöxtun. Aðeins upplýsingar sem eru ekki opinberar geta það."
    },
    {
      "id": "L20-43",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "src": "Lokapróf 2020, spurning 43",
      "q": "Lánshæfismat á skuldabréfi er leið fyrir fjárfesta til að meta hvað?",
      "type": "mc",
      "o": [
        "Gjaldþrotaáhættu (e. credit risk) bréfsins",
        "Hvort skuldabréfið sé góð fjárfesting",
        "Lánshæfismat á útgefanda skuldabréfsins",
        "Gæði fyrirtækisins sem gefur út bréfið"
      ],
      "a": 0,
      "e": "Lánshæfiseinkunn mælir líkurnar á að útgefandi standi ekki í skilum. BBB−/Baa3 og hærra er fjárfestingarflokkur, lægra eru ruslbréf; lægri einkunn → hærra gjaldþrotaálag."
    },
    {
      "id": "M26-1",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 1",
      "q": "Verðbólga síðustu 12 mánaða er 8,0%. Vara kostaði 10.000 kr. fyrir ári og hefur síðan hækkað um 2,5% að raunvirði. Hvað kostar hún í dag?",
      "type": "mc",
      "o": [
        "11.070 kr.",
        "10.250 kr.",
        "10.930 kr.",
        "11.180 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Verð í dag</td><td class=\"eq\">=</td><td>10.000 · 1,08 · 1,025</td><td class=\"eq\">=</td><td>11.070 kr.</td></tr></table></div>Raunhækkun kemur ofan á verðbólguna (Fisher margfaldar, leggur ekki saman).<ul class=\"traps\"><li><b>10.250</b> gleymir verðbólgunni.</li></ul>"
    },
    {
      "id": "M26-2",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 2",
      "q": "Ávöxtunarkrafa skuldabréfs er:",
      "type": "mc",
      "o": [
        "Vextirnir sem gera núvirt greiðsluflæði bréfsins jafnt verði þess",
        "Nafnvextirnir sem tilgreindir eru á bréfinu við útgáfu",
        "Sú sama og verðbólga á hverjum tíma",
        "Föst stærð sem breytist aldrei yfir líftíma bréfsins"
      ],
      "a": 0,
      "e": "Ávöxtunarkrafan (YTM) er innri ávöxtun bréfsins á markaðsverði. Nafnvextir eru fastir; krafan breytist með markaðnum."
    },
    {
      "id": "M26-3",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 3",
      "q": "Af hverju er núllvaxtabréf (e. zero-coupon bond) sagt algjörlega laust við endurfjárfestingaráhættu, ólíkt vaxtaberandi skuldabréfi með sama gjalddaga?",
      "type": "mc",
      "o": [
        "Því enga vaxtagreiðslu þarf að endurfjárfesta á leiðinni",
        "Því núllvaxtabréf hafa alltaf ríkisábyrgð",
        "Því núllvaxtabréf hafa enga vaxtanæmni",
        "Því ávöxtunarkrafa núllvaxtabréfa breytist aldrei eftir kaup"
      ],
      "a": 0,
      "e": "Endurfjárfestingaráhætta: vaxtagreiðslur þarf að endurfjárfesta á óþekktum vöxtum. Núllvaxtabréf greiðir ekkert fyrr en á gjalddaga. Það hefur hins vegar <b>mesta</b> vaxtanæmni allra bréfa með sama líftíma."
    },
    {
      "id": "M26-4",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 4",
      "q": "Fjárfesting kostar 2.500.000 kr. í dag og greiðir 1.000.000 kr. í lok hvers árs næstu 3 árin. Hver er árleg ávöxtunarkrafa (innri ávöxtun) fjárfestingarinnar?",
      "type": "mc",
      "o": [
        "9,70%",
        "8,00%",
        "10,50%",
        "9,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>2.500.000</td><td class=\"eq\">=</td><td>1.000.000 · [1 − (1 + r)<sup>−3</sup>] / r</td></tr><tr><td>r = 9,70%</td><td class=\"eq\">=</td><td>1.000.000 · 2,5000</td><td class=\"eq\">=</td><td>2.500.000 ✓</td></tr></table></div>Á prófi er fljótlegast að prófa valkostina: setja hvern inn í núvirðisstuðulinn og sjá hver gefur 2,5."
    },
    {
      "id": "M26-5",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 5",
      "q": "Á skuldabréfamarkaði eru í boði: verðtryggt ríkisskuldabréf til 10 ára með ávöxtunarkröfuna 3,00%, óverðtryggt ríkisskuldabréf til 7 ára með 7,00% og óverðtryggt ríkisskuldabréf til 11 ára með 8,00%. Hverjar eru verðbólguvæntingar markaðarins til næstu 10 ára?",
      "type": "mc",
      "o": [
        "4,75%",
        "4,25%",
        "5,00%",
        "4,50%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Óverðtryggt 10 ára (brúað)</td><td class=\"eq\">=</td><td>7,00 + (10 − 7)/(11 − 7) · (8,00 − 7,00)</td><td class=\"eq\">=</td><td>7,75%</td></tr><tr><td>π<sup>e</sup><sub>10 ár</sub></td><td class=\"eq\">=</td><td>7,75 − 3,00</td><td class=\"eq\">=</td><td>4,75%</td></tr></table></div>Ekkert óverðtryggt 10 ára bréf er til, svo krafan er brúuð línulega milli 7 og 11 ára. Síðan einfaldur frádráttur (sérvenja námskeiðsins um RIKB og RIKS)."
    },
    {
      "id": "M26-6",
      "topic": "F5",
      "level": 3,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 6",
      "q": "Skuldabréf greiðir 3% vexti árlega til lokadags. Reiknaðu hreint verð (e. clean price) bréfsins miðað við 5,0% ávöxtunarkröfu. Hreint verð = óhreint verð − áfallnir vextir.<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Tími til greiðslu (ár)</th><th>Vextir</th><th>Höfuðstóll</th><th>Greiðsluflæði</th></tr></thead><tbody><tr><th>0,4</th><td class=\"mono\">3</td><td class=\"mono\"></td><td class=\"mono\">3</td></tr><tr><th>1,4</th><td class=\"mono\">3</td><td class=\"mono\"></td><td class=\"mono\">3</td></tr><tr><th>2,4</th><td class=\"mono\">3</td><td class=\"mono\"></td><td class=\"mono\">3</td></tr><tr><th>3,4</th><td class=\"mono\">3</td><td class=\"mono\">100</td><td class=\"mono\">103</td></tr></tbody></table></div>",
      "type": "mc",
      "o": [
        "93,87",
        "94,47",
        "95,67",
        "91,11"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Óhreint verð</td><td class=\"eq\">=</td><td>3/1,05<sup>0,4</sup> + 3/1,05<sup>1,4</sup> + 3/1,05<sup>2,4</sup> + 103/1,05<sup>3,4</sup></td><td class=\"eq\">=</td><td>95,67</td></tr><tr><td>Áfallnir vextir</td><td class=\"eq\">=</td><td>3 · (1 − 0,4)</td><td class=\"eq\">=</td><td>1,80</td></tr><tr><td>Hreint verð</td><td class=\"eq\">=</td><td>95,67 − 1,80</td><td class=\"eq\">=</td><td>93,87</td></tr></table></div><ul class=\"traps\"><li><b>95,67</b> er óhreina verðið.</li><li>Áfallnir vextir eru fyrir þann hluta tímabilsins sem er <b>liðinn</b> (0,6 ár), ekki þann sem er eftir.</li></ul>"
    },
    {
      "id": "M26-7",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 7",
      "q": "Ávöxtunarkrafa 1 árs ríkisbréfs er 4,0% en 2 ára ríkisbréfs 5,0%. Hverjir eru innbyggðir 1 árs framvirkir vextir frá ári 1 til árs 2?",
      "type": "mc",
      "o": [
        "6,01%",
        "5,50%",
        "6,50%",
        "4,50%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>f<sub>1,2</sub></td><td class=\"eq\">=</td><td>1,05² / 1,04 − 1</td><td class=\"eq\">=</td><td>6,01%</td></tr></table></div>Væntingakenningin: að binda í 2 ár á 5% á að gefa það sama og 1 ár á 4% og síðan 1 ár á framvirku vöxtunum."
    },
    {
      "id": "M26-8",
      "topic": "F4",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 8",
      "q": "Lánveitandi auglýsir „aðeins 1% vexti á mánuði“ á neysluláni. Margir túlka þetta sem 12% ársvexti. Hverjir eru raunverulegir virkir ársvextir (EAR)?",
      "type": "mc",
      "o": [
        "12,68%",
        "13,00%",
        "11,50%",
        "12,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>EAR</td><td class=\"eq\">=</td><td>1,01<sup>12</sup> − 1</td><td class=\"eq\">=</td><td>12,68%</td></tr></table></div><ul class=\"traps\"><li><b>12,00%</b> er APR, ekki EAR.</li></ul>"
    },
    {
      "id": "M26-9",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 9",
      "q": "Notaðu r = RR + IP + DRP + MRP. Ávöxtunarkrafan á 30 ára ríkisskuldabréfi er 4,5% og á 10 ára ríkisskuldabréfi 3,0%. MRP er 0,1% fyrir 10 ára bréfið og 0,5% fyrir 30 ára bréfið. Verðbólguvæntingar (IP) til 10 ára eru 2,5%. a) Hver er vænt raunávöxtun (RR) 10 ára bréfsins? b) Ef RR er sú sama fyrir bæði bréfin, hvert er verðbólguálagið á 30 ára bréfið?",
      "type": "mc",
      "o": [
        "0,4% og 3,6%",
        "−0,4% og 3,6%",
        "0,6% og 3,2%",
        "0,6% og 3,4%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>RR</td><td class=\"eq\">=</td><td>3,0 − 2,5 − 0,1</td><td class=\"eq\">=</td><td>0,4%</td></tr><tr><td>IP<sub>30</sub></td><td class=\"eq\">=</td><td>4,5 − 0,4 − 0,5</td><td class=\"eq\">=</td><td>3,6%</td></tr></table></div>Ríkisbréf: DRP = 0."
    },
    {
      "id": "M26-10",
      "topic": "F4",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 10",
      "q": "Tveir fjárfestar fá sama greiðsluflæði (10 árlegar greiðslur af 1.000.000 kr.), en fjárfestir A notar 5% ávöxtunarkröfu og B 9%. Hvor reiknar hærra núvirði?",
      "type": "mc",
      "o": [
        "Fjárfestir A",
        "Fjárfestir B",
        "Þeir fá sama svar",
        "Ekki eru nægar upplýsingar gefnar"
      ],
      "a": 0,
      "e": "Lægri krafa = minni afvöxtun = hærra núvirði."
    },
    {
      "id": "M26-11",
      "topic": "F5",
      "level": 3,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 11",
      "q": "Fyrirtæki er nýbúið að greiða 1.500.000.000 kr. í arð. Gert er ráð fyrir að arður hækki um 5% á ári næstu 5 árin en haldist eftir það <b>óbreyttur</b> til eilífðar. Ávöxtunarkrafan er 15%. Hvert er innra virði fyrirtækisins?",
      "type": "mc",
      "o": [
        "12.101.409.372 kr.",
        "12.000.000.000 kr.",
        "12.105.550.000 kr.",
        "12.220.259.245 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>NV arðs ár 1–5</td><td class=\"eq\">=</td><td>Σ 1,5 · 1,05<sup>t</sup> / 1,15<sup>t</sup></td><td class=\"eq\">=</td><td>5,756 ma.kr.</td></tr><tr><td>P<sub>5</sub></td><td class=\"eq\">=</td><td>D<sub>5</sub> / r</td><td class=\"eq\">=</td><td>1,9144 / 0,15</td><td class=\"eq\">=</td><td>12,763 ma.kr.</td></tr><tr><td>NV P<sub>5</sub></td><td class=\"eq\">=</td><td>12,763 / 1,15<sup>5</sup></td><td class=\"eq\">=</td><td>6,345 ma.kr.</td></tr><tr><td>Innra virði</td><td class=\"eq\">=</td><td>5,756 + 6,345</td><td class=\"eq\">=</td><td>12,101 ma.kr.</td></tr></table></div>Óbreyttur arður eftir ár 5: g = 0, svo P<sub>5</sub> = D<sub>6</sub>/r með D<sub>6</sub> = D<sub>5</sub>."
    },
    {
      "id": "M26-12",
      "topic": "F4",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 12",
      "q": "Fjórir bankar bjóða allir 8,0% vexti (APR) en með mismunandi vaxtatímabilum: A (árlega), B (hálfsárslega), C (ársfjórðungslega) og D (mánaðarlega). Hver gefur hæstu virku ársvextina (EAR)?",
      "type": "mc",
      "o": [
        "Banki D",
        "Banki A",
        "Banki B",
        "Banki C",
        "Ekki eru nægar upplýsingar gefnar"
      ],
      "a": 0,
      "e": "Sama APR: því oftar sem vextir reiknast, því hærri EAR. D: 1,00667<sup>12</sup> − 1 = 8,30%."
    },
    {
      "id": "M26-13",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 13",
      "q": "Hvað af eftirtöldu leiðir til hærra verðs skuldabréfs, að öðru óbreyttu?",
      "type": "mc",
      "o": [
        "Hærri nafnvextir",
        "Minni seljanleiki bréfanna",
        "Hærri ávöxtunarkrafa",
        "Uppgreiðsluheimild útgefanda"
      ],
      "a": 0,
      "e": "Hærri nafnvextir hækka greiðslurnar. Minni seljanleiki og uppgreiðsluheimild hækka kröfuna og lækka verðið."
    },
    {
      "id": "M26-14",
      "topic": "F5",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 14",
      "q": "Hlutabréf er metið á 40 kr. í dag. Væntur arður næsta árs (D<sub>1</sub>) er 2 kr. og ávöxtunarkrafa fjárfesta 10%. Hver er vöxtur arðs til framtíðar samkvæmt Gordon-líkaninu?",
      "type": "mc",
      "o": [
        "5,0%",
        "3,0%",
        "6,5%",
        "Ekki eru gefnar nægar upplýsingar"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>P<sub>0</sub></td><td class=\"eq\">=</td><td>D<sub>1</sub> / (r − g)</td></tr><tr><td>g</td><td class=\"eq\">=</td><td>r − D<sub>1</sub>/P<sub>0</sub></td><td class=\"eq\">=</td><td>10% − 2/40</td><td class=\"eq\">=</td><td>5,0%</td></tr></table></div>"
    },
    {
      "id": "M26-15",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 15",
      "q": "Í dag er fjárfest fyrir 100.000 kr. Fyrstu 5 árin eru vextir 5,5% árlegir vaxtavextir. Næstu 5 ár þar á eftir eru vextir 6,5% árlegir flatir vextir. Hvert er framtíðarvirðið eftir 10 ár?",
      "type": "mc",
      "o": [
        "173.172 kr.",
        "174.186 kr.",
        "170.814 kr.",
        "171.129 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Eftir 5 ár</td><td class=\"eq\">=</td><td>100.000 · 1,055<sup>5</sup></td><td class=\"eq\">=</td><td>130.696 kr.</td></tr><tr><td>Eftir 10 ár</td><td class=\"eq\">=</td><td>130.696 · (1 + 0,065 · 5)</td><td class=\"eq\">=</td><td>173.172 kr.</td></tr></table></div>Flatir vextir reiknast aðeins af upphæðinni í upphafi tímabilsins: 1 + r · t."
    },
    {
      "id": "M26-16",
      "topic": "F4",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 16",
      "q": "Núvirði (e. present value) fjárfestingar lýsir:",
      "type": "mc",
      "o": [
        "Virði fjárfestingarinnar í dag",
        "Heildarupphæð allra greiðslna án tillits til vaxta",
        "Ávöxtunarkröfu fjárfestingarinnar",
        "Virði fjárfestingarinnar á ákveðnum tímapunkti í framtíðinni"
      ],
      "a": 0,
      "e": "Núvirði = framtíðargreiðslur afvaxtaðar til dagsins í dag. Virði í framtíðinni er framtíðarvirði."
    },
    {
      "id": "M26-17",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 17",
      "q": "Skuldabréf selst nákvæmlega á nafnverði (100 kr.) og ávöxtunarkrafan er 6,5%. Hverjir eru nafnvextirnir?",
      "type": "mc",
      "o": [
        "Nákvæmlega 6,5%",
        "Lægri en 6,5%",
        "Hærri en 6,5%",
        "Ekki eru gefnar nægar upplýsingar"
      ],
      "a": 0,
      "e": "Á pari eru nafnvextir = krafa. Yfir pari: nafnvextir > krafa. Undir pari: nafnvextir < krafa."
    },
    {
      "id": "M26-18",
      "topic": "F4",
      "level": 3,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 18",
      "q": "Árleg leiga á búnaði er 900.000 kr. og greidd í upphafi hvers árs. Núvirði leigusamningsins er metið 3.199.857 kr. og ávöxtunarkrafan er 8,47%. Hve langur er leigusamningurinn?",
      "type": "mc",
      "o": [
        "4,00 ár",
        "5,00 ár",
        "4,41 ár",
        "3,56 ár"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>PVAD</td><td class=\"eq\">=</td><td>900.000 · [1 − 1,0847<sup>−n</sup>] / 0,0847 · 1,0847</td></tr><tr><td>n = 4</td><td class=\"eq\">=</td><td>900.000 · 3,2776 · 1,0847</td><td class=\"eq\">=</td><td>3.199.857 kr. ✓</td></tr></table></div>Greitt í upphafi tímabils: PVAD = PVA · (1 + r). Fljótlegast er að prófa heilu árin."
    },
    {
      "id": "M26-19",
      "topic": "F5",
      "level": 3,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 19",
      "q": "Fyrirtæki í fjárhagslegri endurskipulagningu greiddi síðast 2,00 kr. í arð á hlut. Vænt er að arður lækki um 5% á ári næstu 3 árin en vaxi svo um 4% á ári til frambúðar. Ávöxtunarkrafan er 11%. Hvert er innra virði hlutarins?",
      "type": "mc",
      "o": [
        "23,06 kr.",
        "20,15 kr.",
        "25,40 kr.",
        "18,20 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>D<sub>1</sub>, D<sub>2</sub>, D<sub>3</sub></td><td class=\"eq\">=</td><td>1,900; 1,805; 1,715</td></tr><tr><td>D<sub>4</sub></td><td class=\"eq\">=</td><td>1,715 · 1,04</td><td class=\"eq\">=</td><td>1,783</td></tr><tr><td>P<sub>3</sub></td><td class=\"eq\">=</td><td>1,783 / (0,11 − 0,04)</td><td class=\"eq\">=</td><td>25,48</td></tr><tr><td>P<sub>0</sub></td><td class=\"eq\">=</td><td>1,900/1,11 + 1,805/1,11² + (1,715 + 25,48)/1,11³</td><td class=\"eq\">=</td><td>23,06 kr.</td></tr></table></div>Neikvæður vöxtur fyrst: sama tveggja þrepa aðferð, g<sub>1</sub> = −5%."
    },
    {
      "id": "M26-20",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 20",
      "q": "Reiknaðu framtíðarvirði 100.000 kr. greiðslu í dag eftir 5 ár miðað við 8% samfellda ársvexti (e. continuously compounded).",
      "type": "mc",
      "o": [
        "149.182 kr.",
        "149.188 kr.",
        "146.182 kr.",
        "140.000 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>FV</td><td class=\"eq\">=</td><td>100.000 · e<sup>0,08·5</sup></td><td class=\"eq\">=</td><td>100.000 · 1,49182</td><td class=\"eq\">=</td><td>149.182 kr.</td></tr></table></div><ul class=\"traps\"><li><b>140.000</b> notar flata vexti. 149.188 er rúnunarvilla í e<sup>0,4</sup>.</li></ul>"
    },
    {
      "id": "M26-21",
      "topic": "F5",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 21",
      "q": "Skuldabréf X er til þriggja ára með 2% árlega vexti og nafnverð 100 kr. Skuldabréf Y er til þriggja ára með 8% árlega vexti og nafnverð 100 kr. Bæði seljast á 5% ávöxtunarkröfu. Krafan hækkar svo í 6% á báðum. Hvort bréfið lækkar hlutfallslega meira og hvers vegna?",
      "type": "mc",
      "o": [
        "Skuldabréf X, því lægri vaxtagreiðslur þýða að meira af virði bréfsins er bundið í fjarlægu höfuðstólsgreiðslunni",
        "Skuldabréf Y, því hærri vextir þýða hærra verð sem hefur meira að tapa",
        "Skuldabréf Y, því hærri vextir þýða meiri endurfjárfestingaráhættu",
        "Þau lækka jafnmikið, því bæði eru til þriggja ára"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>X</td><td class=\"eq\">=</td><td>91,83 → 89,31</td><td class=\"eq\">=</td><td>−2,75%</td></tr><tr><td>Y</td><td class=\"eq\">=</td><td>108,17 → 105,35</td><td class=\"eq\">=</td><td>−2,61%</td></tr></table></div>Lægri nafnvextir og lengri líftími auka vaxtanæmni."
    },
    {
      "id": "M26-22",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 22",
      "q": "Seðlabankinn tilkynnir að hann muni hækka stýrivexti verulega næstu 2 árin til að kveða niður verðbólgu, en markaðurinn væntir þess að vextir verði lækkaðir hratt árin þar á eftir. Hvernig lítur vaxtarófið út samkvæmt væntingakenningunni?",
      "type": "mc",
      "o": [
        "Kúpt: markaðurinn verðleggur hækkandi skammtímavexti fyrstu 2 árin og lækkandi vexti eftir það",
        "Fullkomlega flatt, því markaðurinn verðleggur nú þegar allar væntar breytingar",
        "Upphallandi, því fjárfestar krefjast meiri áhættuþóknunar eftir því sem líftími lengist",
        "Ekki hægt að spá fyrir um lögunina, því aðskildir fjárfestahópar ráða hverjum líftíma"
      ],
      "a": 0,
      "e": "Væntingakenningin: langtímavextir eru meðaltal væntra skammtímavaxta. Hækkun fyrst og lækkun síðan gefur róf sem rís og fellur. Hinir valkostirnir lýsa seljanleikakenningunni og kenningunni um aðskilda markaði."
    },
    {
      "id": "M26-23",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 23",
      "q": "Íslenskir lífeyrissjóðir selja mikið magn hlutabréfa og kaupa í staðinn íslensk ríkisskuldabréf. Hver verða áhrifin á ávöxtunarkröfu ríkisskuldabréfanna, að öðru óbreyttu?",
      "type": "mc",
      "o": [
        "Krafan lækkar því verð bréfanna hækkar",
        "Krafan breytist ekki því verð bréfanna breytist ekki",
        "Krafan lækkar en verð bréfanna hvorki hækkar né lækkar",
        "Krafan hækkar því verð bréfanna hækkar"
      ],
      "a": 0,
      "e": "Meiri eftirspurn hækkar verðið; verð og krafa hreyfast alltaf í öfuga átt."
    },
    {
      "id": "M26-24",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 24",
      "q": "Á sama tíma og vaxtaróf ríkisskuldabréfa verður flatara breikkar vaxtaálag (e. credit spread) fyrirtækjabréfa með lakari lánshæfiseinkunn verulega. Hvað bendir þessi samsetning líklegast til um væntingar markaðarins?",
      "type": "mc",
      "o": [
        "Minnkandi hagvaxtar og aukins greiðslufalls",
        "Aukins hagvaxtar og lægri verðbólgu samtímis",
        "Hærri stýrivaxta til lengri tíma",
        "Þetta er tilviljanakennd samsetning sem gefur enga vísbendingu"
      ],
      "a": 0,
      "e": "Flatara (eða niðurhallandi) róf: væntingar um lægri vexti, oft fyrirboði samdráttar. Breiðara álag á lakari bréf: meiri líkur á greiðslufalli. Saman: samdráttur."
    },
    {
      "id": "M26-25",
      "topic": "F3",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 25",
      "q": "Vara kostaði 80.000 kr. fyrir hálfu ári. Síðan hefur vísitala neysluverðs hækkað um 5,0%. Í dag kostar varan 81.000 kr. Hver er verðhækkun vörunnar í prósentum a) að nafnvirði og b) að raunvirði?",
      "type": "mc",
      "o": [
        "a) 1,25% og b) −3,57%",
        "a) 1,25% og b) −3,75%",
        "a) 2,52% og b) −7,02%",
        "a) 3,57% og b) 1,25%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Nafnvirði</td><td class=\"eq\">=</td><td>81.000 / 80.000 − 1</td><td class=\"eq\">=</td><td>1,25%</td></tr><tr><td>Raunvirði</td><td class=\"eq\">=</td><td>1,0125 / 1,05 − 1</td><td class=\"eq\">=</td><td>−3,57%</td></tr></table></div><ul class=\"traps\"><li><b>−3,75%</b> er nálgunin 1,25 − 5,0. Nákvæm Fisher er sérvenja námskeiðsins.</li></ul>"
    },
    {
      "id": "M26-27",
      "topic": "F5",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 27",
      "q": "Skuldabréf selst á yfirverði (e. premium). Hvað segir það um samband nafnvaxta og ávöxtunarkröfu?",
      "type": "mc",
      "o": [
        "Nafnvextir eru hærri en ávöxtunarkrafan",
        "Nafnvextir eru jafnháir ávöxtunarkröfunni",
        "Nafnvextir eru lægri en ávöxtunarkrafan",
        "Ekki eru gefnar nægar upplýsingar"
      ],
      "a": 0,
      "e": "Yfir pari: bréfið greiðir meira en markaðurinn krefst, svo fjárfestar greiða meira en 100 fyrir það."
    },
    {
      "id": "M26-28",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 28",
      "q": "1.000.000 kr. innstæða ávaxtast með 5,0% árlegum vaxtavöxtum og er 1.102.500 kr. eftir 2 ár. Hvaða samfelldu ársvextir jafngilda þessum vöxtum?",
      "type": "mc",
      "o": [
        "4,879%",
        "5,017%",
        "4,909%",
        "4,891%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>r<sub>s</sub></td><td class=\"eq\">=</td><td>ln(1 + r)</td><td class=\"eq\">=</td><td>ln(1,05)</td><td class=\"eq\">=</td><td>4,879%</td></tr></table></div>Samfelldir vextir eru alltaf aðeins lægri en ósamfelldir sem gefa sömu lokastöðu."
    },
    {
      "id": "M26-29",
      "topic": "F4",
      "level": 2,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 29",
      "q": "Ef 500.000 kr. eru lagðar inn á reikning með 7% ársvöxtum, eftir hve mörg ár verður upphæðin orðin 1.200.000 kr.?",
      "type": "mc",
      "o": [
        "12,9 ár",
        "11,5 ár",
        "14,0 ár",
        "20,0 ár"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>1,07<sup>t</sup></td><td class=\"eq\">=</td><td>1.200.000 / 500.000</td><td class=\"eq\">=</td><td>2,4</td></tr><tr><td>t</td><td class=\"eq\">=</td><td>ln 2,4 / ln 1,07</td><td class=\"eq\">=</td><td>12,9 ár</td></tr></table></div><ul class=\"traps\"><li><b>20,0 ár</b> notar flata vexti (1,4 / 0,07).</li></ul>"
    },
    {
      "id": "M26-30",
      "topic": "F4",
      "level": 1,
      "source": "old",
      "origin": "mid",
      "src": "Miðannarpróf okt. 2026, spurning 30",
      "q": "Virkir ársvextir (EAR) eru hærri en nafnvextir (APR) þegar:",
      "type": "mc",
      "o": [
        "Vextir eru reiknaðir oftar en einu sinni á ári",
        "Verðbólga er neikvæð",
        "Vextir eru reiknaðir sjaldnar en einu sinni á ári",
        "EAR og nafnvextir eru alltaf jafnháir"
      ],
      "a": 0,
      "e": "EAR = (1 + APR/m)<sup>m</sup> − 1 > APR þegar m > 1."
    },
    {
      "id": "K1-1",
      "topic": "F10",
      "level": 1,
      "source": "new",
      "src": "Fjörður hf., spurning 1",
      "q": "Hver er kostnaður skulda Fjarðar eftir skatt?",
      "type": "mc",
      "o": [
        "6,0%",
        "7,5%",
        "1,5%",
        "9,4%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>k<sub>d</sub> eftir skatt</td><td class=\"eq\">=</td><td>7,5% · (1 − 0,20)</td><td class=\"eq\">=</td><td>6,0%</td></tr></table></div>Vaxtagjöld eru frádráttarbær frá skatti: skattaskjöldurinn lækkar kostnaðinn.",
      "case": "K1"
    },
    {
      "id": "K1-2",
      "topic": "F7",
      "level": 1,
      "source": "new",
      "src": "Fjörður hf., spurning 2",
      "q": "Hver er ávöxtunarkrafa eigin fjár Fjarðar samkvæmt CAPM?",
      "type": "mc",
      "o": [
        "11,00%",
        "7,50%",
        "6,63%",
        "9,50%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>k<sub>e</sub></td><td class=\"eq\">=</td><td>RFR + β · ERP</td><td class=\"eq\">=</td><td>3,5% + 1,25 · 6%</td><td class=\"eq\">=</td><td>11,00%</td></tr></table></div><ul class=\"traps\"><li><b>6,63%</b> dregur RFR frá áhættuálaginu, en 6% er þegar álagið (ekki markaðsávöxtunin).</li></ul>",
      "case": "K1"
    },
    {
      "id": "K1-3",
      "topic": "F10",
      "level": 2,
      "source": "new",
      "src": "Fjörður hf., spurning 3",
      "q": "Hver er veginn fjármagnskostnaður Fjarðar (WACC)?",
      "type": "mc",
      "o": [
        "9,00%",
        "9,60%",
        "8,00%",
        "9,25%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>WACC</td><td class=\"eq\">=</td><td>0,40 · 6,0% + 0,60 · 11,0%</td><td class=\"eq\">=</td><td>2,40% + 6,60%</td><td class=\"eq\">=</td><td>9,00%</td></tr></table></div><ul class=\"traps\"><li><b>9,60%</b> notar kostnað skulda fyrir skatt.</li><li><b>8,00%</b> víxlar vægjunum.</li></ul>",
      "case": "K1"
    },
    {
      "id": "K1-4",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Fjörður hf., spurning 4",
      "q": "Hvert er núvirði (NPV) verkefnisins?",
      "type": "mc",
      "o": [
        "4,66 m.kr.",
        "1,96 m.kr.",
        "9,14 m.kr.",
        "20,00 m.kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>NPV</td><td class=\"eq\">=</td><td>−50 + 12/1,09 + 15/1,09² + 18/1,09³ + 15/1,09⁴ + 10/1,09⁵</td><td class=\"eq\">=</td><td>−50 + 54,66</td><td class=\"eq\">=</td><td>4,66 m.kr.</td></tr></table></div>Verkefni með sömu áhættu og fyrirtækið er núvirt með WACC.<ul class=\"traps\"><li><b>1,96</b> núvirðir með kröfu eigin fjár (11%).</li><li><b>20,00</b> er ónúvirt summa.</li></ul>",
      "case": "K1"
    },
    {
      "id": "K1-5",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Fjörður hf., spurning 5",
      "q": "Hver er arðsemisvísitala (PI) verkefnisins?",
      "type": "mc",
      "o": [
        "1,09",
        "1,40",
        "0,09",
        "0,91"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>PI</td><td class=\"eq\">=</td><td>PV innflæðis / upphafsfjárfesting</td><td class=\"eq\">=</td><td>54,66 / 50</td><td class=\"eq\">=</td><td>1,09</td></tr></table></div>PI > 1 ⇔ NPV > 0.<ul class=\"traps\"><li><b>1,40</b> notar ónúvirt innflæði (70 / 50).</li></ul>",
      "case": "K1"
    },
    {
      "id": "K1-6",
      "topic": "F9",
      "level": 3,
      "source": "new",
      "src": "Fjörður hf., spurning 6",
      "q": "Hver er innri ávöxtun (IRR) verkefnisins?",
      "type": "mc",
      "o": [
        "12,6%",
        "9,0%",
        "15,6%",
        "8,0%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>0</td><td class=\"eq\">=</td><td>−50 + 12/(1 + IRR) + … + 10/(1 + IRR)⁵</td></tr><tr><td>IRR</td><td class=\"eq\">=</td><td>12,6%</td></tr></table></div><p>Á prófi: NPV við 9% er jákvætt (4,66), svo IRR er yfir 9%. Prófaðu valkostina: NPV við 12,6% er um 0.</p>IRR > WACC ⇔ NPV > 0.",
      "case": "K1"
    },
    {
      "id": "K1-7",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Fjörður hf., spurning 7",
      "q": "Hver er endurgreiðslutími verkefnisins?",
      "type": "mc",
      "o": [
        "3,33 ár",
        "4,00 ár",
        "3,00 ár",
        "2,78 ár"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Uppsafnað eftir ár 3</td><td class=\"eq\">=</td><td>12 + 15 + 18</td><td class=\"eq\">=</td><td>45 m.kr.</td></tr><tr><td>Vantar</td><td class=\"eq\">=</td><td>5 af 15 á ári 4</td><td class=\"eq\">=</td><td>0,33 ár</td></tr><tr><td>Endurgreiðslutími</td><td class=\"eq\">=</td><td>3 + 5/15</td><td class=\"eq\">=</td><td>3,33 ár</td></tr></table></div>Notar ónúvirt flæði og hunsar allt eftir endurgreiðslu.",
      "case": "K1"
    },
    {
      "id": "K1-8",
      "topic": "F9",
      "level": 3,
      "source": "new",
      "src": "Fjörður hf., spurning 8",
      "q": "Hver er breytt innri ávöxtun (MIRR) verkefnisins, ef innflæði er endurfjárfest á WACC?",
      "type": "mc",
      "o": [
        "11,0%",
        "12,6%",
        "68,2%",
        "9,0%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>TV</td><td class=\"eq\">=</td><td>12·1,09⁴ + 15·1,09³ + 18·1,09² + 15·1,09 + 10</td><td class=\"eq\">=</td><td>84,10 m.kr.</td></tr><tr><td>MIRR</td><td class=\"eq\">=</td><td>(84,10 / 50)<sup>1/5</sup> − 1</td><td class=\"eq\">=</td><td>11,0%</td></tr></table></div>MIRR liggur alltaf á milli WACC og IRR þegar IRR > WACC, því innflæðið ávaxtast aðeins á WACC.<ul class=\"traps\"><li><b>68,2%</b> er heildarávöxtun yfir 5 ár, ekki á ári.</li></ul>",
      "case": "K1"
    },
    {
      "id": "K1-9",
      "topic": "F10",
      "level": 2,
      "source": "new",
      "src": "Fjörður hf., spurning 9",
      "q": "Hver er ógíruð beta Fjarðar?",
      "type": "mc",
      "o": [
        "0,815",
        "0,750",
        "0,947",
        "1,917"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>D/E</td><td class=\"eq\">=</td><td>40 / 60</td><td class=\"eq\">=</td><td>0,667</td></tr><tr><td>β<sub>Ó</sub></td><td class=\"eq\">=</td><td>β<sub>G</sub> / [1 + (1 − T) · D/E]</td><td class=\"eq\">=</td><td>1,25 / [1 + 0,8 · 0,667]</td><td class=\"eq\">=</td><td>0,815</td></tr></table></div><ul class=\"traps\"><li><b>0,750</b> gleymir skattinum.</li><li><b>0,947</b> notar D/V = 0,40 í stað D/E.</li></ul>",
      "case": "K1"
    },
    {
      "id": "K1-10",
      "topic": "F10",
      "level": 3,
      "source": "new",
      "src": "Fjörður hf., spurning 10",
      "q": "Fjörður hækkar skuldahlutfallið í 60% (40% eigið fé) án þess að reksturinn breytist. Hver verður ný ávöxtunarkrafa eigin fjár?",
      "type": "mc",
      "o": [
        "14,26%",
        "11,00%",
        "15,73%",
        "8,39%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>β<sub>Ó</sub></td><td class=\"eq\">=</td><td>0,8152</td></tr><tr><td>Nýtt D/E</td><td class=\"eq\">=</td><td>60 / 40</td><td class=\"eq\">=</td><td>1,5</td></tr><tr><td>β<sub>G</sub></td><td class=\"eq\">=</td><td>0,8152 · [1 + 0,8 · 1,5]</td><td class=\"eq\">=</td><td>1,793</td></tr><tr><td>k<sub>e</sub></td><td class=\"eq\">=</td><td>3,5% + 1,793 · 6%</td><td class=\"eq\">=</td><td>14,26%</td></tr></table></div>Tvö skref: afgíra með gamla D/E, gíra aftur með nýja.<ul class=\"traps\"><li><b>8,39%</b> er krafan án skulda (ógíruð).</li></ul>",
      "case": "K1"
    },
    {
      "id": "K1-11",
      "topic": "F10",
      "level": 2,
      "source": "new",
      "src": "Fjörður hf., spurning 11",
      "q": "Vaxtaberandi skuldir Fjarðar eru 200 m.kr. Hver er árlegur skattaskjöldur vaxtanna?",
      "type": "mc",
      "o": [
        "3,0 m.kr.",
        "15,0 m.kr.",
        "40,0 m.kr.",
        "12,0 m.kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Vaxtagjöld</td><td class=\"eq\">=</td><td>200 · 7,5%</td><td class=\"eq\">=</td><td>15,0 m.kr.</td></tr><tr><td>Skattaskjöldur</td><td class=\"eq\">=</td><td>15,0 · 20%</td><td class=\"eq\">=</td><td>3,0 m.kr.</td></tr></table></div><ul class=\"traps\"><li><b>12,0</b> eru vaxtagjöldin eftir skatt, ekki skjöldurinn.</li></ul>",
      "case": "K1"
    },
    {
      "id": "K1-12",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Fjörður hf., spurning 12",
      "q": "Fjörður getur aðeins ráðist í annað af tveimur verkefnum (ósamrýmanleg). Hitt verkefnið hefur IRR 18% og NPV 3 m.kr. við WACC. Hvort á að velja?",
      "type": "mc",
      "o": [
        "Framleiðslulínuna, því NPV hennar (4,66 m.kr.) er hærra",
        "Hitt verkefnið, því IRR þess (18%) er hærri",
        "Bæði, því bæði hafa NPV > 0",
        "Hvorugt, því IRR framleiðslulínunnar er undir 18%"
      ],
      "a": 0,
      "e": "Ósamrýmanleg verkefni: veljið hæsta NPV, því það mælir virðisaukningu hluthafa í krónum. IRR segir til um hlutfall, ekki stærð. Óháð verkefni: öll með NPV > 0.",
      "case": "K1"
    },
    {
      "id": "K2-1",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 1",
      "q": "Hverjar eru verðbólguvæntingar markaðarins til næstu 5 ára?",
      "type": "mc",
      "o": [
        "3,80%",
        "3,71%",
        "3,50%",
        "3,90%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>π<sup>e</sup><sub>5</sub></td><td class=\"eq\">=</td><td>RIKB 5 ára − RIKS 5 ára</td><td class=\"eq\">=</td><td>6,2 − 2,4</td><td class=\"eq\">=</td><td>3,80%</td></tr></table></div>Sérvenja námskeiðsins: verðbólguvæntingar úr RIKB og RIKS með einföldum frádrætti. Spá Seðlabankans er aðeins til 12 mánaða.",
      "case": "K2"
    },
    {
      "id": "K2-2",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 2",
      "q": "Hverjir eru innbyggðir 1 árs framvirkir vextir frá ári 1 til árs 2?",
      "type": "mc",
      "o": [
        "6,20%",
        "6,80%",
        "6,60%",
        "7,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>f<sub>1,2</sub></td><td class=\"eq\">=</td><td>1,066² / 1,07 − 1</td><td class=\"eq\">=</td><td>6,20%</td></tr></table></div><ul class=\"traps\"><li><b>6,80%</b> er einfalt meðaltal 1 og 2 ára vaxta, ekki framvirkir vextir.</li></ul>",
      "case": "K2"
    },
    {
      "id": "K2-3",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 3",
      "q": "Krafan lækkar frá 1 ári (7,0%) til 5 ára (6,2%). Hvað segir væntingakenningin um það?",
      "type": "mc",
      "o": [
        "Markaðurinn væntir þess að skammtímavextir lækki, t.d. að Seðlabankinn lækki stýrivexti",
        "Fjárfestar krefjast lægra álags fyrir löng bréf en stutt",
        "Lífeyrissjóðir kaupa aðeins stutt bréf",
        "Verðbólga verður hærri eftir 5 ár en næsta árið"
      ],
      "a": 0,
      "e": "Væntingakenningin: langir vextir endurspegla vænta skammtímavexti. Niðurhallandi stuttur endi = væntingar um lægri vexti, oft fyrirboði hægari hagvaxtar.",
      "case": "K2"
    },
    {
      "id": "K2-4",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 4",
      "q": "Hvert er gjaldþrotaálag (DRP) Hraunsbréfsins?",
      "type": "mc",
      "o": [
        "1,20%",
        "1,70%",
        "0,90%",
        "5,50%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>DRP</td><td class=\"eq\">=</td><td>krafa Hrauns − krafa ríkisbréfs (sami líftími) − LP</td><td class=\"eq\">=</td><td>7,9 − 6,2 − 0,5</td><td class=\"eq\">=</td><td>1,20%</td></tr></table></div><ul class=\"traps\"><li><b>1,70%</b> gleymir seljanleikaálaginu.</li><li><b>0,90%</b> notar 10 ára ríkisbréfið.</li><li><b>5,50%</b> notar verðtryggða bréfið.</li></ul>",
      "case": "K2"
    },
    {
      "id": "K2-5",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 5",
      "q": "Hvert er verð Hraunsbréfsins?",
      "type": "mc",
      "o": [
        "100,40",
        "100,00",
        "107,54",
        "98,42"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>P</td><td class=\"eq\">=</td><td>8 · [1 − 1,079<sup>−5</sup>] / 0,079 + 100 / 1,079<sup>5</sup></td><td class=\"eq\">=</td><td>100,40</td></tr></table></div><ul class=\"traps\"><li><b>107,54</b> núvirðir með kröfu ríkisbréfsins; áhættuálögin eiga heima í kröfunni.</li></ul>",
      "case": "K2"
    },
    {
      "id": "K2-6",
      "topic": "F5",
      "level": 1,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 6",
      "q": "Selst Hraunsbréfið yfir, á eða undir pari?",
      "type": "mc",
      "o": [
        "Yfir pari, því nafnvextirnir (8%) eru hærri en krafan (7,9%)",
        "Á pari, því bréfið er nýútgefið",
        "Undir pari, því bréfið ber gjaldþrotaáhættu",
        "Undir pari, því krafan er yfir verðbólgunni"
      ],
      "a": 0,
      "e": "Nafnvextir > krafa → yfir pari; nafnvextir = krafa → á pari; nafnvextir < krafa → undir pari.",
      "case": "K2"
    },
    {
      "id": "K2-7",
      "topic": "F5",
      "level": 3,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 7",
      "q": "Ef Hraun greiddi 4 kr. í vexti á hálfs árs fresti í stað 8 kr. einu sinni á ári (sama krafa, 7,9%), hvert væri verð bréfsins samkvæmt íslensku leiðinni?",
      "type": "mc",
      "o": [
        "101,02",
        "100,40",
        "100,41",
        "102,52"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>P</td><td class=\"eq\">=</td><td>4/1,079<sup>0,5</sup> + 4/1,079<sup>1</sup> + … + 104/1,079<sup>5</sup></td><td class=\"eq\">=</td><td>101,02</td></tr></table></div><p>Íslenska leiðin: hver greiðsla núvirt með árlegu kröfunni í brotnu veldi. Bandaríska leiðin (3,95% á hálfu ári, 10 tímabil) gæfi 100,41.</p><ul class=\"traps\"><li><b>100,41</b> er bandaríska leiðin; hún á aðeins við ef beðið er um hana.</li></ul>",
      "case": "K2"
    },
    {
      "id": "K2-8",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 8",
      "q": "Á bandarískum markaði er krafa bréfs með greiðslum tvisvar á ári gefin upp sem 7,9% (bond equivalent yield). Hverjir eru samsvarandi virkir ársvextir (EAY)?",
      "type": "mc",
      "o": [
        "8,06%",
        "7,90%",
        "7,75%",
        "15,80%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>EAY</td><td class=\"eq\">=</td><td>(1 + 0,079/2)² − 1</td><td class=\"eq\">=</td><td>8,06%</td></tr></table></div>EAY-brúin tengir bandarísku leiðina við árlega vaxtavexti.",
      "case": "K2"
    },
    {
      "id": "K2-9",
      "topic": "F5",
      "level": 3,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 9",
      "q": "Krafan á Hraunsbréfið hækkar úr 7,9% í 8,9%. Hver er hlutfallsleg breyting á verði bréfsins (ein greiðsla á ári)?",
      "type": "mc",
      "o": [
        "−3,89%",
        "−1,00%",
        "3,89%",
        "−10,13%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Verð við 7,9%</td><td class=\"eq\">=</td><td>100,40</td></tr><tr><td>Verð við 8,9%</td><td class=\"eq\">=</td><td>96,49</td></tr><tr><td>Breyting</td><td class=\"eq\">=</td><td>96,49 / 100,40 − 1</td><td class=\"eq\">=</td><td>−3,89%</td></tr></table></div>Verð og krafa hreyfast alltaf í öfuga átt; 5 ára bréf lækkar um nær 4% við 1 prósentustigs hækkun.",
      "case": "K2"
    },
    {
      "id": "K2-10",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 10",
      "q": "Hverjir eru væntir raunvextir á 1 árs innláni með sömu vöxtum og 1 árs ríkisbréfið, miðað við spá Seðlabankans?",
      "type": "mc",
      "o": [
        "3,38%",
        "3,50%",
        "10,75%",
        "7,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>r</td><td class=\"eq\">=</td><td>1,07 / 1,035 − 1</td><td class=\"eq\">=</td><td>3,38%</td></tr></table></div><ul class=\"traps\"><li><b>3,50%</b> er nálgunin 7,0 − 3,5. Sérvenja námskeiðsins: raunvextir af innláni með nákvæmri Fisher.</li></ul>",
      "case": "K2"
    },
    {
      "id": "K2-11",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 11",
      "q": "Hvert eftirfarandi bréfa ber mesta vaxtaáhættu?",
      "type": "mc",
      "o": [
        "10 ára núllvaxtabréf",
        "10 ára RIKB með 6,5% nafnvöxtum",
        "Hraunsbréfið (5 ár, 8% nafnvextir)",
        "1 árs ríkisvíxill"
      ],
      "a": 0,
      "e": "Vaxtanæmni eykst með lengri líftíma og lægri nafnvöxtum. Núllvaxtabréfið hefur allt sitt virði bundið í einni greiðslu eftir 10 ár.",
      "case": "K2"
    },
    {
      "id": "K2-12",
      "topic": "F3",
      "level": 1,
      "source": "new",
      "src": "Skuldabréfamarkaðurinn, spurning 12",
      "q": "10 ára krafan (6,5%) er hærri en 5 ára krafan (6,2%), þótt verðbólguvæntingar til 5 og 10 ára séu nánast þær sömu. Hvaða kenning um vaxtarófið skýrir það best?",
      "type": "mc",
      "o": [
        "Seljanleikakenningin: fjárfestar krefjast álags fyrir lengri bréf",
        "Væntingakenningin: markaðurinn væntir hærri verðbólgu eftir 5 ár",
        "Kenningin um aðskilda markaði: bankar kaupa aðeins löng bréf",
        "Engin: vaxtaróf á alltaf að vera flatt"
      ],
      "a": 0,
      "e": "Seljanleikakenningin: lengri bréf bera meiri vaxtaáhættu og minni seljanleika, svo rófið hallar almennt upp. Allar þrjár kenningarnar geta átt við samtímis.",
      "case": "K2"
    },
    {
      "id": "K3-1",
      "topic": "F7",
      "level": 1,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 1",
      "q": "Hver er ávöxtunarkrafa á hlutabréf Jökuls samkvæmt CAPM?",
      "type": "mc",
      "o": [
        "11,2%",
        "16,0%",
        "12,0%",
        "10,0%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>E(R)</td><td class=\"eq\">=</td><td>4% + 1,2 · (10% − 4%)</td><td class=\"eq\">=</td><td>11,2%</td></tr></table></div><ul class=\"traps\"><li><b>16,0%</b> notar markaðsávöxtunina sem áhættuálag; álagið er E(R<sub>m</sub>) − RFR.</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-2",
      "topic": "F5",
      "level": 3,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 2",
      "q": "Hvert er innra virði hlutar í Jökli samkvæmt tveggja þrepa arðgreiðslulíkani?",
      "type": "mc",
      "o": [
        "64,41 kr.",
        "69,91 kr.",
        "57,78 kr.",
        "62,23 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>D<sub>1</sub>, D<sub>2</sub></td><td class=\"eq\">=</td><td>4,40; 4,84</td></tr><tr><td>D<sub>3</sub></td><td class=\"eq\">=</td><td>4,84 · 1,04</td><td class=\"eq\">=</td><td>5,0336</td></tr><tr><td>P<sub>2</sub></td><td class=\"eq\">=</td><td>D<sub>3</sub> / (11,2% − 4%)</td><td class=\"eq\">=</td><td>69,91</td></tr><tr><td>P<sub>0</sub></td><td class=\"eq\">=</td><td>4,40/1,112 + (4,84 + 69,91)/1,112²</td><td class=\"eq\">=</td><td>64,41 kr.</td></tr></table></div><ul class=\"traps\"><li><b>69,91 kr.</b> er P<sub>2</sub> ónúvirt.</li><li><b>62,23 kr.</b> byggir P<sub>2</sub> á D<sub>2</sub> í stað D<sub>3</sub>.</li><li><b>57,78 kr.</b> er Gordon með 4% vexti frá byrjun.</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-3",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 3",
      "q": "Hvað segir verðmatið um gengi Jökuls í Kauphöllinni (60 kr.)?",
      "type": "mc",
      "o": [
        "Bréfið er vanmetið: innra virði er hærra en gengið, svo kaupa",
        "Bréfið er ofmetið: innra virði er lægra en gengið, svo selja",
        "Bréfið er rétt verðlagt",
        "Ekki er hægt að bera innra virði saman við gengi"
      ],
      "a": 0,
      "e": "Innra virði (64,41 kr.) > markaðsverð (60 kr.) → vanmetið. Á skilvirkum markaði myndi gengið hækka þar til munurinn hverfur, nema markaðurinn noti aðrar forsendur.",
      "case": "K3"
    },
    {
      "id": "K3-4",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 4",
      "q": "Hver var ávöxtun hluthafa í Jökli síðasta árið?",
      "type": "mc",
      "o": [
        "23,08%",
        "15,38%",
        "20,00%",
        "7,69%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>R</td><td class=\"eq\">=</td><td>(P<sub>1</sub> − P<sub>0</sub> + D) / P<sub>0</sub></td><td class=\"eq\">=</td><td>(60 − 52 + 4) / 52</td><td class=\"eq\">=</td><td>23,08%</td></tr></table></div><ul class=\"traps\"><li><b>15,38%</b> gleymir arðinum.</li><li><b>20,00%</b> deilir með verðinu í lok tímabils.</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-5",
      "topic": "F5",
      "level": 1,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 5",
      "q": "Hvert er V/H-hlutfall (P/E) Jökuls?",
      "type": "mc",
      "o": [
        "7,5",
        "15,0",
        "6,5",
        "0,13"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>V/H</td><td class=\"eq\">=</td><td>gengi / hagnaður á hlut</td><td class=\"eq\">=</td><td>60 / 8</td><td class=\"eq\">=</td><td>7,5</td></tr></table></div><ul class=\"traps\"><li><b>15,0</b> deilir með arðinum (60 / 4).</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-6",
      "topic": "F5",
      "level": 1,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 6",
      "q": "Hver er arðgreiðsluávöxtun Jökuls miðað við síðasta arð og núverandi gengi?",
      "type": "mc",
      "o": [
        "6,67%",
        "7,69%",
        "50,00%",
        "7,33%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Arðgreiðsluávöxtun</td><td class=\"eq\">=</td><td>arður / markaðsverð</td><td class=\"eq\">=</td><td>4 / 60</td><td class=\"eq\">=</td><td>6,67%</td></tr></table></div><ul class=\"traps\"><li><b>50,00%</b> er útborgunarhlutfallið (arður / hagnaður = 4 / 8).</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-7",
      "topic": "F5",
      "level": 3,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 7",
      "q": "Hvaða fasta vöxt arðs til eilífðar (Gordon) verðleggur markaðurinn inn, miðað við gengið 60 kr. og 11,2% ávöxtunarkröfu?",
      "type": "mc",
      "o": [
        "4,25%",
        "4,53%",
        "4,00%",
        "6,67%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>60</td><td class=\"eq\">=</td><td>4 · (1 + g) / (0,112 − g)</td></tr><tr><td>g</td><td class=\"eq\">=</td><td>(60 · 0,112 − 4) / (60 + 4)</td><td class=\"eq\">=</td><td>4,25%</td></tr></table></div><ul class=\"traps\"><li><b>4,53%</b> notar D<sub>0</sub> sem D<sub>1</sub>: g = r − D/P á aðeins við þegar arður næsta árs er gefinn.</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-8",
      "topic": "F7",
      "level": 1,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 8",
      "q": "Hver er vænt ávöxtun Jökuls samkvæmt sviðsmyndunum?",
      "type": "mc",
      "o": [
        "10,5%",
        "10,0%",
        "12,0%",
        "11,2%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>E(R)</td><td class=\"eq\">=</td><td>0,25 · (−12) + 0,50 · 12 + 0,25 · 30</td><td class=\"eq\">=</td><td>−3 + 6 + 7,5</td><td class=\"eq\">=</td><td>10,5%</td></tr></table></div><ul class=\"traps\"><li><b>10,0%</b> er einfalt meðaltal án líkinda.</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-9",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 9",
      "q": "Hvert er staðalfrávik ávöxtunar Jökuls samkvæmt sviðsmyndunum?",
      "type": "mc",
      "o": [
        "14,92%",
        "222,75",
        "21,07%",
        "18,25%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>σ²</td><td class=\"eq\">=</td><td>0,25 · (−22,5)² + 0,50 · 1,5² + 0,25 · 19,5²</td><td class=\"eq\">=</td><td>222,75</td></tr><tr><td>σ</td><td class=\"eq\">=</td><td>√222,75</td><td class=\"eq\">=</td><td>14,92%</td></tr></table></div><ul class=\"traps\"><li><b>222,75</b> er dreifnin, ekki staðalfrávikið.</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-10",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 10",
      "q": "Hver er fráviksstuðull (CV) Jökuls samkvæmt sviðsmyndunum?",
      "type": "mc",
      "o": [
        "1,42",
        "0,70",
        "21,21",
        "1,33"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>CV</td><td class=\"eq\">=</td><td>σ / E(R)</td><td class=\"eq\">=</td><td>14,92 / 10,5</td><td class=\"eq\">=</td><td>1,42</td></tr></table></div>Áhætta á hverja einingu ávöxtunar: lægra er betra.",
      "case": "K3"
    },
    {
      "id": "K3-11",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 11",
      "q": "Fjárfestir setur 60% í Jökul og 40% í skuldabréfasjóðinn. Hver er vænt ávöxtun safnsins (sviðsmyndirnar fyrir Jökul)?",
      "type": "mc",
      "o": [
        "8,30%",
        "7,75%",
        "8,72%",
        "7,20%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>E(R<sub>p</sub>)</td><td class=\"eq\">=</td><td>0,6 · 10,5 + 0,4 · 5</td><td class=\"eq\">=</td><td>8,30%</td></tr></table></div>",
      "case": "K3"
    },
    {
      "id": "K3-12",
      "topic": "F7",
      "level": 3,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 12",
      "q": "Hvert er staðalfrávik safnsins (60% Jökull, 40% skuldabréfasjóður)?",
      "type": "mc",
      "o": [
        "9,41%",
        "10,55%",
        "9,10%",
        "8,30%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>σ<sub>p</sub>²</td><td class=\"eq\">=</td><td>0,6² · 222,75 + 0,4² · 4² + 2 · 0,6 · 0,4 · 0,2 · 14,92 · 4</td><td class=\"eq\">=</td><td>88,48</td></tr><tr><td>σ<sub>p</sub></td><td class=\"eq\">=</td><td>9,41%</td></tr></table></div><ul class=\"traps\"><li><b>10,55%</b> er vegið meðaltal staðalfrávikanna, sem á aðeins við ef fylgnin er 1.</li><li><b>9,10%</b> sleppir fylgniliðnum.</li></ul>",
      "case": "K3"
    },
    {
      "id": "K3-13",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Jökull hf. og eignasafnið, spurning 13",
      "q": "Hver er beta safnsins (60% Jökull, 40% skuldabréfasjóður)?",
      "type": "mc",
      "o": [
        "0,80",
        "0,70",
        "1,40",
        "0,72"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>β<sub>p</sub></td><td class=\"eq\">=</td><td>Σ w<sub>i</sub>β<sub>i</sub></td><td class=\"eq\">=</td><td>0,6 · 1,2 + 0,4 · 0,2</td><td class=\"eq\">=</td><td>0,80</td></tr></table></div>Beta safns er vegið meðaltal, ólíkt staðalfrávikinu.",
      "case": "K3"
    },
    {
      "id": "K4-1",
      "topic": "F2",
      "level": 1,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 1",
      "q": "Hvert er veðsetningarhlutfall (LTV) íbúðarinnar við kaupin?",
      "type": "mc",
      "o": [
        "80,00%",
        "20,00%",
        "125,00%",
        "25,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>LTV</td><td class=\"eq\">=</td><td>lán / virði</td><td class=\"eq\">=</td><td>56 / 70</td><td class=\"eq\">=</td><td>80,00%</td></tr></table></div><ul class=\"traps\"><li><b>20,00%</b> er eiginfjárhlutfallið (14 / 70).</li><li><b>25,00%</b> deilir eigin fé með láninu (14 / 56).</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-2",
      "topic": "F2",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 2",
      "q": "Íbúðaverð lækkar um 15%. Hvert verður veðsetningarhlutfallið?",
      "type": "mc",
      "o": [
        "94,12%",
        "95,00%",
        "68,00%",
        "80,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Nýtt virði</td><td class=\"eq\">=</td><td>70 · (1 − 0,15)</td><td class=\"eq\">=</td><td>59,5 m.kr.</td></tr><tr><td>LTV</td><td class=\"eq\">=</td><td>56 / 59,5</td><td class=\"eq\">=</td><td>94,12%</td></tr></table></div>Lánið breytist ekki þótt verðið falli; hlutfallið hækkar.<ul class=\"traps\"><li><b>95,00%</b> leggur lækkunina við hlutfallið (80 + 15).</li><li><b>68,00%</b> margfaldar hlutfallið með 0,85 í stað þess að deila.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-3",
      "topic": "F2",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 3",
      "q": "Hversu mörg prósent af eigin fé sínu í íbúðinni tapar Sara við 15% lækkunina?",
      "type": "mc",
      "o": [
        "−75,00%",
        "−15,00%",
        "−18,75%",
        "−10,50%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>EF fyrir</td><td class=\"eq\">=</td><td>70 − 56</td><td class=\"eq\">=</td><td>14 m.kr.</td></tr><tr><td>EF eftir</td><td class=\"eq\">=</td><td>59,5 − 56</td><td class=\"eq\">=</td><td>3,5 m.kr.</td></tr><tr><td>Breyting</td><td class=\"eq\">=</td><td>3,5 / 14 − 1</td><td class=\"eq\">=</td><td>−75,00%</td></tr></table></div>Gírun: með 80% láni magnast 15% verðlækkun fimmfalt á eigið fé (15% · 70 / 14).<ul class=\"traps\"><li><b>−15,00%</b> er breyting íbúðaverðsins, ekki eigin fjárins.</li><li><b>−18,75%</b> deilir tapinu (10,5 m.kr.) með láninu.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-4",
      "topic": "F2",
      "level": 1,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 4",
      "q": "Hversu mikið má íbúðaverðið lækka áður en eigið fé Söru í íbúðinni verður að engu?",
      "type": "mc",
      "o": [
        "20,00%",
        "80,00%",
        "25,00%",
        "14,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Hámarksfall</td><td class=\"eq\">=</td><td>1 − LTV</td><td class=\"eq\">=</td><td>1 − 0,80</td><td class=\"eq\">=</td><td>20,00%</td></tr></table></div><ul class=\"traps\"><li><b>25,00%</b> deilir eigin fé með láninu (14 / 56).</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-5",
      "topic": "F4",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 5",
      "q": "Hver er mánaðarleg greiðsla af óverðtryggða láninu?",
      "type": "mc",
      "o": [
        "450.927 kr.",
        "455.988 kr.",
        "583.333 kr.",
        "186.667 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>r</td><td class=\"eq\">=</td><td>0,085 / 12</td><td class=\"eq\">=</td><td>0,007083</td></tr><tr><td>PMT</td><td class=\"eq\">=</td><td>56.000.000 · r / [1 − (1 + r)<sup>−300</sup>]</td><td class=\"eq\">=</td><td>450.927 kr.</td></tr></table></div><ul class=\"traps\"><li><b>455.988 kr.</b> reiknar árlega greiðslu (8,5%, 25 greiðslur) og deilir með 12.</li><li><b>583.333 kr.</b> er fyrsta greiðsla láns með jöfnum afborgunum, ekki jafngreiðsluláns.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-6",
      "topic": "F4",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 6",
      "q": "Hve mikið af fyrstu mánaðarlegu greiðslunni er afborgun af höfuðstólnum?",
      "type": "mc",
      "o": [
        "54.261 kr.",
        "396.667 kr.",
        "186.667 kr.",
        "450.927 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Vextir 1. mánaðar</td><td class=\"eq\">=</td><td>56.000.000 · 0,085 / 12</td><td class=\"eq\">=</td><td>396.667 kr.</td></tr><tr><td>Afborgun</td><td class=\"eq\">=</td><td>450.927 kr. − 396.667 kr.</td><td class=\"eq\">=</td><td>54.261 kr.</td></tr></table></div>Í jafngreiðsluláni eru vextirnir stærsti hluti fyrstu greiðslnanna; afborgunin vex með tímanum.<ul class=\"traps\"><li><b>396.667 kr.</b> eru vextirnir, ekki afborgunin.</li><li><b>186.667 kr.</b> er afborgun láns með jöfnum afborgunum.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-7",
      "topic": "F4",
      "level": 3,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 7",
      "q": "Hverjar eru eftirstöðvar óverðtryggða lánsins eftir 5 ár (60 greiðslur)?",
      "type": "mc",
      "o": [
        "51,96 m.kr.",
        "44,80 m.kr.",
        "28,94 m.kr.",
        "51,78 m.kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>B<sub>60</sub></td><td class=\"eq\">=</td><td>PMT · PVIFA(r; 300 − 60)</td><td class=\"eq\">=</td><td>450.927 kr. · [1 − (1 + r)<sup>−240</sup>] / r</td><td class=\"eq\">=</td><td>51,96 m.kr.</td></tr></table></div>Eftirstöðvar = núvirði þeirra greiðslna sem eftir eru. Eftir 5 af 25 árum hefur Sara aðeins greitt um 7% af höfuðstólnum.<ul class=\"traps\"><li><b>44,80 m.kr.</b> gerir ráð fyrir jöfnum afborgunum.</li><li><b>28,94 m.kr.</b> dregur allar greiðslurnar frá, líka vextina.</li><li><b>51,78 m.kr.</b> reiknar með árlegum greiðslum; lánið er greitt mánaðarlega.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-8",
      "topic": "F4",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 8",
      "q": "Hverjir eru virkir ársvextir (EAR) óverðtryggða lánsins?",
      "type": "mc",
      "o": [
        "8,84%",
        "8,50%",
        "8,87%",
        "0,71%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>EAR</td><td class=\"eq\">=</td><td>(1 + 0,085/12)<sup>12</sup> − 1</td><td class=\"eq\">=</td><td>8,84%</td></tr></table></div><ul class=\"traps\"><li><b>8,87%</b> eru samfelldir vextir (e<sup>0,085</sup> − 1).</li><li><b>0,71%</b> eru vextir á mánuði.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-9",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 9",
      "q": "Við hvaða verðbólgu eru lánin tvö jafndýr (jafnstöðuverðbólga)?",
      "type": "mc",
      "o": [
        "4,43%",
        "4,60%",
        "3,50%",
        "12,73%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>π*</td><td class=\"eq\">=</td><td>1,085 / 1,039 − 1</td><td class=\"eq\">=</td><td>4,43%</td></tr></table></div>Sérvenja námskeiðsins: jafnstöðuverðbólga með nákvæmri Fisher.<ul class=\"traps\"><li><b>4,60%</b> er nálgunin 8,5 − 3,9.</li><li><b>3,50%</b> er spá Seðlabankans, ekki jafnstöðuverðbólgan.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-10",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 10",
      "q": "Hvort lánið er hagstæðara fyrir Söru ef spá Seðlabankans gengur eftir?",
      "type": "mc",
      "o": [
        "Verðtryggða lánið, því vænt verðbólga (3,5%) er undir jafnstöðuverðbólgunni (4,43%)",
        "Óverðtryggða lánið, því vænt verðbólga (3,5%) er undir jafnstöðuverðbólgunni (4,43%)",
        "Óverðtryggða lánið, því höfuðstóll þess hækkar ekki með verðbólgu",
        "Lánin eru jafndýr, því raunvextir eru alltaf þeir sömu"
      ],
      "a": 0,
      "e": "π &lt; π*: verðbætur og raunvextir verðtryggða lánsins (um 1,039 · 1,035 − 1 = 7,54%) verða lægri en 8,5% nafnvextirnir. Lántaki velur óverðtryggt þegar π > π*. Verðtryggða lánið ber þó verðbólguáhættuna.",
      "case": "K4"
    },
    {
      "id": "K4-11",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 11",
      "q": "Hverjir eru væntir raunvextir óverðtryggða lánsins ef verðbólgan verður 3,5%?",
      "type": "mc",
      "o": [
        "4,83%",
        "5,00%",
        "3,90%",
        "12,30%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>r</td><td class=\"eq\">=</td><td>1,085 / 1,035 − 1</td><td class=\"eq\">=</td><td>4,83%</td></tr></table></div>Sérvenja námskeiðsins: raunvextir láns með nákvæmri Fisher.<ul class=\"traps\"><li><b>5,00%</b> er nálgunin 8,5 − 3,5.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-12",
      "topic": "F3",
      "level": 3,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 12",
      "q": "Sara tekur verðtryggða lánið og verðbólgan fyrsta árið er 3,5%. Hverjir eru vextir ársins ef þeir eru reiknaðir einu sinni, í lok árs, af verðbættum höfuðstól (engar afborganir)?",
      "type": "mc",
      "o": [
        "2,26 m.kr.",
        "2,18 m.kr.",
        "1,96 m.kr.",
        "4,14 m.kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Verðbættur höfuðstóll</td><td class=\"eq\">=</td><td>56 · 1,035</td><td class=\"eq\">=</td><td>57,96 m.kr.</td></tr><tr><td>Vextir</td><td class=\"eq\">=</td><td>57,96 · 0,039</td><td class=\"eq\">=</td><td>2,26 m.kr.</td></tr></table></div>Verðtryggt: höfuðstóllinn er verðbættur og raunvextirnir reiknast af verðbættum höfuðstól.<ul class=\"traps\"><li><b>2,18 m.kr.</b> reiknar vextina af upphaflegum höfuðstól.</li><li><b>1,96 m.kr.</b> eru verðbæturnar, ekki vextirnir.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K4-13",
      "topic": "F4",
      "level": 2,
      "source": "new",
      "src": "Íbúðakaup Söru, spurning 13",
      "q": "Hve mikið hefði Sara þurft að leggja inn í lok hvers árs í 5 ár, á 6% vöxtum, til að eiga 14 m.kr. í útborgun?",
      "type": "mc",
      "o": [
        "2,484 m.kr.",
        "2,800 m.kr.",
        "3,324 m.kr.",
        "2,343 m.kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>FVIFA(6%; 5)</td><td class=\"eq\">=</td><td>(1,06<sup>5</sup> − 1) / 0,06</td><td class=\"eq\">=</td><td>5,6371</td></tr><tr><td>PMT</td><td class=\"eq\">=</td><td>14 / 5,6371</td><td class=\"eq\">=</td><td>2,484 m.kr.</td></tr></table></div><ul class=\"traps\"><li><b>3,324 m.kr.</b> notar PVIFA; 14 m.kr. eru framtíðarvirði.</li><li><b>2,343 m.kr.</b> á við ef lagt er inn í <b>upphafi</b> hvers árs.</li></ul>",
      "case": "K4"
    },
    {
      "id": "K5-1",
      "topic": "F6",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 1",
      "q": "Gengi Heklu fellur í 3.000 kr. Hvert er eiginfjárhlutfall (margin) Kára á reikningnum, áður en vextir bætast við?",
      "type": "mc",
      "o": [
        "33,33%",
        "25,00%",
        "50,00%",
        "66,67%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Margin</td><td class=\"eq\">=</td><td>(P · n − L) / (P · n)</td><td class=\"eq\">=</td><td>(6.000.000 − 4.000.000) / 6.000.000</td><td class=\"eq\">=</td><td>33,33%</td></tr></table></div>Enn yfir 30% viðhaldskröfunni, svo ekkert veðkall.<ul class=\"traps\"><li><b>25,00%</b> er lækkun gengisins.</li><li><b>66,67%</b> er hlutfall lánsins af virðinu.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-2",
      "topic": "F6",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 2",
      "q": "Við hvaða gengi fær Kári veðkall? Horfðu fram hjá vöxtum lánsins.",
      "type": "mc",
      "o": [
        "2.857,14 kr.",
        "2.800,00 kr.",
        "2.000,00 kr.",
        "3.085,71 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>P*</td><td class=\"eq\">=</td><td>L / [n · (1 − mm)]</td><td class=\"eq\">=</td><td>4.000.000 / (2.000 · 0,70)</td><td class=\"eq\">=</td><td>2.857,14 kr.</td></tr></table></div><ul class=\"traps\"><li><b>2.800,00 kr.</b> margfaldar kaupverðið með 0,7; veðkallið ræðst af láninu, ekki kaupverðinu.</li><li><b>3.085,71 kr.</b> notar skuldina eftir eitt ár með vöxtum; hér er horft fram hjá vöxtunum.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-3",
      "topic": "F6",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 3",
      "q": "Kári selur eftir eitt ár á 4.400 kr. og greiðir lánið með vöxtum. Hver er ávöxtun hans á eigið fé?",
      "type": "mc",
      "o": [
        "12,00%",
        "20,00%",
        "10,00%",
        "4,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>EF<sub>1</sub></td><td class=\"eq\">=</td><td>4.400 · 2.000 − 4.000.000 · 1,08</td><td class=\"eq\">=</td><td>8.800.000 − 4.320.000</td><td class=\"eq\">=</td><td>4.480.000 kr.</td></tr><tr><td>R<sub>EF</sub></td><td class=\"eq\">=</td><td>4.480.000 / 4.000.000 − 1</td><td class=\"eq\">=</td><td>12,00%</td></tr></table></div><ul class=\"traps\"><li><b>20,00%</b> sleppir vöxtunum af láninu.</li><li><b>10,00%</b> er ávöxtun bréfsins sjálfs, án gírunar.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-4",
      "topic": "F6",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 4",
      "q": "Ef gengið væri í staðinn 3.600 kr. eftir eitt ár, hver yrði ávöxtun Kára á eigið fé (lánið greitt með vöxtum)?",
      "type": "mc",
      "o": [
        "−28,00%",
        "−20,00%",
        "−10,00%",
        "−14,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>EF<sub>1</sub></td><td class=\"eq\">=</td><td>3.600 · 2.000 − 4.320.000</td><td class=\"eq\">=</td><td>2.880.000 kr.</td></tr><tr><td>R<sub>EF</sub></td><td class=\"eq\">=</td><td>2.880.000 / 4.000.000 − 1</td><td class=\"eq\">=</td><td>−28,00%</td></tr></table></div>Gírun magnar bæði hagnað og tap: −10% á bréfið verður −28% á eigið fé.<ul class=\"traps\"><li><b>−20,00%</b> sleppir vöxtunum.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-5",
      "topic": "F6",
      "level": 1,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 5",
      "q": "Hvert er verðbilið (spread) í Heklu sem hlutfall?",
      "type": "mc",
      "o": [
        "1,00%",
        "1,01%",
        "2,00%",
        "0,50%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Spread</td><td class=\"eq\">=</td><td>(ask − bid) / [(ask + bid)/2]</td><td class=\"eq\">=</td><td>40 / 4.000</td><td class=\"eq\">=</td><td>1,00%</td></tr></table></div><ul class=\"traps\"><li><b>1,01%</b> deilir með kauptilboðinu, ekki miðgildinu.</li><li><b>0,50%</b> er hálft bilið.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-6",
      "topic": "F6",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 6",
      "q": "Lilja skortselur 1.000 hluti í Heklu á núverandi markaði og kaupir þá til baka þremur mánuðum síðar á 3.600 kr. Hver er hagnaður hennar (án kostnaðar)?",
      "type": "mc",
      "o": [
        "380.000 kr.",
        "400.000 kr.",
        "420.000 kr.",
        "−380.000 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Hagnaður</td><td class=\"eq\">=</td><td>(P<sub>sala</sub> − P<sub>kaup</sub>) · n</td><td class=\"eq\">=</td><td>(3.980 − 3.600) · 1.000</td><td class=\"eq\">=</td><td>380.000 kr.</td></tr></table></div>Sá sem selur fær kauptilboðið (bid). Skortsali hagnast þegar verðið lækkar; hámarkstap hans er ótakmarkað.<ul class=\"traps\"><li><b>420.000 kr.</b> selur á sölutilboðinu (ask); seljandi fær bid.</li><li><b>400.000 kr.</b> notar miðgildið 4.000 kr.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-7",
      "topic": "F6",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 7",
      "q": "Gengi Heklu er 4.400 kr. á lokadegi kaupréttarins. Hver er hagnaður kaupanda kaupréttarins á hlut?",
      "type": "mc",
      "o": [
        "50 kr.",
        "200 kr.",
        "400 kr.",
        "−150 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Virði</td><td class=\"eq\">=</td><td>max(4.400 − 4.200; 0)</td><td class=\"eq\">=</td><td>200 kr.</td></tr><tr><td>Hagnaður</td><td class=\"eq\">=</td><td>200 − 150</td><td class=\"eq\">=</td><td>50 kr.</td></tr></table></div><ul class=\"traps\"><li><b>200 kr.</b> er virði réttarins, ekki hagnaðurinn: iðgjaldið gleymist.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-8",
      "topic": "F6",
      "level": 1,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 8",
      "q": "Við hvaða gengi á lokadegi er kaupandi kaupréttarins á sléttu (jafnvægisverð)?",
      "type": "mc",
      "o": [
        "4.350 kr.",
        "4.200 kr.",
        "4.050 kr.",
        "4.150 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Jafnvægisverð kauprétts</td><td class=\"eq\">=</td><td>K + iðgjald</td><td class=\"eq\">=</td><td>4.200 + 150</td><td class=\"eq\">=</td><td>4.350 kr.</td></tr></table></div><ul class=\"traps\"><li><b>4.050 kr.</b> er reglan fyrir sölurétt (K − iðgjald).</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-9",
      "topic": "F6",
      "level": 3,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 9",
      "q": "Fjárfestir á hlut í Heklu sem hann keypti á 4.000 kr. og kaupir söluréttinn (K = 3.800 kr.) til að verja sig. Hver er hagnaður hans á hlut ef gengið er 3.500 kr. á lokadegi?",
      "type": "mc",
      "o": [
        "−320 kr.",
        "−500 kr.",
        "−200 kr.",
        "−620 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Hlutur</td><td class=\"eq\">=</td><td>3.500 − 4.000</td><td class=\"eq\">=</td><td>−500</td></tr><tr><td>Söluréttur</td><td class=\"eq\">=</td><td>max(3.800 − 3.500; 0) − 120</td><td class=\"eq\">=</td><td>180</td></tr><tr><td>Samtals</td><td class=\"eq\">=</td><td>−500 + 180</td><td class=\"eq\">=</td><td>−320 kr.</td></tr></table></div>Varinn söluréttur: tapið getur aldrei orðið meira en 4.000 − 3.800 + 120 = 320 kr., sama hve langt gengið fellur.<ul class=\"traps\"><li><b>−500 kr.</b> sleppir söluréttinum.</li><li><b>−200 kr.</b> gleymir iðgjaldinu.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-10",
      "topic": "F6",
      "level": 1,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 10",
      "q": "Hvert er hámarkstap þess sem <b>selur</b> (skrifar) kaupréttinn á Heklu?",
      "type": "mc",
      "o": [
        "Ótakmarkað",
        "150 kr. á hlut",
        "4.200 kr. á hlut",
        "4.350 kr. á hlut"
      ],
      "a": 0,
      "e": "Seljandi kaupréttar fær iðgjaldið (150 kr.) en verður að afhenda hlutinn á 4.200 kr. hve hátt sem gengið fer. Hámarkstap <b>kaupanda</b> er iðgjaldið.",
      "case": "K5"
    },
    {
      "id": "K5-11",
      "topic": "F6",
      "level": 1,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 11",
      "q": "Hver var undirverðlagningin í útboði Heklu?",
      "type": "mc",
      "o": [
        "10,00%",
        "9,09%",
        "4,00%",
        "6,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Undirverðlagning</td><td class=\"eq\">=</td><td>(P<sub>1</sub> − P<sub>útb</sub>) / P<sub>útb</sub></td><td class=\"eq\">=</td><td>(3.520 − 3.200) / 3.200</td><td class=\"eq\">=</td><td>10,00%</td></tr></table></div><ul class=\"traps\"><li><b>9,09%</b> deilir með lokagenginu.</li><li><b>4,00%</b> er þóknun bankans.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-12",
      "topic": "F6",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 12",
      "q": "Hve mikið fékk Hekla í sinn hlut úr útboðinu, áður en beinn kostnaður er dreginn frá?",
      "type": "mc",
      "o": [
        "15,36 ma.kr.",
        "16,00 ma.kr.",
        "0,64 ma.kr.",
        "16,90 ma.kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Hekla fær</td><td class=\"eq\">=</td><td>P<sub>útb</sub> · (1 − s) · n</td><td class=\"eq\">=</td><td>3.200 · 0,96 · 5.000.000</td><td class=\"eq\">=</td><td>15,36 ma.kr.</td></tr></table></div>Bankinn heldur eftir 4% (0,64 ma.kr.). Undirverðlagningin er óbeinn kostnaður sem Hekla fær aldrei.<ul class=\"traps\"><li><b>16,00 ma.kr.</b> er heildarandvirðið fyrir þóknun.</li><li><b>16,90 ma.kr.</b> notar gengi fyrsta dags.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-13",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 13",
      "q": "Gengi Heklu hækkar úr 4.000 kr. í 4.300 kr. á fjórum mánuðum. Hver er ávöxtunin á ársgrundvelli?",
      "type": "mc",
      "o": [
        "24,23%",
        "22,50%",
        "7,50%",
        "33,55%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>R (4 mán.)</td><td class=\"eq\">=</td><td>4.300 / 4.000 − 1</td><td class=\"eq\">=</td><td>7,50%</td></tr><tr><td>Á ári</td><td class=\"eq\">=</td><td>(1,075)<sup>12/4</sup> − 1</td><td class=\"eq\">=</td><td>24,23%</td></tr></table></div><ul class=\"traps\"><li><b>22,50%</b> margfaldar með 3 í stað þess að nota vaxtavexti.</li><li><b>33,55%</b> notar T = 1/4; fjórir mánuðir eru T = 4/12.</li></ul>",
      "case": "K5"
    },
    {
      "id": "K5-14",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Kári og Hekla hf., spurning 14",
      "q": "Kári ætlar að finna vanmetin bréf með því að lesa ársreikninga og fréttatilkynningar Heklu. Hvað segir tilgátan um skilvirka markaði á <b>hálfsterku</b> formi um það?",
      "type": "mc",
      "o": [
        "Hann getur ekki vænst umframávöxtunar af því; opinberar upplýsingar eru þegar í verðinu",
        "Það virkar, því hálfsterkt form útilokar aðeins tæknigreiningu",
        "Það virkar aðeins ef hann notar líka söguleg verð",
        "Enginn getur náð umframávöxtun, ekki heldur innherjar"
      ],
      "a": 0,
      "e": "Veikt form: söguleg verð eru í verðinu (tæknigreining gagnast ekki). Hálfsterkt: allar opinberar upplýsingar (hvorki tækni- né grunngreining). Sterkt: líka innherjaupplýsingar (ekkert gagnast).",
      "case": "K5"
    },
    {
      "id": "K6-1",
      "topic": "F7",
      "level": 1,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 1",
      "q": "Hver er ávöxtunarkrafa eigin fjár Sindra samkvæmt CAPM?",
      "type": "mc",
      "o": [
        "11,00%",
        "7,00%",
        "9,60%",
        "9,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>k<sub>e</sub></td><td class=\"eq\">=</td><td>RFR + β · ERP</td><td class=\"eq\">=</td><td>4% + 1,4 · 5%</td><td class=\"eq\">=</td><td>11,00%</td></tr></table></div><ul class=\"traps\"><li><b>7,00%</b> sleppir áhættulausu vöxtunum.</li><li><b>9,60%</b> dregur RFR frá áhættuálaginu; 5% er þegar álagið.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-2",
      "topic": "F10",
      "level": 2,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 2",
      "q": "Hvert er vægi skulda (w<sub>d</sub>) í WACC Sindra?",
      "type": "mc",
      "o": [
        "33,33%",
        "55,56%",
        "50,00%",
        "125,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>E (markaðsvirði)</td><td class=\"eq\">=</td><td>4.000.000 · 250</td><td class=\"eq\">=</td><td>1.000 m.kr.</td></tr><tr><td>w<sub>d</sub></td><td class=\"eq\">=</td><td>D / (D + E)</td><td class=\"eq\">=</td><td>500 / 1.500</td><td class=\"eq\">=</td><td>33,33%</td></tr></table></div>Vigtir eru á markaðsvirði, ekki bókfærðu virði.<ul class=\"traps\"><li><b>55,56%</b> notar bókfært eigið fé (400 m.kr.).</li><li><b>50,00%</b> er D/E, ekki D/(D + E).</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-3",
      "topic": "F10",
      "level": 1,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 3",
      "q": "Hver er kostnaður skulda Sindra eftir skatt?",
      "type": "mc",
      "o": [
        "5,60%",
        "4,80%",
        "7,00%",
        "6,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>k<sub>d</sub></td><td class=\"eq\">=</td><td>YTM · (1 − T)</td><td class=\"eq\">=</td><td>7% · 0,8</td><td class=\"eq\">=</td><td>5,60%</td></tr></table></div><ul class=\"traps\"><li><b>4,80%</b> notar nafnvextina (6%); kostnaður skulda er ávöxtunarkrafan, ekki nafnvextirnir.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-4",
      "topic": "F10",
      "level": 2,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 4",
      "q": "Hver er veginn fjármagnskostnaður Sindra (WACC)?",
      "type": "mc",
      "o": [
        "9,20%",
        "9,67%",
        "8,00%",
        "8,93%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>WACC</td><td class=\"eq\">=</td><td>1/3 · 5,6% + 2/3 · 11%</td><td class=\"eq\">=</td><td>1,87% + 7,33%</td><td class=\"eq\">=</td><td>9,20%</td></tr></table></div><ul class=\"traps\"><li><b>9,67%</b> notar kostnað skulda fyrir skatt.</li><li><b>8,00%</b> notar bókfærðar vigtir.</li><li><b>8,93%</b> notar nafnvextina.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-5",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 5",
      "q": "Hvert er núvirði (NPV) verkefnis A?",
      "type": "mc",
      "o": [
        "16,12 m.kr.",
        "44,00 m.kr.",
        "11,69 m.kr.",
        "21,94 m.kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>NPV<sub>A</sub></td><td class=\"eq\">=</td><td>−100 + 36 · PVIFA(9,2%; 4)</td><td class=\"eq\">=</td><td>−100 + 36 · 3,2255</td><td class=\"eq\">=</td><td>16,12 m.kr.</td></tr></table></div>Jafnt flæði: ein jafngreiðsla í stað fjögurra brota.<ul class=\"traps\"><li><b>44,00 m.kr.</b> er ónúvirt summa.</li><li><b>11,69 m.kr.</b> núvirðir með kröfu eigin fjár.</li><li><b>21,94 m.kr.</b> núvirðir með kostnaði skulda fyrir skatt.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-6",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 6",
      "q": "Hvert er núvirði (NPV) verkefnis B?",
      "type": "mc",
      "o": [
        "23,07 m.kr.",
        "75,00 m.kr.",
        "15,28 m.kr.",
        "60,26 m.kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>NPV<sub>B</sub></td><td class=\"eq\">=</td><td>−100 + 175 / 1,092<sup>4</sup></td><td class=\"eq\">=</td><td>23,07 m.kr.</td></tr></table></div><ul class=\"traps\"><li><b>75,00 m.kr.</b> er ónúvirt.</li><li><b>60,26 m.kr.</b> núvirðir aðeins um eitt ár.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-7",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 7",
      "q": "Hver er innri ávöxtun (IRR) verkefnis B?",
      "type": "mc",
      "o": [
        "15,02%",
        "18,75%",
        "11,84%",
        "75,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>IRR</td><td class=\"eq\">=</td><td>(FV / C)<sup>1/n</sup> − 1</td><td class=\"eq\">=</td><td>(175 / 100)<sup>1/4</sup> − 1</td><td class=\"eq\">=</td><td>15,02%</td></tr></table></div>Eitt innflæði: IRR leysist beint, eins og vextir stakrar greiðslu.<ul class=\"traps\"><li><b>18,75%</b> deilir 75% með 4, eins og um flata vexti væri að ræða.</li><li><b>11,84%</b> notar 5 ár; flæðið kemur í lok árs 4.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-8",
      "topic": "F9",
      "level": 3,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 8",
      "q": "Hver er innri ávöxtun (IRR) verkefnis A?",
      "type": "mc",
      "o": [
        "16,4%",
        "11,0%",
        "36,0%",
        "13,2%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>PVIFA(IRR; 4)</td><td class=\"eq\">=</td><td>100 / 36</td><td class=\"eq\">=</td><td>2,7778</td></tr><tr><td>IRR</td><td class=\"eq\">=</td><td>prófa valkostina</td><td class=\"eq\">=</td><td>16,4%</td></tr></table></div><p>Á prófi: finndu r þar sem PVIFA(r; 4) = 2,778. Við 16,4% er 36 · PVIFA ≈ 100.</p><ul class=\"traps\"><li><b>11,0%</b> er ónúvirt meðalávöxtun (44 / 4 / 100).</li><li><b>36,0%</b> er árlegt flæði sem hlutfall af fjárfestingunni.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-9",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 9",
      "q": "Hvort verkefnið á Sindri að velja?",
      "type": "mc",
      "o": [
        "B, því NPV þess (23,07 m.kr.) er hærra",
        "A, því IRR þess (16,4%) er hærri",
        "A, því endurgreiðslutíminn er styttri",
        "Bæði, því bæði hafa NPV > 0"
      ],
      "a": 0,
      "e": "Ósamrýmanleg verkefni: hæsta NPV ræður. IRR A er hærri, en B skapar meira virði í krónum við WACC. IRR-reglan getur villt um þegar tímasetning flæðis er ólík.",
      "case": "K6"
    },
    {
      "id": "K6-10",
      "topic": "F9",
      "level": 3,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 10",
      "q": "Við hvaða ávöxtunarkröfu gefa verkefnin tvö sama NPV (skurðpunktur)?",
      "type": "mc",
      "o": [
        "13,2%",
        "15,0%",
        "16,4%",
        "9,2%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Mismunarflæði B − A</td><td class=\"eq\">=</td><td>0; −36; −36; −36; +139</td></tr><tr><td>Skurðpunktur</td><td class=\"eq\">=</td><td>IRR mismunarflæðisins</td><td class=\"eq\">=</td><td>13,2%</td></tr></table></div><p>Undir 13,2% er B betra (síðbúið flæði vegur meira þegar krafan er lág); yfir honum er A betra. WACC (9,2%) er undir skurðpunktinum, svo B.</p>",
      "case": "K6"
    },
    {
      "id": "K6-11",
      "topic": "F9",
      "level": 1,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 11",
      "q": "Hver er endurgreiðslutími verkefnis A?",
      "type": "mc",
      "o": [
        "2,78 ár",
        "4,00 ár",
        "3,00 ár",
        "2,28 ár"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Endurgreiðslutími</td><td class=\"eq\">=</td><td>2 + (100 − 72) / 36</td><td class=\"eq\">=</td><td>2,78 ár</td></tr></table></div>B endurgreiðist ekki fyrr en á ári 4. Endurgreiðslutíminn hunsar tímavirði og flæði eftir endurgreiðslu.<ul class=\"traps\"><li><b>2,28 ár</b> deilir því sem vantar (28) með fjárfestingunni í stað flæðis ársins.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K6-12",
      "topic": "F9",
      "level": 2,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 12",
      "q": "Hvernig á að fara með 8 m.kr. markaðsrannsóknina í NPV-útreikningnum?",
      "type": "mc",
      "o": [
        "Sleppa henni: hún er sokkinn kostnaður sem breytist ekki hvort sem verkefnið er valið",
        "Bæta henni við upphafsfjárfestingu beggja verkefna",
        "Draga hana aðeins frá NPV verkefnisins sem er valið",
        "Dreifa henni jafnt á árin 1–4"
      ],
      "a": 0,
      "e": "Aðeins viðbótarsjóðstreymi sem ræðst af ákvörðuninni telst með. Sokkinn kostnaður er þegar greiddur; fórnarkostnaður og sjálfsát teljast hins vegar.",
      "case": "K6"
    },
    {
      "id": "K6-13",
      "topic": "F10",
      "level": 2,
      "source": "new",
      "src": "Verkefni Sindra hf., spurning 13",
      "q": "Hver er ógíruð beta Sindra?",
      "type": "mc",
      "o": [
        "1,00",
        "0,93",
        "1,11",
        "1,96"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>D/E</td><td class=\"eq\">=</td><td>500 / 1.000</td><td class=\"eq\">=</td><td>0,5</td></tr><tr><td>β<sub>Ó</sub></td><td class=\"eq\">=</td><td>β<sub>G</sub> / [1 + (1 − T) · D/E]</td><td class=\"eq\">=</td><td>1,4 / (1 + 0,8 · 0,5)</td><td class=\"eq\">=</td><td>1,00</td></tr></table></div><ul class=\"traps\"><li><b>0,93</b> gleymir skattinum.</li><li><b>1,11</b> notar D/(D + E) í stað D/E.</li></ul>",
      "case": "K6"
    },
    {
      "id": "K7-1",
      "topic": "F7",
      "level": 1,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 1",
      "q": "Hver var meðalávöxtun Ísfoldar á ári 2021–2025?",
      "type": "mc",
      "o": [
        "8,00%",
        "40,00%",
        "6,00%",
        "7,61%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>R̄</td><td class=\"eq\">=</td><td>(14 − 6 + 20 + 2 + 10) / 5</td><td class=\"eq\">=</td><td>8,00%</td></tr></table></div><ul class=\"traps\"><li><b>40,00%</b> er summan, ekki meðaltalið.</li><li><b>7,61%</b> er rúmfræðilegt meðaltal; spurt er um einfalt meðaltal.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-2",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 2",
      "q": "Hvert er sögulegt staðalfrávik ávöxtunar Ísfoldar?",
      "type": "mc",
      "o": [
        "10,20%",
        "9,12%",
        "104,00",
        "7,62%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Σ(R − R̄)²</td><td class=\"eq\">=</td><td>36 + 196 + 144 + 36 + 4</td><td class=\"eq\">=</td><td>416</td></tr><tr><td>s</td><td class=\"eq\">=</td><td>√(416 / (5 − 1))</td><td class=\"eq\">=</td><td>10,20%</td></tr></table></div><ul class=\"traps\"><li><b>9,12%</b> deilir með T í stað T − 1; sögulegt úrtak deilir með T − 1.</li><li><b>104,00</b> er dreifnin.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-3",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 3",
      "q": "Hver er fráviksstuðull (CV) Ísfoldar?",
      "type": "mc",
      "o": [
        "1,27",
        "0,78",
        "1,14",
        "13,00"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>CV</td><td class=\"eq\">=</td><td>s / R̄</td><td class=\"eq\">=</td><td>10,20 / 8</td><td class=\"eq\">=</td><td>1,27</td></tr></table></div>Áhætta á hverja einingu ávöxtunar.<ul class=\"traps\"><li><b>0,78</b> deilir öfugt.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-4",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 4",
      "q": "Ef ávöxtun Ísfoldar er normaldreifð með sama meðaltal og staðalfrávik og áður, á hvaða bili lendir hún með um 95% líkum?",
      "type": "mc",
      "o": [
        "−12,40% til 28,40%",
        "−2,20% til 18,20%",
        "−22,59% til 38,59%",
        "−10,24% til 26,24%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>95% bil</td><td class=\"eq\">=</td><td>R̄ ± 2s</td><td class=\"eq\">=</td><td>8% ± 2 · 10,20%</td><td class=\"eq\">=</td><td>−12,40% til 28,40%</td></tr></table></div>±1s nær yfir um 68%, ±2s um 95% og ±3s um 99,7%.<ul class=\"traps\"><li><b>−2,20% til 18,20%</b> er ±1s (68%).</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-5",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 5",
      "q": "Hver er samdreifni (Cov) ávöxtunar Ísfoldar og markaðarins, sem tugabrot?",
      "type": "mc",
      "o": [
        "0,0076",
        "0,0061",
        "0,0058",
        "0,0104"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Σ(R<sub>I</sub> − R̄<sub>I</sub>)(R<sub>M</sub> − R̄<sub>M</sub>)</td><td class=\"eq\">=</td><td>6·4 + (−14)(−12) + 12·8 + (−6)(−2) + 2·2</td><td class=\"eq\">=</td><td>304 (%²)</td></tr><tr><td>Cov</td><td class=\"eq\">=</td><td>304 / 4</td><td class=\"eq\">=</td><td>76 %² = 0,0076</td></tr></table></div><ul class=\"traps\"><li><b>0,0061</b> deilir með T = 5.</li><li><b>0,0058</b> er dreifni markaðarins.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-6",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 6",
      "q": "Hver er beta Ísfoldar út frá sögulegu gögnunum?",
      "type": "mc",
      "o": [
        "1,31",
        "0,98",
        "1,34",
        "0,76"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>σ<sub>M</sub>²</td><td class=\"eq\">=</td><td>(16 + 144 + 64 + 4 + 4) / 4</td><td class=\"eq\">=</td><td>58</td></tr><tr><td>β</td><td class=\"eq\">=</td><td>Cov / σ<sub>M</sub>²</td><td class=\"eq\">=</td><td>76 / 58</td><td class=\"eq\">=</td><td>1,31</td></tr></table></div><ul class=\"traps\"><li><b>0,98</b> er fylgnin.</li><li><b>1,34</b> er s<sub>I</sub> / s<sub>M</sub>; það er beta aðeins ef fylgnin er 1.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-7",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 7",
      "q": "Hver er fylgni (ρ) ávöxtunar Ísfoldar og markaðarins?",
      "type": "mc",
      "o": [
        "0,98",
        "1,31",
        "0,78",
        "0,73"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>ρ</td><td class=\"eq\">=</td><td>Cov / (s<sub>I</sub> · s<sub>M</sub>)</td><td class=\"eq\">=</td><td>76 / (10,20 · 7,62)</td><td class=\"eq\">=</td><td>0,98</td></tr></table></div>Fylgni er alltaf á milli −1 og 1; beta getur verið hvað sem er.",
      "case": "K7"
    },
    {
      "id": "K7-8",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 8",
      "q": "Hver er ávöxtunarkrafa Ísfoldar samkvæmt CAPM, með betunni úr gögnunum?",
      "type": "mc",
      "o": [
        "10,55%",
        "15,79%",
        "11,79%",
        "8,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>k</td><td class=\"eq\">=</td><td>4% + 1,31 · (9% − 4%)</td><td class=\"eq\">=</td><td>10,55%</td></tr></table></div><ul class=\"traps\"><li><b>15,79%</b> notar markaðsávöxtunina (9%) sem áhættuálag.</li><li><b>8,00%</b> er söguleg meðalávöxtun, ekki krafa.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-9",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 9",
      "q": "Hvað segir spá greiningaraðilans (12%) um hlutabréf Ísfoldar?",
      "type": "mc",
      "o": [
        "Þau eru vanmetin: vænt ávöxtun (12%) er yfir kröfunni (10,55%), svo kaupa",
        "Þau eru ofmetin: vænt ávöxtun (12%) er yfir kröfunni (10,55%), svo selja",
        "Þau eru rétt verðlögð, því beta er yfir 1",
        "Þau eru ofmetin, því söguleg ávöxtun (8%) er undir spánni"
      ],
      "a": 0,
      "e": "Vænt ávöxtun > krafa ⇒ vanmetið: verðið er of lágt miðað við væntingarnar og á eftir að hækka.",
      "case": "K7"
    },
    {
      "id": "K7-10",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 10",
      "q": "Hver var heildarávöxtun Ísfoldar yfir öll fimm árin (með vaxtavöxtum)?",
      "type": "mc",
      "o": [
        "44,28%",
        "40,00%",
        "46,93%",
        "8,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>R</td><td class=\"eq\">=</td><td>1,14 · 0,94 · 1,20 · 1,02 · 1,10 − 1</td><td class=\"eq\">=</td><td>44,28%</td></tr></table></div><ul class=\"traps\"><li><b>40,00%</b> leggur árin saman í stað þess að margfalda.</li><li><b>46,93%</b> ávaxtar meðaltalið.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-11",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 11",
      "q": "Hver var ávöxtun Ísfoldar á ársgrundvelli yfir fimm árin (rúmfræðilegt meðaltal)?",
      "type": "mc",
      "o": [
        "7,61%",
        "8,00%",
        "8,86%",
        "9,60%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Á ári</td><td class=\"eq\">=</td><td>(1 + 44,28%)<sup>1/5</sup> − 1</td><td class=\"eq\">=</td><td>7,61%</td></tr></table></div>Rúmfræðilegt meðaltal er alltaf lægra en einfalt meðaltal þegar ávöxtunin sveiflast.<ul class=\"traps\"><li><b>8,86%</b> deilir heildarávöxtuninni með 5.</li><li><b>8,00%</b> er einfalt meðaltal.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-12",
      "topic": "F7",
      "level": 2,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 12",
      "q": "Fjárfestir setur 70% í Ísfold og 30% í skuldabréfasjóðinn. Hver er vænt ávöxtun safnsins, miðað við spá greiningaraðilans?",
      "type": "mc",
      "o": [
        "9,90%",
        "7,10%",
        "8,50%",
        "17,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>E(R<sub>p</sub>)</td><td class=\"eq\">=</td><td>0,7 · 12% + 0,3 · 5%</td><td class=\"eq\">=</td><td>9,90%</td></tr></table></div><ul class=\"traps\"><li><b>7,10%</b> víxlar vigtunum.</li><li><b>8,50%</b> er einfalt meðaltal án vigta.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-13",
      "topic": "F7",
      "level": 3,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 13",
      "q": "Hvert er staðalfrávik safnsins (70% Ísfold, 30% skuldabréfasjóður), með sögulega staðalfrávikinu fyrir Ísfold?",
      "type": "mc",
      "o": [
        "7,01%",
        "8,04%",
        "7,20%",
        "49,20"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>σ<sub>p</sub>²</td><td class=\"eq\">=</td><td>0,7² · 104,00 + 0,3² · 3² + 2 · 0,7 · 0,3 · (−0,2) · 10,20 · 3</td><td class=\"eq\">=</td><td>49,20</td></tr><tr><td>σ<sub>p</sub></td><td class=\"eq\">=</td><td>7,01%</td></tr></table></div>Neikvæð fylgni lækkar áhættu safnsins enn frekar.<ul class=\"traps\"><li><b>8,04%</b> er vegið meðaltal staðalfrávikanna (á aðeins við ef ρ = 1).</li><li><b>7,20%</b> sleppir fylgniliðnum.</li><li><b>49,20</b> er dreifnin.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K7-14",
      "topic": "F7",
      "level": 1,
      "source": "new",
      "src": "Ísfold hf. og markaðurinn, spurning 14",
      "q": "Hver er beta safnsins (70% Ísfold, 30% skuldabréfasjóður)?",
      "type": "mc",
      "o": [
        "0,95",
        "1,41",
        "0,71",
        "0,92"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>β<sub>p</sub></td><td class=\"eq\">=</td><td>0,7 · 1,31 + 0,3 · 0,1</td><td class=\"eq\">=</td><td>0,95</td></tr></table></div>Beta safns er vegið meðaltal.<ul class=\"traps\"><li><b>0,92</b> gleymir betu sjóðsins.</li></ul>",
      "case": "K7"
    },
    {
      "id": "K8-1",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 1",
      "q": "Hverjir eru innbyggðir 1 árs framvirkir vextir frá ári 1 til árs 2?",
      "type": "mc",
      "o": [
        "7,00%",
        "7,75%",
        "7,50%",
        "15,56%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>f<sub>1,2</sub></td><td class=\"eq\">=</td><td>1,075² / 1,08 − 1</td><td class=\"eq\">=</td><td>7,00%</td></tr></table></div><ul class=\"traps\"><li><b>7,75%</b> er einfalt meðaltal 1 og 2 ára krafna.</li><li><b>15,56%</b> er heildarávöxtun 2 ára bréfsins, ekki framvirkir vextir.</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-2",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 2",
      "q": "Krafan lækkar með líftíma (8,0% → 7,2%). Hvað segir væntingakenningin um það?",
      "type": "mc",
      "o": [
        "Markaðurinn væntir þess að skammtímavextir lækki",
        "Fjárfestar krefjast lægra álags fyrir löng bréf",
        "Löng bréf eru seljanlegri en stutt",
        "Verðbólga verður hærri eftir þrjú ár en næsta árið"
      ],
      "a": 0,
      "e": "Væntingakenningin: langir vextir endurspegla vænta skammtímavexti. Niðurhallandi ferill = væntingar um lægri vexti (oft fyrirboði samdráttar). Framvirku vextirnir (7,0%) eru undir 1 árs vöxtunum (8,0%).",
      "case": "K8"
    },
    {
      "id": "K8-3",
      "topic": "F3",
      "level": 1,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 3",
      "q": "Hverjar eru verðbólguvæntingar markaðarins til næstu þriggja ára?",
      "type": "mc",
      "o": [
        "4,20%",
        "4,08%",
        "5,00%",
        "3,00%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>π<sup>e</sup><sub>3</sub></td><td class=\"eq\">=</td><td>RIKB 3 ára − RIKS 3 ára</td><td class=\"eq\">=</td><td>7,2 − 3,0</td><td class=\"eq\">=</td><td>4,20%</td></tr></table></div>Sérvenja námskeiðsins: verðbólguvæntingar úr RIKB og RIKS með einföldum frádrætti.<ul class=\"traps\"><li><b>4,08%</b> notar nákvæma Fisher; hún á við raunvexti láns, ekki RIKB − RIKS.</li><li><b>5,00%</b> notar 1 árs kröfuna.</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-4",
      "topic": "F3",
      "level": 2,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 4",
      "q": "Hvert er gjaldþrotaálag (DRP) skuldabréfs Lóns?",
      "type": "mc",
      "o": [
        "1,20%",
        "1,80%",
        "1,00%",
        "2,40%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>DRP</td><td class=\"eq\">=</td><td>krafa Lóns − krafa ríkisbréfs (3 ár) − LP</td><td class=\"eq\">=</td><td>9,0 − 7,2 − 0,6</td><td class=\"eq\">=</td><td>1,20%</td></tr></table></div><ul class=\"traps\"><li><b>1,80%</b> gleymir seljanleikaálaginu (það er DRP + LP).</li><li><b>1,00%</b> ber saman við 1 árs ríkisbréfið; líftíminn verður að vera sá sami.</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-5",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 5",
      "q": "Hvert er verð RIKB 29?",
      "type": "mc",
      "o": [
        "96,86",
        "100,00",
        "81,17",
        "94,85"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>P</td><td class=\"eq\">=</td><td>6 · [1 − 1,072<sup>−3</sup>] / 0,072 + 100 / 1,072³</td><td class=\"eq\">=</td><td>15,69 + 81,17</td><td class=\"eq\">=</td><td>96,86</td></tr></table></div><ul class=\"traps\"><li><b>81,17</b> er aðeins núvirði nafnverðsins; vaxtagreiðslurnar vantar.</li><li><b>94,85</b> núvirðir með 1 árs kröfunni (8%).</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-6",
      "topic": "F5",
      "level": 1,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 6",
      "q": "Selst RIKB 29 yfir, á eða undir pari?",
      "type": "mc",
      "o": [
        "Undir pari, því krafan (7,2%) er hærri en nafnvextirnir (6%)",
        "Yfir pari, því krafan (7,2%) er hærri en nafnvextirnir (6%)",
        "Á pari, því ríkisbréf eru áhættulaus",
        "Undir pari, því ferillinn er niðurhallandi"
      ],
      "a": 0,
      "e": "Krafa &gt; nafnvextir ⇒ P &lt; par; krafa = nafnvextir ⇒ P = par; krafa &lt; nafnvextir ⇒ P &gt; par.",
      "case": "K8"
    },
    {
      "id": "K8-7",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 7",
      "q": "Hverjir eru áfallnir vextir af RIKB 29 þegar 90 dagar eru liðnir frá síðustu vaxtagreiðslu?",
      "type": "mc",
      "o": [
        "1,50 kr.",
        "1,48 kr.",
        "4,50 kr.",
        "6,00 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Áfallnir vextir</td><td class=\"eq\">=</td><td>c · dagar frá gjalddaga / 360</td><td class=\"eq\">=</td><td>6 · 90 / 360</td><td class=\"eq\">=</td><td>1,50 kr.</td></tr></table></div><ul class=\"traps\"><li><b>1,48 kr.</b> notar 365 daga ár.</li><li><b>4,50 kr.</b> notar dagana sem eru eftir að næstu greiðslu (270).</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-8",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 8",
      "q": "Kaupandi RIKB 29 greiðir 98,36 kr. (dirty price) 90 dögum eftir síðustu vaxtagreiðslu. Hvert er hreina verðið (clean price)?",
      "type": "mc",
      "o": [
        "96,86 kr.",
        "99,86 kr.",
        "98,36 kr.",
        "92,36 kr."
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>Clean</td><td class=\"eq\">=</td><td>dirty − áfallnir vextir</td><td class=\"eq\">=</td><td>98,36 − 1,50</td><td class=\"eq\">=</td><td>96,86 kr.</td></tr></table></div>Skráða verðið er hreint verð; kaupandinn greiðir seljanda líka áfallnu vextina.<ul class=\"traps\"><li><b>99,86 kr.</b> leggur áfallnu vextina við í stað þess að draga þá frá.</li><li><b>92,36 kr.</b> dregur frá heila vaxtagreiðslu.</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-9",
      "topic": "F5",
      "level": 1,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 9",
      "q": "Hver er vaxtaávöxtun (current yield) RIKB 29?",
      "type": "mc",
      "o": [
        "6,19%",
        "6,00%",
        "7,20%",
        "1,20%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>CY</td><td class=\"eq\">=</td><td>c / P</td><td class=\"eq\">=</td><td>6 / 96,86</td><td class=\"eq\">=</td><td>6,19%</td></tr></table></div>Current yield tekur aðeins vaxtagreiðsluna; YTM (7,2%) tekur líka hækkunina upp í nafnverð.",
      "case": "K8"
    },
    {
      "id": "K8-10",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 10",
      "q": "Nálgið ávöxtunarkröfu (YTM) skuldabréfs Bjargs.",
      "type": "mc",
      "o": [
        "5,98%",
        "5,18%",
        "5,00%",
        "6,09%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>YTM</td><td class=\"eq\">=</td><td>[c + (Par − P)/n] / [(Par + P)/2]</td><td class=\"eq\">=</td><td>[5 + 3,50/4] / 98,25</td><td class=\"eq\">=</td><td>5,98%</td></tr></table></div><ul class=\"traps\"><li><b>5,18%</b> er vaxtaávöxtunin (current yield); hún sleppir hækkuninni upp í nafnverð.</li><li><b>6,09%</b> deilir með verðinu í stað meðaltals verðs og nafnverðs.</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-11",
      "topic": "F5",
      "level": 3,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 11",
      "q": "Ef RIKB 29 greiddi 3 kr. á hálfs árs fresti í stað 6 kr. einu sinni á ári (sama krafa, 7,2%), hvert væri verðið samkvæmt íslensku leiðinni?",
      "type": "mc",
      "o": [
        "97,14",
        "96,81",
        "96,86",
        "98,64"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>P</td><td class=\"eq\">=</td><td>3/1,072<sup>0,5</sup> + 3/1,072<sup>1</sup> + … + 103/1,072<sup>3</sup></td><td class=\"eq\">=</td><td>97,14</td></tr></table></div><p>Íslenska leiðin: hver greiðsla núvirt með árlegu kröfunni í brotnu veldi. Bandaríska leiðin (3,6% á hálfu ári, 6 tímabil) gæfi 96,81.</p><ul class=\"traps\"><li><b>96,81</b> er bandaríska leiðin; hún á aðeins við ef beðið er um hana.</li><li><b>96,86</b> er verðið með einni greiðslu á ári.</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-12",
      "topic": "F5",
      "level": 2,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 12",
      "q": "Á bandarískum markaði er krafa bréfs með greiðslum tvisvar á ári gefin upp sem 7,2%. Hverjir eru samsvarandi virkir ársvextir (EAY)?",
      "type": "mc",
      "o": [
        "7,33%",
        "7,20%",
        "7,47%",
        "3,60%"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>EAY</td><td class=\"eq\">=</td><td>(1 + 0,072/2)² − 1</td><td class=\"eq\">=</td><td>7,33%</td></tr></table></div>Íslenska leiðin með EAY gefur sama verð og bandaríska leiðin með r.<ul class=\"traps\"><li><b>7,47%</b> eru samfelldir vextir.</li><li><b>3,60%</b> er krafan á hálfu ári.</li></ul>",
      "case": "K8"
    },
    {
      "id": "K8-13",
      "topic": "F5",
      "level": 1,
      "source": "new",
      "src": "Ríkisbréfamarkaðurinn í desember, spurning 13",
      "q": "Hvert er verð 3 ára núllvaxtabréfs (kúlubréfs) ríkisins með nafnverð 100?",
      "type": "mc",
      "o": [
        "81,17",
        "79,38",
        "82,24",
        "96,86"
      ],
      "a": 0,
      "e": "<div class=\"f\"><table class=\"cl\"><tr><td>P</td><td class=\"eq\">=</td><td>Par / (1 + r)<sup>n</sup></td><td class=\"eq\">=</td><td>100 / 1,072³</td><td class=\"eq\">=</td><td>81,17</td></tr></table></div><ul class=\"traps\"><li><b>79,38</b> notar 1 árs kröfuna; 3 ára bréf er núvirt með 3 ára kröfunni.</li><li><b>82,24</b> notar flata vexti.</li></ul>",
      "case": "K8"
    }
  ],
  "cases": {
    "K1": {
      "title": "Fjörður hf.",
      "html": "<p>Fjörður hf. íhugar nýja framleiðslulínu. Hún kostar 50 m.kr. í dag og skilar eftirfarandi sjóðstreymi eftir skatt:</p>\n<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Ár</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><th>m.kr.</th><td class=\"mono\">−50</td><td class=\"mono\">12</td><td class=\"mono\">15</td><td class=\"mono\">18</td><td class=\"mono\">15</td><td class=\"mono\">10</td></tr></tbody></table></div>\n<p>Fjármagnsskipan Fjarðar á markaðsvirði er 40% vaxtaberandi skuldir og 60% eigið fé. Ávöxtunarkrafa skulda fyrir skatt er 7,5% og tekjuskattur 20%. Áhættulausir vextir eru 3,5%, áhættuálag markaðarins 6% og beta hlutabréfa Fjarðar (gíruð) 1,25. Verkefnið hefur sömu áhættu og fyrirtækið í heild.</p>"
    },
    "K2": {
      "title": "Skuldabréfamarkaðurinn",
      "html": "<p>Í dag er ávöxtunarkrafa ríkisbréfa eftirfarandi:</p>\n<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Líftími</th><th>Óverðtryggt (RIKB)</th><th>Verðtryggt (RIKS)</th></tr></thead><tbody><tr><th>1 ár</th><td class=\"mono\">7,0%</td><td class=\"mono\">–</td></tr><tr><th>2 ár</th><td class=\"mono\">6,6%</td><td class=\"mono\">–</td></tr><tr><th>5 ár</th><td class=\"mono\">6,2%</td><td class=\"mono\">2,4%</td></tr><tr><th>10 ár</th><td class=\"mono\">6,5%</td><td class=\"mono\">2,6%</td></tr></tbody></table></div>\n<p>Hraun hf. hefur gefið út óverðtryggt skuldabréf til 5 ára, nafnverð 100, með 8% árlegum nafnvöxtum (ein greiðsla á ári). Ávöxtunarkrafa markaðarins á bréfið er 7,9%, þar af er seljanleikaálag 0,5%. Seðlabankinn spáir 3,5% verðbólgu næstu 12 mánuði.</p>\n<p>Nema annað sé tekið fram gilda sérvenjur námskeiðsins: árlegir vaxtavextir og íslenska leiðin.</p>"
    },
    "K3": {
      "title": "Jökull hf. og eignasafnið",
      "html": "<p>Jökull hf. greiddi nýlega 4,00 kr. í arð á hlut. Greiningaraðilar vænta 10% vaxtar arðs næstu tvö árin og 4% árlegs vaxtar eftir það til frambúðar. Beta Jökuls er 1,2, áhættulausir vextir 4% og vænt ávöxtun markaðarins 10%.</p>\n<p>Gengi Jökuls í Kauphöllinni er 60 kr. á hlut. Fyrir ári var það 52 kr. og arðurinn (4 kr.) var greiddur á árinu. Hagnaður á hlut síðustu 12 mánuði var 8 kr.</p>\n<p>Sviðsmyndir fyrir ávöxtun Jökuls næsta árið:</p>\n<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Sviðsmynd</th><th>Líkur</th><th>Ávöxtun</th></tr></thead><tbody><tr><th>Samdráttur</th><td class=\"mono\">0,25</td><td class=\"mono\">−12%</td></tr><tr><th>Venjulegt árferði</th><td class=\"mono\">0,50</td><td class=\"mono\">12%</td></tr><tr><th>Uppsveifla</th><td class=\"mono\">0,25</td><td class=\"mono\">30%</td></tr></tbody></table></div>\n<p>Skuldabréfasjóður: vænt ávöxtun 5%, staðalfrávik 4% og beta 0,2. Fylgni milli Jökuls og sjóðsins er 0,2.</p>"
    },
    "K4": {
      "title": "Íbúðakaup Söru",
      "html": "<p>Sara kaupir íbúð á 70 m.kr. Hún á 14 m.kr. í útborgun og tekur 56 m.kr. lán til 25 ára. Bankinn býður tvo kosti:</p>\n<ul><li><b>Óverðtryggt jafngreiðslulán</b> með 8,5% föstum nafnvöxtum á ári, greitt mánaðarlega (vextir 8,5%/12 á mánuði, 300 greiðslur).</li>\n<li><b>Verðtryggt lán</b> með 3,9% föstum raunvöxtum; höfuðstóllinn hækkar með vísitölu neysluverðs.</li></ul>\n<p>Seðlabankinn spáir 3,5% verðbólgu á ári næstu árin.</p>"
    },
    "K5": {
      "title": "Kári og Hekla hf.",
      "html": "<p>Kári keypti 2.000 hluti í Heklu hf. á 4.000 kr. á hlut (8 m.kr.). Hann lagði fram 4 m.kr. í eigið fé og fékk 4 m.kr. að láni hjá verðbréfafyrirtæki á 8% ársvöxtum. Viðhaldskrafan er 30%. Hekla greiðir ekki arð.</p>\n<p>Í Kauphöllinni er kauptilboð (bid) í Heklu nú 3.980 kr. og sölutilboð (ask) 4.020 kr.</p>\n<p>Valréttir á Heklu til eins árs: kaupréttur með innlausnarverð 4.200 kr. kostar 150 kr. á hlut og söluréttur með innlausnarverð 3.800 kr. kostar 120 kr. á hlut.</p>\n<p>Hekla var skráð á markað fyrir ári. Þá voru seldar 5 milljónir nýrra hluta á útboðsverðinu 3.200 kr., þóknun fjárfestingarbankans (spread) var 4% og gengið í lok fyrsta viðskiptadags var 3.520 kr.</p>"
    },
    "K6": {
      "title": "Verkefni Sindra hf.",
      "html": "<p>Sindri hf. hefur 4 milljónir hluta útistandandi á genginu 250 kr. Bókfært eigið fé er 400 m.kr. Vaxtaberandi skuldir eru 500 m.kr. að markaðsvirði; ávöxtunarkrafa (YTM) skuldabréfa Sindra er 7% en nafnvextir þeirra 6%. Tekjuskattur er 20%, áhættulausir vextir 4%, áhættuálag markaðarins 5% og beta hlutabréfa Sindra 1,4.</p>\n<p>Sindri getur aðeins ráðist í annað af tveimur verkefnum (ósamrýmanleg). Bæði hafa sömu áhættu og fyrirtækið í heild. Sjóðstreymi eftir skatt, m.kr.:</p>\n<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Ár</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><th>Verkefni A</th><td class=\"mono\">−100</td><td class=\"mono\">36</td><td class=\"mono\">36</td><td class=\"mono\">36</td><td class=\"mono\">36</td></tr><tr><th>Verkefni B</th><td class=\"mono\">−100</td><td class=\"mono\">0</td><td class=\"mono\">0</td><td class=\"mono\">0</td><td class=\"mono\">175</td></tr></tbody></table></div>\n<p>Sindri hefur þegar greitt 8 m.kr. fyrir markaðsrannsókn vegna verkefnanna.</p>"
    },
    "K7": {
      "title": "Ísfold hf. og markaðurinn",
      "html": "<p>Árleg ávöxtun hlutabréfa Ísfoldar hf. og markaðsvísitölunnar síðustu fimm ár:</p>\n<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Ár</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr></thead><tbody><tr><th>Ísfold</th><td class=\"mono\">14%</td><td class=\"mono\">−6%</td><td class=\"mono\">20%</td><td class=\"mono\">2%</td><td class=\"mono\">10%</td></tr><tr><th>Markaðurinn</th><td class=\"mono\">10%</td><td class=\"mono\">−6%</td><td class=\"mono\">14%</td><td class=\"mono\">4%</td><td class=\"mono\">8%</td></tr></tbody></table></div>\n<p>Áhættulausir vextir eru 4% og spáð er að markaðurinn skili 9% næsta ár. Greiningaraðili spáir 12% ávöxtun Ísfoldar næsta ár.</p>\n<p>Skuldabréfasjóður hefur vænta ávöxtun 5%, staðalfrávik 3% og beta 0,1. Fylgni sjóðsins við Ísfold er −0,2.</p>"
    },
    "K8": {
      "title": "Ríkisbréfamarkaðurinn í desember",
      "html": "<p>Ávöxtunarkrafa ríkisbréfa í dag (árlegir vaxtavextir):</p>\n<div class=\"scroll\"><table class=\"tt\"><thead><tr><th>Líftími</th><th>Óverðtryggt (RIKB)</th><th>Verðtryggt (RIKS)</th></tr></thead><tbody><tr><th>1 ár</th><td class=\"mono\">8,0%</td><td class=\"mono\">–</td></tr><tr><th>2 ár</th><td class=\"mono\">7,5%</td><td class=\"mono\">–</td></tr><tr><th>3 ár</th><td class=\"mono\">7,2%</td><td class=\"mono\">3,0%</td></tr></tbody></table></div>\n<p><b>RIKB 29</b>: nafnverð 100, 6% nafnvextir greiddir einu sinni á ári, þrjú ár eftir og næsta vaxtagreiðsla eftir nákvæmlega eitt ár. Ávöxtunarkrafa þess er 7,2%.</p>\n<p><b>Lón hf.</b> hefur gefið út óverðtryggt fyrirtækjabréf til þriggja ára með 9,0% ávöxtunarkröfu; seljanleikaálag þess er 0,6%.</p>\n<p><b>Bjarg hf.</b>: skuldabréf með nafnverð 100, 5% árlegum nafnvöxtum og fjögur ár eftir kostar 96,50 kr.</p>\n<p>Nema annað sé tekið fram gilda sérvenjur námskeiðsins: árlegir vaxtavextir, íslenska leiðin og 360 daga ár.</p>"
    }
  },
  "rewrite": {
    "F1-1-4": {
      "q": "Í Covid dróst landsframleiðsla saman en eignaverð hækkaði á sama tíma. Hvað sýnir þetta dæmi?"
    },
    "F1-1-5": {
      "q": "Hvenær teljast fjármálamarkaðir <b>upplýsingahagkvæmir</b>?"
    },
    "F1-2-1": {
      "q": "Stjórn félags vill draga úr umboðsvanda gagnvart lífeyrissjóðum sem eiga stóran hlut og hugsa til langs tíma. Hvaða hvatakerfi samræmir hagsmunina best?"
    },
    "F1-2-4": {
      "q": "Tveir kostir til eins árs: A gefur 0 kr. (30%) eða 2.000 kr. (70%); B gefur 960 kr. eða 1.120 kr. (50/50), báðir af 1.000 kr. Hvor kosturinn er áhættusamari og hvers vegna?"
    },
    "F1-2-5": {
      "q": "Íslenski hlutabréfamarkaðurinn er ekki talinn mjög skilvirkur. Hvað leiðir af því, að öðru óbreyttu?"
    },
    "F1-DB1-4d": {
      "q": "Þú átt $1.000 og velur á milli tveggja kosta til eins árs: hlutabréf í fyrirtæki A skila $0 (ef A verður gjaldþrota) eða $2.400, og ríkisskuldabréf hefur væntigildið $1.025. Við hvaða líkur á gjaldþroti A yrðu væntigildi kostanna jöfn? <span class=\"hint\">Í prósentum, tveir aukastafir.</span>"
    },
    "F1-1-1": {
      "q": "Hvert eftirfarandi er <b>ekki</b> eitt af sex lögmálum fjármála?"
    },
    "F2-1-3": {
      "q": "Hvaða fullyrðing um forgangshlutabréf er rétt?"
    },
    "F2-2-4": {
      "q": "Sparnaður getur borist til fjárfestingar eftir þremur leiðum: beinni fjármögnun, í gegnum fjárfestingarbanka (hálfbein) og í gegnum fjármálastofnanir (óbein). Í hverri þeirra verða ný verðbréf til á <b>báðum endum</b>, bæði hjá sparandanum og lántakanum?"
    },
    "F2-1-2": {
      "q": "Hver eftirfarandi er <b>ekki</b> ein af fjórum helstu gerðum fjármálamarkaða?"
    },
    "F2-1-4": {
      "q": "Hvaða tvö peningamarkaðsverðbréf hafa <b>engan eftirmarkað</b>?"
    },
    "F2-DB1-2d": {
      "q": "Anna keypti íbúð á 60 m.kr. með 48 m.kr. láni og fasteignaverð féll um 25%. Tengdu þetta við bandaríska húsnæðismarkaðinn 2006–2008. Hvers vegna gátu heimili ekki einfaldlega selt húsin sín?"
    },
    "F3-G-inv": {
      "q": "Hvað gefur niðurhallandi (öfugur) vaxtaferill yfirleitt til kynna?"
    },
    "F3-G-30y": {
      "q": "Berðu saman 4% og 3% árlega ávöxtun (vaxtavexti) í 30 ár. Hversu mörgum <b>prósentustigum</b> minni er heildarávöxtunin á 3% en á 4%? <span class=\"hint\">Heil tala.</span>"
    },
    "F3-MID-E": {
      "q": "Á skuldabréfamarkaði eru í boði: verðtryggt ríkisbréf til 10 ára með 3,0% kröfu, óverðtryggt ríkisbréf til 7 ára með 7% kröfu og óverðtryggt ríkisbréf til 11 ára með 8% kröfu. Hverjar eru verðbólguvæntingar markaðarins til 10 ára ef brúað er línulega á milli óverðtryggðu bréfanna? Verðbólguvæntingar eru mismunur krafna óverðtryggðs og verðtryggðs bréfs."
    },
    "F3-R13": {
      "q": "Óverðtryggð ríkisbréf: 1 árs krafa 4,6%, 4 ára krafa 5,8%. Raunvextir eru taldir 1,4% á öllum líftímum og MRP er núll. Hver er vænt meðalverðbólga á ári fyrir <b>ár 2–4</b>? Notið einfalt reiknimeðaltal. <span class=\"hint\">Í prósentum, tveir aukastafir.</span>"
    },
    "F3-DB2-1b": {
      "q": "Innlán: 5,4% nafnvextir og 3,1% vænt verðbólga. Nákvæm Fisher gefur 2,23% raunvexti. Hversu mörgum <b>prósentustigum</b> skakkar nálguninni r ≈ i − π? <span class=\"hint\">Tveir aukastafir.</span>"
    },
    "F3-DB2-2b": {
      "q": "Tvö ríkisskuldabréf til eins árs: óverðtryggt með 7,2% kröfu og verðtryggt með 3,4% raunkröfu. Fjárfestirinn telur að verðbólga verði 4,5% næsta árið. Hvort bréfið ætti hann að velja?"
    },
    "F3-DB2-3b": {
      "q": "Fyrirtækjabréf ber 8,9% kröfu (RR 1,8%, IP 2,6%, MRP 0,9%, LP 0,4%), svo gjaldþrotaálagið er 3,2%. Sambærilegt ríkisskuldabréf með sama líftíma ber 6,1%. Er það í samræmi við gjaldþrotaálagið?"
    },
    "F3-DB2-5bc": {
      "q": "Lán: 4.200.000 kr. til 120 daga á 9% flötum ársvöxtum. Hver er vaxtakostnaðurinn sem hlutfall af höfuðstól yfir lánstímann (ekki á ársgrundvelli)? Miðað er við 360 daga ár. <span class=\"hint\">Í prósentum, tveir aukastafir.</span>"
    },
    "F3-DB2-6b": {
      "q": "Innlán: 2.500.000 kr. verða 2.723.187 kr. á 400 dögum með 8% ósamfelldum vaxtavöxtum. Hverjir eru virkir ársvextir (EAR)? Miðað er við 360 daga ár."
    },
    "F3-38-recap": {
      "q": "Banki: heildareignir 380 ma.kr., almennt eigið fé 22 ma.kr. (common equity ratio 5,79%). Fasteignaveðlánin (160 ma.kr.) falla um 10% í virði. Hversu mikið nýtt hlutafé (ma.kr.) þarf bankinn að sækja til að ná aftur fyrra common equity hlutfalli? <span class=\"hint\">Tveir aukastafir.</span>"
    },
    "F4-C1": {
      "q": "Tímavirði peninga er í raun ein jafna. Sýndu hvernig núvirði, framtíðarvirði jafngreiðslu og óhefðbundin jafngreiðsla leiða öll af FV = PV(1 + r)<sup>t</sup>."
    },
    "F4-DB3-1c": {
      "q": "20.000 kr. eru lagðar inn á 5% vöxtum í 6 ár. Hver er <b>munurinn</b> í krónum á framtíðarvirðinu með vaxtavöxtum og með flötum vöxtum? <span class=\"hint\">Tveir aukastafir.</span>"
    },
    "F4-DB3-4b": {
      "q": "Sparnaður: 12.000 kr. á ári í 10 ár á 6%, lagt inn í <b>upphafi</b> hvers árs. Hvert er framtíðarvirðið? <span class=\"hint\">Námundið að næstu krónu.</span>"
    },
    "F4-DB3-5bc": {
      "q": "Valið stendur á milli 80.000 kr. í lok hvers árs í 8 ár og 450.000 kr. í dag. Við 7% ávöxtunarkröfu eru 80.000 kr. á ári betri. Nú er krafan 10%. Hvor er betri og hvers vegna breytist niðurstaðan?"
    },
    "F5-DB4-1b": {
      "q": "Skuldabréf: 6% nafnvextir árlega, 5 ár eftir, nafnverð 100. Hvert er verðið ef ávöxtunarkrafan er 6%, og hvers vegna?"
    },
    "F5-DB4-1c": {
      "q": "Skuldabréf: 6% nafnvextir árlega, 5 ár eftir, nafnverð 100. Hvert er verðið ef krafan er 5%? <span class=\"hint\">Tveir aukastafir.</span>"
    },
    "F5-DB4-1d": {
      "q": "Skuldabréf (6% nafnvextir árlega, nafnverð 100, 5 ár eftir) kostar 92,01 kr. Nálgið ávöxtunarkröfuna með YTM ≈ (C + (F − P)/n) / ((F + P)/2). <span class=\"hint\">Í prósentum, tveir aukastafir.</span>"
    },
    "F5-DB4-2b": {
      "q": "Skuldabréf (3 kr. á hálfs árs fresti, 5 ár, nafnverð 100, krafa 7%). Reiknið verðið með <b>íslensku leiðinni</b> (árlegir vaxtavextir). <span class=\"hint\">Tveir aukastafir.</span>"
    },
    "F5-DB4-7b": {
      "q": "Hlutabréf: síðasti arður D<sub>0</sub> = $2,40, vöxtur g = 4% á ári og ávöxtunarkrafa r = 9% (Gordon). Hvert er virði þess eftir eitt ár, rétt eftir að fyrsta arðgreiðslan hefur verið greidd (P<sub>1</sub>)? <span class=\"hint\">Fjórir aukastafir.</span>"
    },
    "F5-DB4-7d": {
      "q": "Hlutabréf með síðasta arð D<sub>0</sub> = $2,40 og vöxt g = 4% á ári (Gordon) kostar í raun $40 á markaði. Hvaða ávöxtunarkrafa er innbyggð í verðið? <span class=\"hint\">Í prósentum, tveir aukastafir.</span>"
    },
    "F5-DB4-7e": {
      "q": "Ávöxtunarkrafan á hlutabréfi (síðasti arður D<sub>0</sub> = $2,40, vöxtur g = 4%, Gordon) hækkar úr 9% í 10%. Um hve mörg prósent breytist verðið? <span class=\"hint\">Í prósentum, tveir aukastafir (neikvæð tala ef lækkun).</span>"
    },
    "F6-DB5-4b": {
      "q": "Fjárfestir kaupir 2.000 hluti á $40 með $40.000 eigin fé og $40.000 láni (engir vextir). Verðið lækkar í $32. Hver er ávöxtun hans á eigið fé? <span class=\"hint\">Í prósentum, heil tala (neikvæð ef tap).</span>"
    },
    "F6-DB5-4d": {
      "q": "Fjárfestir (2.000 hlutir keyptir á $40 með $40.000 láni, engir vextir). Viðhaldstryggingaþörfin er 25%. Við hvaða verð á hlut fær hann veðkall? <span class=\"hint\">Tveir aukastafir.</span>"
    },
    "F6-DB5-1c": {
      "q": "Fyrirtæki býður út 120 milljón hluti með hollensku uppboði. Tilboð (verð á hlut; milljónir hluta): A 41,50; 25 · B 40,60; 30 · C 42,00; 20 · D 41,00; 20 · E 41,80; 30 · F 41,20; 15. Með 100 milljón hlutum yrði útboðsverðið $41,00. Hvert verður útboðsverðið og heildarandvirðið, og hvers vegna lækkar verð á hlut þótt andvirðið hækki?"
    },
    "F6-G-good": {
      "q": "Hvert eftirfarandi er <b>ekki</b> einn af fjórum þáttum sem einkenna góðan verðbréfamarkað?"
    },
    "F7-DB6b-1e": {
      "q": "Greinandi metur Coca-Cola (KO) og Microsoft (MSFT) í þremur sviðsmyndum og telur nú meiri líkur á samdrætti: 20% góðæri, 40% venjulegt, 40% samdráttur. Ávöxtun í hverri sviðsmynd er óbreytt (KO 12/9/2%, MSFT 40/20/−15%). Reiknið vænta ávöxtun og staðalfrávik beggja á ný. Hvort félagið verður fyrir meiri áhrifum og hvað segir það um næmni fyrir hagsveiflum?"
    },
    "F7-DB7-1a": {
      "q": "Eignasafn með 50% í Coca-Cola og 50% í Microsoft (árleg ávöxtun 2016–2025):<table class=\"dt\"><thead><tr><th>Ár</th><th>R<sub>KO</sub></th><th>R<sub>MSFT</sub></th></tr></thead><tbody><tr><td>2016</td><td>−0,23%</td><td>14,65%</td></tr><tr><td>2017</td><td>14,23%</td><td>40,22%</td></tr><tr><td>2018</td><td>6,60%</td><td>20,75%</td></tr><tr><td>2019</td><td>20,27%</td><td>57,12%</td></tr><tr><td>2020</td><td>2,04%</td><td>42,37%</td></tr><tr><td>2021</td><td>11,03%</td><td>52,24%</td></tr><tr><td>2022</td><td>10,40%</td><td>−27,94%</td></tr><tr><td>2023</td><td>−4,46%</td><td>57,96%</td></tr><tr><td>2024</td><td>8,94%</td><td>12,91%</td></tr><tr><td>2025</td><td>15,56%</td><td>15,54%</td></tr></tbody></table>Reiknið ávöxtun safnsins ár fyrir ár og síðan staðalfrávik þess (T − 1). <span class=\"hint\">Í prósentum, tveir aukastafir.</span>"
    },
    "F7-DB7-1c": {
      "q": "Coca-Cola eitt og sér hefur staðalfrávik 7,61%. Microsoft hefur 26,73%, meira en þrefalt. Fylgni ávöxtunar þeirra er ρ ≈ −0,04. Hvað gerist við staðalfrávikið ef safnið er 90% KO og 10% MSFT?"
    },
    "F7-G-neg": {
      "q": "Beta mælir hvernig eign hreyfist með markaðnum; gull hækkar oft þegar markaðurinn fellur. Hvaða pörun á eign og betu er rétt?"
    },
    "F10-G-cs": {
      "q": "Hvað er <b>fjármagnsskipan</b> (capital structure) fyrirtækis, ólíkt fjármálaskipan (financial structure)?"
    },
    "F10-G-riskint": {
      "q": "Fyrirtæki er með stór lán á <b>breytilegum</b> vöxtum og Seðlabankinn hækkar stýrivexti. Hvaða áhættu er hér um að ræða?"
    },
    "F10-C2": {
      "q": "Annars vegar er sagt að nota eigi WACC alls fyrirtækisins en ekki kostnað fjármögnunar hvers verkefnis. Hins vegar að nota eigi sérstakt WACC fyrir hvert verkefni. Hvernig fer þetta saman?"
    },
    "F10-N-ushape": {
      "q": "Skuldlaust fyrirtæki byrjar að auka skuldahlutfallið smám saman. Hvernig breytist WACC, og hvers vegna?"
    },
    "F1-1-3": {
      "q": "Hver eftirfarandi er <b>ekki</b> einn af fjórum meginþáttum fjármálakerfisins?"
    },
    "F1-3-C4": {
      "q": "Hvers vegna skiptir orðspor sérstaklega miklu máli á íslenskum fjármálamarkaði, og hvernig tengist það öðrum grundvallarlögmálum fjármála (tímavirði peninga, áhættu og ávöxtun, umboðsvanda)?"
    },
    "F3-C2": {
      "q": "Vaxtaferillinn breytist úr upphallandi í niðurhallandi. Hvað getur skýrt það samkvæmt hverri kenninganna þriggja um vaxtaferilinn (væntingakenningunni, seljanleikaálagskenningunni og markaðsskiptingarkenningunni), og hvernig myndir þú greina á milli skýringanna?"
    },
    "F4-C3": {
      "q": "Hærri ávöxtunarkrafa ríkisskuldabréfa getur magnað sjálfa sig upp: hærri vaxtagjöld auka halla og skuldir ríkisins, fjárfestar krefjast þá hærra álags og krafan hækkar enn. Lýstu þessum vítahring með eigin orðum og tengdu hann við liðina í r = RR + IP + DRP + MRP + LP."
    },
    "F3-DB2-4a": {
      "q": "Óverðtryggt ríkisskuldabréf með u.þ.b. 10 ára líftíma ber 7,80% ávöxtunarkröfu. Verðtryggt ríkisskuldabréf með sambærilegan líftíma ber 2,95%. Hverjar eru verðbólguvæntingar markaðarins til næstu u.þ.b. 10 ára? Notið einfalda nálgun (mismun krafnanna). <span class=\"hint\">Í prósentum, tveir aukastafir.</span>"
    },
    "F3-DB2-5a": {
      "q": "Fyrirtæki tekur 4.200.000 kr. lán til 120 daga á 9% flötum ársvöxtum. Hver er vaxtakostnaðurinn í krónum? Miðað er við 360 daga ár. <span class=\"hint\">Námundið að næstu krónu.</span>"
    },
    "F3-DB2-6a": {
      "q": "Anna og Bjarni leggja 2.500.000 kr. inn á reikning sem ber 8% árlega vaxtavexti (ósamfellda), greidda við innlausn. Hver er eign þeirra eftir 400 daga? Miðað er við 360 daga ár. <span class=\"hint\">Námundið að næstu krónu.</span>"
    },
    "F3-DB2-7": {
      "q": "Banki A býður 8% <b>samfellda</b> vexti á innlánum til 400 daga. Hver er eignin eftir 400 daga miðað við 2.500.000 kr. innlegg? Miðað er við 360 daga ár. <span class=\"hint\">Námundið að næstu krónu.</span>"
    },
    "F3-DB2-8": {
      "q": "Lítið fataframleiðslufyrirtæki fær pöntun frá erlendri verslunarkeðju: 200 flíkur á 12.000 kr. stk. Kostnaður hverrar flíkur er 8.500 kr. Fyrirtækið greiðir birgjum strax en verslunarkeðjan greiðir 60 dögum eftir afhendingu. Bankinn býður 60 daga lán fyrir kostnaðinum á 11% flötum ársvöxtum (360 daga ár).<br>\n  a) Heildarkostnaður, heildartekjur og hagnaður.<br>b) Kostnaður lánsins í krónum og sem hlutfall af láninu yfir 60 daga.<br>c) Ávöxtun fjárfestingarinnar (hagnaður / fjárfesting).<br>d) Á fyrirtækið að taka lánið? Rökstyðjið og reiknið hreinan ávinning."
    },
    "F4-DB3-7ab": {
      "q": "Þú leggur 2.000.000 kr. inn í 200 daga. Banki X býður 6% flata vexti (greidda í lokin) og banki Y 6% samfellda vexti. Hvaða fullyrðing er rétt? Miðað er við 360 daga ár."
    },
    "F4-G-jg": {
      "q": "Jón og Gunna leggja 1.000.000 kr. á reikning með 10% flötum ársvöxtum greiddum í lokin. Eftir 500 daga eiga þau 1.138.889 kr. Hverjir eru virkir ársvextir (EAR)? Miðað er við 360 daga ár. <span class=\"hint\">Í prósentum, tveir aukastafir.</span>"
    },
    "F7-DB7-2": {
      "q": "Mánaðarleg gögn sept. 2021 – sept. 2026 um leiðrétt lokaverð Coca-Cola (KO) og S&amp;P 500 gefa 60 mánaðarlegar ávöxtunartölur. Í okt. 2021 fór KO úr 45,3269 í 48,6959 og S&amp;P 500 úr 4.307,54 í 4.605,38. Úr öllum 60 tölunum: meðalávöxtun KO 1,182% á mánuði, S&amp;P 500 1,062%, Cov(R<sub>KO</sub>, R<sub>MKT</sub>) = 0,000646 og σ²<sub>MKT</sub> = 0,002035.<br>c) Reiknið mánaðarlega ávöxtun beggja í okt. 2021. d) Metið betu Coca-Cola með β = Cov(R<sub>KO</sub>, R<sub>MKT</sub>) / σ²<sub>MKT</sub>. e) Berið hana saman við betu 0,42, sem mæld var með vikulegum gögnum yfir annað tímabil. f) Reiknið vænta ávöxtun með CAPM, með RFR = 4,20% og áhættuálag markaðarins 4,23%."
    }
  },
  "genText": {
    "g-claims": [
      [
        "samkvæmt staðfestu röðinni í námskeiðinu",
        "í hefðbundinni kröfuröð"
      ]
    ],
    "g-bond": [
      [
        "samkvæmt venju námskeiðsins",
        "með íslensku leiðinni (hver greiðsla núvirt með árlegu kröfunni)"
      ]
    ],
    "g-flat": [
      [
        " flötum ársvöxtum",
        " flötum ársvöxtum (360 daga ár)"
      ],
      [
        "á flötum vöxtum",
        "á flötum vöxtum (360 daga ár)"
      ]
    ],
    "g-days": [
      [
        " daga á ",
        " daga (360 daga ár) á "
      ],
      [
        " dögum með ",
        " dögum (360 daga ár) með "
      ],
      [
        " daga. Banki X",
        " daga (360 daga ár). Banki X"
      ]
    ]
  }
};

/** @type {import('../schema.js').Course} */
export default adapt(meta, L);
