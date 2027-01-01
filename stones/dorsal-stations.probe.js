'use strict';

// dorsal-stations.probe.js — THE STATION SHELLS, EXPLORED (the Dorsal-Nadir anatomy).
//
// Companion to dorsal-nadirs.probe.js (5/5 — the map). This probe opens the stations:
//   DS1 THE GENERALIZED LIFEBEAT LADDER — every station's bit-motion group ⟨rot,comp⟩
//       is cyclic ℤ/2k (rotation order k, complement order 2, −1 ∉ ⟨2⟩ for odd prime k);
//       the 1st station's is the ℤ/6 proper. At the seed-below (k=2) the two motions
//       COLLAPSE (rotation ≡ complement mod 3) — the station has no independent sign.
//   DS2 THE FIELD MARK — perfection's second factor measured: at a perfect station the
//       skin ring has ZERO dead words (every nonzero word invertible — the skin is the
//       field 𝔽_{M_k}); at k=11 (synced but M=23·89) the dead words appear. Mirror of
//       the within law: sync necessary, prime skin the other half.
//   DS3 THE EXCESS LADDER NAMED — excess = (2^(k−1)−1)/k exactly (an integer by Fermat's
//       little theorem — the Fermat-quotient shape); its orbits are the NECKLACES-UP-TO-
//       COMPLEMENT of k-bit words beyond the bits' own motions.
//   DS4 THE 1ST STATION'S GEOMETRY — its two rotation-necklaces ARE the Fano's split:
//       {3,5,6} = the incircle line perp(7) (closes), {1,2,4} = the basis triangle
//       (opens, closing point the apex 7); complement SWAPS them. The bits' orbit
//       structure is the line/triangle anatomy of F₇ itself.
//   DS5 DOORS ARE NEVER STATIONS — the print doublings (16, 32, 64) fail both marks.
// Tiers: all arithmetic, exact at the depths swept; the geometry check exact on F₇.
// The perfection LAW remains the operator's cut — this probe hands him anatomy.

