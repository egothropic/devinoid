'use strict';
// GAUGE-CYCLE.probe.js — run the FULL gauge cycle, not samples.
//
// FRAME-MASS (6/6) found the Fermat frame's species partition is
// gauge-INVARIANT (same 156 species under every tested primitive
// root) — unique in the sample. The gauge acts as a unit rescale
//   ind_h(x) = c^-1 · ind_g(x) (mod p−1),   m0 ↦ c^-1 m0,
// and the census only ever reads ind mod e for e <= 4096
// (deepest Jacobi window) — so the ENTIRE gauge space is
// c mod 4096: |U(2^12)| = 2048 distinct gauges. ("The full
// cycle"; the jMod unit group U(1024), order 512, is a
// quotient of it.) Every class is realized by a primitive
// root (CRT: lift c ≡ 1 mod q).
//
// Instead of sampling roots we sweep ALL 2048 gauge classes at
// 65537 (and 128 sampled classes at drifting frames) by
// permuting the cyclotomic count arrays:
//   jacCounts_h(e)[i] = jacCounts_g(e)[(c·i) mod e]
//
//   GC0  control — 156 species at the Fermat frame
//   GC1  full cycle at Fermat — gauge acts as j ↦ c·j on the
//        window: K_c(j) = K_1(c·j mod 1024) for ALL 2048 classes
//   GC2  partition stabilizer = {c ≡ ±1 mod 1024} (order 8) —
//        the ±-orbit kernel; the partition is FIXED exactly
//        when j ↦ c·j can't move a ±-pair
//   GC3  kernel spectrum invariant under all gauges (corollary:
//        covariance re-indexes the same multiset of kernels)
//   GC4  covariance FAILS at q>1 frames — the clean j↦c·j
//        action is Fermat-unique

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P, g0) => { const O = P - 1n, pf = pfactors(O);
  for (let g = BigInt(g0); ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };
const isPrime = n => { if (n < 2n) return false;
  for (let d = 2n; d * d <= n; d += (d === 2n ? 1n : 2n)) if (n % d === 0n) return false; return true; };
const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
  while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
  return Number(t < 0n ? t + BigInt(m) : t); };

// ——— census under a simulated gauge ———
// baseCounts: {e -> cyclotomic count array} for base root g,
// built ONCE per frame (O(p)). runGauge rescale c mod (p−1) —
// identical to the primitive root h = g^c (ind_h = c^-1·ind_g).
// Only reads ind mod e, e <= 4096.
const jacCountsBase = (p, ind, e) => { const cnt = new Int32Array(e);
  for (let x = 2; x < p; x++) cnt[(ind[x] + ind[(1 - x + p) % p]) % e]++; return cnt; };
