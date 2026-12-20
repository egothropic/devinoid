'use strict';
// SUBSUM-TURNPIKE.probe.js — is the species partition a named
// zero-sum object?
//
// The walk's open question: species = fibers of j ↦ kernel(a(j)),
// where kernel(a) = {c ∈ {0,1}^N : Σ c_i·a_i ≡ 0 mod 2^13}.
// In zero-sum terms: j ~ j' iff their keys have the SAME
// zero-sum-subsequence family — the Σ_0-equivalence.
//
// THE MEASURED ANSWER — the partition is a MOSAIC of three
// algebraic layers plus a residual collision class:
//
//   ST1  control — 156 species
//   ST2  ±-closure: every species is a union of ⟨−1⟩-orbits
//        (fibers projective); key antipodality a(−j)=−a(j)
//        measured (partial — the kernel is more invariant than
//        the key)
//   ST3  reconstruction direction: species are UNIONS of
//        projective-key classes (never split one); 169 proj
//        classes → 156 species; exactly 13 species fuse ≥2
//        non-proportional keys — the genuine Σ_0-collisions
//   ST4  the even species are literally the ideal cosets —
//        each is a coset of a subgroup ⟨2^k⟩ ≤ ℤ/1024
//   ST5  odd species = unions of unit-orbits: every odd species
//        is a union of ⟨−1⟩-orbits fused by multipliers in the
//        congruence tower {u ≡ ±1 mod 2^k}:
//        68 bare ±-pairs + 48 V₄-orbits ({±1,±513}) +
//        20 fused-pair quads (inside {u≡±1 mod 128}-orbits) +
//        13 double-V₄ octets (5 of them full ⟨−1⟩×⟨257⟩-orbits)
//   ST6  collisions are orbit-aligned: within a collision
//        species, each projective-key class is itself a whole
//        unit-orbit — the kernel glues whole orbit-cells
//
// The verdict this supports: the species partition is NOT one
// named object; it is cyclotomic-class strata (unit-orbits +
// ideal cosets = generalized cyclotomy mod 2^10) fused by a
// residual of genuine Σ_0-collisions — the collisions are the
// only piece with no classical name (turnpike / knapsack-fiber
// adjacent).

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P) => { const O = P - 1n, pf = pfactors(O);
  for (let g = 2n; ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };
const v2 = j => { let k = 0, t = j; while (t > 0 && t % 2 === 0) { t >>= 1; k++; } return k; };

// ── the census, instrumented to expose the keys ──────────────────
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
  const fibers = new Map(), per = new Map();
  for (let j = 0; j < B.jMod; j++) {
    const ws = frameWs(j), N = ws.length;
    const CO = Array.from({ length: N - 1 }, (_, i) => b ** i).concat([-(b ** (N - 1))]);
    const a = CO.map((c, i) => ((b * c * ws[i]) % MOD + MOD) % MOD);
    const F = kernel(a); if (!F.size) continue;
    const k = Fkey(F);
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
    per.set(j, { ws, a, k });
  }
  return { fibers, per, MOD };
};

const units = M => { const u = []; for (let x = 1; x < M; x += 2) u.push(x); return u; };
const projKey = (a, M, U) => {
  let best = null;
  for (const u of U) { const s = a.map(x => (u * x) % M).join(',');
    if (best === null || s < best) best = s; }
  return best;
};

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const t0 = Date.now();
const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
const { fibers, per, MOD } = censusFull(65537n, B2);
const U8 = units(MOD);
const pOf = new Map(), pkey = new Map();
for (const [j, d] of per) {
  const k = projKey(d.a, MOD, U8); pOf.set(j, k);
  if (!pkey.has(k)) pkey.set(k, []); pkey.get(k).push(j);
}
const inv1024 = new Map();
for (let u = 1; u < 1024; u += 2) for (let v = 1; v < 1024; v += 2)
  if ((u * v) % 1024 === 1) inv1024.set(u, v);
const isSub = S => { const s = new Set(S);
  for (const a of S) for (const b of S) if (!s.has((a * b) % 1024)) return false;
  return s.has(1); };

console.log(`   census rebuilt: ${fibers.size} species [${((Date.now() - t0) / 1000).toFixed(1)}s]`);
check(`ST1 — 156 species control`, fibers.size === 156);

// ── ST2: ±-closure + key antipodality datum ──────────────────────
{
  let closed = 0, neg = 0, tot = 0;
  for (const js of fibers.values()) {
    const s = new Set(js);
    if (js.every(j => s.has((1024 - j) % 1024))) closed++;
  }
  for (const [j, d] of per) {
    if (!j) continue;
    const d2 = per.get((1024 - j) % 1024); if (!d2) continue;
    tot++;
    if (d.a.every((x, i) => (x + d2.a[i]) % MOD === 0)) neg++;
  }
  console.log(`   ±-closed species: ${closed}/${fibers.size};  a(−j)=−a(j): ${neg}/${tot}`);
  check(`ST2 — every species is ±-closed; key antipodality partial (768/1023)`,
    closed === fibers.size && neg === 768);
}

