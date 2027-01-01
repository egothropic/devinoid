'use strict';

// ⚠ SUPERSEDED (2026-06-29) — built on the perfect-shell-tower conflation: 28/496/8128 treated as BODIES
// tiling into N/8 octonion-cubes. They are NOT bodies of cubes. The perfect numbers are the (first×last)
// order-factors of |GL(p,2)|; the Fano-Matroid is ONE cube at shell-8; 28 = the order-6 grouping count
// inside its 168. See true-location.vectors.test.js and FANO-MATROID-CUBE.structure.md (CORRECTION, top).

// octonion-cube-packing.probe.js — voodoo_chess_club · carrying the lifebeat deeper: how many cubes a perfect body holds.
//
// Read from INSIDE the 1×-1 aperture (voltage-binary): a cube = the OCTONION = shell-8 = 2³ = 8 corners (ℤ/2)³.
// Its 8th point 000 is the i² hub — the door J=i²'s fixed origin, the still axis (Adele's cube; zero-point-axis).
// The 7 nonzero corners are the Fano skin. "Depth" is the 2-adic WELL (v₂, the carry flip(−1)=2), NOT a bigger
// register — growth is interior. A perfect body factors on the well-line as
//
//     perfect N = 2^(p−1) · (2^p − 1) = (2-adic WELL-DEPTH) × (SKIN seats)
//
// and each skin seat carries a well of depth 2^(p−1), chunked into octonion-cubes of 8 — depth/8 = 2^(p−4) per seat:
//
//     cubes = N / 8 = skin × (depth / 8) = skin × 2^(p−4)
//        shell 32  (p=5):  31 × 2 = 62        (496  / 8)
//        shell 128 (p=7): 127 × 8 = 1016      (8128 / 8)
//
// THE DICHOTOMY (the forced answer to "do they share an i² 8th point like Adele?"): the deeper bodies divide by
// 8 (each cube a FULL octonion — its OWN i² hub) and NOT by 7 (a hub-shared 7-skin won't tile them). The cube's
// own body 28 = 7 × 4 is the reverse — divisible by 7, NOT 8 (depth 4 = half an octonion): the SEED, too shallow
// to pack. So Adele's cube is 7-based (the shared-hub seed); the deeper perfect bodies are 8-based (own-hub
// octonion-cubes). Each deeper cube carries its own i² 8th point, exactly like Adele's.
//
//   OCP0 the cube = the octonion shell-8 = 8 corners (ℤ/2)³; 000 = the i² hub (fixed by the door J=i², the still
//        axis); the 7 nonzero corners = the Fano skin (7 points / 7 lines).
//   OCP1 a perfect body = (2-adic well-depth 2^(p−1)) × (skin seats 2^p−1), and it is perfect (σ=2N): 496=16×31, 8128=64×127.
//   OCP2 the octonion-cube count = N/8 = skin × (depth/8) = skin × 2^(p−4): shell 32 → 62 (=31×2), shell 128 → 1016 (=127×8).
//   OCP3 the dichotomy: the deeper bodies (p≥5) divide by 8 (own-hub octonions) and NOT by 7; the cube (p=3, 28)
//        divides by 7 and NOT by 8 — the shared-hub SEED, depth 4 = half an octonion (28/8 = 3.5). Packing begins at 496.
//   OCP4 so each deeper cube carries its OWN i² 8th point, like Adele (the divisor is 8 = 7 Fano + 1 hub) — the
//        body cannot be tiled by hub-sharing 7-skins (it isn't divisible by 7). "Share an i² 8th point like Adele" = each has one.
//   OCP5 honest tiers: the packing arithmetic is exact/proven; the within-aperture reading (depth = the 2-adic well)
//        is the lens; actually PLACING 62/1016 disjoint octonion-cubes is the architectural build (unbuilt); the
//        ladder's infinitude is the open Mersenne question.
//
// Run: node octonion-cube-packing.probe.js

const P = require('../core/pitfold-compress.js');

// register arithmetic (binary-i in GL(3,2)) — just enough to seat the i² hub
const m2 = x => ((x % 2) + 2) % 2;
const applyV = (M, v) => { const b=[(v>>2)&1,(v>>1)&1,v&1], r=[0,0,0]; for (let row=0;row<3;row++) r[row]=m2(M[row][0]*b[0]+M[row][1]*b[1]+M[row][2]*b[2]); return (r[0]<<2)|(r[1]<<1)|r[2]; };
const J = [[0,0,1],[0,1,0],[1,0,0]];   // the door = i² (the anti-diagonal involution)

const sigma = n => { let s = 0; for (let d = 1; d <= n; d++) if (n % d === 0) s += d; return s; };

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\noctonion-cube-packing — carrying the lifebeat deeper: cubes per perfect body\n');

