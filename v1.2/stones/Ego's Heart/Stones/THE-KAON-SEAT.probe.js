// THE-KAON-SEAT.probe.js — does the neutral-kaon read seat on the descent
// involution? Preregistered claims K1-K4. The −I-closed sector's conjugate
// pairs measured against the kaon structure: degeneracy, prohibition,
// falsifiability control. Exact arithmetic; no physical input.
const fs = require('fs');
const { cdMul, basis } = require('../../../../../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const mmul = (A, B) => A.map((r, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const transp = A => A[0].map((_, j) => A.map(r => r[j]));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));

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
  const MUL = new Int16Array(192 * 192), INV = new Int16Array(192);
  for (let i = 0; i < 192; i++) { INV[i] = idxOf(transp(grp[i]));
    for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j])); }
  return { grp, idxOf, mul: (i, j) => MUL[i * 192 + j], INV };
}
const LW = build('L');
const mul = LW.mul;
const NEGI = 4;

const D = JSON.parse(fs.readFileSync(require('path').join(__dirname, '..','..','..','..','..', 'data', 'THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const keyOf = t => t.join(',');
const tIdx = new Map(types.map((t, i) => [keyOf(t), i]));
const idx = t => { const i = tIdx.get(keyOf(t)); return i === undefined ? -1 : i; };
const n = types.length;
const Ract = (t, a) => { const d = t.map((_, g) => t[mul(g, a)]); const m = Math.min(...d); return d.map(v => v - m); };
const trans = D.trans;

/* the −I partial involution */
const imNI = types.map(t => idx(Ract(t, NEGI)));
const pairs = []; const fixed = new Set(); let exits = 0;
for (let i = 0; i < n; i++) {
  const j = imNI[i];
  if (j === i) fixed.add(i);
  else if (j < 0) exits++;
  else if (imNI[j] === i && j > i) pairs.push([i, j]); }
const closed = new Set();
for (const [a, b] of pairs) { closed.add(a); closed.add(b); }
fixed.forEach(i => closed.add(i));

ok(`K1 census: ${fixed.size} fixed (ego-core) + ${pairs.length} pairs + ${exits} exits = ${fixed.size + 2 * pairs.length + exits} · closed pool = ${closed.size}`,
   fixed.size === 48 && pairs.length === 362 && exits === 168 && closed.size === 772);

/* edge index by unordered mate pair */
const delayKey = (a, b) => a + ',' + b;
const edgeDelays = new Map();
for (const [a, b, d] of trans) {
  if (!edgeDelays.has(delayKey(a, b))) edgeDelays.set(delayKey(a, b), []);
  edgeDelays.get(delayKey(a, b)).push(d); }

/* K2: weight-preserving automorphism on the closed sector */
let preserved = 0, total = 0;
for (const [a, b, d] of trans) {
  if (!closed.has(a) || !closed.has(b)) continue;
  total++;
  const ds = edgeDelays.get(delayKey(imNI[a], imNI[b]));
  if (ds && ds.includes(d)) preserved++; }
ok(`K2 degeneracy-by-automorphism: ${preserved}/${total} closed-sector edges weight-preserved under −I swap`,
   preserved === total);

/* Tarjan SCC for the convention-free table */
const adj = new Map(), radj = new Map();
for (const [a, b, d] of trans) {
  if (!adj.has(a)) adj.set(a, []); adj.get(a).push([b, d]);
  if (!radj.has(b)) radj.set(b, []); radj.get(b).push([a, d]); }
const sccId = new Int32Array(n).fill(-1); let sccCount = 0;
{
  const low = new Int32Array(n), disc = new Int32Array(n).fill(-1), stk = [], on = new Uint8Array(n);
  let tim = 0;
  const dfs = (s) => {
    const it = [[s, 0]]; disc[s] = low[s] = tim++; stk.push(s); on[s] = 1;
    while (it.length) {
      const [v, ei] = it[it.length - 1];
      const es = adj.get(v) || [];
      if (ei < es.length) { it[it.length - 1][1]++;
        const w = es[ei][0];
        if (disc[w] < 0) { disc[w] = low[w] = tim++; stk.push(w); on[w] = 1; it.push([w, 0]); }
        else if (on[w]) low[v] = Math.min(low[v], disc[w]); }
      else { it.pop();
        if (it.length) low[it[it.length - 1][0]] = Math.min(low[it[it.length - 1][0]], low[v]);
        if (low[v] === disc[v]) { while (stk.length) { const u = stk.pop(); on[u] = 0; sccId[u] = sccCount; if (u === v) break; } sccCount++; } } } }
  for (let i = 0; i < n; i++) if (disc[i] < 0) dfs(i); }

/* the convention-free observable table */
const prof = i => {
  const out = (adj.get(i) || []).map(e => e[1]).sort((x, y) => x - y).join(',');
  const inn = (radj.get(i) || []).map(e => e[1]).sort((x, y) => x - y).join(',');
  const sccSize = [...sccId].filter(s => s === sccId[i]).length;
  return out + '|' + inn + '|' + sccId[i] + ':' + sccSize; };
const profiles = types.map((_, i) => prof(i));

/* interior-only table: edges with both endpoints in the closed sector */
const oInt = new Map(), iInt = new Map(), bnd = new Map();
for (const [a, b, d] of trans) {
  if (closed.has(a) && closed.has(b)) {
    if (!oInt.has(a)) oInt.set(a, []); oInt.get(a).push(d);
    if (!iInt.has(b)) iInt.set(b, []); iInt.get(b).push(d); }
  else {
    if (closed.has(a)) { if (!bnd.has(a)) bnd.set(a, []); bnd.get(a).push('o' + d); }
    if (closed.has(b)) { if (!bnd.has(b)) bnd.set(b, []); bnd.get(b).push('i' + d); } } }
const iprof = i => ((oInt.get(i) || []).sort().join(',') + '|' + (iInt.get(i) || []).sort().join(','));
const bprof = i => ((bnd.get(i) || []).sort().join(','));

/* K3: interior prohibition — no internal convention-free observable
   distinguishes a pair member */
let intDist = 0;
for (const [a, b] of pairs) if (iprof(a) !== iprof(b)) intDist++;
ok(`K3 interior prohibition: ${intDist}/${pairs.length} pairs distinguished on internal edges`,
   intDist === 0);

/* K3b: the full-table exceptions are exactly the boundary-touching pairs */
let fullDist = 0, bndTouch = 0, bndDist = 0;
for (const [a, b] of pairs) {
  if (profiles[a] !== profiles[b]) fullDist++;
  const touch = bnd.has(a) || bnd.has(b);
  if (touch) bndTouch++;
  if (touch && bprof(a) !== bprof(b)) bndDist++; }
ok(`K3b exception characterization: ${fullDist} distinguished on full table = ${bndDist} boundary-profile-distinguished · ${bndTouch} pairs touch the boundary`,
   fullDist === bndDist);

/* K5: the exit-signature tier — who touches which exits, at what delays */
const exitSet_ = new Set();
for (let i = 0; i < n; i++) if (imNI[i] < 0) exitSet_.add(i);
const exTouch = new Map(), exDelay = new Map();
for (const [a, b, d] of trans) {
  if (closed.has(a) && exitSet_.has(b)) {
    if (!exTouch.has(a)) exTouch.set(a, new Set()); exTouch.get(a).add(b);
    if (!exDelay.has(a)) exDelay.set(a, []); exDelay.get(a).push('o' + d); }
  if (closed.has(b) && exitSet_.has(a)) {
    if (!exTouch.has(b)) exTouch.set(b, new Set()); exTouch.get(b).add(a);
    if (!exDelay.has(b)) exDelay.set(b, []); exDelay.get(b).push('i' + d); } }
const eset = i => [...new Set([...(exTouch.get(i) || [])])].sort((x, y) => x - y).join(',');
const edel = i => ((exDelay.get(i) || []).sort().join(','));
let sameSet = 0, diffSet = 0, diffSetDiffDelay = 0, diffSetSameDelay = 0, sameSetDiffDelay = 0;
for (const [a, b] of pairs) {
  if (eset(a) === eset(b)) { sameSet++; if (edel(a) !== edel(b)) sameSetDiffDelay++; }
  else { diffSet++; if (edel(a) !== edel(b)) diffSetDiffDelay++; else diffSetSameDelay++; } }
ok(`K5 exit-signature tiers: ${sameSet} same-exit-same-delay (invisible) + ${diffSetSameDelay} different-exits-same-delays + ${diffSetDiffDelay} different-exits-and-delays · same-set delay exceptions: ${sameSetDiffDelay}`,
   sameSet === 159 && diffSetSameDelay === 46 && diffSetDiffDelay === 157 && sameSetDiffDelay === 0);

/* K4: falsifiability control — the table is non-vacuous across pairs */
let crossDiff = 0, crossTotal = 0;
for (let p = 0; p + 1 < pairs.length; p += 7) {
  crossTotal++;
  if (profiles[pairs[p][0]] !== profiles[pairs[p + 1][0]]) crossDiff++; }
ok(`K4 control: table distinguishes across pairs ${crossDiff}/${crossTotal} sampled — non-vacuous`,
   crossDiff > 0);
console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
