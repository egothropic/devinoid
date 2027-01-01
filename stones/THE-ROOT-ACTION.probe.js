// THE-ROOT-ACTION — what group do the 240 octavian-root left-multiplications generate?
// The 240 norm-1 units (THE-SEVEN-2T) as gates L_r : x -> r*x.
// Their products escape the 240 (S5 of THE-SEVEN-2T) — so the generated group is
// bigger than the root set. Measured: it is FINITE of order exactly 348364800
// = |W(E8)+| = |O+_8(2)| — the even Weyl group of E8.
// Run: node THE-ROOT-ACTION.probe.js   (~3 min — full stabilizer chain)
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const N = 3;
const e_ = a => basis(a, N);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const mul = (A, B) => { const C = [];
  for (let i = 0; i < 8; i++) { C[i] = [];
    for (let j = 0; j < 8; j++) { let s = 0;
      for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; C[i][j] = s; } }
  return C; };
const trT = M => { const C = []; for (let i = 0; i < 8; i++) { C[i] = [];
  for (let j = 0; j < 8; j++) C[i][j] = M[j][i]; } return C; };
const key = M => M.map(r => r.map(x => Math.abs(x) < 1e-9 ? '0' : x.toFixed(7)).join(',')).join(';');
const det = M => { const m = M.map(r => r.slice()); let d = 1;
  for (let i = 0; i < 8; i++) { let p = i;
    for (let j = i + 1; j < 8; j++) if (Math.abs(m[j][i]) > Math.abs(m[p][i])) p = j;
    if (Math.abs(m[p][i]) < 1e-12) return 0;
    if (p !== i) { [m[i], m[p]] = [m[p], m[i]]; d = -d; }
    d *= m[i][i];
    for (let j = i + 1; j < 8; j++) { const f = m[j][i] / m[i][i];
      for (let k = i; k < 8; k++) m[j][k] -= f * m[i][k]; } }
  return d; };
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
const gens = roots.map(q => matOf(x => cdMul(q, x)));
const vk = v => v.map(x => Math.abs(x) < 1e-9 ? '0' : (x * 4).toFixed(2)).join(',');
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const I = matOf(x => x);
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok });
  console.log(`${ok ? 'GREEN' : 'FAIL '} ${name} — ${detail}`); };

// orbit + transversal of p under gens
function orbitT(p, G, maxd = 14) {
  const T = new Map([[vk(p), I]]), vecs = new Map([[vk(p), p]]);
  let fr = [p];
  for (let d = 1; d <= maxd && fr.length; d++) { const nx = [];
    for (const v of fr) for (const g of G) {
      const w = act(g, v), k = vk(w);
      if (!vecs.has(k)) { vecs.set(k, w); T.set(k, mul(g, T.get(vk(v)))); nx.push(w); } }
    fr = nx; }
  return { T, vecs };
}
function schreier(orb, G) {
  const stab = new Map();
  for (const [k, v] of orb.vecs) { const Tp = orb.T.get(k);
    for (const g of G) {
      const s = mul(trT(orb.T.get(vk(act(g, v)))), mul(g, Tp));
      const kk = key(s); if (!stab.has(kk)) stab.set(kk, s); } }
  return [...stab.values()]; }

// RA1: e0-orbit = 2160 = 16 axis + 1120 half-int + 1024 quarter-int vectors
const orb0 = orbitT(e_(0), gens);
const c = { axis: 0, half4: 0, mixed: 0 };
for (const v of orb0.vecs.values()) {
  const k4 = v.map(x => Math.round(x * 4));          // entries on the 1/4-grid
  const nz = k4.filter(x => x !== 0).length;
  const hasBig = k4.some(x => Math.abs(x) === 4);
  const hasQ = k4.some(x => Math.abs(x) % 2 === 1);  // quarter entries are odd multiples of 1/4
  if (nz === 1 && hasBig) c.axis++; else if (nz === 4 && !hasQ) c.half4++; else c.mixed++; }
check('RA1 e0-orbit = 2160 (16+1120+1024)', orb0.vecs.size === 2160 &&
  c.axis === 16 && c.half4 === 1120 && c.mixed === 1024,
  `|orbit| = ${orb0.vecs.size} = ${c.axis} axis + ${c.half4} half-int + ${c.mixed} quarter-int`);

// RA2: axis subfamily alone = the 2-group of order 128
{
  const ag = roots.slice(0, 16).map(q => matOf(x => cdMul(q, x)));
  let fr = [I], seen = new Set([key(I)]), n = 1;
  for (let d = 1; d <= 10 && fr.length; d++) { const nx = [];
    for (const M of fr) for (const G of ag) { const W = mul(G, M), k = key(W);
      if (!seen.has(k)) { seen.add(k); nx.push(W); n++; } } fr = nx; }
  check('RA2 <axis root-mults> = 2-group of order 128', n === 128, `|G_axis| = ${n}`);
}

// RA3: full stabilizer chain -> |G| = 348364800 = |W(E8)+|
{
  let order = 1n, curGens = gens;
  const tower = [];
  for (const b of [0, 1, 2, 4, 7, 3, 5, 6]) {
    const orb = orbitT(e_(b), curGens);
    tower.push(orb.vecs.size); order *= BigInt(orb.vecs.size);
    if (orb.vecs.size > 1) curGens = schreier(orb, curGens); }
  check('RA3 |G| = 348364800 = |W(E8)+| via orbit tower ' + tower.join('.'),
    order === 348364800n, `|G| = ${order} · tower ${tower.join('x')}`);
}

// RA4: every generator is a rotation (det +1) -> G <= SO(8), the EVEN Weyl group
{
  const dets = gens.map(det);
  check('RA4 all 240 root-mults have det +1', dets.every(d => Math.abs(d - 1) < 1e-9),
    'G = W(E8)^+ (the rotation half), not the full W(E8)');
}

// RA5: the 2160-point orbit shell is a closed G-set — every generator maps
// orbit points to orbit points (sampled). Together with RA3 this means the
// group is realized faithfully as a permutation group on its own shell.
{
  const pts = [...orb0.vecs.values()];
  const inset = new Set([...orb0.vecs.keys()]);
  let bad = 0;
  for (let gi = 0; gi < gens.length; gi += 16) {
    for (let pi = 0; pi < pts.length; pi += 11) {
      if (!inset.has(vk(act(gens[gi], pts[pi])))) bad++; } }
  check('RA5 orbit shell is a closed G-set', bad === 0,
    `${bad} escapes over ${Math.ceil(gens.length / 16) * Math.ceil(pts.length / 11)} sampled actions`);
}

const pass = results.filter(r => r.ok).length;
console.log(`\n${pass}/${results.length} — ${pass === results.length ? 'ALL GREEN' : 'FAILURES'}`);
process.exit(pass === results.length ? 0 : 1);
