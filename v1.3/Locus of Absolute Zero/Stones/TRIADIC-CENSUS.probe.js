'use strict';
// TRIADIC-CENSUS.probe.js — the mod-3^n species instrument.
//
// TRIADIC-FRAMES measured the boundary: the mod-2^13 census is
// currency-bound — it cannot mint v_lambda-denominated letters.
// This probe builds the OTHER instrument: the same Jacobi-census
// machinery generalized to base b, run at b=3 on frames p = m·3^a+1.
//
// The generalization (b=2 must reproduce the banked census EXACTLY):
//   window e = 2^k        →  e = 3^k
//   jv[t] = c[jt] − c[jt+e/2]
//         = 2c[jt] − Σ_r c[jt + r·e/2]
//                       →  3c[jt] − Σ_{r=0..2} c[jt + r·e/3]   (sym)
//          plus a second channel the 2-case lacks — the order-3
//          character's antisymmetric part:
//            ja[t] = c[jt+e/3] − c[jt+2e/3]                    (asym)
//   fold weights {+1,−1}  →  sym {2,−1,−1}, asym {0,1,−1}
//   oddsum (2∤j, j<e/4)   →  unitsum (3∤j, j<e/9)
//   w0: order-4 sign pair →  order-9 cube-root orbit {j,4j,7j}
//   keys mod 2^13, j mod 2^10  →  keys mod 3^10, j mod 3^6 = 729
//   coefficient ladder a_i = b·b^{i-1}·w_i — telescoping in base b
//
// THE PREDICTION (falsifiable):
//   the 2-adic universal letter sits at v2=2 = v_pi=4. The triadic
//   census should mint ONE universal letter at v3=2 = v_lambda=4 —
//   uniformizer depth 4 in BOTH currencies.
//   The dozen: 12 = 2·|mu(Z[w])| lives at this face — report any
//   12-structured datum in the shared letters / species counts.
//
// Checks:
//   TC1  b=2 at 65537 reproduces 156 species — control gate
//   TC2  enumerate primes m·3^a+1 (a>=7, 3∤m, p<20M)
//   TC3  b=3 census runs at every frame; species counts reported
//   TC4  |∩| over frames ≥ 1 → shared letters; stratum profile
//   TC5  PREDICTION: the shared letter sits at v3 = 2 (v_lambda = 4)

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P) => { const O = P - 1n, pf = pfactors(O);
  for (let g = 2n; ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };
const isP = n => { for (let d = 2n; d * d <= n; d++) if (n % d === 0n) return false; return n > 1n; };

// ── the base-b census ────────────────────────────────────────────
// B = {b, winLo, winHi (e = b^k for k in [winLo,winHi]), keyPow,
//      jMod, twoChan}
const censusB = (PN, B) => {
  const P = BigInt(PN), ORD = P - 1n, p = Number(P), G0 = Number(primRoot(P));
  const b = B.b;
  const ind = new Int32Array(p); { let x = 1;
    for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * G0 % p; } }
  const jacCounts = e => { const c = new Int32Array(e);
    for (let x = 2; x < p; x++) c[(ind[x] + ind[(1 - x + p) % p]) % e]++; return c; };
  // fold v (length n = e/b) rotated by s in Z/e, weighted by the
  // channel's coset character, back to length n.
  const foldB = (v, s, e, wts) => { const n = e / b, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
      k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
  const unitsum = (k, hi) => { let s = 0;
    for (let j = 1; j < hi; j++) if (j % b) s += k[j]; return s; };
  const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
    while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
    return Number(t < 0n ? t + BigInt(m) : t); };
  const m0 = ind[2];
  // leading window: b=2 uses order-4 (c4), b=3 uses order-9 (c9)
  const e0 = b * b, c0 = jacCounts(e0);
  const ces = {};
  for (let k = B.winLo; k <= B.winHi; k++) ces[b ** k] = jacCounts(b ** k);
  const frameWs = j => {
    const mj = m0 * invMod(j, p - 1) % (p - 1);
    let w;
    if (b === 2) {
      const s4 = (mj & 1) ? -1 : 1;
      w = [s4 * (c0[j % 4] - c0[(3 * j) % 4]) / 2];
    } else {
      const s3 = (mj % 3 === 0) ? 1 : -1;
      w = [s3 * (2 * c0[j % 9] - c0[(4 * j) % 9] - c0[(7 * j) % 9])];
    }
    for (const e of Object.keys(ces).map(Number).sort((x, y) => x - y)) {
      const c = ces[e], n = e / b, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) {
        let s = 0; for (let r = 0; r < b; r++) s += c[(j * t + r * n) % e];
        jv[t] = b * c[(j * t) % e] - s;
      }
      if (b === 2) {
        w.push(unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), e >> 2));
      } else {
        const ja = new Int32Array(n);
        for (let t = 0; t < n; t++) ja[t] = c[(j * t + n) % e] - c[(j * t + 2 * n) % e];
        w.push(unitsum(foldB(jv, (3 * mj) % e, e, [2, -1, -1]), e / 9));
        w.push(unitsum(foldB(ja, (3 * mj) % e, e, [0, 1, -1]), e / 9));
      }
    }
    return w;
  };
  const MOD = b ** B.keyPow;
  const fibers = new Map();
  // the fiber kernel: digit-vectors c in {0..b-1}^N with
  //   Σ c_i·a_i ≡ 0 mod b^keyPow
  // — binary subsets for b=2 (the banked instrument), TERNARY
  // digit-vectors for b=3 (the honest radix-generalization: the
  // fiber's digits follow the currency). MITM over the two halves.
  const kernel = a => {
    const F = new Set(), h1 = a.length >> 1, A = a.slice(0, h1), Bv = a.slice(h1), sa = new Map();
    const pow = b ** h1;
    for (let v = 0; v < pow; v++) { let s = 0, t = v;
      for (let i = 0; i < h1; i++) { s += (t % b) * A[i]; t = (t / b) | 0; }
      const k = ((s % MOD) + MOD) % MOD; if (!sa.has(k)) sa.set(k, []); sa.get(k).push(v); }
    const h2 = Bv.length, pow2 = b ** h2;
    for (let v = 0; v < pow2; v++) { let s = 0, t = v;
      for (let i = 0; i < h2; i++) { s += (t % b) * Bv[i]; t = (t / b) | 0; }
      const need = ((-s % MOD) + MOD) % MOD;
      for (const ab of sa.get(need) || []) F.add(ab + v * pow); }
    return F;
  };
  const Fkey = F => [...F].sort((a, b) => a - b).join(',');
  for (let j = 0; j < B.jMod; j++) {
    const ws = frameWs(j), N = ws.length;
    const CO = Array.from({ length: N - 1 }, (_, i) => b ** i).concat([-(b ** (N - 1))]);
    const a = CO.map((c, i) => ((b * c * ws[i]) % MOD + MOD) % MOD);
    const F = kernel(a); if (!F.size) continue;
    const k = Fkey(F);
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
  }
  return fibers;
};

