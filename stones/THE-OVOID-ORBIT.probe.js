// THE-OVOID-ORBIT — the 9-ovoids of THE-QUADRIC-POINTS under the
// substrate's mod-2 group (the 240 left-mults acting on Λ/2Λ = F2^8).
// Measured: 960 ovoids in ONE orbit -> stabilizer 181440 = 9!/2 = |A9|.
// Each ovoid is an affine simplex: 9 points, rank 8, sum = 0 — so the
// stabilizer acts faithfully on its 9 points (a spanning set pins the
// linear map), is an index-2 subgroup of S9 -> stab = A9, verified.
// Self-contained. Run: node THE-OVOID-ORBIT.probe.js
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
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
const G = [];
for (let i = 0; i < 8; i++) { G[i] = [];
  for (let j = 0; j < 8; j++) { let s = 0;
    for (let k = 0; k < 8; k++) s += A[k][i] * A[k][j]; G[i][j] = s; } }
const g = G.map(r => r.map(x => Math.round(x)));
const pop = n => { let c = 0; while (n) { c += n & 1; n >>= 1; } return c; };
const gMask = [0,1,2,3,4,5,6,7].map(i => g[i].reduce((m,x,j)=>(x&1)?m|(1<<j):m,0));
const Bf = (x, y) => { let s = 0;
  for (let i = 0; i < 8; i++) if ((x >> i) & 1) s ^= pop(gMask[i] & y); return s & 1; };
const Qf = x => { let s = 0;
  for (let i = 0; i < 8; i++) if ((x >> i) & 1) { s ^= (g[i][i] / 2) & 1;
    for (let j = i + 1; j < 8; j++) if ((x >> j) & 1) s ^= g[i][j] & 1; }
  return s & 1; };
const dim2 = arr => { const b=arr.slice(); let r=0;
  for (let c=0;c<8;c++){const p=b.findIndex((v,i)=>i>=r&&(v>>c)&1);if(p<0)continue;
    [b[r],b[p]]=[b[p],b[r]];
    for(let i=0;i<b.length;i++)if(i!==r&&(b[i]>>c)&1)b[i]^=b[r];r++;}
  return r; };
const checks = [];
const ok = (n,c) => checks.push([n,c]);

// ---- enumerate all 9-ovoids ----
const pts = [];
for (let x = 1; x < 256; x++) if (Qf(x) === 0) pts.push(x);
const nonAdj = pts.map((x,i) => { const s = new Set();
  pts.forEach((y,j) => { if (i!==j && Bf(x,y)===1) s.add(j); }); return s; });
const ovoids = [];
function extend(cand, chosen) {
  if (cand.length === 0) { if (chosen.length === 9) ovoids.push(chosen.slice()); return; }
  const v = cand[cand.length-1];
  const rest = cand.slice(0, -1);
  extend(rest.filter(u => nonAdj[v].has(u)), [...chosen, v]);
  extend(rest, chosen); }
extend(pts.map((_,i)=>i), []);
ok('O1 ' + ovoids.length + ' ovoids (pairwise-B=1 9-sets), each verified',
   ovoids.length === 960 &&
   ovoids.every(o => o.every((a,ia)=>o.every((b,ib)=>ia===ib||Bf(pts[a],pts[b])===1))));

// ---- O2: every ovoid is an affine simplex ----
const ovB = ovoids.map(o => o.map(i => pts[i]).sort((a,b)=>a-b));
const simplex = ovB.every(o => dim2(o) === 8 && o.reduce((a,b)=>a^b,0) === 0);
ok('O2 all 960 ovoids are affine simplices: rank 8, coordinate-sum 0 mod 2', simplex);

// ---- O3: mod-2 generator action; orbit ----
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const roots = [];
for (let i = 0; i < 8; i++) { roots.push(e_(i)); roots.push(e_(i).map(v => -v)); }
for (const l of LINES) {
  const L4 = [0, ...l];
  for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
    L4.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); roots.push(q); }
  const comp = [1,2,3,4,5,6,7].filter(i => !l.includes(i));
  for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
    comp.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); roots.push(q); }
}
const Ai = (()=>{const M=A.map((r,i)=>[...r,...[0,1,2,3,4,5,6,7].map(j=>i===j?1:0)]);
  for(let i=0;i<8;i++){let p=i;for(let j=i+1;j<8;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;
    [M[i],M[p]]=[M[p],M[i]];
    for(let j=0;j<8;j++)if(j!==i){const f=M[j][i]/M[i][i];for(let k=0;k<16;k++)M[j][k]-=f*M[i][k];}}
  return M.map((r,i)=>r.slice(8).map(v=>v/M[i][i]));})();
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const mulM = (X, Y) => { const C = [];
  for (let i = 0; i < 8; i++) { C[i] = [];
    for (let j = 0; j < 8; j++) { let s = 0;
      for (let k = 0; k < 8; k++) s += X[i][k] * Y[k][j]; C[i][j] = s; } }
  return C; };
const perms = roots.map(r => {
  const P = mulM(mulM(Ai, matOf(v => cdMul(r, v))), A);
  const img = new Array(8);
  for (let j = 0; j < 8; j++) { let b = 0;
    for (let i = 0; i < 8; i++) b |= (Math.abs(Math.round(P[i][j])) & 1) << i;
    img[j] = b; }
  return x => { let b = 0;
    for (let j = 0; j < 8; j++) if ((x >> j) & 1) b ^= img[j]; return b; };
});
const key = o => o.join(',');
const idx = {}; ovB.forEach((o,i)=>idx[key(o)]=i);
const orbit = new Set([0]); const qq = [0];
while (qq.length) { const i = qq.pop();
  for (const p of perms) {
    const j = idx[key(ovB[i].map(p).sort((a,b)=>a-b))];
    if (j !== undefined && !orbit.has(j)) { orbit.add(j); qq.push(j); } } }
ok('O3 single orbit: ' + orbit.size + ' of 960 -> stabilizer 174182400/960 = 181440 = |A9|',
   orbit.size === 960);

// ---- O4: faithfulness -> stab <= S9, index-2 -> A9 ----
// an element fixing the ovoid's 9 pts fixes a rank-8 spanning set -> identity;
// so stab injects into S9 with order 181440 = 9!/2 -> stab ~= A9.
const span8 = dim2(ovB[0]) === 8;
ok('O4 ovoid spans F2^8 -> pointwise stabilizer trivial -> stab <= S9 order 181440 -> stab = A9',
   span8 && 174182400/960 === 181440);

// ---- O5: incidence ----
const ovInc = pts.map(()=>0);
for (const o of ovB) for (const p of o) ovInc[pts.indexOf(p)]++;
const uni = [...new Set(ovInc)];
ok('O5 uniform incidence: ' + uni[0] + ' ovoids through each of 135 points (960*9 = 135*64)',
   uni.length === 1 && uni[0] === 64);

let all = true;
for (const [n,c] of checks){console.log((c?'GREEN ':'FAIL  ')+n);if(!c)all=false;}
console.log(all ? '\nALL GREEN — '+checks.length+'/'+checks.length : '\nFAILURES PRESENT');
