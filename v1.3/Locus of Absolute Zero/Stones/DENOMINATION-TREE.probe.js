'use strict';
// DENOMINATION-TREE.probe.js — is the 2/π denominational system a
// BINARY TREE of currencies?
//
// From GAUSSIAN-DENOMINATION: norm image mod 1024 = the classes
// {4^k·m, m≡1 mod 4} ∪ {≡2 mod 8} ∪ {0} — every stratum halves.
// Restated: j = 2^k·u (u odd) is norm-covered iff u ≡ 1 mod 4
// iff BIT k+1 of j is 0 — the cut is the next binary digit above
// the stratum's own bit.
//
// Claims:
//   DT1  the cut is ONE BIT: norm-covered(j) ⟺ bit_{k+1}(j) = 0,
//        k = v_2(j) — every stratum, no exceptions
//   DT2  tree self-similarity: N_{k+2} = 4·N_k — the covered half
//        at level k+2 is exactly the ×4 image of level k's
//        (Norm(4·g) = 4·Norm(g); 4 = Norm(π²) — one full π²-step
//        per two levels)
//   DT3  parent-fiber census: |{(a,b) : a²+b² ≡ j mod 1024}| is
//        uniform within each stratum — the tree's branching factor
//        is a level constant
//   DT4  node-shape alternation: parents of even-k norms are
//        mixed-parity pairs (one coord odd), parents of odd-k
//        norms are odd-odd pairs — the tree alternates shape by
//        depth parity

const M = 1024;
const normImg = new Uint8Array(M);
const parentCt = new Int32Array(M);      // # (a,b) mod M with a²+b² ≡ j
const parOddOdd = new Int32Array(M);     // parents with a,b both odd
const parMixed = new Int32Array(M);      // parents with exactly one odd
const parEvenEven = new Int32Array(M);
{
  const sq = new Uint8Array(M * M / 2 >> 0); // unused; direct loop below
  for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) {
    const N = (a * a + b * b) % M;
    normImg[N] = 1;
    parentCt[N]++;
    const pa = a & 1, pb = b & 1;
    if (pa && pb) parOddOdd[N]++; else if (pa || pb) parMixed[N]++; else parEvenEven[N]++;
  }
}
const v2 = j => { let k = 0, t = j; while (t > 0 && !(t & 1)) { t >>= 1; k++; } return k; };

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

// ── DT1: the cut is one bit ───────────────────────────────────────
let bad1 = 0;
for (let j = 1; j < M; j++) {
  const k = v2(j);
  const covered = ((j >> (k + 1)) & 1) === 0;
  if (!!normImg[j] !== covered) bad1++;
}
check(`DT1 — norm-covered(j) ⟺ bit_{v₂(j)+1}(j) = 0: the exchange window is one bit, every stratum (${bad1} exceptions)`, bad1 === 0);

// ── DT2: N_{k+2} = 4·N_k — tree self-similarity ──────────────────
let bad2 = 0;
for (let k = 0; k <= 7; k++) {
  const Nk = [], Nk2 = [];
  for (let j = 1; j < M; j++) {
    if (v2(j) === k && normImg[j]) Nk.push(j);
    if (v2(j) === k + 2 && normImg[j]) Nk2.push(j);
  }
  const scaled = new Set(Nk.map(j => (4 * j) % M));
  const match = Nk2.length === scaled.size && Nk2.every(j => scaled.has(j));
  if (!match) { bad2++; console.log(`   level ${k}→${k+2}: |4N_k|=${scaled.size} vs |N_{k+2}|=${Nk2.length}`); }
}
check('DT2 — tree self-similarity: N_{k+2} = 4·N_k for all k (levels scale by Norm(π²) = 4)', bad2 === 0);

// ── DT3: parent-fiber uniformity per stratum ──────────────────────
const levelFiber = {};
for (let j = 1; j < M; j++) {
  if (!normImg[j]) continue;
  const k = v2(j);
  (levelFiber[k] = levelFiber[k] || []).push(parentCt[j]);
}
let uniform = true;
for (const k of Object.keys(levelFiber).map(Number).sort((a, b) => a - b)) {
  const fs = levelFiber[k], mn = Math.min(...fs), mx = Math.max(...fs);
  console.log(`   v₂=${k}: parents/class — ${fs.length} classes, min ${mn}, max ${mx}${mn === mx ? ' (uniform)' : ''}`);
  if (mn !== mx) uniform = false;
}
check('DT3 — branching factor is a level constant (parent-fiber size uniform within each stratum)', uniform);
// measured sharper: 2048 = 2^11 at EVERY interior class — global;
// the boundary classes 512 and 0 are degenerate (2^10 each)
const interior = Object.entries(levelFiber).every(([k, fs]) => +k === 9 ? fs.every(f => f === 1024) : fs.every(f => f === 2048));
check('DT3b — the branching factor is GLOBAL: 2^11 = 2048 parents at every covered class of every interior level; the boundary classes {512, 0} carry 2^10', interior && parentCt[0] === 1024);

// ── DT4: the two seed levels + pure doubling ──────────────────────
// Measured truth (corrects the alternation guess): levels 0 and 1 are
// the only PRIMITIVE parents; every level k≥2 is even-even = 2× the
// parent set of level k−2 (mod 256). Verify: (a) seed shapes, (b) all
// k≥2 parents even-even, (c) the lift law parentCt_1024(j) = 4·parentCt_256(j/4).
let bad4 = 0;
// (a)+(b): parity shapes per level
for (let j = 1; j < M; j++) {
  if (!normImg[j]) continue;
  const k = v2(j);
  if (k === 0 && !(parMixed[j] > 0 && parOddOdd[j] === 0 && parEvenEven[j] === 0)) bad4++;
  if (k === 1 && !(parOddOdd[j] > 0 && parMixed[j] === 0 && parEvenEven[j] === 0)) bad4++;
  if (k >= 2 && !(parEvenEven[j] > 0 && parMixed[j] === 0 && parOddOdd[j] === 0)) bad4++;
}
// (c): the lift law — count parents of j/4 mod 256 and compare
let liftOK = true;
{
  const M2 = 256, ct2 = new Int32Array(M2);
  for (let a = 0; a < M2; a++) for (let b = 0; b < M2; b++) ct2[(a * a + b * b) % M2]++;
  for (let j = 4; j < M; j += 4) {
    if (!normImg[j]) continue;
    if (parentCt[j] !== 4 * ct2[(j / 4) % M2]) liftOK = false;
  }
}
check('DT4 — two seed levels (0: mixed-parity, 1: odd-odd) then pure doubling: all k≥2 parents even-even, and parentCt_1024(j) = 4·parentCt_256(j/4)', bad4 === 0 && liftOK);

// extra datum: odd-odd parents exist only at odd levels — report counts
console.log('   parent composition per level:');
for (let k = 0; k <= 9; k++) {
  let oo = 0, mx = 0, ee = 0, cls = 0;
  for (let j = 1; j < M; j++) if (normImg[j] && v2(j) === k) {
    cls++; oo += parOddOdd[j]; mx += parMixed[j]; ee += parEvenEven[j];
  }
  if (cls) console.log(`   v₂=${k}: odd-odd ${oo} · mixed ${mx} · even-even ${ee}`);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
