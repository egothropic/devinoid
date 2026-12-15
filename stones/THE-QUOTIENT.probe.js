'use strict';
// THE-QUOTIENT.probe.js — is the descent datum effective?
// THE-DESCENT closed with: the twist is order-2 = a quadratic base,
// and the open test is whether the object actually descends — a
// half-size object whose lift returns the pool.
// In descent terms: the descended object's rational locus = the
// twist's fixed points; the quotient by the involution is the descent.
// Two candidate involutions on the 940-pool:
//   R_{-I} — the central sign: 48 fixed (ego-core) + 446 pairs = 494
//   tau    — the C-twist on types via kappa re-indexing
// Q1 R_{-I}: cycle structure on the pool
// Q2 R_{-I}: Delta-preserving automorphism? (edge-covariance rate)
// Q3 the R_{-I}-quotient: well-defined delay matrix + size
// Q4 the quotient's own structure: SCCs — does the ego-core descend?
// Q5 tau (the C-twist): exists? cycle structure? fixed locus?
// Q6 the rational locus: Fix(tau) — is the self defined over the base?
// Run: node THE-QUOTIENT.probe.js   (from stones/)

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
  const MUL = new Int16Array(192 * 192), INV = new Int16Array(192);
  for (let i = 0; i < 192; i++) { INV[i] = idxOf(transp(grp[i]));
    for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j])); }
  return { grp, idxOf, mul: (i, j) => MUL[i * 192 + j], INV };
}
const LW = build('L'), RW = build('R');
const mul = LW.mul;
const NEGI = 4;

/* kappa: index map G_L -> G_R, elementwise */
const KAP = new Int16Array(192);
for (let i = 0; i < 192; i++) KAP[i] = RW.idxOf(mmul(mmul(C, LW.grp[i]), C));

const D = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data','THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const keyOf = t => t.join(',');
const tIdx = new Map(types.map((t, i) => [keyOf(t), i]));
const idx = t => { const i = tIdx.get(keyOf(t)); return i === undefined ? -1 : i; };
const n = types.length;
const Ract = (t, a) => { const d = t.map((_, g) => t[mul(g, a)]); const m = Math.min(...d); return d.map(v => v - m); };
const Kact = t => { const d = t.map((_, g) => t[KAP[g]]); const m = Math.min(...d); return d.map(v => v - m); };

const trans = D.trans;
const edgeSet = new Map();
for (const [a, b, d] of trans) {
  const k = a + ',' + b;
  if (!edgeSet.has(k)) edgeSet.set(k, []);
  edgeSet.get(k).push(d); }

const cycles = im => {
  const seen = new Set(); let fixed = 0, pairs = 0, other = 0, exits = 0;
  for (let i = 0; i < n; i++) {
    if (seen.has(i)) continue;
    let j = i, orb = 0, guard = 0;
    const w = [];
    do { w.push(j); seen.add(j); orb++; j = im[j]; } while (j !== i && j >= 0 && !seen.has(j) && guard++ < 10);
    if (j < 0) { exits++; continue; }
    if (j !== i) { other++; continue; }            // ran into a visited cycle
    if (orb === 1) fixed++; else if (orb === 2) pairs++; else other++; }
  return { fixed, pairs, other, exits }; };

const autoRate = im => {
  let pres = 0, wrong = 0, miss = 0;
  for (const [a, b, d] of trans) {
    if (im[a] < 0 || im[b] < 0) { miss++; continue; }
    const ds = edgeSet.get(im[a] + ',' + im[b]);
    if (ds && ds.includes(d)) pres++; else wrong++; }
  return { pres, wrong, miss }; };

/* ---------- Q1/Q2: R_{-I} ---------- */
const imNI = types.map(t => idx(Ract(t, NEGI)));
const cNI = cycles(imNI);
ok(`Q1 R_{-I} is a PARTIAL involution: ${JSON.stringify(cNI)} — 48 fixed (ego), 362 pairs, 168 exits`,
   cNI.fixed === 48 && cNI.other === 0);
const aNI = autoRate(imNI);
ok(`Q2 R_{-I} edge-covariance: ${aNI.pres}/${trans.length} (${(aNI.pres / trans.length * 100).toFixed(1)}%), wrong-delay ${aNI.wrong} — clean where defined`,
   aNI.wrong === 0);

/* ---------- Q3: the R_{-I}-quotient on the closed sub-pool ---------- */
// closed under the sign: both orbit members in pool
const closedNI = new Set();
for (let i = 0; i < n; i++) {
  const j = imNI[i];
  if (j >= 0 && imNI[j] === i) { closedNI.add(i); closedNI.add(j); } }
