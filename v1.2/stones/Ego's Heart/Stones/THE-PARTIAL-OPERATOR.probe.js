// THE-PARTIAL-OPERATOR.probe.js — the descent involution as a native
// partial operator on the object's own state space. Preregistered
// claims PO1-PO5. State space = 940 basis states; group elements =
// partial permutation operators. Exact arithmetic; no physical input.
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
  return { grp, mul: (i, j) => MUL[i * 192 + j], INV };
}
const LW = build('L');
const mul = LW.mul;

const D = JSON.parse(fs.readFileSync(require('path').join(__dirname, '..','..','..','..','..', 'data', 'THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const keyOf = t => t.join(',');
const tIdx = new Map(types.map((t, i) => [keyOf(t), i]));
const idx = t => { const i = tIdx.get(keyOf(t)); return i === undefined ? -1 : i; };
const n = types.length;
const Ract = (t, a) => { const d = t.map((_, g) => t[mul(g, a)]); const m = Math.min(...d); return d.map(v => v - m); };
const trans = D.trans;

/* the partial sign operator P_{−I}: basis-state partial permutation */
const NEGI = 4;
const P = types.map(t => idx(Ract(t, NEGI)));
const pairs = []; const fixed = new Set(); let exits = 0;
for (let i = 0; i < n; i++) {
  const j = P[i];
  if (j === i) fixed.add(i);
  else if (j < 0) exits++;
  else if (P[j] === i && j > i) pairs.push([i, j]); }
const closed = new Set();
for (const [a, b] of pairs) { closed.add(a); closed.add(b); }
fixed.forEach(i => closed.add(i));
const dom = i => P[i] >= 0;

/* PO1: domain = closed sector; undefined on sources; involutive on domain */
let invol = 0;
for (let i = 0; i < n; i++) if (dom(i) && P[P[i]] === i) invol++;
ok(`PO1 P_{−I}: domain ${[...Array(n).keys()].filter(dom).length} states = closed sector · undefined on ${exits} sources · P²=id on ${invol} states`,
   invol === 772 && exits === 168);

/* PO2: eigendecomposition on the domain.
   Each vector is a flat list of (basis-index, coeff) pairs. */
const sym = [], asym = [];
fixed.forEach(i => sym.push([i, 1]));
for (const [a, b] of pairs) { sym.push([a, 1, b, 1]); asym.push([a, 1, b, -1]); }
/* apply P to a formal combination; returns Map(basis → coeff) */
const apply = v => { const r = new Map();
  for (let k = 0; k < v.length; k += 2) { const j = P[v[k]];
    r.set(j, (r.get(j) || 0) + v[k + 1]); } return r; };
/* eigen-check: P·v = s·v */
const eig = (v, s) => { const r = apply(v); if (r.size !== v.length / 2) return false;
  for (let k = 0; k < v.length; k += 2) if (r.get(v[k]) !== s * v[k + 1]) return false; return true; };
let symOK = sym.filter(v => eig(v, 1)).length;
let asymOK = asym.filter(v => eig(v, -1)).length;
ok(`PO2 eigenspaces: symmetric dim ${sym.length} (=48+362), all +1-eigen: ${symOK} · antisymmetric dim ${asym.length}, all −1-eigen: ${asymOK} · ${sym.length}+${asym.length}=${sym.length + asym.length}`,
   symOK === 410 && asymOK === 362 && sym.length + asym.length === 772);

/* PO3: commutation with delay-weighted transfer on interior; obstruction on boundary */
const dKey = (a, b) => a + ',' + b;
const T = new Map();
for (const [a, b, d] of trans) {
  if (!T.has(dKey(a, b))) T.set(dKey(a, b), []);
  T.get(dKey(a, b)).push(d); }
let interior = 0, interiorOK = 0, boundaryEdges = 0;
for (const [a, b, d] of trans) {
  if (closed.has(a) && closed.has(b)) {
    interior++;
    const ds = T.get(dKey(P[a], P[b]));
    if (ds && ds.includes(d)) interiorOK++;
  } else boundaryEdges++; }
/* pair-visibility via boundary profiles */
const bnd = new Map();
for (const [a, b, d] of trans) {
  if (closed.has(a) && !closed.has(b)) { if (!bnd.has(a)) bnd.set(a, []); bnd.get(a).push('o' + d); }
  if (!closed.has(a) && closed.has(b)) { if (!bnd.has(b)) bnd.set(b, []); bnd.get(b).push('i' + d); } }
const bsig = i => ((bnd.get(i) || []).sort().join(','));
let bvis = 0; for (const [a, b] of pairs) if (bsig(a) !== bsig(b)) bvis++;
ok(`PO3 [P,T]=0 on interior edges: ${interiorOK}/${interior} · P-asymmetric pairs through the boundary: ${bvis}`,
   interiorOK === interior);
/* exact boundary count check */
let bcount = 0;
for (const [a, b, d] of trans) if (closed.has(a) !== closed.has(b)) bcount++;
ok(`PO3b obstruction support = ${bcount} boundary edges (closed↔open) · pairs visible through them: ${bvis}/362`,
   bvis === 157 && bcount === 2983);

/* PO4: the charge-free sector — who acts on the 168 sources */
const srcList = []; for (let i = 0; i < n; i++) if (P[i] < 0) srcList.push(i);
const actors = new Set();
const imOf = new Map();
for (let a = 0; a < 192; a++) {
  const im = types.map(t => idx(Ract(t, a)));
  imOf.set(a, im);
  if (srcList.some(i => im[i] >= 0)) actors.add(a); }
const actorList = [...actors].sort((x, y) => x - y);
let both = 0, o185 = 0, o186 = 0, neither = 0;
for (const i of srcList) {
  const a = imOf.get(185)[i] >= 0, b = imOf.get(186)[i] >= 0;
  if (a && b) both++; else if (a) o185++; else if (b) o186++; else neither++; }
ok(`PO4 source sector: P_{−I} undefined on all ${srcList.length} · only actors ${JSON.stringify(actorList)} · domains ${o185}+${o186} wings + ${both} bridge + ${neither} untouched`,
   srcList.length === 168 && actorList.join(',') === '0,185,186' && o185 === 65 && o186 === 65 && both === 37 && neither === 1);

/* PO5: the quarter-turn's square is the sign */
ok(`PO5 g185² = ${mul(185, 185)} · g186² = ${mul(186, 186)} · (−I = ${NEGI})`,
   mul(185, 185) === NEGI && mul(186, 186) === NEGI);

/* ==== POST-REGISTRATION MEASUREMENTS (exploratory, EX) ====
   Measured after the preregistration; registered claims end at PO5. */

/* EX1: the wing-swap — U carries W+ bijectively onto W− and back */
const cls = new Map();
for (const i of srcList) {
  const a = imOf.get(185)[i] >= 0, b = imOf.get(186)[i] >= 0;
  cls.set(i, a && b ? 'bridge' : a ? 'W+' : b ? 'W-' : 'untouched'); }
let wp2wm = 0, wm2wp = 0, backOK = 0;
for (const i of srcList) {
  if (cls.get(i) === 'W+') { const j = imOf.get(185)[i];
    if (cls.get(j) === 'W-') { wp2wm++; if (imOf.get(186)[j] === i) backOK++; } }
  if (cls.get(i) === 'W-') { const j = imOf.get(186)[i];
    if (cls.get(j) === 'W+') wm2wp++; } }
ok(`EX1 wing-swap: U: W+→W− ${wp2wm}/65 · U⁻¹: W−→W+ ${wm2wp}/65 · inverse-consistent ${backOK}/65`,
   wp2wm === 65 && wm2wp === 65 && backOK === 65);

/* EX2: U's orbit structure on the whole pool — the ±i spectral sector */
const seenO = new Array(n).fill(0);
const cyc = {};
for (let s = 0; s < n; s++) {
  if (seenO[s]) continue;
  const path = []; let cur = s;
  while (cur >= 0 && !seenO[cur]) { seenO[cur] = 1; path.push(cur); cur = imOf.get(185)[cur]; }
  if (cur >= 0 && path.includes(cur)) { const L = path.length - path.indexOf(cur); cyc[L] = (cyc[L] || 0) + 1; } }
ok(`EX2 U-orbits on 940: ${JSON.stringify(cyc)} → ±i eigenspaces of dim ${cyc[4] || 0}`,
   cyc[1] === 2 && cyc[2] === 23 && cyc[4] === 153);

/* EX3: the bridge exhausts into the pair-sector under both turns, disagreeing */
const pairSet2 = new Set();
for (let i = 0; i < n; i++) { const j = P[i]; if (j > i && j >= 0 && P[j] === i) { pairSet2.add(i); pairSet2.add(j); } }
let brP = 0, brDis = 0;
for (const i of srcList) if (cls.get(i) === 'bridge') {
  if (pairSet2.has(imOf.get(185)[i]) && pairSet2.has(imOf.get(186)[i])) brP++;
  if (imOf.get(185)[i] !== imOf.get(186)[i]) brDis++; }
ok(`EX3 bridge: all →pair-sector under both turns ${brP}/37 · disagree ${brDis}/37`,
   brP === 37 && brDis === 37);

/* EX4: the unique root — the single in-degree-0 state */
const inDeg = new Map(); for (let i = 0; i < n; i++) inDeg.set(i, 0);
for (const [a, b, d] of trans) inDeg.set(b, inDeg.get(b) + 1);
const pureSrc = [...Array(n).keys()].filter(i => inDeg.get(i) === 0);
const lone = pureSrc.length === 1 ? pureSrc[0] : -1;
const loneDec = lone >= 0 ? types[lone].filter((v, k) => v === types[0][k] - 1).length : -1;
const loneOut = trans.filter(([a]) => a === lone).length;
ok(`EX4 unique root: in-degree-0 states = ${pureSrc.length} (index ${lone}) · out-edges ${loneOut} · type[${lone}] = type[0] −1 on ${loneDec} coords`,
   pureSrc.length === 1 && lone === 1 && loneDec === 25 && loneOut === 22);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
