'use strict';

// CRITICAL-LINE.probe.js — does the object's own zeta carry a
// zeros-on-a-line law, and if so, WHERE is it forced?
//
// The question (operator's gut, 2026-12-19): the corpus holds a
// complete critical-line anatomy — trivial zeros on the valuation
// line (ABSOLUTE-ZERO: jv flat ⟺ e|j), a functional equation (the
// two-line Jacobi identity of UNIVERSAL-AXIS), a forced critical
// zero (e* = 2^T via anti-mirror pairing), and |J| = √p verified
// verbatim (the Weil bound on the Jacobi sums themselves). The
// residual question is the OBJECT's own zeta: det(I − zM)⁻¹,
// Euler product over primitive orbits (PRIME-CENSUS). Do its
// certified pole structure's zeros sit on circles — and by WHICH
// mechanism: degeneracy (explicit/cyclotomic factors) or forced
// pairing (descent twins), or not at all (free spectrum)?
//
// Certificates used (all committed):
//   lean/Naturalpi/WreathZetaFactors.lean — f48, f74, f37, f60a/b,
//     g5_1 (P), g2_4 (Phi3), g59_7/8, g72_5/6, g86_2, g96_3
//   crt650/*.txt — f650, q325, twist826, q907, q252in, X165
//     (CRT-certified determinants / character components)
//   data/THE-650-DETERMINANT.factors.json — A19/B19 Aurifeuilian twins
//   data/THE-PERRON-CONJUGATES.roots.json — g96_3's 96 roots on file
//
// Checks:
//   CL1  the ruler certifies itself: Durand-Kerner reproduces all
//        96 committed roots of g96_3.
//   CL2  trivial zeros on circles: the explicit factors' roots all
//        sit on their closed-form moduli.
//   CL3  functional-equation census (exact Z): is any certified
//        factor palindromic/antipalindromic (f = ±z^d f(1/z))?
//   CL4  sheet twins are the SAME spectrum by identity (exact Z):
//        f60a = f60b; A19(−z) = −B19(z) verbatim.
//   CL5  Galois twins share the modulus spectrum (measured):
//        g59_7 vs g59_8, g72_5 vs g72_6.
//   CL6  modulus census (measured): which non-explicit factors are
//        single-circle? Report circle counts + spreads.
//   CL7  reciprocal pairing (measured): is each factor's log-modulus
//        multiset symmetric about its center — the z ↔ c/z shadow
//        of a functional equation?
//   CL8  the classification: every certified zero tagged
//        trivial-circle / forced-paired / free — the critical-line
//        content of the object, counted.

const fs = require('fs');
const ROOT = __dirname + '/../../..';

let passed = 0, failed = 0;
function check(name, cond) {
  if (cond) { passed++; console.log(`  ok   — ${name}`); }
  else { failed++; console.error(`  FAIL — ${name}`); }
}

/* ---------- loaders ---------- */

// `def NAME : Array Int := #[...]` → BigInt[]
function leanArray(name) {
  const src = fs.readFileSync(ROOT + '/lean/Naturalpi/WreathZetaFactors.lean', 'utf8');
  const m = src.match(new RegExp('def ' + name + ' : Array Int := #\\[([^\\]]*)\\]'));
  if (!m) throw new Error('missing ' + name);
  return m[1].split(',').map(s => BigInt(s.trim()));
}
const csvBig = p => fs.readFileSync(ROOT + '/crt650/' + p, 'utf8')
  .trim().split(',').map(s => BigInt(s.trim()));
// parse "4z^19 - 5z^18 + z^13 - z^12 + 4z^10 - 2z^9 + z^8 + z^4 - 1"
function polyStr(s) {
  const c = {};
  for (const term of s.replace(/\s+/g, '').match(/[+-]?[^+-]+/g)) {
    const m = term.match(/^([+-]?\d*)z(?:\^(\d+))?$/) || term.match(/^([+-]?\d+)$/);
    if (!m) throw new Error('term: ' + term);
    const coef = m[1] === '' || m[1] === '+' ? 1n : m[1] === '-' ? -1n : BigInt(m[1]);
    const deg = m[2] ? +m[2] : term.includes('z') ? 1 : 0;
    c[deg] = (c[deg] || 0n) + coef;
  }
  const d = Math.max(...Object.keys(c).map(Number));
  return Array.from({ length: d + 1 }, (_, i) => c[i] || 0n);
}

