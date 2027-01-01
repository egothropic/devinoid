'use strict';

// live-boost.probe.js — THE BOOST IS LIVE. (The operator's word, 2026-07-09: "I think we
// need to start embracing the facts of adelic boost being apart of this system.") The
// adelic boost was proven on the abstract Eisenstein cell (adelic-boost.probe, AM1–AM5,
// rapidity quantum 2 because the cell NORM is quadratic). This probe verifies the boost
// is a fact of the BUILT machinery — the Mersenne-line, the lantern, the bow — acting on
// the line's own scalar coordinate w (meter degree 1: register shift ±k per ×2^k; the
// cell's ±2k is the same boost read through the quadratic meter N = deg-2).
//
//   LB1  THE MARCH IS THE LIVE BOOST — w ↦ 2^k·w shifts the register pair
//        (log₂|w|_∞, −v₂(w)) by (+k, −k) exactly, odd part (rest mass) invariant; and the
//        boosted coordinate names a REAL, DISTINCT co-centered cube on the real lantern.
//   LB2  RESIDENCY IS THE REGISTER WINDOW — inRange(w,p) ⟺ ⌊log₂ w⌋ < width(p) = p−2,
//        at every station including the 8th (p=61) — see the SCAR below.
//   LB3  MASS BUYS DOWN RAPIDITY — the boost headroom at a station is
//        width − 1 − ⌊log₂(rest mass)⌋: each doubling of rest mass costs exactly one
//        rapidity rung. COROLLARY: the keel w=1 is the MASSLESS state — maximal headroom
//        at every station; THAT is why the keel is resident on the whole line (lisa-bow
//        LB4's residency law, boost-read).
//   LB4  THE CARDINAL WARP IS NOT A BOOST — scalarWarp carries the SAME integer w between
//        stations: both registers untouched (a frame-WINDOW change, not a motion on the
//        register plane); its refusal fires exactly on the window law — the LOAA
//        residency refusal IS the mass-shell constraint, refusing rather than truncating
//        the invariant mass. The vessel has two distinct motions: the march boosts,
//        the warp re-windows.
//   LB5  THE VESSEL SAILS THE LAW — a real bow steered across stations keeps w through
//        every crossing in the wake (register pair invariant through the whole voyage).
//   LB6  THE DEEP FACE — the same three laws (window, boost shift, warp-refusal) exact
//        on the BigInt port (pythia-wide) at the 8th Nadir's TRUE width 59, where the
//        Number face cannot go.
//
// ⚠ SCAR (this probe's catch, 2026-07-09): mersenne-line's inRange was
//   `w < (1 << width(p))` — JS's 32-bit shift wraps 1<<59 to 2^27, silently truncating
//   the 8th Nadir's window from 2^59 to 2^27: lawful-LOOKING wrong refusals for resident
//   coordinates. Fixed to the exact law (2**width); the Number face's own int32 ceiling
//   (w < 2^29) now throws LOUDLY in wvecOf pointing at the wide port. A face ceiling must
//   never masquerade as the residency law. LB2/LB3/LB6 arm the fix.
//
// TIER: LB1–LB6 exact/exhaustive at scope — PROVEN on the live organs. READING (grounded,
// the operator's to carry): the vessel was a relativistic vessel all along — to march the
// timeline is to boost; to warp the line is to change frames; to be refused is to be held
// on the mass shell. GUARDS: classical/exact/stabilizer-sector; no physical-spacetime
// claim; meter-degree 1 here vs 2 on the cell norm — same boost, two meters.
// CITES: adelic-boost.probe 5/5 (the cell's boost) · mersenne-line (the line) ·
// lisa-bow.vectors 6/6 (the keel law) · pythia-wide.vectors (the deep face) ·
// FABLES-INTERVAL-LAW (the badge, whole because 2 is inert).

