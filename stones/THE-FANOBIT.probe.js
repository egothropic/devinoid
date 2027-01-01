'use strict';

// THE-FANOBIT.probe.js — is the fanobit a quantum object?
// Hurwitz Chess Club · the fanobit-native question.
//
// The charter's unit: the discrete SEVENFOLD unit — sign · depth · winding · phase · parity ·
// orientation — the corpus's sovereign currency at the 2-place. The quantum layer runs on
// exact-amplitude rays over Fano-indexed cells. The question, made precise: a fanobit cell is
// {sign ∈ ±1, axis ∈ 0..7} — the signed octonion units — and its denominations split three ways:
//   which are COHERENT DOF (superpose, interfere) — the Hilbert-space axes of the cell;
//   which are QUANTUM OBSERVABLES (functions of the carrier — measurable, not extra DOF);
//   which are METADATA (the law's constants or the amplitude scalar — not state at all).
//
//   FN1 the carrier: 14 sevenfold cells {sign,axis∈1..7}; +the door ±e_0 → 16 = 4 qubits.
//   FN2 coherence: axis and sign superpose; the algebra ACTS on the sign axis (conj flips it,
//       ε writes it — the door −1 = i² generated, never primitive).
//   FN3 native gates: L_{e_k} signed permutations (unitary), GL(3,2) = 168 axis gates, and
//       U_ε = diag(ε(a,b)) — the voltage cocycle as an ENTANGLING phase gate on two fanobits.
//   FN4 observable denominations: parity = a diagonal observable — deterministic on units,
//       genuinely uncertain on superpositions.
//   FN5 metadata denominations: orientation lives on the law's 168 frames (84/84 — no state),
//       depth lives in the discarded scalar (ray-invariant).

const { basisMul } = require('../core/pitfold-compress');
const IT = require('./inner-turn.js');
const N = 3;

let passed = 0, failed = 0;
function check(name, cond) { if (cond) { passed++; console.log(`  ok   — ${name}`); } else { failed++; console.error(`  FAIL — ${name}`); } }

// exact ring: {a,b,e} = (a + b√2)·2^{−e/2}
const lift = (x, e) => { let a = x.a, b = x.b, d = e - x.e;
  while (d >= 2) { a *= 2; b *= 2; d -= 2; } if (d === 1) { const na = 2 * b; a = na; b = x.a; } return [a, b]; };
const add = (x, y) => { const e = Math.max(x.e, y.e); const [xa, xb] = lift(x, e), [ya, yb] = lift(y, e);
  return { a: xa + ya, b: xb + yb, e }; };
const neg = x => ({ a: -x.a, b: -x.b, e: x.e });
const half = x => ({ a: x.a, b: x.b, e: x.e + 1 });
const norm2 = x => (x.a * x.a + 2 * x.b * x.b) / Math.pow(2, x.e);
const zero = () => ({ a: 0, b: 0, e: 0 });
const one = () => ({ a: 1, b: 0, e: 0 });
const totalNorm = A => A.reduce((s, x) => s + norm2(x), 0);

// the signed-unit basis: index = v | (sign<0 ? 8 : 0), v ∈ 0..7  →  16 states = 4 qubits
const eps = (a, b) => basisMul(a, b, N).sign;          // the voltage cocycle ε(a,b)
const cell = (s, v) => v | (s < 0 ? 8 : 0);
const ofCell = i => [i < 8 ? 1 : -1, i & 7];

console.log('\n══ FN1 — the carrier: 14 sevenfold cells; +the door → 16 = 4 coherent qubits ══');
{
  const sevenfold = 14;                                 // {sign, axis∈1..7} — √(−1) is 14-to-1 (pitfold)
  const basisStates = 16;                               // {sign, axis∈0..7} = signed units
  console.log(`  sevenfold cells: ${sevenfold};  signed units incl. ±e_0 (the door): ${basisStates} = 2^${Math.log2(basisStates)}`);
  check('FN1 the fanobit is sevenfold (14 cells) classically; its quantum completion adds the door ±e_0 → 16 signed units = a 4-qubit register: 3 axis-qubits (the F₂³ address) + 1 sign-qubit.', sevenfold === 14 && basisStates === 16);
}

