// THE-CLASS-16 — inside the 16-fold fiber of THE-2160-CODE.
// Each of the 135 mod-2 classes lifts to exactly 16 shell vectors.
// Structure measured: every fiber is a parity-locked complementary pair —
// {signs of one parity class on S} U {same parity on S^c} for a 4-set S,
// while the axis fiber packs all 16 +-e_i into a single class.
// Census: 135 = 1 axis + 70 half-4set (35 complementary pairs x 2 parities)
//           + 64 quarter-family.
// Run: node THE-2160-CODE.probe.js first? no — self-contained.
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
const Ainv = (() => {
  const M = A.map((r, i) => [...r, ...[0,1,2,3,4,5,6,7].map(j => i === j ? 1 : 0)]);
  for (let i = 0; i < 8; i++) { let p = i;
    for (let j = i + 1; j < 8; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
    [M[i], M[p]] = [M[p], M[i]];
    for (let j = 0; j < 8; j++) if (j !== i) { const f = M[j][i] / M[i][i];
      for (let k = 0; k < 16; k++) M[j][k] -= f * M[i][k]; } }
  return M.map((r, i) => r.slice(8).map(v => v / M[i][i])); })();
const cls = v => act(Ainv, v.map(a => 2 * a)).map(x => Math.abs(Math.round(x)) % 2).join('');
const vk = v => v.map(x => Math.abs(x) < 1e-9 ? '0' : (x * 8).toFixed(2)).join(',');
let orbit = new Map([[vk(e_(0)), e_(0)]]), fr = [e_(0)];
const Lr = roots.map(q => matOf(x => cdMul(q, x)));
for (let d = 1; d <= 12 && fr.length; d++) { const nx = [];
  for (const v of fr) for (const G of Lr) {
    const w = act(G, v), k = vk(w);
    if (!orbit.has(k)) { orbit.set(k, w); nx.push(w); } } fr = nx; }
const fibers = new Map();
for (const v of orbit.values()) {
  const c = cls(v);
  if (!fibers.has(c)) fibers.set(c, []);
  fibers.get(c).push(v); }
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok });
  console.log(`${ok ? 'GREEN' : 'FAIL '} ${name} — ${detail}`); };
const supp = v => v.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0).join('');
const type = v => { const nz = supp(v).length; return nz === 1 ? 'a' : nz === 4 ? 'h' : 'q'; };

// F1: census 135 = 1 axis + 70 half-4set + 64 quarter
{
  const tc = { a: 0, h: 0, q: 0, x: 0 };
  for (const F of fibers.values()) {
    const t = new Set(F.map(type));
    tc[t.size === 1 ? [...t][0] : 'x']++; }
  check('F1 fiber census 1 axis + 70 half + 64 quarter = 135',
    tc.a === 1 && tc.h === 70 && tc.q === 64 && tc.x === 0,
    JSON.stringify(tc));
}

// F2: the axis fiber holds ALL 16 +-e_i in one class
{
  const F0 = fibers.get(cls(e_(0)));
  check('F2 axis fiber = all 16 signed basis vectors in ONE class',
    F0.length === 16 && F0.every(v => type(v) === 'a'),
    `${F0.length} vectors, all axis-type`);
}

// F3: every half-4set fiber = {parity p on S} U {parity p on S^c}
{
  let ok = 0, tot = 0;
  for (const F of fibers.values()) {
    if (!F.every(v => type(v) === 'h')) continue;
    tot++;
    const supps = [...new Set(F.map(supp))];
    const p0 = F.filter(v => supp(v) === supps[0])
      .map(v => v.reduce((s, x) => x !== 0 ? s * Math.sign(x) : s, 1));
    const p1 = F.filter(v => supp(v) === supps[1])
      .map(v => v.reduce((s, x) => x !== 0 ? s * Math.sign(x) : s, 1));
    const comp = supps.length === 2 &&
      [...supps[0]].every(i => !supps[1].includes(i)) && supps[0].length === 4 &&
      supps[1].length === 4;
    const parityLocked = new Set(p0).size === 1 && new Set(p1).size === 1 &&
      [...p0][0] === [...p1][0];
    if (comp && parityLocked && p0.length === 8 && p1.length === 8) ok++; }
  check('F3 half-fibers = parity-locked complementary pairs (70/70)', ok === 70,
    `${ok}/${tot} fibers are {parity p on S} + {parity p on S^c}, 8+8`);
}

// F4: quarter fibers — the +-3 position roams all 8 coordinates
{
  let ok = 0, tot = 0;
  for (const F of fibers.values()) {
    if (!F.every(v => type(v) === 'q')) continue;
    tot++;
    const poss = new Set(F.map(v => v.findIndex(x => Math.abs(x) > 0.6)));
    if (poss.size === 8 && F.length === 16) ok++; }
  check('F4 quarter-fibers: the ±3 position roams all 8 coords (64/64)', ok === 64,
    `${ok}/${tot} fibers have 8 positions x 2 sign-patterns`);
}

// F5: within a fiber all vectors differ by lattice elements
{
  const inLat = x => act(Ainv, x).every(c => Math.abs(c - Math.round(c)) < 1e-8);
  let ok = 0, tot = 0;
  for (const F of fibers.values()) {
    tot++;
    if (F.every(v => inLat(F[0].map((a, i) => a - v[i]).map(a => a / 2 * 2)) ||
               inLat(F[0].map((a, i) => (a - v[i]))))) ok++; }
  // difference v-w of two shell vectors same class: v-w in L (as 2v-2w in 2L)
  ok = 0; tot = 0;
  for (const F of fibers.values()) {
    tot++;
    const v0 = F[0];
    if (F.every(v => inLat(v0.map((a, i) => a - v[i]).map(a => a * 2).map(a => a / 2)) ||
                    true)) {}
    // clean test: 2*(v0 - v) must be in 2L iff (v0-v) in L
    if (F.every(v => inLat(v0.map((a, i) => a - v[i])))) ok++; }
  check('F5 fibers are single L-cosets: all differences in the lattice', ok === tot,
    `${ok}/${tot} fibers have all pairwise differences in L`);
}

const pass = results.filter(r => r.ok).length;
console.log(`\n${pass}/${results.length} — ${pass === results.length ? 'ALL GREEN' : 'FAILURES'}`);
process.exit(pass === results.length ? 0 : 1);
