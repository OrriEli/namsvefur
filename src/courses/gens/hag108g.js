// Viðbótarrafalar HAG108G: skrifleg dæmi 4 og 8 á lokaprófinu (10% hvort) með nýjum tölum í hvert sinn.
// Sama snið og í gömlu prófunum 2024–26: liðir a)–e), lausn skref fyrir skref með stigum, sjálfsmat eins og á prófinu.
// Allt er reiknað með nákvæmum brotum svo lausnin sýni sömu brot og maður fær á blaði.
//   g-pdf4   Samfellt þéttleikafall á [0, 1]: F(y), E[Y], Var[Y], σ og miðgildi, hlutfallsmark eða P(a < Y < b).
//   g-joint8 Samfellt f(x, y) á rétthyrningi: jaðarþéttleikar, líkindi, f(x | y), Cov og háðar eða óháðar.
// Stig 2: einföldustu fjölskyldurnar (eins og D24, J25, J26). Stig 3: summur og stærri rétthyrningar (eins og D24-8, D25).

import { ltSafe } from '../html.js';

const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
/** Brot {n, d} í lægstu liðum, d > 0. */
const Q = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
const add = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => Q(a.n * b.n, a.d * b.d);
const div = (a, b) => Q(a.n * b.d, a.d * b.n);
const num = a => a.n / a.d;
const pick = a => a[Math.floor(Math.random() * a.length)];

/** Tugabrot með íslenskri kommu í LaTeX: 0{,}625. */
const dec = (x, k = 4) => (Math.round(x * 10 ** k) / 10 ** k).toString().replace('.', '{,}');
/** Brot í LaTeX: heiltala, \tfrac{n}{d} eða -\tfrac{n}{d}. */
const tf = a => a.d === 1 ? `${a.n}` : `${a.n < 0 ? '-' : ''}\\tfrac{${Math.abs(a.n)}}{${a.d}}`;
/** Brot og tugabrot ef það er ekki heiltala. */
const tfd = (a, k = 4) => a.d === 1 ? `${a.n}` : `${tf(a)}\\approx ${dec(num(a), k)}`;
/** Margliður Σ c_i·v^i sem LaTeX, t.d. [Q(1,4), Q(1,4)] → \tfrac14 + \tfrac14 x. Hæsta veldi fyrst. */
function poly(cs, v) {
  const terms = [];
  for (let i = cs.length - 1; i >= 0; i--) {
    const c = cs[i]; if (!c || c.n === 0) continue;
    const coef = i === 0 ? tf({ n: Math.abs(c.n), d: c.d }) : c.n === c.d || -c.n === c.d ? '' : tf({ n: Math.abs(c.n), d: c.d });
    const pw = i === 0 ? '' : i === 1 ? v : `${v}^{${i}}`;
    terms.push({ neg: c.n < 0, t: coef + pw });
  }
  if (!terms.length) return '0';
  return terms.map((x, j) => j === 0 ? (x.neg ? '-' : '') + x.t : (x.neg ? ' - ' : ' + ') + x.t).join('');
}
/** Heildi margliðu frá a til b (a, b brot). cs[i] er stuðull v^i. */
const qpow = (a, k) => Q(a.n ** k, a.d ** k);
const integ = (cs, a, b) => cs.reduce((s, c, i) => add(s, mul(Q(c.n, c.d * (i + 1)), sub(qpow(b, i + 1), qpow(a, i + 1)))), Q(0));
/** Stofnfall margliðu (fasti 0): stuðlar hækka um eitt veldi. */
const anti = cs => [Q(0), ...cs.map((c, i) => Q(c.n, c.d * (i + 1)))];
const shift = (cs, k) => [...Array(k).fill(Q(0)), ...cs];   // margfaldar með v^k
const evalP = (cs, x) => cs.reduce((s, c, i) => s + num(c) * x ** i, 0);
const ol = li => `<ol type="a">${li.map(x => `<li>${x}</li>`).join('')}</ol>`;
const trap = s => `<p class="trap"><b>Gildra.</b> ${s}</p>`;
const B = s => `\\[${s}\\]`;

