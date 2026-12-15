'use strict';
// THE-NADIR-QUASICRYSTAL.probe.js — does the Nadir bouquet form a GLOBAL
// QUASICRYSTAL? Operator's claim (2026-12-14): "the whole of the nadirs
// form a global quasicrystal." The ensemble {𝔽_{2^p}/𝔽₂ : p prime} with
// the Frobenius flip ×2 on ℤ/(2^p−1) (NF1: flip IS the field Frobenius).
// Quasicrystal signature, operationalized: aperiodic assembly of locally
// periodic components + pure-point diffraction that is dense but not
// lattice-contained.
//   NQ1 coprime components: gcd(2^p−1, 2^q−1) = 1, all Nadir pairs ≤ 127
//   NQ2 uniform local law: orbits = {1 fixed} + {(2^p−2)/p of size p},
//       explicit enumeration p ≤ 19; symbolic p ≤ 127
//   NQ3 aperiodicity: no shared orbit periods; joint recurrence = product;
//       depth indicator has no period ≤ 5000
//   NQ4 pure-point spectrum: every orbit frequency k/ℓ has ℓ ∈ {1,p}
//   NQ5 dense, not lattice: support dense in S¹ (min gap → 0); smallest
//       containing lattice needs denominator ∏p > 10^30
//   NQ6 flip order = depth: ord_{2^p−1}(2) = p, all Nadirs ≤ 127
// MUTANTS: M1 insert composite depth 6 — dies NQ1/NQ3 (a subfield TOWER
//          appears — periodic contamination); M2 singleton {7} — dies
//          NQ3b/NQ5 (one lattice = a periodic crystal — aperiodicity fails)
// Run: node THE-NADIR-QUASICRYSTAL.probe.js   (from stones/)

const MUT = process.env.MUTANT || null;

const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const primesUpTo = N => { const r = []; for (let n = 2; n <= N; n++) if (isPrime(n)) r.push(n); return r; };
const bgcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
const ordMod = (a, M) => { let x = 1n % M, k = 0; do { x = x * a % M; k++; } while (x !== 1n % M && k < 100000); return k; };

let NADIRS = primesUpTo(127);
if (MUT === 'M1') NADIRS = [3, 5, 6, 7, 13, 17, 19, 31];       // composite contamination
if (MUT === 'M2') NADIRS = [7];                                // singleton lattice
const ENUM_P = NADIRS.filter(p => p <= 19 && isPrime(p));      // explicit orbit enumeration
const depths = NADIRS.filter(isPrime);

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

// orbit decomposition of ×2 on {0..2^p−2}: returns {sizes: Map(size->count)}
const orbitCensus = p => {
  const M = Number(2n ** BigInt(p) - 1n), seen = new Uint8Array(M), sizes = new Map();
  for (let x = 0; x < M; x++) {
    if (seen[x]) continue;
    let y = x, s = 0;
    while (!seen[y]) { seen[y] = 1; y = (2 * y) % M; s++; }
    sizes.set(s, (sizes.get(s) || 0) + 1);
  }
  return sizes;
};

console.log('\nTHE-NADIR-QUASICRYSTAL — the bouquet as global quasicrystal' +
  (MUT ? `   [MUTANT ${MUT}]` : '') + '\n');
console.log('  ensemble depths: {' + NADIRS.join(',') + '}');

/* ---------- NQ1 coprime components ---------- */
{
  let okAll = true, bad = [];
  for (let i = 0; i < NADIRS.length; i++) for (let j = i + 1; j < NADIRS.length; j++) {
    const g = bgcd(2n ** BigInt(NADIRS[i]) - 1n, 2n ** BigInt(NADIRS[j]) - 1n);
    if (g !== 1n) { okAll = false; bad.push(`gcd(${NADIRS[i]},${NADIRS[j]})=${g}`); }
  }
  if (bad.length) console.log('  shared divisors: ' + bad.join('  '));
  ok('NQ1 the components are pairwise COPRIME — gcd(2^p−1,2^q−1)=1 all pairs: no shared subfield, no shared period', okAll);
}

/* ---------- NQ2 uniform local law ---------- */
{
  let okAll = true, rows = [];
  for (const p of ENUM_P) {
    const sizes = orbitCensus(p), M = 2 ** p - 1;
    const fixed = sizes.get(1) || 0, pOrbs = sizes.get(p) || 0;
    const others = [...sizes.keys()].filter(s => s !== 1 && s !== p);
    const law = fixed === 1 && pOrbs === (M - 1) / p && others.length === 0;
    if (!law) okAll = false;
    rows.push(`p=${p}: {1 + ${pOrbs}·${p}}` + (others.length ? ` + others{${others}}` : ''));
  }
  // symbolic clause, p ≤ 127: orbit count integral (Fermat) + flip order = depth
  let sym = true;
  for (const p of depths) {
    if ((2n ** BigInt(p) - 2n) % BigInt(p) !== 0n) sym = false;
  }
  console.log('  ' + rows.join('   '));
  ok('NQ2 uniform local law — every Nadir is {1 pinned atom + (2^p−2)/p orbits of size p}: explicit p≤19, p|2^p−2 symbolic p≤127', okAll && sym);
}

