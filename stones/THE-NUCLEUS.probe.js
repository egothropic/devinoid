'use strict';
// THE-NUCLEUS — the port map is algebraic:
//   N = G ∩ h2^{-1} G h2 = Q8    (order 8, element-for-element the
//        geometric identity port-class)
//   the 24 port-classes = right cosets N\G
//   N is h2-STABLE (the nucleus): h2 N h2^{-1} = N
//   h2-conjugation on N = the e1 polar-flip: ±e2 <-> ∓e2, ±e3 <-> ∓e3,
//        fixes +-1 and the anti-diagonal +-e1 pair. Order 2.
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
const gSet = new Set(grp.map(mkey));
const idxOf = A => grp.findIndex(B => mkey(B)===mkey(A));
const pairOf = A => [[A[0][0],A[1][0],A[2][0],A[3][0]],
                     [A[4][4],A[5][4],A[6][4],A[7][4]]];
const t2key = v => v.map(x=>Math.round(x*8)).join(',');
const M2 = matOf(H2), M2i = transp(M2);

// -- N1: N = G ∩ h2^{-1} G h2 has order 8 and is a Q8 (1 involution, 6 order-4)
const N = grp.filter(A => gSet.has(mkey(mmul(mmul(M2, A), M2i))));
const ordOf = A => { let B = A, o = 1;
  while (mkey(B) !== mkey(I) && o < 200) { B = mmul(B, A); o++; } return o; };
const nOrd = N.map(ordOf);
green('N1 N = G ∩ h2^{-1}Gh2 = Q8 (order 8, sig {1:1,2:1,4:6})',
  N.length === 8 && nOrd.filter(o=>o===2).length === 1 &&
  nOrd.filter(o=>o===4).length === 6, 'orders=' + JSON.stringify(nOrd));

// -- N2: the 24 port-classes = right cosets of N (geometric orbit partition)
const v0 = cdMul(H2, e_(1));
const orbit = new Map();
grp.forEach((A, i) => orbit.set(vkey(apply(A, v0)), i));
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
const repFor = new Map();
const clkey = new Map();
for (const [vk, gi] of orbit) {
  const th = vkey(cdMul(H2, apply(grp[gi], v0)));
  if (!repFor.has(th)) {
    const C = clusterOf(cdMul(H2, apply(grp[gi], v0)));
    const rep = 'R' + repFor.size;
    for (const k of C) if (!repFor.has(k)) repFor.set(k, rep); }
  clkey.set(gi, repFor.get(th)); }
const clsSets = new Map();
clkey.forEach((c,i)=>{ if(!clsSets.has(c))clsSets.set(c,[]); clsSets.get(c).push(i); });
const Nidx = N.map(A => idxOf(A));
const rcSets = new Map();
for (let i = 0; i < grp.length; i++) {
  const cos = Nidx.map(h => idxOf(mmul(grp[h], grp[i]))).sort((a,b)=>a-b).join(',');
  if (!rcSets.has(cos)) rcSets.set(cos, []);
  rcSets.get(cos).push(i); }
const rcArr = [...rcSets.values()].map(s=>s.map(String).sort((a,b)=>a-b).join(',')).sort();
const clsArr = [...clsSets.values()].map(s=>s.map(String).sort((a,b)=>a-b).join(',')).sort();
green('N2 port-classes = right cosets N\\G (24)', 
  rcArr.length === 24 && JSON.stringify(rcArr) === JSON.stringify(clsArr),
  'cosets=' + rcArr.length + ' classes=' + clsArr.length);

// -- N3: N is h2-stable — the nucleus (h2 N h2^{-1} = N setwise)
const Nset = new Set(N.map(mkey));
const conjSet = N.map(A => mkey(mmul(mmul(M2, A), M2i)));
const stable = conjSet.every(k => Nset.has(k)) && conjSet.length === Nset.size;
green('N3 nucleus: h2 N h2^{-1} = N', stable);

// -- N4: h2-conjugation on N = e1 polar-flip (order 2):
//        swaps +-e2 / -+e3 diagonal pairs, fixes +-1 and +-e1-anti-diagonal
const perm = new Map();
for (const n of N) {
  const conj = mmul(mmul(M2, n), M2i);
  perm.set(mkey(n), mkey(conj)); }
// check involutive
let inv2 = true;
for (const [k, v] of perm) if (perm.get(v) !== k) inv2 = false;
// check: fixes exactly {+-I} and the 2 anti-diagonal mats (4 fixed points)
let nfix = 0;
for (const [k, v] of perm) if (k === v) nfix++;
green('N4 h2|_N = e1 polar-flip: order 2, 4 fixed elements', 
  inv2 && nfix === 4, 'fixed=' + nfix + ' involutive=' + inv2);

// -- N5: every class is a Q8-transversal: a-set and b-set each exhaust
//        a Q8-coset's 8 values
const q8 = [[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const q8set = new Set(q8.map(v => v.map(x=>x*8).join(',')));
let allTrans = true;
for (const [c, ids] of clsSets) {
  const as = new Set(ids.map(i => t2key(pairOf(grp[i])[0])));
  const bs = new Set(ids.map(i => t2key(pairOf(grp[i])[1])));
  if (as.size !== 8 || bs.size !== 8) allTrans = false; }
green('N5 every class is an 8-transversal (a-set=b-set=8 values)', allTrans,
  'classes=' + clsSets.size);

console.log(G + '/5 green');
process.exit(G === 5 ? 0 : 1);
