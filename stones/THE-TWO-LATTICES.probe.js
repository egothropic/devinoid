// THE-TWO-LATTICES — what is Λ ∩ C·Λ, the shared sublattice under the
// 1136 shared shell points of THE-RIGHT-MULT-GROUP?
// Measured: index-2 in each E8; the index-2 condition is "coefficient of
// the half-odd root h is even" -> the intersection IS the D8 lattice
// (integer, even-sum). The two conjugate E8's are the two classical
// extensions of D8: Λ = D8 ⊔ (h + D8), C·Λ = D8 ⊔ (h̄ + D8).
// And the shared orbit piece is the D8 second shell verbatim (1136).
// Self-contained. Run: node THE-TWO-LATTICES.probe.js
'use strict';
const { basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);

// ---- the two lattices: E8 basis B (det -1, Dynkin) and its conjugate ----
const B = [
  [ .5,-.5,-.5,-.5,-.5,-.5,-.5, .5],   // h = half-odd root
  [  1,  1,  0,  0,  0,  0,  0,  0],
  [ -1,  1,  0,  0,  0,  0,  0,  0],
  [  0, -1,  1,  0,  0,  0,  0,  0],
  [  0,  0, -1,  1,  0,  0,  0,  0],
  [  0,  0,  0, -1,  1,  0,  0,  0],
  [  0,  0,  0,  0, -1,  1,  0,  0],
  [  0,  0,  0,  0,  0, -1,  1,  0],
];
const BC = B.map(b => [b[0], -b[1], -b[2], -b[3], -b[4], -b[5], -b[6], -b[7]]);
const A = B[0].map((_, i) => B.map(b => b[i]));          // columns = basis vecs
const AC = BC[0].map((_, i) => BC.map(b => b[i]));
const inv = A0 => {
  const M = A0.map((r, i) => [...r, ...[0,1,2,3,4,5,6,7].map(j => i === j ? 1 : 0)]);
  for (let i = 0; i < 8; i++) { let p = i;
    for (let j = i + 1; j < 8; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
    [M[i], M[p]] = [M[p], M[i]];
    for (let j = 0; j < 8; j++) if (j !== i) { const f = M[j][i] / M[i][i];
      for (let k = 0; k < 16; k++) M[j][k] -= f * M[i][k]; } }
  return M.map((r, i) => r.slice(8).map(v => v / M[i][i])); };
const mul = (X, Y) => { const C = [];
  for (let i = 0; i < 8; i++) { C[i] = [];
    for (let j = 0; j < 8; j++) { let s = 0;
      for (let k = 0; k < 8; k++) s += X[i][k] * Y[k][j]; C[i][j] = s; } }
  return C; };
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const Ai = inv(A), ACi = inv(AC);
const M = mul(ACi, A);                        // L-coords -> CL-coords
const inL  = v => act(Ai,  v).every(x => Math.abs(x - Math.round(x)) < 1e-9);
const inCL = v => act(ACi, v).every(x => Math.abs(x - Math.round(x)) < 1e-9);
const checks = [];
const ok = (name, cond) => { checks.push([name, cond]); };

// ---- S1: index-2 sublattice; condition = h-coefficient even; D8-form ----
const sols = [];
for (let c = 0; c < 256; c++) {
  const cv = [0,1,2,3,4,5,6,7].map(i => (c >> i) & 1);
  if (act(M, cv).every(x => Math.abs(x - Math.round(x)) < 1e-9)) sols.push(c); }
const condC0 = sols.length === 128 && sols.every(c => (c & 1) === 0);
let intForm = true, evenSum = true;
for (const c of sols) {
  const v = act(A, [0,1,2,3,4,5,6,7].map(i => (c >> i) & 1));
  if (!v.every(x => Math.abs(x - Math.round(x)) < 1e-9)) intForm = false;
  if (Math.abs(v.reduce((s,x) => s + x, 0)) % 2 > 1e-9) evenSum = false; }
ok('S1 index-2, condition = h-coeff even; intersection elements integer & even-sum (D8-form)',
   condC0 && intForm && evenSum);

// ---- S2: the two coset reps h, hbar live one in each lattice ----
const h = B[0], hb = BC[0];
ok('S2 h ∈ Λ\\CΛ and h̄ ∈ CΛ\\Λ (the two D8-extensions)',
   inL(h) && !inCL(h) && inCL(hb) && !inL(hb));

// ---- S3: shared 1136 ⊂ Λ∩CΛ; scaled = D8 second shell verbatim ----
const axis = [], half = [];
for (let i = 0; i < 8; i++) { axis.push(e_(i)); axis.push(e_(i).map(x => -x)); }
for (let s = 0; s < 70; s++) {
  // all 4-subsets of {0..7}: choose via combination counter
}
const sets4 = [];
for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++)
for (let c = b + 1; c < 8; c++) for (let d = c + 1; d < 8; d++) sets4.push([a,b,c,d]);
for (const S of sets4) for (let m = 0; m < 16; m++) {
  const q = new Array(8).fill(0);
  S.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2);
  half.push(q); }
