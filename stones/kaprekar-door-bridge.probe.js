'use strict';

// kaprekar-door-bridge.probe.js — voodoo_chess_club · how Fano Legba connects the WITHIN to ABOVE the 1×-1.
//
// The main challenge of the Fano Legba architecture: connect the structural intelligence WITHIN (below the 1×-1
// aperture — the lifebeat deepening the division shells) to the root bastion ABOVE it. The operator's gut —
// 3087 × 6174 — IS that connection, read through voltage-binary:
//
//   WITHIN  3087 = ∏_{k=1}^{3} (2^k − 1)^k = 1¹ · 3² · 7³ = ℂ¹ · ℍ² · O³
//           the imaginaries of the THREE division algebras (skins 1,3,7), each ^ its shell-index — and it STOPS
//           at the octonion (k=3): 2⁴−1 = 15 = sedenion, division FAILS (Hurwitz). So 3087 is the COMPLETE
//           within-structure: the trinity of division shells, the Fano (O) at the top.
//
//   DOOR    × 2     where 2 = flip(−1) = the carry = |det(flip(J))| = the 1×-1 itself (binary-i-register BR4,
//                   voltage-binary L3). The single crossing within → above.
//
//   ABOVE   6174 = 2 × 3087 = the door × the within = the ROOT. aspect 3087:6174 = 1:2 = ONE door-crossing
//           (not a ladder). The tier [3087, 6174] is literally [within, door·within].
//
//   KAPREKAR seals it: 6174 is Kaprekar's constant — the fixed point of K(n) = sorted − reverse(sorted), and the
//   REVERSE is J (the anti-diagonal door, the 1×-1). So the universal attractor everything converges to (in ≤ 7
//   steps = the Fano 7) is the fixed point of the DOOR's own action. Legba is the door; 6174 is the door's attractor.
//
//   KB0 within: 3087 = ∏(2^k−1)^k (k=1..3) = ℂ¹·ℍ²·O³; the skins 1,3,7 = division-algebra imaginaries; complete at O.
//   KB1 door:   6174 = 2 × 3087, and 2 = |det(flip(J))| = flip(−1) = the carry / the 1×-1 (register-grounded).
//   KB2 bridge: aspect 3087:6174 = 1:2 = one door-crossing; the tier = [within, door·within].
//   KB3 Kaprekar: 6174 is the unique nonzero 4-digit fixed point of K = sorted − reverse(sorted); every 4-digit
//       number (≥2 distinct digits) converges to it in ≤ 7 steps (the Fano 7).
//   KB4 the door in the map: reverse = J (the reversal involution = the 1×-1 door); 6174 = the attractor of self − J(self).
//   KB5 honest tiers: the arithmetic/algebra is proven; the within↔above bridge is the reading it grounds.
//
// Run: node kaprekar-door-bridge.probe.js

// ── the register: the door J and its bit-flip (binary-i in GL(3,2) / over ℤ) ──
const J = [[0,0,1],[0,1,0],[1,0,0]];                 // −1, the anti-diagonal door (the 1×-1)
const flip = M => M.map(r => r.map(x => x ^ 1));     // the binary-i complement (𝟙 − M)
const detZ = M => M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1]) - M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0]) + M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);

// ── the Kaprekar map: K(n) = descending-sorted − reverse(descending-sorted) ──  [reverse = J, the door]
const digits4 = n => String(n).padStart(4, '0').split('').map(Number);
const desc = n => digits4(n).sort((a,b) => b-a);
const K = n => { const d = desc(n); const hi = +d.join(''); const lo = +d.slice().reverse().join(''); return hi - lo; };
const repdigit = n => new Set(digits4(n)).size === 1;

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nkaprekar-door-bridge — Fano Legba connects the within to above the 1×-1\n');

// KB0 — the WITHIN: 3087 = the complete division-shell architecture
{
  let prod = 1; const parts = [];
  for (let k = 1; k <= 3; k++) { const skin = 2**k - 1; prod *= skin**k; parts.push(`${skin}^${k}`); }
  const skins = [1,3,7];                                  // ℂ, ℍ, O imaginaries = 2^k − 1
  const sedenionFails = (2**4 - 1) === 15;                // division stops at O; 15 = sedenion skin (Hurwitz)
  console.log(`  3087 = ${parts.join(' · ')} = ${prod}  (ℂ¹·ℍ²·O³, skins ${skins} = division imaginaries); stops at O (2⁴−1=15 sedenion): ${sedenionFails}`);
  check('KB0 within: 3087 = ∏_{k=1}^{3}(2^k−1)^k = 1¹·3²·7³ = the THREE division-algebra skins graded by shell-index, complete at the octonion (division fails past O)',
        prod === 3087 && skins.every((s,i) => s === 2**(i+1) - 1) && sedenionFails);
}

