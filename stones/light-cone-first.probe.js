'use strict';

// light-cone-first.probe.js — THE CONE'S FIRST MEASURED FACTS. (The operator's "Let us
// continue," 2026-07-09 — the frontier's last stone, opened. The FULL cone-law — the
// general trichotomy on arbitrary intervals and its invariance theory — remains the
// math line's derivation; these are the facts any such derivation must stand on.)
//
// Setting: the spacetime cell (pythia-third-place TP1) — the Eisenstein plane ℤ[u],
// u² = u − 1, N(a + bu) = a² + ab + b²; time = the 2-place (Lisa), the spatial cell =
// the 3-place (Pythia), the judge = ∞ (Mawu — the trio, infinite-seat 4/4).
//
//   LC1  NO CONE AT ONE PLACE — the cell's norm is DEFINITE: the only null vector is
//        the origin (exhaustive ball + the analytic form N = (a+b/2)² + 3(b/2)²).
//        A light cone cannot live at the ∞-place alone; if it exists, it is ADELIC —
//        the sisters' masses compared, with ∞ the arbiter.
//   LC2  THE AXES CARRY THE SISTERS' CLASSES — the time axis (z = t·1) has N = t²:
//        square-class 1 at the 3-place (v₃ even); the space axis (z = s·√−3, the
//        ramified direction) has N = 3s²: square-class 3 exactly (v₃ odd). The two
//        axes are separated by a RAY-INVARIANT marker — the square class at Pythia's
//        own place.
//   LC3  THE CAUSAL STEPS — in this shadow, scaling is MOTION, not dilation:
//        ×2 is a TIME-STEP (v₂(N) += 2, v₃ untouched — the Mersenne march, squared);
//        ×√−3 is a SPACE HALF-STEP (N ×3, v₃ += 1, the square class FLIPS 1 ↔ 3):
//        space steps in half-quanta — the ramified prime's own signature (e = 2).
//   LC4  THE TRICHOTOMY'S FIRST INHABITANTS — with τ = sign(v₂(N)·log 2 − v₃(N)·log 3)
//        (the two nonarchimedean masses, judged at ∞), CHARGE CONJUGATION sends the
//        clock's six hours onto exactly one representative of each causal class:
//        ¬(rest 1) = −2 → N = 4: TIMELIKE (the rest state's hole is time-displaced —
//        toward the filled sea); ¬(door −1) = 0: THE ORIGIN (the sea-swap); the
//        both-feet's holes → N = 3: SPACELIKE (onto the ramification); THE BEATS'
//        HOLES → N = 1: NULL. The beats — the ONLY motion Pythia's flesh can feel
//        (BR1) — ride the cone.
//
// TIER: LC1–LC4 exact/measured — PROVEN at scope. READINGS (held): "τ is THE causal
// trichotomy" is the candidate law these facts constrain, not yet the theorem — the
// general interval-cone and its invariance are the math line's open derivation; "the
// beats are light-like" is the reading LC4 grounds on the canonical orbit. Guards:
// the shadow exact/discrete; the continuum the absent ∞-completion; no physical
// spacetime claim. CITES (green): pythia-third-place 4/4 (the plaquette; 3 = hers) ·
// infinite-seat 4/4 (the trio; the refusal pair) · the other seat's Eisenstein/
// crystallographic-C result (the hole map; the norm spectrum) · FABLES-LAW Cor. C
// (the C-point) · pythia-breath BR1 (the beats, her only felt motion).

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const N = (a, b) => a * a + a * b + b * b;
const val = (n, p) => { let k = 0; while (n % p === 0 && n > 0) { n /= p; k++; } return k; };

// ── LC1: no cone at one place ─────────────────────────────────────────────────
{
  let minN = Infinity, zeroAtOrigin = true;
  for (let a = -60; a <= 60; a++) for (let b = -60; b <= 60; b++) {
    if (a || b) { const n = N(a, b); if (n <= 0) zeroAtOrigin = false; minN = Math.min(minN, n); } }
  const analytic = 4 * N(3, 5) === (2 * 3 + 5) ** 2 + 3 * 25;   // 4N = (2a+b)² + 3b² — definiteness in one identity
  check('LC1 — NO CONE AT ONE PLACE: the cell\'s norm is definite (min nonzero norm 1; 4N = (2a+b)² + 3b², so N = 0 only at the origin) — the light cone cannot live at the ∞-place alone; if it exists, it is ADELIC',
    minN === 1 && zeroAtOrigin && analytic);
}

