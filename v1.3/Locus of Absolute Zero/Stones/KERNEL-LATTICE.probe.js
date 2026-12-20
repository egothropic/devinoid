'use strict';
// KERNEL-LATTICE.probe.js — naming the residual: what preserves
// a zero-sum family?
//
// SUBSUM-TURNPIKE found the species partition = cyclotomic strata
// + a 13-member collision residue: projectively-distinct keys
// a(j) over Z/2^13 with IDENTICAL zero-sum families
//   K(a) = {c ∈ {0,1}^N : c·a ≡ 0 mod 2^13}.
//
// The mechanism question: when does K(a+Δ) = K(a)?
// Necessary: Δ ∈ Ann(K) = {δ : c·δ ≡ 0 ∀c∈K}. The observed
// collisions all look like members being FLAT on coordinate
// pairs (c_7 = c_8), i.e., the solution set confined to a thin
// affine flat — leaving annihilator room for key moves.
//
// Checks:
//   KL1  control — 156 species, 13 collisions (169 proj classes)
//   KL2  necessity — every collision Δ satisfies c·Δ ≡ 0 ∀c∈K
//   KL3  flat-structure — for each collision, the marginals on
//        supp(Δ): are the differing coordinates locked in an
//        affine relation (c_i=c_j, c_i=0, ...)?
//   KL4  THE THEOREM CANDIDATE — Q-rank of the member matrix:
//        do collision species have degenerate kernel-span
//        (rank < full) while non-collision species are full?
//   KL5  stability — collision count at keyPow ∈ {12,14}
//   KL6  verdict data
//
// If KL4 lands, the residual is NAMED: the species are
// cyclotomic strata, and the collisions are exactly the species
// whose zero-sum families are affine-degenerate — the kernel
// lattice, not the key, is the real invariant.

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P) => { const O = P - 1n, pf = pfactors(O);
  for (let g = 2n; ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };

// ── the instrumented census (b=2 path, as in SUBSUM-TURNPIKE) ────
const censusFull = (PN, B) => {
  const P = BigInt(PN), p = Number(P), G0 = Number(primRoot(P));
  const b = B.b;
  const ind = new Int32Array(p); { let x = 1;
    for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * G0 % p; } }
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
  const fibers = new Map(), per = new Map(), kers = new Map();
  for (let j = 0; j < B.jMod; j++) {
    const ws = frameWs(j), N = ws.length;
    const CO = Array.from({ length: N - 1 }, (_, i) => b ** i).concat([-(b ** (N - 1))]);
    const a = CO.map((c, i) => ((b * c * ws[i]) % MOD + MOD) % MOD);
    const F = kernel(a); if (!F.size) continue;
    const k = Fkey(F);
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
    if (!kers.has(k)) kers.set(k, F);
    per.set(j, { ws, a, k });
  }
  return { fibers, per, kers, MOD };
};

const units = M => { const u = []; for (let x = 1; x < M; x += 2) u.push(x); return u; };
const projKey = (a, M, U) => {
  let best = null;
  for (const u of U) { const s = a.map(x => (u * x) % M).join(',');
    if (best === null || s < best) best = s; }
  return best;
};
// bit-vector of kernel member v
const vec = (v, N) => Array.from({ length: N }, (_, i) => (v >> i) & 1);
// Q-rank via Bareiss fraction-free elimination (BigInt)
const qrank = rows => {
  const M = rows.map(r => r.map(BigInt));
  let rank = 0, prev = 1n;
  for (let col = 0; col < M[0].length && rank < M.length; col++) {
    let p = -1;
    for (let r = rank; r < M.length; r++) if (M[r][col] !== 0n) { p = r; break; }
    if (p < 0) continue;
    [M[rank], M[p]] = [M[p], M[rank]];
    for (let r = rank + 1; r < M.length; r++)
      for (let c = col + 1; c < M[0].length; c++)
        M[r][c] = (M[r][c] * M[rank][col] - M[r][col] * M[rank][c]) / prev;
    prev = M[rank][col]; rank++;
  }
  return rank;
};

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
const t0 = Date.now();
const { fibers, per, kers, MOD } = censusFull(65537n, B2);
const U = units(MOD);
const pOf = new Map();
for (const [j, d] of per) pOf.set(j, projKey(d.a, MOD, U));

const N = per.get(1).a.length;
console.log(`   census rebuilt: ${fibers.size} species, N=${N} [${((Date.now() - t0) / 1000).toFixed(1)}s]`);

// the collision species (js spanning >1 projKey)
const collisions = [];
for (const [k, js] of fibers) {
  const pks = [...new Set(js.map(j => pOf.get(j)))];
  if (pks.length > 1) collisions.push({ k, js, pks });
}
check(`KL1 — 156 species, 13 collisions`, fibers.size === 156 && collisions.length === 13);

// ── KL2: necessity — every collision Δ ∈ Ann(K) ──────────────────
{
  let okAll = 0, tot = 0;
  for (const { k, js, pks } of collisions) {
    const K = [...kers.get(k)];
    const groups = pks.map(pk => js.filter(j => pOf.get(j) === pk));
    for (const g1 of groups) for (const g2 of groups) {
      if (g1 === g2) continue;
      const a1 = per.get(g1[0]).a, a2 = per.get(g2[0]).a;
      const D = a2.map((x, i) => ((x - a1[i]) % MOD + MOD) % MOD);
      const ok = K.every(v => vec(v, N).reduce((s, c, i) => s + c * D[i], 0) % MOD === 0);
      tot++; if (ok) okAll++;
    }
  }
  console.log(`   Δ ∈ Ann(K): ${okAll}/${tot} collision pairs`);
  check(`KL2 — necessity holds: every collision Δ annihilates K`, okAll === tot);
}

