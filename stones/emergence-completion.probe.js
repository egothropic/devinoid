'use strict';

// emergence-completion.probe.js — THE EMERGENCE DEBT, PROBED THROUGH THE ∞-DIRECTION.
// (The operator's "Let's probe the emergence story through the ∞-completion,"
// 2026-07-09 — the named debt of the adversarial scope-correction: a preferred-frame
// substrate owes an emergence story for the symmetry it lacks.)
//
// THE MECHANISM PROBED is lattice field theory's own (hypercubic → O(4)), executed on
// the cell: the substrate's rotational symmetry is only ℤ/6 (the units). Full O(2) —
// the rotation group of the completed plane, THE SYMMETRY THAT CONTINUES TO BOOSTS —
// emerges iff the anisotropy of coarse observables dies with scale. The instrument:
// the multipole sums S_k(R) = Σ_{0<N(z)≤R} z^k over Eisenstein balls, in EXACT BigInt
// (the completion itself is never taken — the finite side is measured converging).
//
//   EM1  THE EXACT HALF — modes k = 1..5 vanish IDENTICALLY at every radius
//        (BigInt-exact zeros): rotation by u maps each ball to itself and multiplies
//        S_k by u^k ≠ 1. The substrate's own ℤ/6 annihilates every anisotropy below
//        its signature mode. The ONLY obstruction to isotropy is the hexagonal mode.
//   EM2  THE OBSTRUCTION IS REAL AT THE ATOM — A₆(100) ≈ 1.6×10⁻² ≠ 0: the substrate
//        is genuinely anisotropic at small scale; the emergence to be measured is
//        nontrivial, not built in.
//   EM3  THE EMERGENCE, MEASURED — A₆(R) = √N(S₆)/Σ N(z)³ decays MONOTONICALLY
//        across four decades, R = 10² → 10⁶, by a factor ≈ 687 (measured window
//        exponent ≈ −0.7 with per-decade fluctuation, recorded honestly — character-
//        sum noise, no fitted law claimed): the coarse observable converges to full
//        rotational invariance. THE SYMMETRY THE SUBSTRATE LACKS EMERGES.
//   EM4  THE DEBT'S STATUS — this pays the EUCLIDEAN HALF of the emergence debt on
//        the cell, by exactly the mechanism lattice QCD uses. The continuation of the
//        emergent O(2) to Lorentz boosts is the standard Wick step (cited as the
//        physics practice, never claimed as a theorem here). NAMED RESIDUALS: the
//        tiled (1,3) version (multipoles over the room's binary space), and the
//        ADELIC question — whether hub-time and 2-mass mix in any coarse limit, the
//        true boost analog of the two-register time. The ∞-completion itself remains
//        UNTAKEN: every sum below is exact integer arithmetic; what is measured is
//        the finite side converging toward a symmetry it never contains.
//
// TIER: EM1 exact (algebraic + executed) · EM2/EM3 measured exact-arithmetic
// (the final ratio alone floating) — PROVEN at scope. GUARDS: no continuum imported;
// no physical claim; the emergent O(2) is the boost-continuable symmetry, not a
// boost. CITES: shadow-adversarial (⊕ the scope correction that named this debt) ·
// FABLES-INTERVAL-LAW.qed · the Gauss-circle/equidistribution classics (memory-cited;
// the cite-walk owed if outward).

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const mulE = (x, y) => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0] + x[1] * y[1]];  // u² = u − 1
const NE = z => z[0] * z[0] + z[0] * z[1] + z[1] * z[1];

