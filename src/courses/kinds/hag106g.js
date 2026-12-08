// HAG106G: tegundir dæma innan hvers flokks (gróf skipting, 2–5 í flokki), svo æfa megi eina gerð dæma í einu
// (views/practice.js, ?y=) og sjá kunnáttuna eftir tegundum á yfirlitinu (views/overview.js). Hvert dæmi og hver
// rafall er í nákvæmlega einni tegund; spjöld fylgja tegundinni sem þau fjalla um. Auðkennin eru auðkenni dæma og
// rafala í faginu (án forskeytis fags); rafall gildir á öllum stigum. Sjá engine/kinds.js.
//
// Reikni eða skilnings (engine/kinds.js, ?g=): rafalar, tölusvör og dæmi í skrefum eru reikni, spjöld skilnings og
// krossar reikni ef rétta svarið inniheldur tölu. `text` og `calc` eru krossarnir sem reglan flokkar rangt.

const g = (id, topic, name, ids) => ({ id, topic, name, ids: ids.trim().split(/\s+/) });

export default {
  groups: [
    // F1 · Fjármálaumhverfið
    g('f1-ev', 'F1', 'Væntigildi og val milli kosta', 'F1-DB1-4a F1-2-3 F1-2-4 F1-3-1 F1-DB1-4d g-ev'),
    g('f1-hug', 'F1', 'Lögmál fjármála, umboðsvandi og skilvirkni', `F1-1-1 F1-1-2 F1-1-3 F1-1-4 F1-1-5 F1-1-6 F1-2-1 F1-2-2
      F1-2-5 F1-2-6 F1-3-2 F1-3-3 F1-3-C1 F1-3-C2 F1-3-C3 F1-3-C4 L20-6`),

    // F2 · Markaðir, peningakerfi og stofnanir
    g('f2-ltv', 'F2', 'Eigið fé heimila og veðsetning (LTV)', 'F2-1-6 F2-2-1 F2-3-1 F2-DB1-1 F2-DB1-2ab F2-DB1-2c F2-DB1-2d g-ltv K4-1 K4-2 K4-3 K4-4'),
    g('f2-fx', 'F2', 'Gengi og ávöxtun fjárfesta', 'F2-2-2 F2-3-2 F2-DB1-6a F2-DB1-6b F2-DB1-3a F2-DB1-3c F2-3-C4 g-fx'),
    g('f2-bank', 'F2', 'Kröfuröð og eigið fé banka', 'F2-2-3 F2-DB1-5 F2-DB1-5b F2-DB1-7ab F2-DB1-7cd F2-DB1-7c F2-3-3 g-claims'),
    g('f2-hug', 'F2', 'Markaðir, stofnanir og kreppan 2008', `F2-1-1 F2-1-2 F2-1-3 F2-1-4 F2-1-5 F2-1-7 F2-2-4 F2-2-5 F2-2-6
      F2-2-7 F2-3-C1 F2-3-C2 F2-3-C3 L20-2 L20-3 L20-5 L20-39`),

    // F3 · Vextir
    g('f3-prem', 'F3', 'Vaxtajafnan: r = RR + IP + DRP + MRP + LP', 'F3-DB2-3a F3-DB2-3b F3-G-DRP L20-7 L20-8 L20-9a L20-9b M26-9 K2-4 L20-4 F3-C4 g-prem K8-4'),
    g('f3-fisher', 'F3', 'Fisher, verðtrygging og verðbólguvæntingar', `F3-DB2-1a F3-DB2-1b F3-DB2-2a F3-DB2-2b F3-DB2-4a F3-DB2-4b
      F3-G-olafur F3-R13 F3-MID-E F3-G-inf F3-G-ill L20-19 L20-22 M26-1 M26-5 M26-25 K2-1 K2-10 F3-C1 g-fisher K4-9 K4-10 K4-11 K4-12 K8-3`),
    g('f3-loan', 'F3', 'Vaxtakostnaður lána og innlána (360 dagar)', 'F3-DB2-5a F3-DB2-5bc F3-DB2-6a F3-DB2-6b F3-DB2-7 F3-DB2-8 F3-G-30y g-flat'),
    g('f3-curve', 'F3', 'Vaxtaróf: kenningar og framvirkir vextir', `F3-G-inv F3-G-liq F3-G-QE F3-MID-B L20-36 M26-7 M26-22 M26-23
      M26-24 K2-2 K2-3 K2-12 F3-C2 g-curve K8-1 K8-2`),
    g('f3-bank', 'F3', 'Eiginfjárhlutföll banka (3.8)', 'F3-38-tier1 F3-38-recap F3-C3 g-bank'),

    // F4 · Tímavirði peninga
    g('f4-single', 'F4', 'Stök greiðsla: FV, PV, vextir og tími', `F4-DB3-1a F4-DB3-1b F4-DB3-1c F4-DB3-1d F4-DB3-2a F4-DB3-2b
      F4-DB3-8a F4-DB3-8d F4-MID-8 L20-12 M26-15 M26-16 M26-29 F4-C1 g-tv`),
    g('f4-ear', 'F4', 'APR, EAR, samfelldir vextir og dagar', `F4-DB3-3a F4-DB3-3b F4-DB3-3c F4-DB3-3d F4-DB3-7ab F4-DB3-7c
      F4-DB3-8b F4-MID-29 F4-G-jg L20-1 L20-11 L20-40 M26-8 M26-12 M26-20 M26-28 M26-30 F4-C2 g-days K4-8`),
    g('f4-ann', 'F4', 'Jafngreiðslur', `F4-DB3-4a F4-DB3-4b F4-DB3-4c F4-DB3-5a F4-DB3-5bc F4-DB3-8c F4-N-pmtdue F4-MID-A
      L20-10 M26-4 M26-10 M26-18 g-ann K4-13`),
    g('f4-loan', 'F4', 'Jafngreiðslulán og eftirstöðvar', 'F4-DB3-6 F4-N-bal F4-C3 F4-C4 g-loan K4-5 K4-6 K4-7'),

    // F5 · Skuldabréf og hlutabréf
    g('f5-bond', 'F5', 'Verð skuldabréfa (íslenska og bandaríska leiðin)', `F5-DB4-1a F5-DB4-1b F5-DB4-1c F5-DB4-1d F5-DB4-2a
      F5-DB4-2b F5-DB4-2c K2-5 K2-6 K2-7 K2-8 L20-18a L20-18b M26-17 M26-27 F5-C3 g-bond g-eay K8-5 K8-10 K8-11 K8-12 K8-13`),
    g('f5-brisk', 'F5', 'Skuldabréf: milli gjalddaga, vaxtaáhætta og hugtök', `F5-DB4-3c F5-DB4-3 F5-DB4-4d F5-DB4-4 F5-MID-C
      F5-MID-F M26-6 M26-21 K2-9 K2-11 F5-G-call F5-G-ig F5-G-idx L20-17 L20-43 M26-2 M26-3 M26-13 F5-C1 F5-C4 K8-6 K8-7 K8-8 K8-9`),
    g('f5-ddm', 'F5', 'Arðgreiðslulíkön (Gordon og tveggja þrepa)', `F5-DB4-7a F5-DB4-7b F5-DB4-7d F5-DB4-7e F5-DB4-8c F5-DB4-8
      F5-G-gordon F5-G-fixed F5-G-2stage F5-MID-G M26-11 M26-14 M26-19 L20-21 K3-2 K3-3 K3-7 F5-C2 g-ddm`),
    g('f5-ret', 'F5', 'Ávöxtun hlutabréfa og kennitölur', `F5-DB4-5ab F5-DB4-5c F5-DB4-5de F5-DB4-6ab F5-DB4-6c F5-DB4-6d
      F5-G-9m L20-13 L20-14 L20-16 L20-34 K3-4 K3-5 K3-6 g-hpr g-quote K5-13 K7-10 K7-11`),

    // F6 · Útboð, viðskipti og afleiður
    g('f6-ipo', 'F6', 'Útboð: hollenskt uppboð og sölutrygging', 'F6-DB5-1a F6-DB5-1c F6-DB5-2a F6-DB5-2c F6-DB5-2d F6-G-uw F6-G-rights F6-C2 g-dutch K5-11 K5-12'),
    g('f6-trade', 'F6', 'Viðskipti: pantanir, verðbil og skortsala', 'F6-DB5-3a F6-DB5-3b F6-DB5-3c F6-G-short F6-G-good L20-23 L20-33 K5-5 K5-6'),
    g('f6-margin', 'F6', 'Gírun og veðkall', 'F6-DB5-4a F6-DB5-4b F6-DB5-4d F6-DB5-4e F6-N-lev L20-20a L20-20b F6-C1 g-margin K5-1 K5-2 K5-3 K5-4'),
    g('f6-opt', 'F6', 'Valréttir og afleiður', 'F6-DB5-5a F6-DB5-5c F6-DB5-5d F6-G-exxon F6-G-deriv L20-32 F6-C3 g-opt K5-7 K5-8 K5-9 K5-10'),

    // F7–F8 · Ávöxtun og áhætta
    g('f7-hist', 'F7', 'Ávöxtun og söguleg áhætta (meðaltal, σ, CV)', 'F7-G-ret F7-G-2y F7-DB6b-1a F7-DB6b-1b F7-DB6b-1c L20-41a L20-41b L20-41c g-hist K7-1 K7-2 K7-3 K7-4'),
    g('f7-scen', 'F7', 'Sviðsmyndir og eignasöfn', `F7-G-scen F7-DB6b-1d F7-DB6b-1e F7-G-port F7-DB7-1a F7-DB7-1c L20-25a L20-25b
      L20-25c K3-8 K3-9 K3-10 K3-11 K3-12 F7-C2 g-scen K7-12 K7-13`),
    g('f7-capm', 'F7', 'CAPM og beta', `F7-G-capm F7-G-beta F7-G-neg F7-N-rho F7-N-gordon F7-N-bp F7-DB7-2 L20-26 L20-35 K1-2
      K3-1 K3-13 F7-C1 g-capm K6-1 K7-5 K7-6 K7-7 K7-8 K7-9 K7-14`),
    g('f7-emh', 'F7', 'Áhættutegundir og skilvirkir markaðir', 'F7-G-sys F7-G-src F7-G-emh F7-G-info L20-15 L20-24 L20-42 F7-C3 K5-14'),

    // F9 · Arðsemismat fjárfestinga
    g('f9-npv', 'F9', 'NPV, PI og endurgreiðslutími', 'F9-G-npv F9-G-pi F9-G-pp F9-DB8-1 K1-4 K1-5 K1-7 L20-28 g-npv K6-5 K6-6 K6-11'),
    g('f9-irr', 'F9', 'IRR og MIRR', 'F9-G-irr F9-G-mirr F9-DB8-2 F9-DB8-3 F9-N-irr2 K1-6 K1-8 L20-27 F9-C2 g-irr g-mirr K6-7 K6-8'),
    g('f9-rank', 'F9', 'Val milli verkefna og ákvörðunarreglur', `F9-DB8-4 F9-DB8-4x F9-DB8-5b F9-DB8-5ac F9-DB8-6 F9-N-rank
      F9-N-capm F9-G-rules F9-G-excl F9-G-sunk F9-G-swot F9-G-moat L20-29 L20-30 K1-12 F9-C1 F9-C3 K6-9 K6-10 K6-12`),

    // F10 · Fjármagnsskipan og fjármagnskostnaður
    g('f10-kd', 'F10', 'Kostnaður skulda og skattaskjöldur', 'F10-G-kd F10-G-shield F10-G-roe F10-G-kdsrc K1-1 K1-11 F10-C4 g-shield K6-3'),
    g('f10-wacc', 'F10', 'WACC', `F10-G-simple F10-G-wacc1 F10-G-wacc2 F10-G-wacc3 F10-G-waccS F10-G-weights F10-N-stepW
      F10-N-npv F10-G-names F10-G-proj L20-31 L20-38 K1-3 F10-C2 g-wacc K6-2 K6-4`),
    g('f10-beta', 'F10', 'Gíruð og ógíruð beta', 'F10-G-lev F10-N-relev F10-N-peer F10-N-DE K1-9 K1-10 F10-C3 g-beta K6-13'),
    g('f10-hug', 'F10', 'Fjármagnsskipan (hugtök)', 'F10-G-cs F10-G-debteq F10-G-riskint F10-G-re F10-N-ushape F10-N-nonopt L20-37 F10-C1')
  ],
  // krossar með tölu í rétta svarinu sem eru samt skilningsdæmi (rétt/rangt, röð laga, „hvers vegna“)
  text: ['F2-2-6', 'F4-DB3-8d', 'F5-DB4-1b', 'F5-G-ig', 'F6-G-short', 'F7-G-neg', 'F9-G-rules', 'K2-6', 'K2-11', 'M26-17', 'M26-22'],
  // krossar án tölu í rétta svarinu sem þarf samt að reikna til að svara
  calc: ['L20-29']
};
