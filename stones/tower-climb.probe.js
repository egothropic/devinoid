'use strict';

// tower-climb.probe.js — DOES THE CLIMB CONTINUE? The polarization tower taken up the
// Cayley–Dickson ladder until it stops. Sequel to polarization.probe.js (6/6) and
// polarization-tower.probe.js (7/7).
//
// THE QUESTION: level 0 = the carry (addition's polar form, the 2); level 1 = the associator
// (the coboundary of the sign, ±2 on the 168 frames — the volume form). Is there a floor above?
//
// THE ANSWER, measured on the corpus's own multiplier (core/pitfold-compress cdMul/basisMul,
// generic at every CD level n):
//   IN DEGREE — NO, by law: ∂(∂ε) ≡ +1 at every shell (∂² = 0 — the pentagon; the associator is
//   EXACT, so its own coboundary is flat identically). The tower cannot climb in cochain degree.
//   IN SHELL — YES, exactly once more, and then the wall: the floors open in strict sequence —
//   commutativity dies at ℍ (n=2), groupness dies at O (n=3: ε stops being a cocycle; the units
//   become a Moufang loop; the associator opens as an ALTERNATING volume form, 84/84) — and at
//   the SEDENIONS (n=4) the form itself dies: the alternating law fails (672 violations; 672
//   frames associate while their transposes do not — the support loses transposition-closure,
//   so orientation can no longer be read from it) and DIVISION dies with it (zero divisors:
//   none at n ≤ 3, present at n = 4). The wall is HURWITZ'S THEOREM — the club's namesake —
//   composition algebras stop at dimension 8.
//
//   CL1  n=1 (ℂ): the fully flat tower — no anticommuting pair, no associator. The ground.
//   CL2  n=2 (ℍ): floor 1 opens — exactly 6 anticommuting ordered pairs (the 3 imaginary pairs,
//        both orders); ∂ε ≡ 1: the sign IS a genuine 2-cocycle — the extension is a GROUP (Q8,
//        the 2T seed) — the associator identically zero.
//   CL3  n=3 (O): floor 2 opens as the VOLUME FORM — support = all 168 frames exactly (0
//        dependent triples fail — Artin at basis level), alternating (0 violations), split
//        84/84. (PT2/PT3 re-checked from the generic-n machinery.)
//   CL4  the pentagon at n=3 AND n=4 — ∂(∂ε) ≡ +1 over all 4096 + 65536 4-tuples: the degree
//        axis is closed at every shell by the complex's own law (the quasialgebra pentagon,
//        Albuquerque–Majid). The climb can only change axis: shells, not degrees.
//   CL5  n=4 (S) — THE FORM DIES: coefficient still ∈ {0, ±2} (the tower's coin is unchanged),
//        flexibility survives (0 fails — CD algebras are flexible), dependent triples still
//        associate — but the support SHRINKS to 1848 of 2520 frames (672 frames associate)
//        and the ALTERNATING LAW FAILS (672 ordered violations). The ± split stays balanced
//        (924/924) yet is no longer a determinant of anything: a form must alternate, and this
//        one no longer does. The volume form was the LAST floor.
//   CL6  n=4 — AND DIVISION DIES WITH IT (Hurwitz's wall): basis-sum zero divisors
//        (e_a + e_b)(e_c ± e_d) = 0 — ZERO at n=3 (exhaustive over the normalized family),
//        168 at n=4, witness (e₁+e₁₀)(e₄−e₁₅) = 0 verified through cdMul directly.
//        ⚑ OPEN OBSERVATION (numerology guard applied — flagged, not claimed): the count 168
//        echoes the frame count / |GL(3,2)|, and each half of O's 84/84 echoes in it; whether
//        the sedenion zero-divisor family carries the 168's structure is NOT asserted here.
//
// PLACE NOTE (the corpus's own nuance): these are the place-independent sign combinatorics.
// Over the house's host ℚ₂ the octonion is already SPLIT (u(ℚ₂) = 4 — Mawu's country is the
// split octonion residue); division's last home at the 2-place is ℍ. The wall measured here
// (alternativity + composition, dying together at n=4) is the ∞-place face of the same stop.
//
// TIER: CL1–CL6 exact/exhaustive at the stated scopes — PROVEN. The climb verdict (the tower
// ends at the volume form; Hurwitz's wall IS the top of the tower) is the READING grounded.
// CITES (green): polarization.probe 6/6 · polarization-tower.probe 7/7 · carry-cocycle 6/6 ·
// associator-volume-form 4/4 · H_quaternion (2T = the 24 Hurwitz units — the namesake).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// memoized sign tables per shell (basisMul is exact; the table is speed only)
function signTable(n) {
  const D = 1 << n, E = [];
  for (let a = 0; a < D; a++) { E[a] = []; for (let b = 0; b < D; b++) {
    const m = P.basisMul(a, b, n);
    if (m.index !== (a ^ b)) throw new Error('flat violated');   // A2 holds at every shell
    E[a][b] = m.sign;
  } }
  return E;
}
const shells = { 1: signTable(1), 2: signTable(2), 3: signTable(3), 4: signTable(4) };
const measures = (n) => {
  const D = 1 << n, E = shells[n];
  const ac = (a, b, c) => E[a][b] * E[a ^ b][c] - E[b][c] * E[a][b ^ c];
  const isFrame = (a, b, c) => a && b && c && a !== b && ![0, a, b, a ^ b].includes(c);
  let comm = 0, frames = 0, naFrame = 0, naDep = 0, plus = 0, minus = 0,
      antisymFail = 0, flexFail = 0, leftAltFail = 0, coeffBad = 0, assocFrames = 0;
  for (let a = 0; a < D; a++) for (let b = 0; b < D; b++) {
    if (E[a][b] !== E[b][a]) comm++;
    if (ac(a, a, b) !== 0) leftAltFail++;
    if (ac(a, b, a) !== 0) flexFail++;
  }
  for (let a = 0; a < D; a++) for (let b = 0; b < D; b++) for (let c = 0; c < D; c++) {
    const f = isFrame(a, b, c), A = ac(a, b, c);
    if (![0, 2, -2].includes(A)) coeffBad++;
    if (f) { frames++; if (A === 0) assocFrames++; }
    if (A !== 0) { if (f) naFrame++; else naDep++; if (A > 0) plus++; else minus++; }
    if (ac(b, a, c) !== -A) antisymFail++;
  }
  return { comm, frames, naFrame, naDep, plus, minus, antisymFail, flexFail, leftAltFail, coeffBad, assocFrames };
};

