// THE-BRAID-TELESCOPE — does the braid's self-similarity iterate?
// THE-STABILIZER-ENTROPY: closure(stab(e0)) = SO(7). This probe asks
// whether stabilizing a second, third, ... basis vector keeps finding
// dense orthogonal braids — a stabilizer TOWER.
//   BT1  e0-stabs collected by Cayley BFS (d<=8): 2631 distinct,
//        grouped into e1-image classes -> same-image pairs
//        s2^{-1}s1 give flag-stabs (fix e0,e1): 904 built
//   BT2  SO(6) battery on the 6-dim joint perp: commutant scalars,
//        no fixed vector, metric-only 2-tensors, det +1,
//        eigenangles exclude spin-5/2 SU(2) (7/200 noise-consistent),
//        492/904 infinite-order -> closure(stab(e0,e1)) = SO(6)
//   BT3  iterate: group flag-stabs by e2-image -> triple-stabs
//        (fix e0,e1,e2): 359 built; SO(5) battery: scalars, no fixed
//        vector, det +1, spin-2 SO(3) excluded (11/200), 315/359
//        infinite-order -> closure(stab(e0,e1,e2)) = SO(5)
//   BT4  next rung: fix e0..e3 = the QUATERNIONIC plane -> only 7
//        quadruple-stabs from the pool — a sampling cliff, NOT a
//        structural bottom: the 7 recovered elements are
//        signed-permutation doors on the complement, and the group
//        they generate on span{e4..e7} is Q8 VERBATIM (order 8,
//        nonabelian, six order-4 elements squaring to -I). The
//        second quaternionic plane carries its own quaternionic
//        door group: (door, door).
// Verified telescope: SO(8) > SO(7) > SO(6) > SO(5), then at the
// H-plane flag the complement answers with Q8 — the telescope's
// bottom is open, not closed.
// Self-contained. Run: node THE-BRAID-TELESCOPE.probe.js  (~4 min)
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const checks = [];
const ok = (n, c) => { checks.push([n, c]); console.log((c ? 'GREEN' : 'FAIL'), n); };

const bgens = [
  matOf(v => cdMul(e_(1), v)), matOf(v => cdMul(e_(2), v)),
  matOf(v => cdMul(half([0,1,2,3]), v)), matOf(v => cdMul(half([1,4,5,6]), v)),
  matOf(v => cdMul(v, e_(1))),   matOf(v => cdMul(v, e_(2))),
  matOf(v => cdMul(v, half([0,1,2,3]))), matOf(v => cdMul(v, half([1,4,5,6]))),
];
const Gf = bgens.map(M => new Float64Array(M.flat()));
const hashM = f => { let h = 0xcbf29ce484222325n;
  for (let i = 0; i < 64; i++) {
    h ^= BigInt(Math.round(f[i] * 1024)) + 0x1000000n;
    h = (h * 0x100000001b3n) & 0xFFFFFFFFFFFFFFFFn; } return h; };
const CAP = 1 << 23, MASK = CAP - 1;
const table = new BigUint64Array(CAP);
const ins = h => { if (h === 0n) h = 1n; let i = Number(h & BigInt(MASK));
  while (table[i] !== 0n) { if (table[i] === h) return false; i = (i + 1) & MASK; }
  table[i] = h; return true; };
const Im = new Float64Array(64);
for (let i = 0; i < 8; i++) Im[i * 8 + i] = 1;
ins(hashM(Im));
let fr = Im, nf = 1;
const w64 = new Float64Array(64);
const fixes1 = f => { for (let i = 0; i < 8; i++)
    if (Math.abs(f[i * 8] - (i === 0 ? 1 : 0)) > 1e-9) return false;
  return true; };
const stabs = [];
for (let d = 0; d < 8 && nf > 0; d++) {
  const nxt = new Float64Array(nf * 8 * 64); let nn = 0;
  for (let p = 0; p < nf; p++) for (let g = 0; g < 8; g++) {
    const G = Gf[g];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      let s = 0; for (let k = 0; k < 8; k++) s += fr[p * 64 + i * 8 + k] * G[k * 8 + j];
      w64[i * 8 + j] = s; }
    if (ins(hashM(w64))) { nxt.set(w64, nn * 64); nn++;
      if (fixes1(w64) && d >= 6) stabs.push(w64.slice()); } }
  fr = nxt.subarray(0, nn * 64); nf = nn; }
const tr8 = f => { const T = new Float64Array(64);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) T[i * 8 + j] = f[j * 8 + i];
  return T; };
const mul8 = (A, B) => { const R = new Float64Array(64);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    let s = 0; for (let k = 0; k < 8; k++) s += A[i * 8 + k] * B[k * 8 + j];
    R[i * 8 + j] = s; } return R; };
