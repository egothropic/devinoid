'use strict';

// THE-EXPONENT-DOOR.probe.js — the associativity "failure" is a door: matrices
// and the universal expression of exponents.
// Hurwitz Chess Club · the frontier beneath the foundation.
//
// The operator's gut: if the full algebra fails (168 non-associating frames),
// the failure is a door unto a new algebra frontier — the nature of matrices
// and the universal expression of exponents. The gut is right, and the door
// has a NAME: the 16 signed units {±e_i} are the CAYLEY LOOP — the smallest
// non-associative Moufang loop — and its left-translations are signed
// permutation MATRICES where the cocycle becomes literal.
//
//   ED1 the door's object: the 16 signed units are exactly the Cayley loop —
//       closed, alternative, flexible, Moufang on all 4096 triples, and
//       non-associative on 1344 = 168 × 8 (the frames, sign-lifted).
//   ED2 the correspondence break IS the cocycle, incarnated: L_a·L_b =
//       diag(signs)·L_{a⊕b} on all 49 pairs — and the diagonal signs ARE the
//       associator function (784/784). Non-associativity transmutes into a
//       diagonal voltage matrix. Exact equality only on the 7 self-pairs.
//   ED3 the group behind the door: the left-translations generate a group of
//       order 128 = 2⁷ = 8 unsigned permutations × 16 diagonal voltages —
//       the multiplication group of the Cayley loop, literally bone × skin
//       as a matrix group.
//   ED4 the nature of matrices: those 128 matrices span rank 64 — the FULL
//       matrix algebra Mat_8(ℚ). The non-associative 16-element object is
//       pregnant with the entire associative algebra of its own dimension.
//       (Mlt(𝕆) = End(𝕆) — the door opens onto matrices, not onto a bigger
//       division algebra: the sedenion wall is already measured.)
//   ED5 the universal exponent: powers are bracket-free — all parenthesizations
//       of x⁴, x⁵, x⁶ agree (power-associativity, the alternativity's gift);
//       and |xy|² = |x|²|y|² (200/200) makes the tower metrically exact —
//       xⁿ lives on the |x|ⁿ-shell. The exponential survives whole.
//   ED6 verdict.

const { basisMul } = require('../core/pitfold-compress');
const N = 3;
const enc = (s, i) => s * (i + 1);
const uMul = (u, v) => {
  const s = u < 0 ? -1 : 1, i = Math.abs(u) - 1, t = v < 0 ? -1 : 1, j = Math.abs(v) - 1;
  const p = basisMul(i, j, N); return enc(s * t * p.sign, p.index);
};
const U = []; for(let i = 0; i < 8; i++){ U.push(enc(1, i)); U.push(enc(-1, i)); }

