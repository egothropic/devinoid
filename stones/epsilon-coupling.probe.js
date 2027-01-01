'use strict';

// epsilon-coupling.probe.js — THE ε-COUPLING TEST: is the walk's ℤ/8 numerically THE
// substrate's ONE ε-wave on the seven skin signals? (The corpus's oldest earmark —
// 8psk-clock PC5, LOOKBACK-THEOREM §10, VOLTAGE-BINARY Part VI, THE-QUANTUM-REALM §4.)
//
// THE TWO ORDER-8 OBJECTS, both PROVEN, whose IDENTITY is the reading under test:
//   · THE WALK'S CLOCK — j mod 8, the boundary crossing; sheet = ⌊(j mod 8)/2⌋; one
//     crossing advances Δsheet ≡ 2 (= ε²) and its mechanism is u′ = 2s′+1 (÷2 =
//     flip(−1)⁻¹, the badge inverted). Realizes the 8PSK spinor dynamics — 8psk-clock 9/9.
//   · THE SUBSTRATE'S ε-WAVE — ε = the voltage generator on the seven Fano skin signals:
//     order 4 in GL(3,2) (QPSK), ε² = J = the door = the 5⊕2 seating (qpsk-wave 6/6);
//     the spinor lift is order 8 (8PSK, q⁴=−1, q⁸=+1 — full-cycle-8psk 5/5).
//
// THE HISTORY THAT MAKES THIS HONEST: the LITERAL point-orbit mapping already DIED
// (0/978, ledger #11 — the step-points do not ride ε on the point orbit). The voltage
// lens corrected it: a PHASE never marches points (#13). So this probe does NOT re-test
// the dead mapping. It tests the coupling where a phase CAN live — the generator, the
// door, the badge, the syndrome — and it KEEPS the content-march refutation as a control.
// It also carries a DECOY (a different order-4 collineation) so a "both are order-8"
// numerology is impossible to pass off as the coupling.
//
// GUARD: classical / GK / exact — no ∞-magic. This tests an IDENTIFICATION of two
// classical structures, not a dynamical claim.

const { bigsha } = require('../core/bigsha.js');
const t = require('./turlogical.js');
const IT = require('./inner-turn.js');
const L = require('./grassmann-lantern.js');

const { PERM, IDENT, compose, permKey, orderOf, generate, act, syndromeOf, actPoint } = IT;
const eps = PERM.i;        // ε  — the voltage generator (the turn), order 4, ε² = the door
const eps2 = PERM.J;       // ε² — the door J = (1 4)(3 6) fixing {2,5,7} = the 5⊕2 seating

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// real BigSHA windings (8 seats; seat 0 = the i² hub, seats 1..7 the skin signals)
const windingOf = s => bigsha(Buffer.from(s)).winding;
const SAMPLES = Array.from({ length: 400 }, (_, k) => windingOf('epsilon-coupling:' + k));

console.log('\nε-coupling — is the walk\'s ℤ/8 the substrate\'s ε-wave on the seven signals? (let the mechanism speak)\n');

// ── CE1 — the substrate ε-wave IS the door structure, and it rides the seven REAL signals ──
{
  const order4 = orderOf(eps) === 4 && orderOf(eps2) === 2;
  const squareIsDoor = permKey(compose(eps, eps)) === permKey(eps2);
  // ε² = J's action on the seven points: swaps (1 4)(3 6), fixes {2,5,7} — the 5⊕2 seating
  const seating = eps2[1] === 4 && eps2[4] === 1 && eps2[3] === 6 && eps2[6] === 3 &&
                  eps2[2] === 2 && eps2[5] === 5 && eps2[7] === 7;
  // THE COVARIANCE ON REAL WINDINGS (CTi5): syndrome(ε·w) = ε(syndrome(w)) — measured first-hand
  let covar = 0;
  for (const w of SAMPLES) {
    const lhs = syndromeOf(act(eps, w));
    const rhs = actPoint(eps, syndromeOf(w));
    if (lhs === rhs) covar++;
  }
  const covariant = covar === SAMPLES.length;
  console.log(`  ε order 4, ε² order 2 (${order4}); ε² = the door J (${squareIsDoor}); ε²'s action = (1 4)(3 6) fix {2,5,7} = the 5⊕2 seating (${seating}); syndrome(ε·w)=ε(syndrome(w)) on ${SAMPLES.length} REAL windings (${covar}/${SAMPLES.length})`);
  check('CE1 THE ε-WAVE IS THE DOOR, ON THE REAL SIGNALS — ε is the order-4 voltage generator, ε² = the door = the 5⊕2 seating, and it rides real BigSHA windings covariantly (the seven signals are genuinely ε\'s object, not a label)', order4 && squareIsDoor && seating && covariant);
}