const gaugeCtx = (p, B, baseCounts, m0base, c) => {
  const pm1 = p - 1, b = B.b;
  const jacCountsC = (base, e, cm) => { const out = new Int32Array(e);
    for (let i = 0; i < e; i++) out[i] = base[(cm * i) % e]; return out; };
  const foldB = (v, s, e, wts) => { const n = e / b, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
      k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
  const unitsum = (k, hi) => { let s = 0;
    for (let j = 1; j < hi; j++) if (j % b) s += k[j]; return s; };
  // kernel as bitmask + cheap signature (screening); Fkey only
  // for verified survivors. BITMASK of 2^11 subset-indices.
  const W = 2048;
  const kernelMask = a => {
    const F = new Uint8Array(W), h1 = a.length >> 1, A = a.slice(0, h1), Bv = a.slice(h1), sa = new Map();
    const pow = b ** h1;
    for (let v = 0; v < pow; v++) { let s = 0, t = v;
      for (let i = 0; i < h1; i++) { s += (t % b) * A[i]; t = (t / b) | 0; }
      const k = ((s % B.MOD) + B.MOD) % B.MOD; if (!sa.has(k)) sa.set(k, []); sa.get(k).push(v); }
    const h2 = Bv.length, pow2 = b ** h2;
    let n = 0, sum = 0, xo = 0;
    for (let v = 0; v < pow2; v++) { let s = 0, t = v;
      for (let i = 0; i < h2; i++) { s += (t % b) * Bv[i]; t = (t / b) | 0; }
      const need = ((-s % B.MOD) + B.MOD) % B.MOD;
      for (const ab of sa.get(need) || []) { const m = ab + v * pow; if (!F[m]) { F[m] = 1; n++; sum += m; xo ^= m; } } }
    return { F, n, sig: `${n}:${sum}:${xo}` };
  };
  const Fkey = F => { const o = []; for (let i = 0; i < W; i++) if (F[i]) o.push(i); return o.join(','); };

  const cFull = c % pm1;                    // any lift: only c mod e is read
  const cInv = invMod(cFull, pm1);
  const m0 = (cInv * m0base) % pm1;         // ind_h(2) = c^-1 m0
  const e0 = b * b;
  const c0 = jacCountsC(baseCounts[e0], e0, cFull);
  const ces = {};
  for (let k = B.winLo; k <= B.winHi; k++) {
    const e = b ** k;
    ces[e] = jacCountsC(baseCounts[e], e, cFull);
  }
  const eList = Object.keys(ces).map(Number).sort((x, y) => x - y);
  const frameWs = j => {
    const mj = m0 * invMod(j, pm1) % pm1;
    const s4 = (mj & 1) ? -1 : 1;
    let w = [s4 * (c0[j % 4] - c0[(3 * j) % 4]) / 2];
    for (const e of eList) {
      const cc = ces[e], n = e / b, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) {
        let s = 0; for (let r = 0; r < b; r++) s += cc[(j * t + r * n) % e];
        jv[t] = b * cc[(j * t) % e] - s;
      }
      w.push(unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), e >> 2));
    }
    return w;
  };
  const aOf = j => {
    const ws = frameWs(j), N = ws.length;
    const CO = Array.from({ length: N - 1 }, (_, i) => b ** i).concat([-(b ** (N - 1))]);
    return CO.map((cc, i) => ((b * cc * ws[i]) % B.MOD + B.MOD) % B.MOD);
  };
  const sigOf = j => { const r = kernelMask(aOf(j)); return r.n ? r.sig : null; };
  const keyOf = j => { const r = kernelMask(aOf(j)); return r.n ? Fkey(r.F) : null; };
  return { sigOf, keyOf };
};
const censusGauge = (p, B, baseCounts, m0base, c) => {
  const { keyOf } = gaugeCtx(p, B, baseCounts, m0base, c);
  const fibers = new Map(), jkey = new Map();
  for (let j = 0; j < B.jMod; j++) {
    const k = keyOf(j); if (k === null) continue;
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
    jkey.set(j, k);
  }
  return { fibers, jkey };
};

const partCanon = fibers => [...fibers.values()].map(f => f.join('.')).sort().join('|');

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
B2.MOD = 2 ** B2.keyPow;

// buildBase: ind table for root g + count arrays per window
const buildBase = (p, g, B) => {
  const ind = new Int32Array(p); let x = 1;
  for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * g % p; }
  const bc = {}, b = B.b;
  bc[b * b] = jacCountsBase(p, ind, b * b);
  for (let k = B.winLo; k <= B.winHi; k++) bc[b ** k] = jacCountsBase(p, ind, b ** k);
  return { bc, m0: ind[2] };
};

// ——— GC1: the FULL cycle at the Fermat frame ———
const pF = 65537;
const gF = Number(primRoot(BigInt(pF), 2n));
const baseF = buildBase(pF, gF, B2);

console.log(`   base root g=${gF} at p=${pF}; sweeping ALL 2048 gauge classes c mod 4096`);
const base = censusGauge(pF, B2, baseF.bc, baseF.m0, 1);   // c=1 is the base gauge itself
const canon0 = partCanon(base.fibers);
check(`GC0 — control: base census reproduces the 156-species partition`, base.fibers.size === 156);

// base kernel signature per j (for the covariance screen)
const baseSig = new Array(B2.jMod);
{ const { sigOf } = gaugeCtx(pF, B2, baseF.bc, baseF.m0, 1);
  for (let j = 0; j < B2.jMod; j++) baseSig[j] = sigOf(j); }

// COVARIANCE screen: gauge c acts as j ↦ c·j on the window, i.e.
// K_c(j) = K_1(c·j mod 1024). Screen on kernel signatures over a
// probe set; verified by full census on sampled c's.
const PROBE = []; for (let j = 0; j < 32; j++) PROBE.push(j);
const covScreen = (ctx, c) => PROBE.every(j => ctx.sigOf(j) === baseSig[(c * j) % B2.jMod]);