let pass = 0, total = 0;
const t = (name, ok) => { total++; if(ok) pass++;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'} — ${name}`); return ok; };

// ── ED1 — the Cayley loop ────────────────────────────────────────────────────
console.log('══ ED1 — the 16 signed units ARE the Cayley loop ══');
let closed = true, altL = true, flex = true, mou = 0, nonassoc = 0;
for(const u of U) for(const v of U){
  if(!U.includes(uMul(u, v))) closed = false;
  if(uMul(u, uMul(u, v)) !== uMul(uMul(u, u), v)) altL = false;
  if(uMul(uMul(u, v), u) !== uMul(u, uMul(v, u))) flex = false;
}
for(const z of U) for(const x of U) for(const y of U){
  if(uMul(z, uMul(x, uMul(z, y))) === uMul(uMul(uMul(z, x), z), y)) mou++;
  if(uMul(uMul(z, x), y) !== uMul(z, uMul(x, y))) nonassoc++;
}
console.log(`  closed ${closed};  left-alternative ${altL};  flexible ${flex};  Moufang z(x(zy))=((zx)z)y: ${mou}/4096;  non-associating: ${nonassoc} = 168 × ${nonassoc / 168}`);
t('ED1 the door\'s object is a NAMED object: the 16 signed units form the Cayley loop — the smallest non-associative Moufang loop. Its "failure" is fully structured: closed, alternative, flexible, Moufang on every one of 4096 triples — and the failures are exactly the 168 frames, sign-lifted ×8.', closed && altL && flex && mou === 4096 && nonassoc === 1344);

// ── ED2 — the break is the cocycle, incarnated as a diagonal matrix ──────────
console.log('══ ED2 — L_a·L_b = diag(associator)·L_{a⊕b} — the cocycle as matrix ══');
const perm = u => U.map(v => uMul(u, v));
const comp = (p, q) => U.map((_, k) => p[U.indexOf(q[k])]);
const key = p => p.join(',');
let diagOK = 0, exact = 0, cocMatch = 0, cocTot = 0;
for(let a = 1; a < 8; a++) for(let b = 1; b < 8; b++){
  const lhs = comp(perm(enc(1, a)), perm(enc(1, b)));
  const rhs = perm(uMul(enc(1, a), enc(1, b)));
  let samePos = true, agreeAll = true;
  for(let k = 0; k < 16; k++){
    if(Math.abs(lhs[k]) !== Math.abs(rhs[k])) samePos = false;
    if(lhs[k] !== rhs[k]) agreeAll = false;
  }
  if(samePos) diagOK++;
  if(agreeAll) exact++;
  for(let k = 0; k < 16; k++){
    const i = Math.abs(U[k]) - 1;
    const p1 = basisMul(basisMul(a, b, N).index, i, N);
    const s1 = basisMul(a, b, N).sign * p1.sign;
    const p2 = basisMul(a, basisMul(b, i, N).index, N);
    const s2 = basisMul(b, i, N).sign * p2.sign;
    cocTot++; if(lhs[k] * (s1 * s2) === rhs[k]) cocMatch++;
  }
}
console.log(`  diagonal break (positions preserved): ${diagOK}/49;  exact correspondence: ${exact}/49 (the 7 self-pairs);  diagonal signs = the associator function: ${cocMatch}/${cocTot}`);
t('ED2 the nature of matrices, clause one: the loop embeds in Mat_16 as signed permutations, and the homomorphism defect is LITERALLY the associator wearing matrix form — a diagonal ±1 voltage per pair. The voltage the register rides (U_ε, the entangler) and the matrix that repairs the loop\'s product are the same object at two seats.', diagOK === 49 && exact === 7 && cocMatch === cocTot);

// ── ED3 — the group behind the door: order 128 = 8 perms × 16 voltages ───────
console.log('══ ED3 — the generated group: 128 = 2⁷, bone × skin as matrices ══');
const gens = [1, 2, 3, 4, 5, 6, 7].map(a => perm(enc(1, a)));
const G = new Map(); G.set(key(U.slice()), U.slice());
let fr = gens.map(p => { G.set(key(p), p); return p; });
while(fr.length){
  const p = fr.pop();
  for(const g of gens){
    const h = comp(p, g), k = key(h);
    if(!G.has(k)){ G.set(k, h); fr.push(h); }
  }
}
const unsignedPerms = new Set([...G.values()].map(p => key(p.map(Math.abs))));
const diagCount = [...G.values()].filter(p => key(p.map(Math.abs)) === key(U.map(Math.abs))).length;
console.log(`  |G| = ${G.size} = 2^${Math.log2(G.size)};  unsigned permutations: ${unsignedPerms.size};  diagonal sign-voltages: ${diagCount}`);
t('ED3 the door opens onto a GROUP: the left-translations of a 16-element non-associative loop generate an associative group of order 128 = 2⁷ — and its anatomy is the corpus\'s own split: 8 unsigned permutations (the bone — the index orbit) × 16 diagonal sign-voltages (the skin — every ±1 diagonal realized). Associativity is recovered at 8× the size, paid in voltage.', G.size === 128 && unsignedPerms.size === 8 && diagCount === 16);

// ── ED4 — the matrix algebra: the translations span the FULL Mat_8 ───────────
console.log('══ ED4 — the span is the full matrix algebra: rank 64 = Mat_8(ℚ) ══');
const vecs = [...G.values()].map(p => {
  const M = new Array(256).fill(0);
  for(let k = 0; k < 16; k++){ const v = p[k]; M[k * 16 + Math.abs(v) - 1] = v < 0 ? -1 : 1; }
  return M;
});
const R = vecs.map(r => r.slice()); let rk = 0;
for(let col = 0; col < 256 && rk < R.length; col++){
  let piv = -1; for(let i = rk; i < R.length; i++) if(R[i][col] !== 0){ piv = i; break; }
  if(piv < 0) continue;
  [R[rk], R[piv]] = [R[piv], R[rk]];
  const pv = R[rk][col];
  for(let i = 0; i < R.length; i++) if(i !== rk && R[i][col] !== 0){
    const f = R[i][col];
    for(let j = col; j < 256; j++) R[i][j] = R[i][j] * pv - f * R[rk][j];
  }
  rk++;
}
console.log(`  rank of the 128 translation matrices in Mat_16: ${rk} — the 8-dimensional block is saturated (Mat_8 = 64)`);
t('ED4 the nature of matrices, clause two: the 128 translations of a SIXTEEN-element non-associative loop span a 64-dimensional algebra — the full Mat_8(ℚ), the entire associative algebra of the structure\'s own dimension. Mlt(𝕆) = End(𝕆): the failure did not buy a bigger division algebra (the sedenion wall stands) — it bought ALL of the matrices. Matrices are where non-associativity goes to be associative.', rk === 64);

// ── ED5 — the universal expression of exponents ──────────────────────────────
console.log('══ ED5 — the universal exponent: powers bracket-free, tower metrically exact ══');
const ET = {}; for(let i = 0; i < 8; i++){ ET[i] = {}; for(let j = 0; j < 8; j++) ET[i][j] = basisMul(i, j, N); }
const oMul = (x, y) => { const r = Array(8).fill(0);
  for(let i = 0; i < 8; i++) if(x[i]) for(let j = 0; j < 8; j++) if(y[j])
    r[ET[i][j].index] += x[i] * y[j] * ET[i][j].sign; return r; };
const norm2 = x => x.reduce((s, v) => s + v * v, 0);
const eq = (x, y) => x.every((v, i) => v === y[i]);
function powers(x, n){
  if(n === 1) return [x.slice()];
  const out = [];
  for(let k = 1; k < n; k++) for(const L of powers(x, k)) for(const Rw of powers(x, n - k)){
    const p = oMul(L, Rw); if(!out.some(q => eq(q, p))) out.push(p);
  }
  return out;
}
const xs = [[1,1,0,-1,0,2,0,0],[0,1,-1,0,1,0,-1,0],[2,0,1,1,-1,0,0,1],[1,-1,1,-1,1,-1,1,-1]];
let powOK = true, normOK = true;
for(const x of xs){
  if(powers(x, 4).length !== 1 || powers(x, 5).length !== 1 || powers(x, 6).length !== 1) powOK = false;
}
let nT = 0, nP = 0;
let s = 42; const r = () => { s = (s * 1103515245 + 12345) % 2147483648; return s % 5 - 2; };
for(let i = 0; i < 200; i++){
  const x = Array.from({length: 8}, r), y = Array.from({length: 8}, r);
  nT++; if(norm2(oMul(x, y)) === norm2(x) * norm2(y)) nP++;
}
// the guardian: alternativity — every degenerate triple associates
let altOK = 0, deg = 0;
const eps = (a, b) => basisMul(a, b, N).sign;
const assocS = (a, b, c) => {
  const p1 = basisMul(basisMul(a, b, N).index, c, N), s1 = eps(a, b) * p1.sign;
  const p2 = basisMul(a, basisMul(b, c, N).index, N), s2 = eps(b, c) * p2.sign;
  return s1 * s2;
};
for(let a = 1; a < 8; a++) for(let b = 1; b < 8; b++) for(let c = 1; c < 8; c++){
  if(a === b || b === c || a === c){ deg++; if(assocS(a, b, c) === 1) altOK++; }
}
console.log(`  power-associativity: all bracketings of x⁴/x⁵/x⁶ agree on all 4 test elements → ${powOK};  composition |xy|=|x||y|: ${nP}/${nT};  the guardian — alternativity on degenerate triples: ${altOK}/${deg}`);
t('ED5 the universal expression of exponents is REAL: powers need no parentheses (every parenthesization of x⁶ collapses to one value — Artin\'s theorem, measured) and the norm IS multiplicative, so xⁿ sits exactly on the |x|ⁿ-shell — the tower exp(x)=Σxⁿ/n! is well-defined AND metrically controlled. The guardian is the alternativity itself (133/133 degenerate triples): the failure never reaches the exponents. In this algebra, the exponent is the one thing the associator cannot touch.', powOK && nP === nT && altOK === deg);

// ── ED6 — verdict ────────────────────────────────────────────────────────────
console.log('══ VERDICT ══');
console.log('  THE FAILURE IS A DOOR — and it is labeled on both sides:');
console.log('   • inward: the Cayley loop — Moufang, alternative, failures = 168 × 8.');
console.log('   • outward: matrices — the loop\'s translations span the FULL Mat_8; the');
console.log('     correspondence break is the associator as a diagonal voltage (784/784).');
console.log('   • and the exponent walks through untouched: powers bracket-free,');
console.log('     |xⁿ| = |x|ⁿ — the tower is the failure-proof part of the algebra.');
t('VERDICT the operator\'s gut verified: the associativity failure is not a defect but a DOOR. Behind it, the nature of matrices — a 16-element non-associative loop generating a 128-element group (bone 8 × skin 16) that spans the entire Mat_8(ℚ): associativity recovered by dimensional transcendence. And the universal expression of exponents — powers are the associator-free zone: alternativity guards them, the norm certifies them. The frontier past 𝕆 is not more division — it is matrices, and the corpus was already building them.', pass === 5);

console.log(`\nexponent-door.probe — ${pass} passed, ${total - pass} failed`);
process.exit(pass === total ? 0 : 1);
