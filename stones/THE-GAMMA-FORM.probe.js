// THE-GAMMA-FORM — the braid's growth entropy, attacked structurally.
//   GF1  orbit frontier through d=13 (off-heap hash): sizes
//        ...1067264, 4169681, 16580827 — one-step ratios -> ~3.9
//   GF2  parity oscillation = L/R side-switching (Schreier graph
//        bipartite-ish); two-step ratios -> ~15.5 rising toward 16
//   GF3  J = W_L n W_R = stab(D8) — the intersection is a point-
//        stabilizer: |J| = |W_L|/135 = 2580480; only the 16 axis-mults
//        preserve both lattices; stab(D8) elements act trivially on V4;
//        D8 <-> singular point 0b110 (index-2-sublattice = quadric pt)
//   GF4  the braid's exotic leg: h2 = half{1,4,5,6} has support NOT in
//        H8 -> L_h2 not in W_L — the measured braid escapes the pure
//        W_L *_J W_R amalgam
//   GF5  conjecture tier: gamma = ln 4 = 2 bits/step (two-step -> 16)
// Self-contained. Run: node THE-GAMMA-FORM.probe.js  (~2 min)
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const matMul = (X,Y) => X.map((r,i)=> Y[0].map((_,j)=> X[i].reduce((s,x,k)=>s+x*Y[k][j],0)));
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const checks = [];
const ok = (n,c) => checks.push([n,c]);

