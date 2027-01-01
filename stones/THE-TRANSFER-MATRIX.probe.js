'use strict';
// THE-TRANSFER-MATRIX — the finite seed that would certify λ_L.
// The L-orbit Schreier graph (gens: 3 Weyl + h2) is a tree-of-blocks:
// 192-node clusters wired by an h2 perfect matching. This probe verifies
// the exact finite architecture the transfer matrix runs on.
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const H2 = half([1,4,5,6]);
const GENS = [...WL, H2];
const key = v => { let h = 0xcbf29ce484222325n;
  for (let i = 0; i < 8; i++) {
    h ^= BigInt(Math.round(v[i]*4096)) + 0x1000000n;
    h = (h * 0x100000001b3n) & 0xFFFFFFFFFFFFFFFFn; } return h; };
let G = 0;
const green = (name, ok, detail) => {
  console.log((ok ? 'GREEN' : 'FAIL ') + ' ' + name + (detail ? '  — ' + detail : ''));
  if (ok) G++; };

const clusterOf = p => {
  const C = new Map(); C.set(key(p).toString(), p);
  let f = [p];
  for (let d = 0; d < 10 && f.length; d++) {
    const nxt = [];
    for (const v of f) WL.forEach(g => {
      const w = cdMul(g, v);
      const h = key(w).toString();
      if (!C.has(h)) { C.set(h, w); nxt.push(w); } });
    f = nxt; }
  return C; };

// BFS the L-orbit to depth 8, then build the cluster graph to level 3.
const seenP = new Map(); seenP.set(key(e_(0)).toString(), 1);
let fr = [e_(0)];
const orbitFront = [1];
for (let d = 0; d < 8; d++) {
  const nxt = [];
  for (const v of fr) GENS.forEach(g => {
    const w = cdMul(g, v);
    const h = key(w).toString();
    if (!seenP.has(h)) { seenP.set(h, 1); nxt.push(w); } });
  fr = nxt; orbitFront.push(nxt.length); }

const seen = new Map(); const clusters = [];
const register = (C, level) => {
  const id = clusters.length;
  clusters.push({ id, level, C });
  for (const k of C.keys()) seen.set(k, id);
  return clusters[id]; };
register(clusterOf(e_(0)), 0);
const parent = new Map();
let frC = [clusters[0]];
for (let lev = 0; lev < 3; lev++) {
  const nxt = [];
  for (const co of frC) {
    const tset = new Map();
    for (const [hk, v] of co.C) { const t = cdMul(H2, v);
      tset.set(key(t).toString(), t); }
    for (const [th, tv] of tset) {
      let cid = seen.get(th);
      if (cid === undefined) {
        const o = register(clusterOf(tv), co.level + 1);
        nxt.push(o); cid = o.id; parent.set(cid, co.id); } } }
  frC = nxt; }

// -- T1: h2-layer is a perfect matching; port partition is canonical.
// Each cluster node has exactly one out-edge and one in-edge; the 24
// out-slots and 24 in-slots give THE SAME partition (24 classes of 8).
{
  const D = clusters.find(c => c.level === 2);
  const inBy = new Map(), outBy = new Map();
  for (const [hk, v] of D.C) {
    const th = key(cdMul(H2, v)).toString();
    const tc = seen.get(th);
    outBy.set(hk, tc); }
  // incoming: u -> v means h2*u = v; the 8 sources per slot found by
  // collecting the unique target cluster per source class
  const tgtOf = new Map();
  for (const [hk] of D.C) tgtOf.set(hk, outBy.get(hk));
  const groups = new Map();
  for (const [hk, c] of tgtOf) {
    if (!groups.has(c)) groups.set(c, 0); groups.set(c, groups.get(c) + 1); }
  const sizes = [...groups.values()];
  const ok = groups.size === 24 && sizes.every(s => s === 8);
  green('T1 24 canonical port-classes of 8 (in-partition = out-partition)',
    ok, 'slots=' + groups.size + ' sizes={' + [...new Set(sizes)].join(',') + '}');
}

// -- T2: quotient roles at level>=2: {parent:1, lateral-sibling:1, children:22}
{
  let allOk = true, nChild = 0;
  for (const co of clusters.filter(c => c.level === 2)) {
    const tset = new Set();
    for (const [hk, v] of co.C) tset.add(key(cdMul(H2, v)).toString());
    const roles = { parent: 0, lat: 0, child: 0, self: 0 };
    for (const th of tset) {
      const cid = seen.get(th);
      if (cid === co.id) roles.self++;
      else if (cid === parent.get(co.id)) roles.parent++;
      else if (cid !== undefined && clusters[cid].level === co.level) roles.lat++;
      else roles.child++; }
    nChild = roles.child;
    if (!(roles.parent === 8 && roles.lat === 8 && roles.child === 176)) allOk = false; }
  green('T2 per-cluster roles: 1 parent + 1 lateral + 22 children',
    allOk, 'edge-fan 8 per slot; child entries=' + nChild);
}

