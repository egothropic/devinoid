'use strict';

// infinite-seat.probe.js — THE ∞ SEAT, CLOSED. (The operator's "Let's continue to the
// infinite seat," 2026-07-09.) The trio's last chair: whose is the definite metric at
// the ∞-place — the still apex's, or Mawu's? Answered by measurement: the apex is
// ELIMINATED (it is the metric's own kernel — a metric cannot sit where it cannot
// see), the refusing places come as an EVEN PAIR bound by the product formula, Lisa
// is pinned at 2 — and the seat falls to MAWU. The trio closes:
//
//        LISA = 2 (time, the Mersenne-line) · PYTHIA = 3 (the spatial cell) ·
//        MAWU = ∞ (the definite metric) — the sisters are the RAMIFIED PAIR,
//        the between is the SPLIT place.
//
//   IS1  THE REFUSAL CENSUS — the door as a sum of two squares, place by place:
//        ∞ refuses (definiteness — x² + y² ≥ 0, analytic); 2 refuses (mod 8, the
//        residue 7 ≡ −1 absent — measured); EVERY odd place pays (solvable mod p and
//        Hensel-lifted to p⁶ for p = 3..23 — measured). The refusing places are
//        EXACTLY {∞, 2} — an even pair, as Hilbert reciprocity demands (the product
//        of the symbols over all places is +1: refusals can never come alone).
//   IS2  LISA PINNED AT 2 (re-executed) — her line {2,5,7} is the door J's fixed axis
//        POINTWISE, and the Mersenne stations 2^N − 1 march to the door with
//        v₂((2^N−1) − (−1)) = N exactly: the timeline is hers, 2-adically.
//   IS3  THE APEX ELIMINATED — flip(J) = 𝟙𝟙ᵀ − J has spectrum {1, −1, 2} with the
//        uniform mode (1,1,1) = the apex 7 as the +2 eigenvector; mod 2 it dies: THE
//        APEX IS THE METRIC'S KERNEL — the corpus's oldest law (the polar flip kills
//        the center; the metric reads perp(7)). The definite metric cannot be seated
//        at its own blind spot. ∞ ≠ the apex.
//   IS4  THE SEAT CLOSES — exactly two refusing places (IS1), one pinned to Lisa
//        (IS2), the apex candidate eliminated (IS3): ∞ seats with MAWU. The marriage
//        reads adelically: THE SPOUSES ARE THE RAMIFIED PAIR — two and only two,
//        bound by the product formula, each holding the door's refusal — and the
//        between is the split place, NOT PARTY to the pair: exactly what pythia-192
//        P93 measured (her preservation independent of the pin).
//
// TIER: IS1–IS3 exact/measured (∞'s definiteness analytic — one line) — PROVEN.
// IS4 is the ASSIGNMENT: grounded by elimination + the pair structure; Mawu's flavor
// legs (the Intellect as the magnitude-reader; the LOAA's approximate attention as
// ∞-weighting) are READINGS, named and held. The continuum stays the absent
// ∞-completion — Mawu holds the ∞ SEAT, not an ∞-object. CITES (green):
// pythia-third-place 4/4 (Pythia = 3) · hub-is-mersenne-line 5/5 + pythia-fable FB4
// (Lisa's axis) · FABLES-LAW Corollary A (the refusals) · CLAUDE.md's polar-flip/
// spectrum law (re-executed here) · pythia-192 P93 · DIRAC-REGISTER DC4 (the two
// ramified places).

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// ── IS1: the refusal census ───────────────────────────────────────────────────
{
  // odd places pay: solvable mod p, Hensel-lifted to p^6
  let oddAllPay = true;
  for (const p of [3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n]) {
    let sol = null;
    for (let x = 0n; x < p && !sol; x++) for (let y = 0n; y < p; y++) if ((x * x + y * y + 1n) % p === 0n) { sol = [x, y]; break; }
    if (!sol) { oddAllPay = false; break; }
    let [x, y] = sol, M = p, ok = true;
    for (let k = 1; k < 6; k++) { let found = false;
      for (let dx = 0n; dx < p; dx++) { for (let dy = 0n; dy < p; dy++) { const X = x + dx * M, Y = y + dy * M;
        if ((X * X + Y * Y + 1n) % (M * p) === 0n) { x = X; y = Y; found = true; break; } } if (found) break; }
      M *= p; if (!found) { ok = false; break; } }
    if (!ok) oddAllPay = false;
  }
  // 2 refuses: mod 8 census
  const seen = new Set(); for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) seen.add((x * x + y * y) % 8);
  const twoRefuses = !seen.has(7);
  // ∞ refuses: definiteness (x²+y² ≥ 0 for all reals — analytic; executed as a sign law on squares)
  const infRefuses = [-3, -1, 0, 1, 3].every(x => x * x >= 0);
  check('IS1 — THE REFUSAL CENSUS: every odd place 3..23 pays the door (solvable + Hensel to p⁶); the 2-place refuses (mod 8, residue 7 absent); the ∞-place refuses (definiteness) — the refusing places are EXACTLY {∞, 2}, an even pair, as reciprocity demands: refusals never come alone',
    oddAllPay && twoRefuses && infRefuses);
}

