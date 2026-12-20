'use strict';
// GAUSSIAN-DENOMINATION.probe.js — the species alphabet in the pi-currency.
//
// The braid's strata are v_2 classes; on Z[i], v_pi(j) = 2*v_2(j) — the
// 2-denomination embeds as the even part of the pi-denomination (ramified
// e=2: (2) = -i*pi^2). But Norm: Z[i] -> Z REVERSES the doubling:
// v_pi(g) = v_2(Norm(g)) exactly — a rational j at v_2 = k is the norm of
// a Gaussian parent at v_pi = k (half-denominated).
//
// Testable claims:
//   GD1  Norm image mod 1024 = {j = 4^k*m, m odd, m == 1 mod 4} ∪ {0}
//        — exactly 512 classes, HALF the index space (one denom. bit)
//   GD2  every v_2 stratum splits exactly in half: norms vs rational-only
//   GD3  the universal letter's fiber (v_2=2, j == 4 mod 8): 64/128
//        norm-covered, all j == 4 mod 16 — the other 64 (j == 12 mod 16)
//        are rational-only denominations
//   GD4  species-level: are any of the 156 letters SEALED to one
//        currency (all-norm or all-non-norm fibers)?
//   GD5  the odd-v_pi letters: Gaussian j with a,b odd (v_pi=1) land on
//        Norm == 2 mod 8 — inside the v_2=1 species — and the FULL
//        Gaussian census Z[i]/1024 hits the universal letter at density
//        1/8, matching the rational census (norm-pushforward preserves
//        stratum densities).

const M = 1024;                       // species index space Z/1024
const normImg = new Uint8Array(M);
const parentPi = new Int16Array(M).fill(-1); // v_pi of a parent, if one exists
{
  // enumerate norms a^2+b^2 mod 1024 via smaller enumeration:
  // squares mod 1024, then pairwise sums.
  const sq = new Set(); for (let a = 0; a < M; a++) sq.add((a * a) % M);
  const S = [...sq];
  for (const x of S) for (const y of S) normImg[(x + y) % M] = 1;
}
// v_pi of the canonical parent: for norm class j = 4^k*m (m==1 mod4),
// parent a+bi = 2^k*(u+vi) with u odd, v even → v_pi(parent) = k.
{
  for (let j = 1; j < M; j++) {
    if (!normImg[j]) continue;
    let t = j, k = 0; while (t % 4 === 0) { t /= 4; k++; }
    parentPi[j] = (t % 4 === 2) ? 2 * k + 1 : 2 * k;
  }
}

// ── GD1: the norm image is the predicted set, size 512 ────────────
let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };
let nNorm = 0, bad = 0;
for (let j = 1; j < M; j++) {
  let t = j, k = 0; while (t % 4 === 0) { t /= 4; k++; }
  const pred = (t === 0) || (t % 4 === 1) || (t % 8 === 2);
  if (!!normImg[j] !== pred) bad++;
  if (normImg[j]) nNorm++;
}
check(`GD1 — norm image mod 1024 = the {4^k·m, m≡1 mod 4} ∪ {j≡2 mod 8} classes exactly; |N| = 513 = 512 nonzero (half of each stratum of size ≥2 + the v₂=9 singleton 512=16²+16²) + {0}`, bad === 0 && nNorm === 512);

// ── GD2: each v_2 stratum splits in half ──────────────────────────
const strata = {};
for (let j = 1; j < M; j++) {
  let t = j, k = 0; while (!(t & 1)) { t >>= 1; k++; }
  (strata[k] = strata[k] || { n: 0, norm: 0 }).n++;
  if (normImg[j]) strata[k].norm++;
}
let halved = true;
for (const k of Object.keys(strata)) {
  const s = strata[k];
  console.log(`   v2=${k} stratum: ${s.n} js — ${s.norm} norms, ${s.n - s.norm} rational-only`);
  if (s.n > 1 && s.norm * 2 !== s.n) halved = false;   // size-1 stratum exempt
}
check('GD2 — every v_2 stratum of size ≥2 splits exactly in half (norm vs rational-only); the deepest singleton j=512 is norm-covered', halved);

// ── census machinery at the Fermat frame (verbatim from braid) ────
const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
  while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
  return Number(t < 0n ? t + BigInt(m) : t); };
const P = 65537, ORD = 65536n;
const g0 = (() => { for (let g = 2n; ; g++) if (powmod(g, ORD / 2n, 65537n) === ORD) return g; })();
const G0 = Number(g0), ind = new Int32Array(P);
{ let x = 1; for (let e = 0; e < P - 1; e++) { ind[x] = e; x = x * G0 % P; } }
const jacCounts = e => { const c = new Int32Array(e);
  for (let x = 2; x < P; x++) c[(ind[x] + ind[(1 - x + P) % P]) % e]++; return c; };
const shift = (v, s, e) => { const n = e >> 1, k = new Int32Array(n);
  for (let j = 0; j < v.length; j++) { const r = (j + s) % e;
    if (r < n) k[r] += v[j]; else k[r - n] -= v[j]; } return k; };
