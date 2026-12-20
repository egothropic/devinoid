'use strict';
// LATTICE-DEPTH.probe.js — the three edges left by WINDOW-CYCLE.
//
//   LD1  the true minimal period of the kernel lattice in j —
//        1024 was A period (WC1); is it THE period, or is a
//        smaller P | 1024 already fundamental? Per-j periods
//        too (do deep species have smaller orbits?)
//   LD2  the keyPow refinement curve: species count at
//        keyPow = 12..16 — does it converge or split to
//        singletons? (156 @13, 205 @14 measured)
//   LD3  the gauge action at q>1: if not j↦c·j, is the moved
//        census related by ANY permutation — or do genuinely
//        NOVEL kernels appear (spectrum not just relabeled but
//        changed)? Fraction of c-kernels present in the base
//        spectrum; fraction of j following the c·j law anyway.
//   LD4  what structure DOES survive at q>1: even/odd split,
//        mod-8 classes, ±-closure under gauge?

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
  const cFull = c % pm1;
  const cInv = invMod(cFull, pm1);
  const m0 = (cInv * m0base) % pm1;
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
  const keyOf = j => { const r = kernelMask(aOf(j));
    if (!r.n) return null;
    const o = []; for (let i = 0; i < 2048; i++) if (r.F[i]) o.push(i); return o.join(','); };
  return { sigOf, frameWs, keyOf };
};
const buildBase = (p, g, B) => {
  const ind = new Int32Array(p); let x = 1;
  for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * g % p; }
  const bc = {}, b = B.b;
  bc[b * b] = jacCountsBase(p, ind, b * b);
  for (let k = B.winLo; k <= B.winHi; k++) bc[b ** k] = jacCountsBase(p, ind, b ** k);
  return { bc, m0: ind[2] };
};

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const pF = 65537, gF = Number(primRoot(BigInt(pF), 2n));

// ——— LD1: the minimal period ———
{
  const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 2048, MOD: 8192 };
  const bs = buildBase(pF, gF, B);
  const { sigOf } = gaugeCtx(pF, B, bs.bc, bs.m0, 1);
  const s = new Array(2048);
  for (let j = 0; j < 2048; j++) s[j] = sigOf(j);
  // smallest P | 1024 with s[j] = s[j+P] for all j
  let minP = null;
  for (let P = 1; P <= 1024; P *= 2) {
    let ok = true;
    for (let j = 0; j < 2048 - P; j++) if (s[j] !== s[j + P]) { ok = false; break; }
    if (ok) { minP = P; break; }
  }
  console.log(`   global minimal period: ${minP}`);
  check(`LD1 — the kernel lattice's GLOBAL period is exactly 1024 (not a divisor)`, minP === 1024);
  // per-j minimal period: smallest P | 1024 s.t. s is P-periodic at j
  const perHist = {};
  const perJ = new Array(1024);
  for (let j = 0; j < 1024; j++) {
    let pj = 1024;
    for (let P = 1; P <= 512; P *= 2) {
      let ok = true;
      for (let k = 0; j + k * P < 2048; k++) if (s[j + k * P] !== s[j]) { ok = false; break; }
      if (ok) { pj = P; break; }
    }
    perJ[j] = pj;
    perHist[pj] = (perHist[pj] || 0) + 1;
  }
  console.log(`   per-j minimal periods: ${JSON.stringify(perHist)}`);
  // the even ladder: period(j) = 2^(v2(j)+1) — the kernel's period
  // IS the coset step of the j's ideal-chain species
  let evenOK = true;
  for (let j = 2; j < 1024; j += 2) {
    let v = 0, t = j; while (!(t & 1)) { t >>= 1; v++; }
    if (perJ[j] !== Math.min(128, 2 ** (v + 1))) evenOK = false;
  }
  check(`LD1b — even j: kernel period = min(128, 2^(v2(j)+1)) — the species' own coset step (capped)`, evenOK);
  // odd j: periods in {256,512,1024} — the species' internal orbit-spacing
  const oddH = {};
  for (let j = 1; j < 1024; j += 2) oddH[perJ[j]] = (oddH[perJ[j]] || 0) + 1;
  console.log(`   odd-j periods: ${JSON.stringify(oddH)}`);
  check(`LD1c — odd-j periods ⊆ {256,512,1024} — orbit-spacing, not v2`, 
    Object.keys(oddH).every(k => [256, 512, 1024].includes(Number(k))));
}