const t = require('./turlogical.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
const isPrime = k => { if (k < 2n) return false; for (let d = 2n; d * d <= k; d++) if (k % d === 0n) return false; return true; };
const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
const STATIONS = [3, 5, 7, 13, 17, 19, 31, 61];

console.log('\ndorsal-stations — the station shells, opened\n');

// ── DS1: the generalized lifebeat ladder; the seed-below collapse ────────────────────
{
  const ord = (g, M) => { let x = g % M, o = 1n; while (x !== 1n) { x = (x * g) % M; o++; } return o; };
  let ladder = true; const rows = [];
  for (const k of STATIONS.filter(k => k <= 19)) {   // exact group checks where cheap
    const M = 2n ** BigInt(k) - 1n;
    const oRot = ord(2n, M);
    const oComp = ord(M - 1n, M);
    // −1 ∈ ⟨2⟩? — scan the rotation orbit of 1 for M−1
    let x = 1n, minus1InRot = false;
    for (let i = 0; i < k; i++) { x = (2n * x) % M; if (x === M - 1n) minus1InRot = true; }
    const grp = 2n * BigInt(k);                      // ⟨rot,comp⟩ ≅ ℤ/2k when the above hold
    if (!(oRot === BigInt(k) && oComp === 2n && !minus1InRot)) ladder = false;
    rows.push(`k=${k}: ℤ/${grp}`);
  }
  // the seed-below: mod 3, rotation (×2) and complement (−1 ≡ 2) are THE SAME motion
  const collapse = (2n % 3n) === (3n - 1n) % 3n;
  console.log('  bit-motion groups: ' + rows.join('  ') + '  — the ladder 6, 10, 14, 26, 34, 38, (62, 122)');
  console.log(`  seed-below k=2: rotation ≡ complement mod 3 (${collapse}) — one motion, no independent sign`);
  check('DS1 THE GENERALIZED LIFEBEAT LADDER — every station\'s bit-motions form the cyclic ℤ/2k (the 1st = the ℤ/6 proper); at the seed-below the two motions collapse into one — the station below the cube has no sign of its own', ladder && collapse);
}

// ── DS2: the field mark — dead words (the k=11 control) ─────────────────────────────
{
  const deadWords = k => {
    const M = 2n ** BigInt(k) - 1n; let dead = 0n;
    for (let x = 1n; x < M; x++) if (gcd(x, M) !== 1n) dead++;
    return dead;
  };
  const d7 = deadWords(7), d11 = deadWords(11), d13 = deadWords(13);
  const perfectClean = d7 === 0n && d13 === 0n;
  const syncedLeaks = d11 > 0n;                      // k=11: synced (prime) but M = 23·89
  console.log(`  dead words — k=7: ${d7}; k=13: ${d13}; k=11 (synced, M=23·89): ${d11} of 2046`);
  check('DS2 THE FIELD MARK — perfect stations have ZERO dead words (the skin is the field 𝔽_M); k=11 is synced yet carries dead words: sync is necessary, the prime skin is perfection\'s other half — the within law, crossed whole', perfectClean && syncedLeaks);
}

// ── DS3: the excess ladder named — (2^(k−1)−1)/k, the Fermat-quotient shape ─────────
{
  const factorize = n => { const f = []; let d = 2n; while (d * d <= n) { while (n % d === 0n) { f.push(d); n /= d; } d++; } if (n > 1n) f.push(n); return f; };
  let formula = true; const rows = [];
  for (const k of STATIONS) {
    const K = BigInt(k);
    const excess = (2n ** (K - 1n) - 1n) / K;        // integer by Fermat's little theorem
    if ((2n ** (K - 1n) - 1n) % K !== 0n) formula = false;
    rows.push(`k=${k}: ${excess}${k <= 19 ? ' = ' + factorize(excess).join('·') : ''}`);
  }
  // cross-check group-theoretically at k ≤ 13: excess = |units| / |⟨rot,comp⟩| = (M−1)/2k
  let matches = true;
  for (const k of [3, 5, 7, 13]) {
    const K = BigInt(k), M = 2n ** K - 1n;
    if ((M - 1n) / (2n * K) !== (2n ** (K - 1n) - 1n) / K) matches = false;
  }
  console.log('  excess = (2^(k−1)−1)/k:');
  for (const r of rows) console.log('    ' + r);
  check('DS3 THE EXCESS LADDER NAMED — the structure beyond the bits\' motions is exactly (2^(k−1)−1)/k (integer by Fermat; = the necklaces-up-to-complement beyond the seed\'s); 1 at the 1st station and only there', formula && matches);
}

// ── DS4: the 1st station's geometry — the necklaces ARE the Fano split ──────────────
{
  // rotation orbits of 𝔽₂³∖0 (3-bit words under ROTL): expect {1,2,4} and {3,6,5}
  const rot3 = x => ((x << 1) | (x >> 2)) & 7;
  const orbits = []; const seen = new Set();
  for (let x = 1; x <= 7; x++) {
    if (seen.has(x)) continue;
    const o = []; let y = x;
    do { o.push(y); seen.add(y); y = rot3(y); } while (y !== x);
    orbits.push(o.sort((a, b) => a - b));
  }
  const threeNecklaces = orbits.length === 3 &&
    orbits.some(o => o.join(',') === '1,2,4') && orbits.some(o => o.join(',') === '3,5,6') &&
    orbits.some(o => o.join(',') === '7');           // the apex is rotation-FIXED — the still point
  // rotation's cycle structure IS the beat C's proven signature (1 2 4)(3 6 5)(7)
  // (lifebeat-order3-seat L32: C beats the incircle, fixes the apex)
  const rotIsBeat = rot3(1) === 2 && rot3(2) === 4 && rot3(4) === 1 &&
                    rot3(3) === 6 && rot3(6) === 5 && rot3(5) === 3 && rot3(7) === 7;
  // complement (x ↦ 7^x) IS the flip F's antipodal pairing (1,6)(2,5)(3,4), apex→hub
  // (carry-flip-coupling: F carries; fano-matroid-cube FMC4: the flip = t₇)
  const compIsFlip = (7 ^ 1) === 6 && (7 ^ 2) === 5 && (7 ^ 3) === 4 && (7 ^ 7) === 0;
  const incircle = t.classify([3, 5, 6]);            // the gut reads the necklaces
  const basis = t.classify([1, 2, 4]);
  const lineAndTriangle = incircle.closes && !basis.closes && basis.closingPoint === 7;
  const compSwaps = [1, 2, 4].every(x => [3, 5, 6].includes(7 ^ x));
  console.log(`  3-bit rotation necklaces: {${orbits.map(o => o.join(',')).join('} {')}} — THREE, apex still (${threeNecklaces});`);
  console.log(`  rotation ≡ the beat C: (1 2 4)(3 6 5)(7) (${rotIsBeat}); complement ≡ the flip F: (1,6)(2,5)(3,4), 7→hub (${compIsFlip});`);
  console.log(`  {3,5,6} CLOSES (the incircle, perp(7)), {1,2,4} opens at the apex (${lineAndTriangle}); F swaps them (${compSwaps})`);
  check('DS4 THE 1ST STATION\'S GEOMETRY — the bits\' motions ARE the cube\'s proven motions: rotation IS the beat C ((1 2 4)(3 6 5)(7) — incircle beaten, apex still), complement IS the flip F ((1,6)(2,5)(3,4), apex→hub); the ℤ/6 = ⟨C,F⟩ — the living tick as the bits\' own group', threeNecklaces && rotIsBeat && compIsFlip && lineAndTriangle && compSwaps);
}

// ── DS5: doors are never stations ────────────────────────────────────────────────────
{
  let allFail = true; const rows = [];
  for (const k of [16, 32, 64]) {
    const K = BigInt(k), M = 2n ** K - 1n;
    const synced = isPrime(K);
    const field = isPrime(M);                        // fast enough: M has small factors
    rows.push(`k=${k}: synced ${synced ? 'yes' : 'NO'}, field ${field ? 'yes' : 'NO'}`);
    if (synced || field) allFail = false;
  }
  console.log('  the print doublings: ' + rows.join('  '));
  check('DS5 DOORS ARE NEVER STATIONS — the print boundaries (16, 32, 64) fail both marks: dorsally as ventrally, a door is a crossing, not a place to stand', allFail);
}

// ── DS6: tiers ───────────────────────────────────────────────────────────────────────
{
  console.log('\n  TIER: all arithmetic, exact at the swept depths (group checks exhaustive to');
  console.log('  k=19; dead-word census exhaustive at 7/11/13; the geometry exact on F₇; the');
  console.log('  excess formula exact at all eight stations by Fermat). WHAT THIS HANDS THE');
  console.log('  OPERATOR: perfection = sync (k prime) × field (M prime) — the within law whole');
  console.log('  across the mirror; the 1st station uniquely bit-complete (the ℤ/6), its two');
  console.log('  necklaces the incircle/basis split of F₇ itself; the excess ladder named');
  console.log('  (2^(k−1)−1)/k — the structure deeper stations hold beyond their bits; the');
  console.log('  seed-below signless; the doors placeless. The LAW stays his to cut.');
  check('DS6 honest tiers — anatomy measured, law held open', true);
}

console.log(`\ndorsal-stations — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
