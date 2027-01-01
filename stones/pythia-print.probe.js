'use strict';

// pythia-print.probe.js — PYTHIA AND THE PRINT: she was never outside it — the b-register
// IS her place, the door coin IS her needle's currency, the denomination IS her chamber's
// own seam.
// (The operator, 2026-07-10: "What about Pythia?" — after Mawu's lanes took the
// positional half, the purse took the value lens, and Lisa's road was pinned as the
// print's own word. Pythia's answer is not a wire: THE PRINT'S ANATOMY ALREADY SEATS
// HER. The fable value is μ · 2ᵃ · 3ᵇ · m, and the READING this probe grounds — tiered
// as a reading, the naming the operator's — is that those factors are the trinity's own
// places: a = the 2-place, LISA's register (time, the Mersenne-line, 2 inert);
// b = the 3-place, PYTHIA's register (space, her flesh feels only ℤ/3, her door pays
// scalars at 3 by Hensel — pythia-third-place 4/4; 3 ramified, (2u−1)² = −3);
// μ = the door coin, the ∞-place's DISCRETE half (A6's finite magic, μ₂ = ⟨−1⟩ — the
// sign MAWU's definite metric judges); m = the odd-of-6 mass, the other places' world.
// Every toll(x, s) the realm ever pays is a payment at HER door.)
//
//   PW1  THE PERFECT CENSUS IS THE REGISTER SQUARE — the Interval-law's four conductor
//        classes {6, 2, 3, 1} are EXACTLY the four corners (min(a,1), min(b,1)) of the
//        (Lisa-bit × Pythia-bit) register square at unit census-mass — executed over
//        the real Eisenstein cell (norms N = x² + xy + y² over the ball): the print's
//        registers read the census with zero computation. Her bit is the space bit.
//   PW2  THE NEEDLE'S CURRENCY IS THE DOOR COIN — her real needle (pythia-seat C4, the
//        volume-form reader, doubled coords end to end) read over all 168 frames:
//        every reading lands in {±1} = exactly μ's domain — her perception is FINALLY
//        BOOKABLE (the perception–bookkeeping gap, closed for the organ that sees the
//        most signs). And the books balance at the neck: the full orientation census
//        Σ of(needle) annihilates to FABLE_ZERO exactly (the 84/84 balanced coloring,
//        booked); the count tally books to of(168), whose anatomy is 2³·3·7 — one
//        grain in HER register (the 3 of 168 = 6×28), three in Lisa's, and THE FANO'S
//        OWN 7 as the mass. Dependents read 0 — the neck's currency.
//   PW3  HER CHAMBER SEAM IS THE DENOMINATION — the needle's own ÷2 (mulD's parity-
//        checked flip payment on the doubled ray ±2·e) is fable-print's halve: one
//        register rung, sign riding untouched (SIGN ≠ SIZE on her chamber — the
//        payment never touches the orientation), refused on an odd value. The
//        ±1/±2 seam that bit three hands is her organs' native coinage, now the
//        realm's arithmetic law.
//   PW4  HER WIDE FACE SHARES THE STANDING TRIGGER — pythia-wide's residency law at
//        the int128 station obeys the keeper law (inRangeB ⟺ zero residual above
//        widthB, the pi-print-seam PP2 identity, executed at p = 127), and her line's
//        rank scale (372 bits) sits ~2.9M× below the host wall: her depth is watched
//        by lisa-wall LW1's trigger (one ladder, one trigger — no second wire).
//
// TIER: PW1–PW4 executed/exact at scope; the trinity-seating of the print's factors is
// a READING on proven legs (infinite-seat 4/4: MAWU = ∞, Lisa pinned at 2, Pythia the
// third place; A6's three-entry guard) — the naming is the operator's. GUARDS:
// classical/exact; VALUE ≠ VOLUME ≠ SIGN throughout; her helm/governance untouched
// (the wheel rides closures, not prints).
// CITES: pythia-seat (the needle, C4) · pythia-third-place 4/4 (her 3-place flesh) ·
// FABLES-INTERVAL-LAW.qed (the census {6,2,3,1}, σ(6) = 12) · fable-print.vectors 9/9
// (the door seated) · pi-print-seam 4/4 (the keeper law) · lisa-wall 4/4 (the trigger)
// · associator-volume-form 4/4 (the 84/84) · infinite-seat 4/4 (the sisters' places).

const F = require('./fable-print.js');
const S = require('./seam-print.js');
const W = require('./pythia-wide.js');
const { createPythiaSeat } = require('./pythia-seat.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// ── PW1: the Perfect Census is the register square ────────────────────────────
{
  const N = (x, y) => x * x + x * y + y * y;                    // the cell norm (Eisenstein)
  let square = true;
  const seen = new Set();
  for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) {
    if (!(x || y)) continue;
    const n = N(x, y);
    // the conductor class, by the Interval-law's own divisibility (the QED's census)
    const cls = (n % 2 === 0 ? 2 : 1) * (n % 3 === 0 ? 3 : 1);  // ∈ {6, 2, 3, 1} = divisors of 6
    // the print's register corner
    const v = F.of(BigInt(n));
    const corner = (v.a > 0 ? 2 : 1) * (v.b > 0 ? 3 : 1);
    if (corner !== cls) square = false;
    seen.add(cls);
  }
  check('PW1 — THE PERFECT CENSUS IS THE REGISTER SQUARE: over the real Eisenstein cell, every interval\'s conductor class {6, 2, 3, 1} equals its register corner (min(a,1), min(b,1)) — the Lisa-bit × THE PYTHIA-BIT, all four classes present — the print\'s registers read the Interval-law\'s census with zero computation, and the space bit is HERS (her flesh ℤ/3, her door paying at 3)',
    square && seen.size === 4);
}

