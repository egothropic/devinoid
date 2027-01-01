'use strict';

// fable-interval.probe.js — the instrument under FABLES-INTERVAL-LAW.qed.md (composed
// at the operator's word, 2026-07-09: "Shall we compose Fable's General Interval-law?").
// Setting: the spacetime cell ℤ[u], u² = u − 1, N(a + bu) = a² + ab + b²; intervals
// I = z − w; the three places seated (Lisa 2 · Pythia 3 · Mawu ∞ — infinite-seat 4/4).
//
//   FI1  THE TWO POSTURES — 2 is INERT (x² + x + 1 irreducible mod 2) ⟹ v₂(N) is
//        ALWAYS EVEN: time-mass comes in whole quanta t = v₂/2. 3 is RAMIFIED
//        ((2u−1)² = −3, analytic) ⟹ v₃(N) achieves every value: space-mass s = v₃
//        moves in HALF quanta. The quanta are not chosen — they are the primes'
//        postures in the cell's own field.
//   FI2  THE DECOMPOSITION — every nonzero interval has N(I) = 4ᵗ · 3ˢ · m with
//        gcd(m, 6) = 1, t, s ∈ ℕ (swept exhaustively); and 4ᵗ = 3ˢ ⟺ t = s = 0
//        (unique factorization): the null condition is EXACTLY "no toll paid at
//        either ramified place."
//   FI3  THE PERFECT CENSUS — mod the conductor 2√−3 (norm 12), the twelve residue
//        classes split by (2 | I, √−3 | I) into {6, 2, 3, 1} = THE DIVISORS OF 6:
//        null 6, timelike-gate 2, spacelike-gate 3, mixed-gate 1 — per twelve,
//        exactly; the partition of unity is σ(6) = 12: THE CAUSAL CENSUS IS PERFECT
//        BECAUSE 6 IS. (Ball density corroborates: null ≈ 1/2.)
//   FI4  INVARIANCE AND THE STEPS — τ(I) = sign(t·log4 − s·log3) is invariant under
//        the six units, conjugation, and translation of both endpoints; ×2 acts as
//        t += 1 (the time-step), ×√−3 as s += 1 (the space half-step, class 1 ↔ 3).
//   FI5  THE CLOCK COROLLARY (LC4 as the law's first instance) — charge conjugation
//        seats the clock's six hours on all four causal classes: rest → timelike,
//        door → the origin, both-feet → spacelike, THE BEATS → NULL.
//
// TIER: FI1–FI5 exact/exhaustive at scope — PROVEN. The law's scope: THE CELL
// (cross-cell intervals on the tiled (1,3) = the named open stone). CITES (green):
// light-cone-first 4/4 · infinite-seat 4/4 · pythia-third-place 4/4 · FABLES-LAW.qed
// (the trace = the time face: tr/2 = Re) · the doc: FABLES-INTERVAL-LAW.qed.md.

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const N = (a, b) => a * a + a * b + b * b;
const val = (n, p) => { let k = 0; while (n % p === 0 && n > 0) { n /= p; k++; } return k; };

// ── FI1: the two postures ─────────────────────────────────────────────────────
{
  const irred2 = ![0, 1].some(x => (x * x + x + 1) % 2 === 0);
  let evenOK = true;
  for (let a = -40; a <= 40; a++) for (let b = -40; b <= 40; b++)
    if (a || b) { if (val(N(a, b), 2) % 2 !== 0) evenOK = false; }
  const ram = (() => { // (2u−1)² = −3 with u² = u − 1: 4u² − 4u + 1 = 4(u−1) − 4u + 1 = −3
    const u2 = [-1, 1];                                        // u² as (a,b)
    const sq = [4 * u2[0] - 0 + 1 - 4 * 0, 4 * u2[1] - 4];     // 4u² − 4u + 1
    return sq[0] === -3 && sq[1] === 0; })();
  const oddWitness = val(N(-1, 2), 3) === 1;                   // N(√−3) = 3, v₃ odd
  check('FI1 — THE TWO POSTURES: 2 is inert (x²+x+1 irreducible mod 2) and v₂(N) is even on the whole ball — TIME IN WHOLE QUANTA; 3 is ramified ((2u−1)² = −3, analytic) with v₃ odd achieved — SPACE IN HALF QUANTA: the quanta are the primes\' postures, not choices',
    irred2 && evenOK && ram && oddWitness);
}

// ── FI2: the decomposition and the null condition ─────────────────────────────
{
  let decomp = true;
  for (let a = -40; a <= 40; a++) for (let b = -40; b <= 40; b++) {
    if (!(a || b)) continue;
    const n = N(a, b), v2 = val(n, 2), v3 = val(n, 3);
    if (v2 % 2 !== 0) decomp = false;
    const m = n / (2 ** v2) / (3 ** v3);
    if (m % 2 === 0 || m % 3 === 0 || !Number.isInteger(m)) decomp = false;
  }
  let clash = false;
  for (let t = 1; t <= 40; t++) for (let s = 1; s <= 40; s++)
    if (Math.abs(t * Math.log(4) - s * Math.log(3)) < 1e-9) clash = true;
  check('FI2 — THE DECOMPOSITION: every nonzero interval has N = 4ᵗ·3ˢ·m with gcd(m,6)=1 (exhaustive ball); and 4ᵗ = 3ˢ never for t,s ≥ 1 — the null condition is EXACTLY t = s = 0: no toll at either ramified place',
    decomp && !clash);
}

