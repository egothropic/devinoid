'use strict';
// THE-WREATH-TRANSFER — the assembled, fully-algebraic frontier machine.
// All inputs finite: G (192) with mul/inv/dist tables, nucleus N = Q8,
// phi (the e1 polar flip), cosets N\G, module door n0, root 2T wiring.
// Profile dynamics (verified vs true frontier verbatim through d=7):
//   d_T(g) = min( parent-route, lateral-route )
//     parent:  min_{m in N} 1 + d_P(phi^{-1}(m)*p_T) + dist_G(m,g)
//     lateral: min_{n in N} 1 + d_S(phi^{-1}(n*q1*g'^{-1})*q1) + dist_G(n*q1,g)
//       g' = h2*q1*h2*p_S*p_T^{-1}*h2^{-1}  (in G; coset-1 uniformly)
//   lateral pairs = sigma(c) = right-mult by n0; level-1 self-loop gamma = n0.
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
// group tables
const MUL = new Int16Array(192*192), INV = new Int16Array(192);
for (let i = 0; i < 192; i++) {
  INV[i] = idxOf(transp(grp[i]));
  for (let j = 0; j < 192; j++) MUL[i*192+j] = idxOf(mmul(grp[i], grp[j])); }
const mul = (i,j) => MUL[i*192+j];
const N = grp.filter(A => gSet.has(mkey(mmul(mmul(M2, A), M2i))));
const Nidx = N.map(idxOf);
const Nset = new Set(Nidx);
const cosetKey = i => Nidx.map(n => mkey(mmul(grp[n], grp[i]))).sort().join('|');
const cosIdx = new Map(), cosReps = new Map(), cosMembers = new Map();
for (let i = 0; i < grp.length; i++) {
  const c = cosetKey(i);
  if (!cosIdx.has(c)) cosIdx.set(c, cosIdx.size);
  const ci = cosIdx.get(c);
  if (!cosReps.has(ci)) { cosReps.set(ci, i); cosMembers.set(ci, []); }
  cosMembers.get(ci).push(i); }
let pass = 0, fail = 0;
const ok = (cond, name) => { if (cond) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name); } };
const cosOfElt = new Int16Array(192);
for (let i = 0; i < 192; i++) cosOfElt[i] = cosIdx.get(cosetKey(i));
const PHI = new Int16Array(192).fill(-1), PHIINV = new Int16Array(192).fill(-1);
for (const i of Nidx) { const p = idxOf(mmul(mmul(M2, grp[i]), M2i));
  PHI[i] = p; PHIINV[p] = i; }
const gIdx = gens.map(idxOf);
const wlen = new Int16Array(192).fill(-1);
{ const s2 = new Set([0]); let f = [0], d = 0;
  while (f.length) { const nxt = [];
    for (const i of f) { wlen[i] = d;
      for (const w of gIdx) { const j = mul(w, i);
        if (!s2.has(j)) { s2.add(j); nxt.push(j); } } }
    f = nxt; d++; } }
const DIST = new Int16Array(192*192);
for (let m = 0; m < 192; m++) for (let g = 0; g < 192; g++)
  DIST[m*192+g] = wlen[mul(g, INV[m])];
const n0i = idxOf(grp.find(A => {
  let t = true;
  for (let i = 0; i < 4; i++) if (Math.abs(A[i][i]-1)>1e-6) t = false;
  for (let i = 4; i < 8; i++) if (Math.abs(A[i][i]+1)>1e-6) t = false;
  return t; }));
const q1i = cosReps.get(1);
const gammaST = (pSi, pTi) => idxOf(mmul(mmul(mmul(mmul(M2, grp[q1i]), M2), grp[pSi]), mmul(transp(grp[pTi]), M2i)));
let allGamInG = true, allGamCls1 = true;
{ const pc = [...Array(24).keys()].filter(c => c !== 0 && c !== 1);
  for (const c of pc) { const t = cosOfElt[mul(cosReps.get(c), idxOf(grp.find(A => {
    let tt = true;
    for (let i = 0; i < 4; i++) if (Math.abs(A[i][i]-1)>1e-6) tt = false;
    for (let i = 4; i < 8; i++) if (Math.abs(A[i][i]+1)>1e-6) tt = false;
    return tt; })))];
    const g = gammaST(cosReps.get(t), cosReps.get(c));
    if (g < 0) allGamInG = false; else if (cosOfElt[g] !== 1) allGamCls1 = false; } }
