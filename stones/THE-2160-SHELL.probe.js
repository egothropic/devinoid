// THE-2160-SHELL — what IS the 2160-point orbit of THE-ROOT-ACTION?
// Answer: it is the E8 lattice's SECOND SHELL (norm^2 4), verbatim.
// 2*orbit = { +-2e_i } U { +-1 on 4-sets } U { (+-3,+-1^7)/2 with sign parity }
// — the classical 16 + 1120 + 1024 = 2160 decomposition.
// Run: node THE-2160-SHELL.probe.js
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
let orbit = new Map([[vk(e_(0)), e_(0)]]), fr = [e_(0)];
for (let d = 1; d <= 12 && fr.length; d++) { const nx = [];
  for (const v of fr) for (const G of gens) {
    const w = act(G, v), k = vk(w);
    if (!orbit.has(k)) { orbit.set(k, w); nx.push(w); } } fr = nx; }
const S = [...orbit.values()];
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok });
  console.log(`${ok ? 'GREEN' : 'FAIL '} ${name} — ${detail}`); };

// TS1: the E8 second-shell law, verbatim — 4v is a uniform-parity integer
// vector of norm^2 16 for every one of the 2160 orbit points.
{
  const ok = S.every(v => {
    const x = v.map(a => 4 * a);
    const par = new Set(x.map(c => Math.abs(Math.round(c)) % 2));
    return par.size === 1 && Math.abs(x.reduce((s, c) => s + c * c, 0) - 16) < 1e-6;
  });
  check('TS1 4v = uniform-parity integer vector, |4v|^2 = 16, all 2160', ok,
    'orbit = (1/4)*{x in Z^8 : |x|^2 = 16, x mod 2 uniform} = 1/2*(E8 second shell)');
}

// TS2: the three-type census — 16 + 1120 + 1024
{
  const c = { big: 0, half4: 0, mixed: 0 };
  for (const v of S) { const k4 = v.map(x => Math.round(x * 4));
    const nz = k4.filter(x => x !== 0).length;
    if (nz === 1 && k4.some(x => Math.abs(x) === 4)) c.big++;
    else if (nz === 4 && k4.every(x => x === 0 || Math.abs(x) === 2)) c.half4++;
    else c.mixed++; }
  check('TS2 types 16 + 1120 + 1024 (E8 second-shell decomposition)',
    c.big === 16 && c.half4 === 1120 && c.mixed === 1024,
    `${c.big} {±2e_i type} + ${c.half4} {±1 on 4-set} + ${c.mixed} {(±3,±1^7)/2}`);
}

// TS3: the parity rule on the (±3,±1^7)/4 family — sign product is exactly -1
{
  const q = S.filter(v => v.every(a => a !== 0));
  const bad = q.filter(v => v.reduce((s, a) => s * Math.sign(a), 1) !== -1).length;
  check('TS3 (+-3,+-1^7)/4 family: sign product = -1 exactly (the E8 parity rule)',
    q.length === 1024 && bad === 0, `${q.length} vectors, ${bad} parity violations`);
}

// TS4: the distance strata — inner products vs e0
{
  const ip = {};
  for (const v of S) { const d = v.reduce((s, a, i) => s + a * e_(0)[i], 0);
    ip[d.toFixed(4)] = (ip[d.toFixed(4)] || 0) + 1; }
  const want = { '1.0000': 1, '-1.0000': 1, '0.7500': 64, '-0.7500': 64,
    '0.5000': 280, '-0.5000': 280, '0.2500': 448, '-0.2500': 448, '0.0000': 574 };
  const ok = Object.keys(want).every(k => ip[k] === want[k]) &&
    Object.keys(ip).length === 9;
  check('TS4 strata {±1,±3/4,±1/2,±1/4,0} = {1,64,280,448,574}x2+574', ok,
    JSON.stringify(ip));
}

// TS5: every shell vector has the E8-standard form — 2v is either an integer
// vector or an all-half-odd vector (never mixed); halves carry the parity rule.
{
  const ok = S.every(v => {
    const y = v.map(a => 2 * a);
    const ints = y.every(c => Math.abs(c - Math.round(c)) < 1e-9);
    const halves = y.every(c => Math.abs(c * 2 - Math.round(c * 2)) < 1e-9 &&
      Math.abs(Math.round(c * 2)) % 2 === 1);
    return ints || halves; });
  check('TS5 2*shell = E8-standard form (all-int | all-half-odd, never mixed)',
    ok, 'the shell IS a scaled E8 shell in these very coordinates');
}

const pass = results.filter(r => r.ok).length;
console.log(`\n${pass}/${results.length} — ${pass === results.length ? 'ALL GREEN' : 'FAILURES'}`);
process.exit(pass === results.length ? 0 : 1);