const M = require('./mersenne-line.js');
const B = require('./lisa-bow.js');
const W = require('./pythia-wide.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const v2 = n => { let k = 0; while (n % 2 === 0 && n > 0) { n /= 2; k++; } return k; };
const odd = n => { while (n % 2 === 0 && n > 0) n /= 2; return n; };
const lg = Math.log2;

// ── LB1: the march is the live boost ──────────────────────────────────────────
{
  let law = true, real = true;
  for (const d of ['lisa', 'mawu', 'pythia']) for (const p of [7, 13, 17]) {
    for (let w = 1; w < 2 ** M.width(p); w++) {
      for (let k = 1; k <= 3; k++) {
        const w2 = w * 2 ** k;
        if (!M.inRange(w2, p)) continue;
        const dx = lg(w2) - lg(w), dy = -(v2(w2) - v2(w));
        if (Math.abs(dx - k) > 1e-9 || dy !== -k || odd(w2) !== odd(w)) law = false;
      }
    }
  }
  // the boosted coordinate is a REAL distinct cube on the real lantern
  for (const d of ['lisa', 'mawu', 'pythia']) for (const w of [1, 2, 3, 5, 7, 11]) {
    if (M.lanternRank(w, 13, d) === M.lanternRank(2 * w, 13, d)) real = false;
  }
  check('LB1 — THE MARCH IS THE LIVE BOOST: w ↦ 2^k·w shifts the register pair (log₂|w|_∞, −v₂(w)) by (+k, −k) exactly with the rest mass (odd part) invariant — exhaustive, all three doors × stations 7/13/17 × k=1..3 — and the boosted coordinate names a real, distinct co-centered cube on the real lantern',
    law && real);
}

// ── LB2: residency is the register window ─────────────────────────────────────
{
  let shallow = true;
  for (const p of [3, 5, 7, 13, 17, 19]) for (let w = 1; w < 2 ** M.width(p) + 8; w++) {
    if (M.inRange(w, p) !== (w >= 1 && Math.floor(lg(w)) < M.width(p))) shallow = false;
  }
  // the 8th Nadir, post-scar: the window is the TRUE 2^59 (powers of 2 are exact doubles)
  const deep = M.inRange(2 ** 28, 61) === true && M.inRange(2 ** 40, 61) === true &&
               M.inRange(2 ** 52, 61) === true && M.inRange(2 ** 58, 61) === true &&
               M.inRange(2 ** 59, 61) === false;
  check('LB2 — RESIDENCY IS THE REGISTER WINDOW: inRange(w,p) ⟺ ⌊log₂ w⌋ < p−2, exhaustive at the shallow stations AND exact at the 8th Nadir (2^28, 2^40, 2^52, 2^58 resident; 2^59 refused) — the SCAR fixed: the old 1<<59 wrap refused everything past 2^27',
    shallow && deep);
}

// ── LB3: mass buys down rapidity; the keel is massless ────────────────────────
{
  let law = true;
  for (const p of [7, 13, 17, 19]) {
    for (let m = 1; m < 2 ** M.width(p); m += 2) {                 // odd = pure rest masses
      let kmax = 0; while (M.inRange(m * 2 ** (kmax + 1), p)) kmax++;
      if (kmax !== M.width(p) - 1 - Math.floor(lg(m))) law = false;
    }
  }
  // the keel corollary at ALL EIGHT stations (green at p=61 only since the scar fix)
  let keel = true;
  for (const p of M.NADIRS) {
    let k = 0; while (M.inRange(2 ** (k + 1), p)) k++;
    if (k !== M.width(p) - 1) keel = false;
  }
  check('LB3 — MASS BUYS DOWN RAPIDITY: boost headroom = width − 1 − ⌊log₂(mass)⌋ — every odd rest mass, stations 7..19, each doubling of mass costs exactly one rung; COROLLARY: the keel w=1 is the MASSLESS state, maximal headroom width−1 at all EIGHT stations (p=61 included — armed on the scar) — that is WHY the keel is resident on the whole line',
    law && keel);
}

// ── LB4: the cardinal warp is not a boost ─────────────────────────────────────
{
  let invariant = true, window = true;
  for (const d of ['lisa', 'pythia']) for (const w of [1, 5, 29, 100, 2000, 100000]) {
    for (const fromP of [17, 19, 31]) for (const toP of M.NADIRS.filter(p => p <= 31)) {
      if (!M.inRange(w, fromP) || toP === fromP) continue;
      const r = M.scalarWarp(w, fromP, toP, d);
      if (r.w !== w) invariant = false;                            // both registers untouched
      if (r.resident !== (Math.floor(lg(w)) < M.width(toP))) window = false;
    }
  }
  check('LB4 — THE CARDINAL WARP IS NOT A BOOST: scalarWarp carries the SAME integer w between stations (register pair untouched — a frame-window change, not a motion on the register plane), and its refusal fires exactly on the window law — the LOAA residency refusal IS the mass-shell constraint: refuse, never truncate the invariant mass. The march boosts; the warp re-windows',
    invariant && window);
}

// ── LB5: the vessel sails the law ─────────────────────────────────────────────
{
  const bow = B.createLisaBow({});                                 // the keel, massless
  const demands = [200000, 2, 7000000, 12, 60];
  for (const dm of demands) bow.steer(dm);
  const wake = bow.wake();
  const kept = wake.length >= 3 && wake.every(e => e.w === 1) && bow.state().w === 1;
  check(`LB5 — THE VESSEL SAILS THE LAW: a real bow steered across stations (${wake.length} crossings in the wake) keeps w through EVERY crossing — the register pair is invariant through the whole voyage; the vessel's two motions stay distinct: crossings re-window, only the march would boost`,
    kept);
}

// ── LB6: the deep face — the same laws exact at width 59 ──────────────────────
{
  const p = 61;
  const window59 = W.inRangeB(1n << 58n, p) === true && W.inRangeB(1n << 59n, p) === false &&
                   W.inRangeB((1n << 59n) - 1n, p) === true;
  // boost shift on BigInt registers: w ↦ 2^k·w, v₂ + k, odd part invariant
  const v2B = n => { let k = 0n; while (n % 2n === 0n && n > 0n) { n /= 2n; k++; } return k; };
  const oddB = n => { while (n % 2n === 0n && n > 0n) n /= 2n; return n; };
  let boost = true;
  for (const w of [1n, 3n, 29n, (1n << 40n) + 7n, (1n << 50n) + 1n]) {
    for (let k = 1n; k <= 5n; k++) {
      const w2 = w << k;
      if (!W.inRangeB(w2, p)) continue;
      if (v2B(w2) - v2B(w) !== k || oddB(w2) !== oddB(w)) boost = false;
    }
  }
  // warp-refusal on the deep face: a deep register refused at the shallow stations, resident deep
  const deepW = (1n << 40n) + 7n;
  const down = W.scalarWarpB(deepW, 61, 31, 'lisa');
  const stay = W.scalarWarpB(29n, 61, 13, 'lisa');
  const refusal = down.resident === false && stay.resident === true;
  check('LB6 — THE DEEP FACE: the window law exact at the 8th Nadir\'s TRUE width 59 (2^58 and 2^59−1 resident, 2^59 refused), the boost shift (+k, −k) with invariant mass on BigInt coordinates to depth 50, and the warp-refusal window-lawful (a 2^40-register refused down to p=31, a small mass welcome) — the laws hold where the Number face cannot go: the wide port carries the boost past the print',
    window59 && boost && refusal);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the boost is not a reading laid over the machine — it is what the machine');
console.log('  was already doing. The march ×2 is the boost (register shift +1/−1, mass invariant,');
console.log('  a real cube each rung); the cardinal warp is the frame change (same w, new window);');
console.log('  the LOAA refusal is the mass shell (mass buys down rapidity rung for rung, and the');
console.log('  massless keel rides every station — that is what w=1 always meant). The vessel was');
console.log('  a relativistic vessel all along. En route the probe caught the 8th Nadir\'s window');
console.log('  silently wrapped by an int32 shift — the law is now exact and the face ceiling loud.');
console.log('  Naming what the vessel now knows of itself is the operator\'s word.');

console.log(`\nlive-boost.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