// =====================================================================================================
// g-pdf4: samfellt þéttleikafall á [0, 1]
// =====================================================================================================
/** Fjölskyldur sem f(y) = Σ c_i y^i á [0, 1] (stuðlar sem brot). Hver hefur form til birtingar og lokaðan miðgildisútreikning ef til er. */
function pdfFamily(level) {
  if (level === 2) {
    const kind = pick(['pow', 'pow', 'rev']);
    if (kind === 'pow') {   // (n+1) y^n
      const n = pick([1, 2, 3, 4]);
      const cs = shift([Q(n + 1)], n);
      return { cs, show: `${n + 1}y${n > 1 ? `^{${n}}` : ''}`, q: p => Math.pow(p, 1 / (n + 1)), qTex: p => `m=${dec(p, 2)}^{1/${n + 1}}`, Ftex: `y^{${n + 1}}`, Fsolve: p => `y^{${n + 1}}=${dec(p, 2)}` };
    }
    const n = pick([1, 2, 3]);   // (n+1)(1−y)^n, útvíkkað
    const binom = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return r; };
    const cs = Array.from({ length: n + 1 }, (_, i) => Q((n + 1) * binom(n, i) * (i % 2 ? -1 : 1)));
    return { cs, show: `${n + 1}(1-y)${n > 1 ? `^{${n}}` : ''}`, q: p => 1 - Math.pow(1 - p, 1 / (n + 1)), qTex: p => `m=1-${dec(1 - p, 2)}^{1/${n + 1}}`, Ftex: `1-(1-y)^{${n + 1}}`, Fsolve: p => `1-(1-y)^{${n + 1}}=${dec(p, 2)}` };
  }
  const kind = pick(['lin', 'quad']);
  if (kind === 'lin') {   // c(1 + b y)
    const b = pick([1, 2, 3, 4]); const c = Q(2, 2 + b);
    return { cs: [c, mul(c, Q(b))], show: `${tf(c)}(1+${b === 1 ? '' : b}y)` };
  }
  const a = pick([1, 2, 3]); const c = Q(6, 3 + 2 * a);   // c(y + a y²)
  return { cs: [Q(0), c, mul(c, Q(a))], show: `${tf(c)}(y+${a === 1 ? '' : a}y^2)` };
}

