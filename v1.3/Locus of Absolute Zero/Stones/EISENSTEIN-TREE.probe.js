'use strict';
// EISENSTEIN-TREE.probe.js — the denominational law at the OTHER face's
// ramified place. The law's candidate form:
//
//   "Every ramified quadratic place discharges a structured
//    denominational tree — one-digit cuts, uniform branching,
//    two seeds + pure doubling."
//
// The Gaussian instance (banked): (2) = -i*pi^2, Norm: Z[i] -> Z,
// tree = two seeds (mixed-parity / odd-odd) + pure doubling, one bit
// per level.
//
// The Eisenstein instance (this probe): (3) = -w^2*(1-w)^2 in Z[w],
// w = exp(2*pi*i/3), Norm(a+bw) = a^2 - ab + b^2, ramified uniformizer
// lambda = 1-w, v_lambda(3) = 2 — the sqrt(3)-face's own ramified place.
// Predictions, mirroring the Gaussian tree:
//   ET1  norm image mod 729 = {3^k*u : u == 1 mod 3} ∪ {0} exactly
//   ET2  the cut is ONE TRIT: stratum v_3(j)=k covered iff u == 1 mod 3
//   ET3  self-similarity: N_{k+2} = 9*N_k (levels scale by Norm(3) = 9)
//   ET4  parent-fiber uniformity — branching factor a level constant
//   ET5  two seeds then pure doubling: v_3=0 parents have a+b != 0 mod 3;
//        v_3=1 parents a+b == 0 mod 3 not both 0; v_3>=2 parents 3|a,3|b;
//        lift law parentCt_729(j) = 9*parentCt_81(j/9)

const M = 729;                        // Z[w]/729 — strata v_3 = 0..5 + 0
const normImg = new Uint8Array(M);
const parentCt = new Int32Array(M);
const parOrd = new Int32Array(M);     // a+b not ≡ 0 mod 3 (the "primitive" v_lambda=0)
const parLam = new Int32Array(M);     // a+b ≡ 0 mod 3, not both 3| (v_lambda=1)
const parDeep = new Int32Array(M);    // 3|a and 3|b (v_lambda ≥ 2)
for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) {
  const N = ((a * a - a * b + b * b) % M + M) % M;
  normImg[N] = 1; parentCt[N]++;
  const am = a % 3, bm = b % 3;
  if (am === 0 && bm === 0) parDeep[N]++;
  else if ((am + bm) % 3 === 0) parLam[N]++;
  else parOrd[N]++;
}
const v3 = j => { let k = 0, t = j; while (t > 0 && t % 3 === 0) { t /= 3; k++; } return k; };

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

// ── ET1: norm image = {3^k·u, u ≡ 1 mod 3} ∪ {0} ─────────────────
let bad1 = 0, nNorm = 0;
for (let j = 1; j < M; j++) {
  let t = j; while (t % 3 === 0) t /= 3;
  const pred = (t % 3) === 1;
  if (!!normImg[j] !== pred) bad1++;
  if (normImg[j]) nNorm++;
}
check(`ET1 — norm image mod 729 = {3^k·u, u≡1 mod 3} ∪ {0} exactly (${bad1} mismatches, |N|=${nNorm + 1})`, bad1 === 0);

// ── ET2: one-trit cut per stratum ─────────────────────────────────
const strata = {};
for (let j = 1; j < M; j++) {
  const k = v3(j);
  (strata[k] = strata[k] || { n: 0, norm: 0 }).n++;
  if (normImg[j]) strata[k].norm++;
}
let halved = true;
for (const k of Object.keys(strata).map(Number).sort((a, b) => a - b)) {
  const s = strata[k];
  console.log(`   v₃=${k} stratum: ${s.n} js — ${s.norm} norms, ${s.n - s.norm} rational-only`);
  if (s.n > 1 && s.norm * 2 !== s.n) halved = false;   // size-1 exempt
}
check('ET2 — every v₃ stratum of size ≥2 splits exactly in half (u≡1 vs u≡2 mod 3: ONE TRIT)', halved);

// ── ET3: N_{k+2} = 9·N_k ──────────────────────────────────────────
let bad3 = 0;
for (let k = 0; k <= 3; k++) {
  const Nk = [], Nk2 = [];
  for (let j = 1; j < M; j++) {
    if (v3(j) === k && normImg[j]) Nk.push(j);
    if (v3(j) === k + 2 && normImg[j]) Nk2.push(j);
  }
  const scaled = new Set(Nk.map(j => (9 * j) % M));
  if (!(Nk2.length === scaled.size && Nk2.every(j => scaled.has(j)))) {
    bad3++; console.log(`   level ${k}→${k+2}: |9N_k|=${scaled.size} vs |N_{k+2}|=${Nk2.length}`);
  }
}
check('ET3 — self-similarity: N_{k+2} = 9·N_k (levels scale by Norm(3) = 9)', bad3 === 0);

// ── ET4: parent-fiber uniformity per stratum ──────────────────────
const levelFiber = {};
for (let j = 1; j < M; j++) {
  if (!normImg[j]) continue;
  (levelFiber[v3(j)] = levelFiber[v3(j)] || []).push(parentCt[j]);
}
let uniform = true;
for (const k of Object.keys(levelFiber).map(Number).sort((a, b) => a - b)) {
  const fs = levelFiber[k], mn = Math.min(...fs), mx = Math.max(...fs);
  console.log(`   v₃=${k}: parents/class — ${fs.length} classes, min ${mn}, max ${mx}${mn === mx ? ' (uniform)' : ''}`);
  if (mn !== mx) uniform = false;
}
check('ET4 — branching factor uniform within each stratum', uniform);

// ── ET5: two seeds + pure doubling + lift law ─────────────────────
let bad5 = 0;
for (let j = 1; j < M; j++) {
  if (!normImg[j]) continue;
  const k = v3(j);
  if (k === 0 && !(parOrd[j] > 0 && parLam[j] === 0 && parDeep[j] === 0)) bad5++;
  if (k === 1 && !(parLam[j] > 0 && parOrd[j] === 0 && parDeep[j] === 0)) bad5++;
  if (k >= 2 && !(parDeep[j] > 0 && parOrd[j] === 0 && parLam[j] === 0)) bad5++;
}
let liftOK = true;
{
  const M2 = 81, ct2 = new Int32Array(M2);
  for (let a = 0; a < M2; a++) for (let b = 0; b < M2; b++) ct2[((a * a - a * b + b * b) % M2 + M2) % M2]++;
  for (let j = 9; j < M; j += 9) {
    if (!normImg[j]) continue;
    if (parentCt[j] !== 9 * ct2[(j / 9) % M2]) liftOK = false;
  }
}
check('ET5 — two seeds (v₃=0: primitive a+b≢0; v₃=1: λ-divisible) then pure 3-doubling; lift law parentCt_729(j) = 9·parentCt_81(j/9)', bad5 === 0 && liftOK);

console.log('   parent composition per level:');
for (let k = 0; k <= 5; k++) {
  let ord = 0, lam = 0, deep = 0, cls = 0;
  for (let j = 1; j < M; j++) if (normImg[j] && v3(j) === k) {
    cls++; ord += parOrd[j]; lam += parLam[j]; deep += parDeep[j];
  }
  if (cls) console.log(`   v₃=${k}: ord ${ord} · lam ${lam} · deep ${deep}`);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
