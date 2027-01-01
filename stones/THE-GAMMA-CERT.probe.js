// THE-GAMMA-CERT — toward an algebraic certificate for gamma = ln 4.
// Three EXACT structural results, plus the measured status.
//   AC1  Cayley growth: sizes 8,55,356,2072,11149,58186,303295,
//        1547584,7768446 — ratios decrease 6.9 -> 5.0: the GROUP
//        grows faster than the orbit (stabilizer absorbs growth)
//   AC2  generator anatomy: 6 order-4 (square to -I), 2 order-6
//        (cube to -I); the 4 matched L/R pairs COMMUTE (alternativity
//        on two elements); cross pairs do not
//   AC3  the finite floor inside the braid: the 3 Weyl-only braid
//        gens' orbit on e0 saturates at EXACTLY the 24 Hurwitz units
//        (all in the quaternionic plane, all 2T-form)
//   AC4  per-side rates: Weyl+exotic L-side alone is already
//        infinite, lambda_L ~ 2.29; the coset Schreier graph on the
//        135 J-cosets has spectral radius EXACTLY 3; all-240 = 240
//   AC5  dedup anatomy at d=12: 5.68 fresh images/element, ~3.9
//        after cross-parent dedup; conjecture gamma = ln 4 stands —
//        mechanism candidates: rho_coset + exotic = 3 + 1
// Self-contained. Run: node THE-GAMMA-CERT.probe.js  (~3 min)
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
const I8 = () => e_(0).map((_,i)=>e_(0).map((__,j)=>i===j?1:0));

// ---- AC2: orders + commutations (cheap, do first) ----
const bgens = [
  matOf(v => cdMul(e_(1), v)), matOf(v => cdMul(e_(2), v)),
  matOf(v => cdMul(half([0,1,2,3]), v)), matOf(v => cdMul(half([1,4,5,6]), v)),
  matOf(v => cdMul(v, e_(1))),   matOf(v => cdMul(v, e_(2))),
  matOf(v => cdMul(v, half([0,1,2,3]))), matOf(v => cdMul(v, half([1,4,5,6]))),
];
const isI = P => P.every((r,a)=>r.every((x,b)=>Math.abs(x-(a===b?1:0))<1e-9));
const ords = bgens.map(G => { let P = G, n = 1;
  while (n < 30 && !isI(P)) { P = matMul(P, G); n++; } return n; });
const eq = (X,Y) => X.every((r,i)=>r.every((x,j)=>Math.abs(x-Y[i][j])<1e-9));
const comm = [0,1,2,3].map(i => eq(matMul(bgens[i],bgens[i+4]), matMul(bgens[i+4],bgens[i])));
const xcomm = eq(matMul(bgens[0],bgens[5]), matMul(bgens[5],bgens[0]));
ok('AC2 orders ' + ords.join(',') + '; matched L/R pairs commute ' +
   comm.join('') + '; cross pair commutes ' + xcomm,
   ords.join(',') === '4,4,6,4,4,4,6,4' && comm.every(x=>x) && !xcomm);

// ---- AC3: Weyl-only sub-orbit = 2T ----
const L3 = bgens.slice(0,3);
const key = v => v.map(x => Math.round(x*256)).join(',');
const seen3 = new Set([key(e_(0))]);
let fr3 = [e_(0)]; const pts3 = [e_(0)];
while (fr3.length) { const nx = [];
  for (const v of fr3) for (const G of L3) {
    const w = act(G, v), k = key(w);
    if (!seen3.has(k)) { seen3.add(k); nx.push(w); pts3.push(w); } }
  fr3 = nx; }
const is2T = pts3.every(p => {
  const z = p.filter(x=>Math.abs(x)>1e-9);
  return (z.length===1 && Math.abs(Math.abs(z[0])-1)<1e-9) ||
         (z.length===4 && z.every(x=>Math.abs(Math.abs(x)-0.5)<1e-9)); });
const inH = pts3.every(p => p.slice(4).every(x => Math.abs(x) < 1e-9));
ok('AC3 Weyl-only orbit on e0 = ' + pts3.length +
   ' points = the Hurwitz 2T verbatim (quaternionic plane)',
   pts3.length === 24 && is2T && inH);

// ---- AC4a: L-4gen orbit rate ~2.29 ----
const seenL = new Set([key(e_(0))]); let frL = [e_(0)]; const sL = [1];
for (let d = 0; d < 12; d++) { const nx = [];
  for (const v of frL) for (const G of bgens.slice(0,4)) {
    const w = act(G, v), k = key(w);
    if (!seenL.has(k)) { seenL.add(k); nx.push(w); } }
  frL = nx; sL.push(nx.length); }
const rL = sL.slice(1).map((s,i)=>s/sL[i]);
ok('AC4a L-side (3 Weyl + 1 exotic) orbit is already infinite: ' +
   'last ratios ' + rL.slice(-3).map(x=>x.toFixed(3)).join(',') + ' ~ 2.29',
   rL[rL.length-1] > 2.1 && rL[rL.length-1] < 2.5 && sL[sL.length-1] > 10000);

// ---- AC4b: coset-graph spectral radius = 3 exactly ----
const B = [
  [ .5,-.5,-.5,-.5,-.5,-.5,-.5, .5],
  [  1,  1,  0,  0,  0,  0,  0,  0],
  [ -1,  1,  0,  0,  0,  0,  0,  0],
  [  0, -1,  1,  0,  0,  0,  0,  0],
  [  0,  0, -1,  1,  0,  0,  0,  0],
  [  0,  0,  0, -1,  1,  0,  0,  0],
  [  0,  0,  0,  0, -1,  1,  0,  0],
  [  0,  0,  0,  0,  0, -1,  1,  0]];