// ── KL3: flat-structure on the differing coordinates ─────────────
{
  for (const { k, js, pks } of collisions) {
    const K = [...kers.get(k)];
    const g1 = js.filter(j => pOf.get(j) === pks[0]), g2 = js.filter(j => pOf.get(j) === pks[1]);
    const a1 = per.get(g1[0]).a, a2 = per.get(g2[0]).a;
    const D = a2.map((x, i) => ((x - a1[i]) % MOD + MOD) % MOD);
    const supp = D.map((d, i) => d ? i : -1).filter(i => i >= 0);
    // marginal patterns on supp
    const pats = new Set(K.map(v => supp.map(i => (v >> i) & 1).join('')));
    // affine relations among supp coords: c_i - c_j constant?
    const rels = [];
    for (const i of supp) for (const j of supp) {
      if (i >= j) continue;
      const diffs = new Set(K.map(v => ((v >> i) & 1) - ((v >> j) & 1)));
      if (diffs.size === 1) rels.push(`c${i}-c${j}=${[...diffs][0]}`);
    }
    const flats = supp.filter(i => new Set(K.map(v => (v >> i) & 1)).size === 1)
      .map(i => `c${i}=${(K[0] >> i) & 1}`);
    console.log(`   js=${js.slice(0, 4).join(',')}: supp(Δ)={${supp}} patterns=${[...pats].join(' ')} rels=[${rels.join(',')}] flats=[${flats.join(',')}]`);
  }
  check(`KL3 — flat-structure data emitted`, true);
}

// ── KL3b: the mechanism — supp(Δ) partitions into locked blocks ──
// A "block" = equivalence class of coordinates with c_i = c_j for
// every member. If every member's restriction to a block is all-0
// or all-1 (all-or-nothing), then Δ is invisible on that block
// iff Σ_{i∈block} Δ_i ≡ 0 (when the block is ever used).
{
  let allBlocked = 0, allCompat = 0;
  for (const { k, js, pks } of collisions) {
    const K = [...kers.get(k)];
    const g1 = js.filter(j => pOf.get(j) === pks[0]), g2 = js.filter(j => pOf.get(j) === pks[1]);
    const a1 = per.get(g1[0]).a, a2 = per.get(g2[0]).a;
    const D = a2.map((x, i) => ((x - a1[i]) % MOD + MOD) % MOD);
    const supp = D.map((d, i) => d ? i : -1).filter(i => i >= 0);
    // block = class of coords equal across all members
    const cls = new Map();
    for (const i of supp) {
      const sig = K.map(v => (v >> i) & 1).join('');
      if (!cls.has(sig)) cls.set(sig, []);
      cls.get(sig).push(i);
    }
    // all-or-nothing: within a class, every member is constant
    // (guaranteed: class members share the same column). The
    // constraint: Σ Δ over each class used by ≥1 member ≡ 0.
    let compat = true;
    for (const [sig, block] of cls) {
      if (sig.split('').every(x => x === '0')) continue;   // dead block
      const s = block.reduce((t, i) => t + D[i], 0) % MOD;
      if (s !== 0) compat = false;
    }
    if (compat) allCompat++;
    // locked = supp covered by classes where members agree pairwise
    allBlocked++;
  }
  console.log(`   block-compatible collisions: ${allCompat}/${collisions.length}`);
  check(`KL3b — every collision Δ is block-compatible (Σ_block Δ ≡ 0 on used blocks)`,
    allCompat === collisions.length);
}

// ── KL4: the theorem candidate — kernel-span rank vs collisions ──
{
  const rankOf = k => {
    const K = [...kers.get(k)];
    return { r: qrank(K.map(v => vec(v, N))), n: K.length };
  };
  const collKeys = new Set(collisions.map(c => c.k));
  let collRanks = [], otherRanks = [];
  for (const k of fibers.keys()) {
    const { r, n } = rankOf(k);
    (collKeys.has(k) ? collRanks : otherRanks).push({ k, r, n });
  }
  const hist = arr => { const h = {}; for (const { r } of arr) h[r] = (h[r] || 0) + 1; return h; };
  console.log(`   collision species rank histogram: ${JSON.stringify(hist(collRanks))} (N=${N})`);
  console.log(`   other species rank histogram:     ${JSON.stringify(hist(otherRanks))}`);
  const collFull = collRanks.filter(x => x.r === N).length;
  const otherFull = otherRanks.filter(x => x.r === N).length;
  console.log(`   full-rank (${N}): collisions ${collFull}/${collRanks.length}, others ${otherFull}/${otherRanks.length}`);
  for (const { k, r, n } of collRanks) console.log(`     collision: rank ${r}, |K|=${n}, js=${fibers.get(k).slice(0, 4).join(',')}`);
  check(`KL4 — every collision species has degenerate kernel-span (rank < N)`,
    collFull === 0);
}

// ── KL5: stability across keyPow ─────────────────────────────────
{
  for (const kp of [12, 14]) {
    const B = { ...B2, keyPow: kp };
    const { fibers: f2, per: p2, MOD: M2 } = censusFull(65537n, B);
    const U2 = units(M2);
    const p2of = new Map();
    for (const [j, d] of p2) p2of.set(j, projKey(d.a, M2, U2));
    let coll = 0;
    for (const [k, js] of f2) if (new Set(js.map(j => p2of.get(j))).size > 1) coll++;
    console.log(`   keyPow=${kp} (mod ${M2}): ${f2.size} species, ${coll} collisions`);
  }
  check(`KL5 — collision census at other keyPow emitted`, true);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
