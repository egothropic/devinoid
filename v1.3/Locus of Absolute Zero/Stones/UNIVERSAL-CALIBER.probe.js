'use strict';
// UNIVERSAL-CALIBER.probe.js — is the universal letter's v_2 = 2 level
// the INSTRUMENT'S caliber, or the object's own level?
//
// The braid's one frame-invariant species is the v_2=2 stratum. The
// caliber conjecture: the census reads at fold-depth 2 — shift folds
// (÷2), oddsum reads the quarter window (÷4 = ÷pi^4) — so v_2=2 is
// where the instrument's own resolution lives, and every frame must
// mint a letter there.
//
// Falsifiable variant: change the read window's depth.
//   oddsum window hi = e >> d  for d ∈ {1, 2, 3}
//   d=2 is the published instrument (control → v_2=2 must reproduce)
//   d=1 (half-read, shallower) → predicts universal letter at v_2=1
//   d=3 (eighth-read, deeper)  → predicts universal letter at v_2=3
//        = the octonion level, the ladder's terminus
//
//   UC1 d=2 control: universal letter = v_2=2 stratum (replicates braid)
//   UC2 d=3: universal letter = v_2=3 stratum (all j≡8 mod 16 → 1 key,
//      in every frame's alphabet)
//   UC3 d=1: universal letter = v_2=1 stratum
//   Movement in BOTH directions = the caliber mechanism confirmed.

const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
  while (nr) { const q2 = r / nr; [t, nt] = [nt, t - q2 * nt]; [r, nr] = [nr, r - q2 * nr]; }
  return Number(t < 0n ? t + BigInt(m) : t); };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const MR = n => { if (n < 2n) return false;
  for (const p of [2n,3n,5n,7n,11n,13n]) { if (n === p) return true; if (n % p === 0n) return false; }
  let d = n - 1n, r = 0n; while (!(d & 1n)) { d >>= 1n; r++; }
  for (const a of [2n,3n,5n,7n,11n,13n,17n,19n,23n]) { let x = 1n, b = a % n, e = d;
    while (e) { if (e & 1n) x = x * b % n; b = b * b % n; e >>= 1n; }
    if (x === 1n || x === n - 1n) continue; let ok = false;
    for (let i = 0n; i < r; i++) { x = x * x % n; if (x === n - 1n) { ok = true; break; } }
    if (!ok) return false; } return true; };

// the braid family — same 32 frames as the corrected sweep
const FAMILY = [];
for (let q = 1; q <= 63; q += 2) for (let a = 12; a <= 17; a++) {
  const p = Number(BigInt(q) * (1n << BigInt(a)) + 1n);
  if (MR(BigInt(p))) FAMILY.push({ q, a, p });
}
FAMILY.sort((u, v) => u.q - v.q || u.a - v.a);

// per-frame shared data: ind[], jacCounts — built once, reused across depths
function frameData(P) {
  const ORD = BigInt(P) - 1n, PF = pfactors(ORD);
  const g0 = (() => { for (let g = 2n; ; g++) if (PF.every(r => powmod(g, ORD / r, ORD + 1n) !== 1n)) return g; })();
  const G0 = Number(g0), ind = new Int32Array(P);
  { let x = 1; for (let e = 0; e < P - 1; e++) { ind[x] = e; x = x * G0 % P; } }
  const jacCounts = e => { const c = new Int32Array(e);
    for (let x = 2; x < P; x++) c[(ind[x] + ind[(1 - x + P) % P]) % e]++; return c; };
  const ces = {}; for (let e = 8; e <= 4096; e <<= 1) ces[e] = jacCounts(e);
  return { P, ind, c4: jacCounts(4), ces, m0: ind[2] };
}
const shift = (v, s, e) => { const n = e >> 1, k = new Int32Array(n);
  for (let j = 0; j < v.length; j++) { const r = (j + s) % e;
    if (r < n) k[r] += v[j]; else k[r - n] -= v[j]; } return k; };
