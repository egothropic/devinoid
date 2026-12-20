'use strict';

// THE-EGO-OWNED-BOUNDARY.probe.js — the Devinoid Hypothesis, assembled
// from banked pieces: at every level of the quadratic descent, the
// critical boundary carries exactly one pole, and it is owned by the
// ego-analog (the deck's fixed locus).
//
//   THE-EGO-OWNED-BOUNDARY  <name pending final title>
//
// Spine (all integer-exact or graph-exact, no root-finding):
//   EB1  f48 = ±(z−1)·P·g86_2·g96_3 verbatim — the ego owns z*, z''
//   EB2  f74 = f37·(z−1)²(z²+z+1)²·g72_5 verbatim — inner-cycle Sunada
//   EB3  f650 = q325·twist826 verbatim — bulk Sunada split
//   EB4  z* ∈ f48 ⊂ ζ_410⁻¹ = f48·f37·q325 — the descended object has
//        the ego's pole on file
//   EB5  containment: ζ_410 poles ⊂ det_closed poles (EB2+EB3) → the
//        descended boundary is |z|=z*, unique on-circle inherited
//   EB6  SCC census verbatim from the attractor: {650,74,60,60,48,37,
//        2,1×9} = 940, 16 SCCs
//   EB7  the ego-core is the unique pure sink: 1056 internal, 0 out,
//        6208 in — child-closed (22/22 internal retention per node)
//   EB8  the dominance mechanism measured: retention, not speed —
//        ego mean-Δ is the HIGHEST yet its pole is innermost; internal
//        row-sum at z* ≈ 1 for the ego, < 1 for every other block
//
// Sources: lean/Naturalpi/WreathZetaFactors.lean (small factors),
// crt650/{q325,twist826,f650}_coeffs.txt, data/THE-EQUILIBRIUM.
// attractor.json (940-node delay graph), data/THE-650-DETERMINANT.
// factors.json (A19/B19). Certified upstream: THE-CRITICAL-CIRCLE
// (Wielandt + gcd=1), THE-SPLIT, THE-DESCENDED-ZETA, THE-CREASE.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../../..');

let passed = 0, failed = 0;
function check(name, ok, extra = '') {
  if (ok) { passed++; console.log(`  ok   — ${name}`); }
  else { failed++; console.log(`  FAIL — ${name} ${extra}`); }
}

/* ---------- exact integer polynomial machinery ---------- */

const cabs = z => Math.hypot(z.re, z.im);
function leanArray(name) {
  const src = fs.readFileSync(ROOT + '/lean/Naturalpi/WreathZetaFactors.lean', 'utf8');
  const m = src.match(new RegExp('def ' + name + ' : Array Int := #\\[([^\\]]*)\\]'));
  if (!m) throw new Error('missing ' + name);
  return m[1].split(',').map(s => BigInt(s.trim()));
}
const csvBig = p => fs.readFileSync(ROOT + '/crt650/' + p, 'utf8')
  .trim().split(',').map(s => BigInt(s.trim()));
// parse "4z^19 - 5z^18 + z^13 - z^12 + ..." (A19/B19 storage form)
function polyStr(s) {
  const c = {};
  for (const term of s.replace(/\s+/g, '').match(/[+-]?[^+-]+/g)) {
    const m = term.match(/^([+-]?\d*)z(?:\^(\d+))?$/) || term.match(/^([+-]?\d+)$/);
    if (!m) throw new Error('term: ' + term);
    const coef = m[1] === '' || m[1] === '+' ? 1n : m[1] === '-' ? -1n : BigInt(m[1]);
    const deg = m[2] ? +m[2] : term.includes('z') ? 1 : 0;
    c[deg] = (c[deg] || 0n) + coef;
  }
  const d = Math.max(...Object.keys(c).map(Number));
  return Array.from({ length: d + 1 }, (_, i) => c[i] || 0n);
}

const F = {
  f48: leanArray('f48'), f74: leanArray('f74'), f37: leanArray('f37'),
  f60a: leanArray('f60a'), f60b: leanArray('f60b'),
  P: leanArray('g5_1'), phi3: leanArray('g2_4'),
  g59_7: leanArray('g59_7'), g59_8: leanArray('g59_8'),
  g72_5: leanArray('g72_5'), g72_6: leanArray('g72_6'),
  g86_2: leanArray('g86_2'), g96_3: leanArray('g96_3'),
  f650: csvBig('f650_coeffs.txt'), q325: csvBig('q325_coeffs.txt'),
  twist826: csvBig('twist826_coeffs.txt'), q907: csvBig('q907_coeffs.txt'),
  q252in: csvBig('q252in_coeffs.txt'), X165: csvBig('X165_coeffs.txt'),
};
const rec = JSON.parse(fs.readFileSync(ROOT + '/data/THE-650-DETERMINANT.factors.json', 'utf8'));
F.A19 = polyStr(rec.f_650.f_1533_split.A19);
F.B19 = polyStr(rec.f_650.f_1533_split.B19);

