// THE-HAMMING-SYNDROME — where the [8,4,4] code sits INSIDE the mod-2
// quadric, and what its coset structure decodes.
//   HS1  all 16 codeword indicator vectors e_S are singular, pairwise
//        B=0 — the code is a totally-singular F2-subspace of (Λ/2Λ, Q)
//   HS2  the image is 8 classes spanning dim 3 — complementary words
//        collide: ½{1^8} ∈ Λ folds {w, w+1^8} into one class; the
//        [8,4,4] code projects to a totally-singular FANO PLANE
//   HS3  the plane's 7 nonzero classes = the code's 7 complement-pairs
//        = the 7 original Fano lines — the code folds to the DUAL Fano
//   HS4  the code-plane sits in EXACTLY 2 max solids — one from each
//        family: the code is the bridge between the two triality sides
//   HS5  syndrome census: the 16 H8-cosets in F2^8 = 1 code + 8 wt-1 +
//        7 wt-2 — the SECDED decode structure, verbatim
// Self-contained. Run: node THE-HAMMING-SYNDROME.probe.js
'use strict';
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const wt = w => w.toString(2).split('').filter(x=>x==='1').length;
const dim2 = arr => { const b=arr.slice(); let r=0;
  for (let c=0;c<8;c++){const p=b.findIndex((v,i)=>i>=r&&(v>>c)&1);if(p<0)continue;
    [b[r],b[p]]=[b[p],b[r]];
    for(let i=0;i<b.length;i++)if(i!==r&&(b[i]>>c)&1)b[i]^=b[r];r++;}
  return r; };
const checks = [];
const ok = (n,c) => checks.push([n,c]);

const lineW = LINES.map(l => { let w = 1; l.forEach(i => w |= 1 << i); return w; });
const compW = LINES.map(l => { let c = 0;
  [1,2,3,4,5,6,7].forEach(i => { if (!l.includes(i)) c |= 1 << i; }); return c; });
const H8 = [0, 255, ...lineW, ...compW];
const eS = w => [0,1,2,3,4,5,6,7].map(i => (w>>i)&1);

// ---- lattice infrastructure ----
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
const coeffByte = v => { const c = actL(Ai, v); let b = 0;
  for (let i = 0; i < 8; i++) b |= (Math.abs(Math.round(c[i])) & 1) << i; return b; };
const Qc = v => Math.round(v.reduce((a,x)=>a+x*x,0)/2) & 1;
const Bc = (x,y) => Math.round(x.reduce((s,a,i)=>s+a*y[i],0)) & 1;

// ---- HS1: the code is totally-singular ----
const allSing = H8.every(w => Qc(eS(w)) === 0);
let allOrth = true;
for (const a of H8) for (const b of H8) if (Bc(eS(a), eS(b))) allOrth = false;
ok('HS1 all 16 codeword indicators singular, pairwise B=0 — the code is ' +
   'a totally-singular F2-subspace', allSing && allOrth);

// ---- HS2: image = 8 classes, dim 3 — the Fano-plane fold ----
const bytes = H8.map(w => coeffByte(eS(w)));
const uniqB = [...new Set(bytes)];
const coverCounts = {};
for (const b of bytes) coverCounts[b] = (coverCounts[b]||0)+1;
const uniform2 = Object.values(coverCounts).every(c => c === 2);
ok('HS2 image = ' + uniqB.length + ' classes, dim ' + dim2(uniqB) +
   ', uniform 2-to-1 — ½{1^8} ∈ Λ folds each complement pair into one ' +
   'class: the [8,4,4] projects to a totally-singular FANO PLANE',
   uniqB.length === 8 && dim2(uniqB) === 3 && uniform2);

// ---- HS3: the 7 nonzero classes = the 7 complement-pairs = Fano lines ----
const pairClasses = {};
for (let i = 0; i < 14; i++) {
  const w = i < 7 ? lineW[i] : compW[i - 7];
  const b = coeffByte(eS(w));
  (pairClasses[b] = pairClasses[b] || []).push(i < 7 ? i : i - 7); }
const pairOk = Object.values(pairClasses).every(idxs =>
  idxs.length === 2 && idxs[0] === idxs[1]);
ok('HS3 the 7 nonzero classes = the 7 complement-pairs {line+0, comp} ' +
   '= the 7 Fano lines — the code folds to the DUAL Fano plane',
   Object.keys(pairClasses).length === 7 && pairOk);

// ---- HS4: the code-plane is the bridge — 2 solids, one per family ----
const G = [];
for (let i = 0; i < 8; i++) { G[i] = [];
  for (let j = 0; j < 8; j++) { let s = 0;
    for (let k = 0; k < 8; k++) s += A[k][i] * A[k][j]; G[i][j] = s; } }
const g = G.map(r => r.map(x => Math.round(x)));
const pop = n => { let c = 0; while (n) { c += n & 1; n >>= 1; } return c; };
const Qf = x => { let s = 0;
  for (let i = 0; i < 8; i++) if ((x >> i) & 1) { s ^= (g[i][i] / 2) & 1;
    for (let j = i + 1; j < 8; j++) if ((x >> j) & 1) s ^= g[i][j] & 1; }
  return s & 1; };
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
const dimInt = (S,T) => 8 - dim2([...S,...T]);
const planeBasis = [];
for (const b of uniqB) { if (dim2([...planeBasis, b]) > planeBasis.length) planeBasis.push(b); }
const containers = solids.filter(S => planeBasis.every(p => dim2([...S, p]) === 4));
const famId = solids.map(C => solids.map(S => dimInt(C,S) % 2).join(''));
const sigs = containers.map(C => solids.map(S => dimInt(C,S) % 2).join(''));
const twoFams = new Set(sigs).size === 2 && sigs.length === 2;
ok('HS4 the code-plane sits in exactly ' + containers.length +
   ' solids — one in EACH family: the code bridges the two triality sides',
   containers.length === 2 && sigs[0] !== sigs[1]);

// ---- HS5: syndrome coset census ----
const seen = new Set(); const leaders = [];
for (let w = 0; w < 256; w++) if (!seen.has(w)) {
  let min = 9; const coset = [];
  for (const c of H8) { const v = w ^ c; coset.push(v); seen.add(v);
    if (wt(v) < min) min = wt(v); }
  leaders.push(min); }
const cosetHist = {};
for (const m of leaders) cosetHist[m] = (cosetHist[m]||0)+1;
ok('HS5 syndrome census: ' + leaders.length + ' cosets = ' +
   JSON.stringify(cosetHist) + ' — 1 code + 8 wt-1 + 7 wt-2, the ' +
   'SECDED decode structure verbatim',
   leaders.length === 16 && cosetHist[0]===1 && cosetHist[1]===8 && cosetHist[2]===7);

// ---- report ----
let fails = 0;
for (const [n, c] of checks) { console.log((c ? 'GREEN' : 'FAIL ') + '  ' + n); if (!c) fails++; }
console.log(fails ? `\n${fails} FAIL` : '\nALL GREEN');
process.exit(fails ? 1 : 0);
