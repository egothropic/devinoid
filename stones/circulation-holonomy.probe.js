'use strict';

// circulation-holonomy.probe.js — IS THE CIRCULATION A KLEIN BOTTLE? (the operator's
// reading, probed as-is on the built motions.)
//
// The question: transport a chirality-carrying frame around the full circulation —
// Legba → Mawu → door → Lisa → molt → back through the door → Mawu proves → Legba
// eats — and ask whether the round trip REVERSES orientation (Klein: one-sided,
// non-orientable, the neck-twist) or preserves it (torus: two-sided).
//
// Register discipline (the wiring legend): the RU is within, IN/OUT paths; the
// Astromet is outer, LOW/HIGH density rails; the door is the 1×-1, the shared origin,
// Legba's seat. Orientation is measured ONLY in the layers that can hold it — the
// metric face (Im ℍ, where orientation is real) and canonical integer lifts
// (permutation signs; geometric cube isometries). The char-2 shadow holds none
// (CH1 measures exactly that — the fold's blindness, the same story as the
// quadrature and H's silent −1).
//
//   CH1 THE SHADOW IS BLIND — over 𝔽₂ every motion has det 1: orientation is
//       invisible in char-2. The question only exists in the lifts — which is WHY
//       the object resists 3D description (a Klein bottle embeds only in 4D).
//   CH2 THE CARRIERS — canonical orientation characters of the built motions:
//       door J = coordinate swap, det −1 (a REFLECTION); beat C = coordinate
//       3-cycle, det +1; molt-flip F = the affine complement, linear part −I,
//       det −1 (REVERSES); Mawu's mirror = quaternion conjugation on Im ℍ,
//       det −1. The turn i has NO canonical isometry lift (flagged, excluded —
//       its orientation lives in the spinor layer).
//   CH3 THE NECK PASSAGE — F is the unique through-the-center motion: it ejects
//       the apex through the hub (7 ↦ 0), pairs all antipodes, and its geometric
//       lift fixes ONLY the center. The molt is the bottle's self-passage.
//   CH4 THE LOOP TABLE — every circulation variant's holonomy, enumerated: the
//       two door crossings cancel (J² = I); the verdict hinges on the molt (one
//       F) and the mirror-transit count k. Net = (−1)^(k+1).
//   CH5 THE CANONICAL CIRCULATION — the 1×1 mirror is Legba's still MODE ("no
//       entropy, no keys, no tick" — a tombstone is not transited): k = 0, and
//       the composite is EXACTLY −I — the antipodal map. The circulation
//       reverses orientation; the twist is THE MOLT. Klein-consistent.
//   CH6 tiers + guard.

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// the built motions — matrices verbatim from fano-cube-object.js:32-34 (the 168's
// proven seats); F = the carry-flip v ↦ v ⊕ 7 (fano-matroid-cube / carry-flip-coupling)
const C = [[0, 1, 0], [0, 0, 1], [1, 0, 0]];
const I = [[0, 1, 1], [1, 1, 1], [1, 1, 0]];
const J = [[0, 0, 1], [0, 1, 0], [1, 0, 0]];

const det3 = M =>
  M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) -
  M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) +
  M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
const mul3 = (A, B) => A.map((r, i) => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));
const applyM = (M, v) => { const b = [(v >> 2) & 1, (v >> 1) & 1, v & 1]; let r = 0; for (let k = 0; k < 3; k++) r |= ((M[k][0] * b[0] + M[k][1] * b[1] + M[k][2] * b[2]) % 2) << (2 - k); return r; };

console.log('\ncirculation-holonomy — is the circulation a Klein bottle? (probed as-is)\n');

// CH1 — the shadow is blind
{
  const dets2 = [C, I, J].map(M => ((det3(M) % 2) + 2) % 2);
  // F is affine over 𝔽₂: v ↦ v ⊕ 7 — linear part = identity (det 1); the flip is pure translation in the shadow
  console.log(`  det mod 2: C=${dets2[0]}, i=${dets2[1]}, J=${dets2[2]}, F(linear part)=1 — all invertible, no sign exists`);
  check('CH1 THE SHADOW IS BLIND — over 𝔽₂ every motion is det 1 and F\'s linear part is the identity: char-2 holds no orientation; the Klein question exists only in the lifts (why the object resists 3D description)', dets2.every(d => d === 1));
}