const oddsum = (k, hi) => { let s = 0; for (let j = 1; j < hi; j += 2) s += k[j]; return s; };
const NW = 11;
const CO = Array.from({ length: NW - 1 }, (_, i) => 1 << i).concat([-(1 << 10)]);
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

// census with read depth d: oddsum window hi = e >> d
function census(fd, d) {
  const { P, ind, c4, ces, m0 } = fd;
  const frameWs = j => {
    const mj = m0 * invMod(j, P - 1) % (P - 1);
    const s4 = (mj & 1) ? -1 : 1;
    const w = [s4 * (c4[j % 4] - c4[(3 * j) % 4]) / 2];
    for (const e of Object.keys(ces).map(Number).sort((x, y) => x - y)) {
      const c = ces[e], n = e >> 1, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) jv[t] = c[(j * t) % e] - c[(j * t + n) % e];
      w.push(oddsum(shift(jv, (2 * mj) % e, e), e >> d));
    }
    return w;
  };
  const specOf = new Array(1024), fibers = new Map();
  for (let j = 0; j < 1024; j++) {
    const a = CO.map((c, i) => ((2 * c * frameWs(j)[i]) % 8192 + 8192) % 8192);
    const F = kernel(a); if (!F.size) continue;
    const k = Fkey(F);
    specOf[j] = k;
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
  }
  return { keys: new Set(fibers.keys()), specOf, count: fibers.size };
}
const v2 = j => { let k = 0, t = j; while (t > 0 && !(t & 1)) { t >>= 1; k++; } return k; };
const stratumOf = k => { for (let j = 0; j < 1024; j++) if (v2(j) === k) return j; return -1; };

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

// build frame data once
console.log(`══ caliber sweep — ${FAMILY.length} frames × depths {1,2,3} ══`);
const FD = FAMILY.map(({ p }) => frameData(p));

for (const d of [2, 3, 1]) {
  console.log(`\n── read depth d=${d} (oddsum window e>>${d}) ──`);
  const S = FD.map(fd => census(fd, d));
  // universal letters: ∩ over all frames
  const allKeys = S.map(s => s.keys);
  const universal = new Set([...allKeys[0]].filter(k => allKeys.every(s => s.has(k))));
  console.log(`   |∩ S(p)| over ${FAMILY.length} frames = ${universal.size}`);
  // which strata do the universal keys live on (at the Fermat frame's specOf)?
  const ferm = S[FAMILY.findIndex(f => f.p === 65537)];
  const uniStrata = new Set();
  for (let j = 1; j < 1024; j++) if (ferm.specOf[j] && universal.has(ferm.specOf[j])) uniStrata.add(v2(j));
  console.log(`   universal letters' strata at Fermat frame: {${[...uniStrata].sort().join(',')}}`);
  // does the predicted stratum collapse to a single key at Fermat?
  const stratumKeys = {};
  for (let k = 0; k <= 9; k++) {
    const keys = new Set();
    for (let j = 0; j < 1024; j++) if (v2(j) === k && ferm.specOf[j]) keys.add(ferm.specOf[j]);
    if (keys.size) stratumKeys[k] = keys.size;
  }
  console.log(`   Fermat keys per stratum: ${Object.entries(stratumKeys).map(([k, n]) => `v₂=${k}:${n}`).join(' ')}`);
  if (d === 2) {
    check('UC1 — d=2 control: |∩|=1, on the v₂=2 stratum', universal.size === 1 && uniStrata.size === 1 && uniStrata.has(2));
    check('UC1b — d=2 species count at Fermat = 156', ferm.count === 156);
  }
  if (d === 3) {
    check('UC2 — d=3 (eighth-read): universal letter moves to the v₂=3 stratum', uniStrata.size === 1 && uniStrata.has(3));
  }
  if (d === 1) {
    check('UC3 — d=1 (half-read): universal letter moves to the v₂=1 stratum', uniStrata.size === 1 && uniStrata.has(1));
  }
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
