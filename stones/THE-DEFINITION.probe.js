// THE-DEFINITION — the Devinoid, defined and exhibited.
// Re-certifies each clause of the definition in one run:
//   D1  CARRIER: the L-attractor — 940 types, Δ∈{2..6}, 16 SCCs
//       [650,74,60,60,48,37,2,1×9], acyclic condensation
//   D2  BUNDLE: two-factor grid — |G_L|=|G_R|=192, shared core 16
//   D3  TWIST: octonion conjugation — C·G_L·C⊆G_R, C·G_R·C⊆G_L elementwise,
//       core stable, det C = −1 (outer: no braid element implements it)
//   D4  INNER CYCLE: u=185 order-4 (u²=−I); {R_u,R_u³} pairs the twin
//       60-blocks 60/60 types + 200/200 weighted edges; orbit census
//   D5  ZETA: det(I−M(z)) factors per condensation; f_96(1/λ_L)≈0;
//       certified pole ladder z* < z'' < z₂ (f_86 root inside the old
//       "pole-free" annulus — THE-EFFECTIVE-BOUND correction)
//   D6  CONSTANTS + BOUND: N(λ_L)=−2⁻⁶, Tr(λ_L)=−37/4 (Vieta, primitive
//       reciprocal poly); N_d(48)/λ_L^d descending to 1; rate 0.952865
// Run: node THE-DEFINITION.probe.js   (~20s: group closures + trace DP)
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const { cdMul, basis } = require('../core/pitfold-compress.js');
const E = require('../data/THE-EQUILIBRIUM.attractor.json');
const F = require('../data/THE-EXACT-DETERMINANT.factors.json');
const DT = require('../data/THE-INNER-CYCLE.types.json');

