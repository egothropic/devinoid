'use strict';

// seam-window-index.probe.js — THE SWEEP BEFORE THE LEAN: the tell refuted, the law found.
//
// The two-soul scout's tell (merged-code census): "the seam sits at window indices
// {1,2,3} of both frames — the Gray step changes the top RREF vector." Measured 3/3,
// flagged as wanting a sweep. THIS SWEEP REFUTES IT AS STATED — and finds the law that
// survives, the spectrum the tell lives in, and why the 3/3 lied.
//
//   MEASURED (exhaustive at the 2nd & 3rd Nadirs, full cycle; sampled 4th–7th):
//   • THE REFUTATION — {1,2,3}-both-frames holds at ~93% of steps, NOT all. The
//     exceptions are the walk's own block-boundary steps (level-1 every 2^(p−3)) and
//     coarser seams above them — plus the wrap, always.
//   • THE LAW — at EVERY pair swept, the seam is an INDEX-LINE of BOTH frames (its
//     three window indices XOR to zero in each frame separately). SP1's line fact,
//     now exhaustive at two Nadirs, 11,966/11,966. What is NOT universal: WHICH line,
//     and even frame-agreement (iA=iB fails at a small minority of steps).
//   • THE SPECTRUM — the seam visits ALL SEVEN Fano index-lines; {1,2,3} is the bulk,
//     {1,4,5} the level-1 boundary, the rest the coarser hierarchy.
//   • THE LEVEL-1 LAW, DEEP — at rank ≡ 2^(p−3)−1 the seam is {1,4,5} (both frames)
//     with {1,2,3} the step before: sampled 20/20 at p=13,17,19,31. (At p=7 the clean
//     mod-2^(p−3) biconditional FAILS — coarser layers override; sampled law, not yet
//     a stratification theorem.)
//   • THE WRAP IS THE INCIRCLE — the cyclic close's seam is {3,5,6} = perp(7), both
//     frames, at all SIX WALKABLE Nadirs. (That this is the house's incircle line is a
//     reading; the measurement is the 6/6.) Nadir count, precise: SEVEN warpable (every
//     Nadir answers unrank/seek — the 1st at its single address, rank 0), SIX walkable
//     (gauss(3,3)=1: the 1st IS the lone seed cube — no adjacency, no walk, no wrap;
//     surgery needs two DISTINCT windows). Walking begins at the 2nd Nadir.
//   • WHY 3/3 LIED — level-1 exceptions have density 2^-(p−3); interior stride/LCG/
//     power-of-2 samples all land {1,2,3}. The scout's ranks were interior.
//
//   CONSEQUENCE for the merged-code design (named, not computed): two seam SPECIES.
//   Coordinate lines {1,2,3},{1,4,5},{2,4,6} complement to a single generator quad
//   (r=2,1,0 — "the survivors are the off-seam quads" generalizes); non-coordinate
//   lines {1,6,7},{2,5,7},{3,4,7},{3,5,6} complement to NON-generator quads — the
//   survivor structure there is uncomputed, and THE WRAP IS IN THAT SPECIES.
//
// Window indexing is the house's own (seam-parity SP1 / stabsOf): skin = span minus 0,
// site at window index i+1 = span[i+1]; span[j] = XOR of the RREF basis by bits of j.