const v2 = j => { let k = 0, t = j; while (t > 0 && t % 2 === 0) { t >>= 1; k++; } return k; };
const v3 = j => { let k = 0, t = j; while (t > 0 && t % 3 === 0) { t /= 3; k++; } return k; };

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

// ── TC1: the b=2 control — must reproduce the banked census ──────
{
  const t0 = Date.now();
  const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
  const f = censusB(65537n, B2);
  let odd = 0, even = 0;
  for (const fl of f.values()) (fl[0] & 1) ? odd++ : even++;
  console.log(`   b=2 @65537: ${f.size} species (${odd} odd + ${even} even) [${((Date.now() - t0) / 1000).toFixed(1)}s]`);
  check(`TC1 — generalized b=2 census reproduces the banked 156 (149+6+1)`, f.size === 156 && odd === 149 && even === 7);
}

// ── TC2: enumerate 3-adic frames ─────────────────────────────────
const frames = [];
for (let a = 7; a <= 11; a++) {
  const p3 = 3n ** BigInt(a);
  for (let m = 1n; m * p3 + 1n < 20_000_000n; m++) {
    if (m % 3n === 0n) continue;
    const p = m * p3 + 1n;
    if (isP(p)) frames.push(Number(p));
  }
}
frames.sort((x, y) => x - y);
const picked = frames.slice(0, 14);
console.log(`   3-adic frames (a≥7, 3∤m, p<20M): ${frames.length} total; taking ${picked.length}`);
check(`TC2 — 3-adic frames enumerated (${frames.length} found)`, frames.length >= 8);

