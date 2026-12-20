'use strict';
// WINDOW-CYCLE.probe.js — is the mod-1024 in covariance a
// window artifact or a lattice period?
//
// GAUGE-CYCLE (6/6): at the Fermat frame the census is
// gauge-COVARIANT — K_c(j) = K_1(c·j mod 1024) under all 2048
// gauge classes, stabilizer {±1 mod 1024}; covariance fails at
// q > 1. This probe pushes the instrument settings:
//
//   WC1  window periodicity: K_1(j) = K_1(j + 1024)? — is the
//        jMod window a FUNDAMENTAL DOMAIN of a Z/1024 circle?
//   WC2  covariance at jMod = 2048: K_c(j) = K_1(c·j mod 2048)?
//   WC3  stabilizer shrinks to {±1 mod 2048} at the wider window
//   WC4  deeper windows winHi = 14 (e <= 16384): the gauge space
//        grows to c mod 16384 (8192 classes) — covariance still?
//   WC5  deeper kernel keyPow = 14 — covariance still?
//   WC6  more q > 1 frames — covariance still fails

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
  const Fkey = F => { const o = []; for (let i = 0; i < W; i++) if (F[i]) o.push(i); return o.join(','); };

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
  const keyOf = j => { const r = kernelMask(aOf(j)); return r.n ? Fkey(r.F) : null; };
  return { sigOf, keyOf };
};
const buildBase = (p, g, B) => {
  const ind = new Int32Array(p); let x = 1;
  for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * g % p; }
  const bc = {}, b = B.b;
  bc[b * b] = jacCountsBase(p, ind, b * b);
  for (let k = B.winLo; k <= B.winHi; k++) bc[b ** k] = jacCountsBase(p, ind, b ** k);
  return { bc, m0: ind[2] };
};
const allSigs = (p, B, bc, m0, jMod) => {
  const { sigOf } = gaugeCtx(p, B, bc, m0, 1);
  const s = new Array(jMod);
  for (let j = 0; j < jMod; j++) s[j] = sigOf(j);
  return s;
};

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const pF = 65537, gF = Number(primRoot(BigInt(pF), 2n));
const PROBE = []; for (let j = 0; j < 32; j++) PROBE.push(j);

// ——— WC1: is the window a fundamental domain? K(j) = K(j+1024)? ———
{
  const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 2048, MOD: 8192 };
  const bs = buildBase(pF, gF, B);
  const s = allSigs(pF, B, bs.bc, bs.m0, 2048);
  let same = true, both = 0, one = 0;
  for (let j = 0; j < 1024; j++) {
    if (s[j] === s[j + 1024]) { if (s[j] !== null) both++; }
    else { same = false; one++; }
  }
  console.log(`   j vs j+1024: identical kernels ${both}, differing ${one}`);
  check(`WC1 — kernel lattice is 1024-periodic in j (the window is a Z/1024 circle)`, same);

  // WC2: covariance on the wider window — K_c(j) = K_1(c·j mod 2048)
  let cov = 0, tot = 0;
  for (let c = 1; c < 4096; c += 32) {
    const ctx = gaugeCtx(pF, B, bs.bc, bs.m0, c); tot++;
    if (PROBE.every(j => ctx.sigOf(j) === s[(c * j) % 2048])) cov++;
  }
  console.log(`   jMod=2048: covariant-screen pass ${cov}/${tot} sampled gauges`);
  check(`WC2 — covariance at jMod=2048: K_c(j) = K_1(c·j mod 2048)`, cov === tot);
}

// ——— WC3: stabilizer at jMod=2048 — tracks the true period ———
{
  const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 2048, MOD: 8192 };
  const bs = buildBase(pF, gF, B);
  const s = allSigs(pF, B, bs.bc, bs.m0, 2048);
  const stab = [];
  for (let c = 1; c < 4096; c += 2) {
    const ctx = gaugeCtx(pF, B, bs.bc, bs.m0, c);
    if (PROBE.every(j => ctx.sigOf(j) === s[j])) stab.push(c);
  }
  const expected = [1, 1023, 1025, 2047, 2049, 3071, 3073, 4095];
  console.log(`   jMod=2048 stabilizer (screen): ${stab.join(',')}`);
  check(`WC3 — stabilizer = {±1 mod 1024} even at jMod=2048 — it tracks the lattice PERIOD, not the window`,
    JSON.stringify(stab.sort((a, b) => a - b)) === JSON.stringify(expected));
}

