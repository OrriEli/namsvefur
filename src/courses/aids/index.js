// Gögnin sem fylgja prófinu og má hafa við hliðina á æfingunni og prófunum (views/aids.js):
//   HAG108G: formúlublað kennarans (aðeins PMF/PDF og CDF) og töflurnar Φ, t, χ² og F úr Blaðinu.
//   HAG106G: eigið A4-formúlublað (engine/a4sheet.js), eins og Orri hefur sett það upp á Blaðinu.
// `section` vísar í kafla á Blaðinu (course.sheet.sections), `html` er efni sem er ekki á Blaðinu.

// Formúlublað HAG108G: sömu formúlur og blaðið sem fylgir prófinu, í eigin uppsetningu (blaðið sjálft lítur öðruvísi út).
const F108 = `<p class="hint">Sömu formúlur og á blaðinu sem fylgir prófinu, í eigin uppsetningu. Á blaðinu eru <b>engin</b> væntigildi, dreifnir, öryggisbil eða prófstærðir.</p>
<div class="scroll"><table class="tt aidf"><thead><tr><th>Dreifing</th><th>PMF / PDF</th><th>CDF</th></tr></thead><tbody>
<tr><td><b>Bernoulli</b><br><span class="hint">\\(X \\sim \\mathrm{Bernoulli}(p)\\)</span></td><td>\\(P(X = x) = p^x (1-p)^{1-x},\\ x \\in \\{0, 1\\}\\)</td><td>\\(F(x) = \\begin{cases} 0 & x < 0 \\\\ 1 - p & 0 \\le x < 1 \\\\ 1 & x \\ge 1 \\end{cases}\\)</td></tr>
<tr><td><b>Tvíkosta</b><br><span class="hint">\\(X \\sim \\mathrm{Bin}(n, p)\\)</span></td><td>\\(P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k},\\ k = 0, \\dots, n\\)</td><td>\\(F(x) = \\sum_{k=0}^{\\lfloor x \\rfloor} \\binom{n}{k} p^k (1-p)^{n-k}\\)</td></tr>
<tr><td><b>Poisson</b><br><span class="hint">\\(X \\sim \\mathrm{Poisson}(\\lambda)\\)</span></td><td>\\(P(X = k) = \\dfrac{e^{-\\lambda} \\lambda^k}{k!},\\ k = 0, 1, 2, \\dots\\)</td><td>\\(F(x) = \\sum_{k=0}^{\\lfloor x \\rfloor} \\dfrac{e^{-\\lambda} \\lambda^k}{k!}\\)</td></tr>
<tr><td><b>Jöfn</b><br><span class="hint">\\(X \\sim \\mathrm{Unif}(a, b)\\)</span></td><td>\\(f(x) = \\dfrac{1}{b - a},\\ a \\le x \\le b\\)</td><td>\\(F(x) = \\dfrac{x - a}{b - a},\\ a \\le x \\le b\\)</td></tr>
<tr><td><b>Veldis</b><br><span class="hint">\\(X \\sim \\mathrm{Exp}(\\lambda)\\)</span></td><td>\\(f(x) = \\lambda e^{-\\lambda x},\\ x \\ge 0\\)</td><td>\\(F(x) = 1 - e^{-\\lambda x},\\ x \\ge 0\\)</td></tr>
<tr><td><b>Normal</b><br><span class="hint">\\(X \\sim N(\\mu, \\sigma^2)\\)</span></td><td>\\(f(x) = \\dfrac{1}{\\sigma \\sqrt{2\\pi}}\\, e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}\\)</td><td>\\(F(x) = \\Phi\\!\\left(\\dfrac{x - \\mu}{\\sigma}\\right)\\)<br><span class="hint">Φ úr töflunni</span></td></tr>
<tr><td><b>χ²</b><br><span class="hint">\\(X \\sim \\chi^2_\\nu\\)</span></td><td>\\(f(x) = \\dfrac{x^{\\nu/2 - 1} e^{-x/2}}{2^{\\nu/2}\\, \\Gamma(\\nu/2)},\\ x > 0\\)</td><td><span class="hint">Úr töflunum (7a og 7b)</span></td></tr>
</tbody></table></div>`;

export const AIDS = {
  hag108g: {
    title: 'Formúlublað og töflur',
    tabs: [
      { id: 'f', label: 'Formúlublað', html: F108 },
      { id: 'phi', label: 'Φ', section: 'hag108g-Φ' },
      { id: 't', label: 't', section: 'hag108g-t' },
      { id: 'chi', label: 'χ²', section: 'hag108g-χ²' },
      { id: 'F', label: 'F', section: 'hag108g-F' },
      { id: 'look', label: 'Uppfletting', section: 'hag108g-A' }
    ]
  },
  hag106g: {
    title: 'Formúlublaðið þitt',
    a4: true,
    tabs: [{ id: 'p0', label: 'Framhlið', page: 0 }, { id: 'p1', label: 'Bakhlið', page: 1 }]
  }
};
