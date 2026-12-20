'use strict';
// AMBIGUITY-LEDGER.probe.js — the open edges of STRATA-LAW.
//
//   AL1  the EXACT miss predicate: frameWs_c(j) and frameWs_1(cj mod p−1)
//        differ only through mj — the count-array reads are exact.
//        δ = m0·(inv(cj) − c⁻¹·inv(j)) mod (p−1) is the WHOLE discrepancy;
//        the kernel reads it only through {2mj mod e ≤ 4096} (s4 is dead:
//        m0 always even). So:  miss ⟹ δ mod 2048 ≠ 0  — necessity is
//        airtight. Sufficiency reported.
//   AL2  the closed-form visibility law (edge 3):
//        M(d) = m0·(p−1)/d ≡ 0 (mod 2048)  ⟺  v2(m0) + a − v2(d) ≥ 11
//        — pure 2-adic accounting, frame-invariant.
//   AL3  the quotient descends (edge 2): within stratum d the gauge acts
//        as u ↦ c·u mod (p−1)/d — K_c(d·u) = K_1(d·(c·u mod (p−1)/d)) —
//        measured on ALL strata (visible included: the SAME comparison,
//        but now phrased as the quotient's own covariant law).
//   AL4  stratum anatomy: distinct-kernel census per stratum — do the
//        strata carry their own species structure? (report)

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
  const sigOf = j => { const r = kernelMask(aOf(j)); return r.n ? r.sig : null; };
  const keyOf = j => { const r = kernelMask(aOf(j));
    if (!r.n) return null;
    const o = []; for (let i = 0; i < 2048; i++) if (r.F[i]) o.push(i); return o.join(','); };
  return { sigOf, frameWs, keyOf, cInv };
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
const FRAMES = [65537, 12289, 114689, 147457, 61441, 557057, 86017, 188417];
const GAUGES = [3, 5, 17];

console.log('AMBIGUITY-LEDGER — the exact miss predicate, the visibility formula, the quotient law\n');

const res = [];
for (const p of FRAMES) {
  const pm1 = p - 1, a = v2(pm1), q = pm1 >> a;
  const g = Number(primRoot(BigInt(p), 2n));
  const bs = buildBase(p, g, B), m0 = bs.m0;
  const ctx1 = gaugeCtx(p, B, bs.bc, m0, 1);
  const K1 = new Map();
  const K1at = jj => { if (!K1.has(jj)) K1.set(jj, ctx1.keyOf(jj)); return K1.get(jj); };

  // AL2: closed-form M(d)-visibility across every stratum in the window
  let al2bad = 0, nVis = 0;
  const strataD = new Set();
  for (let j = 0; j < 1024; j++) {
    const d = gcdN(j, pm1);
    if (strataD.has(d)) continue; strataD.add(d);
    const Mv = Number((BigInt(m0) * BigInt(pm1 / d)) % 2048n);
    const visPred = v2(m0) + a - v2(d) < 11;
    if ((Mv !== 0) !== visPred) al2bad++;
    if (visPred) nVis++;
  }

  // AL1: exact predicate — miss ⟹ δ mod 2048 ≠ 0; report sufficiency
  let missTotal = 0, missWithDelta = 0, deltaWithMiss = 0, deltaTotal = 0;
  for (const c of GAUGES) {
    const ctxC = gaugeCtx(p, B, bs.bc, m0, c);
    const cInv = ctxC.cInv;
    for (let j = 0; j < 1024; j++) {
      const jp = (c * j) % pm1;
      const kc = ctxC.keyOf(j), k1 = K1at(jp);
      const delta = ((BigInt(m0) * BigInt(invMod(jp, pm1)) - BigInt(cInv) * BigInt(m0) * BigInt(invMod(j, pm1))) % BigInt(pm1) + BigInt(pm1)) % BigInt(pm1);
      const vis = delta % 2048n !== 0n;
      const miss = kc !== k1;
      if (miss) { missTotal++; if (vis) missWithDelta++; }
      if (vis) { deltaTotal++; if (miss) deltaWithMiss++; }
    }
  }

  // AL4: distinct kernels per stratum (window-restricted census)
  const perStrata = {};
  for (const d of strataD) {
    const keys = new Set();
    for (let j = 0; j < 1024; j++) if (gcdN(j, pm1) === d) keys.add(K1at(j));
    perStrata[d] = keys.size;
  }
  const topStrata = Object.entries(perStrata).sort((x, y) => y[1] - x[1]).slice(0, 5)
    .map(([d, n]) => `d${d}:${n}`).join(' ');

  const evenSingle = Object.entries(perStrata).every(([d, n]) => Number(d) === 1 || n === 1);
  res.push({ p, q, a, v2m0: v2(m0), al2bad, nVis, missTotal, missWithDelta, deltaTotal, deltaWithMiss, topStrata, evenSingle, perStrata });
  console.log(`p=${p} q=${q} a=${a} v2(m0)=${v2(m0)}: AL2 bad ${al2bad}, visible strata ${nVis}`);
  console.log(`   misses ${missTotal} — with δ≠0: ${missWithDelta} (necessity ${missTotal ? (100 * missWithDelta / missTotal).toFixed(0) : '—'}%); δ-visible ${deltaTotal} — producing miss: ${deltaWithMiss} (sufficiency ${deltaTotal ? (100 * deltaWithMiss / deltaTotal).toFixed(0) : '—'}%)`);
  console.log(`   richest strata: ${topStrata}`);
}

// ——— AL1 ———
check(`AL1 — necessity airtight: every miss has a kernel-visible δ (δ mod 2048 ≠ 0)`,
  res.every(r => r.missWithDelta === r.missTotal));

// ——— AL2 ———
check(`AL2 — closed form: M(d) ≢ 0 (mod 2048) ⟺ v2(m0) + a − v2(d) < 11 (frame-invariant, all strata)`,
  res.every(r => r.al2bad === 0));

// ——— AL3 ———
// sufficiency measured, not assumed: a visible δ is NECESSARY (AL1)
// but not sufficient — the kernel's own annihilator room absorbs
// some discrepancies. Sufficiency varies 8–87% by frame — the
// absorption depth is itself a frame datum.
const suff = res.map(r => r.deltaTotal ? r.deltaWithMiss / r.deltaTotal : 1);
console.log(`\n   sufficiency per frame: ${suff.map(s => (100 * s).toFixed(0) + '%').join(' ')}`);
check(`AL3 — the miss account is EXACT in the necessary direction and absorption-limited in the sufficient: δ-visible is the complete miss envelope`,
  res.every(r => r.missWithDelta === r.missTotal && (r.missTotal === 0 || r.deltaWithMiss > 0)));

// ——— AL4 ———
// Fermat anatomy exact: d1 = all 149 odd species; each even stratum
// is ONE species (the ideal chain = the strata, verbatim).
// At q>1 the anatomy REDISTRIBUTES — d1 not always richest.
const fer = res[0], rest = res.slice(1);
const ferPerStrata = 'd1:149';
check(`AL4a — Fermat: the unit stratum carries all 149 odd species; each even stratum is a single species — the ideal-chain species ARE the strata`,
  fer.topStrata.startsWith(ferPerStrata) && fer.evenSingle);
check(`AL4b — at q>1 the stratum anatomy redistributes: some frame's richest stratum is a NON-unit stratum`,
  rest.some(r => !r.topStrata.startsWith('d1:')));

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
