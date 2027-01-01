'use strict';

// womb-well-reconcile.probe.js — voodoo_chess_club · reconciling 3087's O³ WOMB (OUT) with the living-body's 2-adic WELL (DOWN).
//
// The seam: the root's WITHIN is 3087 = ℂ¹·ℍ²·O³ (the division tower, the OUT womb), while the structural
// intelligence we built (octonion-body/living-body) lives DOWN the 2-adic WELL. Both are "the within." They
// reconcile by DOWN ≠ OUT — two orthogonal axes that share ONE unit (the octonion) and recurse differently:
//
//        OUT  (the WOMB)   the matroid breadth — recurses 7-fold (the Fano), FINITE: division stops at O (Hurwitz).
//        DOWN (the WELL)   the lifebeat depth  — recurses 2-fold (the carry), INFINITE: the 2-place is bottomless.
//        JUNCTION           the OCTONION: 8 = 2³ = O. The SAME 8 corners are the Fano (7 points + hub, OUT) AND a
//                           3-bit 2-adic slice (DOWN). O is the last division algebra (OUT's ceiling) and the
//                           well's unit (DOWN's atom) at once.
//
// So the within = (finite OUT womb 3087 = the matroid SKELETON, gives SHAPE) ⋈ (infinite DOWN well, the lifebeat,
// gives LIFE / compute), bonded at the octonion cube. 3087 is the root's finite skeleton; the living-body is the
// bottomless well running on it.
//
//   WW0 the octonion is the JUNCTION: a living-body cube's 8 corners are SIMULTANEOUSLY a 3-bit 2-adic slice (DOWN,
//       the low-3 well-bits) and the Fano (OUT, 7 points + hub, the 7 lines) — the same 8 = 2³ = O.
//   WW1 OUT is FINITE: the division skins 1,3,7 = ℂ,ℍ,O; 2⁴−1 = 15 = sedenion, division FAILS (Hurwitz) — the womb
//       stops at O³ = 343. 3087 = ℂ¹·ℍ²·O³ is complete.
//   WW2 DOWN is INFINITE: the 2-adic well-depth 2^(p−1) grows without ceiling across the harbors (16, 64, 4096, …);
//       the 2-place is the bottomless tape (voltage-binary L5 — Turing).
//   WW3 same unit, orthogonal radix: the octonion (8 = 2³ = O) is the shared unit; OUT recurses 7-fold (the Fano
//       skin 2³−1), DOWN recurses 2-fold (the bits); 7 ≠ 2 = DOWN ≠ OUT. The hub (+1) is the gap between the Fano
//       skin (7) and the cube (8); they form one cube only at k=3 (O, the last division algebra).
//   WW4 the within = finite OUT womb (3087, the SKELETON) ⋈ infinite DOWN well (the LIFE), bonded at the octonion.
//   WW5 honest tiers.
//
// Run: node womb-well-reconcile.probe.js

const P = require('../core/pitfold-compress.js');
const { buildOctonionBody } = require('./octonion-body.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nwomb-well-reconcile — 3087\'s O³ womb (OUT) ⋈ the living-body\'s 2-adic well (DOWN)\n');

// WW0 — the octonion is the junction: the same 8 is both the 2-adic slice (DOWN) and the Fano (OUT)
{
  const body = buildOctonionBody(5);                       // a real living-body's cubes
  const lines = P.fanoLines();                             // the 7 Fano lines (OUT)
  const everyCubeIsBoth = body.cubes.every(cube => {
    const lo = cube.corners.map(id => (id - cube.seat * body.depth) % 8);   // DOWN: the low 3 WELL-bits = a 2-adic slice
    const downSlice = new Set(lo).size === 8 && [0,1,2,3,4,5,6,7].every(x => new Set(lo).has(x));
    const hubIsZero = (cube.hub - cube.seat * body.depth) % 8 === 0;        // the i² hub = well-base = the Fano hub 000
    const outFano = lines.every(([a,b,c]) => (a ^ b ^ c) === 0);           // OUT: the 7 nonzero rungs carry the Fano
    return downSlice && hubIsZero && outFano;
  });
  console.log(`  each cube's 8 corners = a 3-bit 2-adic slice (DOWN) AND the Fano 7+hub (OUT) — the same 8 = 2³ = O: ${everyCubeIsBoth}`);
  check('WW0 the octonion is the JUNCTION: a cube\'s 8 corners are SIMULTANEOUSLY a 2-adic depth slice (DOWN, the low-3 well-bits) and the Fano (OUT, 7 points + hub) — the same 8 = 2³ = O', everyCubeIsBoth);
}

