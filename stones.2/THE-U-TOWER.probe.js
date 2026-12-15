'use strict';
// THE-U-TOWER.probe.js — the internal tower candidate: the ego's own
// phase R_u on the orbit-closed sub-object, within ONE world.
// The world-mirror C failed the tower test (chiral recursion); the
// seed-judge phi is order-2 (measured: kappa|_N = phi = conj-by-u).
// What remains: u-translation itself — a Z/4 iteration on the pool.
//   U1 the closed domain: types fixed under full <u>-orbit
//   U2 R_u as automorphism of the restricted system: edge-preservation
//      rate on the closed domain, by delay
//   U3 the tower's iterate structure: u -> -I -> u^3 -> I domains
//   U4 the commutation defect: does R_u M = M R_u on the domain?
//   U5 isotypic residue: does the restricted zeta show Z/4-character
//      structure despite the defect?
//   U6 the datum: kappa|_N = phi on the ego — world-twist = seed-judge
// Run: node THE-U-TOWER.probe.js   (from stones/)

const fs = require('fs');
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const mmul = (A, B) => A.map((r, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const transp = A => A[0].map((_, j) => A.map(r => r[j]));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const C = I.map((r, i) => r.map((v, j) => i === j && i > 0 ? -v : v));

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

function build(side) {
  const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(side === 'L' ? cdMul(a, e_(i)) : cdMul(e_(i), a));
    return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => cols[j][i])); };
  const gens = WL.map(matOf); const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
  while (fr.length) { const nxt = []; for (const A of fr) for (const g of gens) {
    const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
  const grp = [...seen.values()];
  const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
  const gSet = new Set(grp.map(mkey));
  const MUL = new Int16Array(192 * 192), INV = new Int16Array(192);
  for (let i = 0; i < 192; i++) { INV[i] = idxOf(transp(grp[i]));
    for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j])); }
  const mul = (i, j) => MUL[i * 192 + j];
  const M2 = matOf(half([1, 4, 5, 6])), M2i = transp(M2);
  const Nidx = grp.filter(A => gSet.has(mkey(mmul(mmul(M2, A), M2i)))).map(idxOf);
  const PHI = new Int16Array(192).fill(-1);
  for (const i of Nidx) PHI[i] = idxOf(mmul(mmul(M2, grp[i]), M2i));
  return { grp, idxOf, mul, INV, Nidx, PHI };
}
const log = s => fs.appendFileSync('/tmp/utower.log', s + '\n');
const LW = build('L'); log('L built');
const RW = build('R'); log('R built');
const mul = LW.mul, INV = LW.INV;
const U = 185, NEGI = 4;   // u, -I (canonical indices)

/* ---------- types + action ---------- */
const D = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data','THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Array.isArray(t) ? t : Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const keyOf = t => t.join(',');
const tIdx = new Map(types.map((t, i) => [keyOf(t), i]));
const Ract = (t, a) => { const d = t.map((_, g) => t[mul(g, a)]); const m = Math.min(...d); return d.map(v => v - m); };
const n = types.length;

/* ---------- U1: the orbit-closed domain ---------- */
const idx = t => { const i = tIdx.get(keyOf(t)); return i === undefined ? -1 : i; };
const image = types.map(t => idx(Ract(t, U)));                     // -1 = exit
log('image done');
// orbit-closed: all 4 forward images (R_u^4 = R_I = id) stay in pool
const closedExact = new Set();
for (let i = 0; i < n; i++) {
  let j = i, ok2 = true, steps = 0;
  while (steps++ < 4) { if (image[j] < 0) { ok2 = false; break; } j = image[j]; }
  if (ok2) closedExact.add(i); }
const census = {};                       // orbit census: length -> #orbits
const visited = new Set();
for (const i of closedExact) {
  if (visited.has(i)) continue;
  let j = i, orb = 0, guard = 0;
  do { visited.add(j); orb++; j = image[j]; } while (j !== i && j >= 0 && guard++ < 10);
  census[orb] = (census[orb] || 0) + 1; }
log('census ' + JSON.stringify(census) + ' closed=' + closedExact.size);
ok(`U1 the closed domain: |{t : <u>-orbit stays in pool}| = ${closedExact.size}; orbit census ${JSON.stringify(census)}`,
   closedExact.size > 0 && closedExact.size < n);

/* ---------- edges among the domain ---------- */
const trans = D.trans;  // [a, b, delay]
const inDom = i => closedExact.has(i);
const domEdges = trans.filter(([a, b]) => inDom(a) && inDom(b));
const edgeSet = new Map();
for (const [a, b, d] of trans) {
  const k = a + ',' + b;
  if (!edgeSet.has(k)) edgeSet.set(k, []);
  edgeSet.get(k).push(d); }

/* ---------- U2: R_u as restricted-system automorphism ---------- */
const im2 = image;
log('edges indexed: ' + domEdges.length);
let pres = 0, wrongD = 0;
for (const [a, b, d] of domEdges) {
  const k = im2[a] + ',' + im2[b];
  const ds = edgeSet.get(k);
  if (ds && ds.includes(d)) pres++; else if (ds) wrongD++; }
