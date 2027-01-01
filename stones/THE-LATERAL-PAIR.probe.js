'use strict';
// THE-LATERAL-PAIR — the last non-algebraic map of the cluster tree closes.
// THE-WREATH left one geometric datum: which sibling pairs the lateral
// (non-tree) h2-edges connect. Here:
//   A) the port structure is UNIFORM across clusters: coset-0 -> parent,
//      coset-1 -> sideways (self-loop at level 1, lateral at level >= 2),
//      cosets 2..23 -> the 22 children;
//   B) the lateral map is an involution on the 22 child-cosets;
//   C) it is algebraic: for the lateral coset C1 = N*q (index 1),
//        Np_c <-> Np_t are lateral siblings
//          iff  h2*C1*h2*p_t*p_c^{-1}*h2^{-1}  meets  G
//      and in fact the whole 8-element coset works (all members satisfy).
//      Verified as an iff: all siblings satisfy, no non-siblings do.
const { cdMul, basis } = require('/home/astrodomo/Hurwitz_Chess_Club/core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const H2 = half([1,4,5,6]);
const vkey = v => v.map(x => Math.round(x * 4096)).join(',');
const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => cols[j][i])); };
const mmul = (A, B) => Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const apply = (A, v) => A.map(r => { let s = 0; for (let k = 0; k < 8; k++) s += r[k] * v[k]; return s; });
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
const orbitNodes = p => { const out = new Map();
  grp.forEach((A, i) => out.set(vkey(apply(A, p)), { i, v: apply(A, p) })); return out; };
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
let pass = 0, fail = 0;
const ok = (cond, name) => { if (cond) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name); } };
const v0 = cdMul(H2, e_(1));
const tgtOfCoset = new Map(), cosetOfTgt = new Map();
for (const [c, ri] of cosReps) {
  const C = clusterOf(cdMul(H2, apply(grp[ri], v0)));
  tgtOfCoset.set(c, C);
  for (const k of C) cosetOfTgt.set(k, c); }
const rootKey = vkey(e_(0));
let parentCos = -1, selfCos = -1;
for (const [c, C] of tgtOfCoset) {
  if (C.has(rootKey)) parentCos = c;
  if (C.has(vkey(v0))) selfCos = c; }
ok(parentCos === 0 && selfCos === 1, 'D: class-0=parent, class-1=self');
const childCos = [...tgtOfCoset.keys()].filter(c => c !== parentCos && c !== selfCos);
ok(childCos.length === 22, 'D has 22 children');
// A) uniform roles: in every child T_c, class-0 -> parent, class-1 -> a sibling,
//    classes 2..23 -> fresh clusters
const latMap = new Map();
let uniform = true;
for (const c of childCos) {
  const bp = cdMul(H2, apply(grp[cosReps.get(c)], v0));
  const T = orbitNodes(bp);
  const roleOf = new Map();
  for (const { i: gi, v } of T.values()) {
    const cls = cosIdx.get(cosetOf(gi));
    const th = vkey(cdMul(H2, v));
    const tgt = cosetOfTgt.get(th);
    let role;
    if (tgt === selfCos) role = 'parent';
    else if (tgt === undefined) role = 'child';
    else if (childCos.includes(tgt)) role = 'lat:' + tgt;
    else role = 'other';
    if (!roleOf.has(cls)) roleOf.set(cls, new Set());
    roleOf.get(cls).add(role); }
  const r0 = roleOf.get(0), r1 = roleOf.get(1);
  if (!(r0 && r0.size === 1 && r0.has('parent'))) uniform = false;
  if (!(r1 && r1.size === 1 && [...r1][0].startsWith('lat:'))) uniform = false;
  for (let k = 2; k < 24; k++) {
    const rk = roleOf.get(k);
    if (!(rk && rk.size === 1 && rk.has('child'))) uniform = false; }
  latMap.set(c, +[...r1][0].split(':')[1]); }
ok(uniform, 'every child: class-0->parent, class-1->lateral, 2..23->children');
// B) involution
let inv = true;
latMap.forEach((t, c) => { if (latMap.get(t) !== c) inv = false; });
ok(inv && latMap.size === 22, 'lateral map is an involution (11 pairs)');
// C) algebraic: sibling iff h2*C1*h2*p_t*p_c^{-1}*h2^{-1} meets G, for any
//    class-1 member q (all 8 work)
const inG = A => gSet.has(mkey(A));
const allQ = cosMembers.get(1);
let iff = true;
for (const c of childCos) for (const t of childCos) {
  if (t === c) continue;
  const sib = latMap.get(c) === t;
  const hit = allQ.some(qi => inG(
    mmul(mmul(mmul(mmul(M2, grp[qi]), M2), grp[cosReps.get(t)]),
         mmul(transp(grp[cosReps.get(c)]), M2i))));
  if (hit !== sib) iff = false; }
ok(iff, 'lateral iff h2*C1*h2*p_t*p_c^{-1}*h2^{-1} meets G');
let all8 = true;
for (const qi of allQ) for (const c of childCos) {
  const t = latMap.get(c);
  if (!inG(mmul(mmul(mmul(mmul(M2, grp[qi]), M2), grp[cosReps.get(t)]),
           mmul(transp(grp[cosReps.get(c)]), M2i)))) all8 = false; }
ok(all8, 'the whole lateral coset C1 satisfies the sandwich');
console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