const covariant = [], noncov = [];
const t0 = Date.now();
for (let c = 1; c < 4096; c += 2) {
  const ctx = gaugeCtx(pF, B2, baseF.bc, baseF.m0, c);
  if (covScreen(ctx, c)) covariant.push(c); else noncov.push(c);
}
console.log(`   [${((Date.now() - t0) / 1000).toFixed(1)}s] covariant-screen pass: ${covariant.length}/2048, fail: ${noncov.length}`);

// verify covariance fully on a sample of screened c's
const sampleC = covariant.filter((_, i) => i % Math.ceil(covariant.length / 12) === 0).slice(0, 12)
  .concat(noncov.slice(0, 4));
let covVerified = 0, covFalse = 0;
for (const c of sampleC) {
  const r = censusGauge(pF, B2, baseF.bc, baseF.m0, c);
  const cf = [...r.fibers.values()].map(f => f.join('.')).sort();
  const cov = [...base.fibers.values()].map(f => f.map(j => (invMod(c, 1024) * j) % 1024).sort((a, b) => a - b).join('.')).sort();
  if (JSON.stringify(cf) === JSON.stringify(cov)) covVerified++;
  else if (covScreen(gaugeCtx(pF, B2, baseF.bc, baseF.m0, c), c)) covFalse++;
}
console.log(`   covariance verified by full census on ${covVerified}/${sampleC.length} sampled c (false-pass screens: ${covFalse})`);
check(`GC1 — full cycle at Fermat: gauge acts as j ↦ c·j (covariance) on ${covariant.length}/2048 classes`, covariant.length === 2048);

// partition stabilizer: c with fibers_c = fibers_1 ⟺ c ≡ ±1 mod 1024
const stab = covariant.filter(c => (c % 1024) === 1 || (c % 1024) === 1023);
let stabOK = true;
for (const c of stab) {
  const r = censusGauge(pF, B2, baseF.bc, baseF.m0, c);
  if (partCanon(r.fibers) !== canon0) stabOK = false;
}
check(`GC2 — partition stabilizer = {c ≡ ±1 mod 1024} (order 8): the ±-orbit kernel`, stabOK && stab.length === 8);

// kernel-spectrum invariance: under covariance the multiset of
// distinct kernels is re-indexed, not changed — verify on sample.
let specOK = true;
for (const c of sampleC) {
  const r = censusGauge(pF, B2, baseF.bc, baseF.m0, c);
  if (!(r.fibers.size === base.fibers.size && [...base.fibers.keys()].every(k => r.fibers.has(k)))) specOK = false;
}
check(`GC3 — kernel spectrum invariant under all sampled gauges (corollary of covariance)`, specOK);

// GC4: covariance FAILS at q>1 frames — the clean j↦c·j action
// is Fermat-unique. Sample 32 gauge classes at two drifting frames.
for (const pD of [12289, 61441]) {
  const gD = Number(primRoot(BigInt(pD), 2n));
  const baseD = buildBase(pD, gD, B2);
  const cD = censusGauge(pD, B2, baseD.bc, baseD.m0, 1);
  const bsD = new Array(B2.jMod);
  { const { sigOf } = gaugeCtx(pD, B2, baseD.bc, baseD.m0, 1);
    for (let j = 0; j < B2.jMod; j++) bsD[j] = sigOf(j); }
  let a = 0; while (!((pD - 1) & (1 << a))) a++;
  const qD = (pD - 1) / (1 << a);
  let cov = 0, tot = 0;
  for (let c = 3; c < 4096 && tot < 32; c += 128) {
    const ctx = gaugeCtx(pD, B2, baseD.bc, baseD.m0, c); tot++;
    if (PROBE.every(j => ctx.sigOf(j) === bsD[(c * j) % B2.jMod])) cov++;
  }
  console.log(`   p=${pD} (q=${qD}, a=${a}, ${cD.fibers.size} species): covariant-screen pass ${cov}/${tot} sampled gauges`);
  check(`GC4 — covariance fails at drifting frame p=${pD} (q>1)`, cov === 0);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);

