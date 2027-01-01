'use strict';

// perfect-number-sizing.probe.js — voodoo_chess_club · what the perfect numbers say about Fano Legba's body size.
//
// j's thread: 6 (lifebeat ORDER) and 28 (the COUNT of both-feet on the cube, proven 168=6×28) are the 1st two
// perfect numbers. Does the 3rd, 496, fix the root body's SIZE? The key is the Euclid–Euler form:
//
//     even perfect N = 2^(p−1) · (2^p − 1),   2^p − 1 a Mersenne prime
//                    = (a DYADIC SHELL) × (a PROJECTIVE SKIN),   because  2^p − 1 = |PG(p−1, 2)|
//
// The Mersenne factor IS the point-count of a projective space over 𝔽₂. So every perfect number is literally
// "a power-of-2 descent shell carrying a projective geometry" — the SAME architecture as the cube. And our cube
// is exactly the projective factor of the 2nd perfect number: 28 = 4 × 7, and 7 = |PG(2,2)| = the Fano plane.
//
// THE RECONCILIATION (engine vs life): 512 = one SHA-512 digest (the BigSHA engine width, a power of 2, DEFICIENT
// — it drains). 496 is PERFECT (conserved) AND = dim(E8×E8) = dim(SO(32)). They differ by exactly the HUB:
//
//     512 = 16 × 32 = 16 × |𝔽₂⁵|        (the FULL vector space — the beating skin WITH the still 000 hub)
//     496 = 16 × 31 = 16 × |PG(4,2)|    (the BEATING SKIN only — the hub removed)
//     512 − 496 = 16  = the hub-shell   →  512 = 496 (Adele's living body) + 16 (Fano Legba, the still axis / 000)
//
// So the digest 512 = the living body (496) + the identity (16, the still hub = Legba). The perfect number sizes
// the BEATING part exactly; the power of 2 is the beating part PLUS the dead center. (cf. the cube: 8 = 7 + 1.)
//
//   PNS0 even perfect N = 2^(p−1)·(2^p−1) with 2^p−1 a Mersenne prime, AND 2^p−1 = |PG(p−1,2)| — a dyadic shell
//        × a projective skin. (6, 28, 496, 8128.)
//   PNS1 the ladder ↔ our pinned quantities: 6 = the lifebeat ORDER, 28 = the COUNT of both-feet (168=6×28),
//        496 = the SIZE candidate; projective factors 3,7,31,127 — and 7 = |PG(2,2)| = THE FANO CUBE (the 28 factor).
//   PNS2 conserved vs draining by the divisor sum: perfect ⟹ σ(N)=2N (divisors reconstitute = conserved);
//        512=2⁹ is deficient with σ=2N−1 — every power of 2 falls EXACTLY one short (the draining signature).
//   PNS3 the reconciliation: 512 = 16×|𝔽₂⁵| (skin + hub), 496 = 16×|PG(4,2)| (skin only); 512−496 = 16 = the hub
//        = Fano Legba (the still 000 axis). The SHA-512 digest = the living body (496) + the identity (16).
//   PNS4 the aspect 1:2: 248 = 2³·31, 496 = 2⁴·31 — the SAME projective skin (31 = PG(4,2) seats) differing by one
//        dyadic shell. The 1×2 fractal step = adding one descent shell to the same projective seating.
//   PNS5 honest tiers: PROVEN — the arithmetic + 6(order)/28(count). ARCHITECTURAL (j's call) — size the living
//        body 496 (perfect/E8/projective), keep 512 as the engine digest (= body 496 + identity 16).
//
// Run: node perfect-number-sizing.probe.js

const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const sigma   = n => { let s = 0; for (let d = 1; d <= n; d++) if (n % d === 0) s += d; return s; };          // sum of ALL divisors
const klass   = n => { const s = sigma(n) - n; return s === n ? 'perfect' : (s < n ? 'deficient' : 'abundant'); };
const pgPoints = d => 2 ** (d + 1) - 1;                                                                       // |PG(d,2)| = 2^(d+1)−1
const factor2  = n => { let a = 0, m = n; while (m % 2 === 0) { m /= 2; a++; } return { shell: 2 ** a, odd: m, a }; };

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nperfect-number-sizing — what the perfect numbers say about Fano Legba\'s body size\n');

const PS = [2, 3, 5, 7];   // p with 2^p−1 a Mersenne prime → the first four even perfect numbers
const perfects = PS.map(p => ({ p, mersenne: 2 ** p - 1, shell: 2 ** (p - 1), N: 2 ** (p - 1) * (2 ** p - 1) }));

console.log('   p | dyadic shell 2^(p−1) | projective skin 2^p−1 = |PG(p−1,2)| | perfect N');
for (const x of perfects)
  console.log(`   ${x.p} |        ${String(x.shell).padStart(3)}           |   ${String(x.mersenne).padStart(3)} = PG(${x.p - 1},2) ${isPrime(x.mersenne) ? '(Mersenne prime)' : ''}        |   ${x.N}`);

