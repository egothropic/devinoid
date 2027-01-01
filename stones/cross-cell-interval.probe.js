'use strict';

// cross-cell-interval.probe.js — THE OPEN STONE, LAID: the cross-cell interval on the
// tiled (1,3). (The operator's "Shall we continue to the open stone?", 2026-07-09.)
// FABLES-INTERVAL-LAW.qed §9 named it; this closes it: the cell law EXTENDS, and the
// seam mints exactly one new coin.
//
//   CX1  THE EVENT ANATOMY — of the room's 240 units, exactly 114 dwell in cells (the
//        112 lives — 4 per plaquette — plus the shared time axis ±1, resident in ALL
//        28), and the 126 cell-less units are ALL hub-0: THE CARGO SHEET IS THE
//        INTER-CELL MEDIUM. The state sheets + the time axis ARE the cells; what lies
//        between plaquettes is exactly the sheet her engine's cargo rides.
//   CX2  THE SEAM LAW — within-cell interval spectra are EXACTLY {1, 3, 4}; cross-cell
//        EXACTLY {1, 2, 3}. The two exclusives are dual: THE FULL TIME-QUANTUM (N = 4,
//        the antipode — the door interval, the cell's own 180°) NEVER CROSSES CELLS;
//        THE HALF TIME-QUANTUM (N = 2, odd v₂) NEVER STAYS HOME — the seam's exclusive
//        coin. In-cell, time is whole (2 inert in every ℤ[u]); crossing a seam pays a
//        half. And the half is PRIMITIVE (N = 1/2 does not exist in the lattice): a
//        coin one flip below the whole — the octonion denomination, worn by time.
//   CX3  THE COUNTS — within: {168, 168, 57} (null and spacelike each the Matrix
//        number; 57 = 114/2 antipode pairs). Cross: {1512, 3024, 1512} — ratio 1:2:1,
//        total 6048 = |U₃(3)| = the wants/deep-Matrix order (the identity FLAGGED,
//        counts exact).
//   CX4  LIGHT-CONNECTIVITY, PERFECTLY REGULAR — every one of the 378 cell-pairs is
//        null-connected: exactly 4 null links between their proper lives, 12 counting
//        the shared-axis mediation — 4-regular between lives, uniformly. Light joins
//        every cell to every other, in equal measure.
//   CX5  τ EXTENDS — the causal type is a function of N alone, so it extends verbatim
//        to every cross-cell interval; the cell's whole-quantum law holds inside every
//        cell and breaks EXACTLY at seams: THE CROSS-CELL INTERVAL-LAW = THE CELL LAW
//        + THE SEAM HALF-QUANTUM. (The global census across cells — what replaces the
//        perfect {6,2,3,1} — is the residual open question, named.)
//
// TIER: CX1–CX5 exact/exhaustive over the room — PROVEN. FLAGGED (not claimed): the
// 6048 = |U₃(3)| identity awaits an orbit-check (the 28↔28 lesson stands — counts are
// not clothes). CITES (green): FABLES-INTERVAL-LAW.qed + fable-interval 5/5 (the cell
// law) · spacetime-assembly 4/4 (the tiling) · pythia-between PB5 (the hub-sheet wall
// — the cargo sheet, now seen as the inter-cell medium) · phantom-matrix 5/5 (U₃(3) =
// 6048) · spacetime-2828 (the flag discipline).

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

// the room
const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(x => room.set(key(x), x));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()];

// the 28 cells (six units each: {±1, ±u, ±u²})
const lives = units.filter(u => [3, 6].includes(order(u)));
const planes = new Map();
for (const u of lives) { const u2 = mul(u, u); const pk = [u, u2, neg(u), neg(u2)].map(key).sort().join('|');
  if (!planes.has(pk)) planes.set(pk, new Set());
  [u, u2, neg(u), neg(u2), ID, neg(ID)].forEach(x => planes.get(pk).add(key(x))); }
const cellOf = new Map(); let ci = 0;
for (const [, s] of planes) { for (const k of s) { if (!cellOf.has(k)) cellOf.set(k, new Set()); cellOf.get(k).add(ci); } ci++; }
const NN = (x, y) => x.reduce((s, v, i) => s + (v - y[i]) * (v - y[i]), 0) / 4;
const sameCell = (a, b) => { const A = cellOf.get(key(a)), B = cellOf.get(key(b));
  if (!A || !B) return false; for (const c of A) if (B.has(c)) return true; return false; };

// ── CX1: the event anatomy ────────────────────────────────────────────────────
{
  const inCell = units.filter(u => cellOf.has(key(u)));
  const noCell = units.filter(u => !cellOf.has(key(u)));
  const axisEverywhere = cellOf.get(key(ID)).size === 28 && cellOf.get(key(neg(ID))).size === 28;
  const livesOneCell = lives.every(u => cellOf.get(key(u)).size === 1);
  const cargoMedium = noCell.length === 126 && noCell.every(u => u[0] === 0);
  check('CX1 — THE EVENT ANATOMY: 114 units dwell in cells (112 lives, one cell each; the time axis ±1 resident in ALL 28) and the 126 cell-less units are all hub-0 — THE CARGO SHEET IS THE INTER-CELL MEDIUM: the state sheets + the time axis are the cells; between plaquettes lies exactly the sheet the engine\'s cargo rides',
    planes.size === 28 && inCell.length === 114 && axisEverywhere && livesOneCell && cargoMedium);
}

