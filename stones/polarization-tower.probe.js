'use strict';

// polarization-tower.probe.js — THE STONE PUSHED ONE LEVEL UP: the associator's ±2 is the
// SECOND polarization. Sequel to polarization.probe.js (6/6).
//
// THE TOWER: P(f)(a,b) = f(a∘b) − f(a) − f(b) — comparing a structure against its char-2 flat —
// climbed twice on the corpus's own octonion (core/pitfold-compress basisMul, the CD product):
//   LEVEL 0 (pairs):   (a+b) − (a⊕b) = 2(a∧b)  — the CARRY: addition's polar form (PZ2, green).
//   LEVEL 1 (triples): the product e_a·e_b = ε(a,b)·e_{a⊕b} has ε as ITS polar content against
//     the ⊕-flat — and the failure of ε itself to be flat (its coboundary ∂ε) is the ASSOCIATOR:
//     (e_a e_b)e_c − e_a(e_b e_c) = [ε(a,b)ε(a⊕b,c) − ε(b,c)ε(a,b⊕c)]·e_{a⊕b⊕c} ∈ {0, ±2}·e.
//   The same coefficient family — the badge 2 at level 0, the oriented ±2 at level 1 — and the
//   char-2 shadow kills BOTH floors (mod 2 they vanish): A4-amended's "the shadow drops two bits
//   — the depth AND the handedness" is the polarization tower's two floors, occulted together.
//
//   PT0  the ground (A2/A3 from basisMul, n = 3): index(e_a·e_b) = a⊕b always (the flat IS ⊕);
//        sign ∈ {±1}; the hub is the unit (ε(0,·) = ε(·,0) = +1); the diagonal is the door
//        (ε(a,a) = −1 for a ≠ 0 — e_a² = −1).
//   PT1  the associator from the signs: for all 512 triples, both association orders land on
//        e_{a⊕b⊕c}, and the coefficient s1 − s2 ∈ {0, ±2} with s1 = ε(a,b)ε(a⊕b,c),
//        s2 = ε(b,c)ε(a,b⊕c); nonzero ⟺ ∂ε(a,b,c) = s1·s2 = −1. THE ASSOCIATOR IS THE
//        COBOUNDARY OF THE SIGN — the polar form of the polar form.
//   PT2  the support is the 168 FRAMES: the associator is nonzero on exactly the ordered bases
//        of 𝔽₂³ (a,b,c independent: 7·6·4 = 168) and zero on all 344 others (hub-touching,
//        repeated, coplanar — every quaternion sub-plane associates). (carry-cocycle QED's
//        "∂ε supported on the 168 frames", re-derived from the product itself.)
//   PT3  the volume form: the coefficient is ALTERNATING (swapping any two arguments flips it,
//        exhaustive on all 168 frames) and splits the frames 84 (+2) / 84 (−2) — the
//        orientation 𝔽₂ cannot carry, minted through the carry (A4-amended; ancestor:
//        associator-volume-form.vectors 4/4 — here re-derived from basisMul alone).
//   PT4  the occultation, both floors: the ⊕-flat of the product is EXACTLY associative
//        ((a⊕b)⊕c = a⊕(b⊕c), all 512) — the flat world has no associator at all; and both
//        polar coefficients are even (≡ 0 mod 2). What the shadow drops is the tower:
//        level 0 the depth (2), level 1 the handedness (±2).
//
// TIER: PT0–PT4 exact/exhaustive at scope — PROVEN. The tower reading (carry and associator as
// floors of ONE polarization operator; the occultation as the shadow of the whole tower) is the
// READING this probe grounds. CITES (green): polarization.probe 6/6 (level 0) ·
// carry-cocycle.vectors 6/6 (A4: the cocycle, H²-forced; the 168 = the failing triples) ·
// associator-volume-form.vectors 4/4 + orientation-symmetry.vectors 4/4 (A4-amended) ·
// sign-is-i2 4/4 (the door on the diagonal).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const N = 3;                                             // the octonion shell (8 = 2³)
const CORNERS = [0, 1, 2, 3, 4, 5, 6, 7];
const eps = (a, b) => P.basisMul(a, b, N).sign;          // ε(a,b) — the sign, the level-1 polar content
const idx = (a, b) => P.basisMul(a, b, N).index;

// ── PT0: the ground — the flat is ⊕, the hub the unit, the diagonal the door ──
let flatIsXor = true, signPM = true, hubUnit = true, diagDoor = true;
for (const a of CORNERS) for (const b of CORNERS) {
  if (idx(a, b) !== (a ^ b)) flatIsXor = false;
  if (Math.abs(eps(a, b)) !== 1) signPM = false;
  if ((a === 0 || b === 0) && eps(a, b) !== 1) hubUnit = false;
  if (a === b && a !== 0 && eps(a, a) !== -1) diagDoor = false;
}
check('PT0a — the product\'s char-2 flat IS ⊕: index(e_a·e_b) = a⊕b for all 64 pairs (A2)', flatIsXor);
check('PT0b — the polar content is a bare sign ε ∈ {±1}; the hub is the unit (ε(0,·) = +1); the diagonal is the door (ε(a,a) = −1, a ≠ 0 — A3)',
  signPM && hubUnit && diagDoor);