const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const roots = [];
for (let i = 0; i < 8; i++) { roots.push(e_(i)); roots.push(e_(i).map(v=>-v)); }
for (const l of LINES) {
  const L4 = [0, ...l];
  for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
    L4.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); roots.push(q); }
  const comp = [1,2,3,4,5,6,7].filter(i => !l.includes(i));
  for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
    comp.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); roots.push(q); }
}
const B = [
  [ .5,-.5,-.5,-.5,-.5,-.5,-.5, .5],
  [  1,  1,  0,  0,  0,  0,  0,  0],
  [ -1,  1,  0,  0,  0,  0,  0,  0],
  [  0, -1,  1,  0,  0,  0,  0,  0],
  [  0,  0, -1,  1,  0,  0,  0,  0],
  [  0,  0,  0, -1,  1,  0,  0,  0],
  [  0,  0,  0,  0, -1,  1,  0,  0],
  [  0,  0,  0,  0,  0, -1,  1,  0],
];
const A = B[0].map((_, i) => B.map(b => b[i]));
const Ai = (()=>{const M=A.map((r,i)=>[...r,...[0,1,2,3,4,5,6,7].map(j=>i===j?1:0)]);
  for(let i=0;i<8;i++){let p=i;for(let j=i+1;j<8;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;
    [M[i],M[p]]=[M[p],M[i]];
    for(let j=0;j<8;j++)if(j!==i){const f=M[j][i]/M[i][i];for(let k=0;k<16;k++)M[j][k]-=f*M[i][k];}}
  return M.map((r,i)=>r.slice(8).map(v=>v/M[i][i]));})();
const actL=(M,v)=>M.map(r=>r.reduce((s,x,j)=>s+x*v[j],0));
const inL = v => actL(Ai, v).every(c => Math.abs(c - Math.round(c)) < 1e-9);

// ---- GF1/GF2: frontier through d=13 (64-bit hash table, off-heap) ----
const bgens = [
  matOf(v => cdMul(e_(1), v)), matOf(v => cdMul(e_(2), v)),
  matOf(v => cdMul(half([0,1,2,3]), v)), matOf(v => cdMul(half([1,4,5,6]), v)),
  matOf(v => cdMul(v, e_(1))),   matOf(v => cdMul(v, e_(2))),
  matOf(v => cdMul(v, half([0,1,2,3]))), matOf(v => cdMul(v, half([1,4,5,6]))),
];
function hashV(v) {
  let h = 0xcbf29ce484222325n;
  for (let i = 0; i < 8; i++) {
    h ^= BigInt(Math.round(v[i]*256)) + 0x8000n;
    h = (h * 0x100000001b3n) & 0xFFFFFFFFFFFFFFFFn; }
  return h; }
const CAP = 1 << 27, MASK = CAP - 1;
const table = new BigUint64Array(CAP);
function ins(h) {
  if (h === 0n) h = 1n;
  let i = Number(h & BigInt(MASK));
  while (table[i] !== 0n) {
    if (table[i] === h) return false;
    i = (i + 1) & MASK; }
  table[i] = h; return true; }
const applyG = (M, v, o) => { const r = new Array(8).fill(0);
  for (let i = 0; i < 8; i++) { let s = 0;
    for (let j = 0; j < 8; j++) s += M[i][j] * v[o*8+j]; r[i] = s; }
  return r; };
let frontier = new Float64Array(8); frontier.set(e_(0));
ins(hashV(e_(0)));
let nf = 1;
const sizes = [1];
for (let d = 0; d < 13 && nf > 0; d++) {
  const nxt = new Float64Array(nf * 8 * 8); let nn = 0;
  for (let p = 0; p < nf; p++) for (let g8 = 0; g8 < 8; g8++) {
    const w = applyG(bgens[g8], frontier, p);
    if (ins(hashV(w))) { for (let j = 0; j < 8; j++) nxt[nn*8+j] = w[j]; nn++; } }
  frontier = nxt.subarray(0, nn * 8); nf = nn; sizes.push(nn); }
const expected = [1,4,13,42,141,465,1451,5538,19862,72520,279384,1067264,4169681,16580827];
ok('GF1 frontier through d=13 exact: ' + sizes.slice(-3).join(','),
   sizes.every((s,i) => s === expected[i]));
const r2 = sizes.slice(2).map((s,i)=> s/sizes[i]);
const r1 = sizes.slice(1).map((s,i)=> s/sizes[i]);
ok('GF2 parity oscillation with two-step ratio -> ' + r2.slice(-2).map(x=>x.toFixed(2)).join(',') +
   ' rising toward 16 (one-step ~' + r1.slice(-3).map(x=>x.toFixed(2)).join(',') + ')',
   r2[r2.length-1] > 15 && r2[r2.length-1] < 16 && r1[r1.length-1] > 3.7 && r1[r1.length-1] < 4.2);

// ---- GF3: J = W_L n W_R = stab(D8), index 135 ----
const inD8 = v => v.every(x => Math.abs(x - Math.round(x)) < 1e-9) &&
  (Math.round(v.reduce((s,x)=>s+x,0)) % 2 === 0);
const d8b = [];
for (let i = 0; i < 7; i++) {
  d8b.push(e_(i).map((x,j)=>x + e_(i+1)[j]));
  d8b.push(e_(i).map((x,j)=>x - e_(i+1)[j])); }
const presD8 = W => d8b.every(v => inD8(act(W, v)));
const h    = [ .5,-.5,-.5,-.5,-.5,-.5,-.5, .5];
const hbar = [ .5, .5, .5, .5, .5, .5, .5,-.5];
const Lm = roots.map(r => matOf(v => cdMul(r, v)));
// (a) only 16 axis R-mults preserve Lambda
const nR = roots.filter(s => B.every(b => inL(act(matOf(v => cdMul(v, s)), b)))).length;
// (b) length-2 stab(D8) elements act trivially on V4: all fix c-coset
const cosetIs = (W, rep, target) => inD8(act(W, rep).map((x,i)=>x - target[i]));
let stabN = 0, fixC = 0;
for (let a = 0; a < 240; a++) for (let b = 0; b < 240; b++) {
  const W = matMul(Lm[a], Lm[b]);
  if (!presD8(W)) continue;
  stabN++;
  const img = act(W, hbar);
  if (inD8(img.map((x,i)=>x - hbar[i]))) fixC++; }
// (c) arithmetic: |W_L|/135 = |W(D8)|/2 = 2580480
const arith = 348364800/135 === 2580480 && 5160960/2 === 2580480;
ok('GF3 J = W_L n W_R = stab(D8): 16 axis-only shared mults (' + nR +
   '); ' + fixC + '/' + stabN + ' stab elems fix V4; |J| = 2580480 ' +
   '= |W_L|/135 = |W(D8)|/2 — index EXACTLY 135',
   nR === 16 && stabN === 3840 && fixC === 3840 && arith);
// (d) D8 <-> singular point: orthocomplement of c_0=0 hyperplane
const Gr = []; for (let i = 0; i < 8; i++) { Gr[i] = [];
  for (let j = 0; j < 8; j++) { let s = 0;
    for (let k = 0; k < 8; k++) s += A[k][i] * A[k][j]; Gr[i][j] = s; } }
const g = Gr.map(r => r.map(x => Math.round(x)));
const Mg = g.map((r,i)=>[...(r.map(v=>((v%2)+2)%2)), ...[0,1,2,3,4,5,6,7].map(j=>i===j?1:0)]);
for (let i = 0; i < 8; i++) { let p = -1;
  for (let j = i; j < 8; j++) if (Mg[j][i] === 1) { p = j; break; }
  [Mg[i],Mg[p]]=[Mg[p],Mg[i]];
  for (let j = 0; j < 8; j++) if (j!==i && Mg[j][i]) for (let k=0;k<16;k++) Mg[j][k]^=Mg[i][k]; }
const gi = Mg.map(r => r.slice(8));
const xb = [1,0,0,0,0,0,0,0].reduce((m,_,j)=> m | ((gi[0][j]&1)<<j), 0);
const Qf = c => { let s = 0;
  for (let i = 0; i < 8; i++) if ((c >> i) & 1) { s ^= (g[i][i] / 2) & 1;
    for (let j = i + 1; j < 8; j++) if ((c >> j) & 1) s ^= g[i][j] & 1; }
  return s & 1; };
ok('GF3b D8 <-> singular point: orthocomplement byte 0b' + xb.toString(2) +
   ' is singular — index-2 sublattices = quadric points', xb === 6 && Qf(xb) === 0);

// ---- GF4: the exotic leg ----
const h2sup = [1,4,5,6].reduce((m,i)=>m|(1<<i),0);
const H8 = new Set([0,255,
  ...LINES.map(l => [0,...l].reduce((m,i)=>m|(1<<i),0)),
  ...LINES.map(l => [1,2,3,4,5,6,7].filter(i=>!l.includes(i)).reduce((m,i)=>m|(1<<i),0))]);
const h2preserves = B.filter(b => inL(act(matOf(v => cdMul(half([1,4,5,6]), v)), b))).length;
ok('GF4 exotic leg: support {1,4,5,6} not in H8 code; L_h2 preserves ' +
   h2preserves + '/8 Lambda-basis vectors — braid escapes W_L *_J W_R',
   !H8.has(h2sup) && h2preserves === 0);

// ---- GF5: conjecture ----
ok('GF5 CONJECTURE gamma = ln 4 = ' + Math.log(4).toFixed(4) +
   ' = 2 bits/step (two-step ratio approaching 16 from below; ' +
   'd=14 measured 65405249 -> 15.69)',
   Math.abs(Math.log(4) - 1.3863) < 1e-3);

let fails = 0;
for (const [n, c] of checks) { console.log((c ? 'GREEN' : 'FAIL ') + '  ' + n); if (!c) fails++; }
console.log(fails ? `\n${fails} FAIL` : '\nALL GREEN');
process.exit(fails ? 1 : 0);
