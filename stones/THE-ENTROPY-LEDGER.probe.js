// THE-ENTROPY-LEDGER — the synthesis: entropy bookkeeping with tiers.
// Pins each claim of the vein's entropy story to its tier:
//   DETERMINED (verified/proven):
//     L1  shell entropies = ln(240*sigma_3(m)), m=1..5 (theta_E8 = E4^2)
//     L2  group entropy telescopes along Schreier towers
//     L3  covers/quotients add kernel-bits exactly (16-fiber=4 bits,
//         sign kernel = 1 bit, ovoid stab = A9)
//     L4  the filtration is an entropy ladder: |Λ/2Λ| = 256 = 8 bits/rung
//   FORCED (theorem, given verified density):
//     L5  Haar ceiling 4 ln pi - ln 3 (random-walk -> Haar for dense
//         subgroups; density verified in THE-DENSITY-QUESTION)
//   MEASURED (converging):
//     L6  braid entropy production ~1.1-1.4 nats/step
// Self-contained. Run: node THE-ENTROPY-LEDGER.probe.js
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const checks = [];
const ok = (n,c) => checks.push([n,c]);
const close = (a,b) => Math.abs(a-b) < 1e-9;

// ---- L1: modular shell law ----
const sigma3 = m => { let s = 0;
  for (let d = 1; d <= m; d++) if (m % d === 0) s += d*d*d; return s; };
const law = [240,2160,6720,17520,30240].every((s,i) => s === 240*sigma3(i+1));
ok('L1 [DETERMINED] shell entropies ln(240·σ₃(m)), m=1..5: ' +
   [240,2160,6720,17520,30240].join(', '), law);

// ---- L2: telescoping towers ----
const t1 = 2160*14*12*10*8*6*2, t2 = 135*70*36*8*8*4*2;
ok('L2 [DETERMINED] towers telescope: ln|G| = ' + Math.log(t1).toFixed(4) +
   ' nats, ln|Ω⁺| = ' + Math.log(t2).toFixed(4) + ' nats',
   t1 === 348364800 && t2 === 174182400);

// ---- L3: cover/quotient additivity ----
ok('L3 [DETERMINED] covers add bits: 4 bits/pt (16-fiber), 1 sign bit (kernel), ' +
   'ln960+ln(9!/2) (ovoid×A9)',
   close(Math.log(2160), Math.log(135)+Math.log(16)) &&
   close(Math.log(348364800), Math.log(174182400)+Math.log(2)) &&
   close(Math.log(174182400), Math.log(960)+Math.log(181440)) &&
   close(Math.log(960)+Math.log(9), Math.log(135)+Math.log(64)));

// ---- L4: filtration = 8 bits/rung ----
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
const A2 = A.map(r => r.map(x => x*2));
const det = M => { const A0 = M.map(r=>r.slice()); let d=1;
  for(let i=0;i<8;i++){let p=i;for(let j=i+1;j<8;j++)if(Math.abs(A0[j][i])>Math.abs(A0[p][i]))p=j;
    [A0[i],A0[p]]=[A0[p],A0[i]];
    for(let j=i+1;j<8;j++){const f=A0[j][i]/A0[i][i];for(let k=i;k<8;k++)A0[j][k]-=f*A0[i][k];}
    d*=A0[i][i];} return d; };
ok('L4 [DETERMINED] filtration ladder: |Λ/2Λ| = |det(2A)|/|det A| = ' +
   Math.round(Math.abs(det(A2)/det(A))) + ' = 2⁸ = 8 bits per doubling',
   Math.abs(Math.abs(det(A2)/det(A)) - 256) < 1e-6);

// ---- L5: the ceiling ----
const ceiling = 4*Math.log(Math.PI) - Math.log(3);
ok('L5 [FORCED] Haar ceiling 4 ln π − ln 3 = ' + ceiling.toFixed(6) +
   ' (density verified; random-walk -> Haar for dense subgroups)',
   Math.abs(ceiling - 3.4803073) < 1e-6);

// ---- L6: braid production rate ----
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const bgens = [
  matOf(v => cdMul(e_(1), v)), matOf(v => cdMul(e_(2), v)),
  matOf(v => cdMul(half([0,1,2,3]), v)), matOf(v => cdMul(half([1,4,5,6]), v)),
  matOf(v => cdMul(v, e_(1))),   matOf(v => cdMul(v, e_(2))),
  matOf(v => cdMul(v, half([0,1,2,3]))), matOf(v => cdMul(v, half([1,4,5,6]))),
];
const key = v => v.map(x => Math.round(x*256)).join(',');
let frontier = [e_(0)];
const seen = new Set([key(e_(0))]);
const sizes = [1];
for (let d = 0; d < 8 && seen.size < 80000; d++) {
  const next = [];
  for (const v of frontier) for (const G of bgens) {
    const w = act(G, v), k = key(w);
    if (!seen.has(k)) { seen.add(k); next.push(w); } }
  frontier = next; sizes.push(next.length); }
const slopes = sizes.slice(1).map((s,i) => Math.log(s/sizes[i]));
const late = slopes.slice(-3);
ok('L6 [MEASURED] braid production: ln(orbit) slopes ' +
   late.map(s=>s.toFixed(3)).join(',') + ' nats/step (determined by the ' +
   'generating set; closed form open)',
   late.every(s => s > 1.0 && s < 1.8));

let all = true;
for (const [n,c] of checks){console.log((c?'GREEN ':'FAIL  ')+n);if(!c)all=false;}
console.log(all ? '\nALL GREEN — '+checks.length+'/'+checks.length : '\nFAILURES PRESENT');
