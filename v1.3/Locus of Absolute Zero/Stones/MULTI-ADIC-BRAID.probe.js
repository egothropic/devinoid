'use strict';

// MULTI-ADIC-BRAID.probe.js — the species alphabet as a function of the
// adic frame. Deferred frontier, opened after THE-TWELVES resolved
// 156-vs-168 as a count-rhyme (frame-dependent: pure-dyadic minimum).
//
// The species key-space is SHARED across moduli: Fkey(kernel(avec(frameWs)))
// lands in the same mod-8192 kernel space for every prime p. So species
// SHAPES are comparable across frames — that is the braid: which
// kernel-shapes each adic modulus realizes over Z/1024.
//
// Frame requirement: the Jacobi-sum frames are e ∈ {8..4096}, all 2-power,
// so we need v2(p−1) ≥ 12  ⟺  p = q·2^a + 1, a ≥ 12, q odd.
//
//   BR0 calibration: p=65537 reproduces 156 species (the dyadic skeleton)
//   BR1 the count table: |S(p)|, odd/even split, vs (q, a)
//   BR2 skeleton persistence: S(65537) ⊆ S(p)? — do the dyadic letters
//       survive odd-part inflation?
//   BR3 the universal letters: ∩_p S(p) — species realized at EVERY frame
//   BR4 dependence structure: is |S| a function of q? of a? of q's
//       factorization? (the braid's organizing variable)
//
// Machinery verbatim from MISSING-TWELVE.probe.js, parametrized by p.
// Run: node MULTI-ADIC-BRAID.probe.js   (a≤17 cap keeps census ~minutes)

let passed = 0, failed = 0;
function check(name, cond) { if (cond) { passed++; console.log(`  ok   — ${name}`); } else { failed++; console.error(`  FAIL — ${name}`); } }

// ── primality (Miller–Rabin, fixed bases — sufficient < 3.3e24) ─────
const MR = n => { if (n < 2n) return false;
  for (const p of [2n,3n,5n,7n,11n,13n]) { if (n === p) return true; if (n % p === 0n) return false; }
  let d = n - 1n, r = 0n; while (!(d & 1n)) { d >>= 1n; r++; }
  for (const a of [2n,3n,5n,7n,11n,13n,17n,19n,23n]) { let x = 1n, b = a % n, e = d;
    while (e) { if (e & 1n) x = x * b % n; b = b * b % n; e >>= 1n; }
    if (x === 1n || x === n - 1n) continue; let ok = false;
    for (let i = 1n; i < r; i++) { x = x * x % n; if (x === n - 1n) { ok = true; break; } }
    if (!ok) return false; } return true; };

// ── the braid family: q·2^a+1 prime, a≥12, cap a≤17 for census cost ──
const FAMILY = [];
for (let q = 1; q <= 63; q += 2) for (let a = 12; a <= 17; a++) {
  const p = Number(BigInt(q) * (1n << BigInt(a)) + 1n);
  if (MR(BigInt(p))) FAMILY.push({ q, a, p });
}
FAMILY.sort((u, v) => u.q - v.q || u.a - v.a);
console.log(`══ the braid family — ${FAMILY.length} primes, a≤17 ══`);

// ── species machinery (verbatim, parametrized by P) ────────────────
const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
  while (nr) { const q2 = r / nr; [t, nt] = [nt, t - q2 * nt]; [r, nr] = [nr, r - q2 * nr]; }
  return Number(t < 0n ? t + BigInt(m) : t); };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };

function census(P) {
  const ORD = BigInt(P) - 1n, PF = pfactors(ORD);
  // primitive root: g^((p−1)/r) ≠ 1 for EVERY prime r | p−1 — the
  // Legendre-only test (r=2) silently degrades at composite odd parts.
  const g0 = (() => { for (let g = 2n; ; g++) if (PF.every(r => powmod(g, ORD / r, ORD + 1n) !== 1n)) return g; })();
  const p = P, G0 = Number(g0);
  const ind = new Int32Array(p);
  { let x = 1; for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * G0 % p; } }
  const jacCounts = e => { const c = new Int32Array(e);
    for (let x = 2; x < p; x++) c[(ind[x] + ind[(1 - x + p) % p]) % e]++; return c; };
  const shift = (v, s, e) => { const n = e >> 1, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (j + s) % e;
      if (r < n) k[r] += v[j]; else k[r - n] -= v[j]; } return k; };
  const oddsum = (k, hi) => { let s = 0; for (let j = 1; j < hi; j += 2) s += k[j]; return s; };
  const m0 = ind[2], c4 = jacCounts(4), ces = {};
  for (let e = 8; e <= 4096; e <<= 1) ces[e] = jacCounts(e);
  const frameWs = j => {
    const mj = m0 * invMod(j, p - 1) % (p - 1);
    const s4 = (mj & 1) ? -1 : 1;
    const w = [s4 * (c4[j % 4] - c4[(3 * j) % 4]) / 2];
    for (const e of Object.keys(ces).map(Number).sort((x, y) => x - y)) {
      const c = ces[e], n = e >> 1, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) jv[t] = c[(j * t) % e] - c[(j * t + n) % e];
      w.push(oddsum(shift(jv, (2 * mj) % e, e), e >> 2));
    }
    return w;
  };
  const NW = 11;
  const CO = Array.from({ length: NW - 1 }, (_, i) => 1 << i).concat([-(1 << 10)]);
  const avec = ws => CO.map((c, i) => ((2 * c * ws[i]) % 8192 + 8192) % 8192);
  const kernel = a => {
    const F = new Set(), A = a.slice(0, 5), B = a.slice(5), sa = new Map();
    for (let bits = 0; bits < 32; bits++) { let s = 0;
      for (let i = 0; i < 5; i++) if (bits >> i & 1) s += A[i];
      const k = s % 8192; if (!sa.has(k)) sa.set(k, []); sa.get(k).push(bits); }
    for (let bits = 0; bits < 64; bits++) { let s = 0;
      for (let i = 0; i < 6; i++) if (bits >> i & 1) s += B[i];
      const need = (-s % 8192 + 8192) % 8192;
      for (const ab of sa.get(need) || []) F.add(ab | (bits << 5)); }
    return F;
  };
  const Fkey = F => [...F].sort((a, b) => a - b).join(',');
  const specOf = new Array(1024), fibers = new Map();
  for (let j = 0; j < 1024; j++) {
    const a = avec(frameWs(j));
    const F = kernel(a); if (!F.size) continue;
    const k = Fkey(F);
    specOf[j] = k;
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
  }
  // odd/even split: an "even" species = a fiber all of whose j are even
  let even = 0;
  for (const fib of fibers.values()) if (fib.every(j => (j & 1) === 0)) even++;
  return { keys: new Set(fibers.keys()), count: fibers.size, even, specOf };
}

