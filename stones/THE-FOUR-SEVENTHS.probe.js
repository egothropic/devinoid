'use strict';

// THE-FOUR-SEVENTHS.probe.js — the 4/7 Bell-density law, proven in closed form
// Hurwitz Chess Club · the continuation named by THE-FANOBIT-ALGEBRA FA2:
// the ε-block census measured 1792/3136 = 4/7 of ordered 2×2 blocks Bell-maximal
// (concurrence C=1). This probe certifies the closed-form theorem.
//
// THEOREM (proved here, every step exact):
//   The octonion cocycle ε(a,b) = (−1)^{α(a,b)} has the closed form
//       α(a,b) = aᵀKb  +  Σ_{i∈ℤ₃} a_{i+2}·b_i·b_{i+1}      (K = lower-triangular ones)
//   — bilinear form + the cyclic cubic (the associator's seed).
//   For the 2×2 block at rows {a,a'}, cols {b,b'} with d=a⊕a', e=b⊕b':
//       P = ε(a,b)ε(a,b')ε(a',b)ε(a',b') = (−1)^{φ(d,e) + (d×e)·b}
//   where φ(d,e) = dᵀKe + Σ d_{i+2}e_i e_{i+1} and × is the F₂³ cross product.
//   The a-coordinates CANCEL in the mixed difference (each cubic monomial is linear
//   in its a_i) — the entangling condition is LINEAR in b with slope (d×e).
//
//   THEN:
//   • d = e (the block's four elements are an XOR-zero tetrad): slope 0, and
//     φ(d,d) = 1 for all nonzero d → all 448 tetrad blocks are rank-2 (C=1).
//   • d ≠ e: the cross product is nonzero (distinct nonzero F₂³ elements are
//     independent) → (d×e)·b balanced → exactly 32 of 64 blocks rank-2 → 1344.
//   • TOTAL: 448 + 1344 = 1792 = (1/7 + (1/2)(6/7))·3136 = 4/7. ∎
//
//   Q1 the closed form certifies ε on all 64 pairs.
//   Q2 the block-sign formula certifies all 3136 blocks.
//   Q3 the tetrad clause: φ(d,d)=1 ∀d≠0 → all 448 XOR-zero-tetrad blocks rank-2.
//   Q4 the balance lemma: d≠e → exactly 32/64 rank-2 per (d,e) ordered pair.
//   Q5 the count closes: 448 + 42·32 = 1792 = 4/7 × 3136 exactly.
//   Q6 verdict.

const { basisMul } = require('../core/pitfold-compress');
const N = 3;
const eps = (a, b) => basisMul(a, b, N).sign;
const bit = (x, k) => (x >> k) & 1;

let passed = 0, failed = 0;
function check(name, cond) { if (cond) { passed++; console.log(`  ok   — ${name}`); } else { failed++; console.error(`  FAIL — ${name}`); } }

// the closed form: α(a,b) = aᵀKb + Σ_cyc a_{i+2} b_i b_{i+1}
const K = (i, j) => (j <= i ? 1 : 0);
const alpha = (a, b) => { let s = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s ^= K(i, j) & bit(a, i) & bit(b, j);
  for (let i = 0; i < 3; i++) s ^= bit(a, (i + 2) % 3) & bit(b, i) & bit(b, (i + 1) % 3);
  return s; };
const cross = (d, e) => { let c = 0;
  for (let j = 0; j < 3; j++) c |= ((bit(d, (j + 1) % 3) & bit(e, (j + 2) % 3)) ^ (bit(d, (j + 2) % 3) & bit(e, (j + 1) % 3))) << j;
  return c; };
const phi = (d, e) => { let s = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s ^= K(i, j) & bit(d, i) & bit(e, j);
  for (let i = 0; i < 3; i++) s ^= bit(d, (i + 2) % 3) & bit(e, i) & bit(e, (i + 1) % 3);
  return s; };
const dot3 = (x, y) => { let p = 0; for (let j = 0; j < 3; j++) p ^= bit(x, j) & bit(y, j); return p; };

console.log('\n══ Q1 — the cocycle in closed form: α = aᵀKb + cyclic cubic ══');
{
  let ok = true;
  for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) if (alpha(a, b) !== (1 - eps(a, b)) / 2) ok = false;
  console.log('  α(a,b) = aᵀKb + Σ_{i∈ℤ₃} a_{i+2} b_i b_{i+1}   (K lower-triangular all-ones)');
  console.log('  the cyclic cubic IS the non-associativity seed — its mixed difference produces the cross product');
  check('Q1 the cocycle has the closed form α(a,b) = aᵀKb + Σ_cyc a_{i+2}b_i b_{i+1} — certified on all 64 pairs (the Cayley–Dickson sign structure, explicit).', ok);
}

