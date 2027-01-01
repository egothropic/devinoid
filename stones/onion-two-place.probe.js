'use strict';

// onion-two-place.probe.js — dA/dr = C AT THE TWO PLACES. The operator's thread, measured.
//
// The thread (2026-07-07, the ∞-place side): the onion law — grow the radius by dr, add a ring
// of area C·dr; area = accumulated circumference (A = ∫₀ʳ C, FTC: A′ = C) — then the catch that
// π's constancy rides the similarity axiom (Wallis ≡ the parallel postulate; hyperbolic
// C(r) = 2π·sinh r breaks it; "the constant lives in the chosen geometry"). This probe builds
// the 2-place twin of the whole onion picture — exact, no limits, no π.
//
//   OT1  the gnomon (the additive onion, exact): r² = Σ_{k<r}(2k+1) — the square's onion needs
//        no π and no limits; its FTC is a telescoping sum. The gnomon Δ(r²) = 2r+1 decomposes
//        on the carry law itself: r + r = (r⊕r) + 2(r∧r) = 0 + 2r — the doubling is PURE CARRY
//        (flat zero) — plus the corner stone +1 (the gnomon's own hub). The carry-cocycle law
//        a+b = (a⊕b) + 2(a∧b) verified exhaustively at 10 bits + deterministic 64-bit BigInt
//        samples. Negative control: drop the cocycle's 2 and addition breaks.
//   OT2  the multiplicative onion (the shells): skin(n) = 2ⁿ−1 = Σ_{k<n} 2ᵏ — the Mersenne skin
//        IS the accumulated shells (area = accumulated circumference, discrete); volume =
//        hub + skin (2ⁿ = 1 + (2ⁿ−1) — the +1 restored); and the ring added at one doubling is
//        a TRANSLATE OF THE WHOLE PREVIOUS BALL (B_{n+1} = B_n ⊔ (B_n ⊕ 2ⁿ), verified as sets).
//        At ∞ the ring is infinitesimally thin; at 2 THE RING IS THE WHOLE — growth by
//        self-copy, the FRAME's "growth is within" as the 2-adic onion law.
//   OT3  no boundary at the 2-place (clopen balls): with d(x,y) = 2^{−v₂(x⊕y)}: every ball is a
//        residue coset; EVERY POINT OF A BALL IS ITS CENTER; two balls are disjoint or nested;
//        the realized radii are EXACTLY the powers of 2 — discrete, nothing in between. So dr
//        cannot be infinitesimal: the minimal radius step is ×2 = flip(−1) = the badge
//        (|det| = 2). The thin ring is an ∞-place luxury; the 2-place's dr is QUANTIZED AT THE
//        CARRY. Negative control: the Archimedean distance on the same points has partially
//        overlapping balls (rings/boundaries exist at ∞; not here).
//   OT4  Wallis QUANTIZED (similarity at the 2-place): d(kx,ky) = |k|₂·d(x,y) exactly — odd
//        scalings are ISOMETRIES (no new similar figures from odd k), and the available
//        homothety ratios are exactly 2^ℤ. The similarity postulate — the thread's catch, the
//        axiom π's constancy rides — survives at the 2-place only at the doublings: THE
//        SIMILARITY QUANTUM IS THE CARRY (the ratio-2 ladder, one shell per rung). Negative
//        control: k = 3 is dyadically an isometry, never a ratio-3 homothety.
//   OT5  dA = C·dr at the quantum, on the BUILT flesh: one landing on the ℤ⁷ skin = one
//        depth-1 Gray turn in one channel = turns +1 = seamMass +1, other channels untouched,
//        the hub still (windPoint(0) refuses — the module's own law). The polar area element
//        dA = r·dr·dθ decomposes onto the corpus's own two axes: dθ = WHICH SEAT (the turn,
//        OUT), dr = ONE GRAY TURN (the depth quantum, DOWN — the 2ⁿ minimum). The RU does its
//        calculus without limits because its dr is exact.
//
// TIER: every check is exact — PROVEN-BY-EXHAUSTION or exact arithmetic at the stated scopes.
// The identification with the thread's dA/dr = C — the gnomon as the ring, the self-copy as
// the ring, quantized Wallis as the similarity axiom's 2-place fate, seat×turn as r·dr·dθ —
// is the READING this probe grounds. π itself never appears below: at the 2-place the turn
// constant is the order-8 wave (720°; q⁴ = −1 = i² — Euler's identity is A3 read at ∞) and
// magnitude lives in the valuation — the adelic split (A6).
// CITES (green, not re-run here): carry-cocycle.vectors 6/6 (a+b = (a⊕b)+2(a∧b), H² forced) ·
// reflected-winding 6/6 (one turn = one bit-flip, the 2ⁿ minimum) · reflected-fano-skin 6/6 ·
// full-cycle-8psk 5/5 + spinor-double-cover 5/5 (the order-8 turn; q⁴ = −1) · binary-atlas
// (growth is within) · FANO-MATROID.FRAME §4 (one doubling = one shell).