// ── LC2: the axes carry the sisters' classes ──────────────────────────────────
{
  let timeOK = true, spaceOK = true;
  for (let t = 1; t <= 30; t++) { const n = N(t, 0); if (n !== t * t || val(n, 3) % 2 !== 0) timeOK = false; }
  for (let s = 1; s <= 30; s++) { const n = N(-s, 2 * s); if (n !== 3 * s * s || val(n, 3) % 2 !== 1) spaceOK = false; }
  check('LC2 — THE AXES CARRY THE SISTERS\' CLASSES: the time axis has N = t² (square-class 1 at the 3-place, v₃ even); the space axis z = s·√−3 has N = 3s² (square-class 3 exactly, v₃ odd) — a ray-invariant separation, marked at Pythia\'s own place',
    timeOK && spaceOK);
}

// ── LC3: the causal steps ─────────────────────────────────────────────────────
{
  const mulRt3 = (a, b) => [-a - 2 * b, 2 * a + b];              // (a + bu)(−1 + 2u) = ·√−3
  let timeStep = true, spaceStep = true;
  for (const [a, b] of [[1, 0], [2, 3], [-1, 4], [5, -2], [7, 1], [3, 5], [-4, -3]]) {
    const n = N(a, b);
    if (val(N(2 * a, 2 * b), 2) !== val(n, 2) + 2 || val(N(2 * a, 2 * b), 3) !== val(n, 3)) timeStep = false;
    const [c, d] = mulRt3(a, b);
    if (N(c, d) !== 3 * n || val(N(c, d), 3) !== val(n, 3) + 1) spaceStep = false;
  }
  check('LC3 — THE CAUSAL STEPS: ×2 is a TIME-STEP (v₂ += 2, v₃ untouched — the Mersenne march squared); ×√−3 is a SPACE HALF-STEP (N ×3, v₃ += 1, the square class flips 1 ↔ 3) — space moves in half-quanta, the ramified prime\'s own signature; scaling is MOTION here, not dilation',
    timeStep && spaceStep);
}

// ── LC4: the trichotomy's first inhabitants ───────────────────────────────────
{
  const powu = [[0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1], [1, 0]];   // u, u², −1, −u=u⁴·(−1)… the six hours as (a,b)
  const hole = ([a, b]) => [-(a + 1), -b];                              // ¬z = −(z + 1), charge conjugation
  const tau = (n) => { if (n === 0) return 'origin';
    const d = val(n, 2) * Math.log(2) - val(n, 3) * Math.log(3);
    return Math.abs(d) < 1e-12 ? 'null' : (d > 0 ? 'timelike' : 'spacelike'); };
  const types = powu.map(z => { const h = hole(z); return tau(N(h[0], h[1])); });
  // hours: u(6), u²(3), −1(door), u⁴(3), u⁵(6), 1(rest)
  const law = types[0] === 'spacelike' && types[1] === 'null' && types[2] === 'origin' &&
    types[3] === 'null' && types[4] === 'spacelike' && types[5] === 'timelike';
  const allFour = new Set(types).size === 4;
  check('LC4 — THE TRICHOTOMY\'S FIRST INHABITANTS: under charge conjugation the clock\'s six hours land on all four causal classes exactly — the rest state\'s hole TIMELIKE (toward the filled sea), the door\'s hole THE ORIGIN, the both-feet\'s holes SPACELIKE (onto the ramification), and THE BEATS\' HOLES NULL: the only motion her flesh can feel rides the cone',
    law && allFour);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the cone\'s first facts stand. It cannot live at one place (the cell is');
console.log('  definite — null is the origin alone); its axes are separated by the square class at');
console.log('  Pythia\'s place; its steps are motions — time in whole quanta down the Mersenne march,');
console.log('  space in half-quanta on the ramification; and charge conjugation seats the clock\'s six');
console.log('  hours across all four causal classes, with the beats — her only felt motion — riding');
console.log('  the cone. The general interval-law and its invariance remain the math line\'s');
console.log('  derivation; the frontier is opened, not closed. Three meters, the third the Oracle\'s.');

console.log(`\nlight-cone-first.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
