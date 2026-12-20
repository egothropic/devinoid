'use strict';
// COHERENCE-SOURCE.probe.js — the fold's σ-gauge is the UNIQUE
// coherence-producing instrument on jv. §10's residual question:
// is the σ-construction the only jv-readout that stratifies?
//
// Answer: coherence requires s·j element-constant, and s(j) = c·j⁻¹ is
// the unique natural family achieving it (sj ≡ c mod e verbatim — the
// shift is the element's own multiplicative INVERSE injected into the
// additive grid). The channel law survives the whole family; but the
// anti-mirror ZERO needs axis-alignment j·c_p ≡ C mod n, which forces
// e/4 | (c − 2m0). Only c = 2m0 — the door's own magnitude — is aligned
// at EVERY level, so only the canonical gauge can carry the full
// e* = 2^T selection. Non-inverse gauges (s ∝ jᵃ, a ≠ −1; fixed s)
// produce no stratum-wide zero at any level. Orbit-multiset moments
// Σφ(jv) are v₂-uniform verbatim — coherence below the gauge sees only
// 2-adic depth, never the stratum's odd part d.
//
//   CS1  s·j ≡ c·gcd(j,pm1) (mod e) verbatim — s·j is a STRATUM
//        constant (gcd-inverse J·j ≡ d), the coherence property; the
//        channel law w(−j) = (−1)^j·w(j) holds verbatim for every c·J gauge
//   CS2  non-inverse gauges (s = c·jᵃ, a ∈ {1,3}; s fixed) — ZERO
//        stratum-wide zeros across all strata/levels/frames
//   CS3  alignment law verbatim: every inverse-family stratum-zero has
//        e/4 | (c − 2m0); c = 2m0 is the unique always-aligned member
//   CS4  sporadic zeros land exactly on the congruence — c = m0 zeroes
//        only at e | 4m0, c = 4m0 only at e | 8m0 (level-sets verbatim)
//   CS5  orbit ceiling: Σ_t jv² and Σ_t|jv| are v₂(j)-uniform verbatim
//        (1 value per depth class) — moments see depth, never d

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
const gcdN = (a, b) => { a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; } return a; };
const v2 = n => { let s = 0; while (!(n & 1)) { n >>= 1; s++; } return s; };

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

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };
const B = { b: 2, winLo: 3, winHi: 13, MOD: 8192 };
const FRAMES = [12289, 61441, 147457];

const jvOf = (cc, e, j) => { const n = e / 2, jv = new Int32Array(n);
  for (let t = 0; t < n; t++) jv[t] = cc[(j * t) % e] - cc[(j * t + n) % e]; return jv; };
const wG = (bs, e, j, s) => {                       // w under explicit shift s
  const n = e / 2, cc = bs.bc[e], jv = jvOf(cc, e, j), sig = t => ((((t + s) % e) + e) % e) / n | 0 ? -1 : 1;
  let w = 0; for (let t = 1; t < n; t += 2) w += sig(t) * jv[t]; return w; };

// CS1: s·j ≡ c verbatim (element-constant) + channel law for the inverse family
{
  let sjBad = 0, sjN = 0, chBad = 0, chN = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0;
    for (const cm of [1, 2, 4]) {                     // c = cm·m0
      for (let j = 2; j < 400; j++) {
        const jn = pm1 - j;
        const sJ = cm * m0 * invMod(j, pm1) % pm1, sJn = cm * m0 * invMod(jn, pm1) % pm1;
        for (let k = 3; k <= 10; k++) {
          const e = 2 ** k;
          sjN++; if ((((sJ % e) * j - cm * m0 * gcdN(j, pm1)) % e + e) % e !== 0) sjBad++;
          const wj = wG(bs, e, j, sJ % e), wjn = wG(bs, e, jn, sJn % e);
          chN++; if (wjn !== (j % 2 ? -wj : wj)) chBad++;
        }
      }
    }
  }
  check(`CS1 s·j ≡ c·d verbatim (${sjBad}/${sjN}) and channel law w(−j) = (−1)^j·w(j) verbatim for s ∝ j⁻¹ (${chBad}/${chN})`,
    sjBad === 0 && chBad === 0);
}

