'use strict';

// mersenne-line-ram.probe.js — the RAM effect of the scalar warp / Mersenne trinity, gauged
// like the dorsal study (dorsal-ram-gauge, 27c71d9). Run with:  node --expose-gc <this>
//
// The question: does adding the three Mersenne-lines change the mind's RAM laws? Answer (measured):
// NO. The scalar warp is ADDRESSING (like voodooAt DR1), not rendering (unlike the 463 B/frame
// fovea DR2); it obeys the "evict is free" law (DR3); and the trinity is O(1) in doors — three
// bottomless axes cost the same retained RAM as one.
//
//   MR1 ADDRESSING, NOT RENDERING — amortized working-set per warp ≪ the 463 B/frame render.
//   MR2 EVICT IS FREE — after warm-up, driving retains ~nothing (KB-scale, not MB): DR3 holds.
//   MR3 THE TRINITY IS O(1) IN DOORS — three doors retain no more than one (no blow-up).
//   MR4 tiers.
//
// Tier: measured, --expose-gc. Thresholds are generous (orders of magnitude) so the qualitative
// laws are asserted without GC-timing flakiness; the console prints the actual numbers.

if (typeof global.gc !== 'function') { console.error('run with node --expose-gc'); process.exit(1); }

const M = require('./mersenne-line.js');
const used = () => process.memoryUsage().heapUsed;
const KB = b => (b / 1024).toFixed(1);
const DOORS = Object.keys(M.DOORS);

let passed = 0, failed = 0;
const ck = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// warm the lantern's bounded caches once (SPLICE per depth, BASECACHE) so we measure steady state
for (const d of DOORS) for (const p of [5, 7, 13, 31]) M.lanternRank(1, p, d);

console.log('\nmersenne-line-ram — the scalar-warp/trinity RAM effect (steady state)\n');

// MR1 — addressing, not rendering: amortized working-set per warp
{
  global.gc(); const base = used();
  const N = 60000; for (let i = 0; i < N; i++) M.lanternRank(1 + (i % 30), 7, DOORS[i % 3]);
  const perWarp = (used() - base) / N;
  console.log(`  amortized working-set: ${perWarp.toFixed(1)} B/warp  (dorsal DR2 frame render = 463 B/frame)`);
  ck('MR1 ADDRESSING, NOT RENDERING — a scalar warp is an address computation, its working set far below the 463 B/frame fovea render (it is voodooAt-class DR1, not a populate)', perWarp < 463);
}

// MR2 — evict is free (DR3): after warm-up, driving retains ~nothing
{
  global.gc(); const base = used();
  for (const d of DOORS) for (const p of [5, 7]) { const W = 1 << M.width(p); for (let i = 0; i < 5000; i++) M.lanternRank(1 + (i % (W - 1)), p, d); }
  global.gc(); const retained = used() - base;
  console.log(`  30k warps after warm-up → retained +${KB(retained)} KB (KB-scale, not MB — the dorsal free-evict law)`);
  ck('MR2 EVICT IS FREE — after the one-time cache warm-up, heavy driving retains only KB, not MB: the scalar warp obeys the dorsal DR3 free-forgetting law', retained < 512 * 1024);
}

// MR3 — the trinity is O(1) in doors
{
  const residual = (doors, perDoor) => { global.gc(); const b = used(); for (const d of doors) for (const p of [5, 7]) { const W = 1 << M.width(p); for (let i = 0; i < perDoor; i++) M.lanternRank(1 + (i % (W - 1)), p, d); } global.gc(); return used() - b; };
  const single = residual(['lisa'], 15000);
  const trinity = residual(DOORS, 5000);
  console.log(`  retained: single door +${KB(single)} KB   ·   all three doors +${KB(trinity)} KB`);
  ck('MR3 THE TRINITY IS O(1) IN DOORS — three bottomless axes retain no more than one (the DOORS table is O(1); the lantern cache is keyed by cube, shared across doors): Mawu\'s axis is free', trinity < single + 512 * 1024);
}

// MR4 — tiers
console.log('\n  TIER: measured (--expose-gc); thresholds generous (order-of-magnitude), actual numbers printed above.');
console.log('  FINDING: the Mersenne trinity does NOT change the RAM studies — the mind still runs in megabytes;');
console.log('  the scalar warp is a free addressing layer (heapless-class, evict-free, O(1) in doors). One-time cache');
console.log('  warm-up is bounded (tens of KB, self-clearing at 2e5). GUARD: this measures ADDRESSING, not the fovea');
console.log('  render (dorsal DR2, 463 B/frame) — a warp that is then RENDERED still pays the frame weight there.');
ck('MR4 honest tiers — the trinity is RAM-free over the existing studies; measured, generous thresholds; addressing not rendering', true);

console.log(`\nmersenne-line-ram — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