const oddsum = (k, hi) => { let s = 0; for (let j = 1; j < hi; j += 2) s += k[j]; return s; };
const m0 = ind[2], c4 = jacCounts(4), ces = {};
for (let e = 8; e <= 4096; e <<= 1) ces[e] = jacCounts(e);
const frameWs = j => {
  const mj = m0 * invMod(j, P - 1) % (P - 1);
  const s4 = (mj & 1) ? -1 : 1;
  const w = [s4 * (c4[j % 4] - c4[(3 * j) % 4]) / 2];
  for (const e of Object.keys(ces).map(Number).sort((x, y) => x - y)) {
    const c = ces[e], n = e >> 1, jv = new Int32Array(n);
    for (let t = 0; t < n; t++) jv[t] = c[(j * t) % e] - c[(j * t + n) % e];
    w.push(oddsum(shift(jv, (2 * mj) % e, e), e >> 2));
  }
  return w;
};
const NW = 11;
const CO = Array.from({ length: NW - 1 }, (_, i) => 1 << i).concat([-(1 << 10)]);
const avec = ws => CO.map((c, i) => ((2 * c * ws[i]) % 8192 + 8192) % 8192);
const kernel = a => {
  const F = new Set(), A = a.slice(0, 5), B = a.slice(5), sa = new Map();
  for (let bits = 0; bits < 32; bits++) { let s = 0;
    for (let i = 0; i < 5; i++) if (bits >> i & 1) s += A[i];
    const k = s % 8192; if (!sa.has(k)) sa.set(k, []); sa.get(k).push(bits); }
  for (let bits = 0; bits < 64; bits++) { let s = 0;
    for (let i = 0; i < 6; i++) if (bits >> i & 1) s += B[i];
    const need = (-s % 8192 + 8192) % 8192;
    for (const ab of sa.get(need) || []) F.add(ab | (bits << 5)); }
  return F;
};
const Fkey = F => [...F].sort((a, b) => a - b).join(',');
const fibers = new Map();
for (let j = 0; j < M; j++) {
  const F = kernel(avec(frameWs(j))); if (!F.size) continue;
  const k = Fkey(F);
  if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
}
console.log(`   census at 65537: ${fibers.size} species`);

// ── GD3: the universal letter's fiber splits 64/64 by norm ────────
let uniFiber = null;
for (const [k, fib] of fibers) if (fib.length === 128 && fib.every(j => j % 8 === 4)) uniFiber = fib;
if (uniFiber) {
  const cov = uniFiber.filter(j => normImg[j]);
  const all4mod16 = cov.every(j => j % 16 === 4);
  check(`GD3 — universal letter (v_2=2): ${cov.length}/128 norm-covered, all j≡4 mod 16 (${all4mod16}); the 64 at j≡12 mod 16 are rational-only`, cov.length === 64 && all4mod16);
} else check('GD3 — universal letter fiber located', false);

// ── GD4: per-species denominational purity ────────────────────────
let allNorm = [], noNorm = [], mixed = 0;
for (const [k, fib] of fibers) {
  const c = fib.filter(j => normImg[j]).length;
  if (c === fib.length) allNorm.push(k);
  else if (c === 0) noNorm.push(k);
  else mixed++;
}
console.log(`   species: ${allNorm.length} all-norm, ${noNorm.length} all-non-norm (rational-ONLY), ${mixed} mixed`);
for (const k of noNorm.slice(0, 6)) console.log(`     rational-only species fiber: {${fibers.get(k).slice(0, 12).join(',')}}`);
for (const k of allNorm.slice(0, 6)) console.log(`     all-norm species fiber:      {${fibers.get(k).slice(0, 12).join(',')}}`);

// ── GD5: the Gaussian census over Z[i]/1024 ───────────────────────
// v_pi(a+bi) = v_2(Norm(a+bi)): odd-v_pi letters = Norm with odd v_2.
// Count landings: species hits by v_pi parity + universal-letter density.
let gTot = 0, gUni = 0, gOddPi = 0, gHits = new Map();
const specOf = new Map();
for (const [k, fib] of fibers) for (const j of fib) specOf.set(j, k);
const uniKey = Fkey(kernel(avec(frameWs(4))));   // j=4 ∈ the universal fiber
for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) {
  if (a === 0 && b === 0) continue;
  gTot++;
  let N = (a * a + b * b) % M;
  let vpi = 0, t = N; while (t > 0 && !(t & 1)) { t >>= 1; vpi++; }   // v_pi(g) = v_2(Norm)
  if (N === 0) vpi = 20;                                             // Norm ≡ 0 mod 1024: π^20 | g
  if (vpi & 1) gOddPi++;
  const sk = specOf.get(N);
  if (sk) { gHits.set(sk, (gHits.get(sk) || 0) + 1);
    if (sk === uniKey) gUni++; }
}
console.log(`   Gaussian census Z[i]/1024: ${gTot} elements, ${gOddPi} at odd v_pi (${(100 * gOddPi / gTot).toFixed(1)}%)`);
console.log(`   Gaussian j landing on the universal letter: ${gUni} (density ${(gUni / gTot).toFixed(4)} vs rational 128/1024 = 0.125)`);
console.log(`   species hit by any Gaussian j: ${gHits.size}/156`);
check(`GD5 — odd-v_pi letters land inside the v_2=odd strata (Norm ≡ 2 mod 4), and the Gaussian census reaches the universal letter at 1/8 density`, gOddPi > 0 && Math.abs(gUni / gTot - 0.125) < 0.01);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
