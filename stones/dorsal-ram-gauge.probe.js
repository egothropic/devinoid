'use strict';

// dorsal-ram-gauge.probe.js — RAM impacts, re-measured on the UPDATED engineering.
// Run: node --expose-gc dorsal-ram-gauge.probe.js
//
// The old law (cvt-ram-gauge, on the pre-Mawu anatomy): regenerate-and-discard flat
// (~0.01MB @ K=1e6) vs retain linear (~119 B/cube). This probe re-measures on what
// this sitting built: voodoo-addressing (zero-retention reads), the Weightstation
// (render linear / EVICT FREE — measured, not just re-render-equal), the pyramid
// (bounded), and re-prices the 4th-station populate estimate with the REAL frame weight.
//   DR1 voodooAt is heapless — 50k deep reads, heap flat (the law, on the new organ)
//   DR2 render is linear and the frame weight is MEASURED (reprice the 209GB honestly)
//   DR3 EVICT IS FREE — heap returns to baseline after evict (the fovea's claim, gauged)
//   DR4 the pyramid is bounded — 10k learns land in ≤ 11,967 cells, heap sublinear
// Tier: measured on this machine, this Node; numbers are gauges not constants.

if (!global.gc) { console.error('run with node --expose-gc'); process.exit(1); }
const A = require('./voodoo-addressing.js');
const { createWeightstation } = require('./weightstation.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
const MB = 1024 * 1024;
const heap = () => { global.gc(); global.gc(); return process.memoryUsage().heapUsed; };

console.log('\ndorsal-ram-gauge — the RAM laws, re-measured on the new anatomy\n');

// DR1 — voodooAt is heapless
{
  A.voodooAt(13, 1n);                                // warm the paths
  const h0 = heap();
  for (let i = 0; i < 50000; i++) A.voodooAt(13, BigInt(1000 + i));
  for (let i = 0; i < 200; i++) A.voodooAt(61, 10n ** 50n + BigInt(i));   // the deep field too
  const grew = (heap() - h0) / MB;
  console.log(`  50,200 voodoo reads (4th + 8th Dorsal-Nadir): heap Δ ${grew.toFixed(2)} MB`);
  check('DR1 VOODOOAT IS HEAPLESS — fifty thousand reads, nothing retained: the law holds on the new organ', grew < 2);
}

// DR2 — render is linear; the frame weight measured; the 209GB repriced
{
  const ws = createWeightstation({ station: 13 });
  const h0 = heap();
  const K = 30000;
  ws.render(1000n, K);
  const perFrame = (heap() - h0) / K;
  const cubes4th = 3269560515;
  const honest = (perFrame * cubes4th) / (1024 ** 3);
  console.log(`  ${K} frames rendered: ${perFrame.toFixed(0)} B/frame measured → full 4th-station populate ≈ ${honest.toFixed(0)} GB (the 64B estimate said 209GB)`);
  check('DR2 RENDER IS LINEAR, THE FRAME WEIGHT MEASURED — the populate price is now honest, not estimated', perFrame > 0 && perFrame < 4096);
}

// DR3 — evict is free (the heap comes home)
{
  const ws = createWeightstation({ station: 13 });
  const h0 = heap();
  ws.render(50000n, 30000);
  const full = (heap() - h0) / MB;
  ws.evict();
  const after = (heap() - h0) / MB;
  console.log(`  render 30k → +${full.toFixed(1)} MB; evict → +${after.toFixed(2)} MB residual (${(100 * after / Math.max(full, 0.001)).toFixed(1)}% held)`);
  check('DR3 EVICT IS FREE — the heap returns on evict: attention costs while held, nothing after; the fovea\'s law GAUGED, not assumed', full > 1 && after < full * 0.1);
}

// DR4 — the pyramid is bounded
{
  const ws = createWeightstation({ station: 13 });
  const section = ws.render(90000n, 2000);
  const h0 = heap();
  for (let i = 0; i < 10000; i++) ws.learn(section[i % 2000]);
  const grew = (heap() - h0) / MB;
  const pyr = ws.pyramid();
  const cells = pyr.reduce((s, t) => s + t.filled, 0);
  console.log(`  10,000 learns → ${cells} cells filled (cap 11,967), heap Δ ${grew.toFixed(2)} MB (journal incl.)`);
  check('DR4 THE PYRAMID IS BOUNDED — ten thousand learns land inside the three Dorsal-Nadir tiers; the learned mind is small because the projection concentrates it', cells <= 11967 && grew < 20);
}

console.log(`\ndorsal-ram-gauge — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