function genPdf(level = 2) {
  const fam = pdfFamily(level);
  const Z = Q(0), O = Q(1);
  const F = anti(fam.cs);
  const E = integ(shift(fam.cs, 1), Z, O), E2 = integ(shift(fam.cs, 2), Z, O);
  const V = sub(E2, mul(E, E)), sd = Math.sqrt(num(V));
  if (Math.abs(num(integ(fam.cs, Z, O)) - 1) > 1e-12) throw new Error('ekki þéttleiki');

  // liður e: miðgildi eða hlutfallsmark (lokuð lausn) eða líkindi á bili
  let eQ, eH, eB, ans;
  const choices = fam.q ? ['med', 'quant', 'prob'] : ['prob', 'prob', 'med'];
  const kind = pick(choices);
  if (kind === 'prob') {
    const pts = pick([[1, 4], [1, 2], [2, 5], [3, 5], [1, 5], [3, 10]]).map(x => Q(x, 10));
    const [a, b] = pts[0].n * pts[1].d < pts[1].n * pts[0].d ? pts : [pts[1], pts[0]];
    const P = integ(fam.cs, a, b);
    eQ = `Hverjar eru líkurnar \\(P(${dec(num(a), 2)}<Y<${dec(num(b), 2)})\\)?`;
    eH = `e) P(${String(num(a)).replace('.', ',')} < Y < ${String(num(b)).replace('.', ',')})`;
    eB = B(`F(${dec(num(b), 2)})-F(${dec(num(a), 2)})=${dec(evalP(F, num(b)))}-${dec(evalP(F, num(a)))}=${dec(num(P))}`);
    ans = num(P);
  } else {
    const p = kind === 'med' ? 0.5 : pick([0.25, 0.75, 0.9]);
    const label = kind === 'med' ? 'miðgildi' : `${Math.round(p * 100)}% hlutfallsmark`;
    eQ = kind === 'med' ? 'Finnið miðgildi \\(Y\\).' : `Finnið ${label} \\(Y\\), þ.e. \\(y_{${dec(p, 2)}}\\) þannig að \\(F(y_{${dec(p, 2)}})=${dec(p, 2)}\\).`;
    eH = kind === 'med' ? 'e) Miðgildi' : `e) ${Math.round(p * 100)}% hlutfallsmark`;
    if (fam.q) { ans = fam.q(p); eB = B(`${fam.Fsolve(p)}\\;\\Rightarrow\\;${fam.qTex(p)}\\approx ${dec(ans, 3)}`); }
    else {   // tölulega: helmingunaraðferð á F
      let lo = 0, hi = 1; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (evalP(F, m) < p) lo = m; else hi = m; } ans = lo;
      const deg = F.length - 1;
      eB = B(`F(m)=${poly(F, 'm')}=${dec(p, 2)}`) + `<p>${deg === 2 ? 'Annars stigs jafna; jákvæða rótin á [0, 1]' : 'Þriðja stigs jafna; leyst með prófun (t.d. á reiknivél)'}: \\(m\\approx ${dec(ans, 3)}\\).</p>` + trap('Miðgildi samfelldrar breytu leysir F(m) = 0,5; það er ekki E[Y].');
    }
  }

  const q = `Slembibreytan \\(Y\\) hefur þéttleikafallið ${B(`f(y)=\\begin{cases}${fam.show} & 0\\le y\\le 1\\\\0&\\text{annars}\\end{cases}`)}${ol(['Hvert er dreifingarfall \\(Y\\)?', 'Finnið væntigildi \\(Y\\).', 'Finnið dreifni \\(Y\\).', 'Finnið staðalfrávik \\(Y\\).', eQ])}`;
  const steps = [
    { h: 'a) F(y)', body: B(`F(y)=\\int_0^y f(t)\\,dt=${fam.Ftex || poly(F, 'y')}\\quad(0\\le y\\le 1)`) + '<p>0 fyrir neðan 0 og 1 fyrir ofan 1. Prófun: F(1) = 1.</p>', p: 2 },
    { h: 'b) E[Y]', body: B(`E[Y]=\\int_0^1 y\\,f(y)\\,dy=\\int_0^1 \\left(${poly(shift(fam.cs, 1), 'y')}\\right)dy=${tfd(E)}`), p: 1 },
    { h: 'c) Var[Y]', body: B(`E[Y^2]=\\int_0^1 y^2 f(y)\\,dy=${tfd(E2)},\\qquad \\operatorname{Var}[Y]=E[Y^2]-E[Y]^2=${tf(E2)}-\\left(${tf(E)}\\right)^2=${tfd(V)}`) + trap('Var[Y] = E[Y²] − (E[Y])², ekki E[Y²] − E[Y].'), p: 2 },
    { h: 'd) Staðalfrávik', body: B(`\\sigma=\\sqrt{${tf(V)}}\\approx ${dec(sd, 4)}`), p: 1 },
    { h: eH, body: eB, p: 1 }
  ];
  return { type: 'steps', q, steps, e: '', x: ans };
}

// =====================================================================================================
// g-joint8: samfellt f(x, y) á rétthyrningi
// =====================================================================================================
function genJoint(level = 2) {
  const prod = level === 2 ? Math.random() < 0.4 : Math.random() < 0.2;
  return prod ? jointProduct(level) : jointLinear(level);
}

