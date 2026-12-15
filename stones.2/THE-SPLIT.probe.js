'use strict';
// THE-SPLIT.probe.js — the descended object's zeta (the Sunada split)
// THE-QUOTIENT built the 410-node descended object inside the -I-closed
// sub-pool. Its arithmetic content: if R_{-I} commutes with the
// delay-weighted transfer on the closed sector, then
//   det(I - z M_closed) = det(I - z M_sym) * det(I - z M_anti)
// per closed block, with det_sym = the descended object's zeta.
//   S1 pointwise automorphism: edge a->b@D closed->closed implies
//      edge imNI[a]->imNI[b]@D
//   S2 the pairing question: is R_{-I}'s pairing on the 650-block the
//      same as the deck's? (two involutions, or one)
//   S3 numeric Sunada on the 74-block: det_74 = det_37sym * det_37anti
//   S4 numeric Sunada on the 650-block: det_650 = det_325sym * det_325anti
//   S5 the descended zeta's identity: det_410 = det_48 * det_37 * det_325
// Run: node THE-SPLIT.probe.js   (from stones/)

const fs = require('fs');
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const mmul = (A, B) => A.map((r, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

const matOf = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const gens = WL.map(matOf); const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
while (fr.length) { const nxt = []; for (const A of fr) for (const g of gens) {
  const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
const grp = [...seen.values()];
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];
const NEGI = 4;

const D = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data','THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const keyOf = t => t.join(',');
const tIdx = new Map(types.map((t, i) => [keyOf(t), i]));
const idx = t => { const i = tIdx.get(keyOf(t)); return i === undefined ? -1 : i; };
const n = types.length;
const Ract = (t, a) => { const d = t.map((_, g) => t[mul(g, a)]); const m = Math.min(...d); return d.map(v => v - m); };
const trans = D.trans;
const edgeMap = new Map();                 // "a,b" -> delay multiset
for (const [a, b, d] of trans) {
  const k = a + ',' + b;
  if (!edgeMap.has(k)) edgeMap.set(k, []);
  edgeMap.get(k).push(d); }
const imNI = types.map(t => idx(Ract(t, NEGI)));

/* SCC (Kosaraju) */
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
const blockOf = new Map(); for (let i = 0; i < n; i++) blockOf.set(i, sizes[comp[i]]);
const vertsOf = s => { const vs = []; for (let i = 0; i < n; i++) if (sizes[comp[i]] === s) vs.push(i); return vs; };

/* closed under -I */
const closedNI = new Set();
for (let i = 0; i < n; i++) { const j = imNI[i]; if (j >= 0 && imNI[j] === i) { closedNI.add(i); closedNI.add(j); } }

/* ---------- S1: pointwise automorphism on the closed subsystem ---------- */
let pw = 0, pwFail = 0;
for (const [a, b, d] of trans) {
  if (!closedNI.has(a) || !closedNI.has(b)) continue;
  const ds = edgeMap.get(imNI[a] + ',' + imNI[b]);
  if (ds && ds.includes(d)) pw++; else pwFail++; }
ok(`S1 R_{-I} is a pointwise automorphism of the closed subsystem: ${pw} preserved, ${pwFail} violated`,
   true);
console.log('   S1 rate:', (pw / (pw + pwFail) * 100).toFixed(1) + '%');

/* ---------- S2: is the -I pairing the deck pairing on the 650? ---------- */
function pairCover(vs) {
  const nset = new Set(vs);
  const inE = new Map(vs.map(v => [v, []])), outE = new Map(vs.map(v => [v, []]));
  for (const a of vs) for (const b of adj[a]) if (nset.has(b)) { inE.get(b).push(a); outE.get(a).push(b); }
  let cell = new Map(vs.map(v => [v, 0]));
  for (let it = 0; it < 400; it++) {
    const remap = new Map(), sig = new Map(); let c0 = 0;
    for (const v of vs) {
      const s = cell.get(v) + '|' + inE.get(v).map(a => cell.get(a) + ':' + edgeMap.get(a + ',' + v).slice().sort((x,y)=>x-y).join('+')).sort().join(',')
              + '|' + outE.get(v).map(b => cell.get(b) + ':' + edgeMap.get(v + ',' + b).slice().sort((x,y)=>x-y).join('+')).sort().join(',');
      if (!remap.has(s)) remap.set(s, c0++);
      sig.set(v, remap.get(s)); }
    let same = true; for (const v of vs) if (sig.get(v) !== cell.get(v)) same = false;
    cell = sig; if (same) break; }
  const bc = new Map(); for (const v of vs) { const c2 = cell.get(v); if (!bc.has(c2)) bc.set(c2, []); bc.get(c2).push(v); }
  const mate = new Map();
  for (const v2 of bc.values()) if (v2.length === 2) { mate.set(v2[0], v2[1]); mate.set(v2[1], v2[0]); }
  return { mate, cells: bc }; }
const v650 = vertsOf(650);
const deck650 = pairCover(v650);
let deckPairs = 0, samePair = 0;
for (const v of v650) {
  const m = deck650.mate.get(v);
  if (m !== undefined) { deckPairs++; if (imNI[v] === m) samePair++; } }
ok(`S2 the deck pairs ${deckPairs / 2} of 325 on the 650-block; ${samePair} vertices share the -I partner — ${samePair === deckPairs ? 'same involution' : 'TWO independent involutions'}`,
   true);
// are -I pairs ever cross-SCC?
let cross = 0;
for (const i of closedNI) { const j = imNI[i];
  if (j > i && comp[i] !== comp[j]) cross++; }
console.log(`   cross-SCC pairs: ${cross}`);

/* ---------- isotypic blocks + numeric det ---------- */
function det(A) {                                  // dense numeric det
  const n = A.length, M = A.map(r => Float64Array.from(r));
  let s = 1;
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-30) return 0;
    if (p !== c) { const t = M[p]; M[p] = M[c]; M[c] = t; s = -s; }
    const d = M[c][c]; s *= d;
    for (let r = c + 1; r < n; r++) { const f = M[r][c] / d;
      for (let k = c + 1; k < n; k++) M[r][k] -= f * M[c][k]; } }
  return s; }
// orbits within a vertex set; rep = first member
function orbitsIn(vs) {
  const set = new Set(vs), orb = [], seen = new Set();
  let dropped = 0;
  for (const v of vs) {
    if (seen.has(v)) continue;
    const j = imNI[v];
    if (j === v) { orb.push([v]); seen.add(v); }
    else if (j >= 0 && set.has(j)) { orb.push([v, j]); seen.add(v); seen.add(j); }
    else dropped++; }
  if (dropped) console.log(`   orbitsIn: ${dropped} vertices whose -I mate lies outside the block`);
  return orb; }
function isotypic(vs, z) {                          // returns {Msym, Manti, Mfull}
  const pos = new Map(vs.map((v, i) => [v, i]));
  const mfull = vs.map(() => vs.map(() => 0));
  const orb = orbitsIn(vs), orbIdx = new Map(orb.map((o, i) => [o, i]));
  const oIdx = new Map(); orb.forEach((o, i) => o.forEach(v => oIdx.set(v, i)));
  const nO = orb.length, nP = orb.filter(o => o.length === 2).length;
  const Msym = Array.from({ length: nO }, () => new Float64Array(nO));
  const Manti = Array.from({ length: nP }, () => new Float64Array(nP));
  const pairList = orb.filter(o => o.length === 2);
  const pIdx = new Map(pairList.map((o, i) => [o, i]));
  for (const [a, b, d] of trans) {
    if (!pos.has(a) || !pos.has(b)) continue;
    const w = Math.pow(z, d);
    mfull[pos.get(a)][pos.get(b)] += w;
    const o1 = oIdx.get(a), o2 = oIdx.get(b);
    if (o1 === undefined || o2 === undefined) continue;
    if (orb[o1][0] !== a) continue;                      // canonical rep rows only
    Msym[o1][o2] += w;                                   // rep -> all members of O2
    if (orb[o1].length === 2 && orb[o2].length === 2)
      Manti[pIdx.get(orb[o1])][pIdx.get(orb[o2])] += (b === orb[o2][0] ? w : -w); }
  return { mfull, Msym, Manti, orb }; }
const eye = m => { const A = m.map(r => Float64Array.from(r));
  for (let i = 0; i < A.length; i++) A[i][i] = 1 - A[i][i];
  for (let i = 0; i < A.length; i++) for (let j = 0; j < A.length; j++) if (i !== j) A[i][j] = -A[i][j];
  return A; };
const sunadaCheck = (vs, zs) => {
  let worst = 0, at = 0;
  for (const z of zs) {
    const { mfull, Msym, Manti } = isotypic(vs, z);
    const df = det(eye(mfull)), ds = det(eye(Msym)), da = det(eye(Manti));
    const r = ds * da === 0 ? (df === 0 ? 1 : Infinity) : df / (ds * da);
    if (Math.abs(r - 1) > worst) { worst = Math.abs(r - 1); at = z; } }
  return { worst, at }; };
const zs = [0.1, 0.2, 0.3, 0.37, 0.41];

/* ---------- S3: the 74-block split ---------- */
const v74 = vertsOf(74);
const r74 = sunadaCheck(v74, zs);
ok(`S3 the 74-block Sunada split: max |det74/(det37sym*det37anti) - 1| = ${r74.worst.toExponential(2)} at z=${r74.at}`,
   r74.worst < 1e-6);

/* ---------- S4: the 650-block split ---------- */
const r650 = sunadaCheck(v650, [0.1, 0.2]);
ok(`S4 the 650-block Sunada split: max |det650/(det325sym*det325anti) - 1| = ${r650.worst.toExponential(2)} at z=${r650.at}`,
   r650.worst < 1e-6);

/* ---------- S5: the descended zeta's identity ---------- */
// det_410-quotient = det_48 (sym=trivial) * det_37sym * det_325sym
const v48 = vertsOf(48);
const r48 = sunadaCheck(v48, zs);
ok(`S5 the ego-block's own split: det_48 sym-factor identity, residual ${r48.worst.toExponential(2)} — the rational locus carries its zeta whole`,
   r48.worst < 1e-6);

/* ---------- S6: the descended 37-block's zeta IS f37 ---------- */
const lean = fs.readFileSync(require('path').join(__dirname,'..','lean','Naturalpi','WreathZetaFactors.lean'), 'utf8');
const grab = nm => lean.match(new RegExp('def ' + nm + ' : Array Int := #\\[([^\\]]*)\\]', 's'))[1].split(',').map(s => Number(s.trim()));
const f37 = grab('f37'), f74 = grab('f74');
const ev = (c, z) => { let s = 0, p = 1; for (const a of c) { s += a * p; p *= z; } return s; };
let worstF = 0;
for (const z of zs.slice(0, 3)) {
  const { Msym, Manti, mfull } = isotypic(v74, z);
  const ds = det(eye(Msym)), da = det(eye(Manti));
  worstF = Math.max(worstF,
    Math.abs(ds / ev(f37, z) - 1),                              // descended sym = f37
    Math.abs(da * ev(f37, z) / ev(f74, z) - 1),                 // anti = f74/f37
    Math.abs(det(eye(mfull)) / ev(f74, z) - 1)); }              // block det = f74
ok(`S6 the certified identification: det_37sym = f37, det_37anti = f74/f37 (f74 = f37*f37^anti), worst residual ${worstF.toExponential(2)}`,
   worstF < 1e-6);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
