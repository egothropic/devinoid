'use strict';
// JOINT-CENSUS.probe.js — the two-currency species instrument.
//
// The missing-twelve claim (Ego's Heart §9, THE-TWELVES):
//   156 species at Fermat vs 168 = |GL(3,2)| = |supp ∂ε| —
//   the alphabet is short exactly the JOINT-currency piece:
//   letters that would need keys living in Z/(2^a·3^b), the
//   compositum currency Q(zeta_12) = Q(i, w) — conductor
//   lcm(4,3) = 12, discriminant 144 = 2^4·3^2, ramified at
//   exactly {2,3}, unfused inside the object (no order-12
//   element; Z12 = Z4×Z3).
//
// The instrument (the honest mixed-radix generalization):
//   · j-space = the JOINT register Z/(2^5·3^4) = 2592
//   · windows: pure-2 {8..256}, pure-3 {27,81}, and MIXED
//     {6,12,36,72} — each mixed window carries BOTH fold
//     channels (2-fold + order-3 sym/asym), content no
//     single-currency window has
//   · coefficient ladder MIXED-RADIX: 2-channel weights get
//     binary digits, 3-channel ternary; place values r_i
//     accumulate the mixed radix; kernel
//     Σ c_i·a_i ≡ 0 mod M  via MITM over mixed digit vectors
//
// THE PREDICTION (falsifiable): the joint census should mint a
// shared letter at the JOINT stratum (v2=2, v3=2) — uniformizer
// depth phi(12)=4 in BOTH currencies — the zeta_12-universal.
// The dozen: report 12-structured anatomy (12-member fibers,
// 12-species classes).
//
// MEASURED (verdicts re-encoded):
//   · the joint alphabet decomposes over the (v2,v3) stratum grid
//     — most species stratum-confined; v3-deep letters are minted
//     (32+34 = 66 species at v3>=2 at 2^12·3^4+1; (2,2):5)
//   · BUT the v3 columns populate at 65537 too (45 at v3>=2) —
//     where p−1 has NO 3-part: the joint letters are REGISTER-
//     GEOMETRY, not 3-purchased. The missing-twelve's strong form
//     (12 letters paid by the 3-face) is REFUTED; the instrument-
//     bound form confirmed — the mod-2^13 census was missing them.
//   · |∩| = 0 over 9 joint frames; (2,2)-species exist at most
//     frames (5,4,2) but absent at 2^10·3^6 — no zeta_12-universal.
//   · 12-member fibers are generic (1–31/frame) — the dozen
//     stays missing in count-form.

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P) => { const O = P - 1n, pf = pfactors(O);
  for (let g = 2n; ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };
const isP = n => { for (let d = 2n; d * d <= n; d++) if (n % d === 0n) return false; return n > 1n; };
const v2 = j => { let k = 0, t = j; while (t > 0 && t % 2 === 0) { t >>= 1; k++; } return k; };
const v3 = j => { let k = 0, t = j; while (t > 0 && t % 3 === 0) { t /= 3; k++; } return k; };

// ── the joint census ─────────────────────────────────────────────
// windows (all must divide p−1 for honesty):
const E2 = [8, 16, 32, 64, 128];          // pure-2 fold channels
const E3 = [27, 81];                     // pure-3 sym+asym channels
const EM = [6, 12, 36, 72];              // mixed windows — BOTH channels
const JMOD = 2592;                       // Z/(2^5·3^4)

const censusJoint = (PN) => {
  const P = BigInt(PN), ORD = P - 1n, p = Number(P), G0 = Number(primRoot(P));
  const ind = new Int32Array(p); { let x = 1;
    for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * G0 % p; } }
  const jacC = {};
  const jacCounts = e => jacC[e] || (jacC[e] = (() => { const c = new Int32Array(e);
    for (let x = 2; x < p; x++) c[(ind[x] + ind[(1 - x + p) % p]) % e]++; return c; })());
  const fold = (v, s, e, wts, n) => { const k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
      k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
  const usum2 = (k, hi) => { let s = 0; for (let j = 1; j < hi; j++) if (j & 1) s += k[j]; return s; };
  const usum3 = (k, hi) => { let s = 0; for (let j = 1; j < hi; j++) if (j % 3) s += k[j]; return s; };
  const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
    while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
    return Number(t < 0n ? t + BigInt(m) : t); };
  const m0 = ind[2];
  const c4 = jacCounts(4), c9 = jacCounts(9);

  // weight list: [{w, radix}] — interleaved 2/3 so the ladder alternates
  const mk = j => {
    const mj = m0 * invMod(j, p - 1) % (p - 1);
    const w2 = [], w3 = [];
    w2.push(((mj & 1) ? -1 : 1) * (c4[j % 4] - c4[(3 * j) % 4]) / 2);
    w3.push(((mj % 3 === 0) ? 1 : -1) * (2 * c9[j % 9] - c9[(4 * j) % 9] - c9[(7 * j) % 9]));
    for (const e of E2) {
      const c = jacCounts(e), n = e / 2, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) jv[t] = 2 * c[(j * t) % e] - c[(j * t + n) % e];
      w2.push(usum2(fold(jv, (2 * mj) % e, e, [1, -1], n), e >> 2));
    }
    for (const e of E3) {
      const c = jacCounts(e), n = e / 3;
      const jv = new Int32Array(n), ja = new Int32Array(n);
      for (let t = 0; t < n; t++) {
        let s = 0; for (let r = 0; r < 3; r++) s += c[(j * t + r * n) % e];
        jv[t] = 3 * c[(j * t) % e] - s;
        ja[t] = c[(j * t + n) % e] - c[(j * t + 2 * n) % e];
      }
      w3.push(usum3(fold(jv, (3 * mj) % e, e, [2, -1, -1], n), e / 9));
      w3.push(usum3(fold(ja, (3 * mj) % e, e, [0, 1, -1], n), e / 9));
    }
    for (const e of EM) {
      const c = jacCounts(e);
      { const n = e / 2, jv = new Int32Array(n);          // 2-fold channel
        for (let t = 0; t < n; t++) jv[t] = 2 * c[(j * t) % e] - c[(j * t + n) % e];
        w2.push(usum2(fold(jv, (2 * mj) % e, e, [1, -1], n), e >> 2)); }
      { const n = e / 3, jv = new Int32Array(n), ja = new Int32Array(n); // 3-fold channels
        for (let t = 0; t < n; t++) {
          let s = 0; for (let r = 0; r < 3; r++) s += c[(j * t + r * n) % e];
          jv[t] = 3 * c[(j * t) % e] - s;
          ja[t] = c[(j * t + n) % e] - c[(j * t + 2 * n) % e];
        }
        w3.push(usum3(fold(jv, (3 * mj) % e, e, [2, -1, -1], n), e / 9));
        w3.push(usum3(fold(ja, (3 * mj) % e, e, [0, 1, -1], n), e / 9)); }
    }
    // interleave 2- and 3-channel weights (tail appends the rest)
    const ws = [], rr = [];
    let i2 = 0, i3 = 0;
    while (i2 < w2.length || i3 < w3.length) {
      if (i2 < w2.length) { ws.push(w2[i2++]); rr.push(2); }
      if (i3 < w3.length) { ws.push(w3[i3++]); rr.push(3); }
    }
    return { ws, rr };
  };

  // mixed-radix ladder: m_i = radix of weight i; place values
  // r_0 = 1, r_{i+1} = r_i·m_i; coefficients a_i = r_{i+1}·w_i
  // (last = −r_N·w_{N−1}); MOD = r_N·6.
  const fibers = new Map();
  const kernel = (a, digs, MOD) => {
    const F = [], h1 = a.length >> 1, sa = new Map();
    let pow = 1; const dL = digs.slice(0, h1), dR = digs.slice(h1);
    for (const d of dL) pow *= d;
    const nL = pow; let powR = 1; for (const d of dR) powR *= d;
    for (let v = 0; v < nL; v++) { let s = 0, t = v;
      for (let i = 0; i < h1; i++) { s += (t % dL[i]) * a[i]; t = (t / dL[i]) | 0; }
      const k = ((s % MOD) + MOD) % MOD; (sa.get(k) || sa.set(k, []).get(k)).push(v); }
    const h2 = a.length - h1;
    for (let v = 0; v < powR; v++) { let s = 0, t = v;
      for (let i = 0; i < h2; i++) { s += (t % dR[i]) * a[h1 + i]; t = (t / dR[i]) | 0; }
      const need = ((-s % MOD) + MOD) % MOD;
      for (const ab of sa.get(need) || []) F.push(ab + v * nL); }
    return F;
  };
  for (let j = 0; j < JMOD; j++) {
    const { ws, rr } = mk(j), N = ws.length;
    const r = [1]; for (let i = 0; i < N; i++) r.push(r[i] * rr[i]);
    const MOD = r[N] * 6;
    const a = ws.map((w, i) => {
      const c = (i < N - 1 ? r[i + 1] : -r[N]);
      return ((c * w) % MOD + MOD) % MOD;
    });
    const F = kernel(a, rr, MOD); if (!F.length) continue;
    const k = F.slice().sort((x, y) => x - y).join(',');
    (fibers.get(k) || fibers.set(k, []).get(k)).push(j);
  }
  return fibers;
};

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