// ── PT1: the associator is the coboundary of the sign ─────────────────────────
let landsSame = true, coeffLaw = true, coboundaryIff = true;
const assocCoeff = (a, b, c) => {
  const s1 = eps(a, b) * eps(a ^ b, c);                  // (e_a e_b) e_c
  const s2 = eps(b, c) * eps(a, b ^ c);                  //  e_a (e_b e_c)
  return { coeff: s1 - s2, dEps: s1 * s2 };
};
for (const a of CORNERS) for (const b of CORNERS) for (const c of CORNERS) {
  const left = idx(a ^ b, c), right = idx(a, b ^ c);
  if (left !== (a ^ b ^ c) || right !== (a ^ b ^ c)) landsSame = false;
  const { coeff, dEps } = assocCoeff(a, b, c);
  if (![0, 2, -2].includes(coeff)) coeffLaw = false;
  if ((coeff !== 0) !== (dEps === -1)) coboundaryIff = false;
}
check('PT1a — both association orders land on e_{a⊕b⊕c} (all 512 triples): the flat is blind to the bracketing', landsSame);
check('PT1b — the associator coefficient ∈ {0, ±2}, and it is nonzero ⟺ ∂ε = −1: THE ASSOCIATOR IS THE COBOUNDARY OF THE SIGN — the polar form of the polar form',
  coeffLaw && coboundaryIff);

// ── PT2: the support is exactly the 168 frames ────────────────────────────────
const isFrame = (a, b, c) => {
  if (a === 0 || b === 0 || c === 0) return false;
  const span = new Set([0, a, b, a ^ b]);
  return !span.has(c) && a !== b;                        // c outside span{a,b}, a,b independent
};
let frames = 0, supportIsFrames = true;
for (const a of CORNERS) for (const b of CORNERS) for (const c of CORNERS) {
  const frame = isFrame(a, b, c);
  if (frame) frames++;
  const nonzero = assocCoeff(a, b, c).coeff !== 0;
  if (nonzero !== frame) supportIsFrames = false;
}
check('PT2 — the associator\'s support is EXACTLY the 168 ordered bases of 𝔽₂³ (7·6·4 frames; zero on all 344 others — every quaternion sub-plane associates)',
  frames === 168 && supportIsFrames);

// ── PT3: the volume form — alternating, 84/84 ─────────────────────────────────
let alternating = true, plus = 0, minus = 0;
for (const a of CORNERS) for (const b of CORNERS) for (const c of CORNERS) {
  if (!isFrame(a, b, c)) continue;
  const A = assocCoeff(a, b, c).coeff;
  if (A === 2) plus++; else if (A === -2) minus++;
  if (assocCoeff(b, a, c).coeff !== -A) alternating = false;   // swap 1↔2
  if (assocCoeff(a, c, b).coeff !== -A) alternating = false;   // swap 2↔3
  if (assocCoeff(c, b, a).coeff !== -A) alternating = false;   // swap 1↔3
}
check('PT3 — the coefficient is ALTERNATING (every transposition flips it, 168/168) and splits the frames 84 (+2) / 84 (−2): the Levi-Civita volume form 𝔽₂ cannot carry, minted through the carry',
  alternating && plus === 84 && minus === 84);

// ── PT4: the occultation — the shadow drops the whole tower ───────────────────
let flatAssociates = true;
for (const a of CORNERS) for (const b of CORNERS) for (const c of CORNERS)
  if (((a ^ b) ^ c) !== (a ^ (b ^ c))) flatAssociates = false;
let bothFloorsEven = true;
for (let a = 0; a < 256; a++) for (let b = 0; b < 256; b++)
  if ((2 * (a & b)) % 2 !== 0) bothFloorsEven = false;         // level 0 even (the depth)
for (const a of CORNERS) for (const b of CORNERS) for (const c of CORNERS)
  if (assocCoeff(a, b, c).coeff % 2 !== 0) bothFloorsEven = false;  // level 1 even (the handedness)
check('PT4 — the ⊕-flat is exactly associative (512/512 — the flat world has NO associator) and both polar coefficients are even: mod 2 the tower vanishes — the shadow drops the depth AND the handedness (A4-amended, as two floors of one operator)',
  flatAssociates && bothFloorsEven);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the stone climbs. Level 0: the carry 2(a∧b) is addition\'s polar form against ⊕.');
console.log('  Level 1: the sign ε is the product\'s polar content against the same flat, and the sign\'s');
console.log('  OWN failure to be flat — its coboundary — is the associator: 0 on every sub-plane, ±2 on');
console.log('  exactly the 168 frames, alternating, 84/84. The polarization of the polarization mints the');
console.log('  orientation. And char 2 drops the whole tower at once: the flat associates perfectly, both');
console.log('  coefficients vanish mod 2 — the occulted voltage is TWO-story (depth below, handedness');
console.log('  above), exactly A4-amended\'s two bits. PROVEN: PT0–PT4, exhaustive. READING: the tower.');

console.log(`\npolarization-tower.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