// ── BR0 + BR1: the sweep ───────────────────────────────────────────
console.log('══ BR0/BR1 — the count table ══');
const S = new Map();   // p -> {keys, count, even, specOf}
const tAll = Date.now();
for (const { q, a, p } of FAMILY) {
  const t0 = Date.now();
  const r = census(p);
  S.set(p, r);
  console.log(`   q=${String(q).padStart(2)}  a=${a}  p=${String(p).padStart(8)}  |S|=${String(r.count).padStart(3)}  odd=${String(r.count - r.even).padStart(3)}  even=${String(r.even).padStart(3)}  (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}
console.log(`   sweep total: ${((Date.now() - tAll) / 1000).toFixed(0)}s`);
check('BR0 — p=65537 reproduces 156 species', S.get(65537).count === 156);
check('BR1 — every frame yields a nonempty alphabet', [...S.values()].every(r => r.count > 0));

// ── BR2: skeleton persistence — does the dyadic alphabet embed? ────
console.log('══ BR2 — the dyadic skeleton at other frames ══');
const SKEL = S.get(65537).keys;
let fullEmbed = 0;
for (const { q, a, p } of FAMILY) {
  if (p === 65537) continue;
  const r = S.get(p);
  let hit = 0; for (const k of SKEL) if (r.keys.has(k)) hit++;
  if (hit === SKEL.size) fullEmbed++;
  console.log(`   q=${String(q).padStart(2)}  a=${a}  p=${String(p).padStart(8)}  skeleton keys present: ${hit}/156`);
}
console.log(`   frames where the full 156 embeds: ${fullEmbed}/${FAMILY.length - 1}`);

// ── BR3: the universal letters — species at EVERY frame ────────────
console.log('══ BR3 — species realized at every frame (the invariant core) ══');
const allKeys = FAMILY.map(({ p }) => S.get(p).keys);
const universal = new Set([...allKeys[0]].filter(k => allKeys.every(s => s.has(k))));
console.log(`   |∩ S(p)| over all ${FAMILY.length} frames = ${universal.size}`);
const inSkel = [...universal].filter(k => SKEL.has(k)).length;
console.log(`   of which dyadic-skeleton: ${inSkel}`);

// ── BR4: dependence structure — what organizes |S|? ────────────────
console.log('══ BR4 — what organizes the count? ══');
// group by q: same odd part, different a — does |S| track q or a?
const byQ = new Map();
for (const { q, a, p } of FAMILY) {
  if (!byQ.has(q)) byQ.set(q, []);
  byQ.get(q).push({ a, count: S.get(p).count });
}
for (const [q, rows] of byQ) {
  const spread = rows.map(r => `${r.a}:${r.count}`).join('  ');
  const min = Math.min(...rows.map(r => r.count)), max = Math.max(...rows.map(r => r.count));
  console.log(`   q=${String(q).padStart(2)}  a:|S|  ${spread}   ${rows.length > 1 ? `Δ=${max - min}` : ''}`);
}
// factorization of q vs count (single-prime odd parts vs composite)
const singleQ = FAMILY.filter(({ q }) => MR(BigInt(q)));
const compQ = FAMILY.filter(({ q }) => !MR(BigInt(q)) && q > 1);
if (singleQ.length && compQ.length) {
  const ms = singleQ.reduce((s, { p }) => s + S.get(p).count, 0) / singleQ.length;
  const mc = compQ.reduce((s, { p }) => s + S.get(p).count, 0) / compQ.length;
  console.log(`   mean |S| — prime odd parts (${singleQ.length}): ${ms.toFixed(1)}  composite odd parts (${compQ.length}): ${mc.toFixed(1)}`);
}

console.log(`\n${passed} ok, ${failed} FAIL`);
process.exit(failed ? 1 : 0);