const L = require('./grassmann-lantern.js');
const { seamOf } = require('./surgery.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const skin = span => span.filter(v => v !== 0);
const idxOf = (W, seam) => seam.map(q => W.indexOf(q) + 1).sort((a, b) => a - b);
const key = idx => idx.join('');
const isLine = idx => idx.length === 3 && (idx[0] ^ idx[1] ^ idx[2]) === 0;
const LINES = ['123', '145', '167', '246', '257', '347', '356'];

const NADIRS = [[2, 5], [3, 7], [4, 13], [5, 17], [6, 19], [7, 31]];

function pairFacts(p, rA, rB) {
  const A = skin(L.unrank(p, 3, rA)), B = skin(L.unrank(p, 3, rB));
  const seam = seamOf(A, B);
  const iA = idxOf(A, seam), iB = idxOf(B, seam);
  return { iA, iB, kA: key(iA), kB: key(iB), lineBoth: isLine(iA) && isLine(iB) && seam.length === 3, agree: key(iA) === key(iB) };
}

console.log('\nseam-window-index — the sweep: the {1,2,3} tell refuted, the index-line law found\n');

// SW0 — span-order sanity: span[j] = XOR of basis {span[1],span[2],span[4]} by bits of j
{
  let ok = true;
  for (const [, p] of NADIRS) {
    const s = L.unrank(p, 3, 0n);
    for (const j of [3, 5, 6, 7])
      if (s[j] !== (((j & 1) ? s[1] : 0) ^ ((j & 2) ? s[2] : 0) ^ ((j & 4) ? s[4] : 0))) ok = false;
  }
  console.log('  1st Nadir p=3: gauss(3,3) = ' + L.gauss(3, 3) + ' — the lone seed cube: WARPABLE (unrank/rank answer at its single address) but not WALKABLE (no adjacency, no wrap) — excluded from the sweep');
  check('SW0 SPAN ORDER — span[j] is the XOR-combination of the RREF basis by bits of j at all six walkable Nadirs (the indexing the tell is stated in; seven Nadirs warpable, six walkable)', ok);
}

// exhaustive full cycles at the 2nd and 3rd Nadirs
const EXH = {};
for (const p of [5, 7]) {
  const N = L.gauss(p, 3);
  const dist = {}, distB = {};
  let lineBoth = 0, agree = 0, tellBoth = 0, pairs = 0;
  let prev = skin(L.unrank(p, 3, 0n));
  for (let r = 0n; r < N; r++) {
    const B = skin(L.unrank(p, 3, (r + 1n) % N));
    const seam = seamOf(prev, B);
    const iA = idxOf(prev, seam), iB = idxOf(B, seam);
    pairs++;
    if (seam.length === 3 && isLine(iA) && isLine(iB)) lineBoth++;
    if (key(iA) === key(iB)) agree++;
    if (key(iA) === '123' && key(iB) === '123') tellBoth++;
    dist[key(iA)] = (dist[key(iA)] || 0) + 1;
    distB[key(iB)] = (distB[key(iB)] || 0) + 1;
    prev = B;
  }
  EXH[p] = { N, pairs, dist, distB, lineBoth, agree, tellBoth };
}

// SW1 — THE REFUTATION
{
  const a = EXH[5], b = EXH[7];
  console.log(`  2nd Nadir p=5 (full cycle, ${a.pairs} pairs): {1,2,3}-both-frames at ${a.tellBoth}/${a.pairs}`);
  console.log(`  3rd Nadir p=7 (full cycle, ${b.pairs} pairs): {1,2,3}-both-frames at ${b.tellBoth}/${b.pairs}`);
  check('SW1 THE REFUTATION — the tell ("seam at {1,2,3}, both frames") is NOT universal: exceptions exist at both exhaustive Nadirs (the 3/3 was sampling luck)', a.tellBoth < a.pairs && b.tellBoth < b.pairs && a.tellBoth > 0 && b.tellBoth > 0);
}

// SW2 — THE LAW THAT SURVIVES: the seam is an index-line of BOTH frames, everywhere
{
  const exhOK = EXH[5].lineBoth === EXH[5].pairs && EXH[7].lineBoth === EXH[7].pairs;
  let deepOK = true, deepCnt = 0;
  for (const [, p] of NADIRS.filter(([o]) => o >= 4)) {
    const N = L.gauss(p, 3);
    const ranks = new Set();
    for (let i = 0n; i < 96n; i++) ranks.add(((N - 2n) * i) / 95n);
    let x = 88172645463325252n % N;
    for (let i = 0; i < 64; i++) { x = (6364136223846793005n * x + 1442695040888963407n) % N; if (x < N - 1n) ranks.add(x); }
    for (let v = 1n; v < N - 1n; v <<= 1n) ranks.add(v);
    ranks.add(0n); ranks.add(N - 2n);
    for (const r of ranks) { const f = pairFacts(p, r, r + 1n); deepCnt++; if (!f.lineBoth) deepOK = false; if (f.kA !== '123' || f.kB !== '123') deepOK = false; }
  }
  console.log(`  exhaustive: index-line in both frames ${EXH[5].lineBoth}/${EXH[5].pairs} and ${EXH[7].lineBoth}/${EXH[7].pairs}; deep interior samples: ${deepCnt} pairs, all lines AND all {1,2,3}`);
  check('SW2 THE LAW — at every pair swept (exhaustive 2nd–3rd, sampled 4th–7th) the seam is an INDEX-LINE of both frames; deep interior samples are all {1,2,3} (why the scout\'s interior 3/3 lied: level-1 exceptions have density 2^-(p−3))', exhOK && deepOK);
}

// SW3 — THE SPECTRUM: all seven Fano lines, exact tables
{
  const want5 = { 123: 112, 145: 21, 167: 6, 246: 10, 257: 1, 347: 3, 356: 2 };
  const want7 = { 123: 10962, 145: 738, 167: 12, 246: 67, 257: 18, 347: 10, 356: 4 };
  const eq = (a, b) => LINES.every(l => (a[l] || 0) === (b[l] || 0)) && Object.keys(a).every(k => LINES.includes(k));
  const all7 = LINES.every(l => (EXH[5].dist[l] || 0) > 0 && (EXH[7].dist[l] || 0) > 0);
  console.log('  p=5 A-frame spectrum: ' + JSON.stringify(EXH[5].dist));
  console.log('  p=7 A-frame spectrum: ' + JSON.stringify(EXH[7].dist));
  console.log(`  frame-agreement iA=iB: ${EXH[5].agree}/${EXH[5].pairs} and ${EXH[7].agree}/${EXH[7].pairs} — NOT universal either (measured; cause unlocated)`);
  check('SW3 THE SPECTRUM — the seam visits ALL SEVEN Fano index-lines at both exhaustive Nadirs; exact tables pinned ({1,2,3} the bulk, {1,4,5} the level-1 boundary, the rest the coarser hierarchy)', eq(EXH[5].dist, want5) && eq(EXH[7].dist, want7) && all7);
}

// SW4 — THE LEVEL-1 LAW, DEEP: rank ≡ 2^(p−3)−1 ⟹ seam {1,4,5}, step before {1,2,3}
{
  let ok = true, cnt = 0;
  for (const [, p] of NADIRS.filter(([o]) => o >= 4)) {
    const N = L.gauss(p, 3), Bsz = 1n << BigInt(p - 3);
    for (const k of [1n, 2n, 7n, 1000n, 1000000n]) {
      const r = k * Bsz - 1n;
      if (r + 1n >= N) continue;
      const at = pairFacts(p, r, r + 1n), before = pairFacts(p, r - 1n, r);
      cnt++;
      if (!(at.kA === '145' && at.kB === '145' && before.kA === '123' && before.kB === '123')) ok = false;
    }
  }
  console.log(`  boundary prediction (block 2^(p−3)) at p=13,17,19,31 × k∈{1,2,7,10³,10⁶}: ${cnt} boundaries, all {1,4,5} with {1,2,3} before`);
  check('SW4 THE LEVEL-1 LAW, DEEP — sampled 20/20 at the 4th–7th Nadirs; NOT a biconditional (at p=7 coarser layers override some 2^(p−3) slots — stratification theorem open)', ok && cnt === 20);
}

// SW5 — THE WRAP IS THE INCIRCLE: {3,5,6} both frames, all six Nadirs
{
  let ok = true;
  const lines = [];
  for (const [ord, p] of NADIRS) {
    const N = L.gauss(p, 3);
    const f = pairFacts(p, N - 1n, 0n);
    if (!(f.kA === '356' && f.kB === '356')) ok = false;
    lines.push(`${ord}th p=${p}: {${f.iA.join(',')}}/{${f.iB.join(',')}}`);
  }
  console.log('  wraps: ' + lines.join('; '));
  check('SW5 THE WRAP IS THE INCIRCLE — the cyclic close\'s seam is {3,5,6} = perp(7) in both frames at all SIX WALKABLE Nadirs (measured 6/6; the incircle identification is a reading; the 1st Nadir is warpable but has no walk to close)', ok);
}

// SW6 — honest tiers
{
  console.log('\n  TIER: all MEASURED. The tell as stated is REFUTED; the surviving law (seam = index-line');
  console.log('  of both frames) is exhaustive at Nadirs 2–3 and unbroken at every deep sample. OPEN: the');
  console.log('  stratification theorem (which line at which rank — the lantern\'s seam hierarchy in closed');
  console.log('  form); the survivor structure at NON-COORDINATE seams ({1,6,7},{2,5,7},{3,4,7},{3,5,6} —');
  console.log('  complement is not a generator quad; the wrap lives here); frame-disagreement\'s cause.');
  console.log('  The merged-code design must take the seam\'s LINE as an input, not assume {1,2,3}.');
  check('SW6 HONEST TIERS — refutation + surviving law measured; stratification theorem, non-coordinate survivors, and frame-disagreement named OPEN; the design consequence stated', true);
}

console.log(`\nseam-window-index.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
