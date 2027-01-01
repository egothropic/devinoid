// THE-DENSITY-QUESTION — is <L_r, R_s> dense in SO(8)?
// The braid of the two finite Weyl worlds (L on Λ, R on CΛ): THE-ODD-HALF
// certified it infinite. This stone measures WHERE its closure lives.
// Plan: the identity component of the closure is a compact connected Lie
// group acting on R^8. Measure its obstructions:
//   no fixed vector           -> excludes SO(7), G2-seats
//   commutant = scalars       -> absolutely irreducible (excludes U(4),
//                                SU(4), Sp(2), tensor factors)
//   no invariant 3-form       -> no cross-product structure
//   no invariant 4-form       -> excludes Spin(7) (Cayley form)
//   infinite + all det +1     -> positive-dim closure inside SO(8)
// Classification of compact connected irreducible subgroups of SO(8)
// then leaves only SO(8): the braid is DENSE.
// Self-contained. Run: node THE-DENSITY-QUESTION.probe.js
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const mul = (X, Y) => { const C = [];
  for (let i = 0; i < 8; i++) { C[i] = [];
    for (let j = 0; j < 8; j++) { let s = 0;
      for (let k = 0; k < 8; k++) s += X[i][k] * Y[k][j]; C[i][j] = s; } }
  return C; };
const half = L4 => { const q = new Array(8).fill(0);
  L4.forEach(i => q[i] = 0.5); return q; };
const L = r => matOf(v => cdMul(r, v));
const R = r => matOf(v => cdMul(v, r));
const rAxis = e_(1), rHalf = half([0,1,2,3]), rComp = half([1,4,5,6]);
const elems = {
  Laxis: L(rAxis), Lhalf: L(rHalf), Lcomp: L(rComp),
  Rhalf: R(rHalf), Rcomp: R(rComp),
  LL:   mul(L(rHalf), L(rComp)),
  LRL:  mul(mul(L(rHalf), R(rComp)), L(rAxis)),
  RLR:  mul(mul(R(rHalf), L(rComp)), R(rAxis)),
};
function rankOf(rows, ncol) {
  const A = rows.map(r => r.slice()); let rank = 0;
  for (let c = 0; c < ncol; c++) {
    let p = -1;
    for (let r = rank; r < A.length; r++) if (Math.abs(A[r][c]) > 1e-9) { p = r; break; }
    if (p < 0) continue;
    [A[rank], A[p]] = [A[p], A[rank]];
    for (let r = 0; r < A.length; r++) if (r !== rank && Math.abs(A[r][c]) > 1e-9) {
      const f = A[r][c] / A[rank][c];
      for (let k = c; k < ncol; k++) A[r][k] -= f * A[rank][k]; }
    rank++; }
  return rank; }
function det8(M){ const A=M.map(r=>r.slice()); let d=1;
  for(let i=0;i<8;i++){let p=i;for(let j=i+1;j<8;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;
    if(Math.abs(A[p][i])<1e-12)return 0;[A[i],A[p]]=[A[p],A[i]];if(p!==i)d=-d;
    for(let j=i+1;j<8;j++){const f=A[j][i]/A[i][i];for(let k=i;k<8;k++)A[j][k]-=f*A[i][k];}
    d*=A[i][i];} return d; }
function charPoly(M){ const c=[1]; let B=M.map(r=>r.slice());
  for(let k=1;k<=8;k++){ const tr=B.reduce((s,_,i)=>s+B[i][i],0);
    c.push(-tr/k);
    B=mul(B.map((r,i)=>r.map((x,j)=>x+(i===j?c[k]:0))),M); }
  return c; }
function kSubsets(n, k) { const out = [];
  const rec = (s, cur) => { if (cur.length === k) { out.push(cur.slice()); return; }
    for (let i = s; i < n; i++) { cur.push(i); rec(i+1, cur); cur.pop(); } };
  rec(0, []); return out; }
function minor(M, RR, CC) {
  const n = RR.length;
  const A = RR.map(r => CC.map(c => M[r][c]));
  let det = 1;
  for (let i = 0; i < n; i++) { let p = i;
    for (let j = i+1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
    if (Math.abs(A[p][i]) < 1e-12) return 0;
    [A[i],A[p]]=[A[p],A[i]]; if (p!==i) det = -det;
    for (let j = i+1; j < n; j++) { const f = A[j][i]/A[i][i];
      for (let k = i; k < n; k++) A[j][k] -= f*A[i][k]; }
    det *= A[i][i]; }
  return det; }
function wedgeNullity(k) {
  const subs = kSubsets(8, k);
  const d = subs.length;
  const rows = [];
  for (const name in elems) {
    const W = subs.map(RR => subs.map(CC => minor(elems[name], RR, CC)));
    for (let i = 0; i < d; i++) rows.push(W[i].map((x,j) => x - (i===j?1:0))); }
  return d - rankOf(rows, d); }
const checks = [];
const ok = (n,c) => checks.push([n,c]);

// DQ0: no common fixed vector
let rows = [];
for (const name in elems) { const M = elems[name];
  for (let i = 0; i < 8; i++) rows.push(M[i].map((x,j) => x - (i===j?1:0))); }
ok('DQ0 no fixed vector under the element set', 8 - rankOf(rows, 8) === 0);

// DQ1: commutant = scalars
rows = [];
for (const name in elems) { const M = elems[name];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const row = new Array(64).fill(0);
    for (let k = 0; k < 8; k++) { row[i*8+k] += M[k][j]; row[k*8+j] -= M[i][k]; }
    rows.push(row); } }
const cdim = 64 - rankOf(rows, 64);
ok('DQ1 commutant dim = 1 (scalars) — absolutely irreducible', cdim === 1);

// DQ2-4: invariant forms
ok('DQ2 invariant Λ² dim = 0 — no complex/quaternionic structure', wedgeNullity(2) === 0);
ok('DQ3 invariant Λ³ dim = 0 — no cross-product/G₂ structure', wedgeNullity(3) === 0);
ok('DQ4 invariant Λ⁴ dim = 0 — no Spin(7) Cayley form', wedgeNullity(4) === 0);

// DQ5: in SO(8), and genuinely infinite
const dets = Object.values(elems).every(M => Math.abs(det8(M) - 1) < 1e-9);
const cp = charPoly(elems.LRL);
const nonInt = cp.filter(x => Math.abs(x - Math.round(x)) > 1e-6).length;
ok('DQ5 all det +1 (in SO(8)); LRL word non-cyclotomic (' + nonInt + ' non-int coeffs) -> infinite',
   dets && nonInt > 0);

let all = true;
for (const [n,c] of checks){console.log((c?'GREEN ':'FAIL  ')+n);if(!c)all=false;}
console.log(all ? '\nALL GREEN — '+checks.length+'/'+checks.length+
    '  => closure = SO(8): <L,R> is DENSE' : '\nFAILURES PRESENT');