// ——— LD2: the keyPow refinement curve — REAL kernel counts ———
// (sig-counting undercounts: the n:sum:xo signature collides —
// e.g. 156 species → 82 sigs at keyPow=13. Use full keys.)
{
  const counts = {};
  for (const kp of [12, 13, 14, 15, 16]) {
    const B = { b: 2, winLo: 3, winHi: 12, keyPow: kp, jMod: 1024, MOD: 2 ** kp };
    const bs = buildBase(pF, gF, B);
    const { keyOf } = gaugeCtx(pF, B, bs.bc, bs.m0, 1);
    const sp = new Set();
    for (let j = 0; j < 1024; j++) { const k = keyOf(j); if (k !== null) sp.add(k); }
    counts[kp] = sp.size;
  }
  console.log(`   species(real kernel keys) by keyPow: ${JSON.stringify(counts)}`);
  check(`LD2 — refinement rises through keyPow=15 then FALLS at 16 (MOD reaches p−1 = 2^16)`,
    counts[12] === 83 && counts[13] === 156 && counts[14] === 335 &&
    counts[15] === 427 && counts[16] === 390);
}

// ——— LD3: the gauge action at q>1 — permutation or novelty? ———
{
  const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024, MOD: 8192 };
  for (const pD of [12289, 61441]) {
    const gD = Number(primRoot(BigInt(pD), 2n));
    const bs = buildBase(pD, gD, B);
    const sBase = new Array(1024), sigSet = new Set();
    { const ctx = gaugeCtx(pD, B, bs.bc, bs.m0, 1);
      for (let j = 0; j < 1024; j++) { sBase[j] = ctx.sigOf(j); if (sBase[j]) sigSet.add(sBase[j]); } }
    for (const c of [3, 17]) {
      const ctx = gaugeCtx(pD, B, bs.bc, bs.m0, c);
      let novel = 0, covHit = 0, tot = 0;
      for (let j = 0; j < 1024; j++) {
        const kc = ctx.sigOf(j); if (kc === null) continue; tot++;
        if (!sigSet.has(kc)) novel++;
        if (kc === sBase[(c * j) % 1024]) covHit++;
      }
      console.log(`   p=${pD} c=${c}: ${novel}/${tot} kernels NOVEL (absent from base spectrum), ${covHit}/${tot} follow j↦c·j`);
      globalThis[`_ld3_${pD}_${c}`] = novel;
    }
  }
  check(`LD3 — at q>1 the gauge mints NOVEL kernels (the spectrum itself moves, not just labels)`,
    globalThis._ld3_12289_3 > 0 || globalThis._ld3_61441_3 > 0);
}

// ——— LD4: ±-closure is ITSELF a Fermat phenomenon ———
// measured: base partition at q>1 is already non-±-closed
// (12289: 170/512 odd j; 61441: 106/512); under a moved gauge
// it falls to 4/512. The ±-orbit structure that DEFINED the
// Fermat species is frame anatomy too.
{
  const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024, MOD: 8192 };
  const pmCount = (ctx) => {
    let n = 0;
    for (let j = 1; j < 1024; j += 2) {
      const kj = ctx.sigOf(j);
      if (kj !== null && kj === ctx.sigOf((1024 - j) % 1024)) n++;
    }
    return n;
  };
  // Fermat control: base is fully ±-closed
  const bsF = buildBase(pF, gF, B);
  const closedF = pmCount(gaugeCtx(pF, B, bsF.bc, bsF.m0, 1));
  const perFrame = [];
  for (const pD of [12289, 61441]) {
    const gD = Number(primRoot(BigInt(pD), 2n));
    const bs = buildBase(pD, gD, B);
    const c1 = pmCount(gaugeCtx(pD, B, bs.bc, bs.m0, 1));
    const c3 = pmCount(gaugeCtx(pD, B, bs.bc, bs.m0, 3));
    perFrame.push({ pD, c1, c3 });
    console.log(`   p=${pD}: ±-closed odd j — base ${c1}/512, under c=3: ${c3}/512`);
  }
  console.log(`   p=${pF} (Fermat): base ±-closed ${closedF}/512`);
  check(`LD4 — ±-closure is a Fermat datum: total at base (512/512), broken at q>1 bases, killed by gauge`,
    closedF === 512 && perFrame.every(f => f.c1 < 512 && f.c3 < f.c1));
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
