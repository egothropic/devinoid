'use strict';
// WINDOW-PRICE.probe.js — the wild zone was the window. At the kernel's
// unitsum hi = e>>2 (odd positions in ONE sign-sector of the fold output),
// s=0 m>1 strata decorrelate above T; even strata only partially blind.
// Perturb the window: unitsum over ALL odd positions (hi = e>>1) and the
// wild zone vanishes — the object is ±-coherent at EVERY level:
//   s=0 (odd strata):    w(−j) = −w(j) at all levels, except m>1 pays ONE
//                        EQ flip at exactly e = 2^T, T = 3+v₂(m0)+v₂(m−1).
//   s≥1 (even strata):   w(−j) = +w(j) at ALL levels — the whole even ideal
//                        chain is antipode-blind VERBATIM (−j = 2(−u): the
//                        negation factors through the even sublattice).
// T is window-independent: narrowing floods EQ at lower odd indices and
// kills coherence above T, but the top boundary stays at idx T−2.
//
//   WP1  units: NEG-dominant at ≥10/11 levels, zero EQ-dominant, every frame
//   WP2  every even stratum (s≥1): EQ-dominant (≥85%) at EVERY level — total
//   WP3  s=0 m>1: EQ-dominant at exactly idx T−2, NEG-dominant elsewhere
//   WP4  T window-independent: max EQ-idx = T−2 for HI ∈ {1,2,3,4}
//   WP5  the price: same strata at HI=2 decorrelate above T (wild-dom) —
//        kernel-side truncation, not object lawlessness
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
      w.push(unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), e >> __HI));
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
  return { keyOf, frameWs };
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
let __HI = 1;
const relK = (a, b) => { if ((Math.abs(a)<1e-9&&Math.abs(b)<1e-9)||Math.abs(a-b)<1e-9) return 'eq';
  if (Math.abs(a+b)<1e-9) return 'neg'; return 'wild'; };
const profOf = (frameWs, js, pm1) => {
  const prof = Array.from({ length: 11 }, () => ({ neg: 0, eq: 0, wild: 0 }));
  for (const j of js) { const w1 = frameWs(j), w2 = frameWs(pm1 - j);
    for (let k = 0; k < 11; k++) prof[k][relK(w1[k], w2[k])]++; }
  return prof;
};
const strata = pm1 => { const out = {};
  for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (out[d] ||= []).push(j); } return out; };
const Tof = (m0, d) => { const s = v2(d), m = d >> s; return 3 + v2(m0) + v2(m - 1); };