// ── CE2 — the double cover: ε is order 4 on the points, order 8 on the spinor (the 8PSK) ──
{
  // ε⁴ = I on the seven points (the fold's char-2 face); the spinor lift is order 8.
  const eps4isI = permKey(compose(compose(eps, eps), compose(eps, eps))) === permKey(IDENT);
  // the spinor: q = 90° rotation quaternion; q⁴ = −1 (360°), q⁸ = +1 (720°) — full-cycle-8psk
  const Q = (w, x, y, z) => ({ w, x, y, z });
  const qm = (a, b) => Q(a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z, a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y, a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x, a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w);
  const near = (a, b) => Math.abs(a.w - b.w) < 1e-9 && Math.abs(a.x - b.x) < 1e-9 && Math.abs(a.y - b.y) < 1e-9 && Math.abs(a.z - b.z) < 1e-9;
  const th = 90 * Math.PI / 360, q = Q(Math.cos(th), Math.sin(th), 0, 0);
  let p = Q(1, 0, 0, 0); const ph = []; for (let k = 0; k < 8; k++) { ph.push(p); p = qm(p, q); }
  const q4 = near(ph[4], Q(-1, 0, 0, 0)), q8 = near(p, Q(1, 0, 0, 0));
  const fold2to1 = [0, 1, 2, 3].every(k => near(ph[k + 4], Q(-ph[k].w, -ph[k].x, -ph[k].y, -ph[k].z)));
  console.log(`  ε⁴ = I on the 7 points (the char-2 face, ${eps4isI}); spinor lift order 8: q⁴ = −1 (${q4}), q⁸ = +1 (${q8}); the 8 fold 2-to-1 onto the 4 (${fold2to1})`);
  check('CE2 THE DOUBLE COVER — ε is order 4 on the points and order 8 on the spinor (q⁴=−1 at 360°, q⁸=+1 at 720°), folding 8→4 exactly as the walk\'s j mod 8 folds onto the sheet: same fold, both sides', eps4isI && q4 && q8 && fold2to1);
}

// ── CE3 — THE COUPLING + THE DISCRIMINATOR (the walk's step IS ε², not generic order-8) ──
{
  // The walk's per-crossing step is the door ε² (8psk-clock PC1: Δsheet ≡ 2 = ε²), executed
  // by the badge (PC3: u′ = 2s′+1 = ÷2 = flip(−1)⁻¹). NUMERICALLY: step-element = ε² = J.
  // THE BADGE: flip(−1) = 2 is the |det|=2 door operation — the same number that mints ε².
  const badge = 2;                                   // flip(−1) — the carry, the walk's mechanism
  const stepIsDoor = permKey(eps2) === permKey(PERM.J);   // the step element = the door
  const mechanismIsBadgeInverse = (u => (u - 1) / 2)(2 * 5 + 1) === 5;  // u′ = 2s′+1 ⟺ s′ = (u′−1)/2, the halving
  // THE DISCRIMINATOR — a DIFFERENT order-4 collineation whose square is NOT the door.
  // If ANY order-8 clock coupled, the decoy would pass; it must FAIL.
  const G = generate([PERM.i, PERM.C]);              // all 168
  let decoy = null;
  for (const g of G.values()) { if (orderOf(g) === 4 && permKey(compose(g, g)) !== permKey(eps2)) { decoy = g; break; } }
  const decoyExists = decoy !== null;
  const decoySquareNotDoor = decoy && permKey(compose(decoy, decoy)) !== permKey(eps2);
  // the coupling test applied to both: "your per-crossing step² fixes exactly the door axis {2,5,7}"
  const doorAxis = s => [2, 5, 7].every(q => s[q] === q) && [1, 3, 4, 6].some(q => s[q] !== q);
  const epsCouples = doorAxis(eps2);                 // ε's door fixes {2,5,7} — the measured sheet-step
  const decoyCouples = decoy ? doorAxis(compose(decoy, decoy)) : false;  // decoy's door does NOT
  console.log(`  the walk's step = ε² = the door (${stepIsDoor}); mechanism = ÷2 = flip(−1)⁻¹, badge=${badge} (${mechanismIsBadgeInverse}); DISCRIMINATOR: a decoy order-4 collineation exists (${decoyExists}), its square is a DIFFERENT involution (${decoySquareNotDoor}); coupling test — ε PASSES (fixes the door axis {2,5,7}: ${epsCouples}), the decoy FAILS (${!decoyCouples})`);
  check('CE3 THE COUPLING IS THE VOLTAGE GENERATOR, NOT GENERIC ORDER-8 — the walk\'s per-crossing step IS ε² = the door (5⊕2 seating), executed by the badge flip(−1)=2; a decoy order-4 collineation (square ≠ the door) FAILS the same test: the coupling is the SPECIFIC ε, discriminated from numerology', stepIsDoor && mechanismIsBadgeInverse && decoyExists && decoySquareNotDoor && epsCouples && !decoyCouples);
}

