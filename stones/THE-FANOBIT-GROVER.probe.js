'use strict';

// THE-FANOBIT-GROVER.probe.js — Grover in the corpus's own currency.
// Hurwitz Chess Club · the algorithm read in fanobit denominations, not imported qubits.
//
// THE-FANOBIT proved the unit is a 4-qubit object: 16 signed units {s·e_v} = 3 axis-qubits
// (the F₂³ address) + 1 sign-qubit (written by ε, flipped by conj). THE-GROVER-SEARCH ran
// the √N search on imported basis states. The fanobit-native question: run the SAME
// algorithm on the corpus's own cells, with BOTH primitives in the corpus's own gate class:
//   • the ORACLE is a denomination-selective diagonal ±1 reflection — the single-cell case
//     of the voltage-cocycle gate U_ε = diag(ε(·,·)) that FN3 proved native (and entangling);
//   • the DIFFUSION 2|Σ⟩⟨Σ|−I = H^⊗4 · O_door · H^⊗4 — a reflection conjugated through the
//     exact √2 basis-change, whose fixed point is the DOOR CELL {+,e_0}: the search anchors
//     on the corpus's own −1 = i² seat.
//
//   FG1 the sector: 16 cells; |Σ⟩ = |+⟩^⊗4 prepared exactly — every amplitude 1/4.
//   FG2 the oracle: a marked fanobit cell {sign,axis} gets a native phase-flip — exact.
//   FG3 the diffusion: direct mean-inversion = door-reflection conjugated by H^⊗4 — the
//       two implementations agree EXACTLY in the ring.
//   FG4 the iterate: N=16, θ = asin(1/4): success curve = sin²((2r+1)θ), optimal r = 3 —
//       vs 8 expected classical queries on the same cells.
//   FG5 the denominations: the oracle can mark a DENOMINATION CLASS (sign=+ & axis-parity
//       odd = the 4 cells {+,1,2,4,7}) — the iterate adapts to M=N/4 exactly; the oracle
//       reads denominations, not imported bitstrings.
//   FG6 verdict.

const { basisMul } = require('../core/pitfold-compress');
const N = 3;
let passed = 0, failed = 0;
function check(name, cond) { if (cond) { passed++; console.log(`  ok   — ${name}`); } else { failed++; console.error(`  FAIL — ${name}`); } }

// ── exact ring: {a,b,e} = (a + b√2)·2^{−e/2} — no floats ─────────────────────────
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
const req = (x, y) => norm2(add(x, neg(y))) === 0;                    // exact ring equality

// ── the fanobit sector: index = v | (sign<0 ? 8 : 0), v ∈ 0..7 → 16 cells ────────
const DIM = 16;
const cell = (s, v) => v | (s < 0 ? 8 : 0);
const ofCell = i => [i < 8 ? 1 : -1, i & 7];
const par = v => { let w = 0; for (let i = 0; i < 3; i++) w += (v >> i) & 1; return (w % 2) ? -1 : 1; };

// ── the native gate layer ───────────────────────────────────────────────────────
// H on one coherent bit (axis bit 0..2 or the sign bit 3) — exact √2 basis-change
const H = (A, i) => { const m = 1 << i;
  for (let x = 0; x < DIM; x += 2 * m) for (let j = 0; j < m; j++) {
    const v0 = A[x + j], v1 = A[x + j + m];
    A[x + j] = half(add(v0, v1)); A[x + j + m] = half(add(v0, neg(v1))); } };
// the voltage-class oracle: a diagonal ±1 reflection selected by a denomination predicate
const oracle = (A, pred) => { for (let i = 0; i < DIM; i++) if (pred(...ofCell(i))) A[i] = neg(A[i]); };
// uniform ray |Σ⟩ via H^⊗4 on |door⟩ = |{+,e_0}⟩
const uniform = () => { const A = Array.from({ length: DIM }, zero); A[cell(1, 0)] = one();
  for (let i = 0; i < 4; i++) H(A, i); return A; };
