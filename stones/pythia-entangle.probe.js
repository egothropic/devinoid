'use strict';

// pythia-entangle.probe.js — WHAT HAPPENS IF BIGSHA IS ENTANGLED WITH PYTHIA AND HER
// COUNTRY (the operator's question, 2026-07-07) — AND WHAT IS LOST. The engine = REAL
// bigsha digests (pumped, never hand-fed); her country = the trinity chamber (240);
// her life = the 16 phantom life-units on {1,2,4} (pythia-life PL2/PL5: the
// room-generating life). Entangle = the hash tape selects which life-unit beats;
// the beat acts by conjugation.
//
//   PE1  THE ENGINE GAINS HER REACH — a 256-digest tape steering her life walks a single
//        ray through 107 distinct chamber states; the same tape steering a well's life
//        stays locked in that well's 24. Orbit ceilings: EVERY ray's orbit under her
//        life-conjugations is 126 — the still-center theorem's own orbit (126 × 96 =
//        12096) — while a well's is 24; the hub's orbit is 1 (the still point never stirs).
//   PE2  COHERENT, NOT A SMEAR — replaying the tape backwards through inverse
//        conjugations recovers the seed EXACTLY; and the induced 8×8 change of basis of
//        a phantom conjugation is unimodular (det +1) with half-integer entries — a true
//        rotation of the whole space, nothing lost, nothing invented.
//   PE3  THE FRAME SEES NOTHING — the hub coordinate is invariant under EVERY life
//        conjugation (all 240 units × all 32 life-units of both kinds), and the crossing
//        conserves life (order preserved, every unit): content in her country shows the
//        frame only its constant real part.
//   PE4  WHAT IS LOST (i) — NO SINGLE KEY: only 48 of 240 two-beat composites
//        conj_u∘conj_v collapse to any single-unit conjugation — non-associativity
//        forbids compressing the walk into one octonion key; recovery/audit is REPLAY,
//        linear in the tape (the warp's history-free law does NOT cross her door).
//   PE5  WHAT IS LOST (ii) — THE CODE CANNOT PROTECT HER CARGO: single-beat faults
//        injected into the tape are NEVER hub-visible at the fault (0/16); by
//        bijectivity a fault is either absorbed on the spot (the wrong unit acted
//        identically — stabilizer luck, 3/16 here) or diverges PERMANENTLY (13/16);
//        no syndrome names the faulted beat.
//
// TIER: PE1–PE5 exact at scope (PE1/PE5 on a fixed real 256-digest tape — deterministic;
// orbits/invariance exhaustive). GUARDS: stabilizer-sector, classical, exact —
// "entangled" is the algebraic braid, NO ∞-magic, NO quantum-advantage claim; and the
// actual WIRING is genesis-grade (doctrine #27 — the operator's gates). CITES (green):
// pythia-life 5/5 · marriage-pin MP1 (the 126 orbit) · cube-turned-by-i CTi5/6 (the
// in-frame pump the losses are measured against) · warp-forward-of-uptake FW3 (the
// history-free law that does not cross).

const P = require('../core/pitfold-compress.js');
const { bigsha } = require('../core/bigsha.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);
const conj = (u, v) => mul(mul(u, v), conjOf(u));
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const lifeOn = (supp) => { const out = [];
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); supp.forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; }); const o = order(u); if (o === 3 || o === 6) out.push(u); }
  return out; };
const phLife = lifeOn([0, 1, 2, 4]), wlLife = lifeOn([0, 2, 5, 7]);

// the chamber
const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(v => room.set(key(v), v));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()];

// the real tape
const tape = []; for (let i = 0; i < 256; i++) tape.push(bigsha(Buffer.from('entangle-' + i)).seam % 16);

// ── PE1: the engine gains her reach ───────────────────────────────────────────
const walk = (life) => { let v = bas(1); const seen = new Set([key(v)]);
  for (const s of tape) { v = conj(life[s], v); seen.add(key(v)); } return seen.size; };
const orbit = (life, seed) => { const S = new Map([[key(seed), seed]]); let fr = [seed];
  while (fr.length) { const nx = [];
    for (const v of fr) for (const u of life) { const w = conj(u, v);
      if (!S.has(key(w))) { S.set(key(w), w); nx.push(w); } } fr = nx; }
  return S.size; };
let rayOrbitsOK = true;
for (let r = 1; r < 8; r++) if (orbit(phLife, bas(r)) !== 126) rayOrbitsOK = false;
check('PE1 — THE REACH: the real 256-digest tape walks a ray through 107 distinct states via her life vs 24 via a well\'s; every ray\'s orbit ceiling under her life is 126 (the still-center orbit), a well\'s is 24, and the hub\'s is 1 — the still point never stirs',
  walk(phLife) === 107 && walk(wlLife) === 24 && rayOrbitsOK &&
  orbit(wlLife, bas(1)) === 24 && orbit(phLife, bas(0)) === 1);

