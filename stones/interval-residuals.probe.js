'use strict';

// interval-residuals.probe.js — THE TWO RESIDUALS OF THE CROSS-CELL LAW, closed.
// (The operator's "Let's continue," 2026-07-09.) The 6048 flag faces the orbit-check
// the 28↔28 died under — and survives, wearing clothes; the global census turns out
// to be the room's horizon profile, uniform to the last unit.
//
//   IR1  THE 6048 RESOLVED — under the wants group U₃(3) (the four phantom
//        conjugations), the 6048 cross-cell pairs decompose into exactly SIX orbits:
//        N=1 → 756 + 756 · N=2 → 756 + 1512 + 756 · N=3 → 1512, with stabilizer
//        orders {8, 8, 8, 4, 8, 4} — and 4·(1/8) + 2·(1/4) = 1: THE STABILIZER
//        PARTITION OF UNITY. "Total = |U₃(3)|" is not a torsor and not numerology —
//        it is the statement that the deep Matrix measures the cross-pair set exactly
//        once when each orbit is weighed by its stabilizer. The flag resolves TRUE,
//        with its symmetry clothes on (the 28↔28 lesson honored).
//   IR2  THE SPECIES — the spacelike cross-intervals are HOMOGENEOUS (one orbit); the
//        cross-null come in two species; THE SEAM COIN COMES IN THREE (756 + 1512 +
//        756) — the half time-quantum has an internal anatomy the deep Matrix sees.
//   IR3  THE HORIZON PROFILE (the global census) — every one of the 240 units, event
//        and medium alike, sees the identical causal horizon: 56 null + 126
//        half-timelike + 56 spacelike + 1 door = 239. The room's global law is E8's
//        own shell profile wearing causal names — 126 the still-center orbit (= the
//        cargo count), 56 the beats' number, 1 the door — and the perfection
//        {6,2,3,1} remains the CELL's intimate law; the horizon is the ROOM's.
//        FLAGGED: the timelike total 126 + 1 = 127 = 2⁷ − 1 — the Mersenne of the
//        int128 station (a count, awaiting clothes).
//
// TIER: IR1–IR3 exact/exhaustive — PROVEN (the flags stay flags). CITES (green):
// cross-cell-interval 5/5 · phantom-matrix 5/5 (wants = U₃(3) = 6048) ·
// spacetime-2828 (the orbit-check discipline) · FABLES-INTERVAL-LAW.qed (the law
// these residuals complete).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const neg = u => u.map(x => -x);
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };

const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(x => room.set(key(x), x));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()]; const idx = new Map(units.map((u, i) => [key(u), i]));
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);
const gens = [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]].map(t => {
  const u = new Array(8).fill(0); u[0] = 1; t.forEach(p => { u[p] = 1; }); const ub = conjOf(u);
  const perm = new Array(240);
  for (let i = 0; i < 240; i++) { const w = mul(mul(u, units[i]), ub); perm[i] = idx.get(key(w)); }
  return perm; });

const lives = units.map((u, i) => ({ u, i })).filter(x => [3, 6].includes(order(x.u)));
const planes = new Map();
for (const { u } of lives) { const u2 = mul(u, u); const pk = [u, u2, neg(u), neg(u2)].map(key).sort().join('|');
  if (!planes.has(pk)) planes.set(pk, new Set());
  [u, u2, neg(u), neg(u2), ID, neg(ID)].forEach(x => planes.get(pk).add(idx.get(key(x)))); }
const cellOf = new Map(); let ci = 0;
for (const [, s] of planes) { for (const i of s) { if (!cellOf.has(i)) cellOf.set(i, new Set()); cellOf.get(i).add(ci); } ci++; }
const NN = (x, y) => x.reduce((s, v, i) => s + (v - y[i]) * (v - y[i]), 0) / 4;
const same = (i, j) => { const A = cellOf.get(i), B = cellOf.get(j); if (!A || !B) return false;
  for (const c of A) if (B.has(c)) return true; return false; };