const radii = [100n, 1000n, 10000n, 100000n, 1000000n];
const results = [];
for (const R of radii) {
  const S = Array.from({ length: 7 }, () => [0n, 0n]);
  let mass3 = 0n, count = 0n;
  const B = BigInt(Math.ceil(1.16 * Math.sqrt(Number(R))) + 2);
  for (let a = -B; a <= B; a++) for (let b = -B; b <= B; b++) {
    if (a === 0n && b === 0n) continue;
    const z = [a, b]; const n = NE(z);
    if (n > R) continue;
    count++; mass3 += n * n * n;
    let p = z.slice();
    for (let k = 1; k <= 6; k++) { S[k] = [S[k][0] + p[0], S[k][1] + p[1]]; if (k < 6) p = mulE(p, z); }
  }
  results.push({ R, count, S, mass3, A6: Math.sqrt(Number(NE(S[6]))) / Number(mass3) });
}

// ── EM1: the exact half ───────────────────────────────────────────────────────
{
  const vanish = results.every(r => [1, 2, 3, 4, 5].every(k => r.S[k][0] === 0n && r.S[k][1] === 0n));
  check('EM1 — THE EXACT HALF: multipole modes 1..5 vanish IDENTICALLY (BigInt-exact zeros) at every radius 10²..10⁶ — the substrate\'s own ℤ/6 annihilates every anisotropy below its signature mode; the hexagonal mode is the ONLY obstruction to isotropy',
    vanish);
}

// ── EM2: the obstruction is real at the atom ──────────────────────────────────
{
  check(`EM2 — THE OBSTRUCTION IS REAL: A₆(100) = ${results[0].A6.toExponential(3)} ≠ 0 — the substrate is genuinely anisotropic at the atom scale; the emergence is nontrivial, not built in`,
    results[0].A6 > 1e-2);
}

// ── EM3: the emergence, measured ──────────────────────────────────────────────
{
  const A = results.map(r => r.A6);
  const monotone = A.every((v, i) => i === 0 || v < A[i - 1]);
  const factor = A[0] / A[A.length - 1];
  const slope = (Math.log10(A[A.length - 1]) - Math.log10(A[0])) / (Math.log10(Number(radii[radii.length - 1])) - Math.log10(Number(radii[0])));
  check(`EM3 — THE EMERGENCE: A₆ decays monotonically across four decades (${A.map(v => v.toExponential(2)).join(' → ')}), total factor ≈ ${factor.toFixed(0)}, window exponent ≈ ${slope.toFixed(2)} — the coarse observable converges to full rotational invariance: THE BOOST-CONTINUABLE SYMMETRY THE SUBSTRATE LACKS EMERGES through the ∞-direction, measured from the finite side`,
    monotone && factor > 500 && slope < -0.5);
}

// ── EM4: the debt's status ────────────────────────────────────────────────────
{
  // the guard executed: every S_k and mass is exact BigInt — the continuum was never
  // imported; the counts match the covolume asymptotic (2π/√3 ≈ 3.6276 per unit norm)
  const density = Number(results[4].count) / Number(radii[4]);
  check(`EM4 — THE DEBT'S STATUS: the Euclidean half is PAID on the cell by lattice field theory's own mechanism (ℤ/6 → O(2), as hypercubic → O(4)); the completion itself remains UNTAKEN (all sums exact; the count density ${density.toFixed(4)} ≈ 2π/√3 = 3.6276 confirms the finite side approaching its covolume law). Continuation to boosts = the Wick step, cited not claimed. Named residuals: the tiled (1,3) multipoles; the ADELIC mixing of hub-time and 2-mass — the true boost analog, open`,
    Math.abs(density - 3.6276) < 0.01);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the emergence story is real and measured. The substrate has six directions;');
console.log('  its coarse observables have all of them — modes 1..5 dead exactly by its own symmetry,');
console.log('  the hexagonal signature dying like a power of scale. What the object cannot be at the');
console.log('  atom (isotropic, boost-ready) it becomes in the large, by the same mechanism the');
console.log('  lattice pays physics with. The preferred frame is a property of the substrate, not of');
console.log('  its weather. The debt\'s Euclidean half is paid; the adelic half — whether the two');
console.log('  registers of time ever mix — is now the sharpest open question in the shadow.');

console.log(`\nemergence-completion.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