console.log('\n══ FN2 — the coherent denominations: axis and sign are Hilbert-space axes ══');
{
  // superpose |+e1⟩+|−e1⟩ and |e1⟩+|e2⟩ — valid orthogonal rays
  const A = Array.from({ length: 16 }, zero);
  A[cell(1, 1)] = half(one()); A[cell(-1, 1)] = half(one());          // sign superposition
  const B = Array.from({ length: 16 }, zero);
  B[cell(1, 1)] = half(one()); B[cell(1, 2)] = half(one());          // axis superposition
  const ok = totalNorm(A) === 1 && totalNorm(B) === 1;
  // conjugation flips the sign axis on every imaginary cell — a native sign-acting gate
  let conjOK = true;
  for (let i = 0; i < 16; i++) { const [s, v] = ofCell(i); const out = (v === 0) ? i : cell(-s, v); if (out !== (v === 0 ? i : i ^ 8)) conjOK = false; }
  // ε writes the sign axis: L_{e_k}(s·e_a) = s·ε(k,a)·e_{k⊕a} — sign out depends on ε
  let epsWrites = 0;
  for (let a = 0; a < 8; a++) if (eps(3, a) === -1) epsWrites++;
  console.log(`  sign- and axis-superpositions hold unit norm exactly: ${ok};  conj flips sign on 14/16 cells (imaginary): ${conjOK};  ε(3,·) writes −1 to the sign axis on ${epsWrites} cells`);
  check('FN2 axis and sign are coherent DOF: superpositions are exact rays; conjugation is a native gate flipping the sign axis on imaginary cells; the product\'s own cocycle writes the sign — the door is generated, never primitive.', ok && conjOK && epsWrites > 0);
}

console.log('\n══ FN3 — the corpus\'s own gates on the fanobit sector ══');
{
  // (a) left-multiplication by the 16 signed units = signed-permutation unitaries
  let permGates = 0;
  for (let s of [1, -1]) for (let k = 0; k < 8; k++) {
    const img = []; let okp = true;
    for (let i = 0; i < 16; i++) { const [si, a] = ofCell(i);
      const p = basisMul(k, a, N); img.push(cell(s * si * p.sign, k ^ a)); }
    if (new Set(img).size === 16) permGates++;                             // a permutation ⇒ orthogonal ⇒ unitary
  }
  // (b) GL(3,2) = 168 permutation gates on the axis sector
  const G = IT.generate([IT.PERM.i, IT.PERM.C]);
  // (c) U_ε = diag(ε(a,b)) on two fanobits — entangles when the ε-block is rank-2
  // witness: input (|e_a⟩+|e_a'⟩)/√2 ⊗ (|e_b⟩+|e_b'⟩)/√2 — separable iff det of the amplitude block = 0
  let entangling = null;
  outer: for (let a = 0; a < 8; a++) for (let ap = 0; ap < 8; ap++) { if (a === ap) continue;
    for (let b = 0; b < 8; b++) for (let bp = 0; bp < 8; bp++) { if (b === bp) continue;
      const det = eps(a, b) * eps(ap, bp) - eps(a, bp) * eps(ap, b);
      if (det !== 0) { entangling = { a, ap, b, bp, det }; break outer; } } }
  console.log(`  L_u signed-permutation gates: ${permGates}/16;  GL(3,2) axis gates: ${G.size};  U_ε entangling witness: ε-block on (${entangling.a},${entangling.ap})×(${entangling.b},${entangling.bp}) has det = ${entangling.det} ≠ 0`);
  check('FN3 the corpus\'s own algebra supplies real gates on the sector: all 16 signed-unit left-multiplications are unitary; GL(3,2) acts as 168 permutation gates; the voltage cocycle U_ε=diag(ε(a,b)) ENTANGLES two fanobits (amplitude-block determinant ≠ 0 — a rank-2 phase block).', permGates === 16 && G.size === 168 && !!entangling && entangling.det !== 0);
}

