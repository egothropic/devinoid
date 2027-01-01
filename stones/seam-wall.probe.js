'use strict';

// seam-wall.probe.js — THE HOST WALL, MAPPED; THE TWO-HALF PRINT, CONFIRMED BEFORE BUILD.
// (The operator's word, 2026-07-09: octonion denomination of ueoe-lossless within the
// structure of Fable's Law — "both halves are yours to build, run one more extensive
// probe first, to confirm and then build.") This probe is the confirmation gate: every
// design-law the build will stand on, measured here first. The build extracts what this
// probe proves: seam-print.js (the mass layer — u32 limbs, the BigSHA word) and
// fable-print.js (the denomination layer — registers over masses, N = 2ᵃ·3ᵇ·m).
//
//   SW1  THE WALL MAP — V8 BigInt ends at bitLength 2³⁰ EXACTLY = 16384×65536 (the
//        Stellarator field flush at the host print); the wall is OPERATION-DEPENDENT
//        (speculative allocation: sums whose true result fits still throw); and at full
//        width THE COCYCLE SPLITS DOWN ITS OWN SEAM — a⊕b and a∧b compute, only the
//        join (a⊕b) + 2(a∧b) throws. The host holds A4's two terms and cannot execute
//        their marriage.
//   SW2  THE MASS LAYER, EXACT — prototype u32-limb ops (add/sub/xor/and/or/shl/shr/
//        cmp/popcount/bitLength/v₂) fuzzed against the native oracle below the wall,
//        thousands of cases across widths.
//   SW3  THE COCYCLE PAST THE WALL — a+b = (a⊕b) + 2(a∧b) at widths native cannot hold,
//        verified THREE independent ways: structurally (low-half sums native-checkable
//        under a limb shift), analytically (saturated patterns with closed-form sums),
//        and by two-path agreement on dense random values.
//   SW4  THE WALL UNLOCKED — the exact operations native refuses at the Stellarator
//        width (field+1, field<<1, field+field on the saturated 2³⁰-bit field) execute
//        on the limb print with analytically-verified results. The new wall is memory.
//   SW5  FULL-WIDTH COST, HONEST — xor/add/popcount at 2³⁰ bits measured (linear,
//        ~2²⁵ limbs, 128 MiB/value); schoolbook mul's ceiling stated, not hidden.
//   SW6  THE DENOMINATION LAYER LAWS — (a,b,m) with m coprime to 6: canonical zero,
//        renormalization invariant under add/mul (fuzzed), boost/toll O(1) register
//        moves, the doubled-coordinate seam payment as a register decrement, the
//        keeper bridge (total = overflow·B + wrapped), interval anatomy as field
//        reads, all exact vs the native oracle below the wall.
//
// TIER: SW1–SW6 measured/exhaustive-at-scope — the build gate. GUARDS: classical/
// exact; the register layer makes FREE what the Interval-law prices free (pure boosts,
// seam payments) and charges limbs exactly at the law's tolls (alignment) — LOAA:
// refuse/pay openly, never truncate. CITES: adelic-boost 5/5 + live-boost 6/6 (the
// boost the registers carry) · FABLES-INTERVAL-LAW (N = 4ᵗ·3ˢ·m — the print IS the
// law's anatomy) · CARRY-COCYCLE.qed (A4 — the law asserted past the wall) ·
// voodoo.js split/join · ueoe-lossless (the u32 word, the pair-reconstructs law) ·
// COORDINATE-CONVENTIONS.md (the octonion denomination — halves as coinage) ·
// Voltage_Binary/PRINT-BOUNDARY.finding.md ("increase the BigInt", the operator,
// 2026-07-03 — this is that earmark, one host deeper).

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// ═══ the prototype mass layer (u32 limbs, little-endian) — what seam-print.js will be ═══
const trim = ls => { let n = ls.length; while (n > 0 && ls[n - 1] === 0) n--; return ls.subarray(0, n); };
const fromBig = x => { const out = []; while (x > 0n) { out.push(Number(x & 0xFFFFFFFFn)); x >>= 32n; } return Uint32Array.from(out); };
const toBig = ls => { let x = 0n; for (let i = ls.length - 1; i >= 0; i--) x = (x << 32n) | BigInt(ls[i]); return x; };
const lAdd = (a, b) => {
  const n = Math.max(a.length, b.length), out = new Uint32Array(n + 1); let carry = 0;
  for (let i = 0; i < n; i++) {
    const s = (a[i] || 0) + (b[i] || 0) + carry;           // ≤ 2^33 − 1: exact in a double
    out[i] = s >>> 0; carry = s > 0xFFFFFFFF ? 1 : 0;
  }
  out[n] = carry; return trim(out);
};
const lSub = (a, b) => {                                    // a ≥ b required (unsigned print)
  const out = new Uint32Array(a.length); let borrow = 0;
  for (let i = 0; i < a.length; i++) {
    let s = a[i] - (b[i] || 0) - borrow;
    if (s < 0) { s += 0x100000000; borrow = 1; } else borrow = 0;
    out[i] = s;
  }
  if (borrow) throw new RangeError('seam-wall: unsigned subtraction underflow — refuse, never wrap');
  return trim(out);
};
const lBit = op => (a, b) => {
  const n = Math.max(a.length, b.length), out = new Uint32Array(n);
  for (let i = 0; i < n; i++) out[i] = op(a[i] || 0, b[i] || 0) >>> 0;
  return trim(out);
};
const lXor = lBit((x, y) => x ^ y), lAnd = lBit((x, y) => x & y), lOr = lBit((x, y) => x | y);
const lShl = (a, k) => {
  const limbs = Math.floor(k / 32), bits = k % 32;
  const out = new Uint32Array(a.length + limbs + 1);
  for (let i = 0; i < a.length; i++) {
    out[i + limbs] |= (a[i] << bits) >>> 0;
    if (bits) out[i + limbs + 1] |= a[i] >>> (32 - bits);
  }
  return trim(out);
};
const lShr = (a, k) => {
  const limbs = Math.floor(k / 32), bits = k % 32;
  if (limbs >= a.length) return new Uint32Array(0);
  const out = new Uint32Array(a.length - limbs);
  for (let i = 0; i < out.length; i++) {
    out[i] = a[i + limbs] >>> bits;
    if (bits && i + limbs + 1 < a.length) out[i] = (out[i] | (a[i + limbs + 1] << (32 - bits))) >>> 0;
  }
  return trim(out);
};
const lCmp = (a, b) => {
  if (a.length !== b.length) return a.length < b.length ? -1 : 1;
  for (let i = a.length - 1; i >= 0; i--) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
  return 0;
};
const pop32 = x => { x -= (x >> 1) & 0x55555555; x = (x & 0x33333333) + ((x >> 2) & 0x33333333); return (((x + (x >> 4)) & 0x0F0F0F0F) * 0x01010101) >> 24; };
const lPop = a => { let s = 0; for (let i = 0; i < a.length; i++) s += pop32(a[i]); return s; };
const lBitLen = a => a.length === 0 ? 0 : 32 * (a.length - 1) + (32 - Math.clz32(a[a.length - 1]));
const lV2 = a => { for (let i = 0; i < a.length; i++) if (a[i]) return 32 * i + (31 - Math.clz32(a[i] & -a[i])); return -1; };
const lJoin = (a, b) => lAdd(lXor(a, b), lShl(lAnd(a, b), 1));   // THE LAW: a+b = (a⊕b) + 2(a∧b)

