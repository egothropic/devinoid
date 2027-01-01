// THE-SHELL-LADDER — does the W(E8)+ root-action climb the E8 norm shells?
// Shell counts: norm^2 = 2 -> 240 (roots), 4 -> 2160, 6 -> 6720, 8 -> 17520.
// Measured: transitive on shells 2 and 3; shell 4 SPLITS into two orbits
// 240 + 17280 — and the 240 is a DOUBLED E8 root system ({+-2ei+-ej} U {+-1^8}).
// Run: node THE-SHELL-LADDER.probe.js
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const N = 3;
const e_ = a => basis(a, N);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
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
const vk = v => v.map(x => Math.abs(x) < 1e-9 ? '0' : (x * 8).toFixed(2)).join(',');
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const orbit = (p, maxd = 16, cap = 100000) => {
  let o = new Map([[vk(p), p]]), fr = [p];
  for (let d = 1; d <= 16 && fr.length; d++) { const nx = [];
    for (const v of fr) for (const G of gens) {
      const w = act(G, v), k = vk(w);
      if (!o.has(k)) { o.set(k, w); nx.push(w); } }
    fr = nx; if (o.size > cap) return { o, done: false }; }
  return { o, done: true };
};
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok });
  console.log(`${ok ? 'GREEN' : 'FAIL '} ${name} — ${detail}`); };

// SL1: shell-3 (E8 norm^2 6) — orbit of {1^6}/2 = 6720, transitive
const w6 = new Array(8).fill(0); [1,2,3,4,5,6].forEach(i => w6[i] = 0.5);
const r6 = orbit(w6, 16, 50000);
{
  let allStd = true;
  for (const v of r6.o.values()) { const y = v.map(a => 2 * a);
    const ints = y.every(c => Math.abs(c - Math.round(c)) < 1e-9);
    const halves = y.every(c => Math.abs(c * 2 - Math.round(c * 2)) < 1e-9 &&
      Math.abs(Math.round(c * 2)) % 2 === 1);
    if (!ints && !halves) allStd = false; }
  check('SL1 shell-3 transitive: orbit({1^6}/2) = 6720, all E8-standard',
    r6.o.size === 6720 && r6.done && allStd, `|orbit| = ${r6.o.size}`);
}

// SL2: shell-4 generic — orbit of {2,1^4,0^3}/2 = 17280
const w4 = e_(0).map((v, i) => v + (i >= 1 && i <= 4 ? 0.5 : 0));
const r4 = orbit(w4, 16, 30000);
check('SL2 shell-4 generic orbit = 17280', r4.o.size === 17280 && r4.done,
  `|orbit| = ${r4.o.size} (not the full 17520)`);

// SL3: shell-4 doubled-roots — orbit of e0+e1 = 240
const w8 = e_(0).map((v, i) => v + (i === 1 ? 1 : 0));
const r8 = orbit(w8, 14, 5000);
check('SL3 shell-4 special orbit = 240', r8.o.size === 240 && r8.done,
  `|orbit| = ${r8.o.size} — and 240 + 17280 = 17520 = the whole shell`);

// SL4: the 240-orbit IS a doubled E8 root system — {+-2ei+-ej} + {+-1^8}
{
  let d8 = 0, half = 0, other = 0;
  for (const v of r8.o.values()) { const y = v.map(a => 2 * a);
    const ints = y.every(c => Math.abs(c - Math.round(c)) < 1e-9);
    if (!ints) { half++; continue; }
    const nz = y.filter(c => c !== 0);
    if (nz.length === 2 && nz.every(c => Math.abs(c) === 2)) d8++;
    else if (nz.length === 8 && nz.every(c => Math.abs(c) === 1)) half++;
    else other++; }
  check('SL4 the 240 = 112 {+-2,+-2} + 128 {+-1^8} — 2x(E8 roots)',
    d8 === 112 && half === 128 && other === 0,
    `${d8} D8-type + ${half} half-weight + ${other} other`);
}

// SL5: the two shell-4 orbits are distinct and together tile the shell
{
  let overlap = 0;
  for (const k of r8.o.keys()) if (r4.o.has(k)) overlap++;
  check('SL5 shell-4 splits cleanly: 240 + 17280 = 17520, disjoint',
    overlap === 0 && r8.o.size + r4.o.size === 17520,
    `overlap ${overlap} · 240+17280 = ${r8.o.size + r4.o.size}`);
}

const pass = results.filter(r => r.ok).length;
console.log(`\n${pass}/${results.length} — ${pass === results.length ? 'ALL GREEN' : 'FAILURES'}`);
process.exit(pass === results.length ? 0 : 1);