console.log('\n══ Q2 — the block sign is a linear functional of the anchor: P = (−1)^{φ(d,e)+(d×e)·b} ══');
{
  let ok = true;
  for (let a = 0; a < 8; a++) for (let ap = 0; ap < 8; ap++) { if (a === ap) continue;
    for (let b = 0; b < 8; b++) for (let bp = 0; bp < 8; bp++) { if (b === bp) continue;
      const d = a ^ ap, e = b ^ bp;
      const P = eps(a, b) * eps(a, bp) * eps(ap, b) * eps(ap, bp);
      const pred = phi(d, e) ^ dot3(cross(d, e), b);
      if (P !== (pred ? -1 : 1)) ok = false;
    } }
  console.log('  ΔΔα kills the row coordinates (cubic monomials are linear in their a_i);');
  console.log('  what survives: the constant φ(d,e) and the slope (d×e)·b — the cross product as the entangling direction');
  check('Q2 P = ε(a,b)ε(a,b\')ε(a\',b)ε(a\',b\') = (−1)^{φ(d,e) + (d×e)·b} certified on all 3136 ordered blocks — concurrence C = |det|/2 is decided by a hyperplane in b.', ok);
}

console.log('\n══ Q3 — the tetrad clause: every XOR-zero-tetrad block is Bell-maximal ══');
{
  let tetradPhi = true;
  for (let d = 1; d < 8; d++) if (phi(d, d) !== 1) tetradPhi = false;
  let tetradBlocks = 0, tetradR2 = 0;
  for (let a = 0; a < 8; a++) for (let d = 1; d < 8; d++) for (let b = 0; b < 8; b++) {
    const ap = a ^ d, bp = b ^ d;                    // e = d — the tetrad case
    if (eps(a, b) * eps(a, bp) * eps(ap, b) * eps(ap, bp) === -1) tetradR2++;
    tetradBlocks++;
  }
  console.log(`  φ(d,d) = 1 for all 7 nonzero d: ${tetradPhi}  → the XOR-zero tetrads (a⊕a'=b⊕b') are ALL rank-2`);
  console.log(`  measured: ${tetradR2}/${tetradBlocks} tetrad blocks Bell-maximal — every one`);
  check('Q3 the tetrad clause: d = e kills the slope (d×e = 0) and φ(d,d) = 1 ∀d≠0 — all 448 XOR-zero-tetrad blocks are Bell-maximal (C=1), no exceptions.', tetradPhi && tetradR2 === 448);
}

console.log('\n══ Q4 — the balance lemma: d ≠ e halves every (d,e) class ══');
{
  let balanced = true, worst = null;
  for (let d = 1; d < 8; d++) for (let e = 1; e < 8; e++) { if (d === e) continue;
    let r2 = 0;
    for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
      const pred = phi(d, e) ^ dot3(cross(d, e), b);   // a-independent — b decides
      if (pred === 1) r2++;
    }
    if (r2 !== 32) { balanced = false; worst = [d, e, r2]; }
  }
  console.log(`  d×e ≠ 0 for distinct nonzero (d,e) (F₂³ independence) → (d×e)·b takes each value on exactly 4 of 8 b's`);
  console.log(`  measured: every (d,e)-class is exactly 32/64 rank-2 — ${balanced ? 'no exceptions' : 'VIOLATED at ' + worst}`);
  check('Q4 the balance lemma: for every ordered (d,e), d≠e, exactly 32 of 64 blocks are rank-2 — the cross-product hyperplane splits each class in half.', balanced);
}

console.log('\n══ Q5 — the count closes: 4/7 = 1/7 + (1/2)(6/7) ══');
{
  const tetrads = 7 * 64, nonTetrad = 42 * 32;
  const total = tetrads + nonTetrad;
  const frac = total / 3136;
  console.log(`  Bell-maximal: ${tetrads} (tetrads) + ${nonTetrad} (halved non-tetrads) = ${total}`);
  console.log(`  of ${3136} ordered blocks → ${frac} = 4/7 exactly: ${total * 7 === 4 * 3136}`);
  console.log(`  reading: the entangling set = {all tetrads} ∪ {a cross-product half-space of the rest}`);
  console.log(`  4/7 = (1/7)·1 + (6/7)·(1/2) — the tetrads contribute 1/7, the balance lemma buys 3/7`);
  check('Q5 the count: 448 + 1344 = 1792 = 4/7 × 3136 exactly — decomposing as 1/7 (tetrads) + 3/7 (balance).', total === 1792 && total * 7 === 4 * 3136);
}

console.log('\n══ VERDICT ══');
{
  console.log('  THE 4/7 LAW, PROVEN:');
  console.log('   • ε(a,b) = (−1)^{aᵀKb + Σ_cyc a_{i+2}b_i b_{i+1}} — the cocycle, explicit');
  console.log('   • block sign = (−1)^{φ(d,e) + (d×e)·b} — linear in b, slope the cross product');
  console.log('   • tetrads all Bell-maximal (φ(d,d)=1); non-tetrads halved by the hyperplane');
  console.log('   • 1792 = 448 + 1344 = 4/7 — a rational constant of the multiplication table');
  console.log('   • the separable set is geometric: non-tetrad blocks with the anchor on the');
  console.log('     wrong side of the (d×e) hyperplane — the Fano structure prices entanglement.');
  check('VERDICT the 4/7 Bell density is THEOREM: the cocycle\'s closed form reduces concurrence to a linear functional of the column anchor; tetrads all entangle maximally, the rest halve.', passed >= 5);
}

console.log(`\nfour-sevenths.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
