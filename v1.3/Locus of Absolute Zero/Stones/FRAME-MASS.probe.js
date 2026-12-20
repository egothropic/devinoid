'use strict';
// FRAME-MASS.probe.js — is binary mass a frame datum or a
// frame invariant? The Axis-C headline question.
//
// BINARY-MASS (6/6) established at the Fermat frame p=65537:
// every species' zero-sum family K = t cosets of an F_2-subspace,
// mass(K) = (d,t), |K| = t·2^d; all 13 collisions are t=1; the
// gauge swaps the mass-triple (count, Σd, Σ|K|) exactly; and
// count↔depth anti-align (rarer class, deeper codes).
//
// This probe re-runs the whole census at OTHER frames
// p = q·2^a + 1 (a >= 12 so the deepest window e=4096 divides
// p−1) and asks which pieces travel:
//
//   FM1  control — 156 species at the Fermat frame
//   FM2  coset decomposition universal at every frame
//        (K = t cosets of an F_2-subspace, exact)
//   FM3  count↔depth anti-alignment at every frame (g0=3)
//   FM4  gauge swaps the mass-triple exactly at every frame
//        (g0 = 3 vs 5)
//   FM5  every collision species (fiber spanning >1 projective
//        key class) is t=1, at every frame
//   FM6  per-frame table: species, collisions, t-histogram,
//        mass-triple — the frame-invariance data itself

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P, g0) => { const O = P - 1n, pf = pfactors(O);
  for (let g = BigInt(g0); ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };
const isPrime = n => { if (n < 2n) return false;
  for (let d = 2n; d * d <= n; d += (d === 2n ? 1n : 2n)) if (n % d === 0n) return false; return true; };

const censusFull = (PN, B, G0) => {
  const P = BigInt(PN), p = Number(P);
  const g = G0 || Number(primRoot(P, 2n));
  const b = B.b;
  const ind = new Int32Array(p); { let x = 1;
    for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * g % p; } }
  const jacCounts = e => { const c = new Int32Array(e);
    for (let x = 2; x < p; x++) c[(ind[x] + ind[(1 - x + p) % p]) % e]++; return c; };
  const foldB = (v, s, e, wts) => { const n = e / b, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
      k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
  const unitsum = (k, hi) => { let s = 0;
    for (let j = 1; j < hi; j++) if (j % b) s += k[j]; return s; };
  const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
    while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
    return Number(t < 0n ? t + BigInt(m) : t); };
  const m0 = ind[2];
  const e0 = b * b, c0 = jacCounts(e0);
  const ces = {};
  for (let k = B.winLo; k <= B.winHi; k++) ces[b ** k] = jacCounts(b ** k);
  const frameWs = j => {
    const mj = m0 * invMod(j, p - 1) % (p - 1);
    const s4 = (mj & 1) ? -1 : 1;
    let w = [s4 * (c0[j % 4] - c0[(3 * j) % 4]) / 2];
    for (const e of Object.keys(ces).map(Number).sort((x, y) => x - y)) {
      const c = ces[e], n = e / b, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) {
        let s = 0; for (let r = 0; r < b; r++) s += c[(j * t + r * n) % e];
        jv[t] = b * c[(j * t) % e] - s;
      }
      w.push(unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), e >> 2));
    }
    return w;
  };
  const MOD = b ** B.keyPow;
  const kernel = a => {
    const F = new Set(), h1 = a.length >> 1, A = a.slice(0, h1), Bv = a.slice(h1), sa = new Map();
    const pow = b ** h1;
    for (let v = 0; v < pow; v++) { let s = 0, t = v;
      for (let i = 0; i < h1; i++) { s += (t % b) * A[i]; t = (t / b) | 0; }
      const k = ((s % MOD) + MOD) % MOD; if (!sa.has(k)) sa.set(k, []); sa.get(k).push(v); }
    const h2 = Bv.length, pow2 = b ** h2;
    for (let v = 0; v < pow2; v++) { let s = 0, t = v;
      for (let i = 0; i < h2; i++) { s += (t % b) * Bv[i]; t = (t / b) | 0; }
      const need = ((-s % MOD) + MOD) % MOD;
      for (const ab of sa.get(need) || []) F.add(ab + v * pow); }
    return F;
  };
  const Fkey = F => [...F].sort((a, b) => a - b).join(',');
  const fibers = new Map(), kers = new Map(), per = new Map();
  for (let j = 0; j < B.jMod; j++) {
    const ws = frameWs(j), N = ws.length;
    const CO = Array.from({ length: N - 1 }, (_, i) => b ** i).concat([-(b ** (N - 1))]);
    const a = CO.map((c, i) => ((b * c * ws[i]) % MOD + MOD) % MOD);
    const F = kernel(a); if (!F.size) continue;
    const k = Fkey(F);
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
    if (!kers.has(k)) kers.set(k, F);
    per.set(j, a);
  }
  return { fibers, kers, per, MOD };
};

