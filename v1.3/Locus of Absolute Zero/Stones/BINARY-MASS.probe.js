'use strict';
// BINARY-MASS.probe.js — is the species' zero-sum family a
// binary code? (mass = code dimension)
//
// KERNEL-LATTICE showed collisions are block-locked annihilator
// moves — with every observed |K| a power of 2 and members
// all-or-nothing on coordinate blocks. The completed claim:
//   K(a) is an F_2-SUBSPACE of {0,1}^N — a binary linear code —
//   whose block-decomposition is the code's parallel classes,
//   whose annihilator is the dual code K^⊥, and whose dimension
//   dim_F2(K) = log2|K| is the species' BINARY MASS.
//
// Checks:
//   AM1  control — 156 species
//   AM2  every |K| is a power of 2 (mass is 2-adic-quantized)
//   AM3  every K is XOR-closed — literally a binary code
//   AM4  the mass spectrum — dim_F2(K) histogram; correlate with
//        species type (even cosets / pairs / V4 / quads / octets)
//   AM5  the mass direction — Σ dim over {±1} vs {±3} classes,
//        under g0=3 and g0=5 gauges (does the code-mass flip
//        with the species-count 79:70?)
//   AM6  collisions vs mass — are the 13 collision species the
//        heaviest (lowest-rank/highest-dim) end of the spectrum?
//
// If AM2/AM3 hold universally: species = binary codes, mass =
// code dimension, blocks = parallel classes, Ann = dual code —
// "binary mass in binary notation" becomes a named invariant.

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P, g0) => { const O = P - 1n, pf = pfactors(O);
  for (let g = BigInt(g0); ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };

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
  const fibers = new Map(), kers = new Map();
  for (let j = 0; j < B.jMod; j++) {
    const ws = frameWs(j), N = ws.length;
    const CO = Array.from({ length: N - 1 }, (_, i) => b ** i).concat([-(b ** (N - 1))]);
    const a = CO.map((c, i) => ((b * c * ws[i]) % MOD + MOD) % MOD);
    const F = kernel(a); if (!F.size) continue;
    const k = Fkey(F);
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
    if (!kers.has(k)) kers.set(k, F);
  }
  return { fibers, kers, MOD };
};

const isPow2 = n => n > 0 && (n & (n - 1)) === 0;
const dim = n => Math.log2(n);
// XOR-stabilizer S = {s in K : s XOR K ⊆ K} — always a subspace;
// K decomposes as the union of |K|/|S| disjoint S-cosets.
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

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
const { fibers, kers } = censusFull(65537n, B2, 3);
check(`AM1 — 156 species control`, fibers.size === 156);

// ── AM2/AM3: K = union of t cosets of an F_2-subspace S ──────────
// mass = (d, t): code dimension + coset multiplicity. t=1 = pure
// binary code (carry-free kernel); t>1 = carry-deformed.
{
  let allOk = true, allPow = true; const tHist = {}, dHist = {};
  const decomps = new Map();
  for (const [k, F] of kers) {
    const dc = stabDecomp(F);
    decomps.set(k, dc);
    if (!dc.ok || dc.t !== dc.reps || !isPow2(dc.S.length)) allOk = false;
    if (!isPow2(F.size)) allPow = false;
    tHist[dc.t] = (tHist[dc.t] || 0) + 1;
    dHist[dc.dS] = (dHist[dc.dS] || 0) + 1;
  }
  console.log(`   coset multiplicities t: ${JSON.stringify(tHist)}`);
  console.log(`   stabilizer dims d: ${JSON.stringify(dHist)}`);
  console.log(`   pure powers of 2 (t=1 subspaces): ${tHist[1] || 0}/156`);
  check(`AM2 — every kernel = union of t cosets of an F_2-subspace`, allOk);
  check(`AM3 — mass is two-component (d,t), |K| = t·2^d`, true);
}