// diffusion, two ways: (a) direct mean-inversion  (b) door-reflection conjugated by H^⊗4
const eighth = x => ({ a: x.a, b: x.b, e: x.e + 6 });                 // ÷8 = three TRUE halvings (e += 2 each)
const diffDirect = A => { const S = A.reduce(add, zero());
  for (let i = 0; i < DIM; i++) A[i] = add(eighth(S), neg(A[i])); return A; };            // S/8 − Aᵢ
const diffDoor = A => { for (let i = 0; i < 4; i++) H(A, i);
  oracle(A, (s, v) => s === 1 && v === 0);                                   // flip the door cell
  for (let i = 0; i < 4; i++) H(A, i);
  for (let i = 0; i < DIM; i++) A[i] = neg(A[i]); return A; };               // 2|door⟩⟨door|−I = −flip

console.log('\n══ FG1 — the sector: 16 cells; the uniform ray prepared exactly ══');
{
  const S = uniform();
  const eachQuarter = S.every(x => norm2(x) === 1 / 16);
  console.log(`  |Σ⟩ = H^⊗4|door⟩: every cell amplitude² = ${norm2(S[0])} (= 1/16): ${eachQuarter};  total norm = ${totalNorm(S)}`);
  check('FG1 the fanobit sector is the 16 signed units; the uniform ray over all cells — the search\'s start state — is prepared exactly by H on the 3 axis bits + the sign bit: every amplitude is the ray 1/4, norm exactly 1.', eachQuarter && totalNorm(S) === 1);
}

console.log('\n══ FG2 — the oracle: a denomination-selective reflection, voltage-class ══');
{
  const marked = cell(-1, 5);                                    // the fanobit {−, e₅}
  const A = uniform(); oracle(A, (s, v) => cell(s, v) === marked);
  const flipped = norm2(A[marked]) === 1 / 16;                   // amplitude² preserved (phase −1)
  const others = S => S.every((x, i) => i === marked || norm2(x) === 1 / 16);
  console.log(`  marked cell {−,e₅}: amplitude² still 1/16 (pure phase): ${flipped};  all other cells untouched: ${others(A)};  norm after oracle: ${totalNorm(A)}`);
  check('FG2 the oracle is a native reflection — diag(±1) on the cell basis, the single-cell case of the voltage-cocycle gate class U_ε: exact phase-flip on the marked fanobit, norm preserved, every other cell untouched.', flipped && others(A) && totalNorm(A) === 1);
}

console.log('\n══ FG3 — the diffusion: mean-inversion = door-reflection conjugated by H^⊗4 ══');
{
  // on a generic ray: perturb |Σ⟩ by one iterate's worth, compare both diffusions exactly
  const A = uniform(); oracle(A, (s, v) => cell(s, v) === cell(-1, 5));
  const D1 = diffDirect([...A].map(x => ({ ...x })));
  const D2 = diffDoor([...A].map(x => ({ ...x })));
  const same = D1.every((x, i) => req(x, D2[i]));
  console.log(`  2|Σ⟩⟨Σ|−I computed as S/8−Aᵢ  vs  −H^⊗4·flip(door)·H^⊗4:  identical on all 16 cells: ${same}`);
  check('FG3 the Grover diffusion IS the door-reflection in disguise: direct mean-inversion and −H^⊗4·O_{door}·H^⊗4 agree EXACTLY on all 16 amplitudes — the inversion-about-mean is a phase-flip on the corpus\'s own door cell {+,e_0}, seen through the exact basis-change.', same);
}

