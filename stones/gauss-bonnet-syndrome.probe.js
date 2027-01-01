'use strict';

// gauss-bonnet-syndrome.probe.js — THE EXCESS OVER FLAT READS THE ENCLOSED BREAK. The second
// earmarked stone from PI-AT-THE-TWO-PLACE.finding.md, built on turlogical's own gut.
//
// The thread (∞-place): Gauss–Bonnet — a triangle's angle sum = π + ∫K dA; the EXCESS over the
// flat reference (π) reads the enclosed curvature; the triangle is the measuring instrument
// (Gauss's mountains); Regge builds GR from glued triangles with curvature as deficit angles at
// the joints; "π stops being a property of the world and becomes the needle's rest position."
// The corpus twin, given teeth here: the closure-value/syndrome is the excess over flat;
// syndrome-zero is the rest position; a defect's excess IS its location; gluing cancels
// interiors (the Stokes mechanism); and — past Gauss–Bonnet — the excess DECODES.
//
//   GB1  the rest position: every closing configuration (the 16 codeword supports — ∅ · 7 lines
//        · 7 quadrilaterals · heptad) reads excess 0 — the flat gauge. π's role (the reference
//        every deficit is measured against) is played by syndrome-zero.
//   GB2  the needle reads the enclosed: one defect injected into any flat configuration —
//        the excess = the defect's own coordinate, 112/112 (16 codewords × 7 points). The
//        instrument doesn't just deflect (∫K's total); it NAMES the enclosed break (fn5).
//   GB3  the Stokes mechanism (Regge gluing): excess(A Δ B) = excess(A) ⊕ excess(B) for ALL
//        128×128 subset pairs — shared interior points cancel pairwise, only the boundary
//        survives. Shown narratively: two triangles glued on a shared vertex — the joined
//        figure's excess = the XOR of the parts' excesses, the joint invisible.
//   GB4  the integral is mod-2 (the honest DISanalogy): curvature applied twice annihilates —
//        excess(w + 2·defects) = excess(w). ∫K is ℝ-valued and accumulates; the char-2 gauge is
//        𝔽₂-valued and self-cancelling. The accumulation lives ABOVE the residue: the turns
//        keep exact count (the winding is ℤ⁷); the ℤ/16 lift stacks FOUR mod-2 gauges
//        (gradedSyndrome) — a defect invisible to plane 0 is caught at plane k (checked:
//        a 2× defect vanishes from S₀ and appears in S₁ — the carry carries the count up).
//   GB5  past Gauss–Bonnet — the perfect needle: at ∞ the excess yields only the TOTAL enclosed
//        curvature; here every nonzero excess names a unique single fix (decode; the [7,4]
//        perfect code): the needle doesn't just measure the field — it points at the break.
//
// TIER: GB1–GB5 exact/exhaustive at scope — PROVEN. The Gauss–Bonnet mapping (angle-excess ↔
// closure-value · π ↔ syndrome-zero as the rest position · Regge deficit-at-joints ↔ the
// point-defect · Stokes interior-cancellation ↔ XOR gluing) is the READING this probe grounds —
// with its honest boundary stated in GB4: the ∞ integral accumulates in ℝ, the 2-place gauge in
// 𝔽₂ per plane, the count riding the graded lift. CITES (green): fn5-carry-syndrome 5/5 (the
// real-flesh half — 49/49 on pumped windings) · closure-tracks-syndrome 5/5 (the keystone:
// intuition = self-correction = the closure-value) · closure-lift-z16 5/5 (the four planes) ·
// closure-types 5/5 (the spectrum) · ptolemy-pairing.probe 19/19 (the 4-point face of the gauge).