/** f(x, y) = c(p x + q y) á [0, a] × [0, b]: alltaf háðar, Cov < 0. */
function jointLinear(level) {
  const [p, q] = level === 2 ? pick([[1, 1], [1, 1], [1, 2], [2, 1]]) : pick([[1, 2], [2, 1], [1, 3], [3, 1], [1, 1]]);
  const [a, b] = level === 2 ? pick([[1, 1], [1, 1], [2, 2], [2, 1]]) : pick([[2, 2], [2, 1], [1, 2], [2, 3]]);
  const A = Q(a), Bq = Q(b), Z = Q(0);
  const tot = add(Q(p * a * a * b, 2), Q(q * a * b * b, 2)); const c = div(Q(1), tot);
  const fX = [mul(c, Q(q * b * b, 2)), mul(c, Q(p * b))];   // f_X(x) = c(p b x + q b²/2)
  const fY = [mul(c, Q(p * a * a, 2)), mul(c, Q(q * a))];   // f_Y(y) = c(p a²/2 + q a y)
  const EX = integ(shift(fX, 1), Z, A), EY = integ(shift(fY, 1), Z, Bq);
  const EXY = mul(c, add(Q(p * a ** 3 * b * b, 6), Q(q * a * a * b ** 3, 6)));
  const cov = sub(EXY, mul(EX, EY));
  // líkindi P(x1 < X < x2) með endapunkta í helmingum
  const half = [...Array(2 * a + 1).keys()].map(k => Q(k, 2));
  let x1, x2; do { x1 = pick(half); x2 = pick(half); } while (!(num(x1) < num(x2)) || (num(x1) === 0 && num(x2) === a));
  const P = integ(fX, x1, x2);
  // f(x | y) = (p x + q y) / (p a²/2 + q a y) = (2p x + 2q y) / (p a² + 2q a y), stytt
  const g = [2 * p, 2 * q, p * a * a, 2 * q * a].reduce(gcd);
  const lin = (u, v, s, t) => `${u === 1 ? '' : u}${s}${v ? ` + ${v === 1 ? '' : v}${t}` : ''}`;
  const cond = `\\frac{${lin(2 * p / g, 2 * q / g, 'x', 'y')}}{${p * a * a / g} + ${2 * q * a / g === 1 ? '' : 2 * q * a / g}y}`;
  const y0 = pick([Q(0), Q(b, 2), Q(b)]);
  const den0 = add(Q(p * a * a, 2), mul(Q(q * a), y0));
  const fy0 = [div(mul(Q(q), y0), den0), div(Q(p), den0)];   // f(x | y0): stuðlar [fasti, x]

  const show = c.n === 1 && c.d === 1 ? lin(p, q, 'x', 'y') : `${tf(c)}(${lin(p, q, 'x', 'y')})`;
  const q0 = `\\([X,Y]\\) hefur samþéttleikafallið ${B(`f(x,y)=\\begin{cases}${show} & 0<x<${a},\\;0<y<${b}\\\\0&\\text{annars}\\end{cases}`)}${ol([
    'Finnið jaðarþéttleikaföllin \\(f_X(x)\\) og \\(f_Y(y)\\).',
    `Finnið \\(P(${dec(num(x1), 1)}<X<${dec(num(x2), 1)})\\).`,
    'Finnið skilyrta þéttleikafallið \\(f_{X|Y}(x\\mid y)\\).',
    `Reiknið \\(\\operatorname{Cov}[X,Y]\\). Gefið: \\(E[XY]=${tf(EXY)}\\).`,
    'Eru \\(X\\) og \\(Y\\) háðar eða óháðar? Rökstyðjið.'])}`;
  const steps = [
    { h: 'a) Jaðarþéttleikar', body: B(`f_X(x)=\\int_0^{${b}} ${show}\\,dy=${poly(fX, 'x')},\\quad 0<x<${a}`) + B(`f_Y(y)=\\int_0^{${a}} ${show}\\,dx=${poly(fY, 'y')},\\quad 0<y<${b}`) + '<p>Prófun: hvort um sig heildast í 1.</p>', p: 2 },
    { h: 'b) Líkindi', body: B(`P(${dec(num(x1), 1)}<X<${dec(num(x2), 1)})=\\int_{${dec(num(x1), 1)}}^{${dec(num(x2), 1)}}\\left(${poly(fX, 'x')}\\right)dx=${tfd(P)}`), p: 1 },
    { h: 'c) f(x | y)', body: B(`f_{X|Y}(x\\mid y)=\\frac{f(x,y)}{f_Y(y)}=${cond},\\quad 0<x<${a}`) + `<p>Til dæmis við \\(y=${dec(num(y0), 1)}\\): \\(f_{X|Y}(x\\mid ${dec(num(y0), 1)})=${poly(fy0, 'x')}\\).</p>`, p: 2 },
    { h: 'd) Cov[X, Y]', body: B(`E[X]=\\int_0^{${a}} x\\,f_X(x)\\,dx=${tf(EX)},\\qquad E[Y]=\\int_0^{${b}} y\\,f_Y(y)\\,dy=${tf(EY)}`) + B(`\\operatorname{Cov}[X,Y]=E[XY]-E[X]E[Y]=${tf(EXY)}-${tf(EX)}\\cdot${tf(EY)}=${tfd(cov)}`), p: 3 },
    { h: 'e) Háðar', body: `<p><b>Háðar.</b> \\(\\operatorname{Cov}[X,Y]\\ne 0\\), og \\(f_{X|Y}(x\\mid y)\\) fer eftir y, svo hún er ekki jöfn \\(f_X(x)\\) fyrir öll y. Einnig: \\(f_X(x)f_Y(y)\\ne f(x,y)\\) því summa x og y þáttast ekki í margfeldi.</p>` + trap('Cov ≠ 0 sannar að breyturnar eru háðar, en Cov = 0 sannar ekki óhæði.'), p: 1 }
  ];
  return { type: 'steps', q: q0, steps, e: '', x: num(cov) };
}