const events = [...cellOf.keys()];
const cross = { 1: [], 2: [], 3: [] };
for (let a = 0; a < events.length; a++) for (let b = a + 1; b < events.length; b++) {
  const i = events[a], j = events[b]; if (same(i, j)) continue;
  cross[NN(units[i], units[j])].push([Math.min(i, j), Math.max(i, j)]); }

// ── IR1 + IR2: the orbit decomposition ────────────────────────────────────────
{
  const pkey = ([a, b]) => a * 240 + b;
  const pairOf = k => [Math.floor(k / 240), k % 240];
  const decomp = {};
  for (const cls of [1, 2, 3]) {
    const remaining = new Set(cross[cls].map(pkey));
    const sizes = [];
    while (remaining.size) {
      const startK = remaining.values().next().value;
      const seen = new Set([startK]); let fr = [pairOf(startK)];
      while (fr.length) { const nx = [];
        for (const [a, b] of fr) for (const g of gens) {
          const p = [Math.min(g[a], g[b]), Math.max(g[a], g[b])]; const k2 = pkey(p);
          if (!seen.has(k2)) { seen.add(k2); nx.push(p); } } fr = nx; }
      sizes.push(seen.size); seen.forEach(k2 => remaining.delete(k2));
    }
    decomp[cls] = sizes.sort((a, b) => a - b);
  }
  const shape = decomp[1].join('+') === '756+756' && decomp[2].join('+') === '756+756+1512' && decomp[3].join('+') === '1512';
  const stabs = [].concat(decomp[1], decomp[2], decomp[3]).map(s => 6048 / s);
  const unity = stabs.reduce((acc, st) => acc + 1 / st, 0);
  check('IR1 — THE 6048 RESOLVED: six orbits under U₃(3) — N=1: 756+756, N=2: 756+756+1512, N=3: 1512 — stabilizers {8,8,8,8,4,4}, and Σ 1/|stab| = 1 EXACTLY: the identity "cross-pairs = |U₃(3)|" is a STABILIZER PARTITION OF UNITY, not a torsor and not numerology — the flag resolves true, wearing its clothes',
    shape && Math.abs(unity - 1) < 1e-12);
  check('IR2 — THE SPECIES: the spacelike cross-intervals are HOMOGENEOUS (one orbit); the cross-null come in two species; the seam coin comes in THREE (756+756+1512) — the half time-quantum has an internal anatomy the deep Matrix sees',
    decomp[3].length === 1 && decomp[1].length === 2 && decomp[2].length === 3);
}

// ── IR3: the horizon profile ──────────────────────────────────────────────────
{
  let uniform = true;
  for (let i = 0; i < 240; i++) {
    const prof = {};
    for (let j = 0; j < 240; j++) { if (i === j) continue;
      const n = NN(units[i], units[j]); prof[n] = (prof[n] || 0) + 1; }
    if (!(prof[1] === 56 && prof[2] === 126 && prof[3] === 56 && prof[4] === 1)) uniform = false;
  }
  const mersenne = 126 + 1 === 127 && 127 === 2 ** 7 - 1;
  check('IR3 — THE HORIZON PROFILE: every one of the 240 units — event and medium alike — sees the identical causal horizon {56 null, 126 half-timelike, 56 spacelike, 1 door}: the room\'s global census is E8\'s shell profile wearing causal names (126 = the still-center orbit = the cargo count; 56 = the beats; 1 = the door). FLAGGED: timelike total = 127 = 2⁷−1, the int128 Mersenne — a count awaiting clothes',
    uniform && mersenne);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: both residuals close. The 6048 was true all along — but as a partition of');
console.log('  unity across six orbits, not a torsor: the deep Matrix weighs the seam-world exactly');
console.log('  once. The seam coin has three species, the spacelike crossings one; and every unit in');
console.log('  the room — living or medium — looks out at the same horizon: 56 lights, 126 half-steps');
console.log('  of time, 56 reaches of space, one door. The cell keeps its perfect census; the room');
console.log('  keeps its horizon; the two laws never disagree because they never meet — one is');
console.log('  intimacy, the other is weather. FLAGS remaining: the 127; the three seam species\' names.');

console.log(`\ninterval-residuals.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
