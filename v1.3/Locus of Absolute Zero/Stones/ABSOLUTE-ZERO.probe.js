'use strict';
// ABSOLUTE-ZERO.probe.js — the ideal-chain species' kernels are
// coordinate subspaces on the element's LIVE fold-coordinates;
// the zero-block species is the flatness floor (the absolute zero)
//
// BINARY-MASS gave every species kernel a binary mass (d,t) =
// (dim_F2 stabilizer, #cosets). ORIENTATION-SHAPE gave the fold's
// collapse law (jv constant on odd t for k ≤ v₂+1, ±v at k = v₂+2,
// alive above). The two stratifications are ONE:
//   the 7 all-even-fiber species are the ideal chain 2^s·U, one
//   per depth v₂ = 1..6 + the zero-block {0} ∪ 128·ℤ; each kernel
//   is the COORDINATE SUBSPACE on {0} ∪ {coords i ≥ v₂} — the free
//   bits sit exactly at the levels where jv is alive — and
//   d = winHi − v₂ verbatim (codim = v₂ − 1). The zero-block is
//   the absolute zero: the unique fiber on 0, flat through e=128,
//   its mass the chain's minimum.
//
// Checks (frame 65537, canonical window winLo=3, winHi=12, jMod=1024):
//   AZ1  control — 156 species; exactly 7 all-even fibers; all t=1
//   AZ2  verbatim — every even species' K is the coordinate
//        subspace with support {0} ∪ {i ≥ minv₂} (i.e. c_i = 0 for
//        1 ≤ i < v₂) — 0 violations
//   AZ3  the ladder d = winHi − v₂ on all 7 (codim = v₂ − 1)
//   AZ4  the zero-block fiber = {0} ∪ {128k : k = 1..7} exactly —
//        the 2^7-ideal ∪ {0}, unique species containing 0, chain's
//        minimal d
//   AZ5  flatness law verbatim — jv_j flat in t at level e = 2^k
//        ⟺ e | j, for all j < jMod, e ∈ {8,...,512} — 0 violations
//   AZ6  support boundary = fiber-min collapse boundary — for each
//        even species, at a min-v₂ representative: jv constant on
//        odd t for k ≤ v₂+1 and ±v alternating at k = v₂+2 — the
//        species' killed coords are the collapse zone OF THE
//        FIBER'S SHALLOWEST MEMBER (supp = union of the fiber's
//        nested live-sets) — verbatim
//   AZ7  the mechanism (sister-seat round 2): i ∈ supp(K) ⟺
//        a_i = 2·CO_i·w_i ≡ 0 mod 2^13 ⟺ v₂(w_i) ≥ 12 − i —
//        verbatim over EVERY element-coord cell of the ideal chain
//        (the kernel is the w-vector's graded complement; free
//        coords are where the coefficient vanishes, not where the
//        fold resolves — min-depth members literally have w_i = 0
//        there: the m=1 degeneration, not the e* collapse)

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
const v2f = n => { if (n === 0) return 99; let s = 0; while (!(n & 1)) { n >>= 1; s++; } return s; };
const bits = v => { const b = []; for (let i = 0; i < 16; i++) if (v & (1 << i)) b.push(i); return b; };

const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
const { fibers, kers } = censusFull(65537n, B2, 3);

// jv machinery (same as the census's inner loop, standalone for AZ5/AZ6)
const P = 65537n, p = 65537, g = Number(primRoot(P, 2n));
const ind = new Int32Array(p); { let x = 1; for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * g % p; } }
const jacCounts = e => { const c = new Int32Array(e);
  for (let x = 2; x < p; x++) c[(ind[x] + ind[(1 - x + p) % p]) % e]++; return c; };
const jvAt = (c, e, j) => { const n = e >> 1, jv = new Int32Array(n);
  for (let t = 0; t < n; t++) {
    let s = 0; for (let r = 0; r < 2; r++) s += c[(j * t + r * n) % e];
    jv[t] = 2 * c[(j * t) % e] - s;
  } return jv; };

const evens = []; // {mv, js, dc, K, supp}
for (const [k, js] of fibers) {
  if (!js.every(j => j % 2 === 0)) continue;
  const dc = stabDecomp(kers.get(k));
  const K = [...kers.get(k)];
  const supp = new Set(); for (const s of dc.S) bits(s).forEach(i => supp.add(i));
  evens.push({ mv: Math.min(...js.map(v2f)), js, dc, K, supp });
}
evens.sort((a, b) => a.mv - b.mv);

// ── AZ1: control ────────────────────────────────────────────────
check('AZ1 — 156 species; 7 all-even fibers; all t=1',
  fibers.size === 156 && evens.length === 7 && evens.every(e => e.dc.t === 1));

// ── AZ2: coordinate-subspace law — supp = {0} ∪ {i ≥ mv} ─────────
{
  let viol = 0;
  for (const e of evens) {
    const want = new Set([0]); for (let i = e.mv; i < 11; i++) want.add(i);
    // every S element supported inside want; each basis vector present; |K| = 2^|want|
    for (const s of e.dc.S) if (bits(s).some(i => !want.has(i))) viol++;
    for (const i of want) if (!e.dc.S.includes(1 << i)) viol++;
    if (e.K.length !== (1 << want.size)) viol++;
    if (!e.dc.ok) viol++;
  }
  check('AZ2 — every even species K = coord subspace on {0}∪[v₂,10], verbatim', viol === 0);
}

// ── AZ3: the ladder d = winHi − v₂ ───────────────────────────────
{
  const ok = evens.every(e => e.dc.dS === B2.winHi - e.mv);
  console.log('   ladder: ' + evens.map(e => `v₂${e.mv}→d${e.dc.dS}`).join(' '));
  check('AZ3 — d = 12 − v₂ on the whole ideal chain (codim = v₂−1)', ok);
}