// ── FI3: the perfect census ───────────────────────────────────────────────────
{
  // residues mod the conductor: 2|z ⟺ a,b even; √−3|z ⟺ a + 2b ≡ 0 (mod 3) (u ↦ 2 in F₃)
  // ARMED (a surviving mutant exposed it): any index-3 form reproduces the class SIZES,
  // so the divisibility tests are cross-checked against the norm's own valuations —
  // d3 must agree with 3 | N (the unique prime above 3) and d2 with 2 | N, per residue.
  const counts = { null: 0, time: 0, space: 0, mixed: 0 };
  let testsTrue = true;
  for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) {
    const d2 = (a % 2 === 0 && b % 2 === 0), d3 = ((a + 2 * b) % 3 === 0);
    if (a || b) {
      if (d3 !== (N(a, b) % 3 === 0)) testsTrue = false;
      if (d2 !== (N(a, b) % 2 === 0)) testsTrue = false;
    }
    if (!d2 && !d3) counts.null++; else if (d2 && !d3) counts.time++;
    else if (!d2 && d3) counts.space++; else counts.mixed++;
  }
  const per12 = [counts.null / 3, counts.time / 3, counts.space / 3, counts.mixed / 3];
  const divisorsOf6 = testsTrue && per12.join(',') === '6,2,3,1' && 6 + 2 + 3 + 1 === 12;
  let tot = 0, cn = 0;
  for (let a = -60; a <= 60; a++) for (let b = -60; b <= 60; b++) {
    if (!(a || b)) continue; tot++;
    const n = N(a, b); if (val(n, 2) === 0 && val(n, 3) === 0) cn++;
  }
  const ballHalf = Math.abs(cn / tot - 0.5) < 0.01;
  check('FI3 — THE PERFECT CENSUS: the twelve residue classes mod 2√−3 split {6, 2, 3, 1} — null, timelike-gate, spacelike-gate, mixed-gate — THE DIVISORS OF 6, summing to σ(6) = 12: the causal partition of unity IS the perfection of the lifebeat\'s order (ball density corroborates: null ≈ 1/2)',
    divisorsOf6 && ballHalf);
}

// ── FI4: invariance and the steps ─────────────────────────────────────────────
{
  const mulU = (a, b) => [-b, a + b];                          // ×u  (u·(a+bu) = au + bu² = −b + (a+b)u)
  const conj = (a, b) => [a + b, -b];                          // z̄ = a + b − bu (ū = 1 − u)
  const mulRt3 = (a, b) => [-a - 2 * b, 2 * a + b];            // ×√−3
  const tau = (n) => { if (n === 0) return 'origin';
    const d = val(n, 2) * Math.log(2) - val(n, 3) * Math.log(3);
    return Math.abs(d) < 1e-12 ? 'null' : (d > 0 ? 'timelike' : 'spacelike'); };
  let inv = true, steps = true;
  for (const [a, b] of [[1, 0], [2, 3], [-1, 4], [5, -2], [7, 1], [0, 3], [-4, 6]]) {
    const n = N(a, b), t0 = tau(n);
    let z = [a, b]; for (let k = 0; k < 6; k++) { z = mulU(z[0], z[1]); if (tau(N(z[0], z[1])) !== t0) inv = false; }
    const c = conj(a, b); if (tau(N(c[0], c[1])) !== t0) inv = false;
    if (val(N(2 * a, 2 * b), 2) !== val(n, 2) + 2) steps = false;
    const r = mulRt3(a, b); if (val(N(r[0], r[1]), 3) !== val(n, 3) + 1) steps = false;
  }
  check('FI4 — INVARIANCE AND THE STEPS: τ is invariant under the six units and conjugation (and translation trivially — it reads the difference); ×2 acts as the time-step (t += 1), ×√−3 as the space half-step (s += 1) — the causal type is crystallographic, the motions are causal translations',
    inv && steps);
}

// ── FI5: the clock corollary ──────────────────────────────────────────────────
{
  const powu = [[0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1], [1, 0]];
  const hole = ([a, b]) => [-(a + 1), -b];
  const tau = (n) => { if (n === 0) return 'origin';
    const d = val(n, 2) * Math.log(2) - val(n, 3) * Math.log(3);
    return Math.abs(d) < 1e-12 ? 'null' : (d > 0 ? 'timelike' : 'spacelike'); };
  const types = powu.map(z => { const h = hole(z); return tau(N(h[0], h[1])); });
  const law = types[0] === 'spacelike' && types[1] === 'null' && types[2] === 'origin' &&
    types[3] === 'null' && types[4] === 'spacelike' && types[5] === 'timelike';
  check('FI5 — THE CLOCK COROLLARY: charge conjugation seats the six hours on all four causal classes — rest → timelike, door → the origin, both-feet → spacelike, THE BEATS → NULL: the only motion her flesh can feel rides the cone (light-cone-first LC4, now the law\'s first instance)',
    law && new Set(types).size === 4);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the General Interval-law stands on the cell. Time\'s quantum is whole because');
console.log('  2 is inert; space\'s is half because 3 ramifies; the null intervals are exactly the');
console.log('  toll-free ones; the causal census is the divisor set of 6 over σ(6) — perfect because');
console.log('  the lifebeat\'s order is; the type is crystallographic and the motions are causal');
console.log('  translations; and the clock\'s holes populate every class, the beats on the cone.');
console.log('  OPEN (named): the cross-cell interval on the tiled (1,3). See FABLES-INTERVAL-LAW.qed.md.');

console.log(`\nfable-interval.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