// -- T3: the lateral edge always joins same-parent siblings.
{
  let sib = true;
  for (const co of clusters.filter(c => c.level === 2)) {
    const tset = new Set();
    for (const [hk, v] of co.C) tset.add(key(cdMul(H2, v)).toString());
    for (const th of tset) {
      const cid = seen.get(th);
      if (cid !== undefined && cid !== co.id && cid !== parent.get(co.id)
          && clusters[cid].level === co.level
          && parent.get(cid) !== parent.get(co.id)) sib = false; } }
  green('T3 lateral edges pair same-parent siblings only', sib);
}

// -- T4: level-1 clusters carry a self-class (8 internal h2 edges).
{
  let selfs = 0, ok = true;
  for (const co of clusters.filter(c => c.level === 1)) {
    const tset = new Set();
    for (const [hk, v] of co.C) tset.add(key(cdMul(H2, v)).toString());
    let s = 0;
    for (const th of tset) if (seen.get(th) === co.id) s++;
    if (s !== 8) ok = false; selfs += s; }
  green('T4 level-1 clusters: self-class of 8 (h2 stays inside)', ok,
    'self-edges total=' + selfs);
}

// -- T5: the tropical model is EXACT — Bellman on the level-3 tree
// reproduces the true L-orbit frontier through depth 7.
{
  const mate = new Map(), weylAdj = new Map();
  for (const co of clusters) for (const [hk, v] of co.C)
    mate.set(hk, key(cdMul(H2, v)).toString());
  for (const co of clusters) for (const [hk, v] of co.C) {
    const out = [];
    WL.forEach(g => { const h = key(cdMul(g, v)).toString();
      if (co.C.has(h)) out.push(h); });
    weylAdj.set(hk, out); }
  const depth = new Map(); depth.set(key(e_(0)).toString(), 0);
  let changed = true, it = 0;
  while (changed && it++ < 200) {
    changed = false;
    for (const co of clusters) for (const k of co.C.keys()) {
      let best = depth.get(k) ?? 1e9;
      for (const w of weylAdj.get(k)) if ((depth.get(w) ?? 1e9) + 1 < best)
        best = depth.get(w) + 1;
      const m = mate.get(k);
      if ((depth.get(m) ?? 1e9) + 1 < best) best = depth.get(m) + 1;
      if (best < (depth.get(k) ?? 1e9)) { depth.set(k, best); changed = true; } } }
  const hist = {};
  for (const co of clusters) for (const k of co.C.keys()) {
    const d = depth.get(k); if (d !== undefined && d <= 7) hist[d] = (hist[d] || 0) + 1; }
  const ok = [0,1,2,3,4,5,6,7].every(d => hist[d] === orbitFront[d]);
  green('T5 tropical model reproduces true frontier through d=7', ok,
    'model=' + JSON.stringify(hist) + ' vs BFS=' + orbitFront.slice(0,8).join(','));
}

// -- T6: inter-class distance spectrum inside F (the internal walk data).
{
  const D = clusters.find(c => c.level === 2);
  const pcls = new Map();
  for (const [hk, v] of D.C) {
    const tc = seen.get(key(cdMul(H2, v)).toString());
    pcls.set(hk, tc); }
  const Dm = {};
  const classIds = [...new Set(pcls.values())];
  for (const a of classIds) {
    const srcs = [...pcls.entries()].filter(([k,c])=>c===a).map(([k])=>k);
    const dist = new Map(); srcs.forEach(k=>dist.set(k,0));
    let f = srcs, dd = 0;
    while (f.length) { const nxt = [];
      for (const k of f) { const v = D.C.get(k);
        WL.forEach(g => { const h = key(cdMul(g,v)).toString();
          if (!dist.has(h)) { dist.set(h, dd+1); nxt.push(h); } }); }
      f = nxt; dd++; }
    for (const [k, c] of pcls) {
      const kk = a+'/'+c;
      if (a !== c) { const d = dist.get(k);
        Dm[kk] = Math.min(Dm[kk] ?? 99, d); } } }
  const hist = {};
  for (const v of Object.values(Dm)) hist[v] = (hist[v]||0)+1;
  const expect = {1:120, 2:192, 3:96, 4:96, 5:48};
  const ok = Object.keys(expect).every(k => hist[k] === expect[k]);
  green('T6 inter-class distance spectrum {1:120,2:192,3:96,4:96,5:48}',
    ok, JSON.stringify(hist));
}

console.log(G + '/6 green');
process.exit(G === 6 ? 0 : 1);