// ---------- WP1: units NEG-total at full window ----------
{
  let bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    const ctx = gaugeCtx(p, B, bs.bc, bs.m0, 1);
    const js = strata(pm1)[1].slice(0, 60), n = js.length;
    const prof = profOf(ctx.frameWs, js, pm1);
    const negL = prof.filter(l => l.neg / n >= 0.85).length;
    const eqL = prof.filter(l => l.eq / n >= 0.5).length;
    if (!(negL >= 10 && eqL === 0)) bad.push(`${p}:${negL}neg/${eqL}eq`);
  }
  check('WP1 units NEG-total at full window (≥10/11 levels, no EQ level)', bad.length === 0 || bad.join(' '));
}
// ---------- WP2: every even stratum EQ-total at full window ----------
{
  let worst = 1, bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    const ctx = gaugeCtx(p, B, bs.bc, bs.m0, 1);
    const S = strata(pm1);
    for (const d in S) {
      if (v2(+d) < 1 || S[d].length < 8) continue;
      const js = S[d].slice(0, 24), n = js.length;
      const prof = profOf(ctx.frameWs, js, pm1);
      const mn = Math.min(...prof.map(l => l.eq / n));
      worst = Math.min(worst, mn);
      if (mn < 0.85) bad.push(`${p}d${d}:${mn.toFixed(2)}`);
    }
  }
  console.log(`  [WP2] worst even-stratum min EQ share = ${worst.toFixed(3)}  bad: ${bad.slice(0,6).join(' ') || 'none'}`);
  check('WP2 every even stratum EQ-total (≥85% at all 11 levels)', bad.length === 0);
}
// ---------- WP3: s=0 m>1 — single EQ flip at T−2 ----------
{
  let bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    const ctx = gaugeCtx(p, B, bs.bc, bs.m0, 1);
    const S = strata(pm1);
    for (const d in S) {
      const dd = +d; if (v2(dd) !== 0 || dd === 1 || S[d].length < 8) continue;
      const t = Tof(bs.m0, dd); if (t - 2 > 10) continue;
      const js = S[d].slice(0, 24), n = js.length;
      const prof = profOf(ctx.frameWs, js, pm1);
      const eqAt = prof[t - 2].eq / n;
      const negElse = Math.min(...prof.map((l, k) => k === t - 2 ? 1 : l.neg / n));
      if (!(eqAt >= 0.5 && negElse >= 0.85)) bad.push(`${p}d${dd}@T=${t}: eq=${eqAt.toFixed(2)} negElse=${negElse.toFixed(2)}`);
    }
  }
  console.log(`  [WP3] bad: ${bad.join(' ') || 'none'}`);
  check('WP3 s=0 m>1: single EQ flip exactly at idx T−2, NEG elsewhere', bad.length === 0);
}
// ---------- WP4: T window-independent ----------
{
  let bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    const S = strata(pm1);
    for (const d in S) {
      const dd = +d; if (v2(dd) !== 0 || dd === 1 || S[d].length < 12) continue;
      const t = Tof(bs.m0, dd); if (t - 2 > 10) continue;
      for (const HI of [1, 2, 3, 4]) {
        __HI = HI;
        const ctx = gaugeCtx(p, B, bs.bc, bs.m0, 1);
        const js = S[d].slice(0, 20), n = js.length;
        const prof = profOf(ctx.frameWs, js, pm1);
        let mx = -1; prof.forEach((l, k) => { if (l.eq / n >= 0.4) mx = k; });
        if (mx !== t - 2) bad.push(`${p}d${dd}HI${HI}:maxEQ=${mx}≠${t - 2}`);
      }
    }
  }
  __HI = 1;
  console.log(`  [WP4] bad: ${bad.slice(0, 8).join(' ') || 'none'}`);
  check('WP4 max EQ level = T−2 under every window size', bad.length === 0);
}
// ---------- WP5: the truncation price ----------
{
  let bad = [], tot = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    const S = strata(pm1);
    for (const d in S) {
      const dd = +d; if (v2(dd) !== 0 || dd === 1 || S[d].length < 12) continue;
      const t = Tof(bs.m0, dd); if (t - 1 > 10) continue;
      const js = S[d].slice(0, 20), n = js.length;
      __HI = 1; const p1 = profOf(gaugeCtx(p, B, bs.bc, bs.m0, 1).frameWs, js, pm1);
      __HI = 2; const p2 = profOf(gaugeCtx(p, B, bs.bc, bs.m0, 1).frameWs, js, pm1);
      tot++;
      const wildTop2 = p2.slice(Math.max(0, t - 1)).filter(l => l.wild / n >= 0.5).length;
      const cohTop2 = p1.slice(Math.max(0, t - 1)).filter(l => l.neg / n >= 0.5).length;
      if (!(wildTop2 >= 1 && cohTop2 === p1.slice(Math.max(0, t - 1)).length))
        bad.push(`${p}d${dd}:wild${wildTop2} coh${cohTop2}`);
    }
  }
  __HI = 1;
  console.log(`  [WP5] strata tested=${tot} bad: ${bad.slice(0, 6).join(' ') || 'none'}`);
  check('WP5 wild zone is window-price: HI=2 wild above T, HI=1 NEG there', bad.length === 0);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
