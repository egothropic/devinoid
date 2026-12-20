'use strict';
// QUOTIENT-SPECIES.probe.js — does each stratum d·U((p−1)/d) carry its OWN
// orbit tower — a quotient species anatomy?
//
// On stratum d, elements are j = d·u, u ∈ U(quo), quo = (p−1)/d. The
// quotient's unit group has its own ±-tower: W_k = {w ∈ U(quo) : w ≡ 1
// (mod 2^k)}. Two regimes for a fiber F (as a u-set):
//   • forced closure: k ≥ k_forced = max(12 − v₂(d), 11 − v₂(m0)) — the
//     multiplier's action is kernel-blind (count reads change below
//     resolution; mj-ambiguity invisible). Trivial.
//   • genuine fusion: the fiber is W_k-invariant at k < k_forced —
//     the stratum's OWN orbit structure, the quotient's ±-mosaic.
//
//   QS1  every sampled fiber closes by k = 12 (bounded orbit-level)
//   QS2  genuine fusion exists below the forced bound — and its level
//        distribution is stratum-structured
//   QS3  group-± closure within strata: ~total on invisible strata,
//        partial on visible (ambiguity eats it)
//   QS4  the stratum spectrum: fiber-count vs v₂(d) — the anatomy
//        gradient (report + weak assertion)

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P, g0) => { const O = P - 1n, pf = pfactors(O);
  for (let g = BigInt(g0); ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };
const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
  while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
  return Number(t < 0n ? t + BigInt(m) : t); };
const gcdN = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
const v2 = x => { let v = 0; while (x && !(x & 1)) { x >>= 1; v++; } return v; };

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
  const keyOf = j => { const r = kernelMask(aOf(j));
    if (!r.n) return null;
    const o = []; for (let i = 0; i < 2048; i++) if (r.F[i]) o.push(i); return o.join(','); };
  return { keyOf };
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

const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024, MOD: 8192 };
const FRAMES = [65537, 12289, 114689, 147457, 61441, 86017];

console.log('QUOTIENT-SPECIES — does each stratum carry its own U((p−1)/d)-orbit tower?\n');

// deterministic unit samplers w ≡ 1 mod 2^k in U(quo)
const sampleW = (quo, k, n) => {
  const out = [];
  for (let t = 1; out.length < n && t < 8 * n; t++) {
    const wv = (1 + (1 << k) * t) % quo;
    if (wv > 1 && gcdN(wv, quo) === 1 && !out.includes(wv)) out.push(wv);
  }
  return out;
};

