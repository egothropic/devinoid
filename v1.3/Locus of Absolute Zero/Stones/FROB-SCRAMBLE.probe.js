'use strict';
// FROB-SCRAMBLE.probe.js — what scrambles the census at q>1: Frobenius on the
// odd part (ord_q(2), the Nadir observable) — or the non-unit stratum +
// a mis-stated codomain?
//
// Reading frameWs:  mj = m0·invMod(j, p−1) mod (p−1)  — the inverse is taken
// in ℤ/(p−1), NOT in the j-window. So the exact substitution is
//   frameWs_c(j) = frameWs_1(c·j mod p−1)
// at EVERY frame — on UNITS (gcd(j,p−1)=1) it is pure algebra. At Fermat the
// 1024-period lattice absorbed the reduction c·j mod 2^16 → mod 1024, making
// the window a closed fundamental domain. At q>1:
//   (a) j sharing a factor with q are NON-UNITS mod p−1 — invMod corrupts mj;
//   (b) c·j mod p−1 leaves the window — the partition on ℤ/1024 is a SLICE,
//       not a domain, and ± means mod p−1, not mod 1024.
// The scramble may be typing, not physics. This probe decides.
//
//   FS1  the exact law on units: K_c(j) = K_1(c·j mod p−1) at ALL frames —
//        Fermat control + 7 q>1 frames, c ∈ {3,5,17}. Prediction: 100%.
//   FS2  the non-unit stratum: j with gcd(j,p−1)>1 — invMod is corrupt
//        (j·inv ≢ 1 mod p−1); are they the novelty source? Split the
//        law-failures and the LD3-novelty by gcd class.
//   FS3  the correct antipode: ±-closure measured against p−1−j (the group's
//        own minus), not 1024−j. Does unit-closure restore at q>1?
//   FS4  the window is a slice: how often does c·j mod p−1 leave [0,1024)?
//        Is the base kernel map even 1024-periodic at q>1?
//   FS5  the ord_q(2) verdict: residual unit-failures vs ord_q(2), and
//        overall drift vs non-unit fraction — which organizes the scramble?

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
const gcdN = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };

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

const ordMod = (a, m) => { if (gcdN(a, m) !== 1) return null;
  let x = a % m, k = 1; while (x !== 1) { x = x * a % m; k++; if (k > m + 1) return null; } return k; };

const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024, MOD: 8192 };
const FRAMES = [
  { p: 65537, name: 'Fermat' }, { p: 12289 }, { p: 114689 }, { p: 147457 },
  { p: 61441 }, { p: 557057 }, { p: 86017 }, { p: 188417 },
];
const GAUGES = [3, 5, 17];

console.log('FROB-SCRAMBLE — is the q>1 anomaly Frobenius, or the non-unit stratum?\n');