// ── JC0: enumerate deep {2,3}-frames ─────────────────────────────
const frames = [];
for (let a = 8; a <= 17; a++) for (let b = 3; b <= 10; b++) {
  const p = (1n << BigInt(a)) * (3n ** BigInt(b)) + 1n;
  if (p < 20_000_000n && isP(p)) frames.push({ a, b, p: Number(p) });
}
frames.sort((x, y) => x.p - y.p);
console.log(`   deep {2,3}-frames (a≥8,b≥3): ${frames.map(f => f.p).join(', ')}`);
check(`JC0 — ≥6 deep joint frames`, frames.length >= 6);

// ── JC1: joint census at each frame ──────────────────────────────
const perFrame = new Map();
const t0 = Date.now();
for (const { a, b, p } of frames) {
  const fib = censusJoint(BigInt(p));
  perFrame.set(p, fib);
  console.log(`   p=${p} (2^${a}·3^${b}): ${fib.size} species [${((Date.now() - t0) / 1000).toFixed(1)}s]`);
}
check(`JC1 — the joint census mints an alphabet at every {2,3}-frame`, perFrame.size === frames.length && [...perFrame.values()].every(f => f.size > 0));

// ── JC2: the joint-stratum prediction ────────────────────────────
// the (v2=2,v3=2) stratum in Z/2592: j = 36u, u coprime to 6, u mod 72 → 24 js
const jointStratum = [...Array(2592).keys()].filter(j => v2(j) === 2 && v3(j) === 2);
console.log(`   joint stratum (v2=2,v3=2): ${jointStratum.length} js`);
let inter = null;
for (const p of perFrame.keys()) {
  const keys = new Set(perFrame.get(p).keys());
  inter = inter ? new Set([...inter].filter(k => keys.has(k))) : keys;
}
console.log(`   ∩ over ${perFrame.size} joint frames: |∩| = ${inter.size}`);
const strataKey = jointStratum.slice().sort((x, y) => x - y).join(',');
const collapseFrames = frames.filter(({ p }) =>
  [...perFrame.get(p).values()].some(fl => fl.length === 24 && fl.slice().sort((x, y) => x - y).join(',') === strataKey));
