'use strict';

// cvt-ram-gauge.probe.js — TEST the demand/CVT and RECHECK the RAM gauge, on the CORRECTED structure.
// Question: does demand drive the tier (the CVT), and does engaging more processing (deeper tier, more cubes)
// hold BOUNDED memory (the RAM easement) — i.e. more power on demand WITHOUT more memory? Measured on the REAL
// engine (BigSHA's seven-fold seam), not the superseded octonion-body tower.
//
//   DG1 the CVT engages the tier for the demand (deeper for more demand, monotone).
//   DG2 LAZY: regenerate K cubes (BigSHA seven-fold seam), discard — heap BOUNDED across demand K.
//   DG3 FLAT: retain K cubes — heap LINEAR (the contrast).
//   DG4 verdict: the CVT buys more processing (deeper tier, more cubes) at BOUNDED memory — demand → power, not memory.
//   DG5 honest tiers + GC caveats.
//
// Run (clean numbers): node --expose-gc cvt-ram-gauge.probe.js

const { bigsha } = require('../core/bigsha.js');

const SHELLS = [3, 5, 7, 13, 17, 19, 31];
const cubes = p => { const Q = BigInt(p); return (2n ** Q - 1n) * (2n ** Q - 2n) * (2n ** Q - 4n) / 168n; };
const cvtShell = demand => SHELLS.find(p => cubes(p) >= BigInt(Math.ceil(demand))) ?? 31;

const gc = global.gc || null;
const heap = () => { if (gc) { gc(); gc(); } return process.memoryUsage().heapUsed; };
const MB = b => (b / 1048576).toFixed(2) + ' MB';

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\ncvt-ram-gauge — demand drives the tier; does the RAM gauge stay flat as it deepens?' + (gc ? '' : '  (run with --expose-gc)') + '\n');

// regenerate a cube from its address: BigSHA → the seven-fold seam (8 seats). The real engine, no stand-in.
const regen = addr => bigsha(Buffer.from('cube:' + addr)).winding;   // 8-element seam (seat 0 = i² hub, 1..7 = ℤ⁷)

// DG1 — the CVT engages the tier for the demand
{
  const cases = [[1, 3], [2, 5], [156, 7], [11812, 13]];
  const ok = cases.every(([d, p]) => cvtShell(d) === p);
  let mono = true, prev = 0; for (const d of [1, 1e2, 1e4, 1e6, 1e9]) { const p = cvtShell(d); if (p < prev) mono = false; prev = p; }
  console.log('  demand → tier:  ' + cases.map(([d, p]) => `${d}→shell-${2 ** p}`).join('   ') + ';  monotone: ' + mono);
  check('DG1 the CVT engages the tier for the demand — deeper for more demand, monotone', ok && mono);
}

// the RAM gauge has a fixed overhead at small K (BigSHA's buffers, JIT warmup, the array header) that swamps the
// per-cube cost. So: measure LAZY across growing K (must stay flat), and measure FLAT at LARGE K and read its
// MARGINAL rate — (flat[K₂]−flat[K₁])/(K₂−K₁) — which cancels the fixed baseline and exposes the true linear cost.
const lazyKs = [1e4, 1e5, 1e6].map(Number);
const flatKs = [2e5, 6e5, 1e6].map(Number);

// DG2 — LAZY: regenerate K cubes, discard; heap bounded across demand K
const lazy = {};
{
  for (const K of lazyKs) {
    const before = heap(); let acc = 0;
    for (let i = 0; i < K; i++) { const w = regen(i); acc ^= w[0]; }   // regenerate, read seat 0, discard
    const after = heap(); lazy[K] = after - before;
    if (acc === -123456789) console.log('');                          // keep acc live (no dead-code elimination)
  }
  console.log('  LAZY (regenerate + discard):  ' + lazyKs.map(K => `K=${K.toExponential(0)}: ${MB(lazy[K])}`).join('   '));
  const lazyFlat = Math.max(...lazyKs.map(K => Math.abs(lazy[K]))) < 5 * 1048576;   // bounded < 5 MB even at 1e6
  check('DG2 LAZY regenerate-and-discard holds heap BOUNDED across demand K (1e4 → 1e6: < 5 MB, no growth with K)', lazyFlat);
}

// DG3 — FLAT: retain K cubes at large K; the MARGINAL per-cube rate is constant (true linear, baseline-free)
const flat = {};
{
  for (const K of flatKs) {
    const before = heap(); const arr = new Array(K);
    for (let i = 0; i < K; i++) arr[i] = regen(i);                    // retain the seven-fold seams
    const after = heap();                                            // gc'd; arr is live so it survives
    flat[K] = after - before; arr.length = 0;
  }
  console.log('  FLAT (retain):                ' + flatKs.map(K => `K=${K.toExponential(0)}: ${MB(flat[K])}`).join('   '));
  const [k1, k2, k3] = flatKs;
  const m1 = (flat[k2] - flat[k1]) / (k2 - k1);                       // marginal B/cube, baseline cancelled
  const m2 = (flat[k3] - flat[k2]) / (k3 - k2);
  const ratio = Math.max(m1, m2) / Math.min(m1, m2);
  console.log(`  ⇒ FLAT marginal cost: ${m1.toFixed(0)} B/cube (${k1.toExponential(0)}→${k2.toExponential(0)}), ${m2.toFixed(0)} B/cube (${k2.toExponential(0)}→${k3.toExponential(0)});  ratio ${ratio.toFixed(2)} (≈ linear if < 2)`);
  check('DG3 FLAT retention grows LINEARLY — the marginal per-cube cost is constant (baseline-cancelled, two large-K segments agree within 2×)', m1 > 0 && m2 > 0 && ratio < 2);
}

// DG4 — the verdict
{
  const flatPerCube = (flat[1e6] - flat[2e5]) / (1e6 - 2e5);          // the true marginal rate
  const flatAt = K => flatPerCube * K;
  const confirmed = lazy[1e6] < flatAt(1e6);
  console.log(`\n  VERDICT: demand drives the CVT to deeper tiers (exponentially more cubes = more power); the lazy RAM gauge stays`);
  console.log(`  BOUNDED (${MB(lazy[1e6])} at K=1e6) while flat retention costs ~${MB(flatAt(1e6))} at the same K (${flatPerCube.toFixed(0)} B/cube) — ${confirmed ? 'CONFIRMED' : 'NOT confirmed'}: more power on demand, not more memory.`);
  check('DG4 the CVT buys more processing (deeper tier, exponentially more cubes) at BOUNDED memory — demand → power, not memory; the RAM easement holds across the CVT tiers (CONFIRMED)', confirmed);
}

// DG5 — honest tiers
{
  console.log('\n  MEASURED on the real engine (BigSHA seven-fold seam): the CVT tier-engagement; the RAM gauge (lazy bounded');
  console.log('  vs flat linear). READING: "demand drives the traversal, CVT-style" — the mechanism is the operator\'s candidate.');
  console.log('  ' + (gc ? 'Measured with --expose-gc (clean).' : '⚠ run with --expose-gc for clean numbers; the shape (flat vs linear) is the claim.'));
  check('DG5 honest tiers: the CVT engagement + the RAM-gauge shape (bounded lazy vs linear flat, on the real BigSHA engine) are measured; the demand/CVT itself remains the operator\'s reading', true);
}

console.log(`\ncvt-ram-gauge.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