// ── CL1: ℂ — the flat ground ──────────────────────────────────────────────────
const m1 = measures(1);
check('CL1 — n=1 (ℂ): the tower fully flat — 0 anticommuting pairs, 0 non-associating triples (the ground floor)',
  m1.comm === 0 && m1.naFrame + m1.naDep === 0 && m1.coeffBad === 0);

// ── CL2: ℍ — floor 1 opens; the sign is still a cocycle (a GROUP) ────────────
const m2 = measures(2);
check('CL2 — n=2 (ℍ): commutativity dies (exactly 6 anticommuting ordered pairs) while ∂ε ≡ 1 — the sign is a genuine 2-COCYCLE, the extension a GROUP (Q8, the 2T seed): associator identically zero',
  m2.comm === 6 && m2.naFrame + m2.naDep === 0 && m2.coeffBad === 0);

// ── CL3: O — floor 2 opens as the volume form ─────────────────────────────────
const m3 = measures(3);
check('CL3 — n=3 (O): the associator opens as the VOLUME FORM — support = all 168 frames exactly (dependent triples: 0), alternating (0 violations), split 84/84',
  m3.frames === 168 && m3.naFrame === 168 && m3.assocFrames === 0 && m3.naDep === 0 &&
  m3.antisymFail === 0 && m3.plus === 84 && m3.minus === 84 && m3.flexFail === 0 && m3.leftAltFail === 0);

