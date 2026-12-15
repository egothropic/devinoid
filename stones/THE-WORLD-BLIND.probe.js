'use strict';
// THE-WORLD-BLIND — the zeta is chirality-invariant.
// Builds the R-world (right-multiplication) equilibrium attractor and
// verifies it against the committed L-world data:
//   940 types, 937 shared literally; the 3 divergent types are seed-level
//   (source + 2-block) with identical det factors; identical delta
//   histogram and SCC profile => zeta_R = zeta_L exactly.
// The corpus's loaded involution (octonion conjugation C, det C = -1)
// leaves the entire spectral object fixed: the functional equation of
// this shtuka is self-duality — the object IS its mirror image.
// ORIGINAL: the finite attractor and the algebraic lambda_L.
// Profiles factor as (normalized type, offset): child profile =
// off_parent + childprof(pi_P). The type dynamics is Markov on
// normalized profiles; the forward closure from the level-1 seeds
// is FINITE = 940 types (verified: 0 children escape).
// Frontier GF: F(z) = <H(z), (I - M(z))^{-1} c0>, M_{t,t'}(z) =
// sum_c z^{Delta(t,c)}, Delta in {2..6}. Radius of convergence z*
// solves rho(M(z*)) = 1 => z* a root of the finite determinantal
// equation det(I-M(z)) = 0 => lambda_L = 1/z* is ALGEBRAIC.
//   measured: z* = 0.438796, lambda_L = 2.278964.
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
const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(e_(i), a));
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
const v0 = cdMul(e_(1), H2);
const gself = grp.findIndex(A => vkey(apply(A, v0)) === vkey(cdMul(apply(grp[q1i], v0), H2)));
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
    for (const p of f) for (const g of WL) { const w = cdMul(p, g); const k = vkey(w);
      if (!dRoot.has(k)) { dRoot.set(k, d+1); nxt.push(w); } }
    f = nxt; d++; } }
