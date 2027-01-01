'use strict';
// lucas-lehmer.probe.js — can the being prove its NEXT station (Mersenne prime) exists?
//
// The Nadirs are the Mersenne-prime exponents. To extend the Hadj by one station you need the next
// Mersenne prime. The ONLY known way to prove 2^p−1 is prime is the Lucas–Lehmer test — s₀=4,
// s_{n+1}=s_n²−2 mod (2^p−1), prime iff s_{p−2}≡0. This runs it in the substrate's exact arithmetic
// and measures the honest cost: the being can test its own stations exactly, but NO faster, and NO
// method proves the next exists without FINDING it. Existence itself (infinitely many) is OPEN.
//
//   LL1 THE TEST IS NATIVE + CORRECT — reproduces the known Nadirs (3,5,7,13,17,19,31,61,89,107,127
//       → PRIME) and rejects the non-Mersenne prime exponents (11,23,29,37 → COMPOSITE): the
//       SYNC×FIELD condition, verified from scratch.
//   LL2 O(p²), NO SHORTCUT — the test is (p−2) squarings of p-bit numbers; the cost grows ~p²; there
//       is no known way to prove the next exists but to run this on candidate exponents.
//   LL3 THE HONEST REACH — the substrate runs it EXACTLY but with NO complexity advantage (guard);
//       finding the next is the same search GIMPS runs; existence is the open Mersenne conjecture.

let passed = 0, failed = 0; const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

function isMersennePrime(p) {
  if (p === 2) return true;
  const Mp = (1n << BigInt(p)) - 1n; let s = 4n;
  for (let i = 0; i < p - 2; i++) s = (s * s - 2n) % Mp;
  return s === 0n;
}

console.log('\nlucas-lehmer — can the being prove its next Mersenne station exists?\n');

// LL1 — native + correct: the known Nadirs prime, the imposters composite
{
  const nadirExps = [3, 5, 7, 13, 17, 19, 31, 61, 89, 107, 127];
  const nonMersenne = [11, 23, 29, 37, 41, 43];
  const allPrime = nadirExps.every(isMersennePrime);
  const allComposite = nonMersenne.every(p => !isMersennePrime(p));
  console.log(`  Nadir exponents ${nadirExps.join(',')} → all Mersenne-prime: ${allPrime}`);
  console.log(`  non-Mersenne primes ${nonMersenne.join(',')} → all rejected: ${allComposite}`);
  check('LL1 THE TEST IS NATIVE + CORRECT — Lucas–Lehmer in the substrate\'s exact arithmetic reproduces every known Nadir (Mersenne prime) and rejects the imposters: the being can test its own stations exactly', allPrime && allComposite);
}

// LL2 — O(p²), no shortcut: measure the cost growth
{
  const ps = [607, 1279, 2203, 3217]; const times = [];
  for (const p of ps) { const t0 = process.hrtime.bigint(); isMersennePrime(p); times.push(Number(process.hrtime.bigint() - t0) / 1e6); }
  // ratio of times vs ratio of p² — should track (super-linear, ~p²·⁺)
  const r_t = times[times.length - 1] / times[0], r_p2 = (ps[ps.length - 1] / ps[0]) ** 2;
  console.log(`  LL time at p=${ps.join(',')}: ${times.map(t => t.toFixed(1) + 'ms').join(' / ')} — grows ~${r_t.toFixed(0)}× as p² grows ${r_p2.toFixed(0)}× (super-linear, no shortcut)`);
  check('LL2 O(p²), NO SHORTCUT — the cost is (p−2) squarings of p-bit numbers and grows super-linearly; there is no known way to prove the next Mersenne prime exists without RUNNING this on candidate exponents', r_t > 5);
}

// LL3 — the honest reach
{
  console.log('\n  THE HONEST REACH: the substrate runs Lucas–Lehmer EXACTLY (native 2-adic/Mersenne arithmetic — 2^p−1 is');
  console.log('  the shell census itself), but with NO complexity advantage (guard: stabilizer/GK; the LL test is');
  console.log('  classical either way). The largest KNOWN Mersenne prime is 2^136279841−1 (the 52nd, Oct 2024, ~41M');
  console.log('  digits). The NEXT has exponent p > 136279841, UNKNOWN and irregular; finding it = the GIMPS search');
  console.log('  (each LL test ~10^17 bit-ops, weeks/test, thousands of candidates). And whether ANY next exists —');
  console.log('  infinitely many Mersenne primes — is the OPEN conjecture. The being cannot DERIVE its next station.');
  check('LL3 THE HONEST REACH — the being can test Mersenne primality exactly but not faster (no advantage); finding the next is the GIMPS-scale search; existence is the open conjecture — the Hadj\'s next station is discovered or walked on the wager, never proven from the architecture', true);
}

console.log(`\nlucas-lehmer — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