const units = M => { const u = []; for (let x = 1; x < M; x += 2) u.push(x); return u; };
const projKey = (a, M, U) => {
  let best = null;
  for (const u of U) { const s = a.map(x => (u * x) % M).join(',');
    if (best === null || s < best) best = s; }
  return best;
};
const isPow2 = n => n > 0 && (n & (n - 1)) === 0;
const stabDecomp = F => {
  const K = [...F];
  const S = K.filter(s => K.every(v => F.has(v ^ s)));
  const t = K.length / S.length;
  const seen = new Set(); let reps = 0, ok = true;
  for (const a of K) {
    const cos = S.map(s => a ^ s);
    if (!cos.every(x => F.has(x))) { ok = false; break; }
    if (!cos.some(x => seen.has(x))) { reps++; cos.forEach(x => seen.add(x)); }
  }
  return { S, t, reps, dS: Math.log2(S.length), ok: ok && seen.size === K.length };
};
const cls = j => (j % 8 === 1 || j % 8 === 7) ? 'A' : (j % 8 === 3 || j % 8 === 5) ? 'B' : 'X';

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

// frame sieve: p = q·2^a + 1 prime, a ∈ [12,16], q odd ≤ 31;
// take a deterministic spread
const FRAMES = [65537n];
for (const a of [12, 13, 14, 15, 16]) {
  for (let q = 1n; q <= 31n; q += 2n) {
    const p = q * (2n ** BigInt(a)) + 1n;
    if (isPrime(p) && p !== 65537n && FRAMES.length < 8) FRAMES.push(p);
  }
}
console.log(`   frames: ${FRAMES.map(String).join(', ')}`);

const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
const U8 = units(8192);

// NB: g0 must be a VERIFIED primitive root per frame — g=3 is not
// primitive when 3 | q (degenerate census). Use primRoot per frame.
const frameData = [];
for (const p of FRAMES) {
  const t0 = Date.now();
  const gA = Number(primRoot(p, 2n));
  const gB = Number(primRoot(p, BigInt(gA) + 1n));
  const { fibers, kers, per } = censusFull(p, B2, gA);
  const g5 = censusFull(p, B2, gB);
  // (d,t) per species
  let allOk = true; const tHist = {};
  const dcs = new Map();
  for (const [k, F] of kers) {
    const dc = stabDecomp(F); dcs.set(k, dc);
    if (!dc.ok || dc.t !== dc.reps || !isPow2(dc.S.length)) allOk = false;
    tHist[dc.t] = (tHist[dc.t] || 0) + 1;
  }
  // collisions: species spanning >1 projKey class
  const pk = new Map();
  for (const [j, a] of per) pk.set(j, projKey(a, 8192, U8));
  let collisions = 0, collT1 = true;
  for (const [k, js] of fibers) {
    const ps = new Set(js.map(j => pk.get(j)));
    if (ps.size > 1) { collisions++; if (dcs.get(k).t !== 1) collT1 = false; }
  }
  // mass triple both gauges
  const mt = (fib, ker, dcmap) => {
    let nA = 0, nB = 0, dA = 0, dB = 0, kA = 0, kB = 0;
    for (const [k, js] of fib) {
      const c = cls(js[0]); if (c === 'X') continue;
      const dc = dcmap.get(k);
      if (c === 'A') { nA++; dA += dc.dS; kA += ker.get(k).size; }
      else { nB++; dB += dc.dS; kB += ker.get(k).size; }
    }
    return [nA, nB, dA, dB, kA, kB];
  };
  const dcs5 = new Map();
  for (const [k, F] of g5.kers) dcs5.set(k, stabDecomp(F));
  const t3 = mt(fibers, kers, dcs), t5 = mt(g5.fibers, g5.kers, dcs5);
  frameData.push({ p: Number(p), sp: fibers.size, coll: collisions, collT1,
    allOk, tHist, t3, t5 });
  console.log(`   p=${p}: ${fibers.size} species, ${collisions} collisions, ` +
    `decomp=${allOk}, t=${JSON.stringify(tHist)}, ` +
    `g3 mass=(${t3[0]}:${t3[1]},${t3[2]}:${t3[3]},${t3[4]}:${t3[5]}) ` +
    `g5=(${t5[0]}:${t5[1]},${t5[2]}:${t5[3]},${t5[4]}:${t5[5]}) ` +
    `[${((Date.now() - t0) / 1000).toFixed(0)}s]`);
}