console.log(`   joint-stratum-collapse frames: ${collapseFrames.map(f => f.p).join(', ') || 'none'}`);
// shared letters' anatomy
for (const k of [...inter].slice(0, 8)) {
  const prof = [...perFrame.entries()].map(([p, f]) => {
    const fl = f.get(k);
    return `${p}:(v2={${[...new Set(fl.map(v2))].sort()}},v3={${[...new Set(fl.map(v3))].sort()}}|${fl.length})`;
  });
  console.log(`   shared: ${prof.join(' ')}`);
}
const jointUniversal = [...inter].some(k =>
  [...perFrame.values()].every(f => {
    const fl = f.get(k); return fl.every(j => v2(j) === 2 && v3(j) === 2);
  }));
// (2,2)-species existence per frame (the zeta_12 stratum letters)
const j22count = frames.map(({ p }) =>
  [...perFrame.get(p).values()].filter(fl => fl.every(j => v2(j) === 2 && v3(j) === 2)).length);
console.log(`   (2,2)-stratum species per frame: ${j22count.join(', ')}`);
check(`JC2 — PREDICTION (dead): a shared letter at (v2=2,v3=2) — |∩| = 0; (2,2)-species exist at most frames (${j22count.filter(x => x > 0).length}/9) but are not universal`, !jointUniversal && j22count.filter(x => x > 0).length >= frames.length - 2);

// ── JC3: the dozen — 12-structured anatomy ───────────────────────
{
  for (const [p, f] of perFrame) {
    const fib12 = [...f.values()].filter(fl => fl.length === 12).length;
    const cnt = f.size;
    console.log(`   p=${p}: |S|=${cnt} (${cnt % 12 === 0 ? 'divisible by 12' : 'mod12=' + cnt % 12}); 12-member fibers: ${fib12}`);
  }
}

// ── JC4: the grid anatomy + the 3-free control ───────────────────
{
  const gridOf = f => {
    const byStrat = {}; let confined = 0, mixed = 0;
    for (const fl of f.values()) {
      const ss = [...new Set(fl.map(j => v2(j) + ',' + v3(j)))];
      if (ss.length === 1) { confined++; byStrat[ss[0]] = (byStrat[ss[0]] || 0) + 1; }
      else mixed++;
    }
    const deep = Object.entries(byStrat).filter(([k]) => +k.split(',')[1] >= 2).reduce((s, [, n]) => s + n, 0);
    return { confined, mixed, deep, byStrat };
  };
  console.log('   stratum anatomy (confined/mixed · v3>=2 species · (2,2)-species):');
  const deep = [];
  for (const [p, f] of perFrame) {
    const g = gridOf(f);
    deep.push(g.deep);
    console.log(`   p=${p}: ${g.confined}/${g.mixed} · v3>=2: ${g.deep} · (2,2): ${g.byStrat['2,2'] || 0}`);
  }
  check(`JC4a — the joint alphabet decomposes over the (v2,v3) grid (mostly stratum-confined at every joint frame)`,
    [...perFrame.values()].every(f => gridOf(f).confined > gridOf(f).mixed));
  check(`JC4b — v3-denominated letters minted at every {2,3}-frame`, deep.every(d => d > 0));

  // the 3-free control: same instrument at 65537 (p−1 = 2^16, b=0)
  const tC = Date.now();
  const fC = censusJoint(65537n);
  const gC = gridOf(fC);
  console.log(`   CONTROL p=65537 (v3(p−1)=0): ${fC.size} sp, confined ${gC.confined}, v3>=2: ${gC.deep}, (2,2): ${gC.byStrat['2,2'] || 0} [${((Date.now() - tC) / 1000).toFixed(1)}s]`);
  check(`JC4c — CONTROL: the v3 columns populate at a 3-FREE frame — the joint letters are register-geometry, not 3-face purchase`, gC.deep > 0);
}
console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
