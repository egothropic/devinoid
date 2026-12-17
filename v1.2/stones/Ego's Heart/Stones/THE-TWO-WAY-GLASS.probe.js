// THE-TWO-WAY-GLASS.probe.js — the membrane stone: the source sector's
// internal structure factored through the door. Claims G1-G4.
// Exact arithmetic; no physical input.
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
const imOf = a => types.map(t => tIdx.get(keyOf(Ract(t, a))) ?? -1);
const imNI = imOf(NEGI), im185 = imOf(185), im186 = imOf(186);
const Eset = new Set(); for (let i = 0; i < n; i++) if (imNI[i] < 0) Eset.add(i);
const cls = new Map();
for (const i of Eset) {
  const a = im185[i] >= 0, b = im186[i] >= 0;
  cls.set(i, a && b ? 'bridge' : a ? 'W+' : b ? 'W-' : 'untouched'); }
const pairSet = new Set();
for (let i = 0; i < n; i++) { const j = imNI[i]; if (j > i && j >= 0 && imNI[j] === i) { pairSet.add(i); pairSet.add(j); } }

/* G1: the wing-swap factors through the door.
   shadow(x) = Ract(type_x, −I); its g186-image should equal g185(x). */
let g1p = 0, g1m = 0;
for (const i of Eset) {
  const sh = Ract(types[i], NEGI);
  if (cls.get(i) === 'W+') { const back = tIdx.get(keyOf(Ract(sh, 186))) ?? -1;
    if (back === im185[i]) g1p++; }
  if (cls.get(i) === 'W-') { const back = tIdx.get(keyOf(Ract(sh, 185))) ?? -1;
    if (back === im186[i]) g1m++; } }
ok(`G1 wing-swap = door two-step: W+ →shadow→g186→ ${g1p}/65 equals U-image · W− →shadow→g185→ ${g1m}/65`,
   g1p === 65 && g1m === 65);

/* G2: the bridge's dual returns disagree into the pair-sector */
let brBoth = 0, brDis = 0;
for (const i of Eset) if (cls.get(i) === 'bridge') {
  const sh = Ract(types[i], NEGI);
  const r5 = tIdx.get(keyOf(Ract(sh, 185))) ?? -1;
  const r6 = tIdx.get(keyOf(Ract(sh, 186))) ?? -1;
  if (pairSet.has(r5) && pairSet.has(r6)) brBoth++;
  if (r5 !== r6) brDis++; }
ok(`G2 bridge returns: both→pair-sector ${brBoth}/37 · disagree ${brDis}/37`,
   brBoth === 37 && brDis === 37);

/* G3: the root's shadow — only −I returns */
const root = 1;
const rootShadow = Ract(types[root], NEGI);
const r185 = tIdx.get(keyOf(Ract(rootShadow, 185))) ?? -1;
const r186 = tIdx.get(keyOf(Ract(rootShadow, 186))) ?? -1;
const rNI = tIdx.get(keyOf(Ract(rootShadow, NEGI))) ?? -1;
let ambient5 = 0;
for (const a of [185, 186]) {
  const r = Ract(rootShadow, a);
  if (!tIdx.has(keyOf(r))) ambient5++; }
ok(`G3 root's shadow: −I→${rNI} · g185→${r185} · g186→${r186} · turns scatter to ambient ${ambient5}/2`,
   rNI === root && r185 < 0 && r186 < 0 && ambient5 === 2);

/* G4: the full out-boundary — pool types with ≥1 out-of-pool group image */
let outB = 0, srcOnly = 0;
const imAll = [];
for (let a = 0; a < 192; a++) imAll.push(imOf(a));
for (let i = 0; i < n; i++) {
  if (imAll.some(im => im[i] < 0)) { outB++; if (Eset.has(i)) srcOnly++; } }
ok(`G4 out-boundary: ${outB} pool types have an out-pool image · sources among them ${srcOnly}/168`,
   outB > 168 && srcOnly === 168);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
