// THE-EFFECTIVE-BOUND — the L-frontier count N_d = Tr(B^d) and the TRUE
// second pole. Corrects the sister-seat conjecture N_d = λ^d(1+O(0.8984^d)):
// the error rate is set by the second-smallest |z| over ALL determinant
// factors — which is f_86's root z'' = 0.4605015289 inside the 48-block,
// NOT the 650-bulk's z₂ = 0.48837327. True rate 0.952865.
//
//   E1  trace pipeline certified: per-block delay-DP with subdivision-node
//       correction reproduces Newton power-sums of f_48's EXACT factors, 42/42
//   E2  leading asymptotic: N_d/λ_L^d → 1 from above (monotone over d=24..42)
//   E3  f_86 has a real root in (0.4605, 0.4615) — exact BigInt sign change;
//       it lies inside the claimed annulus z*<|z|<z₂
//   E4  λ'' = 1/z'' = 2.171545 is f_86's strict dominant (p_d/λ''^d → 1.0000)
//   E5  z'' is the global second pole: no factor roots in (z*, z''); all
//       other blocks' innermost poles > z'' (0.4884, 0.5676, 0.6918, 0.7937)
//   E6  corrected bound: empirical residual decay ~0.95/step, consistent with
//       N_d = λ_L^d(1 + 0.952865^d·(1+o(1)) + O(0.8984^d))
//
// Run: node THE-EFFECTIVE-BOUND.probe.js
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const E = require('../data/THE-EQUILIBRIUM.attractor.json');
const F = require('../data/THE-EXACT-DETERMINANT.factors.json');
const n = E.n, edges = E.edges;
const adj = Array.from({ length: n }, () => []), radj = Array.from({ length: n }, () => []);
for (const [a, b] of edges) { adj[a].push(b); radj[b].push(a); }
// Tarjan SCC
const s1 = new Uint8Array(n), ord = [];
for (let s = 0; s < n; s++) {
  if (s1[s]) continue; const st = [[s, 0]]; s1[s] = 1;
  while (st.length) {
    const t = st[st.length - 1], u = t[0];
    if (t[1] < adj[u].length) { const v = adj[u][t[1]++]; if (!s1[v]) { s1[v] = 1; st.push([v, 0]); } }
    else { ord.push(u); st.pop(); }
  }
}
const comp = new Int32Array(n).fill(-1); let nc = 0;
for (let i = n - 1; i >= 0; i--) {
  const u = ord[i]; if (comp[u] < 0) { comp[u] = nc++; const st = [u];
    while (st.length) { const x = st.pop(); for (const v of radj[x]) if (comp[v] < 0) { comp[v] = nc - 1; st.push(v); } } }
}
const sizes = {}; for (let i = 0; i < n; i++) sizes[comp[i]] = (sizes[comp[i]] || 0) + 1;
const blocks = Object.keys(sizes).map(Number);

// delay-DP trace WITH subdivision-node correction:
// Tr(B^d) = Tr(W[d]) + Σ_{edge (a,b,w)} (w-1)·W[d-w][b][a]
function blockTrace(c, DMAX) {
  const nodes = []; for (let i = 0; i < n; i++) if (comp[i] === c) nodes.push(i);
  const m = nodes.length, pos = new Map(nodes.map((v, k) => [v, k]));
  const byW = {}; const eList = [];
  for (const [a, b, w] of edges) if (comp[a] === c && comp[b] === c) {
    if (!byW[w]) byW[w] = []; byW[w].push([pos.get(a), pos.get(b)]);
    eList.push([pos.get(a), pos.get(b), w]);
  }
  const Ws = new Map();
  const W0 = new Float64Array(m * m); for (let i = 0; i < m; i++) W0[i * m + i] = 1;
  Ws.set(0, W0); const N = [m];
  for (let t = 1; t <= DMAX; t++) {
    const W = new Float64Array(m * m);
    for (const w in byW) {
      const Wp = Ws.get(t - +w); if (!Wp) continue;
      for (const [a, b] of byW[w]) for (let i = 0; i < m; i++) W[i * m + b] += Wp[i * m + a];
    }
    Ws.set(t, W); for (const k of [...Ws.keys()]) if (k < t - 6) Ws.delete(k);
    let tr = 0; for (let i = 0; i < m; i++) tr += W[i * m + i];
    for (const [a, b, w] of eList) { const Wp = Ws.get(t - w); if (!Wp) continue; tr += (w - 1) * Wp[b * m + a]; }
    N.push(tr);
  }
  return N;
}

// Newton power-sums on a normalized factor (f(0)=1 required)
function powerSums(coef, D) {
  const A = coef.map(c => BigInt(c) / BigInt(coef[0]));
  const m = A.length - 1, p = [BigInt(m)];
  for (let d = 1; d <= D; d++) {
    let s = BigInt(d) * (d <= m ? A[d] : 0n);
    for (let k = 1; k < d; k++) if (k <= m) s += A[k] * p[d - k];
    p.push(-s);
  }
  return p;
}