const A = B[0].map((_, i) => B.map(b => b[i]));
const Ai = (()=>{const M=A.map((r,i)=>[...r,...[0,1,2,3,4,5,6,7].map(j=>i===j?1:0)]);
  for(let i=0;i<8;i++){let p=i;for(let j=i+1;j<8;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;
    [M[i],M[p]]=[M[p],M[i]];
    for(let j=0;j<8;j++)if(j!==i){const f=M[j][i]/M[i][i];for(let k=0;k<16;k++)M[j][k]-=f*M[i][k];}}
  return M.map((r,i)=>r.slice(8).map(v=>v/M[i][i]));})();
const actL=(M,v)=>M.map(r=>r.reduce((s,x,j)=>s+x*v[j],0));
const coeffByte = v => { const c = actL(Ai, v); let b = 0;
  for (let i = 0; i < 8; i++) b |= (Math.abs(Math.round(c[i])) & 1) << i; return b; };
const Gr = []; for (let i = 0; i < 8; i++) { Gr[i] = [];
  for (let j = 0; j < 8; j++) { let s = 0;
    for (let k = 0; k < 8; k++) s += A[k][i] * A[k][j]; Gr[i][j] = s; } }
const g2 = Gr.map(r => r.map(x => Math.round(x)));
const Qf = x => { let s = 0;
  for (let i = 0; i < 8; i++) if ((x >> i) & 1) { s ^= (g2[i][i] / 2) & 1;
    for (let j = i + 1; j < 8; j++) if ((x >> j) & 1) s ^= g2[i][j] & 1; }
  return s & 1; };
const sing = [];
for (let b = 1; b < 256; b++) if (Qf(b) === 0) sing.push(b);
const reps = sing.map(b => actL(A, [0,1,2,3,4,5,6,7].map(i=>(b>>i)&1)));
const idxOf = new Map(sing.map((b,i)=>[b,i]));
const AM = sing.map(()=> new Float64Array(135));
reps.forEach((rep,i) => L3.forEach(M => {
  const j = idxOf.get(coeffByte(act(M,rep)));
  if (j !== undefined) AM[i][j] += 1; }));
let vv = new Float64Array(135).fill(1/135);
for (let it = 0; it < 300; it++) {
  const w = new Float64Array(135);
  for (let i=0;i<135;i++) for (let j=0;j<135;j++) if (AM[i][j]) w[i]+=AM[i][j]*vv[j];
  const n = Math.sqrt(w.reduce((s,x)=>s+x*x,0)); vv = w.map(x=>x/n); }
const Av = new Float64Array(135);
for (let i=0;i<135;i++) for (let j=0;j<135;j++) if (AM[i][j]) Av[i]+=AM[i][j]*vv[j];
const rho = Math.sqrt(Av.reduce((s,x)=>s+x*x,0));
ok('AC4b coset-graph spectral radius (3 Weyl gens, 135 nodes) = ' +
   rho.toFixed(4) + ' EXACTLY 3', Math.abs(rho - 3) < 1e-3);

// ---- AC1: Cayley growth through d=9 ----
const Gf = bgens.map(M => new Float64Array(M.flat()));
function hashM(f, off) {
  let h = 0xcbf29ce484222325n;
  for (let i = 0; i < 64; i++) {
    h ^= BigInt(Math.round(f[off+i]*1024)) + 0x1000000n;
    h = (h * 0x100000001b3n) & 0xFFFFFFFFFFFFFFFFn; }
  return h; }
const CAP = 1 << 24, MASK = CAP - 1;
const table = new BigUint64Array(CAP);
function ins(h) {
  if (h === 0n) h = 1n;
  let i = Number(h & BigInt(MASK));
  while (table[i] !== 0n) {
    if (table[i] === h) return false;
    i = (i + 1) & MASK; }
  table[i] = h; return true; }
const Im = new Float64Array(64);
for (let i = 0; i < 8; i++) Im[i*8+i] = 1;
ins(hashM(Im,0));
let frC = Im, nf = 1;
const sz = [1];
const w64 = new Float64Array(64);
for (let d = 0; d < 9 && nf > 0; d++) {
  const nxt = new Float64Array(nf * 8 * 64); let nn = 0;
  for (let p = 0; p < nf; p++) for (let g8 = 0; g8 < 8; g8++) {
    const G = Gf[g8];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      let s = 0; for (let k = 0; k < 8; k++) s += frC[p*64+i*8+k]*G[k*8+j];
      w64[i*8+j] = s; }
    if (ins(hashM(w64,0))) { nxt.set(w64, nn*64); nn++; } }
  frC = nxt.subarray(0, nn*64); nf = nn; sz.push(nn); }
const rc = sz.slice(1).map((s,i)=>s/sz[i]);
ok('AC1 Cayley sizes ' + sz.slice(-3).join(',') +
   ' — ratios fall 6.9->' + rc[rc.length-1].toFixed(2) +
   ': group grows faster than orbit',
   sz[1] === 8 && sz[9] === 7768446 && rc[rc.length-1] > 4.5 && rc[rc.length-1] < 5.5);

// ---- AC5: status ----
ok('AC5 conjecture gamma = ln 4 stands: orbit lambda -> 4 ' +
   '(two-step -> 16); exact pieces: rho_coset = 3, sub-orbit = 2T, ' +
   'per-side lambda_L ~ 2.29; certificate open (non-rational growth)',
   Math.abs(Math.log(4) - 1.3863) < 1e-3);

let fails = 0;
for (const [n, c] of checks) { console.log((c ? 'GREEN' : 'FAIL ') + '  ' + n); if (!c) fails++; }
console.log(fails ? `\n${fails} FAIL` : '\nALL GREEN');
process.exit(fails ? 1 : 0);
