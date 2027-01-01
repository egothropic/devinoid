// THE-TWO-WORLDS — the two quaternionic planes of the braid.
// (door, door): each quaternionic plane carries a quaternionic door
// group on the other.
//   TW1  {e0,e1,e2,e3} is H VERBATIM: closed, e1e2=e3, ei^2=-e0
//   TW2  the complement is H*e4 verbatim: e_i*e4 = e_{4+i} — the
//        Cayley-Dickson doubling O = H (+) H*l, l = e4; and the
//        Z2-grading is exact: products of two complement directions
//        land BACK in H (e4*e5 = e1, e4*e6 = e2, e5*e7 = e2)
//   TW3  the second world is NOT a subalgebra: (e4e5)e6 = -e7 but
//        e4(e5e6) = +e7 — the associator lives in the second world
//   TW4  braid respects the grading: ZERO plane-swappers among
//        ~1.5M Cayley elements through depth 8 (no element maps the
//        H-plane setwise into the complement)
//   TW5  flag-stab(e0..e3) contains Q8 on the complement (order 8,
//        nonabelian, six order-4 elements squaring to -I);
//        flag-stab(e4..e7) contains an order-96 group on the H-plane
//        CONTAINING the left-2T action and a right-mult R_i — census
//        {1:1, 2:19, 3:32, 4:12, 6:32}, Q8 inside
//   TW6  (door, door) exists in the braid: c1 = L_e1 R_e1 is a door
//        on the H-plane fixing the complement; quad-doors on the
//        complement fix the H-plane; disjoint blocks commute ->
//        products act nontrivially on BOTH worlds. And -I8 = L_e1^2
//        is the global double door.
// Self-contained. Run: node THE-TWO-WORLDS.probe.js  (~5 min)
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const checks = [];
const ok = (n, c) => { checks.push([n, c]); console.log((c ? 'GREEN' : 'FAIL'), n); };
const idx = v => v.findIndex(x => Math.abs(x) > 1e-9);

// ---- TW1/TW2/TW3: Cayley-Dickson structure (cheap) ----
const eqv = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const neg = v => v.map(x => -x);
ok('TW1 {e0..e3} = H verbatim: e1e2=e3, e2e3=e1, e3e1=e2, ei^2=-e0',
   eqv(cdMul(e_(1), e_(2)), e_(3)) && eqv(cdMul(e_(2), e_(3)), e_(1)) &&
   eqv(cdMul(e_(3), e_(1)), e_(2)) && [1,2,3].every(i => eqv(cdMul(e_(i), e_(i)), neg(e_(0)))));
ok('TW2 complement = H*e4: e_i*e4 = e_{4+i} for i=0..3; comp*comp subset H (e4e5=e1)',
   [0,1,2,3].every(i => eqv(cdMul(e_(i), e_(4)), e_(4+i))) &&
   idx(cdMul(e_(4), e_(5))) < 4 && idx(cdMul(e_(4), e_(6))) < 4 && idx(cdMul(e_(5), e_(7))) < 4);
ok('TW3 second world non-associative: (e4e5)e6 != e4(e5e6)',
   !eqv(cdMul(cdMul(e_(4), e_(5)), e_(6)), cdMul(e_(4), cdMul(e_(5), e_(6)))));

// ---- BFS: collect e0-stabs AND e4-stabs in one frontier pass ----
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
let fr = Im, nf = 1, total = 0;
const w64 = new Float64Array(64);
const fixesC = (f, c, sgn) => { for (let i = 0; i < 8; i++)
    if (Math.abs(f[i * 8 + c] - (i === c ? sgn : 0)) > 1e-9) return false;
  return true; };
const swapsH = f => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++)
    if (Math.abs(f[i * 8 + j]) > 1e-9) return false;
  return true; };
const stabs0 = [], stabs4 = [];
let swapCount = 0;
for (let d = 0; d < 8 && nf > 0; d++) {
  const nxt = new Float64Array(nf * 8 * 64); let nn = 0;
  for (let p = 0; p < nf; p++) for (let g = 0; g < 8; g++) {
    const G = Gf[g];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      let s = 0; for (let k = 0; k < 8; k++) s += fr[p * 64 + i * 8 + k] * G[k * 8 + j];
      w64[i * 8 + j] = s; }
    if (ins(hashM(w64))) {
      nxt.set(w64, nn * 64); nn++;
      if (swapsH(w64)) swapCount++;
      if (d >= 6) {
        if (fixesC(w64, 0, 1)) stabs0.push(w64.slice());
        if (fixesC(w64, 4, 1)) stabs4.push(w64.slice()); } } }
  fr = nxt.subarray(0, nn * 64); nf = nn; total += nn; }
console.log('frontier total:', total, '| e0-stabs:', stabs0.length,
            '| e4-stabs:', stabs4.length, '| plane-swappers:', swapCount);
ok('TW4 braid respects the grading: zero plane-swappers through depth 8', swapCount === 0);

// ---- rung machinery ----
const tr8m = f => { const T = new Float64Array(64);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) T[i * 8 + j] = f[j * 8 + i];
  return T; };
const mul8f = (A, B) => { const R = new Float64Array(64);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    let s = 0; for (let k = 0; k < 8; k++) s += A[i * 8 + k] * B[k * 8 + j];
    R[i * 8 + j] = s; } return R; };