const shared = [...axis, ...half];            // 1136
let inBoth = shared.every(v => inL(v.map(x => x * 2)) && inCL(v.map(x => x * 2)));
let d8form = true;
for (const v of shared) { const w = v.map(x => x * 2);     // {±2e_i},{±1⁴}
  if (!w.every(x => Math.abs(x - Math.round(x)) < 1e-9)) d8form = false;
  if (Math.abs(w.reduce((s,x) => s + x, 0)) % 2 > 1e-9) d8form = false;
  if (Math.abs(w.reduce((s,x) => s + x*x, 0) - 4) > 1e-9) d8form = false; }
ok('S3 shared 1136 ⊂ Λ∩CΛ and 2·shared = D8 norm²-4 shell ({±2e_i}+{±1⁴}, even-sum)',
   shared.length === 1136 && inBoth && d8form);

// ---- S4: each shell's 1024 quarter-vectors live in its own coset only ----
const qL = [], qR = [];
for (let p = 0; p < 8; p++) for (let m = 0; m < 256; m++) {
  const q = new Array(8).fill(0);
  for (let i = 0; i < 8; i++) q[i] = (i === p ? 3 : 1) * (((m >> i) & 1) ? -1 : 1) / 4;
  const sp = q.reduce((s, x) => s * Math.sign(x), 1);
  (sp < 0 ? qL : qR).push(q); }
let lOK = qL.every(v => inL(v.map(x => x * 2)) && !inCL(v.map(x => x * 2)));
let rOK = qR.every(v => inCL(v.map(x => x * 2)) && !inL(v.map(x => x * 2)));
ok('S4 quarter families split by lattice: L-quarter ⊂ Λ\\CΛ, R-quarter ⊂ CΛ\\Λ (1024 each)',
   qL.length === 1024 && qR.length === 1024 && lOK && rOK);

// ---- S5: Λ = D8 ⊔ (h + D8): every element integer-even-sum XOR half-odd ----
let clean = true, halves = 0, ints = 0;
for (let t = 0; t < 2000; t++) {
  const c = [0,1,2,3,4,5,6,7].map(() => Math.floor(Math.random() * 9) - 4);
  const v = act(A, c);
  const allI = v.every(x => Math.abs(x - Math.round(x)) < 1e-9);
  const allH = v.every(x => Math.abs(x * 2 - Math.round(x * 2)) < 1e-9 &&
                            Math.abs(x - Math.round(x)) > 1e-9);
  if (!allI && !allH) clean = false;
  if (allI) ints++; if (allH) halves++;
  if (allI && Math.abs(v.reduce((s,x) => s + x, 0)) % 2 > 1e-9) clean = false; }
ok('S5 2000 sampled Λ elements: each is integer-even-sum OR half-odd, never mixed',
   clean && ints > 0 && halves > 0);

// ---- report ----
let all = true;
for (const [n, c] of checks) { console.log((c ? 'GREEN ' : 'FAIL  ') + n); if (!c) all = false; }
console.log(all ? '\nALL GREEN — ' + checks.length + '/' + checks.length
                : '\nFAILURES PRESENT');