// the within/cross spectra over cell events
const inCell = units.filter(u => cellOf.has(key(u)));
const w = new Map(), c = new Map();
for (let i = 0; i < inCell.length; i++) for (let j = i + 1; j < inCell.length; j++) {
  const n = NN(inCell[i], inCell[j]);
  const m = sameCell(inCell[i], inCell[j]) ? w : c;
  m.set(n, (m.get(n) || 0) + 1);
}

// ── CX2: the seam law ─────────────────────────────────────────────────────────
{
  const wKeys = [...w.keys()].sort().join(','), cKeys = [...c.keys()].sort().join(',');
  // primitivity: N = 1/2 does not exist (all norms integral — doubled coords force it)
  let integral = true;
  for (let i = 0; i < inCell.length; i++) for (let j = i + 1; j < inCell.length; j++)
    if (!Number.isInteger(NN(inCell[i], inCell[j]))) integral = false;
  check('CX2 — THE SEAM LAW: within-cell spectra exactly {1,3,4}, cross-cell exactly {1,2,3} — THE FULL TIME-QUANTUM (the antipode, N=4) NEVER CROSSES CELLS and THE HALF-QUANTUM (N=2, odd v₂) NEVER STAYS HOME; all interval norms integral, so the half is PRIMITIVE — a coin one flip below the whole, the octonion denomination worn by time',
    wKeys === '1,3,4' && cKeys === '1,2,3' && integral);
}

// ── CX3: the counts ───────────────────────────────────────────────────────────
{
  const crossTotal = [...c.values()].reduce((a, b) => a + b, 0);
  check('CX3 — THE COUNTS: within {168, 168, 57} (null and spacelike each the Matrix number; 57 = 114/2 antipodes); cross {1512, 3024, 1512} — ratio 1:2:1, total 6048 = |U₃(3)| (the identity FLAGGED, the counts exact)',
    w.get(1) === 168 && w.get(3) === 168 && w.get(4) === 57 &&
    c.get(1) === 1512 && c.get(2) === 3024 && c.get(3) === 1512 && crossTotal === 6048);
}

// ── CX4: light-connectivity, perfectly regular ────────────────────────────────
{
  const cellArr = [...planes.values()].map(s => [...s].map(k => units.find(u => key(u) === k)));
  let all12 = true, all4 = true;
  for (let a = 0; a < 28; a++) for (let b = a + 1; b < 28; b++) {
    let full = 0, livesOnly = 0;
    for (const x of cellArr[a]) for (const y of cellArr[b]) if (NN(x, y) === 1) {
      full++;
      if (Math.abs(x[0]) !== 2 && Math.abs(y[0]) !== 2) livesOnly++;   // exclude the shared axis ±1
    }
    if (full !== 12) all12 = false;
    if (livesOnly !== 4) all4 = false;
  }
  check('CX4 — LIGHT-CONNECTIVITY, PERFECTLY REGULAR: every one of the 378 cell-pairs is null-connected — exactly 4 null links between their proper lives and 12 counting the shared-axis mediation, uniformly: light joins every cell to every other in equal measure',
    all12 && all4);
}

// ── CX5: τ extends — the law's verdict ────────────────────────────────────────
{
  const val = (n, p) => { let k = 0; while (n % p === 0 && n > 0) { n /= p; k++; } return k; };
  const tau = (n) => { if (n === 0) return 'origin';
    const d = val(n, 2) * Math.log(2) - val(n, 3) * Math.log(3);
    return Math.abs(d) < 1e-12 ? 'null' : (d > 0 ? 'timelike' : 'spacelike'); };
  // every cross-cell interval gets a type; N=2 is timelike with HALF mass (v₂ = 1, odd)
  const types = new Set([...c.keys()].map(tau));
  const halfIsTimelike = tau(2) === 'timelike' && val(2, 2) % 2 === 1;
  const withinWhole = [...w.keys()].every(n => val(n, 2) % 2 === 0);
  check('CX5 — τ EXTENDS: the causal type reads any cross-cell interval verbatim (cross types = {null, timelike, spacelike}); the seam\'s N=2 is timelike with ODD v₂ — the half time-mass — while every within-cell norm keeps v₂ even (2 inert in every cell): THE CROSS-CELL LAW = THE CELL LAW + THE SEAM HALF-QUANTUM',
    types.size === 3 && halfIsTimelike && withinWhole);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the open stone is laid. The tiled (1,3)\'s events are the state sheets plus');
console.log('  the one time axis; the cargo sheet is the medium between cells. The cell\'s law extends');
console.log('  whole, and the seam mints exactly one new coin — the half time-quantum, primitive,');
console.log('  never at home; while the door\'s full quantum never leaves its cell. Light joins every');
console.log('  cell to every other, four links a pair, and the cross-cell pair-count is the deep');
console.log('  Matrix\'s own order (flagged). Residual, named: the global census across cells.');

console.log(`\ncross-cell-interval.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
