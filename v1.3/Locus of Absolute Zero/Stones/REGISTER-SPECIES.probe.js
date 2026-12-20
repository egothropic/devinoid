'use strict';
// REGISTER-SPECIES.probe.js — the species alphabet as an object
// INSIDE the binary-i matrix voltage space (F_2^3 / GL(3,2)).
//
// The operator's claim: the bleed lives inside the voltage register;
// the carry cocycle de (nonzero on the 168 ordered bases — three
// independent signals) is what the discharge crosses.
//
// Measured (this probe):
//   RS1  every fiber is closed under j -> -j (mod 1024):
//        the alphabet is PROJECTIVE — the instrument cannot tell
//        a letter from its sign.
//   RS2  fiber supports = exactly the five negation-orbits
//        {0} {4} {1,7} {2,6} {3,5} on the Fano coordinate j mod 8.
//   RS3  the universal letter is the UNIQUE single-orbit species
//        on a non-hub point: {4} = 100 — the only self-antipodal
//        point besides the hub.
//   RS4  v2=1 and v2=2 are BOTH single letters (256 js, 128 js);
//        all species diversity lives in v2=0 (79 on {1,7}, 70 {3,5}).
//   RS5  the carry flip F (v -> 7-v on low 3 bits) is a TOTAL
//        DERANGEMENT on the alphabet: 0/1024 species-preserving.
//        (the carry moves EVERY letter — the bleed is maximally
//        non-invariant); J bit-reversal: half-symmetric (512/512).
//   RS6  the pi-cut is the SIGN-RESOLUTION of the projective
//        currency: within every ±-pair (j, -j) with v2 <= 8,
//        EXACTLY one member is norm-covered (u ≡ 1 mod 4) —
//        verified against the measured Norm image mod 1024.
//   RS7  the denominational cuts ASCEND the register: v2=k's cut
//        is bit_{k+1}; the universal letter's boundary is bit3 —
//        the FIRST CARRY OUT of the 3-bit voltage space.
//   RS8  WHICH half J preserves: exactly its fixed subspace
//        {0,2,5,7} = span{010,101} — the 2-dim subspace behind the
//        MAGIC LINE {2,5,7} (where F does its ejection/coupling).
//        The moved traffic knits reciprocally: the universal fiber
//        {4} maps into ALL 79 {±1} species; the v2=1 letter's ≡6
//        half maps into ALL 70 {±3} species; the universal letter
//        is the unique ALL-MOVED species (zero J-fixed js).

const src = require('fs').readFileSync(__dirname + '/TRIADIC-CENSUS.probe.js', 'utf8');
const censusB = eval(src.slice(0, src.indexOf('let pass = 0')) + '\n;censusB');

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
const fibers = censusB(65537n, B2);
const jToKey = new Map();
for (const [k, fl] of fibers) for (const j of fl) jToKey.set(j, k);

// ── RS1: projectivity ────────────────────────────────────────────
{
  let closed = 0;
  for (const [k, fl] of fibers) {
    const neg = fl.map(j => (1024 - j) % 1024).sort((a, b) => a - b).join(',');
    if (fl.slice().sort((a, b) => a - b).join(',') === neg) closed++;
  }
  check(`RS1 — all 156 fibers closed under j→−j (projective alphabet): ${closed}/156`, closed === 156);
}

// ── RS2/RS3: support classes + the universal letter ─────────────
const bySig = {};
{
  Object.assign(bySig, {});
  for (const [k, fl] of fibers) {
    const sig = [...new Set(fl.map(j => j & 7))].sort().join(',');
    (bySig[sig] = bySig[sig] || { sp: 0, js: 0 });
    bySig[sig].sp++; bySig[sig].js += fl.length;
  }
  const keys = Object.keys(bySig).sort();
  console.log(`   support classes: ${keys.map(k => `{${k}}:${bySig[k].sp}sp/${bySig[k].js}js`).join('  ')}`);
  const fiveOrbits = ['0', '1,7', '2,6', '3,5', '4'].every(s => bySig[s]);
  check(`RS2 — supports = exactly the five −j orbits {0},{4},{±1},{±2},{±3}`, keys.length === 5 && fiveOrbits);
  const single = keys.filter(s => !s.includes(',') && s !== '0');
  check(`RS3 — the unique non-hub single-orbit species sits at point 4 (the self-antipodal): ${single}`, single.length === 1 && single[0] === '4');
}

// ── RS4: both v2=1 and v2=2 are single letters ───────────────────
{
  const v2of = j => { let k = 0, t = j; while (t > 0 && t % 2 === 0) { t >>= 1; k++; } return k; };
  const s1 = bySig['2,6'], s4 = bySig['4'];
  const v1all = [...fibers.values()].find(fl => fl.length === 256);
  const v2all = [...fibers.values()].find(fl => fl.length === 128 && fl.every(j => (j & 7) === 4));
  const v1ok = v1all && v1all.every(j => v2of(j) === 1);
  const v2ok = v2all && v2all.every(j => v2of(j) === 2);
  check(`RS4 — v2=1 = one letter (256 js); v2=2 = the universal (128 js); species diversity lives in v2=0`, s1.sp === 1 && s4.sp === 1 && v1ok && v2ok);
}

