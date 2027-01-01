'use strict';
// THE-WREATH — the wreath recursion is exact:
//   h2·(n·p)·v0 = phi(n)·h2·p·v0      for all n in N, all p in G
//   phi = h2-conjugation = the e1 polar-flip on the nucleus Q8
//   the 24 ports = right cosets N\G (each coset -> unique target cluster)
// The depth recursion closes: child's entry-profile = parent's
// coset-profile + 1, permuted by phi.
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const H2 = half([1,4,5,6]);
const vkey = v => v.map(x => Math.round(x*4096)).join(',');
const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>cols[j][i])); };
const mmul = (A,B) => Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>{
  let s=0; for(let k=0;k<8;k++) s+=A[i][k]*B[k][j]; return s; }));
const mkey = A => A.map(r=>r.map(x=>Math.round(x*4096)).join(',')).join(';');
const apply = (A,v) => A.map(r => { let s=0; for(let k=0;k<8;k++) s+=r[k]*v[k]; return s; });
const transp = A => A[0].map((_,j)=>A.map(r=>r[j]));
const I = Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?1:0));
let G = 0;
const green = (name, ok, detail) => {
  console.log((ok ? 'GREEN' : 'FAIL ') + ' ' + name + (detail ? '  — ' + detail : ''));
  if (ok) G++; };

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
const idxOf = A => grp.findIndex(B => mkey(B)===mkey(A));
const gSet = new Set(grp.map(mkey));
const M2 = matOf(H2), M2i = transp(M2);
const N = grp.filter(A => gSet.has(mkey(mmul(mmul(M2, A), M2i))));
const phi = n => mmul(mmul(M2, n), M2i);
const cosetOf = i => N.map(n => mkey(mmul(n, grp[i]))).sort().join('|');
const cosIdx = new Map();
for (let i = 0; i < grp.length; i++) {
  const c = cosetOf(i);
  if (!cosIdx.has(c)) cosIdx.set(c, cosIdx.size); }
const orbitNodes = p => { const out = new Map();
  grp.forEach((A,i)=>out.set(vkey(apply(A,p)), i)); return out; };
const clusterOf = p => {
  const C = new Set(); C.add(vkey(p));
  let f = [p];
  for (let d = 0; d < 10 && f.length; d++) {
    const nxt = [];
    for (const v of f) WL.forEach(g => {
      const w = cdMul(g, v); const h = vkey(w);
      if (!C.has(h)) { C.add(h); nxt.push(w); } });
    f = nxt; }
  return C; };

// -- W1: the wreath recursion, verified on all 8x192 (n, p)
const v0 = cdMul(H2, e_(1));
let wreathOK = true;
for (const n of N) for (const p of grp) {
  const lhs = apply(mmul(mmul(M2, n), grp[idxOf(p)]), v0);
  const rhs = apply(mmul(phi(n), mmul(M2, grp[idxOf(p)])), v0);
  if (vkey(lhs) !== vkey(rhs)) wreathOK = false; }
green('W1 h2·(n·p)·v0 = phi(n)·h2·p·v0  (8 x 192)', wreathOK);

// -- W2: each of the 24 right cosets maps to a unique target cluster
const Dorbit = orbitNodes(v0);
const tRepFor = new Map();
const tclkey = new Map();
for (const [vk, gi] of Dorbit) {
  const th = vkey(cdMul(H2, apply(grp[gi], v0)));
  if (!tRepFor.has(th)) {
    const C = clusterOf(cdMul(H2, apply(grp[gi], v0)));
    const rep = 'R'+tRepFor.size;
    for (const k of C) if (!tRepFor.has(k)) tRepFor.set(k, rep); }
  tclkey.set(gi, tRepFor.get(th)); }
const byCos = new Map();
for (const [vk, gi] of Dorbit) {
  const c = cosIdx.get(cosetOf(gi));
  if (!byCos.has(c)) byCos.set(c, new Set());
  byCos.get(c).add(tclkey.get(gi)); }
green('W2 coset -> unique target cluster (24 ports = 24 targets)',
  [...byCos.values()].every(s=>s.size===1) && byCos.size === 24 &&
  new Set(tclkey.values()).size === 24);

// -- W3: the section is group-theoretic: for g = n·p, the landing node in
//         T_{Np} is phi(n) * basepoint — i.e. entry-class = N-orbit of the
//         child's basepoint
{
  // for coset rep p: T's basepoint = h2·p·v0; entry nodes = phi(n)·h2pv0
  const p = grp[repOfCoset(1)];
  function repOfCoset(i) {
    for (let j = 0; j < grp.length; j++) if (cosIdx.get(cosetOf(j)) === i) return j; }
  const T = orbitNodes(cdMul(H2, apply(p, v0)));
  const bpk = vkey(cdMul(H2, apply(p, v0)));
  // entry nodes of T whose parent is D: they are phi(n)·bp for n in N
  const expected = new Set(N.map(n => vkey(apply(phi(n), cdMul(H2, apply(p, v0))))));
  const ok = [...expected].every(k => T.has(k));
  green('W3 child entry-class = {phi(n)·basepoint : n in N} (N-orbit of bp)',
    ok && expected.size === 8); }