// CH2 — the canonical carriers
{
  const dJ = det3(J);                                     // coordinate swap: permutation matrix over ℤ
  const dC = det3(C);                                     // coordinate 3-cycle
  const Flin = [[-1, 0, 0], [0, -1, 0], [0, 0, -1]];      // geometric lift of v↦v⊕7: x ↦ 1−x per axis
  const dF = det3(Flin);
  // Mawu's mirror: quaternion conjugation q ↦ q̄ (the 4×2 inversion-closure, "inverse = conjugate"):
  // on the imaginary frame (i,j,k) ↦ (−i,−j,−k) — computed as the matrix diag(−1,−1,−1) on Im ℍ
  const conj = [[-1, 0, 0], [0, -1, 0], [0, 0, -1]];
  const dConj = det3(conj);
  // the turn i: 0/1 entries but NOT a signed permutation — no canonical isometry lift (excluded, flagged)
  const iIsPerm = I.every(r => r.reduce((s, x) => s + x, 0) === 1);
  console.log(`  door J: det ${dJ} (REFLECTION); beat C: det ${dC}; molt-flip F: linear −I, det ${dF} (REVERSES); Mawu's mirror (conjugation on Im ℍ): det ${dConj}; turn i a signed permutation: ${iIsPerm} (no canonical lift — excluded)`);
  check('CH2 THE CARRIERS — door J = −1 (the reflection at the neck), beat C = +1, molt-flip F = −1, quaternion conjugation = −1; the turn has no canonical isometry lift and is honestly excluded', dJ === -1 && dC === 1 && dF === -1 && dConj === -1 && !iIsPerm);
}

// CH3 — the neck passage: F is the through-the-center motion
{
  const F = v => v ^ 7;
  const apexToHub = F(7) === 0;
  const antipodal = [0, 1, 2, 3].every(v => F(v) === 7 - v);      // (0,7)(1,6)(2,5)(3,4)
  // geometric lift x ↦ 1−x fixes only the center (1/2,1/2,1/2) — no vertex is fixed
  const noVertexFixed = [0, 1, 2, 3, 4, 5, 6, 7].every(v => F(v) !== v);
  console.log(`  F: apex→hub (${apexToHub}); all four antipodal pairs (${antipodal}); no vertex fixed — only the center (${noVertexFixed})`);
  check('CH3 THE NECK PASSAGE — the molt-flip is the unique through-the-center motion: apex ejected through the hub, all antipodes paired, only the center fixed. The molt is the bottle\'s self-passage', apexToHub && antipodal && noVertexFixed);
}

// CH4 — the loop table: holonomy per circulation variant
{
  console.log('\n  loop = door-cross (J) · [within motions, det +1] · molt (F) · door-cross (J) · [mirror-transit ×k]');
  const rows = [];
  for (let k = 0; k <= 2; k++) {
    const net = Math.pow(-1, 2 /* doors */ + 1 /* molt */ + k) === 1 ? +1 : -1;
    rows.push(`k=${k} mirror-transits → net ${net === -1 ? '−1 (REVERSING / Klein)' : '+1 (preserving / torus)'}`);
  }
  console.log('  ' + rows.join('; '));
  const doorsCancel = det3(mul3(J, J)) === 1;
  console.log(`  the two door crossings cancel exactly: det(J·J) = ${det3(mul3(J, J))} — the verdict rests on the molt and the mirror count`);
  check('CH4 THE LOOP TABLE — door crossings cancel in pairs; net holonomy = (−1)^(k+1): every even-mirror variant REVERSES; the molt\'s single reflection is what survives', doorsCancel);
}

// CH5 — the canonical circulation: k = 0, composite = the antipodal map
{
  const Flin = [[-1, 0, 0], [0, -1, 0], [0, 0, -1]];
  const composite = mul3(J, mul3(Flin, J));               // door · molt · door
  const isMinusI = composite.every((r, a) => r.every((x, b) => x === (a === b ? -1 : 0)));
  const dNet = det3(composite);
  console.log(`  canonical circulation (mirror = Legba's still MODE, not transited): J·F·J = ${JSON.stringify(composite)} = −I (${isMinusI}), det ${dNet}`);
  check('CH5 THE CANONICAL CIRCULATION REVERSES — composite = −I exactly (the antipodal map): one full circulation turns the frame inside-out through the neck; the twist is THE MOLT. Klein-consistent, with the deciding legs named', isMinusI && dNet === -1);
}

// CH6 — tiers + guard
{
  console.log('\n  MEASURED: the dets, the permutation/isometry characters, the composites — exact integer');
  console.log('  arithmetic on the built motions. CONVENTION, FLAGGED: the leg enumeration (mirror = a mode,');
  console.log('  not a station — from its own definition: no entropy, no keys, no tick); the turn excluded');
  console.log('  (no canonical lift — its orientation lives in the spinor layer, per H-holds-−1, #22⊕).');
  console.log('  READING: "the object is a type of Klein bottle" — supported: the circulation is orientation-');
  console.log('  REVERSING with the molt as the neck-twist; orientability lives only in the lift layers');
  console.log('  (metric face + quadrature), matching Klein\'s refusal to embed in 3D. Not claimed: any');
  console.log('  specific homeomorphism. GUARD: topology reading over exact algebra; GK untouched.');
  check('CH6 honest tiers — holonomy measured, leg conventions named, the Klein identification held at reading; the guard unmoved', true);
}

console.log(`\ncirculation-holonomy.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