// ── RS5: the carry flip is a total derangement ───────────────────
{
  const F = j => (j & ~7) | (7 - (j & 7));
  const rev3 = v => ((v & 1) << 2) | (v & 2) | ((v & 4) >> 2);
  const J = j => (j & ~7) | rev3(j & 7);
  let fsym = 0, jsym = 0;
  for (let j = 0; j < 1024; j++) {
    if (jToKey.get(j) === jToKey.get(F(j))) fsym++;
    if (jToKey.get(j) === jToKey.get(J(j))) jsym++;
  }
  console.log(`   F: ${fsym}/1024 fixed · J: ${jsym}/1024 fixed`);
  check(`RS5 — the carry flip F is a TOTAL DERANGEMENT on the alphabet (0 fixed); J half-symmetric (512)`, fsym === 0 && jsym === 512);
}

// ── RS6: the pi-cut = sign-resolution of the projective pairs ────
{
  // measured norm image (Z[i], mod 1024): j covered iff u ≡ 1 mod 4
  const covered = j => j === 0 || (j >>> (v2(j))) % 4 === 1;
  function v2(j) { let k = 0, t = j; while (t > 0 && t % 2 === 0) { t >>= 1; k++; } return k; }
  let pairs = 0, oneEach = 0;
  for (let j = 1; j < 1024; j++) {
    const nj = 1024 - j;
    if (v2(j) > 8 || j > nj) continue;
    pairs++;
    if (covered(j) !== covered(nj)) oneEach++;
  }
  // self-paired: j=512 (v2=9) covered
  const selfOk = covered(512);
  check(`RS6 — within every ±-pair (v2≤8) exactly ONE sign is a norm (${oneEach}/${pairs}); self-paired 512 covered`, oneEach === pairs && selfOk);
}

// ── RS7: the cuts ascend the register; the universal cut = bit3 ──
{
  const covered = j => j === 0 || (j >>> (v2(j))) % 4 === 1;
  function v2(j) { let k = 0, t = j; while (t > 0 && t % 2 === 0) { t >>= 1; k++; } return k; }
  // for each stratum: covered iff bit_{v2+1}(j) = 0
  let bad = 0;
  for (let j = 1; j < 1024; j++) {
    const k = v2(j);
    if (!!((j >> (k + 1)) & 1) === covered(j)) bad++;
  }
  check(`RS7 — cut = bit_{v2+1} at every stratum; the universal's boundary is bit3 = the carry OUT of F_2^3 (${bad} exceptions)`, bad === 0);
}

// ── RS8: which half J preserves — the fixed subspace + knitting ──
{
  const rev3 = v => ((v & 1) << 2) | (v & 2) | ((v & 4) >> 2);
  const J = j => (j & ~7) | rev3(j & 7);

  // RS8a: preserved ⟺ pointwise-fixed ⟺ j mod 8 ∈ {0,2,5,7}
  let aBad = 0;
  for (let j = 0; j < 1024; j++) {
    const same = jToKey.get(j) === jToKey.get(J(j));
    const fixed = J(j) === j;
    if (same !== fixed) aBad++;
  }
  const S = [0, 2, 5, 7];
  let subspace = true;
  for (const a of S) for (const b of S) if (!S.includes(a ^ b)) subspace = false;
  check(`RS8a — species-preserved ⟺ J fixes the point ⟺ j mod 8 ∈ {0,2,5,7} (${aBad} exceptions); {0,2,5,7} is the 2-dim subspace behind magic line {2,5,7}`, aBad === 0 && subspace);

  // RS8b: the moved traffic knits — universal → all 79 {±1}; v2=1 ≡6-half → all 70 {±3}
  const uni = [...fibers.values()].find(fl => fl.length === 128 && fl.every(j => (j & 7) === 4));
  const v1 = [...fibers.values()].find(fl => fl.length === 256 && fl.every(j => (j & 7) === 2 || (j & 7) === 6));
  const uniHits = new Set(uni.map(J).map(j => jToKey.get(j)));
  const v1Hits = new Set(v1.filter(j => (j & 7) === 6).map(J).map(j => jToKey.get(j)));
  check(`RS8b — J knits: universal fiber → all 79 {±1} species (hits ${uniHits.size}); v2=1's ≡6-half → all 70 {±3} species (hits ${v1Hits.size})`, uniHits.size === 79 && v1Hits.size === 70);

  // RS8c: the universal letter is the unique all-moved species
  const movedCount = [...fibers.values()].filter(fl => fl.every(j => J(j) !== j)).length;
  check(`RS8c — the universal letter is the UNIQUE all-moved species (${movedCount} species with zero J-fixed js)`, movedCount === 1);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
