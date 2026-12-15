'use strict';

// pitfold-compress.js — THE PITFOLD COMPRESSION-PROJECTION, in binary notation, down to the 8th shell.
// Alatus / Hurwitz Chess Club · v0.
//
// The descent through H written in the PROVEN binary notation (not group order): a basis element is a
// bit-index a ∈ {0,…,2ⁿ−1} = (ℤ/2)ⁿ; the algebra is the Cayley–Dickson tower (ℝ,ℂ,ℍ,O for n=0,1,2,3),
// and its product is XOR-graded:  e_a · e_b = ε(a,b) · e_{a⊕b}.
//
// COMPRESSION = the descent. Squaring collapses the index by a⊕a=0: every imaginary axis e_{a≠0}
// squares to −e_0 (the door −1), and (−e_0)² = +e_0 (the floor). So any axis is TWO rungs from the
// floor, at every shell. The scribe per descent carries (axis a, sign) — generalizing the ℍ
// (axis ∈ ℤ/3, sign ∈ ℤ/2) scribe: at shell 2ⁿ the axis is n bits, so √(−1) is (2ⁿ−1)×2-to-1.
//
// SHELLS by Cayley–Dickson dimension 2ⁿ:
//   shell 2 = ℂ  (1 bit, 1 imaginary axis)
//   shell 4 = ℍ  (2 bits, 3 axes = the Wedo pit; √−1 is 6-to-1)        ← cross-checked vs H_quaternion
//   shell 8 = O  (3 bits, 7 axes = the FANO plane; √−1 is 14-to-1)     ← the 8th shell
// Deeper is the next bit (sedenions, shell 16), the same widening — not a bigger group order.

// ── Cayley–Dickson multiplication on real coefficient vectors of length 2ⁿ ──────────
const conj = v => v.map((e, i) => i === 0 ? e : -e);
const add  = (u, v) => u.map((e, i) => e + v[i]);
const sub  = (u, v) => u.map((e, i) => e - v[i]);
function cdMul(x, y) {
  const n = x.length;
  if (n === 1) return [x[0] * y[0]];
  const h = n >> 1;
  const a = x.slice(0, h), b = x.slice(h), c = y.slice(0, h), d = y.slice(h);
  // (a,b)(c,d) = ( a c − d̄ b ,  d a + b c̄ )
  return sub(cdMul(a, c), cdMul(conj(d), b)).concat(add(cdMul(d, a), cdMul(b, conj(c))));
}

// ── the bit-graded basis ────────────────────────────────────────────────────────
const basis = (a, n) => { const v = new Array(1 << n).fill(0); v[a] = 1; return v; };
// product of two basis axes → {sign, index}; index is always a⊕b (XOR-graded)
function basisMul(a, b, n) {
  const p = cdMul(basis(a, n), basis(b, n));
  const index = p.findIndex(x => x !== 0);
  return { sign: p[index], index };
}

const SHELLS = { 2: { n: 1, name: 'ℂ' }, 4: { n: 2, name: 'ℍ' }, 8: { n: 3, name: 'O (Fano)' } };
const bitsOf = shell => SHELLS[shell].n;

// the imaginary axes of shell 2ⁿ (the √−1 set, before signs): indices 1..2ⁿ−1
const axes = n => Array.from({ length: (1 << n) - 1 }, (_, i) => i + 1);
// √(−1) branching at shell 2ⁿ = axes × {±} = (2ⁿ−1)·2
const sqrtNeg1Count = n => ((1 << n) - 1) * 2;

// the FANO lines at the 8th shell (n=3): the 7 triples {a, b, a⊕b} — the lifebeat seats / H-copies
function fanoLines() {
  const lines = new Set();
  for (let a = 1; a < 8; a++) for (let b = a + 1; b < 8; b++) {
    const c = a ^ b; const t = [a, b, c].sort((x, y) => x - y);
    lines.add(t.join(','));
  }
  return [...lines].map(s => s.split(',').map(Number));
}

// ── THE COMPRESSION-PROJECTION (the descent), with the (axis, sign) scribe ─────────
// an element is {sign: ±1, index}. compress an imaginary axis down to the floor +e_0.
function compress(elt, n) {
  if (elt.index === 0) throw new Error('compress: not an imaginary axis (already at/over the center)');
  const door = basisMul(elt.index, elt.index, n);     // e_a² = −e_0 (verify: door.sign === −1, index 0)
  const scribe = { axis: elt.index, sign: elt.sign, doorSign: door.sign * elt.sign * elt.sign };
  // step 2: (−e_0)² = +e_0 (the floor)
  const floor = basisMul(0, 0, n);                     // +e_0
  return { floor: { sign: floor.sign, index: 0 }, scribe };
}
// ascend: +e_0 → −e_0 (the door, from doorSign) → e_axis (from the scribe). Exact inverse of compress.
function decompress(scribe) {
  return { sign: scribe.sign, index: scribe.axis };
}

module.exports = {
  cdMul, conj, basis, basisMul,
  SHELLS, bitsOf, axes, sqrtNeg1Count, fanoLines,
  compress, decompress,
};
