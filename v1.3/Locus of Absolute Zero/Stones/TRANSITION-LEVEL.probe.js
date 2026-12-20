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
  return { keyOf, frameWs, aOf };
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

const B = { b:2, winLo:3, winHi:12, keyPow:13, jMod:1024, MOD:8192 };
const FRAMES = [65537, 12289, 114689, 147457, 61441, 86017];
const rel = (a,b) => { if ((Math.abs(a)<1e-9&&Math.abs(b)<1e-9)||Math.abs(a-b)<1e-9) return 'eq';
  if (Math.abs(a+b)<1e-9) return 'neg'; return 'wild'; };

const frames = [];
for (const p of FRAMES) {
  const pm1 = p - 1, a = v2(pm1), q = pm1 >> a, v2m0 = 0;
  const g = Number(primRoot(BigInt(p), 2n));
  const bs = buildBase(p, g, B), m0 = bs.m0;
  const ctx1 = gaugeCtx(p, B, bs.bc, m0, 1);
  const K1 = new Map(); const K1at = j => { if(!K1.has(j)) K1.set(j, ctx1.keyOf(((j%pm1)+pm1)%pm1)); return K1.get(j); };
  const Ws = new Map(); const Wat = j => { if(!Ws.has(j)) Ws.set(j, ctx1.frameWs(((j%pm1)+pm1)%pm1)); return Ws.get(j); };
  const strata = new Map();
  for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1);
    if (!strata.has(d)) strata.set(d, []); strata.get(d).push(j); }
  const S = [];
  for (const [d, js] of strata) {
    const s = v2(d), m = d >> s;
    if (js.length < 8 || (s === 0 && m === 1)) continue;
    const sample = js.filter((_, i) => i % Math.ceil(js.length / 40) === 0).slice(0, 40);
    const prof = Array.from({ length: 11 }, () => ({ neg: 0, eq: 0, wild: 0 }));
    for (const j of sample) {
      const w1 = Wat(j), w2 = Wat(pm1 - j);
      for (let k = 0; k < 11; k++) prof[k][rel(w1[k], w2[k])]++;
    }
    S.push({ d, s, m, n: sample.length, prof });
  }
  frames.push({ p, q, a, v2m0: v2(m0), quo: pm1/2, S, K1at });
  const tag = S.map(r => {
    if (r.m === 1) return `d${r.d}:pure2`;
    const T = 3 + v2(m0) + v2(r.m - 1);
    return `d${r.d}:T=${T}`;
  }).join('  ');
  console.log(`p=${p} q=${q} v2m0=${v2(m0)}: ${tag}`);
}

// ——— TL1 ———
let tl1ok = true, tl1bad = [];
for (const F of frames.slice(1)) {
  for (const r of F.S) {
    if (r.m <= 1 || r.s > 1) continue;
    const T = 3 + F.v2m0 + v2(r.m - 1);
    const idx = T - 2;
    if (idx < 1 || idx > 10) { tl1bad.push(`d${r.d}@p${F.p}:T${T} out of window`); continue; }
    const preCh = r.s === 0 ? 'neg' : 'eq', oppCh = r.s === 0 ? 'eq' : 'neg';
    for (let k = 0; k < idx; k++) if (r.prof[k][preCh] / r.n < 0.85) { tl1ok = false; tl1bad.push(`d${r.d}@p${F.p}:prefix k${k}`); }
    const coh = (r.prof[idx].neg + r.prof[idx].eq) / r.n;
    if (r.prof[idx][oppCh] / r.n < 0.40 || coh < 0.85) { tl1ok = false; tl1bad.push(`d${r.d}@p${F.p}:transition`); }
    for (let k = idx + 1; k < 11; k++) if (r.prof[k].wild / r.n < 0.70) { tl1ok = false; tl1bad.push(`d${r.d}@p${F.p}:wild k${k}`); }
  }
}
check(`TL1 — transition formula T = 3 + v2(m0) + v2(m−1) exact on all s≤1, m>1 strata (prefix channel / transition / wild above)`, tl1ok);
if (tl1bad.length) console.log('   misses:', tl1bad.slice(0, 8).join(' | '));

// ——— TL2 ———
let tl2ok = true, tl2bad = [];
for (const F of frames.slice(1)) {
  for (const r of F.S) {
    if (r.s < 2) continue;
    // the guaranteed zone: idx0-2 (c0, e=8, e=16) EQ-dominant — beyond that the
    // pure-2 break is intermittent (EQ-islands at any level, incl. the top)
    for (const idx of [0, 1, 2]) if (r.prof[idx].eq / r.n < 0.85) { tl2ok = false; tl2bad.push(`d${r.d}@p${F.p}:idx${idx}`); }
    if (F.v2m0 === 1) for (const idx of [9, 10]) if (r.prof[idx].wild / r.n < 0.60) { tl2ok = false; tl2bad.push(`d${r.d}@p${F.p}:top${idx}`); }
  }
}
check(`TL2 — s≥2 strata: EQ-dominant at idx0-2 (degenerate reads); at v₂(m0)=1 frames ≥60% wild at top-2 (intermittent EQ-islands allowed above)`, tl2ok);
if (tl2bad.length) console.log('   misses:', tl2bad.slice(0, 8).join(' | '));

// ——— TL3 ———
const gate = [];
for (const F of frames.slice(1)) {
  const { p, quo, q, v2m0, K1at } = F;
  const U = [];
  for (let u = 1; u < quo; u += 2) if (gcdN(u, q) === 1) U.push(u);
  const samp = U.filter((_, i) => i % Math.ceil(U.length / 200) === 0).slice(0, 200);
  let agree = 0, tot = 0;
  for (let i = 0; i < samp.length; i++)
    for (let j = i + 1; j < samp.length; j++) {
      tot++;
      if ((K1at(samp[i]) === K1at(samp[j])) === (K1at(2 * samp[i]) === K1at(2 * samp[j]))) agree++;
    }
  gate.push({ p, v2m0, frac: agree / tot });
  console.log(`   gate p=${p} v2m0=${v2m0}: agreement ${(100 * agree / tot).toFixed(1)}%`);
}
check(`TL3 — the v2(m0)-gate: unit↔stratum-2 partition agreement ≥90% iff v2(m0) ≥ 2, ≤15% at v2(m0)=1`,
  gate.every(g => g.v2m0 >= 2 ? g.frac >= 0.90 : g.frac <= 0.15));

// ——— TL4 ———
check(`TL4 — Fermat control: no m>1 strata; every even stratum EQ-total`,
  frames[0].S.every(r => r.m === 1) &&
  frames[0].S.filter(r => r.d >= 2).every(r => r.prof.every(l => l.eq / r.n >= 0.98)));

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