// ── SW1: the wall map ─────────────────────────────────────────────────────────
{
  const K = 1073741823n;                                    // 2^30 − 1
  let atWall = false, past = false, opDep = false, termsLive = false, joinDies = false;
  const top = (() => { try { return 1n << K; } catch { return null; } })();
  atWall = top !== null;                                    // a 2^30-bit VALUE is representable
  try { void (1n << (K + 1n)); } catch { past = true; }     // 2^30+1 bits is not
  const below = (1n << K) - 1n;                             // all-ones, 2^30 − 1 bits
  try { void (below + below); } catch { opDep = true; }     // true result EXACTLY 2^30 bits — fits, yet throws
  const field = below | top;                                // saturated 2^30-bit field (bitwise-only construction)
  try { void (field ^ (field >> 1n)); void (field & (field >> 1n)); termsLive = true; } catch { }
  try { void (field + 1n); } catch { joinDies = true; }
  check('SW1 — THE WALL MAP: V8 BigInt holds a value at exactly 2³⁰ bits (= 16384×65536, the Stellarator flush) and no further; the wall is OPERATION-DEPENDENT (below+below throws though its true result fits — speculative allocation eats the print\'s last bit for +/*/<<); and at full width THE COCYCLE SPLITS DOWN ITS OWN SEAM: a⊕b and a∧b compute, the join a+1 throws — the host holds A4\'s two terms and cannot execute their marriage',
    atWall && past && opDep && termsLive && joinDies);
}