// ── AZ4: the zero-block species = {0} ∪ 128·ℤ ────────────────────
{
  const zb = evens.find(e => e.js.includes(0));
  const want = [0, 128, 256, 384, 512, 640, 768, 896];
  const got = zb ? [...zb.js].sort((a, b) => a - b) : [];
  const only0 = evens.filter(e => e.js.includes(0)).length === 1;
  const minD = zb && Math.min(...evens.map(e => e.dc.dS)) === zb.dc.dS;
  console.log('   zero-block fiber: {' + got.join(',') + '}');
  check('AZ4 — zero-block = {0}∪{128k}, unique on 0, chain-minimal d',
    got.join(',') === want.join(',') && only0 && minD && zb.dc.dS === 5);
}

// ── AZ5: flatness law — jv flat in t ⟺ e | j ─────────────────────
{
  let viol = 0;
  for (let k = 3; k <= 9; k++) {
    const e = 1 << k, c = jacCounts(e);
    for (let j = 0; j < 1024; j++) {
      const jv = jvAt(c, e, j);
      const flat = jv.every(v => v === jv[0]);
      if (flat !== (j % e === 0)) viol++;
    }
  }
  check('AZ5 — jv flat at level e ⟺ e | j, verbatim (j<1024, e≤512)', viol === 0);
}

// ── AZ6: the support boundary IS the fold's collapse boundary ────
// jv on odd t: constant for k ≤ v₂+1 (σ-sample collapsed to a
// point — ORIENTATION-SHAPE's thin zone), ±v alternating at
// k = v₂+2 — structurally live even when v = 0. Killed kernel
// coords {1,...,v₂−1} = levels 3..v₂+1 = the collapse zone;
// supp coords i ≥ v₂ = the live zone. The species' code lives
// exactly on the coordinates where the fold resolves the element.
{
  let viol = 0;
  for (const e of evens) {
    const j = e.js.find(x => v2f(x) === e.mv); // a min-depth rep
    for (let k = 3; k <= Math.min(e.mv + 1, 12); k++) {
      const jv = jvAt(jacCounts(1 << k), 1 << k, j);
      const odd = []; for (let t = 1; t < jv.length; t += 2) odd.push(jv[t]);
      if (!odd.every(v => v === odd[0])) viol++;
    }
    if (e.mv + 2 <= 12) {
      const jv = jvAt(jacCounts(1 << (e.mv + 2)), 1 << (e.mv + 2), j);
      for (let t = 3; t < jv.length; t += 2) if (jv[t] !== -jv[t - 2]) viol++;
    }
  }
  check('AZ6 — killed coords {1..v₂−1} = collapse zone OF THE FIBER-MIN '
    + 'rep (constant odd-t k≤v₂+1, ±v at k=v₂+2), verbatim', viol === 0);
}

// ── AZ7: the mechanism — kernel = w's graded complement ─────────
// i ∈ supp(K) ⟺ a_i = 2·CO_i·w_i ≡ 0 mod 2^13 ⟺ v₂(w_i) ≥ 12−i,
// over EVERY element of every even species. The census coefficient
// a_i = 2·CO_i·w_i has v₂ = 1+i+v₂(w_i) (CO_i = ±2^i), so a_i ≡ 0
// mod 2^13 ⟺ v₂(w_i) ≥ 12−i — the graded vanishing frontier. The
// kernel is exactly the coordinate subspace on the vanishing
// coefficients; the fold-collapse boundary (AZ6) is why the
// frontier sits at v₂ for the fiber's min-depth members.
{
  // rebuild w-vectors standalone (same construction as censusFull)
  const m0i = ind[2], c0i = jacCounts(4);
  const invMi = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
    while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
    return Number(t < 0n ? t + BigInt(m) : t); };
  const cesI = {}; for (let k = 3; k <= 12; k++) cesI[1 << k] = jacCounts(1 << k);
  const foldI = (v, s, e, wts) => { const n = e / 2, kk = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
      kk[r % n] += wts[(r / n) | 0] * v[j]; } return kk; };
  const usumI = (k, hi) => { let s = 0; for (let j = 1; j < hi; j++) if (j % 2) s += k[j]; return s; };
  const frameWsI = j => {
    const mj = m0i * invMi(j, p - 1) % (p - 1);
    const s4 = (mj & 1) ? -1 : 1;
    let w = [s4 * (c0i[j % 4] - c0i[(3 * j) % 4]) / 2];
    for (const e of Object.keys(cesI).map(Number).sort((x, y) => x - y))
      w.push(usumI(foldI(jvAt(cesI[e], e, j), (2 * mj) % e, e, [1, -1]), e >> 2));
    return w;
  };
  const COi = Array.from({ length: 10 }, (_, i) => 2 ** i).concat([-(2 ** 10)]);
  const MODi = 8192, Nv2 = x => { if (x === 0) return 99; let s = 0, y = Math.abs(x);
    while (!(y & 1)) { y >>= 1; s++; } return s; };
  let viol = 0, cells = 0;
  for (const e of evens) {
    for (const j of e.js) {
      const ws = frameWsI(j);
      for (let i = 0; i < 11; i++) {
        const a = ((2 * COi[i] * ws[i]) % MODi + MODi) % MODi;
        const bound = Nv2(ws[i]) >= 12 - i;
        cells++;
        if (e.supp.has(i) !== (a === 0) || (a === 0) !== bound) viol++;
      }
    }
  }
  check(`AZ7 — i ∈ supp ⟺ a_i ≡ 0 ⟺ v₂(w_i) ≥ 12−i, verbatim `
    + `(${cells} cells, all even-species members)`, viol === 0);
}

console.log(`\n  ${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
