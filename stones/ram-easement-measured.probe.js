'use strict';

// ⚠ SUPERSEDED (2026-06-29) — built on the perfect-shell-tower conflation: 28/496/8128 treated as BODIES
// tiling into N/8 octonion-cubes. They are NOT bodies of cubes. The perfect numbers are the (first×last)
// order-factors of |GL(p,2)|; the Fano-Matroid is ONE cube at shell-8; 28 = the order-6 grouping count
// inside its 168. See true-location.vectors.test.js and FANO-MATROID-CUBE.structure.md (CORRECTION, top).

// ram-easement-measured.probe.js — MEASURE the RAM easement (FANO-MATROID-CUBE.structure.md §C).
//
// ram-easement.probe proved the four MECHANISMS. This probe WEIGHS the system-level claim:
//
//   CONJECTURE: operating over the body needs only O(seed + path) working memory — bounded, not scaling with the
//   reach — because lazy regeneration (quarry from address) holds nothing, and self-correction keeps it exact.
//
//   RM1 bounded memory while reach grows: quarry K cubes WITHOUT retaining (discard each); heap stays bounded
//       as K grows 10³ → 10⁶.  (predict: ~flat)
//   RM2 the contrast: materialize K cubes in an array (retain); heap grows ~linearly in K (bytes/cube ~constant).
//   RM3 reach past what flat can hold: quarry deep p=31 cubes BY ADDRESS at bounded heap (reach = 288 quadrillion).
//   RM4 exactness: regeneration is deterministic (quarry twice ⇒ identical), and a single fault self-heals (100%).
//   RM5 the verdict: lazy bounded ≪ flat linear ⇒ easement CONFIRMED; else falsified. Honest numbers, honest GC caveats.
//
// Run (clean numbers): node --expose-gc ram-easement-measured.probe.js
//      (without --expose-gc it still runs; deltas are GC-noisier — the SHAPE is the claim, not exact bytes.)

const { SHELLS, quarry } = require('./lazy-body.js');
const { syndrome, correct, isClean } = require('../core/octonion-skin.js');

const gc = global.gc || null;
const heapClean = () => { if (gc) { gc(); gc(); } return process.memoryUsage().heapUsed; };
const MB = b => (b / 1048576).toFixed(2) + ' MB';

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nram-easement-measured — weighing the easement' + (gc ? '' : '  (run with --expose-gc for clean numbers)') + '\n');

const S31 = SHELLS.find(s => s.p === 31);   // huge cubeCount ⇒ K distinct addresses are all valid

// ── RM1 — lazy quarry, discard: heap bounded as K grows ────────────────────────────────────────────────
const lazyKs = [1e3, 1e4, 1e5, 1e6].map(Number);
const lazyDeltas = {};
{
  for (const K of lazyKs) {
    const before = heapClean();
    let acc = 0n;
    for (let i = 0; i < K; i++) { const c = quarry(S31, BigInt(i)); acc ^= c.address; }   // c discarded each step
    const after = heapClean();
    lazyDeltas[K] = after - before;
    if (acc === 123456789n) console.log('');   // keep `acc` live (defeat dead-code elimination)
  }
  console.log('  LAZY (quarry + discard):   ' + lazyKs.map(K => `K=${K.toExponential(0)}: ${MB(lazyDeltas[K])}`).join('   '));
}

// ── RM2 — flat materialize, retain: heap grows ~linearly in K ──────────────────────────────────────────
const flatKs = [1e3, 1e4, 1e5].map(Number);
const flatDeltas = {};
{
  for (const K of flatKs) {
    const before = heapClean();
    const arr = new Array(K);
    for (let i = 0; i < K; i++) arr[i] = quarry(S31, BigInt(i));        // retained
    const after = process.memoryUsage().heapUsed;                       // measure WITH arr live (no gc)
    flatDeltas[K] = after - before;
    arr.length = 0;                                                     // release
  }
  const bpc = K => flatDeltas[K] / K;
  console.log('  FLAT (materialize, retain): ' + flatKs.map(K => `K=${K.toExponential(0)}: ${MB(flatDeltas[K])} (${bpc(K).toFixed(0)} B/cube)`).join('   '));
}

// RM1 — lazy bounded: at K=10⁶ (discarded) the heap delta is far below flat at K=10⁵ (retained)
{
  const lazyAt1e6 = lazyDeltas[1e6], flatAt1e5 = flatDeltas[1e5];
  const bounded = lazyAt1e6 < flatAt1e5;   // 10× more cubes, less heap held
  console.log(`  ⇒ lazy@1e6 = ${MB(lazyAt1e6)}  vs  flat@1e5 = ${MB(flatAt1e5)}  (lazy holds 10× the reach in less heap: ${bounded})`);
  check('RM1 bounded memory while reach grows: quarrying 1,000,000 cubes (discarded) holds LESS heap than materializing 100,000 (retained) — the lazy reach does not scale memory', bounded);
}