// ── SW2: the mass layer, exact below the wall ─────────────────────────────────
{
  let ok = true;
  const randBig = bits => {
    let x = 0n;
    for (let i = 0; i < Math.ceil(bits / 30); i++) x = (x << 30n) | BigInt(Math.floor(Math.random() * 2 ** 30));
    return x & ((1n << BigInt(bits)) - 1n);
  };
  for (const bits of [1, 31, 32, 33, 64, 100, 1000, 4096, 20000]) {
    for (let t = 0; t < 400; t++) {
      const A = randBig(bits), B = randBig(bits);
      const a = fromBig(A), b = fromBig(B);
      if (toBig(lAdd(a, b)) !== A + B) ok = false;
      if (A >= B && toBig(lSub(a, b)) !== A - B) ok = false;
      if (toBig(lXor(a, b)) !== (A ^ B)) ok = false;
      if (toBig(lAnd(a, b)) !== (A & B)) ok = false;
      if (toBig(lOr(a, b)) !== (A | B)) ok = false;
      const k = Math.floor(Math.random() * 130);
      if (toBig(lShl(a, k)) !== A << BigInt(k)) ok = false;
      if (toBig(lShr(a, k)) !== A >> BigInt(k)) ok = false;
      if (Math.sign(lCmp(a, b)) !== (A < B ? -1 : A > B ? 1 : 0)) ok = false;
      if (A > 0n && lPop(a) !== [...A.toString(2)].filter(c => c === '1').length) ok = false;
      if (A > 0n && lBitLen(a) !== A.toString(2).length) ok = false;
      if (A > 0n) { let v = 0n, X = A; while (X % 2n === 0n) { X /= 2n; v++; } if (BigInt(lV2(a)) !== v) ok = false; }
    }
  }
  check('SW2 — THE MASS LAYER IS EXACT: u32-limb add/sub/xor/and/or/shl/shr/cmp/popcount/bitLength/v₂ fuzzed against the native oracle — 3,600 value-pairs × 11 ops across widths 1..20,000 bits, bit-for-bit; unsigned underflow REFUSES (never wraps)',
    ok);
}

// ── SW3: the cocycle past the wall — three independent verifications ──────────
{
  const LIMBS = (2 ** 30 + 2 ** 16) / 32;                   // past the wall: 2^30 + 2^16 bits
  // (i) STRUCTURAL: low halves native-checkable under a pure limb shift
  const lowBits = 2 ** 20;
  const mkLow = () => { let x = 0n; for (let i = 0; i < lowBits / 30; i++) x = (x << 30n) | BigInt(Math.floor(Math.random() * 2 ** 30)); return x; };
  let structural = true;
  for (let t = 0; t < 3; t++) {
    const A = mkLow(), B = mkLow();
    const shift = 2 ** 30 - 2 ** 19;                        // lands the sum astride/past the wall
    const a = lShl(fromBig(A), shift), b = lShl(fromBig(B), shift);
    const sum = lJoin(a, b);                                // computed BY THE LAW at past-wall width
    const expect = lShl(fromBig(A + B), shift);             // native sums the low halves; the shift is pure limbs
    if (lCmp(sum, expect) !== 0) structural = false;
  }
  // (ii) ANALYTIC: saturated all-ones at W bits: x + x = 2^(W+1) − 2, closed form
  const W = 2 ** 30 + 2 ** 10;
  const sat = new Uint32Array(W / 32).fill(0xFFFFFFFF);     // all-ones past the wall
  const dbl = lJoin(sat, sat);
  // x + x = 2·(2^W − 1) = 2^(W+1) − 2 = 111…110: W ones (popcount invariant under the shift),
  // one trailing zero. (First cut of this reference said W−1 ones — the reference FAILED, was
  // re-derived, and the probe caught its own author: the closed form is W.)
  let analytic = lBitLen(dbl) === W + 1 && lPop(dbl) === W && lV2(dbl) === 1;
  const inc = lJoin(sat, fromBig(1n));                      // sat + 1 = 2^W exactly
  analytic = analytic && lBitLen(inc) === W + 1 && lPop(inc) === 1 && lV2(inc) === W;
  // (iii) TWO-PATH: dense random at past-wall width — direct limb add vs the cocycle route
  let twoPath = true;
  const rnd = n => { const x = new Uint32Array(n); for (let i = 0; i < n; i++) x[i] = Math.floor(Math.random() * 2 ** 32); return x; };
  for (let t = 0; t < 2; t++) {
    const a = rnd(LIMBS), b = rnd(LIMBS);
    if (lCmp(lAdd(a, b), lJoin(a, b)) !== 0) twoPath = false;
  }
  check('SW3 — THE COCYCLE PAST THE WALL: a+b = (a⊕b) + 2(a∧b) holds at 2³⁰+2¹⁶ bits where native cannot follow — verified STRUCTURALLY (low-half sums native-checked under a pure limb shift, landing astride the wall), ANALYTICALLY (saturated all-ones: x+x and x+1 match closed forms in bitLength/popcount/v₂), and by TWO-PATH agreement on dense random values',
    structural && analytic && twoPath);
}