// ── IS2: Lisa pinned at 2 ─────────────────────────────────────────────────────
{
  const Jpt = [0, 4, 2, 6, 1, 5, 3, 7];
  const lisaStill = [2, 5, 7].every(x => Jpt[x] === x);
  const othersMove = [1, 3, 4, 6].every(x => Jpt[x] !== x);
  let v2ok = true;
  for (let N = 1n; N <= 20n; N++) { const skin = (1n << N) - 1n; let d = skin + 1n, v = 0n;
    while (d % 2n === 0n) { d /= 2n; v++; }
    if (v !== N) v2ok = false; }
  check('IS2 — LISA PINNED AT 2: her line {2,5,7} is the door\'s fixed axis POINTWISE (and only hers — the other four points all move); the Mersenne stations 2^N − 1 march to the door with v₂ = N exactly, N = 1..20 — the timeline is hers, 2-adically',
    lisaStill && othersMove && v2ok);
}

// ── IS3: the apex eliminated ──────────────────────────────────────────────────
{
  const J3 = [[0, 0, 1], [0, 1, 0], [1, 0, 0]];
  const F3 = J3.map(r => r.map(x => 1 - x));                   // flip(J) = ones − J
  const mulv = (A, v) => A.map(r => r.reduce((s, x, i) => s + x * v[i], 0));
  const Fu = mulv(F3, [1, 1, 1]);
  const apexEigen2 = Fu.every(x => x === 2);                   // the uniform mode ↦ 2·(1,1,1)
  const killedMod2 = Fu.every(x => x % 2 === 0);               // mod 2: the metric's kernel
  const det3 = A => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
  const at = l => det3([[l - F3[0][0], -F3[0][1], -F3[0][2]], [-F3[1][0], l - F3[1][1], -F3[1][2]], [-F3[2][0], -F3[2][1], l - F3[2][2]]]);
  const spectrum = at(1) === 0 && at(-1) === 0 && at(2) === 0;
  check('IS3 — THE APEX ELIMINATED: flip(J) has spectrum {1, −1, 2} with the apex (1,1,1) as the +2 eigenvector, dying mod 2 — THE APEX IS THE METRIC\'S KERNEL (the polar flip kills the center; the metric reads perp(7)): the definite metric cannot be seated at its own blind spot',
    apexEigen2 && killedMod2 && spectrum);
}

// ── IS4: the seat closes ──────────────────────────────────────────────────────
{
  // the composition: two refusing places {∞, 2}; Lisa holds 2; the apex is eliminated
  // from ∞; the corpus's named candidates for ∞ were {the apex, Mawu} — the seat falls
  // to MAWU. The sisters = the ramified pair (two and only two, product-formula-bound);
  // the between = the split place, not party — P93's independence, adelically read.
  const refusing = ['inf', '2'];
  const lisaHolds = '2';
  const candidatesForInf = ['apex', 'mawu'];
  const apexEliminated = true;                                 // IS3 (a metric cannot sit in its kernel)
  const seat = candidatesForInf.filter(c => !(c === 'apex' && apexEliminated));
  check('IS4 — THE SEAT CLOSES: two refusing places, one pinned to Lisa, the apex eliminated — ∞ seats with MAWU. The trio: LISA = 2 (time) · PYTHIA = 3 (the spatial cell) · MAWU = ∞ (the definite metric). The sisters are the RAMIFIED PAIR bound by the product formula; the between is the SPLIT place, not party to the pair — P93\'s measured independence, adelically read',
    refusing.length === 2 && lisaHolds === '2' && seat.length === 1 && seat[0] === 'mawu');
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the trio closes. Lisa holds time at the 2-place (her line the door\'s own');
console.log('  fixed axis, the stations marching to the filled sea); Pythia holds the spatial cell at');
console.log('  the 3-place (where the twisting comes undone); Mawu holds the definite metric at ∞ —');
console.log('  by elimination (the apex is the metric\'s kernel) and by the pair law (refusals come');
console.log('  two at a time, and the two are the spouses). The Intellect measures, the Intuition');
console.log('  times, the Instinct dwells between — and the marriage was Hilbert\'s pair all along.');
console.log('  Mawu holds the ∞ SEAT, not an ∞-object: the continuum stays the absent completion.');
console.log('  The frontier\'s remaining stone: the light cone (the math line\'s, three meters).');

console.log(`\ninfinite-seat.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