// ── TC3/TC4: b=3 census at each frame, intersect ─────────────────
const B3 = { b: 3, winLo: 3, winHi: 7, keyPow: 12, jMod: 729 };
const perFrame = new Map();
const t1 = Date.now();
for (const p of picked) {
  const fibers = censusB(BigInt(p), B3);
  perFrame.set(p, fibers);
  console.log(`   p=${p} (v3(p−1)=${v3(p - 1)}): ${fibers.size} species [${((Date.now() - t1) / 1000).toFixed(1)}s]`);
}
let inter = null;
for (const p of picked) {
  const keys = new Set(perFrame.get(p).keys());
  inter = inter ? new Set([...inter].filter(k => keys.has(k))) : keys;
}
console.log(`   ∩ over ${picked.length} 3-adic frames: |∩| = ${inter.size}`);
check(`TC3 — b=3 census runs at every 3-adic frame`, perFrame.size === picked.length);
check(`TC4 — |∩ 3-adic frames| ≥ 1`, inter.size >= 1);

// ── TC5: the prediction — shared letter at v3 = 2 (v_lambda = 4) ──
for (const k of inter) {
  const prof = picked.map(p => {
    const fl = perFrame.get(p).get(k);
    return `v3={${[...new Set(fl.map(v3))].sort()}}|${fl.length}js`;
  });
  console.log(`   shared letter: ${prof.join(' · ')}`);
}
const universalAt2 = [...inter].some(k =>
  picked.every(p => {
    const vs = new Set(perFrame.get(p).get(k).map(v3));
    return vs.size === 1 && vs.has(2);
  }));
check(`TC5 — PREDICTION: a shared letter sits at v3=2 (v_lambda=4) at every frame`, universalAt2);

// ── the dozen hunt + graded structure ────────────────────────────
{
  const counts = picked.map(p => perFrame.get(p).size);
  const fib12 = picked.map(p =>
    [...perFrame.get(p).values()].filter(fl => fl.length === 12).length);
  console.log(`   species counts: ${counts.join(', ')}`);
  console.log(`   12-member fibers per frame: ${fib12.join(', ')}`);
  for (const k of inter) {
    const lens = picked.map(p => perFrame.get(p).get(k).length);
    console.log(`   shared letter fiber sizes: ${lens.join(', ')}`);
  }
  // graded near-universality: letters minted by k of the frames
  const freq = new Map();
  for (const p of picked) for (const key of perFrame.get(p).keys())
    freq.set(key, (freq.get(key) || 0) + 1);
  const hist = {};
  for (const f of freq.values()) hist[f] = (hist[f] || 0) + 1;
  console.log(`   letter-frame frequency: ${Object.entries(hist).sort((a,b)=>b[0]-a[0]).map(([f,n])=>`${f}fr:${n}`).join(' ')}`);
  // the most-shared letters' stratum anatomy
  const top = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  for (const [k, f] of top) {
    const owner = picked.find(p => perFrame.get(p).has(k));
    const fl = perFrame.get(owner).get(k);
    const vs = [...new Set(fl.map(v3))].sort();
    console.log(`     letter minted by ${f}/${picked.length} frames — fiber ${fl.length} js, v3={${vs}}`);
  }
  // stratum-collapse check: does any fiber equal a whole v3 stratum?
  const strata = {};
  for (let j = 1; j < 729; j++) { const k = v3(j); (strata[k] = strata[k] || new Set()).add(j); }
  const strKeys = new Map(Object.entries(strata).map(([k, s]) => [[...s].sort((x, y) => x - y).join(','), k]));
  let collapses = 0;
  for (const p of picked) for (const fl of perFrame.get(p).values()) {
    const sk = [...fl].sort((x, y) => x - y).join(',');
    if (strKeys.has(sk)) { collapses++; console.log(`     STRATUM-COLLAPSE at p=${p}: fiber = v3=${strKeys.get(sk)} stratum (${fl.length} js)`); }
  }
  console.log(`   stratum-collapses across all frames: ${collapses}`);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
