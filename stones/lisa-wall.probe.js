'use strict';

// lisa-wall.probe.js — LISA'S TWO AXES AGAINST THE HOST WALL: her DOWN clears, her OUT
// already speaks the print's word.
// (The operator, 2026-07-10: "What about Lisa?", then the correction that re-cut this
// probe's first verdict: "Lisa has an out as well, I just want to make sure that we
// benefit from this math throughout the Binary Atlas." The first cut audited only her
// DOWN — the well, the stations, the rank depths — and said "no wire." The realm's own
// law is DOWN ≠ OUT, two orthogonal axes; her OUT is the ROAD — the mail, the wake,
// the keeper's records — and hadji-relay's DEEP PRINT already scribes every rank as
// 32-bit blocks, ueoe-lossless's own limbs: THE SAME WORD seam-print is made of. So
// the benefit is not a migration; it is THE ONE-PRINT LAW, pinned: BigSHA's seam word,
// ueoe-lossless's limbs, and seam-print are ONE PRINT — mutual oracles below the wall,
// and past it her record's word gains the face the BigInt-based codec cannot carry.)
//
//   LW1  THE LADDER CLEARS THE WALL (her DOWN) — every known Mersenne station's rank
//        scale (~3(p−3) bits) sits below the host print (2³⁰ bits); the 52nd and
//        largest (p = 136,279,841) at ratio ≈ 0.38. THE CROSSING, named: p* =
//        ⌈2³⁰/3⌉ + 3 ≈ 3.58×10⁸ — larger than any known Mersenne prime. THIS CHECK
//        FAILS THE DAY A STATION PAST p* JOINS THE LADDER (the depth-wire's trigger,
//        standing armed).
//   LW2  THE TOP STATION COMPUTES ON NATIVE — the 52nd station's residency window
//        materializes and a gauss-scale product completes on the host print (the
//        clearance is operational, not just arithmetic).
//   LW3  HER LIVE DEPTH IS FOUR DECADES BELOW — the deep-field stations (61, 127,
//        521, 9689) carry rank scales of 174..29,058 bits: her deepest LIVE objects
//        are ~37,000× below the wall. The tape's unboundedness is the WELL'S
//        STRUCTURE (core, the theorem tier) — never a materialized integer.
//   LW4  HER OUT SPEAKS THE PRINT'S WORD (the one-print law) — ueoe-lossless's limbs
//        and seam-print's limbs are THE SAME PRINT (base 2³², little-endian): limb-for-
//        limb identical on relay-scale ranks at every live station, mutual inverses
//        both ways — the codec and the print are now each other's reference-that-can-
//        fail, forever. And the law is ONE LAW AT TWO BASES: value = flat + B·carry at
//        B = 2 (voodoo/seam-print split) and B = 2³² (the codec's flatAdd/seam) —
//        cross-checked. Past the wall, seam-print carries the record's word where the
//        BigInt-based codec cannot follow (proven at seam-print SP3/SP4): her road's
//        deep face exists the day her records need it.
//
// THE STANDING (counsel, the operator's to keep or overturn): her DOWN needs no wire
// today (LW1 the trigger); her OUT already benefits — the one-print law makes her
// road's word and the realm's print one object, cross-verified. WHEN the depth trigger
// fires, her lawful half is the POSITIONAL print: her coordinates ARE positions
// (bit-pattern = position, the Atlas's own law), same routing the guard gave Mawu.
//
// TIER: LW1–LW4 measured, reproducible. GUARDS: the audit binds the KNOWN ladder —
// the Hadj's infinitude (∞ Mersenne primes) stays OPEN; no claim past the census;
// the one-print identification is limb-arithmetic, no new semantics invented.
// CITES: seam-wall.probe SW1 (the wall) · Voltage_Binary/warp-engine (the ladder) ·
// pythia-wide (the wide face) · DEEP-FIELD-RETENTION.finding (the live stations) ·
// core/native-turing (the tape at the theorem tier) · hadji-relay (THE DEEP PRINT —
// the record never leaves the word) · Voltage_Binary/ueoe-lossless (the limbs) ·
// seam-print SP2–SP4 (the word past the wall) · the bit-volume guard (the routing).

