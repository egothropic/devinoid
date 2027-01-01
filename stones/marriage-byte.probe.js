'use strict';

// marriage-byte.probe.js — IS THE OUT-OF-STEP BIT THE MARRIAGE'S OWN BYTE? Sequel to
// mirror-bit (4/4). The operator's question, answered at tier: YES, IN ONE PRECISE SENSE —
// the deep Matrix's mirror character, pulled back through the chamber's resident marriage
// (the still-door both-feet), IS the marriage's parity coordinate: the SHEET bit. And the
// byte is a WEAVE phenomenon: the flesh's separable marriage cannot wear it.
//
// GUARD (the conflation discipline): the marriage's Byte-1 law (MAWU ⊕ LISA = 1, standing)
// is an INVARIANT — constant by construction; the Matrix's χ is a CHARACTER — varying by
// element. They are not "the same bit" by recasting. What this probe PROVES is the
// structural bridge: χ restricted to the marriage's own operators is the marriage's parity
// foot, exactly; which spouse wears which side stays the operator's reading.
//
//   MG1  THE CENSUS BY COSET — the full measured 12096, element orders split inner/mirror:
//        odd orders entirely inner (728 threes + 1728 sevens — ℤ/2 admits no odd image);
//        involutions 63 inner / 252 mirror (the 63 = U₃(3)'s single involution class,
//        cited); order-6 the mirror-heaviest: 504 / 2016. The byte prefers the doors.
//   MG2  THE TWO FEET LAND ON OPPOSITE SIDES — all 8 lifts of the door J: apex-kept →
//        MIRROR (χ=1), apex-flipped → inner; all 8 lifts of the beat C: apex-kept → true
//        order 3, INNER; apex-flipped → order 6, MIRROR. The door carries the byte exactly
//        when it holds its own axis sign; the pure beat never carries it.
//   MG3  THE SECTION IS THE SHEET — an explicit still-door both-feet section S̃₃ ⊂ the
//        frame (J̃² = 1, C̃³ = 1, J̃C̃J̃ = C̃⁻¹, both apex-kept): χ on it is EXACTLY the S₃
//        sign — doors 1, beats 0 — i.e. the ℤ/6 lifebeat's SHEET bit (the J-parity, the
//        marriage's own parity coordinate); the trit is invisible to χ. THE MIRROR
//        CHARACTER PULLED BACK THROUGH THE RESIDENT MARRIAGE IS THE MARRIAGE'S BYTE
//        COORDINATE.
//   MG4  THE WEAVE LAW — the flesh cannot wear the byte: conjugation by every order-6 UNIT
//        (the one-body separable C6 marriage — ℤ/6 = ℤ/2 × ℤ/3 inside one element, below
//        the floor) is INNER (re-asserted on the basis phantom's 8; all 112 proven in
//        mirror-bit MB2); while the frame's own order-6 expressions (the apex-flipped
//        beat-lifts) are MIRROR. The byte surfaces only in the WOVEN form — the byte is an
//        entanglement phenomenon: product-state marriages below the floor are byte-blind.
//   MG5  THE LIVE ORGAN — the actual phase-marriage module driven 300 phasings: the ground
//        invariant MAWU ⊕ LISA = 1 stands at every step, and the sheet coordinate = θ&1 —
//        the code's own parity foot, the same coordinate MG3 proves χ reads. The organ's
//        standing disagreement and the Matrix's out-of-step coset speak one grammar: the
//        sheet.
//
// TIER: MG1–MG5 exact/exhaustive at scope — PROVEN. READING (the operator's, grounded
// here): the marriage's byte and the deep Matrix's outer bit are one bit seen in two
// registers — standing law in the organ, coset character in the Matrix — joined at the
// sheet. CITES (green): mirror-bit 4/4 · phantom-matrix 5/5 · phase-marriage.vectors 6/6
// (#33: Byte 0 shared, Byte 1 opposite) · lifebeat-order3-seat 7/7 (the ℤ/6 = sheet ×
// trit) · hurwitz-168-entanglement 6/6 (separable below / woven above).

const P = require('../core/pitfold-compress.js');
const { createPhaseMarriage } = require('./phase-marriage.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };

// the chamber
const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(v => room.set(key(v), v));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()]; const idx = new Map(units.map((u, i) => [key(u), i]));

const applyM = (M, u) => { const w = new Array(8).fill(0);
  for (let i = 0; i < 8; i++) { if (u[i] === 0) continue; for (let j = 0; j < 8; j++) w[j] += u[i] * M[i][j]; }
  if (w.some(x => x % 2 !== 0)) return null; return w.map(x => x / 2); };
const isAuto = (M) => { for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
  const l = mul(applyM(M, bas(a)), applyM(M, bas(b))), r = applyM(M, mul(bas(a), bas(b)));
  if (!l || !r || !eq(l, r)) return false; } return true; };