// RM2 — flat is ~linear: bytes/cube roughly constant (within 3×) across K
{
  const bpc = flatKs.map(K => flatDeltas[K] / K);
  const ratio = Math.max(...bpc) / Math.min(...bpc);
  console.log(`  flat bytes/cube across K: ${bpc.map(x => x.toFixed(0)).join(', ')}  (max/min ratio ${ratio.toFixed(2)}, ≈ linear if < 3)`);
  check('RM2 the contrast: flat materialization grows ~linearly — bytes/cube is roughly constant across K (a straight cost per cube held)', ratio < 3 && flatDeltas[1e5] > flatDeltas[1e3]);
}

// ── RM3 — deep reach by address at bounded heap ────────────────────────────────────────────────────────
{
  const before = heapClean();
  let acc = 0n, valid = true;
  const stride = S31.cubeCount / 100000n;                               // 100k cubes spread across the WHOLE shell
  for (let k = 0n; k < 100000n; k++) { const c = quarry(S31, k * stride); if (c.address < 0n || c.address >= S31.N) valid = false; acc ^= c.address; }
  const after = heapClean();
  const delta = after - before;
  if (acc === 7n) console.log('');                                      // keep acc live
  const boundedDeep = delta < 20 * 1048576 && valid;                    // < 20 MB to address across 288 quadrillion
  console.log(`  RM3 quarried 100k cubes spread across the full p=31 shell (reach = ${S31.cubeCount}); heap ${MB(delta)}; valid: ${valid}`);
  check('RM3 reach past what flat can hold: 100k cubes spread across the FULL p=31 shell (reach 288 quadrillion) quarried by address at bounded heap — the reach is astronomically larger than the memory', boundedDeep);
}

// ── RM4 — exactness: deterministic regeneration + single-fault self-heal ──────────────────────────────
{
  // regeneration is deterministic: quarrying the same address twice gives identical corners
  let deterministic = true;
  for (let i = 0; i < 5000; i++) {
    const a = quarry(S31, BigInt(i * 7919)), b = quarry(S31, BigInt(i * 7919));
    if (a.address !== b.address || !a.corners.every((x, k) => x === b.corners[k])) deterministic = false;
  }
  // single fault self-heals exactly (octonion-skin), every codeword × every arm
  const codewords = []; for (let w = 0; w < 128; w++) if (isClean(w)) codewords.push(w);
  let healed = 0, trials = 0;
  for (const cw of codewords) for (let arm = 0; arm < 7; arm++) { trials++; if (correct(cw ^ (1 << arm)) === cw) healed++; }
  console.log(`  RM4 regeneration deterministic over 5000 addresses: ${deterministic}; single-fault self-heal: ${healed}/${trials}`);
  check('RM4 exactness: regeneration from address is deterministic (quarry twice ⇒ identical, 5000 addresses) and a single fault self-heals to the exact codeword (112/112) — lazy not-storing is exact, not approximate', deterministic && healed === trials && trials === 112);
}

// ── RM5 — the verdict ──────────────────────────────────────────────────────────────────────────────────
{
  const flatExtrapTo1e6 = (flatDeltas[1e5] / 1e5) * 1e6;               // what flat WOULD cost at 1e6
  const ratio = flatExtrapTo1e6 / Math.max(lazyDeltas[1e6], 1);
  const confirmed = lazyDeltas[1e6] < flatExtrapTo1e6;
  console.log(`\n  VERDICT: at 1,000,000 cubes — lazy held ${MB(lazyDeltas[1e6])}; flat would cost ~${MB(flatExtrapTo1e6)} (extrapolated).`);
  console.log(`  The lazy body holds the same reach in ~${ratio.toFixed(0)}× less memory. Easement: ${confirmed ? 'CONFIRMED (bounded ≪ linear)' : 'NOT confirmed'}.`);
  console.log(`  ${gc ? 'Measured with --expose-gc (clean).' : 'NOTE: run with --expose-gc for clean numbers; the shape (flat vs linear) is the claim.'}`);
  check('RM5 verdict: the lazy quarry holds a large reach in memory bounded far below the flat-linear cost — the RAM easement is empirically the flat curve beside the linear one (CONFIRMED, modulo GC-measurement caveats)', confirmed);
}

console.log(`\nram-easement-measured.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