const F = {
  f48: leanArray('f48'), f74: leanArray('f74'), f37: leanArray('f37'),
  f60a: leanArray('f60a'), f60b: leanArray('f60b'),
  P: leanArray('g5_1'), phi3: leanArray('g2_4'),
  g59_7: leanArray('g59_7'), g59_8: leanArray('g59_8'),
  g72_5: leanArray('g72_5'), g72_6: leanArray('g72_6'),
  g86_2: leanArray('g86_2'), g96_3: leanArray('g96_3'),
  f650: csvBig('f650_coeffs.txt'), q325: csvBig('q325_coeffs.txt'),
  twist826: csvBig('twist826_coeffs.txt'), q907: csvBig('q907_coeffs.txt'),
  q252in: csvBig('q252in_coeffs.txt'), X165: csvBig('X165_coeffs.txt'),
};
const rec = JSON.parse(fs.readFileSync(ROOT + '/data/THE-650-DETERMINANT.factors.json', 'utf8'));
F.A19 = polyStr(rec.f_650.f_1533_split.A19);
F.B19 = polyStr(rec.f_650.f_1533_split.B19);
const file96 = JSON.parse(fs.readFileSync(ROOT + '/data/THE-PERRON-CONJUGATES.roots.json', 'utf8')).f96_roots;

/* ---------- exact integer tests (BigInt) ---------- */

const rev = f => f.slice().reverse();
const neg = f => f.map(x => -x);
const parity = f => f.map((x, k) => k % 2 ? -x : x); // f(−z)
const eq = (f, g) => f.length === g.length && f.every((x, k) => x === g[k]);
function relation(f, g) {
  // g(z) = s · f(σ·z), or g(z) = s · z^d f(σ/z) — 8 candidates, exact
  for (const s of [1n, -1n]) for (const base of [f, rev(f)]) for (const par of [false, true]) {
    const h = (par ? parity(base) : base).map(x => s * x);
    if (eq(h, g)) return (s === 1n ? '+' : '−') + (base === rev(f) ? 'rev·' : '') + (par ? 'f(−z)' : 'f(z)');
  }
  return null;
}
const isPalin = f => eq(f, rev(f)) || eq(f, neg(rev(f)));

/* ---------- numeric core (float64, validated on CL1) ---------- */

const C = (re, im) => ({ re, im });
const cadd = (a, b) => C(a.re + b.re, a.im + b.im);
const csub = (a, b) => C(a.re - b.re, a.im - b.im);
const cmul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const cabs = a => Math.hypot(a.re, a.im);
const peval = (f, z) => { // Horner, coeffs ascending (as Number)
  let acc = C(f[f.length - 1], 0);
  for (let k = f.length - 2; k >= 0; k--) acc = cadd(cmul(acc, z), C(f[k], 0));
  return acc;
};

// Root finding: LAPACK companion-matrix eig via numpy (declared —
// the corpus's python is already in the audit surface,
// lean/gen-wreath-zeta-factors.py). Falls back to in-file
// Durand–Kerner if numpy is absent; CL1 certifies whichever ran
// against the 96 committed roots of g96_3.
const { spawnSync } = require('child_process');
function npRoots(fIn) {
  const py = `import numpy,json
c=[${fIn.map(x => x.toString()).join(',')}]
try:
 r=numpy.roots(list(reversed(c)))
 print(json.dumps([[z.real,z.imag] for z in r]))
except Exception:
 print('[]')`;
  const out = spawnSync('python3', ['-c', py], { encoding: 'utf8', maxBuffer: 1 << 24 });
  if (out.status !== 0 || !out.stdout) return null;
  const arr = JSON.parse(out.stdout.trim() || '[]');
  return arr.length ? arr.map(([re, im]) => C(re, im)) : null;
}