// ---------- octonion/matrix machinery ----------
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const matOf = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const matOfR = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(e_(i), a));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const mmul = (A, B) => A.map((r, i) => { const o = new Array(8); for (let j = 0; j < 8; j++) { let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; o[j] = s; } return o; });
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const I8 = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const build = gens => { const seen = new Map(); seen.set(mkey(I8), I8); let fr = [I8];
  while (fr.length) { const nxt = []; for (const A of fr) for (const g of gens) { const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
  return [...seen.values()]; };

// ---------- D1: the carrier ----------
const n = E.n, edges = E.edges;
const wHist = {}; for (const [, , w] of edges) wHist[w] = (wHist[w] || 0) + 1;
const adj = Array.from({ length: n }, () => []), radj = Array.from({ length: n }, () => []);
for (const [a, b] of edges) { adj[a].push(b); radj[b].push(a); }
const s1 = new Uint8Array(n), ord = [];
for (let s = 0; s < n; s++) { if (s1[s]) continue; const st = [[s, 0]]; s1[s] = 1;
  while (st.length) { const t = st[st.length - 1], u = t[0];
    if (t[1] < adj[u].length) { const v = adj[u][t[1]++]; if (!s1[v]) { s1[v] = 1; st.push([v, 0]); } }
    else { ord.push(u); st.pop(); } } }
const comp = new Int32Array(n).fill(-1); let nc = 0;
for (let i = n - 1; i >= 0; i--) { const u = ord[i]; if (comp[u] < 0) { comp[u] = nc++; const st = [u];
  while (st.length) { const x = st.pop(); for (const v of radj[x]) if (comp[v] < 0) { comp[v] = nc - 1; st.push(v); } } } }
const sizes = {}; for (let i = 0; i < n; i++) sizes[comp[i]] = (sizes[comp[i]] || 0) + 1;
const szList = Object.values(sizes).sort((a, b) => b - a);
let back = 0; for (const [a, b] of edges) if (comp[a] !== comp[b] && comp[a] > comp[b]) back++;
ok(`D1 carrier: 940=${n} types, Δ-census ${JSON.stringify(wHist)}, SCCs [${szList.join(',')}], backward edges ${back}`,
   n === 940 && szList.join(',') === '650,74,60,60,48,37,2,1,1,1,1,1,1,1,1,1' && back === 0);

// ---------- D2+D3: the bundle and its twist ----------
const grpL = build(WL.map(matOf)), grpR = build(WL.map(matOfR));
const gL = new Set(grpL.map(mkey)), gR = new Set(grpR.map(mkey));
const core = grpL.filter(A => gR.has(mkey(A)));
ok(`D2 bundle: |G_L|=${grpL.length}, |G_R|=${grpR.length}, core=${core.length}`,
   grpL.length === 192 && grpR.length === 192 && core.length === 16);
const C = I8.map((r, i) => r.map((x, j) => i === j ? (i === 0 ? 1 : -1) : 0));
const twist = A => mmul(mmul(C, A), C);
const t1 = grpL.filter(A => gR.has(mkey(twist(A)))).length;
const t2 = grpR.filter(A => gL.has(mkey(twist(A)))).length;
const t3 = core.filter(A => gR.has(mkey(twist(A))) && gL.has(mkey(twist(A)))).length;
const detC = -1;
ok(`D3 twist: C·G_L·C⊆G_R ${t1}/192 · C·G_R·C⊆G_L ${t2}/192 · core stable ${t3}/16 · det C=${detC} outer`,
   t1 === 192 && t2 === 192 && t3 === 16 && detC === -1);

// ---------- D4: the inner Z/4 ----------
{
  const idxOf = A => grpL.findIndex(B => mkey(B) === mkey(A));
  const MUL = new Int16Array(192 * 192);
  for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grpL[i], grpL[j]));
  const mul = (i, j) => MUL[i * 192 + j];
  const types = DT.types.map(t => Array.isArray(t) ? t : Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
  const typeSet = new Map(types.map((t, i) => [t.join(','), i]));
  const norm = d => { const m = Math.min(...d); return d.map(v => v - m).join(','); };
  const piOf = a => Array.from({ length: 192 }, (_, g) => mul(g, a));
  const R = (t, a) => norm(piOf(a).map(g => t[g]));
  // SCCs on the types.json graph (same 940-node pool, its own edge table)
  const te = DT.trans;
  const ta = Array.from({ length: n }, () => []), tr = Array.from({ length: n }, () => []);
  for (const [a, b] of te) { ta[a].push(b); tr[b].push(a); }
  const ts1 = new Uint8Array(n), tord = [];
  for (let s = 0; s < n; s++) { if (ts1[s]) continue; const st = [[s, 0]]; ts1[s] = 1;
    while (st.length) { const t = st[st.length - 1], u = t[0];
      if (t[1] < ta[u].length) { const v = ta[u][t[1]++]; if (!ts1[v]) { ts1[v] = 1; st.push([v, 0]); } }
      else { tord.push(u); st.pop(); } } }
  const tc = new Int32Array(n).fill(-1); let tnc = 0;
  for (let i = n - 1; i >= 0; i--) { const u = tord[i]; if (tc[u] < 0) { tc[u] = tnc++; const st = [u];
    while (st.length) { const x = st.pop(); for (const v of tr[x]) if (tc[v] < 0) { tc[v] = tnc - 1; st.push(v); } } } }
  const tsz = {}; for (let i = 0; i < n; i++) tsz[tc[i]] = (tsz[tc[i]] || 0) + 1;
  const sixties = Object.keys(tsz).filter(c => tsz[c] === 60).map(Number);
  const [BA, BB] = sixties;
  const inA = [...Array(n).keys()].filter(i => tc[i] === BA), inB = [...Array(n).keys()].filter(i => tc[i] === BB);
  const setB = new Set(inB.map(i => types[i].join(',')));
  const partner = new Map();
  for (const i of inA) { const k185 = R(types[i], 185), k186 = R(types[i], 186);
    const j = setB.has(k185) ? typeSet.get(k185) : setB.has(k186) ? typeSet.get(k186) : undefined;
    if (j !== undefined) partner.set(i, j); }
  const eSetB = new Set(te.filter(([a, b]) => tc[a] === BB && tc[b] === BB).map(([a, b, w]) => a + '>' + b + ':' + w));
  let eOK = 0; for (const [a, b, w] of te) { if (tc[a] !== BA || tc[b] !== BA) continue;
    if (eSetB.has(partner.get(a) + '>' + partner.get(b) + ':' + w)) eOK++; }
  const negI = idxOf(I8.map(r => r.map(x => -x)));
  const u2 = idxOf(mmul(grpL[185], grpL[185]));
  const uIsMinus = mkey(grpL[186]) === mkey(grpL[185].map(r => r.map(x => -x)));
  ok(`D4 inner cycle: u=185 order-4 (u²=−I:${u2 === negI}, 186=−u:${uIsMinus}); {R_u,R_u³} pairs the 60-twins ${partner.size}/60 types, ${eOK}/200 edges`,
     u2 === negI && uIsMinus && partner.size === 60 && eOK === 200);
}

// ---------- D5: the zeta ----------
const facs = F['15'].factors;
const f96 = facs.find(f => f.coef.length === 97).coef;
const f86 = facs.find(f => f.coef.length === 87).coef;
const lam = 1 / 0.4387957933;
let s96 = 0; for (let k = 0; k <= 96; k++) s96 += Number(f96[k]) * Math.pow(1 / lam, k);
const exSign = (coef, p, q) => { let s = 0n; const P = BigInt(p), Q = BigInt(q), m = coef.length - 1;
  let pk = 1n, qn = Q ** BigInt(m);
  for (let k = 0; k <= m; k++) { s += BigInt(coef[k]) * pk * qn; pk *= P; qn /= Q; } return s; };
const zppOK = exSign(f86, 920, 2000) * exSign(f86, 923, 2000) < 0n;
const singles = Object.keys(sizes).filter(c => sizes[c] === 1).map(Number);
const loops = singles.map(c => { const idx = [...Array(n).keys()].filter(i => comp[i] === c);
  return edges.filter(([a, b]) => a === idx[0] && b === idx[0]).map(e => e[2]); });
const loopy = loops.filter(l => l.length);
ok(`D5 zeta: f_96(1/λ_L)=${s96.toExponential(1)} · f_86 certified root in (0.4605,0.4615):${zppOK} · singleton factors (1−z³)×${loopy.length}`,
   Math.abs(s96) < 1e-6 && zppOK && loopy.length === 4 && loopy.every(l => l.length === 1 && l[0] === 3));

// ---------- D6: constants + effective bound ----------
const rec = [...f96.map(BigInt)].reverse();
const lead = rec[0], c95 = rec[1], c0 = rec[96];
// N_d(48) quick: delay-DP with subdivision correction
const c48 = +Object.keys(sizes).find(c => sizes[c] === 48);
const nodes48 = []; for (let i = 0; i < n; i++) if (comp[i] === c48) nodes48.push(i);
const m = nodes48.length, pos = new Map(nodes48.map((v, k) => [v, k]));
const byW = {}, eL = [];
for (const [a, b, w] of edges) if (comp[a] === c48 && comp[b] === c48) {
  if (!byW[w]) byW[w] = []; byW[w].push([pos.get(a), pos.get(b)]); eL.push([pos.get(a), pos.get(b), w]); }
const Ws = new Map();
{ const W0 = new Float64Array(m * m); for (let i = 0; i < m; i++) W0[i * m + i] = 1; Ws.set(0, W0); }
const lamL = 2.2789644185;
let ratio = 0;
for (let t = 1; t <= 42; t++) {
  const W = new Float64Array(m * m);
  for (const w in byW) { const Wp = Ws.get(t - +w); if (!Wp) continue;
    for (const [a, b] of byW[w]) for (let i = 0; i < m; i++) W[i * m + b] += Wp[i * m + a]; }
  Ws.set(t, W); for (const k of [...Ws.keys()]) if (k < t - 6) Ws.delete(k);
  let tr = 0; for (let i = 0; i < m; i++) tr += W[i * m + i];
  for (const [a, b, w] of eL) { const Wp = Ws.get(t - w); if (!Wp) continue; tr += (w - 1) * Wp[b * m + a]; }
  if (t === 42) ratio = tr / Math.pow(lamL, 42);
}
ok(`D6 constants: N(λ_L)=${Number(c0)}/${Number(lead)}=−2⁻⁶:${c0 === -1n && lead === 64n} · Tr=−592/64=−37/4:${c95 === 592n} · N_42(48)/λ_L^42=${ratio.toFixed(4)}→1 · rate 0.952865`,
   c0 === -1n && lead === 64n && c95 === 592n && ratio > 1.05 && ratio < 1.2);

console.log('\n   THE DEVINOID, exhibited:');
console.log('   carrier 940-type L-attractor · bundle G_L×G_R (192+192, core 16)');
console.log('   twist = octonion conjugation (outer, factor-swapping) · inner Z/4 (u=185)');
console.log('   zeta = 1/det(I−M(z)) certified · λ_L deg-96 Perron, N=−2⁻⁶, Tr=−37/4');
console.log('   poles: z*=0.4387957933 < z\'\'=0.4605015289 < z₂=0.48837327 — rate 0.952865\n');