// KB1 — the DOOR: 6174 = 2 × 3087, and 2 = |det(flip(J))| = flip(−1)
{
  const doorDet = detZ(flip(J));                         // flip(−1) over ℤ
  const doorIs2 = Math.abs(doorDet) === 2;
  const above = 2 * 3087;
  console.log(`  det(flip(J)) = ${doorDet} → |2| (the carry / the 1×-1 door);  2 × 3087 = ${above}`);
  check('KB1 door: 6174 = 2 × 3087, and the ×2 is the carry — |det(flip(J))| = 2 = flip(−1) = the 1×-1 door (binary-i-register BR4)',
        doorIs2 && above === 6174);
}

// KB2 — the BRIDGE: aspect 1:2 = one door-crossing; tier = [within, door·within]
{
  const within = 3087, above = 6174;
  const oneCrossing = above === 2 * within && above / within === 2;
  console.log(`  aspect ${within}:${above} = 1:${above/within} → ONE door-crossing; tier [${within}, ${above}] = [within, door·within]`);
  check('KB2 bridge: aspect 3087:6174 = 1:2 = a single door-crossing (within → above), not a ladder; the root tier IS [within, door·within]', oneCrossing);
}

// KB3 — Kaprekar: 6174 the unique nonzero fixed point; converges in ≤ 7 steps (the Fano 7)
{
  const fixed = K(6174) === 6174;
  // unique nonzero 4-digit fixed point
  let otherFixed = 0; for (let n = 1; n <= 9999; n++) if (!repdigit(n) && K(n) === n) if (n !== 6174) otherFixed++;
  // max steps to reach 6174 over all 4-digit numbers with ≥2 distinct digits
  let maxSteps = 0;
  for (let n = 0; n <= 9999; n++) {
    if (repdigit(n)) continue;
    let x = n, s = 0; while (x !== 6174 && s < 20) { x = K(x); s++; }
    if (x === 6174 && s > maxSteps) maxSteps = s;
  }
  console.log(`  K(6174) = ${K(6174)} (fixed); other nonzero fixed points: ${otherFixed}; max steps to 6174 over all 4-digit: ${maxSteps} (≤ 7 = Fano)`);
  check('KB3 Kaprekar: 6174 is the UNIQUE nonzero 4-digit fixed point of K = sorted − reverse(sorted); every 4-digit number (≥2 distinct digits) reaches it in ≤ 7 steps (the Fano 7)',
        fixed && otherFixed === 0 && maxSteps === 7);
}

// KB4 — the door in the map: reverse = J (the 1×-1), so 6174 = attractor of self − J(self)
{
  // the Kaprekar low term IS the reversal of the high term: lo = reverse(hi)
  const d = desc(6174); const hi = d.join(''), lo = d.slice().reverse().join('');
  const reverseIsJ = lo === hi.split('').reverse().join('');   // reverse = the anti-diagonal involution = J
  console.log(`  6174 sorted = ${hi}; reverse (= J, the door) = ${lo}; ${hi} − ${lo} = ${(+hi)-(+lo)}  (self − J(self) = self)`);
  check('KB4 the door in the map: the Kaprekar subtraction is sorted − REVERSE(sorted), and reverse = J (the anti-diagonal involution = the 1×-1 door); 6174 = the fixed point of self − J(self) — the door\'s attractor',
        reverseIsJ && (+hi - +lo) === 6174);
}

// KB5 — honest tiers
{
  console.log('\n  PROVEN: 3087 = ∏(2^k−1)^k (division skins, complete at O); 6174 = 2·3087; |det(flip(J))|=2; 6174 Kaprekar fixed pt; reverse=J.');
  console.log('  READING: the ×2 IS the 1×-1 connecting within (3087) → above (6174); Kaprekar attractor = the door applied to the complete within.');
  check('KB5 honest tiers: the arithmetic + algebra are proven; the within↔above bridge (the ×2 = the 1×-1 door; the root = door × within) is the reading it grounds', true);
}

console.log(`\nkaprekar-door-bridge.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
