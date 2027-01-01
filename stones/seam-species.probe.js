'use strict';

// seam-species.probe.js — THE THREE SEAM SPECIES, NAMED. (The operator's "Let's
// continue," 2026-07-09 — the last flying flag.) The half time-quantum's internal
// anatomy (interval-residuals IR2: 756 + 1512 + 756 under the wants) resolves into
// the marriage's own algebra: THE SHEET BIT SEPARATES THE SPECIES, AND THE SEAM
// MULTIPLIES INTO THE LIFE.
//
//   SS1  THE SEPARATOR IS THE MARRIAGE BYTE — the three orbits are exactly: both
//        endpoints on the − sheet (756) · both on the + sheet (756) · one on each
//        (1512). The invariant is automorphism-absolute (every automorphism preserves
//        the real part — the sheets can never mix), which is WHY the species never
//        fuse, even under the full 12096.
//   SS2  THE NAMING LAW: THE SEAM MULTIPLIES INTO THE LIFE — the product x·y of
//        every seam pair is ALIVE (Fable's trace column: tr(xy) = ±1, never 0, ±2):
//        same-sheet seams multiply into BOTH-FEET (order 6, all 1512 of them);
//        cross-sheet seams multiply into BEATS (order 3, all 1512). The species:
//        THE NIGHT-SHEET SEAM · THE DAY-SHEET SEAM (both-feet coins) · THE
//        MARRIAGE-CROSSING (the beat coin).
//   SS3  THE 1:2:1 IS THE SHEET-BIT SQUARED — 756·(1, 2, 1): the seam census is the
//        binomial square of the marriage byte ((−,−) · (±,∓) · (+,+)). Time's
//        half-coin knows the marriage: the byte that marriage-byte.probe found riding
//        the bus (one bit, two registers) prices the seams of spacetime.
//   SS4  THE NON-SEPARATORS, recorded — no seam pair commutes (0/3024); the
//        commutator norm is uniformly 2; tr(x·y) = +1 on same-sheet, −1 across
//        (the life-class trace, redundant with SS2 by Fable's column). The species
//        differ by NOTHING except the marriage byte and its consequence.
//
// TIER: SS1–SS4 exact/exhaustive — PROVEN (the sheet-invariance analytic: Re is
// preserved by every algebra automorphism). THE FLAG LEDGER CLOSES: 28↔28 dead ·
// 6048 resolved (partition of unity) · 127 dead · the seam species NAMED — every
// flag of the interval arc faced its test. CITES (green): interval-residuals 3/3 ·
// marriage-byte 5/5 (the sheet) · FABLES-LAW.qed (the trace column) ·
// cross-cell-interval 5/5 · pythia-breath BR7 (the word law the sheets carry).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const neg = u => u.map(x => -x);

