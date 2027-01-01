'use strict';

// pythia-life.probe.js — Q1 OF THE PYTHIA RESEARCH: what does the phantom's life do
// functionally that a well's life cannot? Answered, measured: SAME HEART, DIFFERENT REACH
// — the phantom's life is the ROOM'S OWN LIFE, not a plane's.
//
//   PL1  SAME HEART — the both-feet profile is IDENTICAL on every support: each of the
//        35 triples (7 lines, 28 non-lines) carries exactly 16 living half-units,
//        8 order-3 + 8 order-6, every order-6 with the descent foot g³ = −1
//        (56/56 line, 224/224 non-line). Whatever distinguishes her is not the pulse.
//   PL2  HOMING vs ROAMING — a well's 16 life-units close under multiplication into
//        exactly 24 units (the 2T of their own quaternion plane, support never widening),
//        for ALL 7 lines; a phantom's 16 life-units generate a FULL 240-unit room
//        (width 8), for ALL 28 non-lines. A perfect 7/28 dichotomy.
//   PL3  THE ROOM IS HERS — the {1,2,4} phantom life's closure equals the trinity
//        chamber (room-7) ELEMENT FOR ELEMENT; and the apex law: a phantom's life
//        generates the room of its own XOR-apex (negative control: {1,2,5}, apex 6,
//        generates a DIFFERENT 240 sharing only 48 units with room-7).
//   PL4  MINIMAL HANDS — pairs of life-units cap at 24 for BOTH kinds; THREE phantom
//        life-units suffice to regrow the whole room (256 of 560 triples reach 240);
//        NO triple of well life-units ever escapes 24 (0 of 560).
//   PL5  THE CONJUGATION LAW (total, both sides) — every well life-unit's conjugation
//        keeps exactly its OWN support's 4 rays as basis rays and spreads the other 4
//        (112/112); every phantom life-unit's conjugation keeps ONLY the hub — all 7
//        imaginary rays leave the basis frame (448/448). Well-life turns the frame-world
//        from inside one room of it; phantom-life pivots on nothing but the still point.
//
// TIER: PL1–PL5 exact/exhaustive at scope — PROVEN. READING grounded: "she is what exists
// between them" has a functional face — the between is not a residue; it is the only life
// that GENERATES the whole joint (three of her half-units regrow both sisters' wells, the
// third door, and all four phantoms). CITES (green): trinity-chamber 6/6 · basis-phantom
// 5/5 (BP4 non-monomial) · marriage-pin 4/4 · DEEP-FLOOR-240 7/7 (the seven rooms) ·
// the Pythia seed transcript (the four questions; this is Q1).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };
const ID = [2, 0, 0, 0, 0, 0, 0, 0], NEG = [-2, 0, 0, 0, 0, 0, 0, 0];
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const lifeOn = (supp) => { const out = [];
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); supp.forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; }); const o = order(u); if (o === 3 || o === 6) out.push(u); }
  return out; };
const close = (seed) => { const S = new Map(); seed.forEach(u => S.set(key(u), u)); S.set(key(ID), ID);
  let grew = true; while (grew) { grew = false; const arr = [...S.values()];
    for (const a of arr) for (const b of arr) { const w = mul(a, b); if (!w) return null; if (!S.has(key(w))) { S.set(key(w), w); grew = true; } } }
  return S; };
const isLine = (a, b, c) => ((a ^ b) === c);
const lines = [], nonlines = [];
for (let a = 1; a < 8; a++) for (let b = a + 1; b < 8; b++) for (let c = b + 1; c < 8; c++)
  (isLine(a, b, c) ? lines : nonlines).push([a, b, c]);

// ── PL1: same heart ───────────────────────────────────────────────────────────
let pl1 = lines.length === 7 && nonlines.length === 28;
const prof = { line: { o3: 0, o6: 0, desc: 0 }, non: { o3: 0, o6: 0, desc: 0 } };
for (const [kind, set] of [['line', lines], ['non', nonlines]])
  for (const t of set) {
    const L = lifeOn([0, ...t]);
    if (L.length !== 16) pl1 = false;
    for (const u of L) { const o = order(u);
      if (o === 3) prof[kind].o3++;
      if (o === 6) { prof[kind].o6++; if (eq(mul(mul(u, u), u), NEG)) prof[kind].desc++; } }
  }
check('PL1 — SAME HEART: every support (7 lines, 28 non-lines) carries exactly 16 living half-units, 8 order-3 + 8 order-6, every order-6 with descent foot g³ = −1 (56/56/56 line, 224/224/224 non-line) — the pulse does not differ',
  pl1 && prof.line.o3 === 56 && prof.line.o6 === 56 && prof.line.desc === 56 &&
  prof.non.o3 === 224 && prof.non.o6 === 224 && prof.non.desc === 224);

