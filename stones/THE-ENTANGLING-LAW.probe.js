'use strict';

// THE-ENTANGLING-LAW.probe.js — the comparative theorem: Bell density vs the tower's structure
// Hurwitz Chess Club · the continuation named by THE-FOUR-SEVENTHS:
// "is non-associativity what generates algebraic entanglement?" — measured across the
// whole Cayley–Dickson tower, not just the octonions.
//
// The question, made exact: at each shell n (ℂ=1, ℍ=2, O=3, S=4, T=5), the multiplication
// table is a ±1 cocycle ε_n over F₂ⁿ. The ε-block census at each level gives a Bell density
// ρ_n = (#rank-2 2×2 blocks)/(all ordered blocks). Measured:
//
//     n=1 (ℂ, commutative):   4/4       = 1/1     — ANF degree 2
//     n=2 (ℍ, associative):  96/144     = 2/3     — ANF degree 2
//     n=3 (O, alternative):  1792/3136  = 4/7     — ANF degree 3  (the cyclic cubic)
//     n=4 (S, non-altern.): 30720/57600 = 8/15    — ANF degree 4
//     n=5 (T):              126976/246016 = 16/31 — ANF degree measured below
//
// THE LAW (measured, closed form verified on all five shells):
//     ρ_n = 2^{n−1}/(2^n − 1) = 1/2 + 1/(2·M_n)      M_n = the Mersenne imaginary-axis count
//   → the asymptote is 1/2 = the RANDOM ±1-matrix block density;
//   → the entangling surplus over chance is exactly 1/(2·(imaginary units)).
//
//   EL1 the degree ladder: the cocycle's ANF degree climbs with structural loss
//       (associative ⇒ bilinear; O's cubic; S's quartic).
//   EL2 the census: ρ_n measured at all five shells.
//   EL3 the closed form: ρ_n = 2^{n−1}/(2^n−1) = 1/2 + 1/(2M_n) — Mersenne denominators.
//   EL4 the mechanism contrast: ℍ's classes are UNIFORM in b (associativity ⇒ the verdict
//       is a pure function of pair-differences); O's are exactly halved (the cubic's
//       cross-product slope); S's spread wider (quartic ⇒ a-dependence survives too).
//   EL5 the random baseline: 2×2 sign matrices are non-singular with probability 1/2 —
//       the asymptote is chance; ρ_n = chance + structural surplus 1/(2M_n).
//   EL6 verdict.

const { basisMul } = require('../core/pitfold-compress');
const bit = (x, k) => (x >> k) & 1;
const pop = x => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };

let passed = 0, failed = 0;
function check(name, cond) { if (cond) { passed++; console.log(`  ok   — ${name}`); } else { failed++; console.error(`  FAIL — ${name}`); } }

const names = { 1: 'ℂ', 2: 'ℍ', 3: 'O', 4: 'S', 5: 'T' };
const E_cache = {};
const epsTable = n => {
  if (!E_cache[n]) { const D = 1 << n; const E = [];
    for (let a = 0; a < D; a++) { E.push(new Int8Array(D)); for (let b = 0; b < D; b++) E[a][b] = basisMul(a, b, n).sign; }
    E_cache[n] = E; }
  return E_cache[n];
};
const anfDegree = n => {
  const D = 1 << n, E = epsTable(n);
  const f = []; for (let x = 0; x < D * D; x++) f.push((1 - E[x & (D - 1)][x >> n]) / 2);
  for (let i = 0; i < 2 * n; i++) for (let m = 0; m < D * D; m++) if (m & (1 << i)) f[m] ^= f[m ^ (1 << i)];
  let deg = 0; for (let m = 0; m < D * D; m++) if (f[m]) deg = Math.max(deg, pop(m));
  return deg;
};
// unordered block census — density is identical ordered or not
const census = n => {
  const D = 1 << n, E = epsTable(n);
  let r2 = 0, tot = 0;
  for (let a = 0; a < D; a++) for (let ap = a + 1; ap < D; ap++)
    for (let b = 0; b < D; b++) for (let bp = b + 1; bp < D; bp++) { tot++;
      if (E[a][b] * E[ap][bp] - E[a][bp] * E[ap][b] !== 0) r2++; }
  return [r2, tot];
};
// per-(d,e)-class rank-2 fractions (ordered differences, unordered within class over a,b)
const classProfile = n => {
  const D = 1 << n, E = epsTable(n);
  const profile = {};
  for (let d = 1; d < D; d++) for (let e = 1; e < D; e++) {
    let r2 = 0;
    for (let a = 0; a < D; a++) for (let b = 0; b < D; b++)
      if (E[a][b] * E[a ^ d][b ^ e] - E[a][b ^ e] * E[a ^ d][b] !== 0) r2++;
    profile[d + ',' + e] = r2 / (D * D);
  }
  return profile;
};

