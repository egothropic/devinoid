'use strict';
// MISSING-TWELVE-C — the multi-adic test.
// Two negatives banked: identity-only descent; trivial bit-symmetry.
// Remaining hypothesis: the missing 12 species are FRAME-dependent —
// invisible at p=65537, visible at another adic modulus.
// Census the species at other primes with 4096 | p−1.
const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
// g must satisfy g^((p−1)/r) ≠ 1 for EVERY prime r | p−1 — not just the
// Legendre test at r=2 (which passes only when p−1 is a pure 2-power).
const primRoot = (P) => { const O = P - 1n, pf = pfactors(O);
  for (let g = 2n; ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };

const census = (PN) => {
  const P = BigInt(PN), ORD = P - 1n, p = Number(P), G0 = Number(primRoot(P));
  const ind = new Int32Array(p); { let x = 1;
    for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * G0 % p; } }
  const jacCounts = e => { const c = new Int32Array(e);
    for (let x = 2; x < p; x++) c[(ind[x] + ind[(1 - x + p) % p]) % e]++; return c; };
  const shift = (v, s, e) => { const n = e >> 1, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (j + s) % e;
      if (r < n) k[r] += v[j]; else k[r - n] -= v[j]; } return k; };
  const oddsum = (k, hi) => { let s = 0; for (let j = 1; j < hi; j += 2) s += k[j]; return s; };
  const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
    while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
    return Number(t < 0n ? t + BigInt(m) : t); };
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
  const fibers = new Map();
  for (let j = 0; j < 1024; j++) {
    const F = kernel(avec(frameWs(j))); if (!F.size) continue;
    const k = Fkey(F);
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
  }
  let odd = 0, even = 0;
  for (const f of fibers.values()) (f[0] & 1) ? odd++ : even++;
  return { n: fibers.size, odd, even };
};

console.log('══ species census across adic moduli ══');
// primes with 4096 | p−1 (same window structure as 65537)
const primes = [65537, 786433, 12289, 40961, 61441, 114689];
for (const PN of primes) {
  // primality gate
  let isP = PN > 1;
  for (let d = 2n; d * d <= BigInt(PN); d++) if (BigInt(PN) % d === 0n) { isP = false; break; }
  if (!isP) { console.log(`   p=${PN}: composite — skipped`); continue; }
  if ((PN - 1) % 4096 !== 0) { console.log(`   p=${PN}: p−1 not ≡0 mod 4096 — skipped`); continue; }
  const t0 = Date.now();
  const r = census(PN);
  console.log(`   p=${PN}: ${r.n} species (${r.odd} odd + ${r.even} even)  [${((Date.now()-t0)/1000).toFixed(1)}s]`);
}
