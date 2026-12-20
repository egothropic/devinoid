'use strict';
// TRANSITION-MODULUS.probe.js — is e* = 2^T (T = 3+v₂(m0)+v₂(m−1)) a
// physical modulus, or an instrument artifact? Sparse-grid b=2 folds:
// probe only e ∈ {4^k} or e ∈ {2·4^k} at the full odd window.
//
// Prediction (razor): the EQ flip on s=0 m>1 strata is visible IFF
// e* is a probed modulus. Off-grid → NEG-total. No leakage to neighbors.
//
//   TM1  even grid {4^k}:  T₂-even → EQ at exactly e*, T₂-odd → NEG-total
//   TM2  odd grid {2·4^k}: T₂-odd → EQ at exactly e*, T₂-even → NEG-total
//   TM3  no leakage: EQ-dominance occurs only at e = e*, any grid
//   TM4  even strata stay EQ-total under sparse grids (blind channel)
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
const buildBase = (p, g, B) => {
  const ind = new Int32Array(p); let x = 1;
  for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * g % p; }
  const bc = {}, b = B.b;
  bc[b * b] = jacCountsBase(p, ind, b * b);
  for (let k = B.winLo; k <= B.winHi; k++) bc[b ** k] = jacCountsBase(p, ind, b ** k);
  return { bc, m0: ind[2] };
};


const frameWsG = (p, bc, m0, c, eList, hi) => {
  const pm1 = p - 1, b = 2;
  const jacCountsC = (base, e, cm) => { const out = new Int32Array(e);
    for (let i = 0; i < e; i++) out[i] = base[(cm * i) % e]; return out; };
  const foldB = (v, s, e, wts) => { const n = e / b, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
      k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
  const unitsum = (k, hi) => { let s = 0;
    for (let j = 1; j < hi; j++) if (j % b) s += k[j]; return s; };
  const ces = {};
  for (const e of eList) ces[e] = jacCountsC(bc[e], e, c);
  return j => {
    const mj = m0 * invMod(j, pm1) % pm1;
    const w = [];
    for (const e of eList) {
      const cc = ces[e], n = e / b, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) {
        let s = 0; for (let r = 0; r < b; r++) s += cc[(j * t + r * n) % e];
        jv[t] = b * cc[(j * t) % e] - s;
      }
      w.push(unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), hi(e)));
    }
    return w;
  };
};
let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };
const relK = (a, b) => { if ((Math.abs(a)<1e-9&&Math.abs(b)<1e-9)||Math.abs(a-b)<1e-9) return 'eq';
  if (Math.abs(a+b)<1e-9) return 'neg'; return 'wild'; };
const B2 = { b: 2, winLo: 3, winHi: 12, MOD: 8192 };
const FRAMES = [65537, 12289, 114689, 147457, 61441, 86017];
const GRIDS = { even: [16, 64, 256, 1024, 4096], odd: [32, 128, 512, 2048] };
const strataS0 = (pm1, S) => Object.keys(S).map(Number).filter(d => v2(d) === 0 && d > 1 && S[d].length >= 8);
const strataEven = (pm1, S) => Object.keys(S).map(Number).filter(d => v2(d) >= 1 && S[d].length >= 8);
const profile = (Wat, js, pm1, L) => {
  const prof = Array.from({ length: L }, () => ({ neg: 0, eq: 0, wild: 0 }));
  for (const j of js) { const w1 = Wat(j), w2 = Wat(pm1 - j);
    for (let k = 0; k < L; k++) prof[k][relK(w1[k], w2[k])]++; }
  return prof;
};
const Tof = (m0, d) => 3 + v2(m0) + v2((d >> v2(d)) - 1);

// TM1+TM2: grid visibility law
{
  const bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B2);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const [gname, eList] of Object.entries(GRIDS)) {
      const Wat = frameWsG(p, bs.bc, bs.m0, 1, eList, e => e >> 1);
      for (const d of strataS0(pm1, S)) {
        const t = Tof(bs.m0, d), eS = 2 ** t;
        if (eS > 4096) continue;
        const onGrid = eList.includes(eS);
        const js = S[d].slice(0, 30), n = js.length;
        const prof = profile(Wat, js, pm1, eList.length);
        const eqIdx = prof.map((l, k) => l.eq / n >= 0.5 ? k : -1).filter(k => k >= 0);
        const negMin = Math.min(...prof.map(l => l.neg / n));
        if (onGrid) {
          const want = [eList.indexOf(eS)];
          if (!(eqIdx.length === 1 && eqIdx[0] === want[0])) bad.push(`${p}d${d}@${gname}:eqIdx=${eqIdx}≠${want}`);
        } else if (negMin < 0.85) bad.push(`${p}d${d}@${gname}:off-grid negMin=${negMin.toFixed(2)}`);
      }
    }
  }
  console.log(`  [TM1/2] bad: ${bad.slice(0, 8).join(' ') || 'none'}`);
  check('TM1/TM2 flip visible iff e* on the probed grid (both parities)', bad.length === 0);
}
// TM3: no leakage — EQ-dominance only at e*
{
  let leaks = 0, tot = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B2);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const eList of Object.values(GRIDS)) {
      const Wat = frameWsG(p, bs.bc, bs.m0, 1, eList, e => e >> 1);
      for (const d of strataS0(pm1, S)) {
        const eS = 2 ** Tof(bs.m0, d); if (eS > 4096) continue;
        const js = S[d].slice(0, 30), n = js.length;
        const prof = profile(Wat, js, pm1, eList.length);
        tot += eList.length;
        prof.forEach((l, k) => { if (l.eq / n >= 0.5 && eList[k] !== eS) leaks++; });
      }
    }
  }
  console.log(`  [TM3] levels tested=${tot} off-e* EQ leaks=${leaks}`);
  check('TM3 zero EQ leakage off e*', leaks === 0);
}
// TM4: even strata EQ-total under sparse grids
{
  let worst = 1, bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B2);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const eList of Object.values(GRIDS)) {
      const Wat = frameWsG(p, bs.bc, bs.m0, 1, eList, e => e >> 1);
      for (const d of strataEven(pm1, S)) {
        const js = S[d].slice(0, 20), n = js.length;
        const prof = profile(Wat, js, pm1, eList.length);
        const mn = Math.min(...prof.map(l => l.eq / n));
        worst = Math.min(worst, mn);
        if (mn < 0.85) bad.push(`${p}d${d}:${mn.toFixed(2)}`);
      }
    }
  }
  console.log(`  [TM4] worst even-stratum min EQ = ${worst.toFixed(3)} bad: ${bad.slice(0, 6).join(' ') || 'none'}`);
  check('TM4 even ideal chain stays EQ-total under sparse grids', bad.length === 0);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