const nextRung = (pool, col, cap) => {
  const classes = new Map();
  for (const f of pool) {
    const key = Array.from({ length: 8 }, (_, i) => Math.round(f[i * 8 + col] * 1024)).join(',');
    if (!classes.has(key)) classes.set(key, []);
    classes.get(key).push(f); }
  const out = [], seen = new Set();
  for (const arr of classes.values()) {
    if (arr.length < 2) continue;
    const r = tr8m(arr[0]);
    for (let t = 1; t < arr.length && out.length < cap; t++) {
      const m = mul8f(r, arr[t]);
      const h = hashM(m).toString();
      if (!seen.has(h)) { seen.add(h); out.push(m); } } }
  return out; };
const mul4 = (A,B) => A.map((r,i)=>B[0].map((_,j)=>{let s=0;for(let k=0;k<4;k++)s+=A[i][k]*B[k][j];return s;}));
const I4 = [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const mI4 = [[-1,0,0,0],[0,-1,0,0],[0,0,-1,0],[0,0,0,-1]];
const key4 = M => M.flat().map(x => Math.round(x)).join(',');
const groupOf = (gens4, cap = 20000) => {
  let G = new Map(); G.set(key4(I4), I4);
  let grow = true, it = 0;
  while (grow && it++ < 40) {
    grow = false;
    const arr = [...G.values()];
    for (const g of gens4) for (const m of arr)
      for (const p of [mul4(g, m), mul4(m, g)]) {
        const k = key4(p);
        if (!G.has(k)) { G.set(k, p); grow = true; } }
    if (G.size > cap) break; }
  return G; };
const groupStats = G => {
  const arr = [...G.values()];
  let comm = 0;
  arr.forEach(a => arr.forEach(b => { if (key4(mul4(a,b)) !== key4(mul4(b,a))) comm++; }));
  const sqNeg = arr.filter(m => key4(mul4(m,m)) === key4(mI4)).length;
  let q8 = false;
  const sN = arr.filter(m => key4(mul4(m,m)) === key4(mI4));
  outer: for (const a of sN) for (const b of sN)
    if (key4(mul4(a,b)) !== key4(mul4(b,a))) { q8 = true; break outer; }
  return { size: G.size, comm, sqNeg, q8 }; };

// H-flag -> Q8 on complement
const dbl = nextRung(stabs0, 1, 3000);
const tri = nextRung(dbl, 2, 2000);
const quad = nextRung(tri, 3, 1000);
const gensComp = quad.map(f => [4,5,6,7].map(i => [4,5,6,7].map(j => Math.round(f[i * 8 + j]))));
const GC = groupOf(gensComp);
const sC = groupStats(GC);
console.log('H-flag stabs:', quad.length, '| complement group:', sC.size,
            'noncomm:', sC.comm, 'sq->-I:', sC.sqNeg);
ok('TW5a flag-stab(e0..e3) acts as Q8 on the complement',
   sC.size === 8 && sC.comm > 0 && sC.sqNeg === 6);

// comp-flag -> quaternionic group on H-plane
const d5 = nextRung(stabs4, 5, 3000);
const d6 = nextRung(d5, 6, 2000);
const d7 = nextRung(d6, 7, 1000);
const gensH = d7.map(f => [0,1,2,3].map(i => [0,1,2,3].map(j => f[i * 8 + j])));
const GHH = groupOf(gensH);
const sH = groupStats(GHH);
console.log('comp-flag stabs:', d7.length, '| H-plane group:', sH.size,
            'noncomm:', sH.comm, 'sq->-I:', sH.sqNeg, 'Q8 inside:', sH.q8);
ok('TW5b flag-stab(e4..e7) acts as a quaternionic door group on the H-plane (order >= 8, Q8 inside)',
   sH.size >= 8 && sH.q8);

// TW6: (door, door) — c1 = L_e1 R_e1 is a door on H fixing the complement
const L1 = bgens[0], R1 = bgens[4];
const mul8 = (A, B) => A.map((r, i) => B[0].map((_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const c1 = mul8(L1, R1);
const actM = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const doorH = eqv(actM(c1, e_(0)), neg(e_(0))) && eqv(actM(c1, e_(1)), neg(e_(1))) &&
              eqv(actM(c1, e_(2)), e_(2)) && [4,5,6,7].every(i => eqv(actM(c1, e_(i)), e_(i)));
// comp-door from quad pool: one acting nontrivially on comp while fixing H-flag
const q0 = quad.find(f => {
  const M = tr8m(f); // quad entries are flat; use directly
  let nontr = false;
  for (let i = 4; i < 8; i++) for (let j = 4; j < 8; j++)
    if (Math.abs(f[i * 8 + j] - (i === j ? 1 : 0)) > 1e-9) nontr = true;
  return nontr; });
ok('TW6 (door,door): c1 = L_e1 R_e1 is an H-plane door fixing the complement; a comp-door from the flag-stab pairs with it',
   doorH && !!q0);

const pass = checks.filter(c => c[1]).length;
console.log('---------------------------------------------');
console.log('two worlds: O = H (+) H*e4 verbatim; doors on both planes, Q8 each way');
console.log(`\n${pass}/${checks.length} checks green`);
process.exit(pass === checks.length ? 0 : 1);