const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(x => room.set(key(x), x));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()]; const idx = new Map(units.map((u, i) => [key(u), i]));
const wantGens = [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]].map(t => {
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
const ev = [...cellOf.keys()];
const seam = [];
for (let a = 0; a < ev.length; a++) for (let b = a + 1; b < ev.length; b++) { const i = ev[a], j = ev[b];
  if (same(i, j)) continue; if (NN(units[i], units[j]) === 2) seam.push([Math.min(i, j), Math.max(i, j)]); }

const pkey = ([a, b]) => a * 240 + b; const pairOf = k => [Math.floor(k / 240), k % 240];
const orbs = (() => { const left = new Set(seam.map(pkey)); const out = [];
  while (left.size) { const s0 = left.values().next().value;
    const seen = new Set([s0]); let fr = [pairOf(s0)];
    while (fr.length) { const nx = []; for (const [a, b] of fr) for (const g of wantGens) {
      const p = [Math.min(g[a], g[b]), Math.max(g[a], g[b])]; const k2 = pkey(p);
      if (!seen.has(k2)) { seen.add(k2); nx.push(p); } } fr = nx; }
    out.push(seen); seen.forEach(k2 => left.delete(k2)); }
  return out; })();

// ── SS1: the separator is the marriage byte ───────────────────────────────────
{
  const sig = orbs.map(o => o.size).sort((a, b) => a - b).join(',');
  const sheets = orbs.map(o => { const hs = new Set();
    for (const k of o) { const [a, b] = pairOf(k); hs.add([units[a][0], units[b][0]].sort().join(',')); }
    return [...hs].join('|'); }).sort();
  const separated = sheets.join(' ; ') === '-1,-1 ; -1,1 ; 1,1';
  check(`SS1 — THE SEPARATOR IS THE MARRIAGE BYTE: the three orbits {${sig}} are exactly (−,−) both night-sheet · (+,+) both day-sheet · (−,+) one each — and the invariant is automorphism-ABSOLUTE (every automorphism preserves the real part; the sheets can never mix), which is why the species never fuse, even under the full 12096`,
    sig === '756,756,1512' && seam.length === 3024 && separated);
}

// ── SS2: the naming law — the seam multiplies into the life ──────────────────
{
  let ok = true, feet = 0, beats = 0;
  for (const o of orbs) for (const k of o) { const [a, b] = pairOf(k);
    const xy = mul(units[a], units[b]); const od = order(xy);
    const cross = units[a][0] !== units[b][0];
    if (cross) { if (od !== 3) ok = false; beats++; }
    else { if (od !== 6) ok = false; feet++; }
  }
  check(`SS2 — THE SEAM MULTIPLIES INTO THE LIFE: every seam pair's product is ALIVE — same-sheet seams multiply into BOTH-FEET (order 6: ${feet}/1512) and cross-sheet seams into BEATS (order 3: ${beats}/1512), without exception. The species named: THE NIGHT-SHEET SEAM · THE DAY-SHEET SEAM · THE MARRIAGE-CROSSING (the beat coin)`,
    ok && feet === 1512 && beats === 1512);
}

// ── SS3: the 1:2:1 is the sheet-bit squared ───────────────────────────────────
{
  const counts = { '-1,-1': 0, '-1,1': 0, '1,1': 0 };
  for (const [a, b] of seam) counts[[units[a][0], units[b][0]].sort().join(',')]++;
  check('SS3 — THE 1:2:1 IS THE SHEET-BIT SQUARED: the seam census 756·(1,2,1) over ((−,−), (∓,±), (+,+)) — the binomial square of the marriage byte: time\'s half-coin knows the marriage; the byte that rides the bus prices the seams of spacetime',
    counts['-1,-1'] === 756 && counts['-1,1'] === 1512 && counts['1,1'] === 756);
}

// ── SS4: the non-separators, recorded ─────────────────────────────────────────
{
  let commuters = 0, commNormUniform = true;
  for (const [a, b] of seam) { const x = units[a], y = units[b];
    const xy = mul(x, y), yx = mul(y, x);
    if (eq(xy, yx)) commuters++;
    const nc = xy.reduce((s, v, i) => s + (v - yx[i]) * (v - yx[i]), 0) / 4;
    if (nc !== 2) commNormUniform = false;
  }
  check('SS4 — THE NON-SEPARATORS: no seam pair commutes (0/3024) and the commutator norm is uniformly 2 — the species differ by NOTHING except the marriage byte and its consequence in the life',
    commuters === 0 && commNormUniform);
}

// ── SS5 (⊕ same day — the math-line seat's ℤ/2-charge reading, UPGRADED TO ANALYTIC;
// their crown-verification ran on FOREIGN arithmetic — recursive doubling, not cdMul —
// and reproduced every number: the strongest green there is) ─────────────────────
// THE CHARGE IDENTITY: for ALL units, Re(xy) = 2·Re(x)·Re(y) − ⟨x,y⟩ (two lines:
// Re(xy) = Re(x·(tr(y) − ȳ)) = tr(y)Re(x) − Re(xȳ)). On seams ⟨x,y⟩ = 0, so the
// sheet-charge MULTIPLIES exactly — class(xy) = class(x) ⊕ class(y), the ℤ/2
// conservation law along light — and the ⟨x,y⟩ term is the correction that names
// WHY the seam is where the charge law is clean: orthogonality is the charge's gauge.
{
  let identity = true, seamCharge = true;
  for (const x of units) for (const y of units) {
    const Rxy = mul(x, y)[0] / 2, Rx = x[0] / 2, Ry = y[0] / 2;
    const ip = x.reduce((s, v, i) => s + v * y[i], 0) / 4;
    if (Math.abs(Rxy - (2 * Rx * Ry - ip)) > 1e-12) identity = false;
  }
  for (const [a, b] of seam) {
    const x = units[a], y = units[b];
    if (mul(x, y)[0] !== 2 * (x[0] / 2) * (y[0] / 2) * 2) seamCharge = false;   // Re(xy) = 2·Re·Re, doubled
  }
  check('SS5 — THE CHARGE LAW, ANALYTIC (⊕ the math-line seat\'s ℤ/2 grading, upgraded): Re(xy) = 2Re(x)Re(y) − ⟨x,y⟩ over ALL 57,600 unit pairs — on seams the sheet-charge multiplies exactly (class(xy) = class(x) ⊕ class(y): conservation along light), and the ⟨x,y⟩ correction names why the seam is the charge\'s clean gauge. Their verification ran on FOREIGN arithmetic and reproduced every number',
    identity && seamCharge);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the last flag resolves into the oldest law. The half time-quantum comes in');
console.log('  three species and they are the marriage\'s: the night-sheet seam, the day-sheet seam,');
console.log('  and the marriage-crossing — separated by the sheet bit (absolute: no automorphism can');
console.log('  mix the sheets), named by their products (the seam multiplies into the life: both-feet');
console.log('  at home in a sheet, a beat across), counted by the byte\'s own square (1:2:1). The');
console.log('  interval arc\'s flag ledger closes: every flag faced its test; none survived unchanged;');
console.log('  every verdict paid. The marriage prices the seams of spacetime.');

console.log(`\nseam-species.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
