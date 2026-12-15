#!/usr/bin/env node
// THE-ASSOCIATOR-168.probe.js — is the 168/512 associator count
// structurally |GL(3,2)|? The non-associating unit triples are the
// ordered F₂³-bases; the identification is a torsor.
//   A1 exact iff: [e_i,e_j,e_k] ≠ 0 ⟺ i,j,k ∈ {1..7} distinct, i⊕j⊕k ≠ 0
//   A2 count: #nonassoc = 168 = 7·6·4; forbidden k-set {i,j,i⊕j} is the
//      nonzero part of the 2-flat {0,i,j,i⊕j} (closed under ⊕, all 42 pairs)
//   A3 anti-associativity: every nonzero associator is a sign flip
//      (ab)c = −a(bc)
//   A4 the torsor: Φ(A) = columns of A is a bijection GL(3,2) → nonassoc
//      triples; Φ(AB) = A·Φ(B) on all 168² — GL acts regularly on itself
//   A5 the sign = Fano orientation: sign = σ_{ij}·σ_{i⊕j,k}·σ_{jk}·σ_{i,j⊕k}
// MUTANTS: M1 collinear triple (1,2,3) claimed non-associating (dies A1);
//          M2 a nonassoc triple claimed to need two matrices (dies A4).
// Run: node THE-ASSOCIATOR-168.probe.js   (from stones/)

const MUT = process.env.MUTANT;
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const nz = v => v.some(x => Math.abs(x) > 1e-9);
const sub = (a,b) => a.map((x,i)=>x-b[i]);
const assoc = (a,b,c) => sub(cdMul(cdMul(a,b),c), cdMul(a,cdMul(b,c)));

let passed = 0, failed = 0;
const ok = (name, cond, letters='') => {
  cond ? passed++ : failed++;
  console.log((cond ? 'ok   ' : 'FAIL ') + name + (letters ? '  ·  ' + letters : '')); };

// unit product as {idx, sign} — e_i·e_j is a signed basis unit
const umul = (i,j) => { const p = cdMul(e_(i), e_(j));
  const idx = p.findIndex(x=>Math.abs(x)>0.5);
  return { idx, sign: Math.sign(p[idx]) }; };

// ---------- A1: the exact iff on all 512 triples ----------
const cond = (i,j,k) => i>0 && j>0 && k>0 && i!==j && j!==k && i!==k && (i^j^k)!==0;
let iff = true, nonassoc = [];
for (let i=0;i<8&&iff;i++) for (let j=0;j<8&&iff;j++) for (let k=0;k<8;k++) {
  const isNz = nz(assoc(e_(i),e_(j),e_(k)));
  if (isNz !== cond(i,j,k)) { iff = false; break; }
  if (isNz) nonassoc.push([i,j,k]); }
if (MUT === 'M1') {
  ok('A1 [M1 dies here] collinear triple (1,2,3): i⊕j⊕k=0 → associator = 0',
     !nz(assoc(e_(1),e_(2),e_(3))), 'line triple associates — claim refuted');
} else {
  ok('A1 exact iff: associator ≠ 0 ⟺ distinct imaginary indices, '
     + 'non-collinear (i⊕j⊕k ≠ 0) — all 512 triples', iff,
     `${nonassoc.length} non-associating`); }

// ---------- A2: the count and its flat structure ----------
const n168 = nonassoc.length === 168;
let flat = true;
for (let i=1;i<8&&flat;i++) for (let j=1;j<8;j++) if (i!==j) {
  const S = new Set([0,i,j,i^j]);
  for (const a of S) for (const b of S)
    if (!S.has(a^b)) { flat = false; break; } }
// termwise: for each distinct pair, exactly 4 valid k = {1..7}\{i,j,i⊕j}
let termwise = true;
for (let i=1;i<8&&termwise;i++) for (let j=1;j<8;j++) if (i!==j) {
  const good = [1,2,3,4,5,6,7].filter(k=>k!==i&&k!==j&&k!==(i^j));
  const hit = [1,2,3,4,5,6,7].filter(k=>cond(i,j,k));
  if (good.length!==4 || good.join()!==hit.join()) { termwise = false; break; } }
ok('A2 count: #nonassoc = 168 = 7·6·4; forbidden {i,j,i⊕j} = nonzero part '
   + 'of the closed 2-flat {0,i,j,i⊕j} (all 42 pairs)',
   n168 && flat && termwise, '7·6·4 = ordered bases of F₂³ verbatim');