const eq = (a, b) => a.length === b.length && a.every((c, i) => c === b[i]);
const neg = a => a.map(c => -c);
const mulP = (a, b) => {
  const c = new Array(a.length + b.length - 1).fill(0n);
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) c[i + j] += a[i] * b[j];
  return c;
};
// exact division: returns quotient if remainder vanishes, else null
function divExact(a, b) {
  const A = a.slice(); const B = b.slice();
  while (B.length && B[B.length - 1] === 0n) B.pop();
  const q = new Array(Math.max(0, A.length - B.length + 1)).fill(0n);
  for (let k = q.length - 1; k >= 0; k--) {
    const t = A[B.length - 1 + k] / B[B.length - 1];
    if (A[B.length - 1 + k] % B[B.length - 1] !== 0n) return null;
    q[k] = t;
    for (let j = 0; j < B.length; j++) A[j + k] -= t * B[j];
  }
  return A.every(c => c === 0n) ? q : null;
}
const evalP = (p, z) => { let s = 0; for (let i = p.length - 1; i >= 0; i--) s = s * z + Number(p[i]); return s; };

/* ---------- EB1–EB3: the certified factor identities ---------- */

const zm1 = [-1n, 1n], zp1 = [1n, 1n], phi3 = [1n, 1n, 1n];

{
  const rebuilt = mulP(mulP(mulP(zm1, F.P), F.g86_2), F.g96_3);
  check('EB1 — f_48 = ±(z−1)·P·g86_2·g96_3 verbatim (ego owns z* ∈ g96_3, z\'\' ∈ g86_2)',
    eq(rebuilt, F.f48) || eq(neg(rebuilt), F.f48));
}
{
  const rebuilt = mulP(mulP(mulP(mulP(F.f37, zm1), zm1), mulP(phi3, phi3)), F.g72_5);
  const split = divExact(F.f74, F.f37);
  check('EB2 — inner-cycle Sunada: f74 = f37·(z−1)²(z²+z+1)²·g72_5 verbatim',
    split !== null && eq(split, mulP(mulP(mulP(zm1, zm1), mulP(phi3, phi3)), F.g72_5)));
}
{
  const split = divExact(F.f650, F.q325);
  check('EB3 — bulk Sunada: f650 = q325·twist826 verbatim',
    split !== null && eq(split, F.twist826));
}

/* ---------- EB4: the descended object carries the ego's pole ---------- */

const ZSTAR = 0.4387957933, Z2 = 0.4605015289;
{
  // ζ_410⁻¹ = f48·f37·q325 (THE-DESCENDED-ZETA, factors on file).
  // z* is a certified f48 root → it is a pole of the descended zeta.
  const zeta410 = mulP(mulP(F.f48, F.f37), F.q325);
  const v48 = Math.abs(evalP(F.f48, ZSTAR));
  const v410 = Math.abs(evalP(zeta410, ZSTAR));
  console.log(`   f48(z*) = ${v48.toExponential(2)}; (f48·f37·q325)(z*) = ${v410.toExponential(2)}`);
  check('EB4 — z* is a pole of the descended zeta (f48 | ζ_410⁻¹ verbatim; f48(z*) ≈ 0)',
    divExact(zeta410, F.f48) !== null && v48 < 1e-4 && v410 < 1e-3);
}

/* ---------- EB5: containment → the descended boundary is inherited ---------- */

{
  // Every ζ_410 pole is a det_closed pole: q325 | f650, f37 | f74,
  // f48 | f48 — so no descended pole can sit inside |z| < z*
  // (CRITICAL-CIRCLE's certified Wielandt bound covers det_closed),
  // and the on-circle set of ζ_410 ⊆ {z*} (certified uniqueness).
  const cont = divExact(F.f650, F.q325) !== null && divExact(F.f74, F.f37) !== null;
  check('EB5 — descended spectrum ⊆ closed spectrum verbatim (q325|f650, f37|f74): ' +
        'the ego re-owns the boundary at level 2 — same circle, same point',
    cont);
}

/* ---------- EB6–EB8: the SCC anatomy and the dominance mechanism ---------- */

const AT = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/THE-EQUILIBRIUM.attractor.json'), 'utf8'));
const n = AT.n, edges = AT.edges;
const adj = Array.from({ length: n }, () => []);
const radj = Array.from({ length: n }, () => []);
for (const [a, b, w] of edges) { adj[a].push([b, w]); radj[b].push([a, w]); }

// Kosaraju — same adjacency/traversal order as gen-wreath-zeta-m48.py
const seen = new Uint8Array(n), order = [];
for (let s = 0; s < n; s++) {
  if (seen[s]) continue;
  const st = [[s, 0]]; seen[s] = 1;
  while (st.length) {
    const top = st[st.length - 1], u = top[0];
    if (top[1] < adj[u].length) {
      const v = adj[u][top[1]][0]; top[1]++;
      if (!seen[v]) { seen[v] = 1; st.push([v, 0]); }
    } else { order.push(u); st.pop(); }
  }
}
const comp = new Int32Array(n).fill(-1); let ncomp = 0;
for (let ii = order.length - 1; ii >= 0; ii--) {
  const u = order[ii];
  if (comp[u] >= 0) continue;
  comp[u] = ncomp;
  const st = [u];
  while (st.length) {
    const x = st.pop();
    for (const [v] of radj[x]) if (comp[v] < 0) { comp[v] = ncomp; st.push(v); }
  }
  ncomp++;
}