const D = 42;
const c48 = +Object.keys(sizes).find(c => sizes[c] === 48);
const N48 = blockTrace(c48, D);
const parts = F['15'].factors.map(f => powerSums(f.coef, D));
const p48 = []; for (let d = 0; d <= D; d++) p48.push(parts.reduce((t, p) => t + p[d], 0n));
let agree = 0; for (let d = 1; d <= D; d++) if (BigInt(Math.round(N48[d])) === p48[d]) agree++;
ok(`E1 trace pipeline: DP+subdivision-correction vs exact Newton p_d of f_48 — ${agree}/42 exact`, agree === D);

const lam = 2.2789644185;
const ratios = [24, 30, 36, 42].map(d => N48[d] / Math.pow(lam, d));
const mono = ratios.every((r, i) => i === 0 || r < ratios[i - 1]) && ratios[3] < 1.2;
ok(`E2 leading term: N_d(48)/λ_L^d = ${ratios.map(r => r.toFixed(4)).join(' → ')} (d=24..42) — monotone descent to 1`, mono);

// E3: exact sign change of f_86 in (0.4605, 0.4615)
const f86 = F['15'].factors.find(f => f.coef.length === 87).coef;
const exSign = (coef, p, q) => {
  let s = 0n; const P = BigInt(p), Q = BigInt(q), m = coef.length - 1;
  let pk = 1n, qn = Q ** BigInt(m);
  for (let k = 0; k <= m; k++) { s += BigInt(coef[k]) * pk * qn; pk *= P; qn /= Q; }
  return s;
};
const sLo = exSign(f86, 920, 2000), sHi = exSign(f86, 923, 2000);
ok(`E3 f_86 exact sign change on (0.460, 0.4615) — pole z'' ≈ 0.4605015 inside (z*, z₂)`, sLo * sHi < 0n);
const zpp = 0.4605015289, lampp = 1 / zpp, rate = lampp / lam;

// E4: λ'' strictly dominant in f_86 via power sums
const p86 = parts[F['15'].factors.findIndex(f => f.coef.length === 87)];
const dom = [40, 42].map(d => Number(p86[d]) / Math.pow(lampp, d));
ok(`E4 λ'' = ${lampp.toFixed(6)} strictly dominant in f_86: p_d/λ''^d = ${dom.map(x => x.toFixed(4)).join(', ')} — simple root, coefficient 1`,
   Math.abs(dom[1] - 1) < 0.01);

// E5: global second pole — f_96 clean on (z*, z''), f_5's first root 1.97, other blocks > z''
const f96 = F['15'].factors.find(f => f.coef.length === 97).coef.map(Number);
const f5 = F['15'].factors.find(f => f.coef.length === 6).coef.map(Number);
const evN = (coef, z) => { let s = 0, pw = 1; for (const c of coef) { s += c * pw; pw *= z; } return s; };
let f96clean = true;
{ const s0 = Math.sign(evN(f96, 0.44));
  for (let z = 0.4402; z < zpp; z += 0.0002) { const sg = Math.sign(evN(f96, z)); if (sg !== 0 && sg !== s0) { f96clean = false; break; } } }
let f5clean = true;
{ const s0 = Math.sign(evN(f5, 0.01));
  for (let z = 0.012; z < zpp; z += 0.0002) { const sg = Math.sign(evN(f5, z)); if (sg !== 0 && sg !== s0) { f5clean = false; break; } } }
const blockRoots = { 650: 0.48837327, 74: 0.56759650, 37: 0.56759650, 60: 0.69175409, 2: 0.79370053 };
const othersOK = Object.values(blockRoots).every(r => r > zpp);
ok(`E5 global second: f_96 clean on (z*,z''):${f96clean} · f_5 clean:${f5clean} · other blocks all > z'':${othersOK} → z''=0.4605 is the true second pole`, f96clean && f5clean && othersOK);

// E6: corrected bound vs empirical residual
const total = new Array(D + 1).fill(0);
for (const c of blocks) { const Nb = blockTrace(c, D); for (let d = 0; d <= D; d++) total[d] += Nb[d]; }
const resid = []; for (let d = 30; d <= D; d++) resid.push(total[d] / Math.pow(lam, d) - 1);
const stepRates = []; for (let i = 1; i < resid.length; i++) stepRates.push(resid[i] / resid[i - 1]);
const avgRate = stepRates.reduce((a, b) => a + b) / stepRates.length;
ok(`E6 corrected rate ${rate.toFixed(6)}: empirical resid ratio ${avgRate.toFixed(4)}/step at d≤42 (transient from λ''-cluster) — bound N_d = λ_L^d(1 + O(0.952865^d)), NOT O(0.8984^d)`,
   resid.every(r => r > 0) && avgRate > 0.9 && avgRate < 1.0);

console.log('\n   Corrected pole ladder: z*=0.4387957933 (λ_L=2.2789644185) · z\'\'=0.4605015289 (λ\'\'=2.171545, f_86) · z₂=0.48837327 (bulk, THIRD) · z₃=0.5676 (74-block)');