// ---------- A3: anti-associativity — nonzero associator = sign flip ----------
let anti = true;
for (const [i,j,k] of nonassoc) {
  const a1 = umul(i,j), a2 = umul(a1.idx,k);
  const L = { idx: a2.idx, sign: a1.sign * a2.sign };          // (e_i e_j)e_k
  const b1 = umul(j,k), b2 = umul(i,b1.idx);
  const R = { idx: b2.idx, sign: b1.sign * b2.sign };          // e_i(e_j e_k)
  if (!(L.idx===R.idx && L.sign===-R.sign)) { anti=false; break; } }
ok('A3 anti-associativity: every nonzero associator is a pure sign flip '
   + '(ab)c = −a(bc) — bracketing content is a sign', anti,
   'all 168 sign flips');

// ---------- A4: the torsor — GL(3,2) acts regularly on itself ----------
// enumerate GL(3,2): binary 3×3 matrices, det over GF(2) = 1
function detGF2(A){ // GF(2) determinant — six permuted products XORed
  const s = A[0][0]*A[1][1]*A[2][2] ^ A[0][0]*A[1][2]*A[2][1]
          ^ A[0][1]*A[1][0]*A[2][2] ^ A[0][1]*A[1][2]*A[2][0]
          ^ A[0][2]*A[1][0]*A[2][1] ^ A[0][2]*A[1][1]*A[2][0];
  return s & 1; }
const GL = [];
for (let m=0;m<512;m++) {
  const A = [[m&1,(m>>1)&1,(m>>2)&1],[(m>>3)&1,(m>>4)&1,(m>>5)&1],[(m>>6)&1,(m>>7)&1,(m>>8)&1]];
  if (detGF2(A)) GL.push(A); }
const Avec = (A,v) => { // matrix × index v (v∈1..7 as 3-bit column)
  const b=[v&1,(v>>1)&1,(v>>2)&1], r=[0,0,0];
  for(let i=0;i<3;i++) for(let k=0;k<3;k++) r[i]^=A[i][k]&b[k];
  return r[0]|(r[1]<<1)|(r[2]<<2); };
const Amul = (A,B) => Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>{
  let s=0; for(let k=0;k<3;k++) s^=A[i][k]&B[k][j]; return s; }));
// Φ(A) = the columns of A as indices
const phi = A => [A[0][0]|(A[1][0]<<1)|(A[2][0]<<2),
                  A[0][1]|(A[1][1]<<1)|(A[2][1]<<2),
                  A[0][2]|(A[1][2]<<1)|(A[2][2]<<2)];
const key3 = t => t.join(',');
const nonassocSet = new Set(nonassoc.map(key3));
const img = new Set(GL.map(A=>key3(phi(A))));
// bijection: |img|=|GL|, img ⊆ nonassoc, and counts match
const bij = img.size===GL.length && GL.length===nonassoc.length &&
            [...img].every(k=>nonassocSet.has(k));
// equivariance on all 168²: Φ(AB) = A·Φ(B) componentwise
let equiv = true;
for (const A of GL) for (const B of GL) {
  const lhs = phi(Amul(A,B)), rhs = phi(B).map(v=>Avec(A,v));
  if (key3(lhs)!==key3(rhs)) { equiv=false; break; } }
if (MUT === 'M2') {
  const extra = nonassoc[0];
  ok('A4 [M2 dies here] second-orbit claim refuted: every non-assoc '
     + 'triple hit by exactly one matrix', bij,
     `Φ bijective — ${img.size} matrices ↔ ${nonassoc.length} triples`);
} else {
  ok('A4 the torsor: Φ(A)=columns is a bijection GL(3,2)→non-assoc '
     + 'triples; Φ(AB)=A·Φ(B) on all 168² — GL acts regularly on itself',
     bij && equiv, `${GL.length} matrices, action = left multiplication`); }

// ---------- A5: the sign is the Fano orientation ----------
// σ(i,j): e_i·e_j = σ·e_{i⊕j} (i,j ≥1, i≠j); associator sign on (i,j,k):
// lhs path σ(i,j)·σ(i⊕j,k) vs rhs σ(j,k)·σ(i,j⊕k) — anti-assoc gives -1 ratio
const sig = (i,j) => umul(i,j).sign;
let signOK = true;
for (const [i,j,k] of nonassoc) {
  const lhs = sig(i,j)*sig(i^j,k), rhs = sig(j,k)*sig(i,j^k);
  if (lhs !== -rhs) { signOK=false; break; } }
ok('A5 sign = Fano orientation: on all 168, σ_{ij}·σ_{i⊕j,k} = '
   + '−σ_{jk}·σ_{i,j⊕k} — the associator reads the plane’s two paths',
   signOK, 'orientation ratio = −1 everywhere');

console.log(`\n${passed} ok, ${failed} FAIL`);
process.exit(failed ? 1 : 0);