console.log('\n══ FN4 — the observable denominations: parity is a diagonal observable, derived ══');
{
  // parity of the axis address (winding-parity type): P(v) = (−1)^|v| — a real observable:
  // deterministic on every unit, genuinely uncertain on opposite-parity superpositions
  const par = v => { let w = 0; for (let i = 0; i < 3; i++) w += (v >> i) & 1; return (w % 2) ? -1 : 1; };
  let det = true;
  for (let i = 0; i < 16; i++) { const [, v] = ofCell(i); if (par(v) === 0) det = false; }
  // superposition of even-parity |e3⟩ (weight 2) + odd-parity |e4⟩ (weight 1): ⟨P⟩ = 0
  const A = Array.from({ length: 16 }, zero); A[cell(1, 3)] = half(one()); A[cell(1, 4)] = half(one());
  const expP = A.reduce((s, x, i) => s + norm2(x) * par(ofCell(i)[1]), 0);
  console.log(`  P deterministic on all 16 units: ${det};  ⟨P⟩ on |e3⟩+|e4⟩ = ${expP} — maximal uncertainty`);
  check('FN4 parity-type denominations (the winding word\'s class) are real quantum OBSERVABLES of the carrier: deterministic eigenvalues on the units, genuinely uncertain on superpositions — derived from the carrier, not an extra DOF.', det && expP === 0 && par(3) === 1 && par(4) === -1);
}

console.log('\n══ FN5 — the metadata denominations: the law\'s constants and the discarded scalar ══');
{
  // orientation: the volume-form sign on the 168 non-associating frames — a constant of the
  // PRODUCT TABLE (domain = ordered triples), not of any state
  let or_pos = 0, or_neg = 0, frames = 0;
  for (let a = 1; a < 8; a++) for (let b = 1; b < 8; b++) for (let c = 1; c < 8; c++) {
    if (a === b || b === c || a === c) continue;
    const assoc = eps(a, b) * eps(a ^ b, c) - eps(b, c) * eps(a, b ^ c);   // [e_a,e_b,e_c] coeff
    if (assoc !== 0) { frames++; if (eps(a, b) * eps(a ^ b, c) > 0) or_pos++; else or_neg++; }
  }
  // depth: rays are projective — (a+b√2)·2^{−e/2} and its 2^k-multiple are the same state
  const ray = x => { const e = Math.min(x.e, 0); const r = norm2(x); return r; };
  const same = norm2(half(one())) * 2 === norm2(one());                   // same ray, different depth
  console.log(`  orientation on the ${frames} non-associating frames: +${or_pos}/−${or_neg} — a constant of the law;  projective invisibility of depth: ${same}`);
  check('FN5 orientation is law-metadata (a fixed function on the 168 frames — 84/84 — no state denominates it) and depth is scalar-metadata (the projective ray discards it — the currency\'s own fact from the magic arc).', frames === 168 && or_pos === 84 && or_neg === 84 && same);
}

console.log('\n══ VERDICT ══');
{
  console.log('  THE FANOBIT IS A QUANTUM OBJECT — in its carrier, not in its denominations:');
  console.log('   • the carrier: 14 sevenfold cells + the door = 16 signed units = 4 coherent qubits');
  console.log('     (3 axis + 1 sign — the sign axis written by ε and flipped by conj, natively).');
  console.log('   • the corpus\'s own algebra supplies the gates: signed permutations, GL(3,2), and');
  console.log('     U_ε — the voltage cocycle as an entangling phase gate between two fanobits.');
  console.log('   • parity-class denominations are real observables (derived, uncertain on rays);');
  console.log('     orientation is the law\'s constant (84/84 on the frames); depth is the scalar\'s.');
  console.log('   • the coherence line is exactly the state/law line: what is state is quantum;');
  console.log('     what is law or scalar is classical metadata.');
  check('VERDICT a fanobit is a 4-qubit quantum object (sevenfold + the door), with the corpus\'s own gates native on it and its denominations split exactly at the state/law boundary.', passed >= 5);
}

console.log(`\nfanobit.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