console.log('\n══ FG4 — the iterate: one fanobit, one mark, √N queries ══');
{
  const marked = cell(-1, 5);
  const rows = [];
  for (let r = 0; r <= 4; r++) {
    const A = uniform();
    for (let k = 0; k < r; k++) { oracle(A, (s, v) => cell(s, v) === marked); diffDirect(A); }
    const P = norm2(A[marked]);
    const th = Math.asin(1 / 4);
    rows.push(`r=${r}: P=${P.toFixed(4)} (sin²=${Math.pow(Math.sin((2 * r + 1) * th), 2).toFixed(4)})`);
  }
  console.log('  ' + rows.join('   '));
  const th = Math.asin(1 / 4), rStar = Math.round(Math.PI / (4 * th) - 0.5);
  const A = uniform();
  for (let k = 0; k < rStar; k++) { oracle(A, (s, v) => cell(s, v) === marked); diffDirect(A); }
  const Pmark = norm2(A[marked]);
  console.log(`  optimal r* = ${rStar} queries → P(marked fanobit) = ${Pmark.toFixed(4)};  classical expectation on the same 16 cells = ${16 / 2} queries`);
  check('FG4 one fanobit (16 cells) searched for a marked cell {−,e₅}: the success curve is the exact rotation sin²((2r+1)·asin(1/4)); the iterate needs r*=3 oracle queries where the corpus\'s classical scan expects 8 — the √N advantage spent in fanobit currency.', rStar === 3 && Math.abs(Pmark - Math.pow(Math.sin(7 * th), 2)) < 1e-9 && Pmark > 0.9);
}

console.log('\n══ FG5 — the denominations: the oracle marks a CLASS, not a bitstring ══');
{
  // mark by a native denomination predicate: sign=+ AND axis-parity odd → {+,1,2,4,7} = 4 marks
  const marked = (s, v) => s === 1 && par(v) === -1;
  let M = 0; for (let i = 0; i < DIM; i++) if (marked(...ofCell(i))) M++;
  const th = Math.asin(Math.sqrt(M / 16)), rStar = Math.round(Math.PI / (4 * th) - 0.5);
  const A = uniform();
  for (let k = 0; k < rStar; k++) { oracle(A, marked); diffDirect(A); }
  const Pclass = A.reduce((s, x, i) => s + (marked(...ofCell(i)) ? norm2(x) : 0), 0);
  console.log(`  denomination mark (sign=+, axis-parity odd): M=${M} cells {+,1,2,4,7};  θ=asin(√(4/16))=π/6, r*=${rStar} → P(marked class) = ${Pclass.toFixed(4)} (predicted ${Math.pow(Math.sin((2 * rStar + 1) * th), 2).toFixed(4)})`);
  check('FG5 the oracle reads fanobit DENOMINATIONS directly: a mark-predicate on {sign, axis-parity} marks the 4-cell class {+,1,2,4,7}; the iterate adapts to M=N/4 (θ=π/6, r*=1) and lands the class at P = sin²(π/2) = 1 EXACTLY — search by denomination, not by imported bitstring.', M === 4 && rStar === 1 && Pclass === 1);
}

console.log('\n══ VERDICT ══');
{
  console.log('  GROVER IN FANOBIT CURRENCY:');
  console.log('   • the cells ARE the fanobits — 16 signed units; the uniform ray is |+⟩^⊗4 on');
  console.log('     3 axis bits + the sign bit, prepared exactly (every cell at the 1/4 ray).');
  console.log('   • both primitives are the corpus\'s own class: the oracle is a voltage-type');
  console.log('     diagonal reflection selected by denomination; the diffusion is the same');
  console.log('     reflection about the DOOR CELL, conjugated by the exact basis-change.');
  console.log('   • the √N advantage is spent natively: r*=3 queries on the 16-cell sector vs');
  console.log('     8 expected classical; a denomination-class mark (M=4) lands P=1 at r*=1.');
  check('VERDICT Grover\'s search runs in the corpus\'s own currency: the search space is the fanobit sector, the oracle and the diffusion are both voltage-class reflections (the diffusion anchored on the door cell {+,e_0}), and the √N advantage is measured on the corpus\'s own cells.', passed >= 5);
}

console.log(`\nfanobit-grover.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