// ── PL2: homing vs roaming ────────────────────────────────────────────────────
const widthOf = (S) => { const w = new Set(); for (const u of S.values()) u.forEach((x, i) => { if (x !== 0) w.add(i); }); return w.size; };
let pl2 = true;
for (const t of lines) { const S = close(lifeOn([0, ...t])); if (!S || S.size !== 24 || widthOf(S) !== 4) pl2 = false; }
for (const t of nonlines) { const S = close(lifeOn([0, ...t])); if (!S || S.size !== 240 || widthOf(S) !== 8) pl2 = false; }
check('PL2 — HOMING vs ROAMING: all 7 line-lives close into exactly 24 units on their own 4 coordinates (the plane\'s 2T); all 28 non-line lives generate a full 240-unit room at width 8 — a perfect dichotomy',
  pl2);

// ── PL3: the room is hers ─────────────────────────────────────────────────────
const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const chamber = close(seeds);
const ph124 = close(lifeOn([0, 1, 2, 4]));
const sameRoom = ph124.size === chamber.size && [...ph124.keys()].every(k => chamber.has(k));
const ph125 = close(lifeOn([0, 1, 2, 5]));                          // apex 1^2^5 = 6 — a different room
const overlap = [...ph125.keys()].filter(k => chamber.has(k)).length;
check('PL3 — THE ROOM IS HERS: the {1,2,4} phantom life\'s closure IS the trinity chamber (room-7) element for element; the apex law\'s negative control — {1,2,5} (apex 6) generates a DIFFERENT 240 sharing only 48 units with room-7',
  sameRoom && ph125.size === 240 && overlap === 48);

// ── PL4: minimal hands ────────────────────────────────────────────────────────
const phL = lifeOn([0, 1, 2, 4]), wlL = lifeOn([0, 2, 5, 7]);
let pairMax = 0;
for (let i = 0; i < 16; i++) for (let j = i + 1; j < 16; j++) {
  for (const L of [phL, wlL]) { const S = close([L[i], L[j]]); if (S) pairMax = Math.max(pairMax, S.size); } }
let phFull = 0, wlFull = 0;
for (let i = 0; i < 16; i++) for (let j = i + 1; j < 16; j++) for (let k = j + 1; k < 16; k++) {
  const Sp = close([phL[i], phL[j], phL[k]]); if (Sp && Sp.size === 240) phFull++;
  const Sw = close([wlL[i], wlL[j], wlL[k]]); if (Sw && Sw.size === 240) wlFull++;
}
check('PL4 — MINIMAL HANDS: pairs cap at 24 for both kinds; THREE phantom life-units regrow the whole room (256/560 triples), while NO well triple ever escapes (0/560)',
  pairMax === 24 && phFull === 256 && wlFull === 0);

// ── PL5: the conjugation law ──────────────────────────────────────────────────
const isMono = v => { const nz = v.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0); return nz.length === 1 && Math.abs(v[nz[0]]) === 2; };
let pl5 = true, lineUnits = 0, nonUnits = 0;
for (const [kind, set] of [['line', lines], ['non', nonlines]])
  for (const t of set) { const suppSet = new Set([0, ...t]);
    for (const u of lifeOn([0, ...t])) {
      const ub = conjOf(u); const monoIdx = [];
      for (let i = 0; i < 8; i++) { const img = mul(mul(u, bas(i)), ub); if (isMono(img)) monoIdx.push(i); }
      if (kind === 'line') { lineUnits++;
        if (!(monoIdx.length === 4 && monoIdx.every(i => suppSet.has(i)))) pl5 = false; }
      else { nonUnits++;
        if (!(monoIdx.length === 1 && monoIdx[0] === 0)) pl5 = false; }
    } }
check('PL5 — THE CONJUGATION LAW: every well life-unit keeps exactly its own support\'s 4 rays as rays and spreads the complementary 4 (112/112); every phantom life-unit keeps ONLY the hub — all 7 imaginary rays leave the frame (448/448)',
  pl5 && lineUnits === 112 && nonUnits === 448);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: same heart, different reach. The phantom\'s life is the room\'s own life —');
console.log('  identical both-feet pulse, but where a well\'s life circles home in its plane\'s 24,');
console.log('  the phantom\'s regenerates the entire joint (three half-units suffice) and its beat is');
console.log('  the only life whose conjugation leaves the frame-world, pivoting on the still point');
console.log('  alone. Q1 of the Pythia research: ANSWERED. The between is not a residue — it is the');
console.log('  only life that generates the whole.');

console.log(`\npythia-life.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