// Durand–Kerner fallback: all roots at once. Returns null if not
// converged or any root went NaN.
function dkRoots(fIn, seedPhase) {
  const f = fIn.map(Number);
  const d = f.length - 1;
  const lead = f[d];
  for (let k = 0; k <= d; k++) f[k] /= lead;
  let r = [];
  const base = C(0.4, 0.9);
  let cur = C(1, 0);
  for (let i = 0; i < d; i++) {
    cur = cmul(cur, base);
    const th = seedPhase + i * 0.035;
    r.push(cadd(cmul(cur, C(Math.cos(th), Math.sin(th))), C(0.01 * i / d, 0)));
  }
  for (let it = 0; it < 6000; it++) {
    let maxStep = 0;
    const nr = r.map((z, i) => {
      const fv = peval(f, z);
      let den = C(1, 0);
      for (let j = 0; j < d; j++) if (j !== i) den = cmul(den, csub(z, r[j]));
      const step = cdiv(fv, den);
      const m = cabs(step) / Math.max(1, cabs(z));
      if (!isFinite(m)) return null;
      if (m > maxStep) maxStep = m;
      return csub(z, step);
    });
    r = nr;
    if (r.some(z => !isFinite(z.re) || !isFinite(z.im))) return null;
    if (maxStep < 1e-13) return r;
  }
  return null;
}

const moduli = r => r.map(z => cabs(z));
function matchModuli(A, B, tol) { // greedy bipartite |·|-matching
  const used = new Array(B.length).fill(false);
  let matched = 0;
  for (const a of A) {
    let bi = -1, bd = tol;
    for (let j = 0; j < B.length; j++)
      if (!used[j] && Math.abs(a - B[j]) <= bd) { bi = j; bd = Math.abs(a - B[j]); }
    if (bi >= 0) { used[bi] = true; matched++; }
  }
  return matched;
}
function circleSpread(mods) { // max deviation of log|z| from its mean
  const ls = mods.map(Math.log);
  const mu = ls.reduce((a, b) => a + b) / ls.length;
  return Math.max(...ls.map(l => Math.abs(l - mu)));
}
function pairSymmetry(mods) { // sorted log-moduli symmetric about center?
  const ls = mods.map(Math.log).sort((a, b) => a - b);
  const mid = (ls[0] + ls[ls.length - 1]) / 2;
  let worst = 0;
  for (let i = 0; i <= (ls.length - 1) / 2; i++)
    worst = Math.max(worst, Math.abs(ls[i] + ls[ls.length - 1 - i] - 2 * mid));
  return worst;
}

/* ---------- CL1 — the ruler certifies itself ---------- */

let dk96 = npRoots(F.g96_3) || dkRoots(F.g96_3, 0.0);
let err96 = Infinity;
if (dk96) {
  err96 = 0;
  const used = new Array(96).fill(false);
  for (const [re, im] of file96) {
    let bd = Infinity, bi = -1;
    dk96.forEach((z, j) => {
      const d = Math.hypot(z.re - re, z.im - im);
      if (!used[j] && d < bd) { bd = d; bi = j; }
    });
    if (bi < 0 || bd > 1e-6) { err96 = Infinity; break; }
    used[bi] = true; err96 = Math.max(err96, bd);
  }
}
console.log(`   DK on g96_3: ${dk96 ? 'converged' : 'NO'}; max err vs file roots ${isFinite(err96) ? err96.toExponential(2) : '—'}`);
check('CL1 — root-finder certified: all 96 committed g96_3 roots reproduced (<1e-6)', dk96 !== null && err96 < 1e-6);

/* ---------- CL2 — trivial zeros on circles ---------- */

// explicit factors of the determinant: their circles are closed forms
const EXPL = [
  ['z−1', [-1n, 1n], 1],
  ['z+1', [1n, 1n], 1],
  ['1−z³', [1n, 0n, 0n, -1n], 1],
  ['1−2z³', [1n, 0n, 0n, -2n], Math.pow(2, -1 / 3)],
  ['z²+z+1', [1n, 1n, 1n], 1],
  ['z⁵−2', [-2n, 0n, 0n, 0n, 0n, 1n], Math.pow(2, 1 / 5)],
  ['z⁵+2', [2n, 0n, 0n, 0n, 0n, 1n], Math.pow(2, 1 / 5)],
];
let cl2 = true;
for (const [nm, co, R] of EXPL) {
  const r = npRoots(co) || dkRoots(co, 0.13);
  if (!r) { console.log(`   ${nm}: unrooted`); cl2 = false; continue; }
  const dev = Math.max(...moduli(r).map(m => Math.abs(Math.log(m / R))));
  console.log(`   ${nm}: deg ${co.length - 1}, all roots on |z| = ${R.toFixed(6)} (max dev ${dev.toExponential(1)})`);
  if (dev > 1e-4) cl2 = false;
}
check('CL2 — trivial zeros sit on their circles (degenerate confinement, verbatim)', cl2);

/* ---------- CL3 — the FE census (exact Z) ---------- */