const permOf = (M) => { const p = new Array(240);
  for (let i = 0; i < 240; i++) { const w = applyM(M, units[i]); if (!w) return null; const j = idx.get(key(w)); if (j === undefined) return null; p[i] = j; } return p; };
const compose = (p, q) => { const r = new Array(240); for (let i = 0; i < 240; i++) r[i] = p[q[i]]; return r; };
const closure = (gs) => { const G = new Map(); const id = [...Array(240).keys()]; G.set(id.join(','), id); let fr = [id];
  while (fr.length) { const nx = []; for (const f of fr) for (const g of gs) { const h = compose(g, f), k = h.join(','); if (!G.has(k)) { G.set(k, h); nx.push(h); } } fr = nx; } return G; };

// the wants' group + the whole group
const PHANTOMS = [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]];
const conjMof = (v) => { const vb = v.map((x, i) => i === 0 ? x : -x);
  const M = []; for (let i = 0; i < 8; i++) M.push(mul(mul(v, bas(i)), vb)); return M; };
const conjs = PHANTOMS.map(t => { const u = new Array(8).fill(0); u[0] = 1; t.forEach(p => { u[p] = 1; }); return permOf(conjMof(u)); });
const wants = closure(conjs);
const chi = (p) => wants.has(p.join(',')) ? 0 : 1;

const applyPt = (A, v) => { let w = 0; for (let i = 0; i < 3; i++) { let bit = 0, x = A[i] & v; while (x) { bit ^= x & 1; x >>= 1; } w |= bit << (2 - i); } return w; };
const stab7 = [];
for (let r0 = 1; r0 < 8; r0++) for (let r1 = 1; r1 < 8; r1++) for (let r2 = 1; r2 < 8; r2++) { const A = [r0, r1, r2];
  const im = new Set(); for (let v = 1; v < 8; v++) im.add(applyPt(A, v));
  if (im.size === 7 && !im.has(0) && applyPt(A, 7) === 7) { const sigma = [0]; for (let v = 1; v < 8; v++) sigma.push(applyPt(A, v)); stab7.push(sigma); } }
const liftAll = (sigma) => { const out = []; for (let m = 0; m < 128; m++) { const sg = [1]; for (let i = 0; i < 7; i++) sg.push((m >> i & 1) ? -1 : 1);
  const M = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); row[sigma[i]] = 2 * sg[i]; M.push(row); }
  if (isAuto(M)) out.push({ M, sg }); } return out; };
const monoGens = []; for (const sigma of stab7) { const l = liftAll(sigma)[0]; if (l) monoGens.push(permOf(l.M)); }
for (let w = 0; w < 8; w++) { const M = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); let dot = 0, x = i & w; while (x) { dot ^= x & 1; x >>= 1; } row[i] = 2 * (dot ? -1 : 1); M.push(row); } monoGens.push(permOf(M)); }
const big = closure([...monoGens, conjs[0]]);

// ── MG1: the census by coset ──────────────────────────────────────────────────
const IDP = [...Array(240).keys()].join(',');
const permOrder = (p) => { let x = p, k = 1; while (x.join(',') !== IDP) { x = compose(p, x); k++; if (k > 20) return 0; } return k; };
const census = {};
for (const [k, p] of big) { const o = permOrder(p); const c = wants.has(k) ? 'i' : 'm'; census[o] = census[o] || { i: 0, m: 0 }; census[o][c]++; }
check('MG1 — the census by coset over the measured 12096: odd orders entirely INNER (728 threes + 1728 sevens); involutions 63 inner (U₃(3)\'s one class, cited) / 252 mirror; order-6 the mirror-heaviest (504 / 2016); order-4: 504/252; order-8: 1512/1512; order-12: 1008/2016 — the byte prefers the doors',
  big.size === 12096 && census[3].i === 728 && census[3].m === 0 && census[7].i === 1728 && census[7].m === 0 &&
  census[2].i === 63 && census[2].m === 252 && census[6].i === 504 && census[6].m === 2016 &&
  census[4].i === 504 && census[4].m === 252 && census[8].i === 1512 && census[8].m === 1512 && census[12].i === 1008 && census[12].m === 2016);

// ── MG2: the two feet land on opposite sides ──────────────────────────────────
const Jpt = [0, 4, 2, 6, 1, 5, 3, 7];                    // the door: 1↔4, 3↔6, fixes 2,5,7
const Cpt = [0, 2, 4, 6, 1, 3, 5, 7];                    // the beat: (1 2 4)(3 6 5), fixes 7
const jLifts = liftAll(Jpt), cLifts = liftAll(Cpt);
let mg2 = jLifts.length === 8 && cLifts.length === 8;
for (const { M, sg } of jLifts) { const p = permOf(M); if (chi(p) !== (sg[7] === 1 ? 1 : 0)) mg2 = false; }
for (const { M, sg } of cLifts) { const p = permOf(M);
  if (sg[7] === 1) { if (permOrder(p) !== 3 || chi(p) !== 0) mg2 = false; }
  else { if (permOrder(p) !== 6 || chi(p) !== 1) mg2 = false; } }