// self-loop gamma: element taking v0 -> h2*q1*v0
const v0 = cdMul(H2, e_(1));
const gself = grp.findIndex(A => vkey(apply(A, v0)) === vkey(cdMul(H2, apply(grp[q1i], v0))));
ok(gself === n0i && cosOfElt[gself] === 1, 'level-1 self-loop gamma = module door n0 (coset 1)');
ok(allGamInG && allGamCls1, 'all lateral sandwich gammas in G, all coset-1');
// root
const T2 = [];
for (let i = 0; i < 4; i++) { const u=[0,0,0,0];u[i]=1;T2.push(u);T2.push(u.map(x=>-x)); }
for (let s = 0; s < 16; s++) T2.push([0.5*((s&1)?-1:1),0.5*((s&2)?-1:1),0.5*((s&4)?-1:1),0.5*((s&8)?-1:1)]);
const rootPts = T2.map(a => [...a,0,0,0,0]);
const dRoot = new Map();
{ dRoot.set(vkey(rootPts[0]), 0); let f = [rootPts[0]], d = 0;
  while (f.length) { const nxt = [];
    for (const p of f) for (const g of WL) { const w = cdMul(g, p); const k = vkey(w);
      if (!dRoot.has(k)) { dRoot.set(k, d+1); nxt.push(w); } }
    f = nxt; d++; } }
const rootWire = [];
{ const assigned = new Map(); const clusters = [];
  const imgs = rootPts.map(p => ({p, u: cdMul(H2, p)}));
  for (const {p, u} of imgs) { if (assigned.has(vkey(u))) continue;
    const C = new Set(); C.add(vkey(u)); let f = [u];
    while (f.length) { const nxt = [];
      for (const v of f) for (const g of WL) { const w = cdMul(g, v); const k = vkey(w);
        if (!C.has(k)) { C.add(k); nxt.push(w); } }
      f = nxt; }
    const id = clusters.length; clusters.push(C);
    for (const k of C) assigned.set(k, id); }
  const bpOf = new Map();
  for (const {p,u} of imgs) { const cid = assigned.get(vkey(u));
    if (!bpOf.has(cid)) bpOf.set(cid, u); }
  for (const {p,u} of imgs) { const cid = assigned.get(vkey(u));
    const bp = bpOf.get(cid);
    const gi2 = grp.findIndex(A => vkey(apply(A, bp)) === vkey(u));
    rootWire.push({p, cid, gi: gi2}); } }
const rootEntry = [new Map(), new Map(), new Map()];
rootWire.forEach(({p, cid, gi}) => rootEntry[cid].set(gi, 1 + dRoot.get(vkey(p))));
ok(rootEntry.every(m => m.size === 8) && rootWire.every(w => Nset.has(w.gi)),
   'root->level-1 wiring: 3 x 8 entries, all at N-elements');
// ---------- profile machinery ----------
const INF = 1e9;
const mkProf = cand => { // cand: Float64Array over 192, INF where no entry
  const out = new Float64Array(192);
  for (let g = 0; g < 192; g++) {
    let b = INF;
    for (let e = 0; e < 192; e++) if (cand[e] < INF) {
      const v = cand[e] + DIST[e*192+g]; if (v < b) b = v; }
    out[g] = b; }
  return out; };
const parentCand = (dP, pTi) => {
  const cand = new Float64Array(192).fill(INF);
  for (const m of Nidx) cand[m] = 1 + dP[mul(PHIINV[m], pTi)];
  return cand; };