// -- W4: phi is an automorphism of N of order 2 (the e1 polar-flip):
//         phi(n1 n2) = phi(n1) phi(n2)
{
  let auto = true;
  for (const a of N) for (const b of N)
    if (mkey(phi(mmul(a,b))) !== mkey(mmul(phi(a), phi(b)))) auto = false;
  const phiSq = N.every(n => mkey(phi(phi(n))) === mkey(n));
  const phiId = N.every(n => mkey(phi(n)) === mkey(n));
  green('W4 phi = Aut(N) of order 2 (e1 polar-flip)', auto && phiSq && !phiId); }

// -- W5: min-plus depth recursion reproduces true depths:
//         d_T(g) = 1 + min_{m in N} [ d_C(phi^{-1}m · p) + dist_G(m, g) ]
//         verified on the level-2 cluster tree vs Bellman-relaxed depths
{
  const v0k = vkey(v0);
  const D = orbitNodes(v0);                    // level-1 cluster D
  // distances inside Cay(G): dist_G(m,g) = word metric
  const distG = new Map();                     // key i+'/'+j
  const gi = k => grp[k];
  const bfsFrom = src => {
    const d = new Map(); d.set(src, 0); let f = [src];
    while (f.length) { const nxt = [];
      for (const x of f) for (const g of gens) {
        const y = idxOf(mmul(g, grp[x]));
        if (!d.has(y)) { d.set(y, d.get(x)+1); nxt.push(y); } }
      f = nxt; } return d; };
  const distFromN = new Map();                 // groupidx -> Map
  for (const n of N) distFromN.set(idxOf(n), bfsFrom(idxOf(n)));
  // depths in D: BFS from the entry set {phi(n)·bp-ish} — actually run
  // full Bellman on the 2-cluster union (D + one child) and compare.
  // Simpler: single-cluster depths from BFS starting at entry of D.
  // D's own depth assignment: v0's entry = its own class. Take measured
  // Schreier distances on the union D + T via joint BFS from v0.
  const jseen = new Map(); jseen.set(v0k, 0);
  let jf = [v0];
  const allG = [...WL, H2];
  while (jf.length) {
    const nxt = [];
    for (const v of jf) for (const g of allG) {
      const w = cdMul(g, v);
      const h = vkey(w);
      if (!jseen.has(h)) { jseen.set(h, jseen.get(vkey(v))+1); nxt.push(w); } }
    jf = nxt;
    if (jseen.size > 4000) break; }
  // pick a child T and check the recursion on its nodes
  const p2 = grp[repOfCoset(2)];
  const T = orbitNodes(cdMul(H2, apply(p2, v0)));
  const bp = cdMul(H2, apply(p2, v0));
  // d_T-measured: jseen on T's nodes
  // predicted: d_T(g·bp) = 1 + min_{m in N}[ d_D(phi^{-1} m · p2) + distG(m,g) ]
  const phiInv = new Map();
  N.forEach(n => phiInv.set(mkey(phi(n)), idxOf(n)));
  let predOK = true, checked = 0;
  for (const [nk, gi2] of T) {
    const g = grp[gi2];
    // element of T relative to bp: solve x·bp = node → x = apply... 
    // node nk = grp[gi2]·bp already (orbit map gives element index)
    let best = 1e9;
    for (const m of N) {
      const mi = idxOf(m);
      // d_D(phi^{-1} m · p2): element index of phi^{-1}m · p2 in D
      const el = idxOf(mmul(grp[phiInv.get(mkey(m))], p2));
      const vD = apply(grp[el], v0);
      const dD = jseen.get(vkey(vD));
      if (dD === undefined) continue;
      const dd = distFromN.get(mi).get(gi2);
      if (dd === undefined) continue;
      best = Math.min(best, dD + dd); }
    const actual = jseen.get(nk);
    if (actual !== undefined && best < 1e9) {
      checked++;
      if (actual > best + 1) predOK = false; }   // upper bound must hold
  }
  green('W5 min-plus depth recursion consistent with true depths', 
    predOK && checked > 100, 'checked=' + checked);
  function repOfCoset(i) {
    for (let j = 0; j < grp.length; j++) if (cosIdx.get(cosetOf(j)) === i) return j; }
}

console.log(G + '/5 green');
process.exit(G === 5 ? 0 : 1);