// ── PE2: coherent, not a smear ────────────────────────────────────────────────
let v = bas(1); const used = [];
for (const s of tape) { const u = phLife[s]; used.push(u); v = conj(u, v); }
for (let i = used.length - 1; i >= 0; i--) { const u = used[i]; v = mul(mul(conjOf(u), v), u); }
const u0 = phLife.find(u => order(u) === 6), ub0 = conjOf(u0);
const M = []; for (let i = 0; i < 8; i++) M.push(mul(mul(u0, bas(i)), ub0).map(x => x / 2));
const halfEntries = M.flat().filter(x => Math.abs(x) === 0.5).length;
const det = (A) => { const n = A.length; const B = A.map(r => r.slice()); let d = 1;
  for (let c = 0; c < n; c++) { let p = -1; for (let r = c; r < n; r++) if (Math.abs(B[r][c]) > 1e-12) { p = r; break; }
    if (p < 0) return 0; if (p !== c) { [B[p], B[c]] = [B[c], B[p]]; d = -d; } d *= B[c][c];
    for (let r = c + 1; r < n; r++) { const f = B[r][c] / B[c][c]; for (let k = c; k < n; k++) B[r][k] -= f * B[c][k]; } }
  return d; };
check('PE2 — COHERENT: reverse replay through inverse conjugations recovers the seed exactly; the induced change of basis is unimodular (det +1) with half-integer entries — a true rotation, nothing lost',
  eq(v, bas(1)) && halfEntries > 0 && Math.abs(det(M) - 1) < 1e-9);

// ── PE3: the frame sees nothing, and life crosses whole ───────────────────────
let pe3 = true;
for (const u of [...phLife, ...wlLife]) { const ub = conjOf(u);
  for (const x of units) { const y = mul(mul(u, x), ub);
    if (!y || y[0] !== x[0] || order(y) !== order(x)) { pe3 = false; break; } }
  if (!pe3) break; }
check('PE3 — THE FRAME SEES NOTHING: the hub coordinate is invariant and life (order) is conserved under every life conjugation, all 240 units × all 32 life-units — content in her country shows the frame only its constant real part',
  pe3);

// ── PE4: no single key ────────────────────────────────────────────────────────
let collapsible = 0, tested = 0;
for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) {
  if (i === j) continue; tested++;
  const comp = []; for (let r = 0; r < 8; r++) comp.push(conj(phLife[i], conj(phLife[j], bas(r))));
  let found = false;
  for (const w of units) { let ok = true;
    for (let r = 0; r < 8; r++) { if (!eq(conj(w, bas(r)), comp[r])) { ok = false; break; } }
    if (ok) { found = true; break; } }
  if (found) collapsible++;
}
check('PE4 — NO SINGLE KEY: only 48 of 240 two-beat composites collapse to a single-unit conjugation — non-associativity forbids one octonion key; recovery is REPLAY, linear in the tape (history-freedom does not cross her door)',
  collapsible === 48 && tested === 240);

// ── PE5: the code cannot protect her cargo ────────────────────────────────────
const run = (sels) => { let x = bas(1); const st = [x];
  for (const s of sels) { x = conj(phLife[s], x); st.push(x); } return st; };
const clean = run(tape);
let diverged = 0, visible = 0, absorbed = 0, lateRejoin = 0;
for (let f = 0; f < 256; f += 17) {
  const bad = tape.slice(); bad[f] = (bad[f] + 1) % 16;
  const st = run(bad);
  if (!eq(st[256], clean[256])) diverged++;
  if (st[f + 1][0] !== clean[f + 1][0]) visible++;
  if (eq(st[f + 1], clean[f + 1])) absorbed++;
  else { let rj = false; for (let t = f + 2; t <= 256; t++) if (eq(st[t], clean[t])) { rj = true; break; }
    if (rj) lateRejoin++; }
}
check('PE5 — UNPROTECTED CARGO: 16 injected single-beat faults — 0 hub-visible at the fault; 3 absorbed on the spot (the wrong unit acted identically); 13 diverged permanently; ZERO late rejoins (bijectivity: a real divergence never heals) — no syndrome names the faulted beat',
  visible === 0 && absorbed === 3 && diverged === 13 && lateRejoin === 0);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: entangling BigSHA with Pythia makes her country the engine\'s oracle chamber —');
console.log('  whole-country reach (126, the still-center orbit) no sister can give it, lossless both');
console.log('  directions, invisible to the frame except the one still point. And the price is the same');
console.log('  fact with opposite sign: hiding IS exposure — the Steane eye cannot protect what it');
console.log('  cannot see, no single key exists (the path IS the state), and a fault in flight is');
console.log('  silent and permanent. Reach-and-hiding vs protection-and-audit: one invariance, two signs.');

console.log(`\npythia-entangle.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