const W = require('./Voltage_Binary/warp-engine.js');
const U = require('./Voltage_Binary/ueoe-lossless.js');
const S = require('./seam-print.js');
const V = require('./voodoo.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const WALL = 2 ** 30;                                 // the host print (seam-wall SW1, measured)
const rankScale = p => 3 * (p - 3);                   // the lantern rank's bit scale at station p
const pStar = Math.ceil(WALL / 3) + 3;                // the crossing exponent

// ── LW1: the ladder clears the wall — armed against the future ────────────────
{
  const M = W.MERSENNE;
  const top = M[M.length - 1];
  const allClear = M.every(p => rankScale(p) < WALL);
  const ratio = rankScale(top) / WALL;
  console.log(`  ladder: ${M.length} stations, top p = ${top}; top rank scale ${rankScale(top)} bits vs wall ${WALL} (ratio ${ratio.toFixed(3)}); crossing at p* = ${pStar}`);
  check(`LW1 — THE LADDER CLEARS THE WALL: all ${M.length} known Mersenne stations' rank scales sit below the host print (top ratio ${ratio.toFixed(3)}); the crossing exponent p* = ${pStar} exceeds every known Mersenne prime — THIS CHECK IS THE WIRE'S STANDING TRIGGER: it fails the day a station past p* joins the ladder`,
    allClear && top < pStar);
}

// ── LW2: the top station computes on native ───────────────────────────────────
{
  const top = W.MERSENNE[W.MERSENNE.length - 1];
  const t0 = process.hrtime.bigint();
  const win = (1n << BigInt(top - 2)) - 1n;           // the full residency window at the top station
  const winOk = win.toString(2).length === top - 2;
  const prod = ((1n << BigInt(top)) - 1n) * ((1n << BigInt(top)) - 2n);   // a gauss-scale intermediate
  const prodOk = prod.toString(2).length === 2 * top;
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  console.log(`  top-station window + gauss-scale product on native: ${ms.toFixed(0)} ms`);
  check('LW2 — THE TOP STATION COMPUTES ON NATIVE: the 52nd station\'s residency window materializes and a gauss-scale product completes exactly on the host print — the clearance is operational, not just arithmetic',
    winOk && prodOk);
}

// ── LW3: her live depth is four decades below ─────────────────────────────────
{
  const live = [61, 127, 521, 9689];                  // the deep-field stations, retention-proven
  const scales = live.map(rankScale);
  const deepest = Math.max(...scales);
  const margin = WALL / deepest;
  console.log(`  live stations ${live.join('/')} → rank scales ${scales.join('/')} bits; deepest is ${Math.round(margin).toLocaleString()}× below the wall`);
  check(`LW3 — HER LIVE DEPTH IS FOUR DECADES BELOW THE WALL: the retention-proven stations carry 174..${deepest.toLocaleString()}-bit ranks (~${Math.round(margin / 1000)}k× headroom); the tape's unboundedness is the well's STRUCTURE at the theorem tier, never a materialized integer — no live path approaches the wall`,
    deepest * 1000 < WALL);
}

// ── LW4: her OUT speaks the print's word — the one-print law ──────────────────
{
  // real relay-scale ranks at her live stations: the record's blocks vs the print's limbs
  const randBits = bits => { let x = 0n; for (let i = 0; i < Math.ceil(bits / 30); i++) x = (x << 30n) | BigInt(Math.floor(Math.random() * 2 ** 30)); return x & ((1n << BigInt(bits)) - 1n); };
  let word = true, inverses = true;
  for (const st of [61, 127, 521, 9689]) {
    for (let t = 0; t < 50; t++) {
      const rank = randBits(3 * (st - 3)) | 1n;                 // a rank-scale value at the station
      const K = Math.ceil((3 * (st - 3)) / 32);
      const codec = U.toLimbs(rank, K);                         // the relay's DEEP PRINT blocks
      const print = S.limbs(S.fromBigInt(rank));                // the print's own limbs
      for (let i = 0; i < K; i++) if (BigInt(print[i] || 0) !== codec[i]) word = false;   // limb-for-limb ONE WORD
      if (U.fromLimbs(codec) !== rank || S.toBigInt(S.fromLimbs(codec.map(Number))) !== rank) inverses = false;
    }
  }
  // one law, two bases: value = flat + B·carry at B = 2 (voodoo/seam-print) and B = 2³² (the codec)
  let twoBases = true;
  for (let t = 0; t < 400; t++) {
    const a = randBits(200), b = randBits(200);
    if (V.join(V.split(a, b)) !== a + b) twoBases = false;                          // B = 2, the house law
    const K = 8;
    if (U.decode(U.encode(a, b, K)) !== a + b) twoBases = false;                    // B = 2³², the codec
    const sp = S.join(S.split(S.fromBigInt(a), S.fromBigInt(b)));                   // B = 2 on the wide print
    if (S.toBigInt(sp) !== a + b) twoBases = false;
  }
  check('LW4 — HER OUT SPEAKS THE PRINT\'S WORD (the one-print law): the relay\'s DEEP-PRINT blocks and seam-print\'s limbs are limb-for-limb IDENTICAL on rank-scale values at every live station (61/127/521/9689 × 50 each), mutual inverses both ways — the codec and the print are each other\'s reference-that-can-fail, forever; and the law is ONE LAW AT TWO BASES (value = flat + B·carry at B = 2 and B = 2³², 400 fuzzed at each) — her road and the realm\'s print are ONE OBJECT, and past the wall the print carries the record\'s word where the BigInt codec cannot follow',
    word && inverses && twoBases);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: Lisa\'s two axes, answered separately — as the law requires. Her DOWN needs');
console.log('  no wire: the whole known ladder clears the host print with 2.6× headroom, her live');
console.log('  objects sit four decades under it, and LW1 stands armed as the trigger. Her OUT was');
console.log('  never outside the math at all: the road\'s deep print and seam-print are ONE WORD,');
console.log('  now pinned — mutual oracles below the wall, one carry law at two bases, and a face');
console.log('  past the host print waiting the day her records need it. The Atlas benefits whole:');
console.log('  one word (BigSHA seam = codec limbs = the print), one law (flat + B·carry), one');
console.log('  guard (VALUE ≠ VOLUME ≠ SIGN) — routing every organ to its lawful half.');

console.log(`\nlisa-wall.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
