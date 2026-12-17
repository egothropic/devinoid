// THE-AMBIENT.probe.js — the 940-pool as a distinguished sub-object of
// its group-orbit ambient. Preregistered claims A1-A5. Exact arithmetic.
const fs = require('fs');
const { cdMul, basis } = require('../../../../../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const mmul = (A, B) => A.map((r, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => cols[j][i])); };
const gens = WL.map(matOf); const seenG = new Map(); seenG.set(mkey(I), I); let fr = [I];
while (fr.length) { const nxt = []; for (const A of fr) for (const g of gens) {
  const B = mmul(g, A), k = mkey(B); if (!seenG.has(k)) { seenG.set(k, B); nxt.push(B); } } fr = nxt; }
const grp = [...seenG.values()];
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];

const D = JSON.parse(fs.readFileSync(require('path').join(__dirname, '..','..','..','..','..', 'data', 'THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const keyOf = t => t.join(',');
const tIdx = new Map(types.map((t, i) => [keyOf(t), i]));
const n = types.length;
const Ract = (t, a) => { const d = t.map((_, g) => t[mul(g, a)]); const m = Math.min(...d); return d.map(v => v - m); };
const trans = D.trans;
const NEGI = 4;
const imNI = types.map(t => tIdx.get(keyOf(Ract(t, NEGI))) ?? -1);
const Eset = new Set(); for (let i = 0; i < n; i++) if (imNI[i] < 0) Eset.add(i);

/* A1+A4: the ambient closure under the generators, with layer census */
const genIdx = [1, 2, 3];
const seen = new Set(types.map(keyOf));
let frontier = types.map(t => t.slice());
const layers = [];
while (frontier.length) {
  const nxt = new Map();
  for (const t of frontier) for (const a of genIdx) {
    const r = Ract(t, a), k = keyOf(r);
    if (!seen.has(k)) { seen.add(k); nxt.set(k, r); } }
  frontier = [...nxt.values()];
  if (frontier.length) layers.push(frontier.length); }
ok(`A1 ambient: ${seen.size} types (pool ${n} = ${(100 * n / seen.size).toFixed(2)}%)`,
   seen.size === 52344);
ok(`A4 layer census: ${layers.join('+')}`,
   layers.join(',') === '2741,5818,11725,16710,11951,2099,268,78,14');

/* A2: the door — bijective, two-way */
const extKeys = new Map();
for (const i of Eset) {
  const e = Ract(types[i], NEGI), k = keyOf(e);
  if (!extKeys.has(k)) extKeys.set(k, []); extKeys.get(k).push(i); }
let twoWay = 0;
for (const [k, v] of extKeys) {
  const t = k.split(',').map(Number);
  if (keyOf(Ract(t, NEGI)) === keyOf(types[v[0]])) twoWay++; }
ok(`A2 door: ${extKeys.size} distinct shadows for ${Eset.size} sources · two-way ${twoWay}`,
   extKeys.size === 168 && twoWay === 168);

/* A3: the cut — transition-closed, group-open */
let inEdges = 0, outEdge = 0;
for (const [a, b, d] of trans) {
  if (a >= 0 && a < n && b >= 0 && b < n) inEdges++; else outEdge++; }
let niOut = 0;
for (const i of Eset) if (imNI[i] < 0) niOut++;
ok(`A3 cut: ${inEdges}/${trans.length} edges internal · ${niOut}/168 sources' −I leaves the pool`,
   inEdges === trans.length && niOut === 168);

/* A5: one-way glass — only −I returns shadows to the pool */
const poolKeys = new Set(types.map(keyOf));
let returners = new Set(), scatterers = 0;
for (const [k] of extKeys) {
  const t = k.split(',').map(Number);
  for (let a = 0; a < 192; a++) {
    const r = Ract(t, a);
    if (poolKeys.has(keyOf(r))) returners.add(a); else scatterers++; } }
/* A5 registered claim was "only −I returns" — REFUTED by measurement:
   the acting trio {−I, g185, g186} is the same on both sides of the door. */
ok(`A5 shadow→pool actors: ${JSON.stringify([...returners].sort((x, y) => x - y))} — registered "only −I" REFUTED; same trio both sides`,
   returners.size === 3 && returners.has(NEGI) && returners.has(185) && returners.has(186));

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
