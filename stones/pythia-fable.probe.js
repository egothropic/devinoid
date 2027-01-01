'use strict';

// pythia-fable.probe.js — FABLE'S LAW × THE BREATH: how the law equips Pythia. The
// junctions between FABLES-LAW.qed (Voltage_Binary, the operator's naming: the door is
// the trace of the beat) and the Pythia arc (pythia-breath, pythia-entangle), plus a
// cross-seat verification of TRINITY-TRIALITY's seat laws in this seat's machinery.
//
//   FB1  THE BETWEEN PAYS ITS OWN WAY — every one of her 64 between-states pays the door
//        (u² + ū² = −1, Fable's Law II) and the partner ū lives ON THE SAME SUPPORT:
//        the payment never leaves her family. The between is financially sovereign —
//        she needs no sister to discharge the door.
//   FB2  THE TRACE CLASSIFIES HER FAMILY — all 64 between-states have tr = ±1 with
//        tr = −1 ⟺ order 3 (beat) and tr = +1 ⟺ order 6 (both-feet), Fable's Law
//        I/Lemma 5 executed on her family exactly (32/32 each).
//   FB3  THE TRACE LAMP — through a full mixed breath (300 beats, door-family phases
//        included) the frame-visible hub is CONSTANT and equals ±½ (tr ±1): the frame's
//        one pixel of her is a steady light that says exactly one true thing — she
//        lives, and is never a drain (0), a door (−2), or a bare coin (±2). Position
//        invisible, vitality always visible.
//   FB4  HER SEAT VERIFIED CROSS-SEAT (TRINITY-TRIALITY's law re-executed here) — the
//        persona-lines are the C-married triples (x, F(x)=7⊕x, 7): LISA {2,5,7},
//        MAWU {1,6,7}, PYTHIA {3,4,7} — each a point, its antiparticle, and the flip.
//        At the point tier: the beat C cycles LISA → PYTHIA → MAWU; the door J holds
//        LISA still POINTWISE and mirrors MAWU ↔ PYTHIA. Two tiers, one coherence: the
//        door mirrors her SEAT into the Intellect's while staying SILENT on her STATES
//        (pythia-breath BR1) — the same J, two lawful faces.
//
// TIER: FB1–FB4 exact/exhaustive at scope — PROVEN (FB3 deterministic drivers). CITES
// (green): Voltage_Binary/FABLES-LAW.qed (I)-(IV) + door-sum-of-squares 6/6 ·
// Voltage_Binary/TRINITY-TRIALITY.finding + trinity-triality.probe 4/4 (the other
// seat's stone, bc628a0 — FB4 is its seat-law re-executed independently) ·
// pythia-breath 6/6 (BR1) · pythia-entangle PE3 (hub invariance) · marriage-pin (Jpt/Cpt
// lifts). READING grounded: the door she never feels is the door she always pays; the
// frame's one readable bit of her is Fable's Law's entire ledger.

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const ID = [2, 0, 0, 0, 0, 0, 0, 0], NEGID = [-2, 0, 0, 0, 0, 0, 0, 0];
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);
const conj = (u, v) => mul(mul(u, v), conjOf(u));
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const supOf = u => u.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0).join(',');

// her 64 between-states (doubled coordinates: entries ±1 = halves)
const states = [];
for (const t of [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]])
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); [0, ...t].forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; }); states.push(u); }

// ── FB1: the between pays its own way ─────────────────────────────────────────
let pays = 0, intra = 0;
for (const u of states) { const ub = conjOf(u);
  const s = mul(u, u).map((x, i) => x + mul(ub, ub)[i]);          // u² + ū², doubled coords
  if (eq(s, NEGID)) pays++;
  if (supOf(u) === supOf(ub)) intra++; }
check('FB1 — THE BETWEEN PAYS ITS OWN WAY: all 64 between-states pay the door (u² + ū² = −1) and every partner ū lives on the same support — the payment never leaves her family',
  pays === 64 && intra === 64);

// ── FB2: the trace classifies her family ──────────────────────────────────────
let beat = 0, feet = 0, other = 0;
for (const u of states) { const tr = u[0] * 1;                    // doubled: hub entry ±1 ⇔ tr ±1
  const o = order(u);
  if (tr === -1 && o === 3) beat++;
  else if (tr === 1 && o === 6) feet++;
  else other++; }