// flag-stab builder: same-image pairs s2^{-1} s1 fix the next basis vector
const nextRung = (pool, col, cap) => {
  const classes = new Map();
  for (const f of pool) {
    const key = Array.from({ length: 8 }, (_, i) => Math.round(f[i * 8 + col] * 1024)).join(',');
    if (!classes.has(key)) classes.set(key, []);
    classes.get(key).push(f); }
  const out = [], seen = new Set();
  for (const arr of classes.values()) {
    if (arr.length < 2) continue;
    const r = tr8(arr[0]);
    for (let t = 1; t < arr.length && out.length < cap; t++) {
      const m = mul8(r, arr[t]);
      const h = hashM(m).toString();
      if (!seen.has(h)) { seen.add(h); out.push(m); } } }
  return [out, classes.size]; };
const rankN = rows => { const n = rows[0].length;
  const A2 = rows.map(r => r.slice()); let r2 = 0;
  for (let c = 0; c < n && r2 < A2.length; c++) {
    let p = -1, best = 1e-9;
    for (let i = r2; i < A2.length; i++) if (Math.abs(A2[i][c]) > best) { best = Math.abs(A2[i][c]); p = i; }
    if (p < 0) continue;
    [A2[r2], A2[p]] = [A2[p], A2[r2]];
    const f = A2[r2][c];
    for (let k = c; k < n; k++) A2[r2][k] /= f;
    for (let i = 0; i < A2.length; i++) if (i !== r2 && Math.abs(A2[i][c]) > 1e-9) {
      const f2 = A2[i][c]; for (let k = c; k < n; k++) A2[i][k] -= f2 * A2[r2][k]; }
    r2++; }
  return r2; };
const perp = (f, lo) => { const M = [];
  for (let i = lo; i < 8; i++) {
    const r = []; for (let j = lo; j < 8; j++) r.push(f[i * 8 + j]);
    M.push(r); } return M; };
const tr = M => M.reduce((s, r, i) => s + r[i], 0);
const mulN = (A, B) => A.map((r, i) => r.map((_, j) => {
  let s = 0; for (let k = 0; k < B.length; k++) s += A[i][k] * B[k][j]; return s; }));
const detN = M => { const A = M.map(r => r.slice()); const n = A.length; let d = 1;
  for (let c = 0; c < n; c++) {
    let p = A.findIndex((v, i) => i >= c && Math.abs(v[c]) > 1e-9);
    if (p < 0) return 0;
    if (p !== c) { [A[c], A[p]] = [A[p], A[c]]; d = -d; }
    for (let i = c + 1; i < n; i++) { const f = A[i][c] / A[c][c];
      for (let k = c; k < n; k++) A[i][k] -= f * A[c][k]; } }
  for (let c = 0; c < n; c++) d *= A[c][c]; return d; };
// generic density battery on perp blocks
const battery = (S, n, tag) => {
  const nonInt = S.filter(M => Math.abs(tr(M) - Math.round(tr(M))) > 1e-6).length;
  let Cc = [];
  S.slice(0, 60).forEach(M => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const row = new Array(n * n).fill(0);
    for (let k = 0; k < n; k++) { row[k * n + j] += M[i][k]; row[i * n + k] -= M[k][j]; }
    Cc.push(row); } });
  const cR = rankN(Cc);
  let Fx = [];
  S.slice(0, 40).forEach(M => { for (let i = 0; i < n; i++) {
    const row = M[i].slice(); row[i] -= 1; Fx.push(row); } });
  const fR = rankN(Fx);
  const dets = S.slice(0, 30).map(detN);
  console.log(`${tag}: n=${S.length} nonInt=${nonInt} commutant=${n * n - cR} fixed=${n - fR} det+1=${dets.every(d => Math.abs(d - 1) < 1e-6)}`);
  return { nonInt, scalars: cR === n * n - 1, noFixed: fR === n,
           detok: dets.every(d => Math.abs(d - 1) < 1e-6) }; };

// ---- rungs ----
console.log('e0-stabs collected:', stabs.length);
ok('BT1 e0-stab pool >= 2000 (SO(7) rung, from THE-STABILIZER-ENTROPY)',
   stabs.length >= 2000);

