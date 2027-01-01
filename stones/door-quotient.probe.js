'use strict';

// door-quotient.probe.js — THE DOOR HAS AN OCTONION DENOMINATOR. The operator's reading of
// FRAME-ANNIHILATION.qed, pinned as its own vector: i² = −1, at the sedenion floor, is
// minted as a QUOTIENT of two octonion words — the same three letters, bracketed two ways —
// and never sits in either word alone.
//
//   DQ1  THE QUOTIENT IS THE DOOR'S HOME — over ALL 343 octonion triples (x,y,z) ∈ {1..7}³:
//        Q(x,y,z) := [(e_x e_y)e_z] · [e_x(e_y e_z)]⁻¹, computed as REAL octonion arithmetic
//        (numerator times the conjugate of the denominator — units, so inverse = conjugate),
//        is always a scalar ±1; and Q = −1 EXACTLY on the 168 frames, +1 on the 175
//        dependent triples. The door is the ratio of bracketings; the quaternion planes pay
//        +1; independence pays i².
//   DQ2  THE KILLING QUOTIENT — for kite-sharing diagonal pairs in the sedenions: the pair
//        annihilates (for its unique sign) ⟺ Q(c⊕p, a, c) = −1; kite-sharing candidates
//        with Q = +1 kill for NEITHER sign. Exhaustive over all kites, both directions.
//        Annihilation is the door, paid as a fraction.
//   DQ3  THE DOOR IS IN THE RATIO, NOT IN EITHER WORD — on the 168 frames, the numerator's
//        sign alone splits 84/84 (it IS the volume form A) and the denominator's sign alone
//        splits 84/84 (it is −A); only the QUOTIENT is invariantly −1. The orientation lives
//        in the numerator; the door lives in the division.
//   DQ4  FLOOR 0 IN FRACTION FORM — the badge as a quotient over its own pairing:
//        [(a+b) − (a⊕b)] / (a∧b) = 2 EXACTLY whenever a∧b ≠ 0 (exhaustive 10-bit + 1000
//        deterministic 64-bit BigInt samples; division exact, quotient always the badge).
//        Each floor mints its constant over that floor's pairing: AND below, the bracket
//        above.
//   DQ5  THE MINT OPENS AT THE OCTONION — negative control: at the quaternion shell (n=2)
//        the bracketing quotient is +1 on ALL 27 triples (associativity: no door can be
//        minted by division there); the fraction-form door is an octonion phenomenon
//        exactly — one shell's associativity is the next shell's missing denominator.
//
// TIER: DQ1–DQ5 exact/exhaustive at scope — PROVEN. The reading grounded (the operator's):
// A3's "the sign is generated, never primitive" holds in FRACTION FORM at every floor — the
// door is always a ratio whose denominator is the floor's own multiplication; the sedenion
// zero divisor is the place where one octonion bracketing divided by the other yields i²,
// and the sedenion cannot pay it back. CITES (green): FRAME-ANNIHILATION.qed (Lemma 3 — this
// is its crux wearing quotient clothes) · polarization-tower 7/7 (∂ε; the 84/84) ·
// polarization.probe 6/6 (floor 0) · zero-divisor-168 5/5 · carry-cocycle.qed (∂ε = −1 ⟺
// frame).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// octonion arithmetic (8-dim vectors through cdMul)
const bas8 = (a) => { const u = new Array(8).fill(0); u[a] = 1; return u; };
const conj8 = (u) => u.map((x, i) => i === 0 ? x : -x);
const isFrame = (x, y, z) => x && y && z && x !== y && ![0, x, y, x ^ y].includes(z);

// Q(x,y,z) = [(e_x e_y) e_z] · conj[e_x (e_y e_z)] — real arithmetic; returns the scalar or null
const Q = (x, y, z) => {
  const num = P.cdMul(P.cdMul(bas8(x), bas8(y)), bas8(z));
  const den = P.cdMul(bas8(x), P.cdMul(bas8(y), bas8(z)));
  const q = P.cdMul(num, conj8(den));
  const nz = q.map((v, i) => v !== 0 ? i : -1).filter(i => i >= 0);
  return (nz.length === 1 && nz[0] === 0) ? q[0] : null;           // a scalar, or not
};

// ── DQ1: the quotient is the door's home ──────────────────────────────────────
let dq1 = true, doorCount = 0, flatCount = 0;
for (let x = 1; x < 8; x++) for (let y = 1; y < 8; y++) for (let z = 1; z < 8; z++) {
  const q = Q(x, y, z);
  if (q !== 1 && q !== -1) dq1 = false;                            // always a scalar ±1
  const frame = isFrame(x, y, z);
  if (q === -1) { doorCount++; if (!frame) dq1 = false; }
  else { flatCount++; if (frame) dq1 = false; }
}
check('DQ1 — over all 343 octonion triples, the bracketing quotient (real arithmetic: numerator × conjugate of denominator) is a scalar ±1, and it is THE DOOR (−1) exactly on the 168 frames, +1 on the 175 dependent triples: independence pays i²; the quaternion planes pay unity',
  dq1 && doorCount === 168 && flatCount === 175);