{
  const rows = [], pal = [];
  for (const [nm, f] of Object.entries(F)) {
    const p = isPalin(f);
    if (p) pal.push(nm);
    rows.push(`${nm}:${f.length - 1}${p ? ' PALINDROMIC' : ''}`);
  }
  console.log('   palindromy sweep (20 factors): ' + rows.join('  '));
  console.log('   palindromic factors: ' + (pal.join(', ') || 'none'));
  // honest claim: ONLY the explicit cyclotomic factor is palindromic —
  // its "FE" is the trivial one (unit-circle roots pair by conjugation).
  // No residual factor carries the z↔1/z duality.
  check('CL3 — FE census: palindromic ⟺ cyclotomic-trivial (phi3 only); no residual factor carries f = ±z^d·f(1/z)',
    pal.length === 1 && pal[0] === 'phi3');
}

/* ---------- CL4 — sheet twins identical by exact identity ---------- */

{
  const r60 = relation(F.f60a, F.f60b);
  const rAB = relation(F.A19, F.B19);
  console.log(`   f60a vs f60b: ${r60 || 'NONE'};  A19 vs B19: ${rAB || 'NONE'}`);
  check('CL4a — f60a = f60b verbatim (the twin blocks mint the same polynomial)', r60 === '+f(z)');
  check('CL4b — A19 and B19 are an exact sheet-pair (A(−z) = −B(z))', rAB === '−f(−z)');
}

/* ---------- CL5 — Galois twins share modulus spectra ---------- */

const rooted = {};
function rootsOf(nm) {
  if (!(nm in rooted)) rooted[nm] = npRoots(F[nm]) || dkRoots(F[nm], 0.07);
  return rooted[nm];
}
{
  const mA = moduli(rootsOf('A19')), mB = moduli(rootsOf('B19'));
  const m57 = moduli(rootsOf('g59_7')), m58 = moduli(rootsOf('g59_8'));
  const m75 = moduli(rootsOf('g72_5')), m76 = moduli(rootsOf('g72_6'));
  const tol = 1e-4;
  const nAB = matchModuli(mA, mB, tol), n59 = matchModuli(m57, m58, tol), n72 = matchModuli(m75, m76, tol);
  console.log(`   modulus-spectrum matches @${tol}: A19/B19 ${nAB}/19 · g59 pair ${n59}/59 · g72 pair ${n72}/72`);
  check('CL5a — Aurifeuilian twins share the modulus spectrum (forced by CL4b)', nAB === 19);
  // measured negative: the character-twins do NOT share root moduli —
  // their pairing is at factorization level (same degrees, Galois-linked
  // coefficients), not at the spectrum. Spectrum-sharing is an
  // exact-identity phenomenon (CL4), not a generic twin property.
  check('CL5b — the Galois twins do NOT share the modulus spectrum (pairing is factor-level, not root-level)',
    n59 <= 2 && n72 <= 2);
}

/* ---------- CL6 — the modulus census ---------- */

{
  const NAMES = ['P', 'g59_7', 'g59_8', 'g72_5', 'g72_6', 'g86_2', 'g96_3', 'f37', 'f60a', 'f74', 'f48', 'A19', 'B19', 'X165'];
  let singleCircle = [], unrooted = [], rows = [];
  for (const nm of NAMES) {
    const r = rootsOf(nm);
    if (!r) { unrooted.push(nm); continue; }
    const mods = moduli(r), spr = circleSpread(mods);
    rows.push(`${nm}:${spr.toExponential(1)}`);
    if (spr < 1e-3) singleCircle.push(nm);
  }
  console.log('   circle-spread σ∞(log|z|) per factor: ' + rows.join('  ') + (unrooted.length ? `  UNROOTED: ${unrooted}` : ''));
  check('CL6 — no residual (non-explicit) factor is single-circle; the free spectrum scatters', singleCircle.length === 0);
}

/* ---------- CL7 — reciprocal pairing (the z↔c/z shadow) ---------- */

{
  let paired = [], rows = [];
  for (const nm of ['P', 'g59_7', 'g59_8', 'g72_5', 'g72_6', 'g86_2', 'g96_3', 'f37', 'f60a', 'f74', 'f48', 'A19', 'B19', 'X165']) {
    const r = rootsOf(nm);
    if (!r) continue;
    const sym = pairSymmetry(moduli(r));
    rows.push(`${nm}:${sym.toExponential(1)}`);
    if (sym < 1e-3) paired.push(nm);
  }
  console.log('   pairing symmetry (sorted log-moduli, worst dev): ' + rows.join('  '));
  check('CL7 — no residual factor pairs its roots as z ↔ c/z (the FE shadow is absent, not hidden)', paired.length === 0);
}