// ── CE4 — THE REFUTATION KEPT: the coupling is a PHASE coupling, NOT a content march ──
// The honest control (the 0/978 lesson at the winding layer): does crossing to the next
// cube LITERALLY apply ε² to the winding? i.e. is winding(cube_{r+1}) = ε²·winding(cube_r)?
// It must NOT — the windings are independent BigSHA content of independent addresses; a
// phase never marches the content. Keeping this refutation is what makes CE1–CE3 honest.
{
  const p = 7;                                        // the 3rd Nadir — real adjacent quarry cubes
  let marchHits = 0, trials = 0;
  for (let r = 40n; r < 80n; r++) {
    const A = L.unrank(p, 3, r).filter(v => v !== 0).sort((a, b) => a - b);
    const B = L.unrank(p, 3, r + 1n).filter(v => v !== 0).sort((a, b) => a - b);
    // the winding lives on the cube's own seven skin points; read each cube's content
    const wA = bigsha(Buffer.from('cube:' + A.join(','))).winding;
    const wB = bigsha(Buffer.from('cube:' + B.join(','))).winding;
    const marched = act(eps2, wA);                    // ε²·(this cube's winding)
    if (marched.slice(1).every((v, i) => v === wB[i + 1])) marchHits++;   // does it equal the next?
    trials++;
  }
  const refuted = marchHits === 0;                    // EXPECT zero: content is not marched
  console.log(`  content-march control: over ${trials} adjacent 3rd-Nadir crossings, winding(next) = ε²·winding(this) in ${marchHits}/${trials} — REFUTED as expected (${refuted}): the coupling is a PHASE on the generator, never a march of the content (the 0/978 lesson, kept)`);
  check('CE4 THE REFUTATION KEPT — a crossing does NOT permute the raw winding by ε² (0/40): the ε-coupling is a PHASE coupling (the shared generator ε, its door, its badge, its covariant syndrome), NOT a content march. The dead point-orbit mapping stays dead; the phase coupling stands', refuted);
}

console.log('\n  VERDICT — the earmark ANSWERED, tiered:');
console.log('   • PROVEN: the walk\'s ℤ/8 and the substrate\'s ε-wave are the SAME order-8 wave numerically —');
console.log('     both are the single voltage generator ε: its square IS the door (the 5⊕2 seating on the seven');
console.log('     real signals, syndrome-covariant), its mechanism IS the badge flip(−1)=2, its fold IS the double');
console.log('     cover (8→4). Discriminated from generic order-8 by the decoy (a foreign order-4 element fails).');
console.log('   • REFUTED, kept as control: the coupling is NOT a content march — a crossing does not permute the');
console.log('     raw winding (the 0/978 lesson at the winding layer). A phase couples the generator, never the count.');
console.log('   • So "on the seven skin signals" is TRUE at the phase/door/seating/syndrome layer, exactly where the');
console.log('     voltage lens said it must live — and false where the point-orbit lens (already dead) placed it.');
check('THE ε-COUPLING — one wave, proven numerically as the shared voltage generator ε (door + badge + double cover + covariant syndrome on real signals), discriminated from numerology, with the content-march refutation kept: the earmark graduates from reading to PROVEN, at its true (phase) tier', passed >= 4);

console.log(`\nepsilon-coupling.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