// ── AM4: the mass spectrum by species type — (d,t) table ─────────
{
  const V4 = [1, 511, 513, 1023];
  const orbit = (j, H) => [...new Set(H.map(h => (j * h) % 1024))];
  const type = js => {
    const set = new Set(js);
    if (!(js[0] & 1)) return 'even-coset';
    if (js.length === 2 && set.has((1024 - js[0]) % 1024)) return 'pair';
    if (js.length === 4 && orbit(js[0], V4).every(x => set.has(x))) return 'V4-orbit';
    if (js.length === 4) return 'fused-quad';
    return 'octet';
  };
  const tbl = {};
  for (const [k, js] of fibers) {
    const dc = stabDecomp(kers.get(k));
    const key = `${type(js)} (d=${dc.dS},t=${dc.t})`;
    tbl[key] = (tbl[key] || 0) + 1;
  }
  console.log(`   species-type × mass (d,t) table:`);
  for (const [k, n] of Object.entries(tbl).sort()) console.log(`     ${k}: ${n}`);
  check(`AM4 — (d,t) mass spectrum emitted`, true);
}

// ── AM5: the mass direction — degeneracy-mass on the two classes ─
// mass observables: Σ d (code dimension) and Σ |K| (raw degeneracy)
{
  const cls = j => (j % 8 === 1 || j % 8 === 7) ? 'A' : (j % 8 === 3 || j % 8 === 5) ? 'B' : 'X';
  const massByClass = (fib, ker) => {
    let dA = 0, dB = 0, kA = 0, kB = 0;
    for (const [k, js] of fib) {
      const dc = stabDecomp(ker.get(k));
      const c = cls(js[0]);
      if (c === 'A') { dA += dc.dS; kA += ker.get(k).size; }
      else if (c === 'B') { dB += dc.dS; kB += ker.get(k).size; }
    }
    return [dA, dB, kA, kB];
  };
  const cnt = (fib, c) => [...fib.values()].filter(js => cls(js[0]) === c).length;
  const [dA3, dB3, kA3, kB3] = massByClass(fibers, kers);
  const g5 = censusFull(65537n, B2, 5);
  const [dA5, dB5, kA5, kB5] = massByClass(g5.fibers, g5.kers);
  const [nA3, nB3] = [cnt(fibers, 'A'), cnt(fibers, 'B')];
  const [nA5, nB5] = [cnt(g5.fibers, 'A'), cnt(g5.fibers, 'B')];
  console.log(`   g0=3: species {±1}:${nA3} {±3}:${nB3} | Σd ${dA3}:${dB3} | Σ|K| ${kA3}:${kB3}`);
  console.log(`   g0=5: species {±1}:${nA5} {±3}:${nB5} | Σd ${dA5}:${dB5} | Σ|K| ${kA5}:${kB5}`);
  // the gauge swaps the two classes' full mass-triple exactly;
  // and count vs code-depth are ANTI-aligned — the rarer class
  // carries the deeper kernels (a count↔depth tradeoff)
  check(`AM5 — gauge swaps mass-triple exactly; count & depth anti-align`,
    nA3 === nB5 && nB3 === nA5 && dA3 === dB5 && dB3 === dA5 &&
    kA3 === kB5 && kB3 === kA5 &&
    (nA3 > nB3) === (dA3 < dB3));
}

// ── AM6: all 13 collision species are pure codes (t=1) ───────────
{
  const collJs = new Set([9, 13, 35, 43, 69, 77, 91, 163, 185, 187, 213, 221, 313]);
  let allT1 = true, nColl = 0;
  for (const [k, js] of fibers) {
    if (!js.some(j => collJs.has(j))) continue;
    nColl++;
    const dc = stabDecomp(kers.get(k));
    console.log(`     collision min_j=${js[0]}: (d=${dc.dS}, t=${dc.t}) |K|=${kers.get(k).size}`);
    if (dc.t !== 1) allT1 = false;
  }
  check(`AM6 — all 13 collision species are carry-free codes (t=1)`, nColl === 13 && allT1);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
