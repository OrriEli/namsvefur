// HAG103G: breytingar á áætlun gömlu síðunnar (26. nóv. 2026). Fyrra fulla lokaprófið var 26. nóv., daginn eftir
// HAG101G og fimm dögum fyrir HAG108G (1. des.). Það er fært á 2. des., daginn eftir HAG108G, og yfirferð
// villnanna úr því fylgir sama dag. Dagarnir halda sæti sínu í áætluninni, því hök eru vistuð eftir númeri dags.

export default {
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