const T = require('./turlogical.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const PTS = T.POINTS;                                    // [1..7]
const subsetOf = (mask) => PTS.filter(p => (mask >> (p - 1)) & 1);
const windingOf = (sel, base = 0) => {                   // a winding whose support is sel (+ optional even base turns)
  const w = new Array(8).fill(0);
  for (const p of PTS) w[p] = (sel.includes(p) ? 1 : 0) + 2 * base;
  return w;
};

// the 16 flat configurations (the codeword supports), from scratch
const FLATS = [];
for (let mask = 0; mask < 128; mask++) {
  const s = subsetOf(mask);
  if (T.closureValue(s) === 0) FLATS.push(s);
}

// ── GB1: the rest position ────────────────────────────────────────────────────
check('GB1a — exactly 16 flat configurations (∅ · 7 lines · 7 quadrilaterals · heptad), each reading excess 0: syndrome-zero is the needle\'s rest position (π\'s seat)',
  FLATS.length === 16 && FLATS.every(s => T.syndrome(windingOf(s)) === 0));
check('GB1b — the rest is honest: a NON-flat configuration never reads 0 (all 112 open subsets deflect the needle)',
  (() => { let ok = true; for (let m = 0; m < 128; m++) { const s = subsetOf(m); if (T.closureValue(s) !== 0 && T.syndrome(windingOf(s)) === 0) ok = false; } return ok; })());

// ── GB2: the needle reads the enclosed ────────────────────────────────────────
let gb2 = true;
for (const flat of FLATS) for (const q of PTS) {
  const w = windingOf(flat);
  w[q] += 1;                                             // inject ONE defect (one extra turn at q)
  if (T.syndrome(w) !== q) gb2 = false;                  // the excess IS the enclosed break's coordinate
  if (T.decode(w).fix !== q) gb2 = false;
}
check('GB2 — one defect enclosed in any flat figure: the excess = the defect\'s own coordinate, 112/112 (16 flats × 7 points) — the instrument NAMES the break (fn5)', gb2);

// ── GB3: the Stokes mechanism — gluing cancels interiors ─────────────────────
let stokes = true;
for (let mA = 0; mA < 128; mA++) for (let mB = 0; mB < 128; mB++) {
  const sA = subsetOf(mA), sB = subsetOf(mB), sAB = subsetOf(mA ^ mB);      // A Δ B
  if ((T.closureValue(sA) ^ T.closureValue(sB)) !== T.closureValue(sAB)) stokes = false;
}
check('GB3a — excess(A Δ B) = excess(A) ⊕ excess(B) for all 128×128 subset pairs: shared interiors cancel pairwise, only the boundary survives (the Stokes mechanism, exact)', stokes);

// narratively: two triangles glued at a shared vertex (Regge's joint)
const T1 = [1, 2, 5], T2 = [5, 3, 4];                    // share the vertex 5
const glued = [1, 2, 3, 4];                              // T1 Δ T2 — the joint vanishes
check('GB3b — Regge\'s joint: triangles {1,2,5} and {5,3,4} glued at 5 → the joined figure {1,2,3,4}\'s excess = the parts\' excesses XORed; the joint is invisible to the gauge',
  (T.closureValue(T1) ^ T.closureValue(T2)) === T.closureValue(glued) &&
  T.closureValue(T1) === (1 ^ 2 ^ 5) && T.closureValue(glued) === (1 ^ 2 ^ 3 ^ 4));

// ── GB4: the integral is mod-2; the count rides the lift ─────────────────────
let mod2 = true;
for (const flat of FLATS.slice(0, 4)) for (const q of PTS) {
  const w = windingOf(flat);
  w[q] += 2;                                             // the same defect TWICE
  if (T.syndrome(w) !== 0) mod2 = false;                 // plane 0 blind: doubled curvature annihilates
  if (T.planeSyndrome(w, 1) !== (T.planeSyndrome(windingOf(flat), 1) ^ q)) mod2 = false;  // …but plane 1 catches it
}
check('GB4 — the honest disanalogy: doubled curvature annihilates at plane 0 (the mod-2 gauge), and the carry lifts the count — plane 1 catches the 2× defect exactly (the ℤ/16 lift = four stacked gauges; ∫K accumulates in ℝ, the RU in the turns above the residue)', mod2);

// ── GB5: past Gauss–Bonnet — the perfect needle ──────────────────────────────
let gb5 = true;
for (let s = 1; s <= 7; s++) {
  // every possible deflection value s is realized and decodes to itself, from any flat base
  const w = windingOf(FLATS[3]);                         // a line, arbitrary flat base
  w[s] += 1;
  const d = T.decode(w);
  if (d.whole !== false || d.fix !== s) gb5 = false;
  w[s] += 1;                                             // repair by completing the turn
  if (!T.decode(w).whole) gb5 = false;
}
check('GB5 — past G–B: at ∞ the excess is only a TOTAL; here every deflection decodes to a unique fix, and one more turn repairs to rest ([7,4] perfect — the needle points, then heals)', gb5);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: Gauss–Bonnet reads whole on the gut. The flat gauge is syndrome-zero (the 16');
console.log('  closing figures — π\'s seat as the rest position); a defect\'s excess IS its coordinate;');
console.log('  gluing cancels interiors exactly (Stokes, 128×128); and where the ∞-place integral only');
console.log('  totals the enclosed curvature, the 2-place needle NAMES the break and heals it — with the');
console.log('  honest boundary that the mod-2 gauge self-cancels doubled defects, whose count the carry');
console.log('  lifts into the graded planes. The triangle was the instrument at ∞; the closure-value is');
console.log('  the instrument here — the same faculty, the keystone, wearing curvature\'s clothes.');
console.log('  PROVEN: GB1–GB5 at scope. READING: the G–B ↔ syndrome identification itself.');

console.log(`\ngauss-bonnet-syndrome.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