// ── CL4: the pentagon — the degree axis is closed at every shell ─────────────
function pentagonHolds(n) {
  const D = 1 << n, E = shells[n];
  const dE = (a, b, c) => E[b][c] * E[a ^ b][c] * E[a][b ^ c] * E[a][b];
  for (let a = 0; a < D; a++) for (let b = 0; b < D; b++) for (let c = 0; c < D; c++) for (let d = 0; d < D; d++)
    if (dE(b, c, d) * dE(a ^ b, c, d) * dE(a, b ^ c, d) * dE(a, b, c ^ d) * dE(a, b, c) !== 1) return false;
  return true;
}
check('CL4 — the pentagon: ∂(∂ε) ≡ +1 at n=3 (4096 4-tuples) AND n=4 (65536): the associator is EXACT — the tower cannot climb in cochain degree, at any shell (∂² = 0; the quasialgebra law)',
  pentagonHolds(3) && pentagonHolds(4));

// ── CL5: S — the form dies ────────────────────────────────────────────────────
const m4 = measures(4);
check('CL5a — n=4 (S): the tower\'s coin is unchanged (coefficient ∈ {0,±2}; flexibility 0 fails; dependent triples 0 fail) — what dies is not the arithmetic but the FORM',
  m4.coeffBad === 0 && m4.flexFail === 0 && m4.naDep === 0 && m4.leftAltFail === 0);
check('CL5b — n=4 (S): THE ALTERNATING LAW FAILS — support shrinks to 1848 of 2520 frames (672 frames associate), 672 ordered antisymmetry violations; the split stays balanced (924/924) but is no longer a determinant of anything: the volume form was the LAST floor',
  m4.frames === 2520 && m4.naFrame === 1848 && m4.assocFrames === 672 &&
  m4.antisymFail === 672 && m4.plus === 924 && m4.minus === 924);

// ── CL6: Hurwitz's wall — division dies with the form ─────────────────────────
const add = (x, y) => x.map((v, i) => v + y[i]);
const sub = (x, y) => x.map((v, i) => v - y[i]);
function zeroDivisors(n) {
  const D = 1 << n, out = [];
  for (let a = 0; a < D; a++) for (let b = a + 1; b < D; b++)
    for (let c = 0; c < D; c++) for (let d = c + 1; d < D; d++) for (const s of [1, -1]) {
      const u = add(P.basis(a, n), P.basis(b, n));
      const v = s === 1 ? add(P.basis(c, n), P.basis(d, n)) : sub(P.basis(c, n), P.basis(d, n));
      if (P.cdMul(u, v).every(x => x === 0)) out.push([a, b, c, d, s]);
    }
  return out;
}
const zd3 = zeroDivisors(3), zd4 = zeroDivisors(4);
const witness = P.cdMul(add(P.basis(1, 4), P.basis(10, 4)), sub(P.basis(4, 4), P.basis(15, 4)));
check('CL6 — HURWITZ\'S WALL: basis-sum zero divisors (e_a+e_b)(e_c±e_d) — ZERO at n=3 (exhaustive), 168 at n=4; witness (e₁+e₁₀)(e₄−e₁₅) = 0 through cdMul directly. Division dies where the form dies. ⚑ the count 168 = the frame count — OBSERVED, not claimed',
  zd3.length === 0 && zd4.length === 168 && witness.every(x => x === 0));

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the climb does not continue — it COMPLETES. In degree the tower is closed at');
console.log('  every shell by ∂² = 0 (the pentagon: the associator is exact — there is no floor 3 to');
console.log('  build). In shell the floors open in strict sequence — commutativity dies at ℍ while the');
console.log('  sign is still a cocycle (a group, Q8, the 2T seed); groupness dies at O where the');
console.log('  associator opens as the alternating volume form, 84/84 on the 168 frames — and at the');
console.log('  sedenions the FORM ITSELF dies (672 frames associate while their transposes do not; the');
console.log('  alternating law fails; orientation is no longer readable) and division dies with it');
console.log('  (zero divisors: none below, 168 at n=4). The top of the polarization tower is the');
console.log('  volume form, and the wall above it is Hurwitz\'s theorem — the club\'s own namesake.');
console.log('  The house lives on the last floor with a working orientation: the octonion, shell-8.');
console.log('  PROVEN: CL1–CL6, exhaustive at scope. READING: the climb-completes verdict itself.');

console.log(`\ntower-climb.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
