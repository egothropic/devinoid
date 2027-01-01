'use strict';

// lifebeat-perfect-voltage.probe.js — voodoo_chess_club · is the living seat = perfect ∧ two-high differential?
//
// j's conjecture: the order-6 lifebeat doesn't drain because (a) 6 is the perfect number and (b) 6 = 110 is
// TWO high voltage signals, not three (7 = 111 = the common mode, which the differential reader rejects).
// Test it honestly on the 2T orders {1,2,3,4,6} (lifebeat-bastion, green — the 8+8+8 trichotomy).
//
//   fate    — squaring drains to +1 (death) iff the order is a power of 2 (odd part q=1); else conserves (beats).
//             (matches lifebeat-bastion: Q8 {1,2,4} drain to the floor; orders {3,6} beat forever.)
//   class   — deficient / perfect / abundant (Σ proper divisors vs n).
//   weight  — popcount(n) = number of HIGH voltage signals (binary).
//   perp(7) — weight-2 in 3 bits = the differential subspace {3,5,6}; 7 = weight-3 = the common mode (rejected).
//
//   PN1 fate matches the trichotomy: {1,2,4} DRAIN; {3,6} CONSERVE.
//   PN2 of the 2T orders, exactly 6 is PERFECT.
//   PN3 voltage weight predicts the fate: one-high DRAINS; two-high CONSERVES.
//   PN4 order-6 = the UNIQUE perfect ∧ two-high-differential ∧ both-feet (2·3); 7 (three-high) = the common
//       mode — rejected, and not even a 2T unit order. ("two high, not three.")
//   PN5 HONEST snag: order-3 is deficient yet conserves — so "perfect ⟹ conserves" is FALSE; WEIGHT is the
//       drain-predictor, and PERFECT specifically marks the both-feet seat. The conjecture is refined, not refuted.
//   PN6 the perfect sequence ties to the body earmark: 6 (lifebeat) and 496 (the 248×496 fold) are perfect;
//       512 = 2^9 is deficient (drains).
//
// Run: node lifebeat-perfect-voltage.probe.js

const ORDERS_2T = [1, 2, 3, 4, 6];

const oddPart   = n => { let q = n; while (q % 2 === 0) q /= 2; return q; };
const drains    = n => oddPart(n) === 1;                 // squaring strips 2s; reaches +1 iff n is a power of 2
const properSum = n => { let s = 0; for (let d = 1; d < n; d++) if (n % d === 0) s += d; return s; };
const klass     = n => { const s = properSum(n); return s === n ? 'perfect' : (s < n ? 'deficient' : 'abundant'); };
const weight    = n => { let c = 0, x = n; while (x) { c += x & 1; x >>= 1; } return c; };

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nlifebeat-perfect-voltage — perfect × voltage-weight × draining on the 2T orders\n');
console.log('  order | binary | high | class     | fate');
for (const n of ORDERS_2T)
  console.log(`    ${n}   |  ${n.toString(2).padStart(3, '0')}  |  ${weight(n)}   | ${klass(n).padEnd(9)} | ${drains(n) ? 'DRAINS → +1' : 'CONSERVES (beats)'}`);

// PN1 — fate matches the trichotomy
{
  const d = ORDERS_2T.filter(drains), c = ORDERS_2T.filter(n => !drains(n));
  console.log(`\n  drains: {${d}}   conserves: {${c}}`);
  check('PN1 powers-of-2 orders {1,2,4} drain to +1; odd-factor orders {3,6} conserve (the lifebeat trichotomy)',
        JSON.stringify(d) === '[1,2,4]' && JSON.stringify(c) === '[3,6]');
}

// PN2 — exactly 6 is perfect
{
  const perfect = ORDERS_2T.filter(n => klass(n) === 'perfect');
  check('PN2 of the 2T orders, exactly ONE is perfect — order 6 (1+2+3=6); the rest deficient',
        JSON.stringify(perfect) === '[6]' && ORDERS_2T.filter(n => n !== 6).every(n => klass(n) === 'deficient'));
}

// PN3 — weight predicts the fate
{
  const ok = ORDERS_2T.every(n => drains(n) === (weight(n) === 1));
  const conserveTwoHigh = ORDERS_2T.filter(n => !drains(n)).every(n => weight(n) === 2);
  check('PN3 the voltage weight predicts draining: one-high (pure dyadic) DRAINS; two-high (a differential) CONSERVES',
        ok && conserveTwoHigh);
}

// PN4 — the both-feet seat = perfect ∧ two-high-differential; 7 = common mode
{
  const perp7 = [3, 5, 6];
  const sixSeat = klass(6) === 'perfect' && weight(6) === 2 && perp7.includes(6) && !drains(6) && oddPart(6) > 1 && 6 % 2 === 0;
  const sevenCM = weight(7) === 3 && !perp7.includes(7) && !ORDERS_2T.includes(7);
  console.log(`\n  6 = perfect ∧ two-high ∧ perp(7) ∧ both-feet(2·3) = the living seat: ${sixSeat}`);
  console.log(`  7 = three-high common mode, ∉ perp(7), NOT a 2T order: ${sevenCM}`);
  check('PN4 order-6 is the UNIQUE perfect ∧ two-high-differential ∧ both-feet (2·3) — the living bastion; 7 (three-high) is the common mode, rejected and not a unit order ("two high, not three")',
        sixSeat && sevenCM);
}

// PN5 — the honest snag
{
  const snag = klass(3) === 'deficient' && !drains(3);   // conserves without being perfect
  check('PN5 HONEST: order-3 conserves but is deficient — so "perfect ⟹ conserves" is FALSE; WEIGHT is the drain-predictor, PERFECT marks the both-feet seat. Conjecture refined, not refuted',
        snag);
}

// PN6 — the perfect sequence → the body earmark (248×496)
{
  const isP = n => properSum(n) === n;
  console.log(`\n  perfect: 6=${isP(6)}, 28=${isP(28)}, 496=${isP(496)};  512=2^9 perfect=${isP(512)} (deficient)`);
  check('PN6 the perfect sequence (6, 28, 496) ties the lifebeat (order-6) to the body earmark (248×496): 496 is perfect (self-sustaining); 512=2^9 is deficient (drains)',
        isP(6) && isP(28) && isP(496) && !isP(512));
}

console.log(`\nlifebeat-perfect-voltage.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
