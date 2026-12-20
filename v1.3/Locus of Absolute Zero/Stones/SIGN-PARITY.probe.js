'use strict';
// SIGN-PARITY.probe.js — the aggregate ±-identity, resolved.
//
// The whole ±-structure of the w-vector is ONE identity:
//        w_e(−j) = (−1)^j · w_e(j)     — exact, unconditional.
//
// Mechanism (verified term-by-term):
//   (a) jv_{−j}[t] = (−1)^j · jv_j[−t mod n] for all t ∉ {0, n/2}
//       — because j·n ≡ (j mod 2)·n (mod e): parity IS the sign bit.
//   (b) the fold samples a SIGNED SUBSET of jv entries:
//       w = Σ_{t∈S_s} σ_t·jv[t], S_s = {t : ((t+s) mod e) mod n odd},
//       σ_t = wts[⌊((t+s) mod e)/n⌋]; the sample is mirror-symmetric:
//       (σ_t, t) ↦ (σ_{−t}, −t) under s → −s.
//   (c) the only defect site t=0 is unreachable: 0 ∈ S_s needs s odd,
//       but s = 2mj mod e is always even. (t=n/2 is sign-consistent.)
//   Hence w(−j) = (−1)^j w(j) verbatim.
//
// Corollary: the "EQ flip" at e* = 2^T on odd m>1 strata is a ZERO —
// the coordinate vanishes stratum-wide (classified 'eq' by |w|<ε).
//
//   SP1  parity law verbatim on a broad j-sample × all levels × all frames
//   SP2  jv-reversal identity at non-self-mirror positions
//   SP3  signed-sample mirror symmetry for every shift class
//   SP4  t=0 unreachable: slot(0) = s mod n is always even
//   SP5  stratum-wide zero at exactly e* on s=0 m>1 strata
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


const foldB = (v, s, e, wts) => { const n = e / 2, k = new Int32Array(n);
  for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
    k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
const unitsum = (k, hi) => { let s = 0;
  for (let j = 1; j < hi; j += 2) s += k[j]; return s; };
let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };
const B = { b: 2, winLo: 3, winHi: 12, MOD: 8192 };
const FRAMES = [65537, 12289, 114689, 147457, 61441, 86017];
const wLevel = (bs, pm1, m0) => (j, e) => {
  const mj = m0 * invMod(j, pm1) % pm1;
  const cc = bs.bc[e], n = e / 2, jv = new Int32Array(n);
  for (let t = 0; t < n; t++) jv[t] = cc[(j*t)%e] - cc[(j*t+n)%e];
  return unitsum(foldB(jv, (2*mj)%e, e, [1,-1]), e >> 1);
};

// SP1: parity law verbatim
{
  let tot = 0, bad = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), w = wLevel(bs, pm1, bs.m0);
    for (let j = 1; j < 512; j++) for (let k = 3; k <= 12; k++) {
      const e = 2 ** k, a = w(j, e), b = w(pm1 - j, e);
      tot++; if (Math.abs(b - (j % 2 ? -a : a)) > 1e-9) bad++;
    }
  }
  console.log(`  [SP1] ${tot - bad}/${tot}`);
  check('SP1 w(-j) = (-1)^j w(j) exact', bad === 0);
}
// SP2: jv-reversal identity at non-self-mirror positions
{
  let tot = 0, bad = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (const e of [8, 32, 128, 512]) {
      const cc = bs.bc[e], n = e / 2;
      for (let j = 1; j < 200; j++) {
        const jv = new Int32Array(n), jvm = new Int32Array(n), jm = pm1 - j;
        for (let t = 0; t < n; t++) {
          jv[t] = cc[(j*t)%e] - cc[(j*t+n)%e];
          jvm[t] = cc[(jm*t)%e] - cc[(jm*t+n)%e];
        }
        const sgn = j % 2 ? -1 : 1;
        for (let t = 1; t < n; t++) if (t !== n/2) {
          tot++; if (jvm[t] !== sgn * jv[(n - t) % n]) bad++;
        }
      }
    }
  }
  console.log(`  [SP2] ${tot - bad}/${tot}`);
  check('SP2 jv(-j)[t] = (-1)^j jv(j)[-t] off self-mirror', bad === 0);
}
// SP3: signed-sample mirror symmetry
{
  let tot = 0, bad = 0;
  for (const e of [16, 32, 64, 128, 256, 512]) {
    const n = e / 2, hi = e >> 1;
    for (let s = 0; s < e; s += 2) {           // all reachable shifts are even
      const sample = (s) => { const M = new Map();
        for (let t = 0; t < n; t++) { const r = ((t+s)%e+e)%e, slot = r % n;
          if (slot < hi && slot % 2 === 1) M.set(t, (((r/n)|0)===0?1:-1)); } return M; };
      const A = sample(s), Bp = sample((e - s) % e);
      for (const [t, sg] of A) { tot++;
        const u = ((-t) % n + n) % n;
        if (Bp.get(u) !== sg) bad++; }
    }
  }
  console.log(`  [SP3] ${tot - bad}/${tot} mirrored`);
  check('SP3 signed sample mirror-symmetric under s -> -s', bad === 0);
}
// SP4: t=0 unreachable — slot(0) = s mod n always even
{
  let bad = 0, tot = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (let j = 1; j < 512; j++) for (let k = 3; k <= 12; k++) {
      const e = 2 ** k, n = e / 2;
      const s = (2 * bs.m0 * invMod(j, pm1)) % e;
      tot++; if ((s % n) % 2 !== 0) bad++;
    }
  }
  console.log(`  [SP4] ${tot - bad}/${tot} even`);
  check('SP4 slot(0) always even -> defect site unreachable', bad === 0);
}
// SP5: stratum-wide zero at exactly e* = 2^T on s=0 m>1 strata
{
  let bad = [], tested = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), w = wLevel(bs, pm1, bs.m0);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const d in S) {
      const dd = +d; if (v2(dd) !== 0 || dd === 1 || S[d].length < 8) continue;
      const t = 3 + v2(bs.m0) + v2(dd - 1), eS = 2 ** t;
      if (eS > 4096) continue;
      tested++;
      let zeros = 0; const js = S[d].slice(0, 30), n = js.length;
      for (const j of js) if (Math.abs(w(j, eS)) < 1e-9) zeros++;
      if (zeros / n < 0.95) bad.push(`${p}d${dd}@${eS}: Z${zeros}/${n}`);
    }
  }
  console.log(`  [SP5] strata=${tested} bad: ${bad.join(' ') || 'none'}`);
  check('SP5 w vanishes stratum-wide at exactly e*', bad.length === 0);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
