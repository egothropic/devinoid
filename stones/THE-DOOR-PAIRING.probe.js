'use strict';
// THE-DOOR-PAIRING — naming the objects of the wreath.
// Every G element decomposes as (a|b) = L_a on the algebra world, R_b on
// the module world, a,b in 2T. In those names:
//   D) all 192 elements are (a|b) pairs with a*b^{-1}... the knit product
//      (a,b)(c,d) = (ac, db) — right mult in module coords;
//   E) the lateral involution sigma on N\G is RIGHT-MULTIPLICATION by the
//      central order-2 element n0 = (+I | -I) — the module world's door;
//      sigma pairs all 22 children into the 11 measured lateral pairs and
//      swaps classes 0<->1 (parent<->sideways);
//   F) consequently sigma(coset) contains (a,-b) for every (a,b) — the
//      lateral partner is the antipodal sibling: ab-invariant negated.
const { cdMul, basis } = require('/home/astrodomo/Hurwitz_Chess_Club/core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const H2 = half([1,4,5,6]);
const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => cols[j][i])); };
const mmul = (A, B) => Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const transp = A => A[0].map((_, j) => A.map(r => r[j]));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const gens = WL.map(matOf);
const seen = new Map(); seen.set(mkey(I), I);
let fr = [I];
while (fr.length) {
  const nxt = [];
  for (const A of fr) for (const g of gens) {
    const B = mmul(g, A); const k = mkey(B);
    if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } }
  fr = nxt; }
const grp = [...seen.values()];
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const gSet = new Set(grp.map(mkey));
const M2 = matOf(H2), M2i = transp(M2);
const N = grp.filter(A => gSet.has(mkey(mmul(mmul(M2, A), M2i))));
const cosetOf = i => N.map(n => mkey(mmul(n, grp[i]))).sort().join('|');
const cosIdx = new Map(), cosReps = new Map(), cosMembers = new Map();
for (let i = 0; i < grp.length; i++) {
  const c = cosetOf(i);
  if (!cosIdx.has(c)) cosIdx.set(c, cosIdx.size);
  const ci = cosIdx.get(c);
  if (!cosReps.has(ci)) { cosReps.set(ci, i); cosMembers.set(ci, []); }
  cosMembers.get(ci).push(i); }
let pass = 0, fail = 0;
const ok = (cond, name) => { if (cond) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name); } };
// D) decomposition: block on {0..3} = L_a, block on {4..7} = R_b, a,b in 2T
const qmul = (a, b) => { const [a0,a1,a2,a3]=a,[b0,b1,b2,b3]=b;
  return [a0*b0-a1*b1-a2*b2-a3*b3, a0*b1+a1*b0+a2*b3-a3*b2,
          a0*b2-a1*b3+a2*b0+a3*b1, a0*b3+a1*b2-a2*b1+a3*b0]; };
const Lmat = a => { const cols=[]; for(let i=0;i<4;i++){const u=[0,0,0,0];u[i]=1;cols.push(qmul(a,u));}
  return Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>cols[j][i])); };
const Rmat = b => { const cols=[]; for(let i=0;i<4;i++){const u=[0,0,0,0];u[i]=1;cols.push(qmul(u,b));}
  return Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>cols[j][i])); };
const key4 = M => M.map(r=>r.map(x=>Math.round(x*4096)).join(',')).join(';');
const T2 = [];
for (let i = 0; i < 4; i++) { const u=[0,0,0,0];u[i]=1;T2.push(u);T2.push(u.map(x=>-x)); }
for (let s = 0; s < 16; s++) T2.push([0.5*((s&1)?-1:1),0.5*((s&2)?-1:1),0.5*((s&4)?-1:1),0.5*((s&8)?-1:1)]);
const Lk = new Map(), Rk = new Map();
T2.forEach(q=>{Lk.set(key4(Lmat(q)),q);Rk.set(key4(Rmat(q)),q);});
let decomp = 0;
for (let i = 0; i < 192; i++) {
  const A = grp[i];
  const blk = (r0,c0) => Array.from({length:4},(_,x)=>A[r0+x].slice(c0,c0+4));
  if (Lk.has(key4(blk(0,0))) && Rk.has(key4(blk(4,4)))) decomp++; }
ok(decomp === 192, 'all 192 elements decompose as (a|b), a,b in 2T');
// E) n0 = +I on world-1, -I on world-2
const n0 = grp.find(A => {
  let t = true;
  for (let i = 0; i < 4; i++) if (Math.abs(A[i][i] - 1) > 1e-6) t = false;
  for (let i = 4; i < 8; i++) if (Math.abs(A[i][i] + 1) > 1e-6) t = false;
  return t; });
ok(n0 !== undefined && mkey(mmul(n0, n0)) === mkey(I), 'n0 = (+I|-I) exists, order 2');
let central = true;
for (const g of grp) if (mkey(mmul(g, n0)) !== mkey(mmul(n0, g))) central = false;
ok(central, 'n0 is central in G');
// measured lateral pairing from THE-LATERAL-PAIR
const pairing = {2:5,3:8,4:10,5:2,6:13,7:14,8:3,9:12,10:4,11:17,12:9,13:6,
                 14:7,15:16,16:15,17:11,18:20,19:23,20:18,21:22,22:21,23:19};
let sigma = true;
for (const [c, t] of Object.entries(pairing)) {
  for (const gi of cosMembers.get(+c)) {
    if (cosIdx.get(cosetOf(idxOf(mmul(grp[gi], n0)))) !== t) sigma = false; } }
ok(sigma, 'sigma(Np) = N·p·n0 on all 22 child-cosets (elementwise)');
const sw0 = cosIdx.get(cosetOf(idxOf(mmul(grp[cosReps.get(0)], n0))));
const sw1 = cosIdx.get(cosetOf(idxOf(mmul(grp[cosReps.get(1)], n0))));
ok(sw0 === 1 && sw1 === 0, 'n0 swaps classes 0<->1 (parent<->sideways)');
console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
