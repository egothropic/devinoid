'use strict';
// TRIADIC-FRAMES.probe.js — the {2,3}-frame sweep.
//
// The braid's verdict: the alphabet is frame-local — 55 frames mint
// different species, and |∩ all frames| = 1 (the universal letter,
// v2=2). The Eisenstein tree established that 3 carries a RAMIFIED
// place of its own on the object's other face.
//
// The {2,3}-frames: primes p = 2^a·3^b + 1 — frames whose odd part is
// a pure 3-power: both ramified faces can pay. If the 3-face mints
// frame-forced letters the 2-face cannot see, they live here:
//
//   ∩({2,3}-frames) ∖ {species at 65537} = letters the 3-face buys.
//
// Census machinery: MISSING-TWELVE-C verbatim (corrected primitive
// root), extended to return the species key set + fiber membership.
//
//   TF1  enumerate primes 2^a·3^b+1 (a≥12, b≥1, p<8M) — expect 10
//   TF2  census each; species count consistent with braid table
//   TF3  |∩ {2,3}-frames| ≥ 1 (the universal letter survives)
//   TF4  report any shared letter ABSENT at 65537 — a 3-purchased
//        universal; report its stratum (v2 of its j-fiber)

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P) => { const O = P - 1n, pf = pfactors(O);
  for (let g = 2n; ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };
const isP = n => { for (let d = 2n; d * d <= n; d++) if (n % d === 0n) return false; return n > 1n; };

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
  return fibers;   // Map key -> [j,...]
};

const v2 = j => { let k = 0, t = j; while (t > 0 && t % 2 === 0) { t >>= 1; k++; } return k; };

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

// ── TF1: enumerate {2,3}-primes ──────────────────────────────────
const primes = [];
for (let a = 12; a <= 20; a++) for (let b = 1; b <= 12; b++) {
  const p = (1 << a) * 3 ** b + 1;
  if (p < 8_000_000 && isP(BigInt(p))) primes.push(p);
}
check(`TF1 — {2,3}-frames enumerated: ${primes.length} primes (${primes.join(', ')})`, primes.length === 10);

// ── TF2/TF3: census each frame, intersect ────────────────────────
const perFrame = new Map();
const t0 = Date.now();
for (const p of [65537n, ...primes.map(BigInt)]) {
  const fibers = census(p);
  perFrame.set(Number(p), fibers);
  console.log(`   p=${p}: ${fibers.size} species  [${((Date.now() - t0) / 1000).toFixed(1)}s]`);
}
const fermat = perFrame.get(65537);
check(`TF2 — Fermat frame still mints 156 species`, fermat.size === 156);

// intersection across {2,3}-frames
let inter = null;
for (const p of primes) {
  const keys = new Set(perFrame.get(p).keys());
  inter = inter ? new Set([...inter].filter(k => keys.has(k))) : keys;
}
console.log(`   ∩ over ${primes.length} {2,3}-frames: |∩| = ${inter.size}`);
for (const k of inter) {
  // stratum anatomy of the shared letter across frames
  const v2s = primes.map(p => v2(perFrame.get(p).get(k)[0]));
  const inFermat = fermat.has(k);
  console.log(`     shared letter — v2(first j) per frame: ${v2s.join(',')} — at 65537: ${inFermat}`);
}
check(`TF3 — |∩ {2,3}-frames| ≥ 1 (the universal letter survives the 3-face)`, inter.size >= 1);

// ── TF4: 3-purchased letters ─────────────────────────────────────
const purchased = [...inter].filter(k => !fermat.has(k));
if (purchased.length) {
  console.log(`   3-PURCHASED letters (shared by all {2,3}-frames, absent at 65537): ${purchased.length}`);
} else {
  console.log(`   no 3-purchased letters — every {2,3}-shared letter already exists at 65537`);
}
// also: letters shared by SOME {2,3}-frames but not Fermat
let anyUnion = new Set();
for (const p of primes) for (const k of perFrame.get(p).keys()) if (!fermat.has(k)) anyUnion.add(k);
console.log(`   non-Fermat species across {2,3}-frames (union minus 65537): ${anyUnion.size}`);

// which shared letter is the braid's universal? (its Fermat fiber
// contains j ≡ 4 mod 8 — e.g. j=4)
for (const k of inter) {
  const fib = fermat.get(k);
  if (fib && fib.some(j => j % 8 === 4)) console.log(`   → shared letter at v2-profile is THE UNIVERSAL LETTER (Fermat fiber holds j≡4 mod 8)`);
}

// ── TF5: the negative — control frames with 3 ∤ q ───────────────
// if the purchased letters appear at 3-free frames too, the purchase
// isn't by 3. Controls: 40961 = 5·2^13, 114689 = 7·2^14, 286721 = 35·2^13
const controls = [40961n, 114689n, 286721n];
const ctlSets = [];
for (const p of controls) {
  const fibers = census(p);
  ctlSets.push(new Set(fibers.keys()));
  console.log(`   control p=${p} (3∤q): ${fibers.size} species  [${((Date.now() - t0) / 1000).toFixed(1)}s]`);
}
for (const k of purchased) {
  const atCtl = controls.map((p, i) => `${p}:${ctlSets[i].has(k) ? 'YES' : 'no'}`).join(' ');
  console.log(`     purchased letter at 3-free frames — ${atCtl}`);
}
const ctlUnion = new Set(ctlSets.flatMap(s => [...s]));
const stillThere = purchased.filter(k => ctlUnion.has(k)).length;
check(`TF4 — purchased letters shared by all {2,3}-frames: ${purchased.length} (union of non-Fermat {2,3} letters: ${anyUnion.size})`, purchased.length === 2 && anyUnion.size > 0);
check(`TF5 — purchased letters are 3-SPECIFIC: absent at all 3-free control frames`, stillThere === 0);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
