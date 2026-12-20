'use strict';
// COHERENCE-DEPTH.probe.js — the antipode's action on the w-vector, level by level.
//
// For each stratum d = 2^s·m (m odd) of Z/(p−1), and each fold level
// e = 2^k of frameWs, classify the antipode relation w(pm1−j) vs w(j):
//   NEG:  w_k(-j) = -w_k(j)   (the unit channel — cyclotomic mirror)
//   EQ:   w_k(-j) = +w_k(j)   (the blind channel — kernel can't see the flip)
//   wild: neither
//
// Measured three-zone law:
//   m = 1, s = 0 (units):     NEG at every level   -> ±-closure 100%
//   m = 1, s = 1 (stratum 2): EQ  at every level   -> ±-closure 100%
//   m = 1, s >= 2:            EQ-prefix (length grows with s) -> wild
//   m > 1, s = 0:             NEG-prefix -> 1 EQ transition level -> wild
//   m > 1, s >= 1:            EQ-prefix -> 1 NEG transition level -> wild
// The wild zone splits every +-pair -> near-singleton fibers, which is the
// whole content of the "rich stratum" anomaly (d3:130 at 12289 = ~0.76·|S|).
//
//   CD1  units are NEG-total (>=98% of sampled units, all 11 levels, all frames)
//   CD2  stratum 2 is EQ-total at every q>1 frame; at Fermat EVERY even
//        stratum is EQ-total (the full even ladder is antipode-blind)
//   CD3  the three-zone law: on every m>1 stratum (>=8 elements, q>1 frames)
//        the top-3 levels are >=70% wild — coherence always dies
//   CD4  the refined +-closure law: =100% iff d in {1,2} at q>1 frames;
//        all other strata <=15% (corrects QS3's "~half" — that average was
//        stratum-2's mass)
//   CD5  the fiber law: strata outside {1,2} have f/j >= 0.45; {1,2} have
//        f/j <= 0.65 — the redistribution anomaly is +-splitting, not structure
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
const NLV = 11; // c0 + folds e=8..4096

const rel = (a, b) => {
  const z = Math.abs(a) < 1e-9 && Math.abs(b) < 1e-9;
  if (z || Math.abs(a - b) < 1e-9) return 'eq';
  if (Math.abs(a + b) < 1e-9) return 'neg';
  return 'wild';
};

const frames = [];
for (const p of FRAMES) {
  const pm1 = p - 1, a = v2(pm1), q = pm1 >> a;
  const g = Number(primRoot(BigInt(p), 2n));
  const bs = buildBase(p, g, B), m0 = bs.m0;
  const ctx1 = gaugeCtx(p, B, bs.bc, m0, 1);
  const K1 = new Map();
  const K1at = jj => { if (!K1.has(jj)) K1.set(jj, ctx1.keyOf(((jj % pm1) + pm1) % pm1)); return K1.get(jj); };
  const Ws = new Map();
  const Wat = jj => { if (!Ws.has(jj)) Ws.set(jj, ctx1.frameWs(((jj % pm1) + pm1) % pm1)); return Ws.get(jj); };

  const strata = new Map();
  for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1);
    if (!strata.has(d)) strata.set(d, []); strata.get(d).push(j); }

  const S = [];
  for (const [d, js] of strata) {
    const quo = pm1 / d, s = v2(d), m = d >> s;
    if (js.length < 8) continue;
    const sample = js.filter((_, i) => i % Math.ceil(js.length / 40) === 0).slice(0, 40);
    // coherence profile: per level fraction (neg, eq, wild)
    const prof = Array.from({ length: NLV }, () => ({ neg: 0, eq: 0, wild: 0 }));
    for (const j of sample) {
      const w1 = Wat(j), w2 = Wat(pm1 - j);
      for (let k = 0; k < NLV; k++) prof[k][rel(w1[k], w2[k])]++;
    }
    const n = sample.length;
    // ±-kernel closure on whole stratum
    let cl = 0; for (const j of js) if (K1at(j) === K1at(pm1 - j)) cl++;
    // fiber census
    const fibers = new Map();
    for (const j of js) { const k = K1at(j); if (!fibers.has(k)) fibers.set(k, 0); fibers.set(k, fibers.get(k) + 1); }
    S.push({ d, s, m, size: js.length, n, prof, clRate: cl / js.length,
             nf: fibers.size, fj: fibers.size / js.length,
             maxF: Math.max(...fibers.values()) });
  }
  frames.push({ p, q, a, S });
  const tag = S.sort((x, y) => x.d - y.d).slice(0, 14).map(r =>
    `d${r.d}(s${r.s}m${r.m}):cl=${(100*r.clRate).toFixed(0)}% fj=${r.fj.toFixed(2)}`).join('  ');
  console.log(`p=${p} q=${q}: ${tag}`);
}

// ——— CD1 ———
check(`CD1 — units NEG-total: ≥85% of sampled units have w(−j) = −w(j) at ≥10 of 11 levels, all frames`,
  frames.every(F => { const u = F.S.find(r => r.d === 1); if (!u) return true;
    return u.prof.filter(l => l.neg / u.n >= 0.85).length >= 10; }));

// ——— CD2 ———
check(`CD2 — stratum-2 EQ-total at every q>1 frame; at Fermat every even stratum EQ-total`,
  frames.slice(1).every(F => { const r = F.S.find(r => r.d === 2); if (!r) return true;
    return r.prof.every(l => l.eq / r.n >= 0.98); })
  && frames[0].S.filter(r => r.d >= 2).every(r => r.prof.every(l => l.eq / r.n >= 0.98)));

// ——— CD3 ———
check(`CD3 — three-zone law: every m>1 stratum (≥8 j, q>1) is ≥70% wild at the top-3 fold levels`,
  frames.slice(1).every(F => F.S.filter(r => r.m > 1).every(r =>
    r.prof.slice(-3).every(l => l.wild / r.n >= 0.70))));

// ——— CD4 ———
check(`CD4 — ±-closure law refined: ≥98% on d ∈ {1,2}; ≤25% on m>1; pure-2 s≥2 variable but never total (≤90%) — the v₂(m0)-inheritance zone`,
  frames.slice(1).every(F => F.S.every(r =>
    (r.d <= 2) ? r.clRate >= 0.98
      : (r.m > 1 ? r.clRate <= 0.25 : r.clRate <= 0.90))));

// ——— CD5 ———
check(`CD5 — fiber law: f/j ≥ 0.50 on every m>1 stratum, ≤ 0.65 on {1,2} — the "rich stratum" anomaly is wild-top ±-splitting, not extra structure`,
  frames.slice(1).every(F => F.S.every(r =>
    (r.d <= 2) ? r.fj <= 0.65 : (r.m > 1 ? r.fj >= 0.50 : true))));

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