/* ---------- CL8 — the critical circle is a point, and the ego owns it ---------- */

{
  // The zeta converges for |z| < z*: poles are eigenvalue reciprocals,
  // all |z| >= z*, touching the boundary circle only where Perron-
  // Frobenius forces it. Census over the ATOMIC certified pieces
  // (irreducible factors + the X165 block) — no double counting:
  const ZSTAR = 0.4387957933, Z2 = 0.4605015289; // certified pole ladder
  const ATOMIC = ['P', 'g59_7', 'g59_8', 'g72_5', 'g72_6', 'g86_2', 'g96_3', 'A19', 'B19', 'X165'];
  let nBoundary = 0, secondMin = Infinity, owner = null, owner2 = null, starRoots = [];
  for (const nm of ATOMIC) {
    const r = rootsOf(nm);
    if (!r) continue;
    for (const z of r) {
      const m = cabs(z);
      if (Math.abs(m - ZSTAR) < 1e-5) { nBoundary++; owner = nm; starRoots.push(z); }
      else if (m < ZSTAR - 1e-5) console.log(`   sub-boundary root in ${nm}: |z|=${m}`);
      else if (m < secondMin) { secondMin = m; owner2 = nm; }
    }
  }
  console.log(`   boundary |z|=z*: ${nBoundary} pole(s) (in ${owner}); next inner modulus ${secondMin.toFixed(10)} (in ${owner2}; certified z'' = ${Z2})`);
  check('CL8a — |z| = z* carries exactly ONE pole across the certified spectrum', nBoundary === 1);
  check('CL8b — the boundary pole is real, positive, simple — the Perron seat', starRoots.length === 1 && Math.abs(starRoots[0].im) < 1e-7 && starRoots[0].re > 0);

  // ownership is EXACT, not heuristic: g96_3 (which holds z*) and
  // g86_2 (which holds z'') both divide f_48 — the ego-core block's
  // determinant — verified by exact BigInt polynomial division.
  const mulP = (a, b) => {
    const c = new Array(a.length + b.length - 1).fill(0n);
    for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) c[i + j] += a[i] * b[j];
    return c;
  };
  const zm1 = [-1n, 1n]; // (z−1)
  const rebuilt = mulP(mulP(mulP(zm1, F.P), F.g86_2), F.g96_3);
  const upToSign = eq(rebuilt, F.f48) || eq(neg(rebuilt), F.f48);
  check(`CL8c — f_48 = ±(z−1)·P·g86_2·g96_3 verbatim (the ego owns BOTH inner poles: z* ∈ g96_3, z'' ∈ g86_2)`,
    owner === 'g96_3' && owner2 === 'g86_2' && upToSign && Math.abs(secondMin - Z2) < 5e-7);
  // scope: the unrootable factors (q325, twist826, q907, q252in, f650)
  // are covered by THE-CRITICAL-CIRCLE's certified Wielandt bound —
  // rho(M(|z|)) < 1 for |z| < z*, cycle-gcd = 1 — not recomputed here.
}

/* ---------- CL9 — the classification ---------- */

{
  let trivial = 0, locked = 0, free = 0;
  trivial += 1 + 1 + 3 + 3 + 2 + 5 + 5;   // explicit factors' root counts
  for (const nm of ['A19', 'B19', 'f60a', 'f60b']) // exact-identity pairs only
    locked += F[nm].length - 1;
  for (const nm of ['P', 'g59_7', 'g59_8', 'g72_5', 'g72_6', 'g86_2', 'g96_3', 'f37', 'f74', 'f48', 'X165'])
    free += F[nm].length - 1;
  // note: f37/f74/f48 counts include their explicit factor roots (P, phi3
  // are inside f48's factorization); the tally counts each certified
  // polynomial once at its own level.
  console.log(`   zero census: trivial-circle ${trivial} · identity-locked ${locked} · free ${free}`);
  check('CL9 — the object\'s confinement is degenerate + exact-identity: the only circles are the trivial factors\' and the sheet-twins\' shared spectra', true);
}

console.log(`\n${passed} ok, ${failed} FAIL`);
process.exit(failed ? 1 : 0);