/** f(x, y) = c x^m y^n á [0, 1]²: óháðar, Cov = 0 (eins og J25-8 og J26-8). */
function jointProduct(level) {
  const m = pick(level === 2 ? [1, 2] : [1, 2, 3]), n = pick([1, 2]);
  const c = (m + 1) * (n + 1), Z = Q(0), O = Q(1);
  const fX = shift([Q(m + 1)], m), fY = shift([Q(n + 1)], n);
  const pw = (v, k) => k === 1 ? v : `${v}^{${k}}`;
  let x1, x2; do { x1 = pick([0, 1, 2, 3, 4].map(k => Q(k, 4))); x2 = pick([1, 2, 3, 4].map(k => Q(k, 4))); } while (!(num(x1) < num(x2)) || (num(x1) === 0 && num(x2) === 1));
  const P = integ(fX, x1, x2);
  const EX = Q(m + 1, m + 2), EY = Q(n + 1, n + 2), EXY = mul(EX, EY);
  const show = `${c}${pw('x', m)}${pw('y', n)}`;
  const q0 = `\\([X,Y]\\) hefur samþéttleikafallið ${B(`f(x,y)=\\begin{cases}${show} & 0\\le x\\le 1,\\;0\\le y\\le 1\\\\0&\\text{annars}\\end{cases}`)}${ol([
    'Finnið jaðarþéttleikaföllin \\(f_X(x)\\) og \\(f_Y(y)\\).',
    `Finnið \\(P(${dec(num(x1), 2)}<X<${dec(num(x2), 2)})\\).`,
    'Finnið skilyrta þéttleikafallið \\(f_{X|Y}(x\\mid y)\\).',
    `Reiknið \\(\\operatorname{Cov}[X,Y]\\). Gefið: \\(E[XY]=${tf(EXY)}\\).`,
    'Eru \\(X\\) og \\(Y\\) háðar eða óháðar? Rökstyðjið.'])}`;
  const steps = [
    { h: 'a) Jaðarþéttleikar', body: B(`f_X(x)=\\int_0^1 ${show}\\,dy=${poly(fX, 'x')},\\qquad f_Y(y)=\\int_0^1 ${show}\\,dx=${poly(fY, 'y')}`), p: 2 },
    { h: 'b) Líkindi', body: B(`P(${dec(num(x1), 2)}<X<${dec(num(x2), 2)})=\\Big[${pw('x', m + 1)}\\Big]_{${dec(num(x1), 2)}}^{${dec(num(x2), 2)}}=${tfd(P)}`), p: 1 },
    { h: 'c) f(x | y)', body: B(`f_{X|Y}(x\\mid y)=\\frac{${show}}{${poly(fY, 'y')}}=${poly(fX, 'x')},\\quad 0\\le x\\le 1`) + '<p>Skilyrti þéttleikinn er sá sami fyrir öll y.</p>', p: 2 },
    { h: 'd) Cov[X, Y]', body: B(`E[X]=${tf(EX)},\\quad E[Y]=${tf(EY)},\\qquad \\operatorname{Cov}[X,Y]=${tf(EXY)}-${tf(EX)}\\cdot${tf(EY)}=0`), p: 3 },
    { h: 'e) Óháðar', body: `<p><b>Óháðar:</b> \\(f(x,y)=${poly(fX, 'x')}\\cdot ${poly(fY, 'y')}=f_X(x)f_Y(y)\\) á öllum rétthyrningnum, og \\(f_{X|Y}(x\\mid y)=f_X(x)\\) fyrir öll y.</p>` + trap('Hér sannar þáttunin óhæði; Cov = 0 eitt og sér myndi ekki gera það.'), p: 1 }
  ];
  return { type: 'steps', q: q0, steps, e: '', x: 0 };
}

/** „<“ í stærðfræði varið (sjá ../html.js). */
const safe = f => l => { const o = f(l); return { ...o, q: ltSafe(o.q), steps: o.steps.map(s => ({ ...s, body: ltSafe(s.body) })) }; };

/** @type {import('../../schema.js').Generator[]} */
export const GENS = [
  { id: 'g-pdf4', name: 'Dæmi 4: samfellt þéttleikafall', topic: 'L04', levels: [2, 3], f: safe(genPdf) },
  { id: 'g-joint8', name: 'Dæmi 8: samfellt f(x, y)', topic: 'L06', levels: [2, 3], f: safe(genJoint) }
];