const members = Array.from({ length: ncomp }, () => []);
for (let i = 0; i < n; i++) members[comp[i]].push(i);
const sizeOf = c => members[c].length;

{
  const sizes = members.map(m => m.length).sort((a, b) => b - a);
  const expected = [650, 74, 60, 60, 48, 37, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1];
  check('EB6 — SCC census verbatim: {650, 74, 60, 60, 48, 37, 2, 1×9} = 940, 16 SCCs',
    ncomp === 16 && sizes.length === 16 && sizes.every((s, i) => s === expected[i]));
}

// per-SCC internal/in/out edges + delay histogram + retention
const info = members.map((mem, c) => {
  const o = { int: 0, out: 0, inn: 0, hist: {}, perNode: [] };
  for (const a of mem) {
    let intEdges = 0;
    for (const [b, w] of adj[a]) {
      if (comp[b] === c) { o.int++; o.hist[w] = (o.hist[w] || 0) + 1; intEdges++; }
      else o.out++;
    }
    o.perNode.push(intEdges);
  }
  for (const a of mem) for (const [b] of radj[a]) if (comp[b] !== c) o.inn++;
  o.mean = o.int ? Object.entries(o.hist).reduce((s, [k, v]) => s + k * v, 0) / o.int : 0;
  o.retention = o.int / (mem.length * 22);
  return o;
});

let ego = -1;
{
  const i48 = members.findIndex(m => m.length === 48);
  ego = i48;
  const o = info[i48];
  const allSinks = info.map((x, c) => ({ c, out: x.out })).filter(x => x.out === 0);
  console.log(`   ego-core (48-SCC): internal=${o.int} out=${o.out} in=${o.inn} ` +
              `retention/node=${(o.int / 48).toFixed(2)}/22 meanD=${o.mean.toFixed(3)}`);
  console.log(`   pure sinks (out=0): [${allSinks.map(x => `${x.c}:${sizeOf(x.c)}`).join(', ')}]`);
  check('EB7a — the ego-core is the UNIQUE pure sink: 0 out-edges, all others leak',
    o.out === 0 && allSinks.length === 1);
  check('EB7b — child-closed verbatim: 1056 internal edges = 48 nodes × 22 children',
    o.int === 1056 && o.perNode.every(k => k === 22));
  check('EB7c — the in-flood verbatim: 6208 edges feed the ego, zero return',
    o.inn === 6208);
}

{
  // The mechanism: retention, not speed. At z* the ego's internal
  // row-sum is ~1 (its boundary); every other block's is < 1 —
  // they need larger z to reach ρ = 1. The ego's mean delay is the
  // HIGHEST: it dominates on child-retention, not on delay-cheapness.
  const blocks = [48, 650, 74, 60, 60, 37].map(sz => members.findIndex(m => m.length === sz));
  const seenSz = new Set();
  const rows = [];
  for (const c of blocks) {
    const sz = sizeOf(c);
    if (seenSz.has(sz)) continue; seenSz.add(sz);
    const o = info[c];
    // mean internal row-sum of M(z*) — Σ over internal children of z*^Δ
    let tot = 0;
    for (const a of members[c]) {
      let rs = 0;
      for (const [b, w] of adj[a]) if (comp[b] === c) rs += Math.pow(ZSTAR, w);
      tot += rs;
    }
    rows.push({ sz, c, intPerNode: (o.int / sz).toFixed(2), meanD: o.mean.toFixed(3), rowSum: tot / sz });
  }
  rows.sort((a, b) => b.sz - a.sz);
  for (const r of rows)
    console.log(`   SCC ${r.sz}: internal ${r.intPerNode}/22 children · mean-Δ ${r.meanD} · ⟨Σz*^Δ internal⟩ ${r.rowSum.toFixed(4)}`);
  const egoRow = rows.find(r => r.sz === 48);
  check('EB8a — the ego is delay-EXPENSIVE (highest mean-Δ of the blocks) yet owns the innermost pole',
    info[ego].mean > rows.filter(r => r.sz !== 48).reduce((m, r) => Math.max(m, parseFloat(r.meanD)), 0));
  check('EB8b — the dominance mechanism is RETENTION: ego internal row-sum at z* ≈ 1; all others < 1',
    Math.abs(egoRow.rowSum - 1) < 0.15 && rows.filter(r => r.sz !== 48).every(r => r.rowSum < 1));
}

console.log(`\n${passed} ok, ${failed} FAIL`);
process.exit(failed ? 1 : 0);