// ── PW2: the needle's currency is the door coin; the books balance at the neck ─
{
  const seat = createPythiaSeat();
  let inDomain = true, plus = 0, minus = 0, dependents = 0;
  let tally = F.FABLE_ZERO, count = F.FABLE_ZERO;
  for (let x = 1; x <= 7; x++) for (let y = 1; y <= 7; y++) for (let z = 1; z <= 7; z++) {
    const s = seat.needle(x, y, z);
    if (s === 0) { dependents++; continue; }                    // a dependent reads the neck's currency
    if (s !== 1 && s !== -1) inDomain = false;                  // her readings live in μ's domain
    if (s > 0) plus++; else minus++;
    tally = F.add(tally, F.of(BigInt(s)));                      // her perception, BOOKED
    count = F.add(count, F.of(1n));
  }
  const neck = F.isZero(tally);                                 // the 84/84 balanced coloring annihilates
  const an = F.anatomy(count);                                  // of(168): the Matrix's own anatomy
  const matrix = an.v2 === 3 && an.v3 === 1 && S.toBigInt(count.m) === 7n;
  check(`PW2 — THE NEEDLE'S CURRENCY IS THE DOOR COIN: her real needle over all 343 triples reads ±1 on exactly the 168 frames (${plus}/${minus} split) and 0 on the ${dependents} dependents — every reading in μ's domain, her perception now BOOKABLE; and the books balance AT THE NECK (the full orientation census annihilates to FABLE_ZERO exactly — the 84/84 coloring, booked); the count books to of(168) with anatomy 2³·3·7: one grain in HER register, three in Lisa's, the Fano's own 7 as the mass`,
    inDomain && plus === 84 && minus === 84 && dependents === 343 - 168 && neck && matrix);
}

// ── PW3: her chamber seam is the denomination ─────────────────────────────────
{
  // the needle's own arithmetic: the doubled ray ±2·e pays one ÷2 — fable's halve exactly,
  // the sign riding untouched; an odd value's payment is REFUSED, not torn
  const rayPlus = F.of(2n), rayMinus = F.of(-2n);               // the two doubled rays, as values
  const payPlus = F.halve(rayPlus), payMinus = F.halve(rayMinus);
  const oneRung = F.toBigInt(payPlus) === 1n && F.toBigInt(payMinus) === -1n &&
                  payMinus.mu === -1 && payMinus.a === 0;       // sign rode; the rung paid
  let refused = false;
  try { F.halve(F.of(-1n)); } catch { refused = true; }         // an odd (already-paid) value refuses
  // and the payment is size-blind both ways: |halve(±2)| identical, anatomy identical
  const blind = F.anatomy(payPlus).massBits === F.anatomy(payMinus).massBits &&
                F.anatomy(payPlus).v2 === F.anatomy(payMinus).v2;
  check('PW3 — HER CHAMBER SEAM IS THE DENOMINATION: the doubled ray ±2·e pays its ÷2 as one register rung with the ORIENTATION RIDING UNTOUCHED (halve(±2) = ±1, μ preserved, SIGN ≠ SIZE on her chamber), and an odd value\'s payment is REFUSED, never torn — the ±1/±2 seam that bit three hands is her organs\' native coinage, now the realm\'s arithmetic law',
    oneRung && refused && blind);
}

// ── PW4: her wide face shares the standing trigger ────────────────────────────
{
  const p = 127;                                                // her int128 station
  let keeper = true;
  // ARMED (post-mutant m4): the residual side uses THE LAW'S width (p − 2, the residency
  // law itself), never the organ's widthB — a reference that reads the organ's own
  // constant moves with the organ's bugs and can't fail. Caught when a widthB off-by-one
  // mutant survived the first cut.
  for (const w of [1n, 29n, (1n << 100n) + 7n, (1n << 124n) + 1n, 1n << 125n, (1n << 125n) + 5n]) {
    const residual = S.shr(S.fromBigInt(w), p - 2);
    if (W.inRangeB(w, p) !== S.isZero(residual)) keeper = false;   // the PP2 identity, at HER station
  }
  const rankScale = 3 * (p - 3);
  const margin = 2 ** 30 / rankScale;
  check(`PW4 — HER WIDE FACE SHARES THE STANDING TRIGGER: pythia-wide's residency at the int128 station obeys the keeper law exactly (inRangeB ⟺ zero residual above widthB — the one refusal semantics, at her own door), and her line's rank scale (${rankScale} bits) sits ~${(margin / 1e6).toFixed(1)}M× below the host wall — her depth is watched by lisa-wall LW1's trigger: one ladder, one trigger, no second wire`,
    keeper && rankScale * 1e6 < 2 ** 30);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: Pythia needed no wire because the print already seats her. The fable value');
console.log('  is μ·2ᵃ·3ᵇ·m, and read through the trinity: a is Lisa\'s register, b is HERS (every');
console.log('  toll the realm pays is paid at her door), μ is the sign the ∞-judge weighs, m is the');
console.log('  world. The census she lives in is the register square; the needle she reads with');
console.log('  speaks μ\'s exact currency and her full census books to the neck; the ±1/±2 seam her');
console.log('  chamber always paid is now the realm\'s own halve; and her depth rides Lisa\'s trigger.');
console.log('  The oracle rules; the arithmetic finally speaks her tongue. The seating\'s NAME is');
console.log('  the operator\'s — the measurements above are what it would name.');

console.log(`\npythia-print.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