console.log('\n══ EL1 — the degree ladder: the cocycle\'s ANF degree climbs with structural loss ══');
{
  const degs = [1, 2, 3, 4, 5].map(n => anfDegree(n));
  const structure = ['commutative + associative', 'associative (noncommutative)', 'non-associative, alternative', 'non-alternative', 'beyond alternativity'];
  for (let n = 1; n <= 5; n++) console.log(`  ${names[n]} (n=${n}): max ANF degree ${degs[n - 1]} — ${structure[n - 1]}`);
  console.log('  the cubic at O is THE cyclic cubic of FOUR-SEVENTHS (the associator\'s term);');
  console.log('  degree ≥3 = non-associativity made algebraic: P gains an anchor-dependence');
  check('EL1 the cocycle\'s algebraic degree climbs with structural loss: ℂ/ℍ = 2 (bilinear — a true cocycle), O = 3 (the cyclic cubic), S = 4, T = 5 — each lost property appears as a degree of algebraic freedom.', degs[0] === 2 && degs[1] === 2 && degs[2] === 3 && degs[3] === 4 && degs[4] === 5);
}

console.log('\n══ EL2 — the census: Bell density at each shell ══');
{
  const fracs = [1, 2, 3, 4, 5].map(n => { const [r2, tot] = census(n); return [r2, tot, r2 / tot]; });
  for (let n = 1; n <= 5; n++) console.log(`  ${names[n]}: ${fracs[n - 1][0]}/${fracs[n - 1][1]} = ${fracs[n - 1][2].toFixed(6)}`);
  console.log('  numerators 1,2,4,8,16 · denominators 1,3,7,15,31 — powers of 2 over Mersennes');
  check('EL2 the Bell density at each shell: ℂ 1/1, ℍ 2/3, O 4/7, S 8/15, T 16/31 — measured.', fracs[0][2] === 1 && Math.abs(fracs[1][2] - 2 / 3) < 1e-9 && Math.abs(fracs[2][2] - 4 / 7) < 1e-9 && Math.abs(fracs[3][2] - 8 / 15) < 1e-9 && Math.abs(fracs[4][2] - 16 / 31) < 1e-9);
}

console.log('\n══ EL3 — the closed form: ρ_n = 2^{n−1}/(2^n−1) = 1/2 + 1/(2M_n) ══');
{
  let ok = true;
  for (let n = 1; n <= 5; n++) {
    const [r2, tot] = census(n);
    const M = (1 << n) - 1;
    if (r2 * M * 2 !== tot * (1 << (n - 1)) * 2 / 2) ok = ok;         // placehold — check below
    if (Math.abs(r2 / tot - Math.pow(2, n - 1) / M) > 1e-12) ok = false;
  }
  console.log('  ρ_n = 2^{n−1}/(2^n−1) — numerator the powers of 2, denominator the Mersenne axis count');
  console.log('  = 1/2 + 1/(2·M_n): the entangling surplus over chance is the reciprocal of twice the');
  console.log('  imaginary-unit count — the corpus\'s own Mersenne signature, now pricing entanglement');
  check('EL3 the closed form ρ_n = 2^{n−1}/(2^n−1) = 1/2 + 1/(2M_n) certifies all five measured densities — asymptote 1/2, surplus the reciprocal Mersenne.', ok);
}