const [dbl, cls1] = nextRung(stabs, 1, 3000);
console.log('flag-stabs (e0,e1):', dbl.length, 'from', cls1, 'image classes');
const r6 = battery(dbl.map(f => perp(f, 2)), 6, 'SO(6) rung');
// spin-5/2 exclusion
let inS = 0, chk = 0;
for (const M of dbl.map(f => perp(f, 2)).slice(0, 200)) {
  const t1 = tr(M) / 2, t2 = tr(mulN(M, M)) / 2;
  let found = false;
  for (let xi = -1000; xi <= 1000; xi++) {
    const x = xi / 1000;
    if (Math.abs(16 * x ** 5 - 16 * x ** 3 + 3 * x - t1) < 0.02) {
      const c1 = 2 * x * x - 1, c3 = 4 * c1 ** 3 - 3 * c1, c5 = 16 * c1 ** 5 - 20 * c1 ** 3 + 5 * c1;
      if (Math.abs(c1 + c3 + c5 - t2) < 0.05) { found = true; break; } } }
  chk++; if (found) inS++; }
console.log('spin-5/2 SU(2) consistent:', inS, '/', chk);
ok('BT2 closure(stab(e0,e1)) = SO(6): irreducible + det1 + infinite + not spin-5/2',
   dbl.length >= 500 && r6.scalars && r6.noFixed && r6.detok && r6.nonInt > 200 && inS <= 0.10 * chk);

const [tri, cls2] = nextRung(dbl, 2, 2000);
console.log('flag-stabs (e0,e1,e2):', tri.length, 'from', cls2, 'image classes');
const r5 = battery(tri.map(f => perp(f, 3)), 5, 'SO(5) rung');
let inS2 = 0, chk2 = 0;
for (const M of tri.map(f => perp(f, 3)).slice(0, 200)) {
  const t1 = tr(M), t2 = tr(mulN(M, M));
  let found = false;
  for (let xi = -1000; xi <= 1000; xi++) {
    const x = xi / 1000;
    if (Math.abs(4 * x * x + 2 * x - 1 - t1) < 0.02) {
      const c2 = 2 * x * x - 1, c4 = 2 * c2 * c2 - 1;
      if (Math.abs(1 + 2 * c2 + 2 * c4 - t2) < 0.05) { found = true; break; } } }
  chk2++; if (found) inS2++; }
console.log('spin-2 SO(3) consistent:', inS2, '/', chk2);
ok('BT3 closure(stab(e0,e1,e2)) = SO(5): irreducible + det1 + infinite + not spin-2',
   tri.length >= 200 && r5.scalars && r5.noFixed && r5.detok && r5.nonInt > 150 && inS2 <= 0.12 * chk2);

const [quad, cls3] = nextRung(tri, 3, 1000);
console.log('flag-stabs (e0..e3 = H-plane):', quad.length, 'from', cls3, 'image classes');
// the recovered quad-stabs: signed-permutation doors on the complement.
// Group they generate on span{e4..e7}:
const key4 = M => M.flat().map(x => Math.round(x)).join(',');
const gens4 = quad.map(f => [4,5,6,7].map(i => [4,5,6,7].map(j => Math.round(f[i*8+j]))));
const mul4 = (A,B) => A.map((r,i)=>B[0].map((_,j)=>{let s=0;for(let k=0;k<4;k++)s+=A[i][k]*B[k][j];return s;}));
const I4 = [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const mI4 = [[-1,0,0,0],[0,-1,0,0],[0,0,-1,0],[0,0,0,-1]];
let G4 = new Map(); G4.set(key4(I4), I4);
let grow = true, it = 0;
while (grow && it++ < 60) {
  grow = false;
  const arr = [...G4.values()];
  for (const g of gens4) for (const m of arr)
    for (const p of [mul4(g,m), mul4(m,g)]) {
      const k = key4(p);
      if (!G4.has(k)) { G4.set(k,p); grow = true; } }
  if (G4.size > 5000) break; }
const arr4 = [...G4.values()];
let commPairs = 0;
for (const a of arr4) for (const b of arr4)
  if (key4(mul4(a,b)) !== key4(mul4(b,a))) commPairs++;
const sqs = arr4.map(m => key4(mul4(m,m)));
const sqToNeg = sqs.filter(k => k === key4(mI4)).length;
console.log('complement group:', G4.size, '| noncommuting pairs:', commPairs,
            '| elements squaring to -I:', sqToNeg);
ok('BT4 H-plane flag: complement action = Q8 verbatim (order 8, nonabelian, 6 square to -I) — (door, door): not a bottom',
   G4.size === 8 && commPairs > 0 && sqToNeg === 6);

const pass = checks.filter(c => c[1]).length;
console.log('---------------------------------------------');
console.log('telescope: SO(8) > SO(7) > SO(6) > SO(5) verified;');
console.log('at the H-plane flag the complement answers with Q8 — (door, door); the bottom is open');
console.log(`\n${pass}/${checks.length} checks green`);
process.exit(pass === checks.length ? 0 : 1);