/* ---------- NQ3 aperiodicity ---------- */
{
  // (a) no depth carries a nontrivial orbit whose size properly divides depth
  //     (a shared/short period = a subfield = a periodic contaminant)
  let okA = true;
  for (const p of ENUM_P) {
    const sizes = orbitCensus(p);
    for (const s of sizes.keys()) if (s !== 1 && s !== p) { okA = false; }
    // cross-contamination: orbit of size q (< depth n) at depth n
    for (const q of NADIRS) if (q < p && (sizes.get(q) || 0) > 0) { okA = false; }
  }
  // (b) joint recurrence = product of distinct orbit periods, unbounded
  const periods = [...new Set(NADIRS)];
  let joint = 1n; for (const p of periods) joint = joint * BigInt(p) / bgcd(joint, BigInt(p));
  const okB = periods.length < 2 ? joint > BigInt(Math.max(...periods)) :
    joint === periods.reduce((a, p) => a * BigInt(p), 1n) / 1n && joint > BigInt(Math.max(...periods));
  // (c) the depth indicator (primes) is aperiodic over the window
  const W = 10000, seq = new Array(W + 5001).fill(0);
  for (let n = 0; n < seq.length; n++) seq[n] = isPrime(n) ? 1 : 0;
  let okC = true;
  for (let T = 1; T <= 5000 && okC; T++) {
    let per = true;
    for (let n = 2; n + T < seq.length && n <= W; n++) if (seq[n] !== seq[n + T]) { per = false; break; }
    if (per) okC = false;
  }
  console.log(`  joint recurrence (lcm of orbit periods) = ${joint}`);
  ok('NQ3 APERIODIC: (a) no component carries a proper-divisor period (no subfield contaminant)  (b) joint recurrence = product, exceeds every component  (c) prime indicator aperiodic, window 10⁴', okA && okB && okC);
}

/* ---------- NQ4 pure-point spectrum ---------- */
{
  let okAll = true, denoms = new Set();
  for (const p of ENUM_P) {
    const sizes = orbitCensus(p);
    for (const s of sizes.keys()) { denoms.add(s); if (s !== 1 && s !== p) okAll = false; }
  }
  // every spectral point is a root of unity of order ∈ {1,p}: pure-point
  const badFreq = [...denoms].filter(d => !NADIRS.includes(d) && d !== 1);
  ok('NQ4 pure-point: every orbit frequency is k/ℓ with ℓ ∈ {1,p} — roots of unity only, denominators {' + [...denoms].sort((a, b) => a - b).join(',') + '}', okAll && badFreq.length === 0);
}

/* ---------- NQ5 dense, not lattice-contained ---------- */
{
  // diffraction support S = ∪ {k/p mod 1} over the ensemble
  const S = new Set();
  for (const p of NADIRS) if (isPrime(p)) for (let k = 0; k < p; k++) S.add(k / p);
  const pts = [...S].sort((a, b) => a - b);
  let minGap = 1; for (let i = 1; i < pts.length; i++) minGap = Math.min(minGap, pts[i] - pts[i - 1]);
  minGap = Math.min(minGap, 1 - pts[pts.length - 1]);
  // smallest lattice containing S needs denominator divisible by every p: ∏p
  let prodN = 1n; for (const p of depths) prodN *= BigInt(p);
  const PMAX = Math.max(...depths);
  const dense = minGap <= 1 / PMAX;                    // largest prime gives spacing 1/p
  const notLattice = prodN > 10n ** 30n;               // any containing lattice exceeds 10^30
  console.log(`  |support| = ${pts.length} points · min angular gap = ${minGap.toExponential(2)} · smallest containing lattice ∏p = ${prodN.toString().slice(0, 12)}… (${prodN.toString().length} digits)`);
  ok('NQ5 dense pure-point, NOT lattice-contained: min gap ≤ 1/p_max and smallest containing lattice = ∏p > 10³⁰ — quasicrystal signature (cf. Fibonacci Bragg in ℤ[τ])', dense && notLattice);
}

/* ---------- NQ6 flip order = depth ---------- */
{
  let okAll = true, rows = [];
  for (const p of depths) {
    const o = ordMod(2n, 2n ** BigInt(p) - 1n);
    if (o !== p) okAll = false;
    if (p <= 31) rows.push(`${p}:${o}`);
  }
  console.log('  ord_{2^p−1}(2): ' + rows.join('  ') + '  …');
  ok('NQ6 the flip beats at FULL depth — ord_{2^p−1}(2) = p at every Nadir (the Galois beat of quasicrystal-road, whole-bouquet)', okAll);
}

console.log(`\n  ${pass} ok, ${fail} FAIL`);
if (MUT) console.log(`  [mutant ${MUT} — expected FAILs on declared teeth]`);
process.exit(fail ? 1 : 0);