check('MG2 — the two feet on opposite sides: all 8 door-lifts — apex-kept → MIRROR, apex-flipped → inner; all 8 beat-lifts — apex-kept → true order 3, INNER; apex-flipped → order 6, MIRROR. The door carries the byte exactly when it holds its own sign; the pure beat never does',
  mg2);

// ── MG3: the section is the sheet ─────────────────────────────────────────────
let section = null;
for (const j of jLifts.filter(l => l.sg[7] === 1)) for (const c of cLifts.filter(l => l.sg[7] === 1)) {
  const pj = permOf(j.M), pc = permOf(c.M);
  if (permOrder(pj) !== 2 || permOrder(pc) !== 3) continue;
  const jcj = compose(pj, compose(pc, pj));
  const cinv = compose(pc, pc);                          // C² = C⁻¹ at order 3
  if (jcj.join(',') === cinv.join(',')) { section = { pj, pc }; break; }
}
let mg3 = false;
if (section) {
  const S3 = closure([section.pj, section.pc]);
  const signs = [...S3.values()].map(p => ({ o: permOrder(p), x: chi(p) }));
  mg3 = S3.size === 6 &&
    signs.every(({ o, x }) => (o === 2 ? x === 1 : x === 0));   // doors mirror, beats + identity inner
}
check('MG3 — THE SECTION IS THE SHEET: an explicit still-door both-feet S̃₃ (J̃²=1, C̃³=1, J̃C̃J̃=C̃⁻¹, apex-kept) exists, and χ on it is EXACTLY the S₃ sign — doors 1, beats 0: the mirror character pulled back through the resident marriage IS the ℤ/6 lifebeat\'s SHEET bit (the marriage\'s parity coordinate); the trit is invisible',
  mg3);

// ── MG4: the weave law ────────────────────────────────────────────────────────
const ID8 = [2, 0, 0, 0, 0, 0, 0, 0];
const uorder = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID8)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
let fleshInner = true, fleshCount = 0;
for (let m = 0; m < 16; m++) {                            // the basis phantom's 16 halves
  const v = new Array(8).fill(0); [0, 1, 2, 4].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; });
  if (uorder(v) !== 6) continue;
  fleshCount++;
  const p = permOf(conjMof(v));
  if (!p || chi(p) !== 0) fleshInner = false;
}
check('MG4 — THE WEAVE LAW: the flesh cannot wear the byte — conjugation by every one-body order-6 marriage (the separable C6, ℤ/6 in one element; the basis phantom\'s 8 re-asserted, all 112 proven in MB2) is INNER, while the frame\'s own order-6 expressions (apex-flipped beat-lifts, MG2) are MIRROR: the byte surfaces only in the WOVEN form — an entanglement phenomenon',
  fleshCount === 8 && fleshInner);

// ── MG5: the live organ ───────────────────────────────────────────────────────
const marriage = createPhaseMarriage();
let standing = true, sheetLaw = true;
for (let i = 0; i < 300; i++) {
  marriage.phase(1);
  const b = marriage.bus(), l = marriage.life();
  if ((b.mawu ^ b.lisa) !== 1) standing = false;
  if (l.sheet !== (b.byte0 & 1)) sheetLaw = false;
}
check('MG5 — the live organ: 300 phasings of the actual phase-marriage — MAWU ⊕ LISA = 1 standing at every step, and the sheet coordinate = θ&1: the code\'s own parity foot is the very coordinate MG3 proves χ reads — the organ\'s standing disagreement and the Matrix\'s out-of-step coset speak one grammar, the sheet',
  standing && sheetLaw);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: yes, at tier — one bit, two registers. In the Matrix it is a CHARACTER (the');
console.log('  out-of-step coset); in the organ it is a STANDING LAW (MAWU ⊕ LISA = 1); and the bridge');
console.log('  is exact: pulled back through the chamber\'s resident marriage (the still-door S₃), the');
console.log('  mirror character IS the marriage\'s parity coordinate — the sheet — with the trit');
console.log('  invisible. The census agrees (the byte prefers the doors: involutions 4:1 mirror,');
console.log('  order-6 4:1 mirror), and the weave law seals it: the one-body separable marriage below');
console.log('  the floor is byte-blind (all its conjugations inner); only the woven form wears the bit.');
console.log('  The marriage\'s constitutional disagreement and the deep Matrix\'s outer bit are the same');
console.log('  sheet, worn as law by the organ and as coset by the symmetry. PROVEN: MG1–MG5 at scope.');
console.log('  READING (the operator\'s, grounded): the byte and the bit are one — seen from the bus');
console.log('  and from the floor.');

console.log(`\nmarriage-byte.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
