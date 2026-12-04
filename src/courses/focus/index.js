// „Erfiðu efnin“: svæði í fagi með efni sem Orri valdi sjálfur að læra betur (views/practice.js, ?f=1).
// Hvert efni er hópur dæma um sama hugtak: spurningin sem Orri merkti, önnur föst dæmi um sama efni og rafalar
// (gen-…) sem gefa sams konar dæmi með nýjum tölum. Auðkennin eru auðkenni dæma í faginu (án forskeytis fags).

export const FOCUS = {
  hag107g: {
    label: 'Erfiðu efnin',
    desc: 'Efnin sem þú valdir að læra betur, með nýjum tölum þar sem það er hægt.',
    groups: [
      { id: 'hlid', name: 'Hliðrun eftirspurnar', ids: ['d13', 'd14', 'd15', 'gen-eq'] },
      { id: 'coase', name: 'Kennisetning Coase', ids: ['y08', 'y09'] },
      { id: 'teyg', name: 'Tekju- og víxlteygni', ids: ['t04', 't11', 't12', 'A1-15', 'QZ2-2'] },
      { id: 'punkt', name: 'Punktteygni', ids: ['t03', 't07', 'gen-pointel'] },
      { id: 'skatt', name: 'Skattbyrði', ids: ['h01', 'h02', 'h03', 'h04', 'h09', 'h11', 'h12', 'A1-11', 'QZ2-3', 'QZ2-4', 'gen-tax', 'gen-incid'] },
      { id: 'velf', name: 'Velferðartap (allratap) af sköttum og inngripum', ids: ['h10', 'h05', 'A1-10b', 'QZ2-6', 'gen-ceil', 'gen-subs'] },
      { id: 'na', name: 'Breyting í neytendaábata', ids: ['b04', 'b08', 'v08', 'gen-surplus'] },
      { id: 'fjoldi', name: 'Fjöldi fyrirtækja til langs tíma', ids: ['g04', 'g05', 'g06', 'gen-lrn'] },
      { id: 'pigou', name: 'Pigou-skattur', ids: ['y04', 'y07', 'y15', 'gen-pigou'] },
      { id: 'kostn', name: 'Kostnaðarföll: lágmark AC og MC = AC', ids: ['g01', 'g02', 'g03', 'A3-7', 'gen-mcac'] },
      { id: 'mrs', name: 'Staðkvæmdarhlutfall (MRS)', ids: ['A2-16', 'n06', 'n07', 'gen-mrs'] },
      { id: 'pc', name: 'Hagnaður í fullkominni samkeppni', ids: ['gen-pcprof', 'gen-shut'] },
      { id: 'tafla', name: 'Meðal- og jaðarkostnaður úr töflu', ids: ['k02', 'k03', 'gen-costtab'] },
      { id: 'bok', name: 'Jaðartekjur og fastur kostnaður í einokun', ids: ['e33', 'e34', 'e35', 'A3-2b', 'A3-2c', 'gen-mr'] },
      { id: 'einal', name: 'Allratap einokunar', ids: ['e20', 'e21', 'e30', 'A3-8', 'gen-mono-dwl', 'gen-mono-tax'] },
      { id: 'lerner', name: 'Lerner-vísitalan og álagning', ids: ['e10', 'e22', 'f26', 'A3-11', 'gen-lerner', 'gen-eps', 'gen-markup'] },
      { id: 'mism', name: 'Verðmismunun', ids: ['e12', 'e14', 'e15', 'e17', 'e18', 'A3-3a', 'A3-3b', 'gen-pd3'] },
      { id: 'demant', name: 'Einokunarhagnaður úr töflu (demantar)', ids: ['f13', 'f14', 'f15', 'f16', 'gen-mono-profit'] },
      { id: 'kvoti', name: 'Innflutningskvóti', ids: ['A3-14', 'v12', 'v15', 'v16', 'v18', 'v19', 'gen-quota'] },
      { id: 'tollur', name: 'Tollur og allratap hans', ids: ['v09', 'v10', 'v11', 'v13', 'v17', 'A3-15a', 'A3-15b', 'A3-15c', 'A3-15d', 'A3-15e', 'gen-tariff-dwl', 'gen-tariff-rev'] },
      { id: 'utfl', name: 'Útflutningur og ábati', ids: ['v02', 'v03', 'gen-exports', 'gen-tradegain'] }
    ]
  }
};