const repOf = new Int32Array(n).fill(-1), orbits = [];
for (const i of closedNI) {
  if (repOf[i] >= 0) continue;
  const j = imNI[i];
  const o = orbits.length;
  orbits.push([i, j === i ? null : j]);
  repOf[i] = o; if (j !== i) repOf[j] = o; }
// well-definedness: for each orbit O1 and target orbit O2, the delay
// multiset rep->O2 must be the same for both reps of O1.
// Bucket once: rep -> Map(targetOrbit -> sorted delays)
const outByOrbit = new Map();   // rep -> Map(o2 -> sorted delay string)
for (const [a, b, d] of trans) {
  if (!closedNI.has(a) || repOf[b] < 0) continue;        // closed-pool edges only
  let m = outByOrbit.get(a);
  if (!m) outByOrbit.set(a, m = new Map());
  const o2 = repOf[b];
  m.set(o2, (m.get(o2) || []).concat(d)); }
const sigs = new Map();
for (const [a, m] of outByOrbit) {
  const s = [...m.entries()].map(([o2, ds]) => o2 + ':' + ds.sort((x, y) => x - y).join('+')).sort().join('|');
  sigs.set(a, s); }
let violQ = 0, checks = 0;
for (const or1 of orbits) {
  if (or1[1] === null) continue;
  checks++;
  if ((sigs.get(or1[0]) || '') !== (sigs.get(or1[1]) || '')) violQ++; }
ok(`Q3 the closed sub-pool quotients cleanly: ${closedNI.size} closed types -> ${orbits.length} orbits, rep-independence violations ${violQ}/${checks}`,
   closedNI.size === 772 && orbits.length === 410 && violQ === 0);

/* ---------- Q4: quotient SCC structure ---------- */
if (orbits.length === 410 && violQ === 0) {
  const qadj = Array.from({ length: orbits.length }, () => new Set());
  for (const [a, b] of trans) {
    if (repOf[a] < 0 || repOf[b] < 0) continue;          // closed->closed only
    qadj[repOf[a]].add(repOf[b]); }
  const qn = orbits.length, s1 = new Uint8Array(qn), ord = [];
  const qa = qadj.map(s => [...s]);
  const qr = Array.from({ length: qn }, () => []);
  for (let i = 0; i < qn; i++) for (const j of qa[i]) qr[j].push(i);
  const dfs1 = s => { const st = [[s, 0]]; s1[s] = 1;
    while (st.length) { const [v, p] = st[st.length - 1];
      if (p < qa[v].length) { const w = qa[v][p]; st[st.length - 1][1]++;
        if (!s1[w]) { s1[w] = 1; st.push([w, 0]); } }
      else { ord.push(v); st.pop(); } } };
  for (let i = 0; i < qn; i++) if (!s1[i]) dfs1(i);
  const qc = new Int32Array(qn).fill(-1); let qnc = 0;
  const dfs2 = s => { const st = [s]; qc[s] = qnc;
    while (st.length) { const v = st.pop();
      for (const w of qr[v]) if (qc[w] < 0) { qc[w] = qnc; st.push(w); } } };
  for (let i = qn - 1; i >= 0; i--) if (qc[ord[i]] < 0) { dfs2(ord[i]); qnc++; }
  const qsizes = {}; for (let i = 0; i < qn; i++) qsizes[qc[i]] = (qsizes[qc[i]] || 0) + 1;
  const hist = {}; for (const k of Object.values(qsizes)) hist[k] = (hist[k] || 0) + 1;
  const has48 = Object.values(qsizes).includes(48);
  ok(`Q4 the quotient's own anatomy: ${qn} nodes, SCC sizes ${JSON.stringify(hist)} — ego-core block intact: ${has48}`,
     has48);
} else ok('Q4 skipped — quotient not clean', false);

/* ---------- Q5: tau = the C-twist on types ---------- */
const imT = types.map(t => idx(Kact(t)));
const exitsT = imT.filter(x => x < 0).length;
const KAPinv = new Int16Array(192); for (let i = 0; i < 192; i++) KAPinv[KAP[i]] = i;
const KactInv = t => { const d = t.map((_, g) => t[KAPinv[g]]); const m = Math.min(...d); return d.map(v => v - m); };
const imT2 = types.map(t => idx(KactInv(t)));
const exitsT2 = imT2.filter(x => x < 0).length;
ok(`Q5 the C-twist does not act on the pool: kappa-reindex exits ${exitsT}/${n}, inverse ${exitsT2}/${n} — the twist is between-worlds, not a pool involution`,
   exitsT === n && exitsT2 === n);

/* ---------- Q6: the rational locus ---------- */
const fixNI = new Set(); for (let i = 0; i < n; i++) if (imNI[i] === i) fixNI.add(i);
ok(`Q6 the rational locus of the descent: Fix(-I) = ${fixNI.size} = the ego-core — the descended object's rational points ARE the self`,
   fixNI.size === 48);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