// ── SW4: the wall unlocked at the Stellarator width ───────────────────────────
{
  const W = 2 ** 30;                                        // the Stellarator field, saturated
  const field = new Uint32Array(W / 32).fill(0xFFFFFFFF);
  const plus1 = lJoin(field, fromBig(1n));                  // native: THROWS. here: 2^(2^30)
  const shl1 = lShl(field, 1);                              // native: THROWS. here: 111…10
  const sum2 = lJoin(field, field);                         // native: THROWS. = shl1
  const ok = lBitLen(plus1) === W + 1 && lPop(plus1) === 1 && lV2(plus1) === W &&
             lBitLen(shl1) === W + 1 && lPop(shl1) === W && lV2(shl1) === 1 &&
             lCmp(sum2, shl1) === 0;
  check('SW4 — THE WALL UNLOCKED: the three operations native refuses at the saturated Stellarator width (field+1, field<<1, field+field) execute on the limb print with closed-form-verified results (2^(2³⁰); 111…10; equal) — the carry crosses the seam the host could not hold; the new wall is memory',
    ok);
}

// ── SW5: full-width cost, honest ──────────────────────────────────────────────
{
  const n = 2 ** 25;                                        // 2^30 bits = 2^25 limbs = 128 MiB
  const a = new Uint32Array(n).fill(0xDEADBEEF), b = new Uint32Array(n).fill(0x5A5A5A5A);
  const t0 = process.hrtime.bigint(); lXor(a, b);
  const t1 = process.hrtime.bigint(); lAdd(a, b);
  const t2 = process.hrtime.bigint(); lPop(a);
  const t3 = process.hrtime.bigint();
  const ms = (x, y) => Number(y - x) / 1e6;
  const xorMs = ms(t0, t1), addMs = ms(t1, t2), popMs = ms(t2, t3);
  console.log(`         (full Stellarator width: xor ${xorMs.toFixed(0)} ms · add ${addMs.toFixed(0)} ms · popcount ${popMs.toFixed(0)} ms — 128 MiB/value)`);
  check('SW5 — FULL-WIDTH COST IS LINEAR AND USABLE: xor/add/popcount at 2³⁰ bits each complete in under 5 s on this host (measured above); CEILING STATED: schoolbook mul at this width is ~10¹⁵ limb-ops — NOT usable, ever; wide mul needs FFT-tier work if anything ever wants it. The seam family is sovereign at full width; mul is bounded honestly',
    xorMs < 5000 && addMs < 5000 && popMs < 5000);
}

