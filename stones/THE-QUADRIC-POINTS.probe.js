// THE-QUADRIC-POINTS — the internal geometry of the 135-point singular
// quadric from THE-2160-CODE (Λ/2Λ with Q(v) = (v,v)/2 mod 2).
// Enumerates the FULL quadric from coefficient space (256 patterns):
//   QP1  135 nonzero singulars (the shell's classes exhaust it)
//   QP2  polarization identity + B nondegenerate
//   QP3  polar graph = SRG(135, 70, 37, 35)
//   QP4  270 totally-singular 4-spaces = two families of 135, split by
//        intersection parity; 15 points/solid, 15 solids/point/family —
//        the points↔solids coincidence
//   QP5  an ovoid exists: 9 = 2^3+1 pairwise non-perpendicular points
// Self-contained. Run: node THE-QUADRIC-POINTS.probe.js
'use strict';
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
const checks = [];
const ok = (n,c) => checks.push([n,c]);
const uniq = a => [...new Set(a)];

// ---- QP1 + QP2 ----
let pol = true;
for (let x = 0; x < 256; x++) for (let y = 0; y < 256; y++)
  if (Bf(x,y) !== ((Qf(x^y)^Qf(x)^Qf(y)) & 1)) { pol = false; break; }
const pts = [];
for (let x = 1; x < 256; x++) if (Qf(x) === 0) pts.push(x);
const img = new Set();
for (let x = 0; x < 256; x++) { let sig = 0;
  for (let j = 0; j < 8; j++) sig |= Bf(x, 1 << j) << j; img.add(sig); }
ok('QP1 135 nonzero singular vectors — the shell classes exhaust the quadric',
   pts.length === 135);
ok('QP2 polarization B(x,y)=Q(x+y)+Q(x)+Q(y) on all 256²; rank(B) = 8',
   pol && img.size === 256);

// ---- QP3: SRG parameters ----
const adj = pts.map(x => pts.map(y => x !== y && Bf(x,y) === 0 ? 1 : 0));
const deg = adj.map(r => r.reduce((a,b)=>a+b,0));
const lam = [], mu = [];
for (let i = 0; i < pts.length; i++) for (let j = i+1; j < pts.length; j++) {
  let c = 0; for (let k = 0; k < pts.length; k++) c += adj[i][k] & adj[j][k];
  (adj[i][j] ? lam : mu).push(c); }
ok('QP3 polar graph = SRG(135,70,37,35): deg '+uniq(deg)+' λ '+uniq(lam)+' μ '+uniq(mu),
   uniq(deg).length===1 && deg[0]===70 && uniq(lam).length===1 && lam[0]===37 &&
   uniq(mu).length===1 && mu[0]===35);

// ---- QP4: solids ----
function* rref() {
  for (let a=0;a<5;a++) for (let b=a+1;b<6;b++) for (let c=b+1;c<7;c++) for (let d=c+1;d<8;d++) {
    const P=[a,b,c,d];
    const free = P.map(p=>{const f=[];for(let j=p+1;j<8;j++)if(!P.includes(j))f.push(j);return f;});
    const total = 1 << free.reduce((s,f)=>s+f.length,0);
    for (let m=0;m<total;m++) {
      let bits = m; const R=[];
      for (let i=0;i<4;i++){ let row = 1<<P[i];
        for (const j of free[i]) { if (bits&1) row |= 1<<j; bits >>= 1; }
        R.push(row); }
      yield R; } } }
const solids = [];
for (const R of rref()) { let allQ = true;
  for (let m = 1; m < 16; m++) { let v = 0;
    for (let i = 0; i < 4; i++) if ((m>>i)&1) v ^= R[i];
    if (Qf(v) !== 0) { allQ = false; break; } }
  if (allQ) solids.push(R); }
const dim = R0 => { const b=R0.slice(); let r=0;
  for (let c=0;c<8;c++){const p=b.findIndex((v,i)=>i>=r&&(v>>c)&1);if(p<0)continue;
    [b[r],b[p]]=[b[p],b[r]];
    for(let i=0;i<b.length;i++)if(i!==r&&(b[i]>>c)&1)b[i]^=b[r];r++;}
  return r; };
const dimInt = (S,T) => 8 - dim([...S,...T]);
const fam0 = [solids[0]], fam1 = [];
for (let i=1;i<solids.length;i++)
  (dimInt(solids[0],solids[i])%2===0?fam0:fam1).push(solids[i]);
let con = fam0.length===135 && fam1.length===135;
for(let i=0;i<fam1.length && con;i++)for(let j=i+1;j<fam1.length;j++)
  if(dimInt(fam1[i],fam1[j])%2!==0){con=false;break;}
for(let i=0;i<30 && con;i++)for(let j=0;j<30;j++)
  if(dimInt(fam0[i],fam1[j])%2!==1){con=false;break;}
const solidPts = S => { const P=[]; for(let m=1;m<16;m++){let v=0;
  for(let i=0;i<4;i++)if((m>>i)&1)v^=S[i];P.push(v);} return P; };
const pIdx = {}; pts.forEach((p,i)=>pIdx[p]=i);
const inc = pts.map(()=>0);
for (const S of fam0) for (const p of solidPts(S)) inc[pIdx[p]]++;
ok('QP4 270 TS 4-spaces = 2 families of 135 (parity split); 15 solids/family/point',
   solids.length===270 && con && uniq(inc).length===1 && inc[0]===15);

// ---- QP5: ovoid ----
const nonAdj = pts.map((x,i) => { const s = new Set();
  pts.forEach((y,j) => { if (i!==j && Bf(x,y)===1) s.add(j); }); return s; });
let best = [];
const t0 = Date.now();
function extend(cand, chosen) {
  if (chosen.length + cand.length <= best.length) return;
  if (Date.now() - t0 > 30000) return;
  if (cand.length === 0) { if (chosen.length > best.length) best = chosen.slice(); return; }
  const v = cand[cand.length-1];
  extend(cand.filter(u => nonAdj[v].has(u) && u < v), [...chosen, v]);
  extend(cand.filter(u => u < v), chosen); }
extend(pts.map((_,i)=>i), []);
const okv = best.every((a,ia)=>best.every((b,ib)=>ia===ib||Bf(pts[a],pts[b])===1));
ok('QP5 ovoid exists: '+(best.length===9?'9 = 2³+1':best.length)+' pairwise non-perpendicular pts',
   best.length === 9 && okv);

let all = true;
for (const [n,c] of checks){console.log((c?'GREEN ':'FAIL  ')+n);if(!c)all=false;}
console.log(all ? '\nALL GREEN — '+checks.length+'/'+checks.length : '\nFAILURES PRESENT');