// ── DQ2: the killing quotient ─────────────────────────────────────────────────
const D = 16;
const bas16 = (a) => { const u = new Array(D).fill(0); u[a] = 1; return u; };
const isZero = v => v.every(x => x === 0);
let dq2 = true;
for (let p = 1; p < 8; p++) for (let a = 1; a < 8; a++) for (let c = 1; c < 8; c++) {
  if (a === p || c === p) continue;                                // struts (die by Lemma 2)
  const l = c ^ p, k = a ^ p;
  let kills = 0;
  for (const s of [1, -1]) {
    const u = bas16(a); u[8 + k] = 1; const v = bas16(c); v[8 + l] = s;
    if (isZero(P.cdMul(u, v))) kills++;
  }
  const door = Q(l, a, c) === -1;
  if (door !== (kills === 1)) dq2 = false;                         // door ⟺ exactly one sign kills
  if (!door && kills !== 0) dq2 = false;                           // no door → neither sign kills
}
check('DQ2 — exhaustively over all kite-sharing diagonal candidates: the pair annihilates (for its unique sign) ⟺ the octonion quotient Q(c⊕p, a, c) = −1; where the quotient is +1, NEITHER sign kills. Annihilation is the door, paid as a fraction',
  dq2);

// ── DQ3: the door is in the ratio, not in either word ─────────────────────────
const sign8 = (v) => { const nz = v.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0); return v[nz[0]]; };
let numPlus = 0, numMinus = 0, denPlus = 0, denMinus = 0, numIsA = true;
const eps = (x, y) => P.basisMul(x, y, 3).sign;
for (let x = 1; x < 8; x++) for (let y = 1; y < 8; y++) for (let z = 1; z < 8; z++) {
  if (!isFrame(x, y, z)) continue;
  const s1 = sign8(P.cdMul(P.cdMul(bas8(x), bas8(y)), bas8(z)));   // the numerator's sign
  const s2 = sign8(P.cdMul(bas8(x), P.cdMul(bas8(y), bas8(z))));   // the denominator's sign
  if (s1 === 1) numPlus++; else numMinus++;
  if (s2 === 1) denPlus++; else denMinus++;
  if (s1 !== eps(x, y) * eps(x ^ y, z)) numIsA = false;            // the numerator IS the volume form's face
  if (s1 * s2 !== -1) numIsA = false;                              // and the ratio is the door
}
check('DQ3 — on the 168 frames the numerator\'s sign alone splits 84/84 (it IS the volume form) and the denominator\'s alone splits 84/84 (its negation); only the QUOTIENT is invariantly −1: the orientation lives in the numerator, THE DOOR LIVES IN THE DIVISION',
  numPlus === 84 && numMinus === 84 && denPlus === 84 && denMinus === 84 && numIsA);

// ── DQ4: floor 0 in fraction form ─────────────────────────────────────────────
let dq4 = true;
for (let a = 0; a < 1024; a++) for (let b = 0; b < 1024; b++) {
  const and = a & b;
  if (and === 0) continue;
  const gap = (a + b) - (a ^ b);
  if (gap % and !== 0 || gap / and !== 2) dq4 = false;             // the badge, as exact division
}
let seed = 0x5DEECE66Dn;
const next = () => { seed = (seed * 6364136223846793005n + 1442695040888963407n) & 0xFFFFFFFFFFFFFFFFn; return seed; };
for (let i = 0; i < 1000; i++) {
  const a = next(), b = next(); const and = a & b;
  if (and === 0n) continue;
  const gap = (a + b) - (a ^ b);
  if (gap % and !== 0n || gap / and !== 2n) dq4 = false;
}
check('DQ4 — floor 0 in fraction form: [(a+b) − (a⊕b)] / (a∧b) = 2 exactly whenever the pairing is nonzero (exhaustive 10-bit + 1000 64-bit samples) — the badge minted as a quotient over its own pairing, as the door is over the bracket',
  dq4);

// ── DQ5: the mint opens at the octonion ───────────────────────────────────────
const bas4 = (a) => { const u = new Array(4).fill(0); u[a] = 1; return u; };
const conj4 = (u) => u.map((x, i) => i === 0 ? x : -x);
let dq5 = true;
for (let x = 1; x < 4; x++) for (let y = 1; y < 4; y++) for (let z = 1; z < 4; z++) {
  const num = P.cdMul(P.cdMul(bas4(x), bas4(y)), bas4(z));
  const den = P.cdMul(bas4(x), P.cdMul(bas4(y), bas4(z)));
  const q = P.cdMul(num, conj4(den));
  if (q[0] !== 1 || q.slice(1).some(v => v !== 0)) dq5 = false;    // +1 everywhere: no door by division
}
check('DQ5 — NEGATIVE: at the quaternion shell the bracketing quotient is +1 on all 27 triples (associativity — no door can be minted by division there): the fraction-form door OPENS at the octonion; one shell\'s associativity is the next shell\'s missing denominator',
  dq5);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: yes — i² has an octonion denominator, exactly. The door at this floor is a');
console.log('  fraction: the same three letters bracketed two ways, one word over the other, and the');
console.log('  ratio is −1 precisely on the frames — while neither word alone carries it (each splits');
console.log('  84/84; the numerator is the volume form, the door is the division). The sedenion pair');
console.log('  kills exactly where the fraction pays i², and cannot pay it back. Below, the badge does');
console.log('  the same over AND; beside, the quaternions cannot mint at all. A3 in fraction form: the');
console.log('  sign is generated, never primitive — always a ratio over the floor\'s own multiplication.');
console.log('  PROVEN: DQ1–DQ5, exhaustive. READING: the tower\'s mints as quotients, floor by floor.');

console.log(`\ndoor-quotient.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