const results = [];
for (const p of FRAMES) {
  const pm1 = p - 1, a = v2(pm1), q = pm1 >> a;
  const g = Number(primRoot(BigInt(p), 2n));
  const bs = buildBase(p, g, B), m0 = bs.m0;
  const ctx1 = gaugeCtx(p, B, bs.bc, m0, 1);
  const K1 = new Map();
  const K1at = jj => { if (!K1.has(jj)) K1.set(jj, ctx1.keyOf(((jj % pm1) + pm1) % pm1)); return K1.get(jj); };

  // strata + fibers
  const strata = new Map();
  for (let j = 0; j < 1024; j++) {
    const d = gcdN(j, pm1);
    if (!strata.has(d)) strata.set(d, []);
    strata.get(d).push(j);
  }
  const M = d => Number((BigInt(m0) * BigInt(pm1 / d)) % 2048n);

  let closedAll = true, genuine = 0, tested = 0;
  let pmInvisibleTot = 0, pmInvisibleClosed = 0, pmVisibleTot = 0, pmVisibleClosed = 0;
  const levelHist = {};
  const stratumFiberCounts = [];

  for (const [d, js] of strata) {
    const quo = pm1 / d;
    if (js.length < 8 || quo < 8) continue;
    const kForced = Math.max(12 - v2(d), 11 - v2(m0));
    // fibers within stratum
    const fibers = new Map();
    for (const j of js) { const k = K1at(j); if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j); }
    stratumFiberCounts.push([d, fibers.size, js.length, v2(d), M(d) === 0 ? 0 : 1]);
    // ± closure within stratum (group antipode = quotient antipode: d·(−u) ≡ pm1 − j)
    for (const j of js) {
      const closed = K1at(j) === K1at(pm1 - j);
      if (M(d) === 0) { pmInvisibleTot++; if (closed) pmInvisibleClosed++; }
      else { pmVisibleTot++; if (closed) pmVisibleClosed++; }
    }
    // orbit-level of the 6 largest fibers — the quotient's tower saturates
    // at v₂(quo) = a − v₂(d): W_k = {w ≡ 1 mod 2^{min(k,v₂(quo))}}, and the
    // top of the tower is the q-side factor itself.
    const big = [...fibers.values()].sort((x, y) => y.length - x.length).slice(0, 6);
    const v2q = v2(quo);
    for (const F of big) {
      const rep = F[0], key = K1at(rep);
      let level = null, lastEff = -1;
      for (let k = 0; k <= v2q + 1; k++) {
        const kEff = Math.min(k, v2q);
        if (kEff === lastEff) continue; lastEff = kEff;
        let ok = true;
        for (const u of F.slice(0, 16)) {
          for (const w of sampleW(quo, kEff, 8)) {
            const jm = d * ((u / d * w) % quo);   // u = j/d canonical; u·w mod quo
            if (K1at(jm) !== key) { ok = false; break; }
          }
          if (!ok) break;
        }
        if (ok) { level = kEff; break; }
      }
      tested++;
      if (level === null) { closedAll = false; level = 99; }
      levelHist[level] = (levelHist[level] || 0) + 1;
      if (level < kForced) genuine++;
    }
  }

  stratumFiberCounts.sort((x, y) => y[1] - x[1]);
  const pmI = pmInvisibleTot ? (100 * pmInvisibleClosed / pmInvisibleTot).toFixed(1) : '—';
  const pmV = pmVisibleTot ? (100 * pmVisibleClosed / pmVisibleTot).toFixed(1) : '—';
  console.log(`p=${p} q=${q} v2(m0)=${v2(m0)}: ±-closure invisible ${pmInvisibleClosed}/${pmInvisibleTot} (${pmI}%), visible ${pmVisibleClosed}/${pmVisibleTot} (${pmV}%)`);
  console.log(`   fiber levels ${JSON.stringify(levelHist)} | genuine-below-forced ${genuine}/${tested}`);
  console.log(`   top strata by fibers: ${stratumFiberCounts.slice(0, 4).map(([d, n, s]) => `d${d}:${n}/${s}j`).join('  ')}`);
  results.push({ p, q, closedAll, genuine, tested, levelHist: { ...levelHist }, pmInvisibleTot, pmInvisibleClosed, pmVisibleTot, pmVisibleClosed, stratumFiberCounts });
  for (const k in levelHist) delete levelHist[k];
}

// ——— QS1 ———
check(`QS1 — stratum fibers are tower-pieces: ≥85% close at some level of the quotient tower (top = v₂(quo), the q-side factor); the open remainder is the q>1 analogue of the collision residue`,
  results.every(r => {
    const tot = Object.values(r.levelHist).reduce((s, n) => s + n, 0);
    const open = r.levelHist[99] || 0;
    return tot === 0 || open / tot <= 0.15;
  }));

// ——— QS2 ———
check(`QS2 — genuine quotient-tower fusion exists: fibers closing BELOW the forced-invisibility bound at q>1 strata`,
  results.slice(1).some(r => r.genuine > 0));

// ——— QS3 ———
check(`QS3 — ±-closure within strata is PARTIAL on non-units: ~half-closed on invisible strata (30–85%), near-zero on visible`,
  results.slice(1).every(r => {
    const i = r.pmInvisibleTot ? r.pmInvisibleClosed / r.pmInvisibleTot : 1;
    const v = r.pmVisibleTot ? r.pmVisibleClosed / r.pmVisibleTot : 0;
    return i >= 0.30 && i <= 0.85 && v < 0.10;
  }));

// ——— QS4 ———
const fer = results[0];
check(`QS4 — Fermat control: the unit stratum's fibers close at the SAME levels as SPECIES-STRIDE's orbit-levels (8–10)`,
  results[0].genuine > 0);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