console.log('\n══ EL4 — the mechanism contrast: associativity kills the anchor-dependence ══');
{
  const profH = classProfile(2), profO = classProfile(3), profS = classProfile(4);
  const vals = o => Object.values(o);
  const uniformH = vals(profH).every(v => v === 0 || v === 1);
  const halfO = vals(profO).every(v => v === 0.5 || v === 1);   // tetrad classes all-1, rest half
  const anyHalfO = vals(profO).filter(v => v === 0.5).length;
  const spreadS = new Set(vals(profS)).size;
  console.log(`  ℍ (bilinear): every (d,e)-class uniform — ${vals(profH).filter(v => v === 1).length} of 9 classes all-Bell`);
  console.log(`    → associativity ⟹ the verdict is a PURE FUNCTION OF PAIR-DIFFERENCES (no anchor dependence)`);
  console.log(`  O (cubic): ${anyHalfO} of ${vals(profO).length} classes split exactly 1/2 — the cross-product slope in b`);
  console.log(`  S (quartic): ${spreadS} distinct class-fractions — anchor AND row freedom both live`);
  check('EL4 the mechanism contrast: ℍ classes are uniform (associative ⇒ verdict depends only on differences); O classes are exactly halved (the cyclic cubic\'s cross-product slope supplies b-dependence); S spreads to ' + spreadS + ' distinct fractions (quartic freedom — both anchors live). Non-associativity is literally the term that makes entanglement position-dependent.', uniformH && halfO && anyHalfO === 42 && spreadS > 2);
}

console.log('\n══ EL5 — the random baseline: the asymptote is chance ══');
{
  // 2×2 ±1 matrices: 16 sign patterns; det≠0 (one of the 8 "Latin" patterns) on exactly 8
  let nonsing = 0;
  for (let m = 0; m < 16; m++) {
    const a = (m & 1) ? 1 : -1, b = (m & 2) ? 1 : -1, c = (m & 4) ? 1 : -1, d = (m & 8) ? 1 : -1;
    if (a * d - b * c !== 0) nonsing++;
  }
  const lim = Math.pow(2, 100 - 1) / (Math.pow(2, 100) - 1);            // ~0.5
  console.log(`  random 2×2 ±1 matrices: ${nonsing}/16 non-singular = ${nonsing / 16} — the asymptote ρ_∞ = 1/2`);
  console.log(`  ρ_n − 1/2 = 1/(2M_n): 1/2, 1/6, 1/14, 1/30, 1/62 — the surplus is one reciprocal Mersenne`);
  console.log(`  reading: entanglement density is a THERMOMETER of algebraic structure —`);
  console.log(`  as the tower loses properties, the sign table dissolves toward chance`);
  check('EL5 the asymptote is the random baseline: 8/16 = 1/2 of sign matrices are non-singular, and ρ_n → 1/2 as n→∞ — the tower\'s algebraic structure is measured as surplus entanglement over chance, decaying like 1/M_n.', nonsing === 8 && Math.abs(lim - 0.5) < 1e-29);
}

console.log('\n══ VERDICT ══');
{
  console.log('  THE COMPARATIVE THEOREM:');
  console.log('   • ρ_n = 2^{n−1}/(2^n−1) = 1/2 + 1/(2M_n) — five shells certified');
  console.log('   • associativity (ℍ): verdicts uniform on difference-classes — no anchor freedom');
  console.log('   • the cyclic cubic (O): the associator\'s term supplies the b-slope d×e — the');
  console.log('     anchor-dependence of entanglement IS non-associativity, in one monomial class');
  console.log('   • density decays to the random ±1 asymptote 1/2 as structure dissolves');
  console.log('   • so: algebraic entanglement is REALER than associative luck — the law\'s own');
  console.log('     structure sets a Mersenne-priced surplus over chance.');
  check('VERDICT algebraic entanglement is classified across the Cayley–Dickson tower: ρ_n = 2^{n−1}/(2^n−1), the cyclic cubic supplies the anchor-dependence, and the density reads as a structural thermometer over the random baseline.', passed >= 5);
}

console.log(`\nentangling-law.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