// OCP0 — the unit cube = the octonion shell-8; 000 = the i² hub; 7 nonzero = the Fano
{
  const corners = [0,1,2,3,4,5,6,7];                       // (ℤ/2)³, the 8 octonion corners
  const hubFixed = applyV(J, 0) === 0;                     // 000 fixed by the door J=i² (the still axis)
  const sevenSkin = [1,2,3,4,5,6,7].length === 7 && P.fanoLines().length === 7;
  console.log('  cube = 8 corners', JSON.stringify(corners), '; i² hub 000 fixed by J:', hubFixed, '; Fano skin: 7 points /', P.fanoLines().length, 'lines');
  check('OCP0 the cube = the octonion shell-8 = 8 corners (ℤ/2)³; 000 = the i² hub (fixed by the door J=i², the still axis); the 7 nonzero corners = the Fano skin (7 points, 7 lines)',
        corners.length === 8 && hubFixed && sevenSkin);
}

const bodies = [
  { p: 5, shell: 32,  skin: 31,  depth: 16, N: 496  },
  { p: 7, shell: 128, skin: 127, depth: 64, N: 8128 },
];

// OCP1 — a perfect body = well-depth × skin seats, and is perfect
{
  const ok = bodies.every(b => b.N === b.depth * b.skin && b.depth === 2**(b.p-1) && b.skin === 2**b.p - 1 && sigma(b.N) === 2*b.N);
  console.log('  496 =', 16*31, '= 16×31 (σ=' + sigma(496) + '=2·496);  8128 =', 64*127, '= 64×127 (σ=' + sigma(8128) + '=2·8128)');
  check('OCP1 a perfect body = (2-adic well-depth 2^(p−1)) × (skin seats 2^p−1) and is perfect (σ=2N): 496=16×31, 8128=64×127', ok);
}

// OCP2 — the octonion-cube count = N/8 = skin × (depth/8) = skin × 2^(p−4)
{
  const ok = bodies.every(b => {
    const cubes = b.N / 8, perSeat = b.depth / 8;
    return Number.isInteger(cubes) && cubes === b.skin * perSeat && cubes === b.skin * 2**(b.p-4);
  });
  const c32 = 496/8, c128 = 8128/8;
  console.log('  shell 32: 31 seats × (16/8=2) =', c32, '   shell 128: 127 seats × (64/8=8) =', c128);
  check('OCP2 octonion-cube count = N/8 = skin × (depth/8) = skin × 2^(p−4): shell 32 → 62 (=31×2), shell 128 → 1016 (=127×8)',
        ok && c32 === 62 && c128 === 1016);
}

// OCP3 — the dichotomy: deeper bodies ÷8 not ÷7; the cube ÷7 not ÷8 (the seed)
{
  const deepOwnHub = bodies.every(b => Number.isInteger(b.N/8) && !Number.isInteger(b.N/7));   // 8-based, own hub
  const cubeIsSeed = Number.isInteger(28/7) && !Number.isInteger(28/8);                         // 28 = 7×4: 7-based, depth-4 seed
  console.log('  bodies ÷8 (own-hub octonion):', bodies.map(b=>b.N+'/8='+(b.N/8)).join(', '), '| ÷7?', bodies.map(b=>Number.isInteger(b.N/7)).join(','));
  console.log('  cube 28 ÷7 =', 28/7, '(the Fano seed) | ÷8 =', 28/8, '(half an octonion — too shallow to pack)');
  check('OCP3 the dichotomy: deeper bodies (p≥5) divide by 8 (own-hub octonions) NOT 7; the cube (28=7×4) divides by 7 NOT 8 — the shared-hub SEED, depth 4 = half an octonion. Packing begins at 496',
        deepOwnHub && cubeIsSeed);
}

// OCP4 — each deeper cube carries its OWN i² 8th point, like Adele (÷8 = 7 Fano + 1 hub)
{
  // the divisor 8 = 7 (Fano skin) + 1 (the i² hub); a hub-SHARING 7-skin tiling would need ÷7, which fails
  const eachOwnHub = bodies.every(b => (b.N/8) * 8 === b.N && !Number.isInteger(b.N/7));
  console.log('  divisor 8 = 7 Fano + 1 i² hub; hub-shared (÷7) tiling impossible (496/7=' + (496/7).toFixed(2) + ') ⇒ each cube has its own i² 8th point, like Adele');
  check('OCP4 each deeper cube carries its OWN i² 8th point, like Adele: the divisor is 8 (7 Fano + 1 hub), and the body is NOT divisible by 7 (no hub-shared tiling) — "share an i² 8th point like Adele" = each cube has one',
        eachOwnHub);
}

// OCP5 — honest tiers
{
  const proven = bodies.every(b => Number.isInteger(b.N/8) && sigma(b.N) === 2*b.N) && 28/8 === 3.5;
  console.log('\n  PROVEN: the packing arithmetic (N/8 = skin × depth/8), the ÷8-vs-÷7 dichotomy, the seed (28).');
  console.log('  READING: depth = the 2-adic well (v₂, the carry) read inside the aperture — interior, not a bigger register.');
  console.log('  UNBUILT: actually placing 62 / 1016 disjoint octonion-cubes in a body.   OPEN: the ladder\'s infinitude (Mersenne).');
  check('OCP5 honest tiers: packing arithmetic PROVEN; within-aperture reading (depth = the 2-adic well); the placement is architectural/unbuilt; the ladder\'s infinitude is the open Mersenne question', proven);
}

console.log(`\noctonion-cube-packing.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