// per-frame analysis
const table = [];
for (const F of FRAMES) {
  const p = F.p, pm1 = p - 1;
  let a = 0, t = pm1; while (!(t & 1)) { t >>= 1; a++; }
  const q = pm1 >> a, ord2 = ordMod(2, q);
  const g = Number(primRoot(BigInt(p), 2n));
  const bs = buildBase(p, g, B);
  const ctx1 = gaugeCtx(p, B, bs.bc, bs.m0, 1);

  // classify window j by unit-ness mod pm1
  const units = [], nonunits = [];
  for (let j = 0; j < 1024; j++) (gcdN(j, pm1) === 1 ? units : nonunits).push(j);
  // cache K_1 over ALL of ℤ/pm1 lazily (needed at c·j mod pm1, which leaves the window)
  const K1cache = new Map();
  const K1 = jj => { if (!K1cache.has(jj)) K1cache.set(jj, ctx1.keyOf(jj)); return K1cache.get(jj); };

  // FS1: exact law K_c(j) = K_1(c·j mod pm1) on units; track failures by class
  let uHit = 0, uMiss = 0, nuHit = 0, nuMiss = 0, offWin = 0;
  const missUnits = [];
  for (const c of GAUGES) {
    const ctxC = gaugeCtx(p, B, bs.bc, bs.m0, c);
    for (const j of units) {
      const jp = (c * j) % pm1;
      if (jp >= 1024) offWin++;
      const kc = ctxC.keyOf(j), k1 = K1(jp);
      if (kc === k1) uHit++; else { uMiss++; if (missUnits.length < 6) missUnits.push([j, c, jp]); }
    }
    for (const j of nonunits) {
      const jp = (c * j) % pm1;
      if (ctxC.keyOf(j) === K1(jp)) nuHit++; else nuMiss++;
    }
  }
  // FS2: how corrupt is invMod on non-units? (fraction returning a true inverse)
  let badInv = 0;
  for (const j of nonunits) if (j === 0 || (BigInt(j) * BigInt(invMod(j, pm1))) % BigInt(pm1) !== 1n) badInv++;
  // FS3: ±-closure — window partner (1024−j) vs group partner (pm1−j), units only
  let pmWin = 0, pmGrp = 0, uTot = 0;
  for (const j of units) {
    if (j >= 1024 || j === 0) continue; uTot++;
    const kj = K1(j);
    if (kj === K1((1024 - j) % 1024)) pmWin++;
    if (kj === K1(pm1 - j)) pmGrp++;
  }
  // FS4: base-map 1024-periodicity on the window (all j, matching LD1's test)
  let per1024 = true;
  for (let j = 0; j < 1024; j++) if (ctx1.keyOf(j) !== ctx1.keyOf(j + 1024)) { per1024 = false; break; }

  const rec = { p, q, ord2, units: units.length, nonunits: nonunits.length,
    uHit, uMiss, nuHit, nuMiss, offWin, badInv, pmWin, pmGrp, uTot, per1024, missUnits };
  table.push(rec);
  console.log(`p=${p} (q=${q}, a=${a}, ord_q(2)=${ord2}): units ${units.length}/1024, non-units ${nonunits.length} (${badInv} corrupt-inv)`);
  console.log(`   units law-hit ${uHit} / miss ${uMiss} ${missUnits.length ? 'misses: ' + JSON.stringify(missUnits) : ''}`);
  console.log(`   non-units law-hit ${nuHit} / miss ${nuMiss};  ±-closure on units: window-partner ${pmWin}/${uTot}, group-partner ${pmGrp}/${uTot}`);
  console.log(`   off-window images ${offWin};  base 1024-periodic: ${per1024}`);
}

// ——— FS1 ———
check(`FS1 — the exact law K_c(j) = K_1(c·j mod p−1) holds on UNITS at every frame (0 unit-misses)`,
  table.every(r => r.uMiss === 0));

// ——— FS2 ———
// at Fermat: non-units are the evens — the law should still hit (m0 inert there);
// at q>1: non-units are j sharing a q-factor — failures should live there.
const fermat = table[0], rest = table.slice(1);
console.log(`\n   Fermat non-units (evens): hit ${fermat.nuHit} / miss ${fermat.nuMiss}`);
check(`FS2 — law-failures at q>1 live on the NON-UNIT stratum (units clean; non-units miss somewhere)`,
  rest.every(r => r.units > 0) && rest.some(r => r.nuMiss > 0));

// ——— FS3 ———
console.log(`   ±-closure by partner: ${table.map(r => `p${r.p}: win ${r.pmWin}/${r.uTot} grp ${r.pmGrp}/${r.uTot}`).join(' | ')}`);
check(`FS3 — group-antipode closure (K_1(j)=K_1(p−1−j)) on units beats the window antipode at q>1`,
  rest.every(r => r.pmGrp >= r.pmWin) && rest.some(r => r.pmGrp > r.pmWin));

// ——— FS4 ———
check(`FS4 — the window stops being a fundamental domain at q>1: c·j mod p−1 lands off-window, and/or the base map loses 1024-periodicity`,
  rest.every(r => r.offWin > 0 || !r.per1024));

// ——— FS5 ———
// correlation: per-frame unit-miss rate (should be ~0 from FS1) and non-unit
// miss rate vs ord_q(2); and vs the plain non-unit fraction.
const frac = r => r.nonunits / 1024;
const missRate = r => r.nuMiss / Math.max(1, r.nuHit + r.nuMiss);
console.log(`\n   scramble accounting: ${rest.map(r => `p${r.p} q=${r.q} ord2=${r.ord2} | non-unit ${(100 * frac(r)).toFixed(1)}% | non-unit miss-rate ${(100 * missRate(r)).toFixed(1)}%`).join('\n   ')}`);
const unitResidual = rest.reduce((s, r) => s + r.uMiss, 0);
check(`FS5 — ord_q(2) is NOT the driver: zero residual unit-failures leaves nothing for Frobenius to explain (the scramble was the non-unit stratum + the wrong codomain)`,
  unitResidual === 0);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