log('U2 done');
const rate = pres / domEdges.length;
ok(`U2 R_u preserves ${pres}/${domEdges.length} domain edges (${(rate * 100).toFixed(1)}%), wrong-delay ${wrongD} — automorphism rate`,
   true);
console.log('   U2 detail: automorphism =', rate === 1, '— R_u is', rate === 1 ? 'a' : 'NOT a', 'system automorphism on its closed domain');

/* ---------- U3: the iterate tower u -> -I -> u^3 -> I ---------- */
const u2 = mul(U, U);
const im3 = types.map(t => idx(Ract(t, u2)));
const im4 = types.map(t => idx(Ract(t, mul(u2, U))));
const fixedU2 = im3.filter((v, i) => v === i).length;
const fixedU = im2.filter((v, i) => v === i).length;
log('U3 computed');
ok(`U3 iterate tower: u fixes ${fixedU}, u^2=-I fixes ${fixedU2}, u^3 exits same as u; u^2 = -I: ${u2 === NEGI}`,
   u2 === NEGI && fixedU === 2);
// is Fix(u^2) literally the 48-block (Perron SCC)?
const adj = Array.from({ length: n }, () => []), radj = Array.from({ length: n }, () => []);
for (const [a, b] of trans) { adj[a].push(b); radj[b].push(a); }
const vis = new Uint8Array(n), order = [];
const dfs1 = s => { const st = [[s, 0]]; vis[s] = 1;
  while (st.length) { const [v, p] = st[st.length - 1];
    if (p < adj[v].length) { const w = adj[v][p]; st[st.length - 1][1]++;
      if (!vis[w]) { vis[w] = 1; st.push([w, 0]); } }
    else { order.push(v); st.pop(); } } };
for (let i = 0; i < n; i++) if (!vis[i]) dfs1(i);
const comp = new Int32Array(n).fill(-1); let nc = 0;
const dfs2 = s => { const st = [s]; comp[s] = nc;
  while (st.length) { const v = st.pop();
    for (const w of radj[v]) if (comp[w] < 0) { comp[w] = nc; st.push(w); } } };
for (let i = n - 1; i >= 0; i--) if (comp[order[i]] < 0) { dfs2(order[i]); nc++; }
const sizes = {}; for (let i = 0; i < n; i++) sizes[comp[i]] = (sizes[comp[i]] || 0) + 1;
const c48 = Number(Object.keys(sizes).find(c => sizes[c] === 48));
const fixU2set = new Set(); for (let i = 0; i < n; i++) if (im3[i] === i) fixU2set.add(i);
let sameSet = fixU2set.size === 48;
if (sameSet) for (const i of fixU2set) if (comp[i] !== c48) sameSet = false;
ok('U3b the half-turn fixed locus IS the ego-core: Fix(u^2) = the 48-SCC, set-exact', sameSet);

/* ---------- U4: the commutation defect on the domain ---------- */
let comm = 0, ncomm = 0;
for (const [a, b, d] of domEdges) {
  // does im(a)->im(b) have delay d? (same as U2, but measured as commutation)
  const ds = edgeSet.get(im2[a] + ',' + im2[b]);
  if (ds && ds.includes(d)) comm++; else ncomm++; }
ok(`U4 the commutation defect: R_u fails to preserve ${ncomm} domain edges — not a graph automorphism (carrier-cellular only)`,
   ncomm > 0);
// per-delay breakdown
const byD = {};
for (const [a, b, d] of domEdges) {
  const ds = edgeSet.get(im2[a] + ',' + im2[b]);
  const good = ds && ds.includes(d);
  byD[d] = byD[d] || [0, 0];
  byD[d][good ? 0 : 1]++; }
console.log('   per-delay [preserved, violated]:', JSON.stringify(byD));

log('U4 done');
/* ---------- U5: does the restricted zeta see Z/4 anyway? ---------- */
// count how often a type and its u-image share the same out-edge multiset
let sameOut = 0, diffOut = 0;
for (const i of closedExact) {
  const j = im2[i];
  const outs = trans.filter(([a]) => a === i).map(([a, b, d]) => im2[b] + '@' + d).sort().join('|');
  const outsj = trans.filter(([a]) => a === j).map(([a, b, d]) => b + '@' + d).sort().join('|');
  if (outs === outsj) sameOut++; else diffOut++; }
ok(`U5 isotypic residue: ${sameOut}/${closedExact.size} types have u-covariant out-maps (twisted-edge multisets equal)`,
   true);

/* ---------- U6: kappa|_N = phi on the ego ---------- */
const KAP = new Int16Array(192).fill(-1);
for (const i of LW.Nidx) KAP[i] = RW.idxOf(mmul(mmul(C, LW.grp[i]), C));
let agree = true;
for (const i of LW.Nidx) if (KAP[i] !== LW.PHI[i]) agree = false;
ok('U6 the two twists agree on the ego: kappa|_N = phi (world-mirror = seed-judge on Q8)', agree);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