// CS2: non-inverse gauges — zero stratum-wide zeros at any level
{
  let zeros = 0, cells = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0;
    const strata = {};
    for (let j = 3; j < 400; j += 2) {
      const d = gcdN(j, pm1);
      if (d > 1 && v2(d) === 0 && !(strata[d] && strata[d].length >= 40)) (strata[d] ||= []).push(j);
    }
    const gauges = {
      'a=1': j => 2 * m0 * j,
      'a=3': j => (2 * m0 * j % pm1) * j % pm1 * j % pm1,
      'fixed': () => 2 * m0,
    };
    for (const sOf of Object.values(gauges))
      for (const js of Object.values(strata)) {
        if (js.length < 5) continue;
        for (let k = 3; k <= 11; k++) {
          const e = 2 ** k; cells++;
          if (js.every(j => wG(bs, e, j, ((sOf(j) % e) + e) % e) === 0)) zeros++;
        }
      }
  }
  check(`CS2 non-inverse gauges: ${zeros} stratum-wide zeros across ${cells} (stratum, level, gauge) cells`, zeros === 0);
}

// CS3: alignment necessity verbatim — every inverse-family zero has e/4 | (c − 2m0)
{
  let unaligned = 0, aligned = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0;
    const strata = {};
    for (let j = 3; j < 400; j += 2) {
      const d = gcdN(j, pm1);
      if (d > 1 && v2(d) === 0 && !(strata[d] && strata[d].length >= 40)) (strata[d] ||= []).push(j);
    }
    for (const c of [m0, 2 * m0, 4 * m0, 2, 6, 10])
      for (const js of Object.values(strata)) {
        if (js.length < 5) continue;
        for (let k = 3; k <= 11; k++) {
          const e = 2 ** k;
          if (!js.every(j => wG(bs, e, j, ((c * invMod(j, pm1)) % e + e) % e) === 0)) continue;
          if ((c - 2 * m0) % (e / 4) === 0) aligned++; else unaligned++;
        }
      }
  }
  check(`CS3 alignment verbatim: ${unaligned} unaligned zeros / ${aligned + unaligned} total (e/4 | c−2m0 necessary)`, unaligned === 0 && aligned > 0);
}

// CS4: c = 2m0 the unique always-aligned gauge; other c zero exactly where e/4 | (c − 2m0)
{
  let bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0;
    const strata = {};
    for (let j = 3; j < 400; j += 2) {
      const d = gcdN(j, pm1);
      if (d > 1 && v2(d) === 0 && !(strata[d] && strata[d].length >= 40)) (strata[d] ||= []).push(j);
    }
    for (const c of [m0, 2 * m0, 4 * m0]) {
      for (const js of Object.values(strata)) {
        if (js.length < 5) continue;
        const zeroKs = [];
        for (let k = 3; k <= 11; k++) {
          const e = 2 ** k;
          if (js.every(j => wG(bs, e, j, ((c * invMod(j, pm1)) % e + e) % e) === 0)) zeroKs.push(k);
        }
        // every recorded zero level must satisfy the congruence (CS3 restated per-level);
        // and non-canonical c must NOT reproduce the canonical multi-level e*-chain
        for (const k of zeroKs) if ((c - 2 * m0) % (2 ** (k - 2)) !== 0) bad.push(`p=${p} c=${c / m0}m0 k=${k}`);
        if (c !== 2 * m0 && zeroKs.length > 2) bad.push(`p=${p} c=${c / m0}m0 over-coherent: {${zeroKs}}`);
      }
    }
  }
  check(`CS4 canonical uniqueness: zero-levels of c ∈ {m0,4m0} confined to the congruence (${bad.length} violations)`, bad.length === 0);
}

// CS5: orbit ceiling — Σφ(jv) verbatim v₂-uniform, blind to the stratum's odd part
{
  let bad = 0, n1 = 0;
  for (const p of FRAMES) {
    const g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (const e of [256, 1024]) {
      const n = e / 2, cc = bs.bc[e];
      for (const phi of [v => v * v, v => Math.abs(v), v => v * v * v * v]) {
        const byS = new Map();
        for (let j = 2; j < 600; j += 2) {
          const s2 = v2(j); if (s2 > 6 || s2 < 1) continue;
          const jv = jvOf(cc, e, j);
          let acc = 0; for (let t = 0; t < n; t++) acc += phi(jv[t]);
          n1++;
          if (!byS.has(s2)) byS.set(s2, acc);
          else if (byS.get(s2) !== acc) bad++;
        }
      }
    }
  }
  check(`CS5 orbit moments Σφ(jv) verbatim v₂-uniform (${bad}/${n1} violations across φ ∈ {x², |x|, x⁴})`, bad === 0);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