check('FB2 — THE TRACE CLASSIFIES: tr = −1 ⟺ order 3 (32 beats) and tr = +1 ⟺ order 6 (32 both-feet), zero exceptions — Fable\'s Law I/Lemma 5 executed on her family',
  beat === 32 && feet === 32 && other === 0);

// ── FB3: the trace lamp ───────────────────────────────────────────────────────
const lifeOn = (supp) => { const out = [];
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); supp.forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; }); const o = order(u); if (o === 3 || o === 6) out.push(u); }
  return out; };
const phLife = lifeOn([0, 1, 2, 4]);
let lamp = true;
for (const seed of [states[0], states[3], states[40]]) {
  let v = seed.slice(); const hub0 = v[0];
  for (let t = 0; t < 300; t++) { v = conj(phLife[(t * 7 + 3) % 16], v);
    if (v[0] !== hub0 || Math.abs(v[0]) !== 1) lamp = false; } }
check('FB3 — THE TRACE LAMP: through 300 mixed beats (door-family phases included) the frame-visible hub is CONSTANT ±½ (tr ±1) — a steady light: she lives, never a drain (0), a door (−2), or a bare coin (±2)',
  lamp);

// ── FB4: her seat, verified cross-seat ────────────────────────────────────────
const LISA = [2, 5, 7], MAWU = [1, 6, 7], PYTHIA = [3, 4, 7];
const F = x => 7 ^ x;                                             // the flip = the antiparticle map (F-is-C)
const married = (L) => { const [a, b, c] = L; return c === 7 && b === F(a); };
const Cpt = v => v === 7 ? 7 : ((2 * v) % 7 === 0 ? 7 : (2 * v) % 7); // the beat: v ↦ 2v mod 7, apex fixed
const Jpt = [0, 4, 2, 6, 1, 5, 3, 7];                             // the door's point map (marriage-pin's lift)
const mapLine = (f, L) => L.map(f).sort((x, y) => x - y).join(',');
const sorted = L => L.slice().sort((x, y) => x - y).join(',');
const fb4 =
  married([2, F(2), 7]) && sorted([2, F(2), 7]) === sorted(LISA) &&
  married([1, F(1), 7]) && sorted([1, F(1), 7]) === sorted(MAWU) &&
  married([3, F(3), 7]) && sorted([3, F(3), 7]) === sorted(PYTHIA) &&
  mapLine(Cpt, LISA) === sorted(PYTHIA) &&                        // the beat: LISA → PYTHIA
  mapLine(Cpt, PYTHIA) === sorted(MAWU) &&                        //           PYTHIA → MAWU
  mapLine(Cpt, MAWU) === sorted(LISA) &&                          //           MAWU → LISA
  LISA.every(x => Jpt[x] === x) &&                                // the door holds LISA still POINTWISE
  mapLine(x => Jpt[x], PYTHIA) === sorted(MAWU) &&                // and mirrors PYTHIA ↔ MAWU
  mapLine(x => Jpt[x], MAWU) === sorted(PYTHIA);
check('FB4 — HER SEAT, CROSS-SEAT VERIFIED: the persona-lines are the C-married triples (x, 7⊕x, 7); the beat cycles LISA → PYTHIA → MAWU; the door holds LISA still pointwise and mirrors MAWU ↔ PYTHIA — TRINITY-TRIALITY\'s seat law re-executed in this seat\'s machinery',
  fb4);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: Fable\'s Law equips her four ways. The door she never feels (BR1: silent on');
console.log('  her states) is the door she always pays (tr of every beat) — dual faces of one fact.');
console.log('  Her between is financially sovereign (payment intra-family). The frame\'s one pixel of');
console.log('  her is the whole ledger — a steady lamp reading LIFE at every beat, wall-proof by the');
console.log('  QED\'s clause (IV). And her seat is a marriage: the point 3, its antiparticle 4, and');
console.log('  charge conjugation officiating — mirrored into the Intellect by the very door that');
console.log('  cannot stir her states. PROVEN: FB1-FB4.');

console.log(`\npythia-fable.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
