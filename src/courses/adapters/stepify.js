// Tölusvar með útreikningi í mörgum línum verður skriflegt dæmi í skrefum, eins og í HAG101G: leyst á blaði,
// skrefin opnuð eitt í einu (Vísbending H sýnir fyrirsögnina, Næsta skref N lausnina) og hvert merkt rétt eða rangt.
// Útreikningurinn í gömlu síðunum er tafla (calc): hver lína verður eitt skref og fyrirsögnin ræðst af vinstri
// hliðinni (Z → „Staðla“, Var → „Dreifni“ …). Textalínur (§) og framhaldslínur („= …“) fylgja skrefinu á undan.
// Athugasemdir, gildrur og R-skipanir utan töflunnar birtast áfram eftir að lausnin er opnuð (`e`).

const CALC = /<div class="f"><table class="cl">([\s\S]*?)<\/table><\/div>/g;
const ROW = /<tr( class="sp")?>([\s\S]*?)<\/tr>/g;
const strip = s => s.replace(/^\\\(|\\\)$/g, '').trim();

// [mynstur á vinstri hlið (LaTeX), fyrirsögn]; fyrsta sem passar ræður
const LABELS = [
  [/^(z|t|F|\\chi\^2)_\{.*[,;]/, 'Gagnrýnigildi'],
  [/^(Z|z|z_\{?\d\}?)$/, 'Staðla'],
  [/\\sim/, 'Dreifing'],
  [/^\\frac\{s(_\d)?(\^2)?\}\{(\\sqrt\{)?n/, 'Staðalskekkja'],
  [/^(\\frac\{d|\\frac\{\\partial)/, 'Diffra'],
  [/^(\\ell|L)\(/, 'Sennileikafall'],
  [/^\\int/, 'Heilda'],
  [/^\\mathrm\{MSE\}/, 'Meðalkvaðratskekkja'],
  [/^B(\(|$)/, 'Bjögun'],
  [/^\\tilde/, 'Úrtaksdreifni'],
  [/^[nt] \\ge/, 'Leysa ójöfnuna'],
  [/^1 - e\^/, 'Leysa jöfnuna'],
  [/^1 - \\beta/, 'Styrkur'],
  [/^A\^c/, 'Fyllimengi'],
  [/^k$/, 'Fasti'],
  [/^(\\Pr|1 - \\Phi|\\Phi)/, 'Líkurnar'],
  [/^\\mathrm\{Var\}/, 'Dreifni'],
  [/^(SD|\\sigma)/, 'Staðalfrávik'],
  [/^SE/, 'Staðalskekkja'],
  [/^E\[[^\]]*\^\{?[23]/, 'Vægi'],
  [/^E\[.*\\mid/, 'Skilyrt væntigildi'],
  [/^E\b/, 'Væntigildi'],
  [/^(\\mathrm\{Cov\}|\\operatorname\{Cov\}|Cov)/, 'Samdreifni'],
  [/^\\rho/, 'Fylgni'],
  [/^\\lambda/, 'Stikinn'],
  [/^F(\(|_)/, 'Dreifingarfall'],
  [/^f(\(|_)/, 'Þéttleiki'],
  [/^\\bar/, 'Meðaltal'],
  [/^[sS]\^2/, 'Úrtaksdreifni'],
  [/^(t|T)$/, 'Prófstærð'],
  [/^\\chi/, 'Prófstærð'],
  [/^\\nu/, 'Frígráður'],
  [/^\\hat\\beta/, 'Hallatala'],
  [/^\\hat\\alpha/, 'Skurðpunktur'],
  [/^\\hat/, 'Mat'],
  [/^\\mathrm\{Skew\}/, 'Skekkja'],
  [/^\\binom/, 'Fjöldi leiða'],
  [/^\\sum/, 'Summa'],
  [/^(\\text\{miðgildi\}|m)$/, 'Miðgildi']
];

/** Fyrirsögn skrefs út frá vinstri hlið línunnar (LaTeX án \( \)) og hvort línan hefur jöfnumerki. */
export function stepTitle(lhs, hasEq) {
  if (!hasEq || !lhs) return 'Reikna';
  if (lhs.length > 40) { const h = LABELS.find(([re]) => re.test(lhs)); return h ? h[1] : 'Reikna'; }   // löng vinstri hlið: aðeins heitið
  // eintómar tölur (t.d. 89,1 + 1,645 · 1,47) myndu gefa útreikninginn upp í vísbendingunni
  if (!/[A-Za-z]/.test(lhs.replace(/\\(frac|dfrac|tfrac|cdot|sqrt|left|right|times|quad|,|;)/g, '')) && !LABELS.some(([re]) => re.test(lhs))) return 'Reikna út';
  const hit = LABELS.find(([re]) => re.test(lhs));
  return `${hit ? hit[1] : 'Reikna'}: \\(${lhs}\\)`;
}

/** Íslenskt talnasnið fyrir lokasvarið: þúsundir með punkti, allt að 4 aukastafir án aftari núlla. */
export function fmtAns(x) {
  if (typeof x !== 'number' || !Number.isFinite(x)) return null;
  const k = Math.abs(x) >= 100 ? 2 : 4;
  let [int, dec = ''] = Math.abs(x).toFixed(k).split('.');
  dec = dec.replace(/0+$/, '');
  int = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (x < 0 ? '−' : '') + int + (dec ? ',' + dec : '');
}

/** Skilar skriflegu dæmi í skrefum, eða sama dæmi ef það á ekki við (ekki tölusvar, R-dæmi, færri en tvö reikniskref). */
export function stepify(it) {
  if (!it || it.type !== 'num' || it.r || it.rtest || it.parts) return it;
  const steps = [];
  for (const m of String(it.e || '').matchAll(CALC)) {
    for (const r of m[1].matchAll(ROW)) {
      if (r[1]) continue;                                   // auð lína
      const row = r[2];
      const txt = row.includes('colspan');
      const lhs = txt ? '' : strip((row.match(/<td>([\s\S]*?)<\/td>/) || [])[1] || '');
      const cont = !txt && /^=/.test(lhs);
      if ((txt || cont) && steps.length) { steps[steps.length - 1].rows.push(row); continue; }
      steps.push({ h: txt ? 'Uppsetning' : stepTitle(lhs, row.includes('class="eq"')), rows: [row], calc: !txt });
    }
  }
  if (steps.filter(s => s.calc).length < 2) return it;
  const rest = String(it.e).replace(CALC, '').trim();
  const ans = fmtAns(it.ans);
  const out = steps.map(s => ({ h: s.h, body: `<div class="f"><table class="cl">${s.rows.map(r => `<tr>${r}</tr>`).join('')}</table></div>`, p: 1 }));
  if (ans !== null) out[out.length - 1].body += `<p class="ans"><b>Svar:</b> ${ans}${it.unit ? ' ' + it.unit : ''}</p>`;
  const { ans: _a, tol: _t, unit: _u, prob: _p, exact: _x, ...keep } = it;
  // ábendingar um vikmörk tölusvara eiga ekki lengur við: ekkert svar er slegið inn
  const q = String(it.q).replace(/<span class="hint">[^<]*[Vv]ikmörk[^<]*<\/span>/g, '<span class="hint">Notaðu töflurnar á Blaðinu, eins og á prófinu.</span>');
  return { ...keep, q, type: 'steps', steps: out, e: rest, stepped: true };   // stepped: var tölusvar á gömlu síðunni
}