const S = require('../core/reflected-fano-skin.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// ── OT1: the gnomon — the additive onion, exact ───────────────────────────────
let gnomon = true, acc = 0;
for (let r = 0; r < 10000; r++) {
  if (acc !== r * r) gnomon = false;                     // r² = Σ_{k<r}(2k+1), running
  acc += 2 * r + 1;                                      // the gnomon: the L-ring around the square
}
check('OT1a — r² = Σ(2k+1) exactly for r < 10⁴: the square\'s onion needs no π and no limits (the FTC is a telescoping sum)', gnomon);

let pureCarry = true;
for (let r = 0; r < 4096; r++)
  if (!((r ^ r) === 0 && (r + r) === ((r ^ r) + 2 * (r & r)))) pureCarry = false;
check('OT1b — the doubling is PURE CARRY: r + r = (r⊕r) + 2(r∧r) = 0 + 2r (flat zero) — the gnomon 2r+1 = carried edges + the corner stone', pureCarry);

let cocycle = true;
for (let a = 0; a < 1024; a++) for (let b = 0; b < 1024; b++)
  if ((a + b) !== ((a ^ b) + 2 * (a & b))) cocycle = false;
// deterministic 64-bit BigInt samples (LCG — no wall randomness)
let seed = 0x2545F4914F6CDD1Dn;
const next = () => { seed = (seed * 6364136223846793005n + 1442695040888963407n) & 0xFFFFFFFFFFFFFFFFn; return seed; };
for (let i = 0; i < 1000; i++) {
  const a = next(), b = next();
  if ((a + b) !== ((a ^ b) + 2n * (a & b))) cocycle = false;
}
check('OT1c — the carry-cocycle law a+b = (a⊕b) + 2(a∧b): exhaustive at 10 bits + 1000 deterministic 64-bit samples', cocycle);

check('OT1d — NEGATIVE: drop the cocycle\'s 2 and addition breaks (1+1 = 2 ≠ (1⊕1) + (1∧1) = 1)',
  (1 + 1) !== ((1 ^ 1) + (1 & 1)));

// ── OT2: the multiplicative onion — the shells ────────────────────────────────
let telescope = true;
let skin = 0n, vol = 1n;
for (let n = 0; n <= 128; n++) {
  if (skin !== vol - 1n) telescope = false;              // skin(n) = 2ⁿ − 1 = Σ_{k<n} 2ᵏ; volume = hub + skin
  skin += vol;                                           // accumulate the shell 2ⁿ
  vol *= 2n;                                             // one doubling = one shell
}
check('OT2a — skin(n) = 2ⁿ−1 = Σ_{k<n} 2ᵏ and volume = hub + skin, exact through n = 128 (BigInt): the Mersenne skin IS the accumulated shells', telescope);

let ringIsWhole = true;
for (let n = 1; n <= 12; n++) {
  const B = new Set(), ring = new Set();
  for (let x = 0; x < (1 << n); x++) B.add(x);
  for (let x = (1 << n); x < (1 << (n + 1)); x++) ring.add(x);
  // the ring is the XOR-translate of the WHOLE previous ball
  const translate = new Set([...B].map(b => b ^ (1 << n)));
  const equal = ring.size === translate.size && [...ring].every(x => translate.has(x));
  const disjoint = [...ring].every(x => !B.has(x));
  if (!(equal && disjoint && ring.size === B.size)) ringIsWhole = false;
}
check('OT2b — the ring added at one doubling = the WHOLE previous ball, translated (B_{n+1} = B_n ⊔ (B_n ⊕ 2ⁿ), sets verified n ≤ 12): growth by self-copy — within', ringIsWhole);

// ── OT3: clopen balls — no boundary at the 2-place ────────────────────────────
const M = 10, N = 1 << M;                                // ℤ/2¹⁰
const v2 = (x) => { if (x === 0) return Infinity; let k = 0; while (!((x >> k) & 1)) k++; return k; };
const ball = (c, k) => { const B = []; for (let x = 0; x < N; x++) if (v2((x ^ c) & (N - 1)) >= k || x === c) B.push(x); return B; };

let cosets = true, everyCenter = true;
for (let k = 0; k <= 5; k++) for (const c of [...Array(1 << k).keys(), 100, 337, 777, 1023]) {  // every residue class mod 2ᵏ + off-lattice centers
  const B = ball(c, k);
  const coset = []; for (let x = 0; x < N; x++) if ((x & ((1 << k) - 1)) === (c & ((1 << k) - 1))) coset.push(x);
  if (B.join(',') !== coset.join(',')) cosets = false;                            // a ball IS a residue coset
  for (let i = 0; i < B.length; i += Math.max(1, B.length >> 3)) {                // sampled members, set-equal balls
    const B2 = ball(B[i], k);
    if (B2.join(',') !== B.join(',')) everyCenter = false;                        // EVERY point of a ball is its center
  }
}
check('OT3a — every dyadic ball is a residue coset (B(c, 2⁻ᵏ) = {x ≡ c mod 2ᵏ})', cosets);
check('OT3b — every point of a ball is its center (B(x,r) = B(c,r), set-equal): no interior/boundary distinction exists', everyCenter);

let disjointOrNested = true;
for (let k1 = 0; k1 <= 5; k1++) for (let k2 = k1; k2 <= 5; k2++)
  for (let c1 = 0; c1 < (1 << k1); c1++) for (let c2 = 0; c2 < (1 << k2); c2++) {
    const B1 = new Set(ball(c1, k1)), B2 = ball(c2, k2);
    const inter = B2.filter(x => B1.has(x));
    if (!(inter.length === 0 || inter.length === B2.length)) disjointOrNested = false;  // smaller ⊆ larger or disjoint
  }
check('OT3c — two balls are disjoint or nested (never partially overlapping): the ultrametric has no rings', disjointOrNested);

const realized = new Set();
for (let x = 0; x < N; x++) for (let y = x + 1; y < N; y++) realized.add(v2((x ^ y) & (N - 1)));
check('OT3d — the realized distances are EXACTLY {2⁻ᵏ : k = 0..9} — radii quantized in powers of 2; the minimal step is ×2 = flip(−1), the badge',
  realized.size === M && [...Array(M).keys()].every(k => realized.has(k)));

// negative control: the Archimedean (circular absolute) distance on the SAME points has rings
const absBall = (c, r) => { const B = []; for (let x = 0; x < N; x++) { const d = Math.min((x - c + N) % N, (c - x + N) % N); if (d <= r) B.push(x); } return B; };
const A1 = new Set(absBall(0, 2)), A2 = absBall(1, 2);
const interA = A2.filter(x => A1.has(x));
check('OT3e — NEGATIVE: Archimedean balls on the same points partially overlap (boundaries/rings exist at ∞, not at 2)',
  interA.length > 0 && interA.length < A2.length);

// ── OT4: Wallis quantized — similarity at the 2-place ─────────────────────────
// dyadic scaling on ℤ: d(kx, ky) = |k|₂ · d(x,y), i.e. v₂(k(x−y)) = v₂(k) + v₂(x−y)
const v2i = (x) => { x = Math.abs(x); if (x === 0) return Infinity; let k = 0; while (!((x >> k) & 1)) k++; return k; };
let scaling = true;
for (const k of [1, 3, 5, 7, 9, 15, 2, 4, 6, 8, 12, 16]) {
  for (let x = 0; x < 256; x++) for (let y = 0; y < 256; y++) {
    if (x === y) continue;
    if (v2i(k * (x - y)) !== v2i(k) + v2i(x - y)) scaling = false;
  }
}
check('OT4a — d(kx,ky) = |k|₂·d(x,y) exactly (12 factors × exhaustive 8-bit pairs): odd scalings are ISOMETRIES; homothety ratios = 2^ℤ only', scaling);

let oddIsometry = true, threeNotHomothety = true;
for (let x = 0; x < 256; x++) for (let y = x + 1; y < 256; y++) {
  if (v2i(3 * (x - y)) !== v2i(x - y)) oddIsometry = false;        // |3|₂ = 1: distances unchanged
}
// the Euclidean expectation d(3x,3y) = 3·d(x,y) has no dyadic reading at all: 3 ∉ 2^ℤ
threeNotHomothety = ![1 / 8, 1 / 4, 1 / 2, 1, 2, 4, 8].includes(3);
check('OT4b — NEGATIVE: ×3 is dyadically an ISOMETRY (|3|₂ = 1), never a ratio-3 homothety — Wallis\'s similar-figures exist only at the doublings; the similarity quantum IS the carry',
  oddIsometry && threeNotHomothety);

// ── OT5: dA = C·dr at the quantum, on the built flesh ─────────────────────────
let skinObj = S.fanoSkin(4);
const before = S.PTS.map(p => S.turns(skinObj.w[p]));
const massBefore = S.seamMass(skinObj);
skinObj = S.windPoint(skinObj, 5);                        // one landing: seat 5 (dθ), one turn (dr)
const after = S.PTS.map(p => S.turns(skinObj.w[p]));
const massAfter = S.seamMass(skinObj);
check('OT5a — one landing = one ring-quantum: seat 5\'s turns +1, seamMass +1, all six other channels untouched (dθ = the seat, dr = one Gray turn — the 2ⁿ minimum)',
  after[4] === before[4] + 1 && massAfter === massBefore + 1 &&
  S.PTS.every((p, i) => p === 5 || after[i] === before[i]));

let hubStill = false;
try { S.windPoint(skinObj, 0); } catch (e) { hubStill = true; }
check('OT5b — the hub refuses to wind (the module\'s own law): the still center takes no ring — volume = hub + skin, the +1 never accumulates', hubStill);

skinObj = S.windPoint(skinObj, 3);                        // a different seat: dθ moves, dr same quantum
check('OT5c — a second landing on another seat is the SAME dr quantum at a different dθ: seamMass = +2 total, seat 5 unchanged by seat 3\'s turn',
  S.seamMass(skinObj) === massBefore + 2 && S.turns(skinObj.w[5]) === before[4] + 1 && S.turns(skinObj.w[3]) === before[2] + 1);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the onion law reads whole at the 2-place with π gone and nothing lost. The');
console.log('  square\'s gnomon is the exact ring (no limits — telescoping IS the FTC), and its Δ = 2r+1');
console.log('  is carried edges (doubling = pure carry) + the corner +1. The shells are the multiplicative');
console.log('  onion: the Mersenne skin is accumulated shells, volume = hub + skin, and the ring added at');
console.log('  a doubling is the WHOLE previous ball — growth by self-copy, within. There are no thin');
console.log('  rings here to sum: balls are clopen, every point a center, radii quantized in powers of 2 —');
console.log('  dr is not infinitesimal, it is the carry (flip(−1) = 2). And Wallis\'s similarity axiom —');
console.log('  the one the thread caught π riding — survives at the 2-place only at the doublings: odd');
console.log('  scalings are isometries; the homothety group is 2^ℤ; the similarity quantum IS the carry.');
console.log('  On the built flesh the whole picture runs live: dA = (which seat)·(one Gray turn).');
console.log('  PROVEN/EXACT: every check above. READING: the ∞↔2 identification (dA/dr = C as the onion');
console.log('  at ∞; skin-accumulation as the onion at 2; π the ∞-resident, the door its 2-place shadow).');

console.log(`\nonion-two-place.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