const latCand = (dS, gamma) => {
  const cand = new Float64Array(192).fill(INF);
  const ginv = INV[gamma];
  for (const n2 of Nidx) {
    const u = mul(n2, q1i);
    cand[u] = 1 + dS[mul(PHIINV[mul(u, ginv)], q1i)]; }
  return cand; };
const level1 = cid => {
  const cand = new Float64Array(192).fill(INF);
  rootEntry[cid].forEach((d, m) => { cand[m] = d; });
  let d = mkProf(cand);
  for (let it = 0; it < 30; it++) {
    const v = mkProf(latCand(d, gself));
    let ch = false;
    for (let g = 0; g < 192; g++) if (v[g] < d[g]) { d[g] = v[g]; ch = true; }
    if (!ch) break; }
  return d; };
const n0shift = c => cosOfElt[mul(cosReps.get(c), n0i)];
const childCos = [...Array(24).keys()].filter(c => c !== 0 && c !== 1);
const childProfiles = dP => {
  const out = new Map(); const done = new Set();
  for (const c of childCos) {
    if (done.has(c)) continue;
    const t = n0shift(c);
    const pCi = cosReps.get(c), pTi = cosReps.get(t);
    const gamTC = gammaST(pTi, pCi), gamTT = gammaST(pCi, pTi);
    let dA = mkProf(parentCand(dP, pCi)), dB = mkProf(parentCand(dP, pTi));
    for (let it = 0; it < 30; it++) {
      const vA = mkProf(latCand(dB, gamTC)), vB = mkProf(latCand(dA, gamTT));
      let ch = false;
      for (let g = 0; g < 192; g++) {
        if (vA[g] < dA[g]) { dA[g] = vA[g]; ch = true; }
        if (vB[g] < dB[g]) { dB[g] = vB[g]; ch = true; } }
      if (!ch) break; }
    out.set(c, dA); out.set(t, dB); done.add(c); done.add(t); }
  return out; };
// ---------- run ----------
const t0 = Date.now();
const frontier = new Map();
dRoot.forEach(d => frontier.set(d, (frontier.get(d)||0)+1));
const l1 = [0,1,2].map(level1);
const pkey = d => d.join(',');
let level = new Map();
l1.forEach(d => { const k = pkey(d);
  if (!level.has(k)) level.set(k, {d, count: 0});
  level.get(k).count++;
  const m = new Map();
  for (let g = 0; g < 192; g++) m.set(d[g], (m.get(d[g])||0)+1);
  m.forEach((c,dep) => frontier.set(dep, (frontier.get(dep)||0)+c)); });
console.log('level-1 types:', level.size, '('+(Date.now()-t0)+'ms)');
const DMAX = 15;
for (let lev = 2; lev <= 10; lev++) {
  const next = new Map();
  for (const {d, count} of level.values()) {
    const ch = childProfiles(d);
    for (const prof of ch.values()) {
      const k = pkey(prof);
      if (!next.has(k)) next.set(k, {d: prof, count: 0});
      next.get(k).count += count; } }
  for (const {d, count} of next.values()) {
    for (let g = 0; g < 192; g++)
      frontier.set(d[g], (frontier.get(d[g])||0) + count); }
  const minAll = Math.min(...[...next.values()].flatMap(x=>[Math.min(...x.d)]));
  console.log('level', lev, ': types =', next.size,
    ' clusters =', [...next.values()].reduce((s,x)=>s+x.count,0),
    ' min-depth =', minAll, ' ('+(Date.now()-t0)+'ms)');
  if (minAll > DMAX) break;
  level = next; }
const seq = [];
for (let d = 0; d <= DMAX; d++) seq.push(frontier.get(d) || 0);
ok(seq.slice(0,8).join(',') === '1,4,13,31,66,163,395,873', 'model frontier = true frontier through d=7');
console.log('model frontier:', seq.join(','));
console.log('true frontier: 1,4,13,31,66,163,395,873');
console.log('ratios:', seq.slice(1).map((v,i)=>(v/seq[i]).toFixed(3)).join(' '));
console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