// ——— WC4: deeper Jacobi windows — gauge space grows to c mod 16384 ———
{
  const B = { b: 2, winLo: 3, winHi: 14, keyPow: 13, jMod: 1024, MOD: 8192 };
  const bs = buildBase(pF, gF, B);
  const s = allSigs(pF, B, bs.bc, bs.m0, 1024);
  let cov = 0, tot = 0, stab = 0;
  for (let i = 0; i < 256; i++) {
    const c = 2 * ((i * 509) % 8192) + 1;       // spread odd residues across U(16384)
    const ctx = gaugeCtx(pF, B, bs.bc, bs.m0, c); tot++;
    if (PROBE.every(j => ctx.sigOf(j) === s[(c * j) % 1024])) cov++;
    if (PROBE.every(j => ctx.sigOf(j) === s[j])) stab++;
  }
  console.log(`   winHi=14 (gauge space mod 16384): covariant ${cov}/${tot}, partition-fixed ${stab}/${tot}`);
  check(`WC4 — covariance survives deeper windows (winHi=14, 8192-class gauge space)`, cov === tot);
}

// ——— WC5: deeper kernel resolution — keyPow=14 REFINES ———
// measured: 205 species (not 156); covariant = {c mod 2048 ∈
// {1,1023}} (4 classes); stabilizer = {±1 mod 2048} (4 classes).
{
  const B = { b: 2, winLo: 3, winHi: 12, keyPow: 14, jMod: 1024, MOD: 16384 };
  const bs = buildBase(pF, gF, B);
  const s = new Array(1024);
  { const ctx = gaugeCtx(pF, B, bs.bc, bs.m0, 1);
    for (let j = 0; j < 1024; j++) s[j] = ctx.sigOf(j); }
  const realCov = [], realStab = [];
  for (let c = 1; c < 4096; c += 2) {
    const ctx = gaugeCtx(pF, B, bs.bc, bs.m0, c);
    let cov = true, stab = true;
    for (let j = 0; j < 1024; j++) {
      const kc = ctx.sigOf(j);
      if (kc !== s[(c * j) % 1024]) cov = false;
      if (kc !== s[j]) stab = false;
      if (!cov && !stab) break;
    }
    if (cov) realCov.push(c); if (stab) realStab.push(c);
  }
  const nSp = new Set(s.filter(x => x !== null)).size;
  console.log(`   keyPow=14: ${nSp} species; covariant c = ${realCov.join(',')}; stabilizer = ${realStab.join(',')}`);
  check(`WC5 — keyPow=14 refines: 205 species; covariant {c mod 2048 ∈ {1,1023}}; stabilizer {±1 mod 2048}`,
    nSp === 205 && JSON.stringify(realCov) === '[1,1023,2049,3071]' &&
    JSON.stringify(realStab) === '[1,2047,2049,4095]');
}

// ——— WC6: the converse — covariance fails at more q>1 frames ———
// (screen on WINDOW-SPREAD probes — the low-j region at q>1 is
// kernel-degenerate and produces false screen-passes; every
// screen-pass is then verified on the full 1024-j window.)
{
  const FRAMES = [];
  for (const a of [12, 13, 14, 15]) {
    let got = 0;
    for (let q = 3n; q <= 61n && got < 2; q += 2n) {
      const p = q * (2n ** BigInt(a)) + 1n;
      if (isPrime(p)) { FRAMES.push(Number(p)); got++; }
    }
  }
  console.log(`   q>1 frames sampled: ${FRAMES.join(', ')}`);
  const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024, MOD: 8192 };
  const WIDE = []; for (let k = 0; k < 30; k++) WIDE.push((17 + 34 * k) % 1024);
  let allFail = true;
  for (const pD of FRAMES) {
    const gD = Number(primRoot(BigInt(pD), 2n));
    const bs = buildBase(pD, gD, B);
    const s = allSigs(pD, B, bs.bc, bs.m0, 1024);
    let screened = 0, real = 0;
    for (let c = 3; c < 4096; c += 256) {
      const ctx = gaugeCtx(pD, B, bs.bc, bs.m0, c);
      if (!WIDE.every(j => ctx.sigOf(j) === s[(c * j) % 1024])) continue;
      screened++;
      if (s.every((_, j) => ctx.sigOf(j) === s[(c * j) % 1024])) real++;
    }
    console.log(`   p=${pD}: screen-pass ${screened}/16, FULL-j verified covariant ${real}`);
    if (real > 0) allFail = false;
  }
  check(`WC6 — covariance fails at every sampled q>1 frame on full-window verification`, allFail);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