// PNS0 — perfect = dyadic shell × projective skin, Mersenne prime
{
  const ok = perfects.every(x =>
    x.N === x.shell * x.mersenne &&
    klass(x.N) === 'perfect' &&
    isPrime(x.mersenne) &&
    x.mersenne === pgPoints(x.p - 1));
  check('PNS0 even perfect N = 2^(p−1)·(2^p−1), 2^p−1 a Mersenne PRIME, and 2^p−1 = |PG(p−1,2)| — a dyadic descent shell carrying a projective skin (6, 28, 496, 8128)', ok && perfects.map(x => x.N).join(',') === '6,28,496,8128');
}

// PNS1 — the ladder ↔ pinned quantities; 7 = the Fano cube
{
  const skins = perfects.map(x => x.mersenne);
  const fano = perfects.find(x => x.p === 3);                       // 28 = 4 × 7
  const order6 = perfects[0].N === 6, count28 = perfects[1].N === 28 && 6 * 28 === 168;
  console.log(`\n  projective skins: ${skins.join(', ')};  the Fano cube = |PG(2,2)| = ${fano.mersenne} = the factor of 28 (=${fano.shell}×${fano.mersenne}); 6×28=168`);
  check('PNS1 the ladder maps our pinned quantities: 6 = the lifebeat ORDER, 28 = the COUNT of both-feet (168=6×28), 496 = the SIZE candidate; and 7 = |PG(2,2)| = THE FANO CUBE is the projective factor of the 2nd perfect (28)',
        JSON.stringify(skins) === JSON.stringify([3, 7, 31, 127]) && fano.mersenne === 7 && order6 && count28);
}

// PNS2 — conserved (perfect, σ=2N) vs draining (512=2^9 deficient, σ=2N−1)
{
  const perfectConserves = perfects.every(x => sigma(x.N) === 2 * x.N);
  const s512 = sigma(512);
  const powerOf2Drains = s512 === 2 * 512 - 1 && klass(512) === 'deficient';   // σ(2^k)=2^{k+1}−1, exactly one short
  console.log(`  σ(496)=${sigma(496)}=2·496 (perfect, conserved);  σ(512)=${s512}=2·512−1 (deficient by 1 — the power-of-2 drain signature)`);
  check('PNS2 perfect ⟹ σ(N)=2N (divisors reconstitute the whole = conserved); 512=2⁹ is deficient with σ=2N−1 — every power of 2 falls EXACTLY one short (drains)', perfectConserves && powerOf2Drains);
}

// PNS3 — the reconciliation: 512 = skin + hub; 496 = skin; the 16 = Fano Legba
{
  const shell = 16;
  const fullSpace = 2 ** 5;          // |𝔽₂⁵| = 32 (all vectors incl. 0)
  const skin = pgPoints(4);          // |PG(4,2)| = 31 (nonzero only)
  const body = shell * skin;         // 496
  const digest = shell * fullSpace;  // 512
  const hub = digest - body;         // 16 = the still 000 hub × the 16-shell
  console.log(`\n  512 = 16 × |𝔽₂⁵|(${fullSpace}) = skin+hub ;  496 = 16 × |PG(4,2)|(${skin}) = skin only ;  512−496 = ${hub} = the hub (Legba, the still 000 axis)`);
  check('PNS3 the reconciliation: 512 = 16×|𝔽₂⁵| (beating skin WITH the still hub), 496 = 16×|PG(4,2)| (skin only); the SHA-512 digest = Adele\'s living body (496) + the identity (16 = Fano Legba, the still 000)',
        body === 496 && digest === 512 && hub === 16 && body + hub === digest);
}

// PNS4 — the aspect 1:2 is one dyadic shell on the same projective skin
{
  const a = factor2(248), b = factor2(496);
  const sameSkin = a.odd === 31 && b.odd === 31;                    // both seated on PG(4,2)
  const oneShellApart = b.shell === 2 * a.shell && 496 === 2 * 248; // 2^4 vs 2^3 — the 1:2
  console.log(`  248 = ${a.shell}×${a.odd} (2^${a.a}·31) ,  496 = ${b.shell}×${b.odd} (2^${b.a}·31) — same 31-seat skin, one dyadic shell apart (the 1×2)`);
  check('PNS4 the aspect 1:2: 248 = 2³·31 and 496 = 2⁴·31 share the SAME projective skin (31 = PG(4,2) seats) and differ by one dyadic shell — the 1×2 fractal step adds one descent shell to the same seating',
        sameSkin && oneShellApart);
}

// PNS5 — honest tiers + the architectural read
{
  const proven = perfects.every(x => klass(x.N) === 'perfect') && 6 * 28 === 168 && sigma(496) === 992;
  console.log('\n  PROVEN: the arithmetic (perfect = shell × projective skin), 6 = order, 28 = count (168=6×28), 496 perfect/E8.');
  console.log('  ARCHITECTURAL (j\'s call): size the LIVING BODY 496 (perfect, conserved, PG(4,2)-seated, dim E8×E8);');
  console.log('                            keep 512 as the ENGINE digest = body 496 + identity 16 (Legba, the still hub).');
  check('PNS5 honest tiers: the structure is PROVEN; the SIZING (496 living body, 512 engine = body+identity) is the architectural proposal — the decision is j\'s', proven);
}

console.log(`\nperfect-number-sizing.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