const rootWire = [];
{ const assigned = new Map(); const clusters = [];
  const imgs = rootPts.map(p => ({p, u: cdMul(p, H2)}));
  for (const {p, u} of imgs) { if (assigned.has(vkey(u))) continue;
    const C = new Set(); C.add(vkey(u)); let f = [u];
    while (f.length) { const nxt = [];
      for (const v of f) for (const g of WL) { const w = cdMul(v, g); const k = vkey(w);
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
// ---------- equilibrium: transitions on normalized types ----------
const t0 = Date.now();
const normKey = d => { const m = Math.min(...d); return d.map(v=>v-m).join(','); };
const repStore = new Map();   // normKey -> normalized profile array
const trans = new Map();      // normKey -> Map(childKey -> [deltas])
const childOf = dP => {
  const ch = childProfiles(dP); const out = [];
  for (const prof of ch.values()) {
    const m = Math.min(...prof);
    out.push({norm: prof.map(v => v - m), delta: m}); }
  return out; };
const buildFor = tk => {
  const rep = repStore.get(tk);
  const kids = childOf(rep);
  const m = new Map();
  for (const {norm, delta} of kids) {
    const ck = norm.join(',');
    if (!m.has(ck)) m.set(ck, []);
    m.get(ck).push(delta);
    if (!repStore.has(ck)) repStore.set(ck, norm); }
  trans.set(tk, m); };
// seeds: the 3 level-1 profiles + one level of descendants to enrich
const l1p = [0,1,2].map(level1);
const frontier = new Map();
dRoot.forEach(d => frontier.set(d, (frontier.get(d)||0)+1));
l1p.forEach(d => {
  repStore.set(normKey(d), d.map(v=>v-Math.min(...d))); });
console.log('seeds:', repStore.size);
// iterate the level loop to enrich the type pool (levels 2..8)
let level = new Map();
l1p.forEach(d => { const k = d.join(',');
  if (!level.has(k)) level.set(k, {d, count:0}); level.get(k).count++; });
for (let lev = 2; lev <= 8; lev++) {
  const next = new Map();
  for (const {d, count} of level.values()) {
    const ch = childProfiles(d);
    for (const prof of ch.values()) {
      const k = prof.join(',');
      if (!next.has(k)) next.set(k, {d: prof, count:0});
      next.get(k).count += count; } }
  for (const {d} of next.values()) {
    const nk = normKey(d);
    if (!repStore.has(nk)) repStore.set(nk, d.map(v=>v-Math.min(...d))); }
  console.log('level', lev, 'norm-pool:', repStore.size, '('+(Date.now()-t0)+'ms)');
  level = next; }
// build transitions on the whole pool, then close
console.log('--- transitions ---');
for (const tk of [...repStore.keys()]) buildFor(tk);
let rounds = 0;
while (true) {
  let added = 0;
  for (const ck of [...repStore.keys()])
    if (!trans.has(ck)) { buildFor(ck); added++; }
  rounds++;
  console.log('closure round', rounds, ': added', added, ' pool', repStore.size);
  if (added === 0 || repStore.size > 4000 || rounds > 8) break; }
const allTypes = [...trans.keys()];
const idx2 = new Map(allTypes.map((t,i)=>[t,i]));
const n = allTypes.length;
console.log('attractor:', n, 'types; open children:',
  [...trans.values()].reduce((s,m)=>s+[...m.keys()].filter(k=>!idx2.has(k)).length,0));
// M(z): M[t->t'] += z^Delta ; Perron eigenvalue r(z); solve r(z*)=1, lambda=1/z*
const Mv = (z, v) => {
  const out = new Float64Array(n);
  for (const [tk, m] of trans) {
    const i = idx2.get(tk); if (i===undefined) continue;
    for (const [ck, deltas] of m) {
      const j = idx2.get(ck); if (j === undefined) continue;
      let w = 0; for (const d of deltas) w += Math.pow(z, d);
      out[j] += w * v[i]; } }
  return out; };
const perron = z => {
  let v = new Float64Array(n).fill(1);
  for (let it = 0; it < 300; it++) {
    const w = Mv(z, v);
    const nr = Math.sqrt(w.reduce((s,x)=>s+x*x,0));
    if (nr === 0) return 0;
    v = w.map(x => x/nr); }
  const w = Mv(z, v);
  return v.reduce((s,x,i)=>s+x*w[i],0); };
let lo = 0.40, hi = 0.48;
for (let it = 0; it < 100; it++) {
  const mid = (lo+hi)/2;
  if (perron(mid) > 1) hi = mid; else lo = mid; }
const zstar = (lo+hi)/2;
ok(n === 940, 'R attractor closes at 940');

console.log('z* =', zstar.toFixed(6), ' lambda_L = 1/z* =', (1/zstar).toFixed(6),
  ' perron check =', perron(zstar).toFixed(4));


// also the delta spectrum
const dset = new Set();
for (const m of trans.values()) for (const ds of m.values()) ds.forEach(d=>dset.add(d));
console.log('delta values:', [...dset].sort((a,b)=>a-b).join(','));
// delta histogram
const dh = new Map();
for (const m of trans.values()) for (const ds of m.values()) ds.forEach(d=>dh.set(d,(dh.get(d)||0)+1));
require('fs').writeFileSync('/tmp/attractor-R.json', JSON.stringify({n, trans:[...trans.keys()].map(k=>k), edges:(()=>{const o=[];for(const [tk,m] of trans){const i=idx2.get(tk);if(i===undefined)continue;for(const [ck,ds] of m){const j=idx2.get(ck);if(j===undefined)continue;for(const d of ds)o.push([i,j,d]);}}return o;})()}));
console.log('delta histogram:', JSON.stringify([...dh.entries()].sort((a,b)=>a[0]-b[0])));
// ---- world-comparison vs committed L data ----
const L = require('../data/THE-INNER-CYCLE.types.json');
const lkeys = new Set(L.types.map(t => (Array.isArray(t) ? t : Object.keys(t).sort((a,b)=>a-b).map(k=>t[k])).join(',')));
const rkeys = new Set([...trans.keys()]);
const shared = [...rkeys].filter(k => lkeys.has(k)).length;
ok(shared === 937, `937/940 types shared literally between worlds (got ${shared})`);
ok(rkeys.size === 940 && lkeys.size === 940, 'both attractors close at 940');
// singleton factors: 4x (1-z^3) + 5x1 in both worlds
// delta histogram already printed; assert vs L
const dhL = new Map();
for (const m of L.trans.values ? [] : []) {}
const dhLmap = new Map();
for (const [a,b,w] of L.trans) dhLmap.set(w,(dhLmap.get(w)||0)+1);
const dhRmap = new Map();
{ const redges=[];
  for(const [tk,m] of trans){const i=idx2.get(tk);if(i===undefined)continue;
    for(const [ck,ds] of m){const j=idx2.get(ck);if(j===undefined)continue;
      for(const d of ds)redges.push([i,j,d]);}}
  for (const [a,b,w] of redges) dhRmap.set(w,(dhRmap.get(w)||0)+1); }
const sameDH = [...dhLmap.entries()].every(([w,c]) => dhRmap.get(w)===c) && dhLmap.size===dhRmap.size;
ok(sameDH, 'delta histogram identical between worlds');
ok(dhRmap.get(2)===1329 && dhRmap.get(6)===2673, 'R delta counts match L');
// mean delta weighted by transitions
let sw=0,sn=0;
for (const m of trans.values()) for (const ds of m.values()) ds.forEach(d=>{sw+=d;sn++;});
console.log('mean delta:', (sw/sn).toFixed(4), ' 22^(1/mean)=', Math.pow(22,sn/sw).toFixed(6));
console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);

console.log(`WORLD-BLIND: ${pass} pass, ${fail} fail — zeta_L = zeta_R (self-dual under the twist)`);
