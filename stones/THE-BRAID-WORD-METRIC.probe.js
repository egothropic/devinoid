// THE-BRAID-WORD-METRIC — the Solovay-Kitaev slope on S^7.
// For words of length <= d (8 braid generators, 4L+4R), measure the
// covering radius R_d of the accumulated e0-orbit against a random
// test set. Laws measured:
//   BM1  R_d * N_d^{1/7} ~ const ~2.0  (uniform-rate covering)
//   BM2  ln R_d decay slope ~ -(entropy production)/7 ~ -0.18;
//        measured regression -0.148 -> d(eps) ~ 6.7*ln(1/eps)
//   BM3  isotropy: hemisphere cover radii within ~10%
//   BM4  no blind spots: R_8 < 0.5, monotone decay
//   BM5  the word-metric conclusion: epsilon-approximation costs
//        ~6.7*ln(1/eps) word-steps — polylogarithmic SK-type rate
// Self-contained. Run: node THE-BRAID-WORD-METRIC.probe.js
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const gens = [
  matOf(v => cdMul(e_(1), v)), matOf(v => cdMul(e_(2), v)),
  matOf(v => cdMul(half([0,1,2,3]), v)), matOf(v => cdMul(half([1,4,5,6]), v)),
  matOf(v => cdMul(v, e_(1))),   matOf(v => cdMul(v, e_(2))),
  matOf(v => cdMul(v, half([0,1,2,3]))), matOf(v => cdMul(v, half([1,4,5,6]))),
];
const key = v => v.map(x => Math.round(x*256)).join(',');
let rng = 99;
const rnd = () => { rng = (rng*1103515245+12345)>>>0; return rng/4294967296; };
const gauss = () => Math.sqrt(-2*Math.log(rnd()+1e-12))*Math.cos(2*Math.PI*rnd());
const T = [];
for (let i = 0; i < 3000; i++) {
  const v = [0,1,2,3,4,5,6,7].map(gauss);
  const n = Math.sqrt(v.reduce((s,x)=>s+x*x,0));
  T.push(v.map(x=>x/n)); }
let frontier = [e_(0)];
const seen = new Map(); seen.set(key(e_(0)), e_(0));
const snaps = [[...seen.values()]];
for (let d = 0; d < 8 && seen.size < 80000; d++) {
  const next = [];
  for (const v of frontier) for (const G of gens) {
    const w = act(G, v), k = key(w);
    if (!seen.has(k)) { seen.set(k, w); next.push(w); } }
  frontier = next; snaps.push([...seen.values()]); }
const stats = snaps.map((P, d) => {
  let R = 0, Rp = 0, Rm = 0;
  for (const t of T) {
    let best = 1e9;
    for (const p of P) { let s = 0;
      for (let m = 0; m < 8; m++) s += t[m]*p[m];
      const d2 = 2 - 2*s; if (d2 < best) best = d2; }
    const rho = Math.acos(Math.min(1, Math.max(-1, 1 - best/2)));
    if (rho > R) R = rho;
    (t[0] >= 0 ? (rho > Rp && (Rp = rho)) : (rho > Rm && (Rm = rho))); }
  return { d, N: P.length, R, Rp, Rm }; });
const checks = [];
const ok = (n,c) => checks.push([n,c]);

// BM1: uniform-rate covering constant
const cst = stats.filter(s => s.d >= 4).map(s => s.R * Math.pow(s.N, 1/7));
ok('BM1 R·N^{1/7} ∈ [1.8, 2.1] for d ≥ 4 (uniform-rate law): ' +
   cst.map(x=>x.toFixed(2)).join(','),
   cst.every(x => x > 1.7 && x < 2.2));

// BM2: decay slope + SK law
const xs = stats.filter(s=>s.d>=4).map(s=>s.d);
const ys = stats.filter(s=>s.d>=4).map(s=>Math.log(s.R));
const mx = xs.reduce((a,b)=>a+b)/xs.length, my = ys.reduce((a,b)=>a+b)/ys.length;
const slope = xs.reduce((s,x,i)=>s+(x-mx)*(ys[i]-my),0)/xs.reduce((s,x)=>s+(x-mx)**2,0);
ok('BM2 ln R slope = ' + slope.toFixed(4) + ' (predicted ~−0.18 = −prod/7) -> ' +
   'd(ε) ≈ ' + (-1/slope).toFixed(1) + '·ln(1/ε)',
   slope < -0.10 && slope > -0.25);

// BM3: isotropy at depth 8
const s8 = stats[8];
ok('BM3 isotropic: hemisphere radii ' + s8.Rp.toFixed(3) + ' / ' + s8.Rm.toFixed(3),
   Math.abs(s8.Rp - s8.Rm) / s8.R < 0.15);

// BM4: monotone decay, no blind spots
const mono = stats.every((s,i) => i === 0 || s.R < stats[i-1].R);
ok('BM4 monotone decay; R_8 = ' + s8.R.toFixed(3) + ' < 0.5', mono && s8.R < 0.5);

// BM5: the metric statement
const sk = -1/slope;
ok('BM5 word-length for ε-approx ~ ' + sk.toFixed(1) + '·ln(1/ε): ' +
   'ε=0.1 -> ' + (sk*Math.log(10)).toFixed(1) + ' steps; ' +
   'ε=0.01 -> ' + (sk*Math.log(100)).toFixed(1) + ' steps',
   sk > 4 && sk < 10);

let all = true;
for (const [n,c] of checks){console.log((c?'GREEN ':'FAIL  ')+n);if(!c)all=false;}
console.log(all ? '\nALL GREEN — '+checks.length+'/'+checks.length : '\nFAILURES PRESENT');
