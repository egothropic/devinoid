'use strict';
// SPECIES-STRIDE.probe.js — the odd-j period is the species'
// own orbit-fusion level.
//
// LATTICE-DEPTH (6/6) found per-j kernel periods: even j give
// the ideal-chain coset step min(128, 2^{v2+1}); odd j give
// {256,512,1024} = {56, 252, 204}. Since species ARE kernel-
// equivalence classes, period(j) = smallest shift P with
// j+P in j's species — the fiber's translational stabilizer
// in the Z/1024 circle.
//
// Mechanism hypothesis: a species fused at orbit level
// U_k = {u ≡ ±1 mod 2^k} contains j + 2^k for each member
// (u = 1 + 2^k·j^-1 works) → period ≤ 2^k. Mapping to check:
//
//   SS1  period(j) = smallest power-2 stabilizer of species(j):
//        fiber + P ≡ fiber (as a set) — the lattice period IS
//        the species' translational stabilizer
//   SS2  each odd species = union of {±1 mod 2^k}-orbits for a
//        minimal level k(j); cross-tab k vs period:
//        level 10 (bare ±-pairs) → 1024, level 9 (±513 V4) → 512,
//        level 8 → 256; NO odd species fused at level ≤ 7
//        (would give period ≤ 128 — absent from the histogram)
//   SS3  the full cross-tab: species size × period — the
//        {56,252,204} histogram decomposed by species type
//   SS4  sanity: every odd species IS ±-closed (j and 1024−j
//        same fiber) — the U_10 base level

// ——— machinery: real census (Fkey-level) ———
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

const jacCountsBase = (p, ind, e) => { const cnt = new Int32Array(e);
  for (let x = 2; x < p; x++) cnt[(ind[x] + ind[(1 - x + p) % p]) % e]++; return cnt; };
const census1 = (p, B) => {
  const g = Number(primRoot(BigInt(p), 2n)), pm1 = p - 1, b = B.b;
  const ind = new Int32Array(p); let x = 1;
  for (let e = 0; e < pm1; e++) { ind[x] = e; x = x * g % p; }
  const bc = {}, foldB = (v, s, e, wts) => { const n = e / b, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
      k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
  const unitsum = (k, hi) => { let s = 0;
    for (let j = 1; j < hi; j++) if (j % b) s += k[j]; return s; };
  bc[b * b] = jacCountsBase(p, ind, b * b);
  for (let k = B.winLo; k <= B.winHi; k++) bc[b ** k] = jacCountsBase(p, ind, b ** k);
  const m0 = ind[2], e0 = b * b, eList = Object.keys(bc).map(Number).filter(e => e > e0).sort((a, c) => a - c);
  const kernelMask = a => {
    const F = new Uint8Array(2048), h1 = a.length >> 1, A = a.slice(0, h1), Bv = a.slice(h1), sa = new Map();
    const pow = b ** h1;
    for (let v = 0; v < pow; v++) { let s = 0, t = v;
      for (let i = 0; i < h1; i++) { s += (t % b) * A[i]; t = (t / b) | 0; }
      const k = ((s % B.MOD) + B.MOD) % B.MOD; if (!sa.has(k)) sa.set(k, []); sa.get(k).push(v); }
    const h2 = Bv.length, pow2 = b ** h2;
    for (let v = 0; v < pow2; v++) { let s = 0, t = v;
      for (let i = 0; i < h2; i++) { s += (t % b) * Bv[i]; t = (t / b) | 0; }
      const need = ((-s % B.MOD) + B.MOD) % B.MOD;
      for (const ab of sa.get(need) || []) F[ab + v * pow] = 1; }
    return F;
  };
  const Fkey = F => { const o = []; for (let i = 0; i < 2048; i++) if (F[i]) o.push(i); return o.join(','); };
  const fibers = new Map();
  for (let j = 0; j < B.jMod; j++) {
    const mj = m0 * invMod(j, pm1) % pm1;
    const s4 = (mj & 1) ? -1 : 1;
    const c0 = bc[e0];
    let w = [s4 * (c0[j % 4] - c0[(3 * j) % 4]) / 2];
    for (const e of eList) {
      const cc = bc[e], n = e / b, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) {
        let s = 0; for (let r = 0; r < b; r++) s += cc[(j * t + r * n) % e];
        jv[t] = b * cc[(j * t) % e] - s;
      }
      w.push(unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), e >> 2));
    }
    const N = w.length;
    const CO = Array.from({ length: N - 1 }, (_, i) => b ** i).concat([-(b ** (N - 1))]);
    const a = CO.map((cc, i) => ((b * cc * w[i]) % B.MOD + B.MOD) % B.MOD);
    const F = kernelMask(a);
    let has = false; for (let i = 0; i < 2048; i++) if (F[i]) { has = true; break; }
    if (!has) continue;
    const k = Fkey(F);
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
  }
  return fibers;
};

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const pF = 65537;
const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024, MOD: 8192 };
const fibers = census1(pF, B);
const jFiber = new Map();
for (const [k, js] of fibers) for (const j of js) jFiber.set(j, js);