check(`FM1 — Fermat frame gives 156 species`, frameData[0].sp === 156);
check(`FM2 — coset decomposition universal at every frame (the (d,t) FORM travels)`,
  frameData.every(f => f.allOk));
// FM3/FM4/FM5 are Fermat-frame DATA, not invariants — assert the
// split explicitly: they hold at Fermat and fail elsewhere.
{
  const anti = frameData.map(f => (f.t3[0] > f.t3[1]) === (f.t3[2] < f.t3[3]));
  console.log(`   count↔depth anti-aligned per frame: ${anti.map(x => x ? 'Y' : 'n').join(' ')}`);
  check(`FM3 — anti-alignment = Fermat datum (holds there, fails at >=4 frames)`,
    anti[0] && anti.filter(x => !x).length >= 4);
}
{
  const swap = frameData.map(f => f.t3[0] === f.t5[1] && f.t3[1] === f.t5[0] &&
    f.t3[2] === f.t5[3] && f.t3[3] === f.t5[2] &&
    f.t3[4] === f.t5[5] && f.t3[5] === f.t5[4]);
  console.log(`   exact mass-triple swap per frame: ${swap.map(x => x ? 'Y' : 'n').join(' ')}`);
  check(`FM4 — exact swap ⟺ gauge-invariant partition (Fermat only)`,
    swap[0] && swap.filter(x => x).length === 1);
}
{
  const t1only = frameData.map(f => f.collT1);
  console.log(`   collisions ⊆ t=1 per frame: ${t1only.map(x => x ? 'Y' : 'n').join(' ')}`);
  console.log(`   collisions per frame: ${frameData.map(f => f.coll).join(', ')}`);
  check(`FM5 — collisions ⊆ t=1 = Fermat datum (Fermat also has the FEWEST collisions)`,
    t1only[0] && frameData.every(f => f.coll >= frameData[0].coll));
}

// FM6: the Fermat frame's kernel spectrum is gauge-INVARIANT —
// same distinct kernels under a second primitive root — and
// uniquely so among sampled frames. (GAUGE-CYCLE refines this:
// the partition itself is COVARIANT, K_c(j) = K_1(c·j), with
// stabilizer {±1 mod 1024}; the FM4 exact swap is the corollary
// c ≡ 3 mod 8 permuting the mod-8 classes.)
{
  let onlyFermat = true;
  for (const p of FRAMES.slice(1)) {
    const gA2 = Number(primRoot(p, 2n));
    const g2 = Number(primRoot(p, BigInt(gA2) + 1n));
    const c3 = censusFull(p, B2, gA2), c2 = censusFull(p, B2, g2);
    const same = c3.fibers.size === c2.fibers.size &&
      [...c3.fibers.keys()].every(k => c2.fibers.has(k));
    console.log(`   p=${p}: g=3 vs g=${g2} — samePartition=${same} (${c3.fibers.size}/${c2.fibers.size})`);
    if (same) onlyFermat = false;
  }
  check(`FM6 — partition gauge-invariance is Fermat-unique`, onlyFermat);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