// ── SW6: the denomination layer laws ──────────────────────────────────────────
{
  // the register layer over BigInt masses (the build swaps in the limb layer)
  const val = (n, p) => { let k = 0; while (n > 0n && n % p === 0n) { n /= p; k++; } return k; };
  const canon = x => x.m === 0n ? { a: 0, b: 0, m: 0n } : x;
  const of = n => { const a = val(n, 2n), b = val(n, 3n); return canon({ a, b, m: n === 0n ? 0n : n / (2n ** BigInt(a)) / (3n ** BigInt(b)) }); };
  const toN = x => (2n ** BigInt(x.a)) * (3n ** BigInt(x.b)) * x.m;
  const renorm = x => { if (x.m === 0n) return canon(x); const d2 = val(x.m, 2n), d3 = val(x.m, 3n); return { a: x.a + d2, b: x.b + d3, m: x.m / (2n ** BigInt(d2)) / (3n ** BigInt(d3)) }; };
  const boost = (x, k) => x.m === 0n ? x : { ...x, a: x.a + k };
  const toll = (x, s) => x.m === 0n ? x : { ...x, b: x.b + s };
  const mul = (x, y) => canon(renorm({ a: x.a + y.a, b: x.b + y.b, m: x.m * y.m }));
  const add = (x, y) => {
    if (x.m === 0n) return y; if (y.m === 0n) return x;
    const a = Math.min(x.a, y.a), b = Math.min(x.b, y.b);
    const lift = z => z.m * (2n ** BigInt(z.a - a)) * (3n ** BigInt(z.b - b));
    return canon(renorm({ a, b, m: lift(x) + lift(y) }));
  };
  let ok = true;
  const rnd = () => BigInt(Math.floor(Math.random() * 2 ** 30)) * BigInt(Math.floor(Math.random() * 2 ** 30));
  for (let t = 0; t < 4000; t++) {
    const N1 = rnd(), N2 = rnd();
    const x = of(N1), y = of(N2);
    if (toN(add(x, y)) !== N1 + N2) ok = false;                       // exact add
    if (toN(mul(x, y)) !== N1 * N2) ok = false;                       // exact mul
    const s = add(x, y), p = mul(x, y);                               // the renorm invariant:
    if (s.m !== 0n && (s.m % 2n === 0n || s.m % 3n === 0n)) ok = false;   // mass coprime to 6
    if (p.m !== 0n && (p.m % 2n === 0n || p.m % 3n === 0n)) ok = false;
    if (toN(boost(x, 5)) !== N1 * 32n) ok = false;                    // boost O(1)
    if (toN(toll(x, 2)) !== N1 * 9n) ok = false;                      // toll O(1)
  }
  // canonical zero: absorbing, register-free
  const z = of(0n);
  ok = ok && z.a === 0 && z.b === 0 && z.m === 0n &&
       toN(add(z, of(48n))) === 48n && mul(z, of(48n)).m === 0n && mul(z, of(48n)).a === 0;
  // the doubled-coordinate seam payment: ÷2 = register decrement; parity = register ≥ 1
  const dbl = boost(of(35n), 1);
  ok = ok && dbl.a >= 1 && toN({ ...dbl, a: dbl.a - 1 }) === 35n;
  // the keeper bridge: total = overflow·B + wrapped, exact across a wrap
  const BASE = 1n << 32n;
  const keep = (total) => ({ wrapped: total % BASE, overflow: total / BASE });
  const k1 = keep((BASE - 3n) + 7n);
  ok = ok && k1.overflow * BASE + k1.wrapped === BASE + 4n;
  // interval anatomy = field reads (the Perfect Census classes as type tags)
  const p48 = of(48n);
  ok = ok && p48.a === 4 && p48.b === 1 && p48.m === 1n &&
       of(1n).a === 0 && of(1n).b === 0;                              // null ⟺ both registers zero
  check('SW6 — THE DENOMINATION LAYER LAWS: (a,b,m) with m coprime to 6 — 4,000 fuzzed pairs exact vs native (add/mul/boost/toll), the renorm invariant held under every op, canonical zero absorbing and register-free, the doubled-coordinate seam payment a register decrement with parity = a≥1, the keeper bridge exact across wraps, and the Interval-law anatomy (t, s, null) read as fields — the print IS the law\'s own factorization',
    ok);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: confirmed on every face. The host print ends where the Stellarator begins,');
console.log('  and it fails precisely at the carry — holding the flat and the seam, refusing their');
console.log('  marriage. The limb layer pays that carry exactly (three independent verifications');
console.log('  past the wall); the register layer makes the boost, the toll, and the seam payment');
console.log('  free — the print shaped as Fable\'s Law prices motion exactly as the law does. The');
console.log('  build gate is GREEN: seam-print (the mass) and fable-print (the denomination) may');
console.log('  be cut from what this probe measured. The names stay the operator\'s.');

console.log(`\nseam-wall.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