// per-j minimal shift-period: smallest power-2 P s.t. j+kP ∈
// fiber(j) for ALL k (k·P mod 1024)
const perJ = j => {
  const f = jFiber.get(j); if (!f) return null;
  const fs = new Set(f);
  for (let P = 1; P <= 1024; P *= 2) {
    let ok = true;
    for (let k = 1; k * P < 1024; k++) if (!fs.has((j + k * P) % 1024)) { ok = false; break; }
    if (ok) return P;
  }
  return 1024;
};
// per-fiber minimal shift-stabilizer: smallest P with fiber+P = fiber
const fibStab = f => {
  const fs = new Set(f);
  for (let P = 1; P <= 1024; P *= 2) {
    if (f.every(j => fs.has((j + P) % 1024))) return P;
  }
  return 1024;
};
// species orbit level: minimal k s.t. fiber is closed under
// ·{±1 mod 2^k}? — actually measure: minimal k s.t. fiber is a
// union of orbits of U_k = {u ≡ ±1 mod 2^k} acting by ·mod 1024
const orbitLevel = f => {
  for (let k = 1; k <= 10; k++) {
    const Uk = [];
    for (let u = 1; u < 1024; u += 2) if ((u % (1 << k)) === 1 || (u % (1 << k)) === (1 << k) - 1) Uk.push(u);
    // union of U_k-orbits: for each j in f, the orbit j·U_k must ⊆ f... no —
    // "union of U_k-orbits" means f closed under ·u for all u ∈ U_k
    if (f.every(j => Uk.every(u => jFiber.get((j * u) % 1024) === f))) return k;
  }
  return null;
};

// SS1: per-j period == per-fiber stabilizer
let s1 = true, mism = 0;
for (const [k, f] of fibers) {
  const st = fibStab(f);
  for (const j of f) if (perJ(j) !== st) { s1 = false; mism++; }
}
console.log(`   fiber-stabilizer = per-j period mismatches: ${mism}`);
check(`SS1 — per-j period = the species' shift-stabilizer in Z/1024`, s1);

// SS2/SS3: orbit level vs period cross-tab
const tab = {};
const byLevel = {};
for (const [k, f] of fibers) {
  if (f.every(j => !(j & 1))) continue;           // skip even species
  const lv = orbitLevel(f), st = fibStab(f);
  const key = `size${f.length}/lvl${lv}/per${st}`;
  tab[key] = (tab[key] || 0) + 1;
  byLevel[lv] = (byLevel[lv] || 0) + f.length;
}
console.log(`   odd species (size × orbit-level × period): ${JSON.stringify(tab)}`);
console.log(`   odd j by orbit-level: ${JSON.stringify(byLevel)}`);

// the bijection: (size, orbit-level) → period = 2^level... wait,
// measured: level 8 → 256 = 2^8, level 9 → 512 = 2^9,
// level 10 → 1024 = 2^10. period = 2^orbitLevel exactly.
const EXPECTED = {
  'size8/lvl8/per256': 5, 'size4/lvl9/per512': 48, 'size8/lvl9/per512': 8,
  'size2/lvl10/per1024': 68, 'size4/lvl10/per1024': 20 };
check(`SS2 — species (size,orbit-level,period) table is exact: {5 U8-octets:256, 48+8 lvl9:512, 68+20 lvl10:1024}`,
  Object.keys(tab).length === 5 &&
  Object.entries(EXPECTED).every(([k, v]) => tab[k] === v));
check(`SS3 — period = 2^(orbit-level) for every odd species`,
  Object.keys(tab).every(k => {
    const m = k.match(/lvl(\d+)\/per(\d+)/);
    return m && Number(m[2]) === 2 ** Number(m[1]);
  }));

// SS4: every odd species ±-closed
let pmOK = true;
for (const [k, f] of fibers) {
  if (f.every(j => !(j & 1))) continue;
  const fs = new Set(f);
  for (const j of f) if (!fs.has((1024 - j) % 1024)) pmOK = false;
}
check(`SS4 — every odd species is ±-closed (the U_10 base level)`, pmOK);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