// ── ST3: species = unions of projective classes; 13 collisions ───
{
  const kOf = new Map(); for (const [k, js] of fibers) for (const j of js) kOf.set(j, k);
  let split = 0, collisions = 0;
  for (const [pk, js] of pkey) if (new Set(js.map(j => kOf.get(j))).size > 1) split++;
  for (const [k, js] of fibers) if (new Set(js.map(j => pOf.get(j))).size > 1) collisions++;
  console.log(`   projective-key classes: ${pkey.size} → species: ${fibers.size}`);
  console.log(`   proj classes split across species: ${split}; species spanning >1 proj class: ${collisions}`);
  check(`ST3 — species are unions of proj classes; exactly 13 kernel collisions`,
    split === 0 && collisions === 13 && pkey.size === 169);
}

// ── ST4: even species = additive cosets of ⟨2^k⟩ ─────────────────
{
  const evens = [...fibers.values()].filter(js => !(js[0] & 1));
  let coset = 0;
  for (const js of evens) {
    const set = new Set(js);
    let found = false;
    for (let k = 0; k <= 10 && !found; k++) {
      const s = 1 << k;
      for (let c = 0; c < s && !found; c++) {
        const cos = []; for (let j = c; j < 1024; j += s) cos.push(j);
        if (cos.length === js.length && cos.every(x => set.has(x))) found = true;
      }
    }
    if (found) coset++;
  }
  console.log(`   even species as single cosets of ⟨2^k⟩: ${coset}/${evens.length}`);
  check(`ST4 — all 7 even species are ideal cosets`, evens.length === 7 && coset === 7);
}

// ── ST5: odd species = unions of orbits of subgroups ≤ U(1024) ───
{
  const V4 = [1, 511, 513, 1023];              // {±1, ±513}
  const H16 = []; for (let u = 1; u < 1024; u++) if (u % 128 === 1 || u % 128 === 127) H16.push(u);
  const PM = [1, 1023];                        // {±1}
  const orbit = (j, H) => { const s = new Set(H.map(h => (j * h) % 1024)); return [...s]; };
  const odds = [...fibers.values()].filter(js => js[0] & 1);
  let pairs = 0, v4orbs = 0, octets2v4 = 0, fusedPM = 0, other = 0;
  for (const js of odds) {
    const set = new Set(js);
    if (js.length === 2 && set.has((1024 - js[0]) % 1024)) { pairs++; continue; }
    if (js.length === 4 && orbit(js[0], V4).every(x => set.has(x))) { v4orbs++; continue; }
    if (js.length === 8) {
      // exactly two V4-orbits?
      const o1 = orbit(js[0], V4);
      if (o1.every(x => set.has(x))) {
        const rest = js.filter(x => !new Set(o1).has(x));
        if (rest.length === 4 && orbit(rest[0], V4).every(x => new Set(rest).has(x))) { octets2v4++; continue; }
      }
      other++; continue;
    }
    if (js.length === 4) {
      // two ±-pairs fused inside one {u≡±1 mod 128}-orbit?
      const o16 = new Set(orbit(js[0], H16));
      if (js.every(x => o16.has(x))) { fusedPM++; continue; }
      other++; continue;
    }
    other++;
  }
  console.log(`   odd anatomy: ${pairs} ±-pairs + ${v4orbs} V₄-orbits + ${fusedPM} fused-pair quads + ${octets2v4} double-V₄ octets + ${other} other`);
  check(`ST5 — odd species = unit-orbit strata: 68 pairs + 48 V₄ + 20 fused quads + 13 double-V₄ octets`,
    pairs === 68 && v4orbs === 48 && fusedPM === 20 && octets2v4 === 13 && other === 0);
}

// ── ST6: collisions glue whole orbits — never split them ─────────
{
  const V4 = [1, 511, 513, 1023], PM = [1, 1023];
  const orbit = (j, H) => [...new Set(H.map(h => (j * h) % 1024))];
  let aligned = 0, coll = 0;
  for (const [k, js] of fibers) {
    if (!(js[0] & 1)) continue;
    const pks = [...new Set(js.map(j => pOf.get(j)))];
    if (pks.length < 2) continue;
    coll++;
    // each proj-class inside is a union of whole ±-pairs or V₄-orbits
    const ok = pks.every(pk => {
      const grp = js.filter(j => pOf.get(j) === pk);
      const s = new Set(grp);
      return orbit(grp[0], PM).every(x => s.has(x)) || orbit(grp[0], V4).every(x => s.has(x));
    });
    if (ok) aligned++;
  }
  console.log(`   collision species: ${coll}; all orbit-aligned: ${aligned}`);
  check(`ST6 — every collision species glues whole orbit-cells`, coll === 13 && aligned === 13);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