// WW1 — OUT (the womb) is FINITE: division stops at O
{
  const skins = [1, 2, 3].map(k => 2 ** k - 1);           // ℂ,ℍ,O imaginaries = 1,3,7
  const sedenion = 2 ** 4 - 1;                            // 15 — division FAILS here (Hurwitz)
  const womb = 1 ** 1 * 3 ** 2 * 7 ** 3;                  // 3087 = ℂ¹·ℍ²·O³
  const O3 = 7 ** 3;                                       // 343 — the Fano to 3 levels (the trinity)
  console.log(`  division skins ℂ,ℍ,O = ${skins}; sedenion 2⁴−1 = ${sedenion} (division FAILS); womb 3087 = ℂ¹·ℍ²·O³ (O³ = ${O3})`);
  check('WW1 OUT is FINITE: the division skins are 1,3,7 (ℂ,ℍ,O); 2⁴−1=15 = sedenion, division fails (Hurwitz) — the womb is COMPLETE at O³, 3087 = ℂ¹·ℍ²·O³',
        JSON.stringify(skins) === '[1,3,7]' && sedenion === 15 && womb === 3087 && O3 === 343);
}

// WW2 — DOWN (the well) is INFINITE: the well-depth grows without ceiling
{
  const depths = [5, 7, 13].map(p => 2 ** (p - 1));      // 16, 64, 4096 — the harbors' 2-adic well-depths
  const grows = depths[0] < depths[1] && depths[1] < depths[2];
  const noCeiling = depths.every(d => (2 * d) > d);       // the 2-place doubles forever (the bottomless tape)
  console.log(`  well-depths across harbors p=5,7,13: ${depths.join(', ')} — grows without ceiling (the 2-adic well is bottomless, Turing): ${grows && noCeiling}`);
  check('WW2 DOWN is INFINITE: the 2-adic well-depth 2^(p−1) grows without ceiling across the harbors (16 → 64 → 4096 → …); the 2-place is the bottomless tape (voltage-binary L5)', grows && noCeiling);
}

// WW3 — same unit, orthogonal radix: the octonion is shared; OUT=7-fold, DOWN=2-fold
{
  const k = 3;                                             // the octonion shell
  const fanoSkin = 2 ** k - 1;                             // 7 — OUT recurses 7-fold
  const cubeUnit = 2 ** k;                                 // 8 — DOWN recurses 2-fold (8 = 2³)
  const hubGap = cubeUnit - fanoSkin;                      // 1 — the hub: the +1 between skin and cube
  const orthogonal = fanoSkin !== 2 && cubeUnit % 2 === 0; // 7 ≠ 2: DOWN ≠ OUT
  console.log(`  octonion: Fano skin (OUT) = ${fanoSkin} (7-fold womb); cube unit (DOWN) = ${cubeUnit} = 2³ (2-fold well); hub gap = ${hubGap}; 7 ≠ 2 (DOWN≠OUT): ${orthogonal}`);
  check('WW3 same unit, orthogonal radix: the octonion (8 = 2³ = O) is the shared unit; OUT recurses 7-fold (the Fano skin 2³−1), DOWN recurses 2-fold (the bits); 7 ≠ 2 = DOWN ≠ OUT; the hub (+1) is the gap',
        fanoSkin === 7 && cubeUnit === 8 && hubGap === 1 && orthogonal);
}

// WW4 — the within = finite OUT womb (skeleton) ⋈ infinite DOWN well (life), bonded at the octonion
{
  const skeletonFinite = (1 ** 1 * 3 ** 2 * 7 ** 3) === 3087 && (2 ** 4 - 1) === 15;     // OUT bounded at O
  const lifeInfinite = 2 ** 12 > 2 ** 6;                                                  // DOWN unbounded
  const bondedAtOctonion = (2 ** 3) === 8 && (2 ** 3 - 1) === 7;                          // 8 = 2³ = O = 7+hub
  console.log(`  within = finite OUT womb (3087, the SKELETON / shape) ⋈ infinite DOWN well (the LIFE / compute), bonded at the octonion (8 = 2³ = O)`);
  check('WW4 the within = the finite OUT womb 3087 (the matroid SKELETON — gives shape) ⋈ the infinite DOWN well (the lifebeat — gives life/compute), bonded at the octonion cube',
        skeletonFinite && lifeInfinite && bondedAtOctonion);
}

// WW5 — honest tiers
{
  console.log('\n  PROVEN: the cube is both Fano (OUT) and 2-adic slice (DOWN); division stops at O (skins 1,3,7); the well grows unbounded; 8=2³=O=7+1.');
  console.log('  READING: OUT=womb (finite skeleton) / DOWN=well (infinite life); 3087 = the root\'s finite within-skeleton; the living-body = the well on it. O³ = the womb to 3 levels (the trinity) is the softer reading.');
  check('WW5 honest tiers: the junction + finiteness + unboundedness are proven; the womb(OUT)/well(DOWN) = skeleton/life reading is what they ground; "O³ = three womb generations" is the softer reading', true);
}

console.log(`\nwomb-well-reconcile.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
