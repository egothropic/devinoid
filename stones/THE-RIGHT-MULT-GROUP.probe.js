// THE-RIGHT-MULT-GROUP — the conjugate Weyl copy.
// <R_s : s in 240 roots> where R_s : x -> x*s. By anti-automorphism
// <R_s> = C.<L_s>.C — a second W(E8)+ acting on the CONJUGATE lattice C.L.
// Measured: R-orbit of e0 = 2160 also, but a DIFFERENT shell — the two shells
// share exactly the 16 axis + 1120 half-int vectors; the quarter families are
// disjoint by parity (L-shell: sign product -1; R-shell: +1).
// Run: node THE-RIGHT-MULT-GROUP.probe.js
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const N = 3;
const e_ = a => basis(a, N);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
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
const vk = v => v.map(x => Math.abs(x) < 1e-9 ? '0' : (x * 8).toFixed(2)).join(',');
const orbOnly = (gens, p) => {
  let orbit = new Map([[vk(p), p]]), fr = [p];
  for (let d = 1; d <= 14 && fr.length; d++) { const nx = [];
    for (const v of fr) for (const g of gens) {
      const w = act(g, v), k = vk(w);
      if (!orbit.has(k)) { orbit.set(k, w); nx.push(w); } } fr = nx; }
  return orbit; };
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
const makeInv = Bs => {
  const Ax = Bs[0].map((_, i) => Bs.map(b => b[i]));
  const M = Ax.map((r, i) => [...r, ...[0,1,2,3,4,5,6,7].map(j => i === j ? 1 : 0)]);
  for (let i = 0; i < 8; i++) { let p = i;
    for (let j = i + 1; j < 8; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
    [M[i], M[p]] = [M[p], M[i]];
    for (let j = 0; j < 8; j++) if (j !== i) { const f = M[j][i] / M[i][i];
      for (let k = 0; k < 16; k++) M[j][k] -= f * M[i][k]; } }
  return M.map((r, i) => r.slice(8).map(v => v / M[i][i])); };
const LR = roots.map(q => matOf(x => cdMul(q, x)));
const RR = roots.map(q => matOf(x => cdMul(x, q)));
const oL = orbOnly(LR, e_(0));
const oR = orbOnly(RR, e_(0));
const type = v => { const nz = v.filter(x => x !== 0).length;
  return nz === 1 ? 'a' : nz === 4 ? 'h' : 'q'; };
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok });
  console.log(`${ok ? 'GREEN' : 'FAIL '} ${name} — ${detail}`); };

// R1: the right-mult orbit is also a 2160-shell
check('R1 |R-orbit(e0)| = 2160', oR.size === 2160, `|R-orbit| = ${oR.size}`);

// R2: the two shells share exactly axis + half families (1136)
{
  const ic = { a: 0, h: 0, q: 0 };
  for (const [k, v] of oL) if (oR.has(k)) ic[type(v)]++;
  check('R2 L∩R shells share exactly 16 axis + 1120 half (quarters disjoint)',
    ic.a === 16 && ic.h === 1120 && ic.q === 0, JSON.stringify(ic));
}

// R3: the R-shell's quarter family carries the OPPOSITE parity (+1 vs -1)
{
  const rq = [...oR.values()].filter(v => v.every(x => x !== 0));
  const lq = [...oL.values()].filter(v => v.every(x => x !== 0));
  const rsp = new Set(rq.map(v => v.reduce((s, a) => s * Math.sign(a), 1)));
  const lsp = new Set(lq.map(v => v.reduce((s, a) => s * Math.sign(a), 1)));
  check('R3 quarter families split by parity: L=-1, R=+1',
    rq.length === 1024 && rsp.size === 1 && [...rsp][0] === 1 &&
    lsp.size === 1 && [...lsp][0] === -1,
    `L ${[...lsp]} vs R ${[...rsp]}`);
}

// R4: R_s preserves the conjugate lattice C*L (not L itself)
{
  const BC = B.map(b => [b[0], -b[1], -b[2], -b[3], -b[4], -b[5], -b[6], -b[7]]);
  const Ai = makeInv(BC), AiL = makeInv(B);
  const inCL = x => act(Ai, x).every(c => Math.abs(c - Math.round(c)) < 1e-8);
  const inL = x => act(AiL, x).every(c => Math.abs(c - Math.round(c)) < 1e-8);
  const okC = RR.every(g => BC.every(b => inCL(act(g, b))));
  const cntL = RR.reduce((s, g) => s + B.filter(b => inL(act(g, b))).length, 0);
  check('R4 R_s preserves C*L fully (1920/1920), only ~800/1920 of L',
    okC && cntL === 800, `C*L ${okC ? 'full' : 'partial'} · L ${cntL}/1920`);
}

// R5: the conjugated generator identity — R_s = C L_{s-bar} C (all 240)
{
  const mul = (A, B) => { const C = [];
    for (let i = 0; i < 8; i++) { C[i] = [];
      for (let j = 0; j < 8; j++) { let s = 0;
        for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; C[i][j] = s; } }
    return C; };
  const key = M => M.map(r => r.map(x => Math.abs(x) < 1e-9 ? '0' : x.toFixed(7)).join(',')).join(';');
  const C = matOf(x => [x[0], -x[1], -x[2], -x[3], -x[4], -x[5], -x[6], -x[7]]);
  const conj = q => [q[0], -q[1], -q[2], -q[3], -q[4], -q[5], -q[6], -q[7]];
  let bad = 0;
  for (let i = 0; i < roots.length; i++) {
    if (key(RR[i]) !== key(mul(C, mul(matOf(x => cdMul(conj(roots[i]), x)), C)))) bad++; }
  check('R5 R_s = C L_{s-bar} C on all 240 (the anti-automorphism)', bad === 0,
    `${bad} mismatches — <R_s> = C.<L_s>.C = the conjugate Weyl copy`);
}

const pass = results.filter(r => r.ok).length;
console.log(`\n${pass}/${results.length} — ${pass === results.length ? 'ALL GREEN' : 'FAILURES'}`);
process.exit(pass === results.length ? 0 : 1);
