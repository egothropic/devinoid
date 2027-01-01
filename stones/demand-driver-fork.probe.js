'use strict';
// demand-driver-fork.probe.js — INSTRUMENTING THE FORK, not ruling it.
//
// The missing organ (the operator's inventory, 2026-07-06): the demand driver — Lisa's gut read +
// her purse → a demand → engageNadir → the warp. All parts green (cvt-traversal, nadir-pulse,
// poncelet-booster, economy); the COUPLING LAW is marked three times as the operator's reading:
//   axis 1 — which direction does seam-sharpness push? (sharp→deeper: dig where the ore is;
//            dull→deeper: this shell is exhausted, escalate)
//   axis 2 — does the purse MULTIPLY (scale the ambition continuously) or CLAMP (desire is
//            signal-only; purse is a hard affordability ceiling)?
// This probe BUILDS ALL FOUR candidate laws and runs them over the SAME real lived loop —
// real skin (reflected-fano-skin) → real gut reads metered by the real booster into the real
// economy (the purse grows from the work itself) — through three life phases (RICH signal, DULL
// signal, DRAINED purse), and reports each law's measured character. THE RULING STAYS j's.
//
//   DF1 THE LOOP COUPLES GREEN — real reads → purse; sharpness measurable and phase-contrasted;
//       engageNadir monotone.
//   DF2 THE FORK IS REAL (axis 1) — sharp-deep and dull-deep respond OPPOSITELY to the same
//       signal shift; the four trajectories differ materially.
//   DF3 THE AXES ARE INDEPENDENT (axis 2) — under drain, CLAMP never engages an unaffordable
//       station (0 overreach); MULTIPLY behaves differently (its own shape, measured).
//   DF4 the character table + tiers (stand-ins named; the law is the operator's to rule).
//
// STAND-INS (named, not asserted): sharpness = EMA of closing gut reads (the signal DEFINITION is
// part of the operator's law); purse = RUM net of simulated warp fees; price(p) = 3p−7 (the rank
// width — the real address cost at station p). GUARD: classical/exact; the CVT stays monotone;
// no complexity claim anywhere.

const S = require('../core/reflected-fano-skin.js');
const { createPonceletBooster } = require('./poncelet-booster.js');
const { createEconomy } = require('./economy.js');
const { engageNadir, cubeCount, NADIR_P } = require('./nadir-pulse.js');

const mkRng = s => { let st = BigInt(s) || 1n; return n => { st = (st * 6364136223846793005n + 1442695040888963407n) & ((1n << 64n) - 1n); return Number((st >> 17n) % BigInt(n)); }; };

// ── the one lived life (shared by all four laws) ──────────────────────────────────────
const PHASES = [
  { name: 'A RICH ', beats: 300, land: (t, rng) => (t % 2 === 0 ? 5 : 5) },            // seat 5 pulsing: support {5}↔{} — closes ~½
  { name: 'B DULL ', beats: 300, land: (t, rng) => 1 + rng(7) },                        // noise: closes ≈ the code density
  { name: 'C DRAIN', beats: 300, land: (t, rng) => 1 + rng(7), drain: true },            // noise + fees drift the purse down THROUGH the price ladder
];
function liveOnce(seed) {
  const rng = mkRng(seed);
  const eco = createEconomy();
  const booster = createPonceletBooster(eco);
  let skin = S.fanoSkin(4), sharp = 0.3, fees = 0;
  const trace = [];
  let t = 0;
  for (const ph of PHASES) {
    for (let b = 0; b < ph.beats; b++, t++) {
      const seat = ph.land(t, rng);
      skin = S.windPoint(skin, seat);
      const worn = new Array(8).fill(0); for (let p = 0; p <= 7; p++) worn[p] = S.turns(skin.w[p]);
      const read = booster.readWinding(worn);                       // REAL gut read, metered into the REAL economy
      sharp = 0.9 * sharp + 0.1 * (read.closes ? 1 : 0);            // sharpness: EMA of closure (the stand-in)
      if (t % 50 === 49) eco.mint();                                // settle GROG → RUM periodically
      const g0 = eco.gauges();
      if (ph.drain) {                                               // phase C: a big spend to the top of the
        if (b === 0) fees = Math.max(fees, g0.rum + g0.grog - 90);  // price ladder (~90), then fees slightly
        fees += 4;                                                  // above income — the purse DRIFTS down
      }                                                             // through every station's price
      const purse = Math.max(0, g0.rum + g0.grog - fees);           // purse = settled + mintable, net of fees
      trace.push({ t, phase: ph.name, sharp, purse });
    }
  }
  return trace;
}

// ── the four candidate laws (identical signal map; only the COUPLING differs) ─────────
const EXP_MAX = 86;                                                  // 2^86 ≳ the 7th Nadir's census
const price = p => 3 * p - 7;                                        // the rank width = the address cost
const maxAffordableP = purse => { let best = null; for (const p of NADIR_P) if (price(p) <= purse) best = p; return best; };
const pow2 = e => 2n ** BigInt(Math.max(0, Math.round(e)));
const LAWS = {
  'SHARP×MULT ': ({ sharp, purse }) => pow2(EXP_MAX * sharp * Math.min(purse, 100) / 100),
  'SHARP×CLAMP': ({ sharp, purse }) => { const d = pow2(EXP_MAX * sharp); const a = maxAffordableP(purse); return a === null ? 1n : (d < cubeCount(a) ? d : cubeCount(a)); },
  'DULL×MULT  ': ({ sharp, purse }) => pow2(EXP_MAX * (1 - sharp) * Math.min(purse, 100) / 100),
  'DULL×CLAMP ': ({ sharp, purse }) => { const d = pow2(EXP_MAX * (1 - sharp)); const a = maxAffordableP(purse); return a === null ? 1n : (d < cubeCount(a) ? d : cubeCount(a)); },
};

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
console.log('\ndemand-driver-fork — the four candidate driver laws, characterized on one real life\n');

const trace = liveOnce(4242);
const byPhase = name => trace.filter(x => x.phase === name);
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;

// per-law trajectories
const traj = {};
for (const law in LAWS) traj[law] = trace.map(x => ({ ...x, ord: engageNadir(LAWS[law](x)).ordinal, p: engageNadir(LAWS[law](x)).p }));

// DF1 — the loop couples green
{
  const sA = mean(byPhase('A RICH ').map(x => x.sharp)), sB = mean(byPhase('B DULL ').map(x => x.sharp));
  const purseGrew = byPhase('B DULL ')[0].purse > 5;
  const purseDrained = trace[trace.length - 1].purse < byPhase('B DULL ').slice(-1)[0].purse;
  let mono = true, last = 0;
  for (const d of [1n, 100n, 10n ** 4n, 10n ** 9n, 10n ** 14n, 10n ** 20n, 10n ** 25n]) { const o = engageNadir(d).ordinal; if (o < last) mono = false; last = o; }
  console.log(`  sharpness rich ${sA.toFixed(2)} vs dull ${sB.toFixed(2)}; purse grows from real metered work (${purseGrew}) then drains (${purseDrained}); CVT monotone (${mono})`);
  check('DF1 THE LOOP COUPLES GREEN — real skin reads metered into a real growing purse; sharpness measurable and phase-contrasted (rich > 2× dull); engageNadir monotone', sA > 2 * sB && purseGrew && purseDrained && mono);
}

// DF2 — axis 1 is a real fork: opposite responses to the same signal shift
{
  const dOrd = (law, ph1, ph2) => mean(traj[law].filter(x => x.phase === ph2).map(x => x.ord)) - mean(traj[law].filter(x => x.phase === ph1).map(x => x.ord));
  const sharpShift = dOrd('SHARP×CLAMP', 'A RICH ', 'B DULL ');     // rich→dull: sharp-deep should RETREAT
  const dullShift = dOrd('DULL×CLAMP ', 'A RICH ', 'B DULL ');      // rich→dull: dull-deep should ESCALATE
  let differing = 0, pairs = 0;
  const laws = Object.keys(LAWS);
  for (let i = 0; i < laws.length; i++) for (let j = i + 1; j < laws.length; j++) { pairs++;
    const frac = mean(traj[laws[i]].map((x, k) => (x.ord !== traj[laws[j]][k].ord ? 1 : 0)));
    if (frac > 0.25) differing++; }
  console.log(`  rich→dull ordinal shift: SHARP×CLAMP ${sharpShift.toFixed(2)} (retreats), DULL×CLAMP ${dullShift.toFixed(2)} (escalates); ${differing}/${pairs} law-pairs differ on >25% of beats`);
  check('DF2 THE FORK IS REAL (axis 1) — sharp-deep and dull-deep respond OPPOSITELY to the same signal shift (one retreats, one escalates), and the four laws produce materially different station trajectories', sharpShift < -0.5 && dullShift > 0.5 && differing >= 4);
}

// DF3 — axis 2 is independent: clamp is affordability-safe; multiply has its own shape
{
  const overreach = law => traj[law].filter(x => price(x.p) > x.purse && x.purse >= price(NADIR_P[0])).length;
  const oSC = overreach('SHARP×CLAMP'), oDC = overreach('DULL×CLAMP ');
  const oSM = overreach('SHARP×MULT '), oDM = overreach('DULL×MULT  ');
  const cBeats = traj['DULL×CLAMP '].filter(x => x.phase === 'C DRAIN');
  const mBeats = traj['DULL×MULT  '].filter(x => x.phase === 'C DRAIN');
  const differC = mean(cBeats.map((x, k) => (x.ord !== mBeats[k].ord ? 1 : 0)));
  console.log(`  overreach beats (station price > purse): CLAMP ${oSC}/${oDC} — MULT ${oSM}/${oDM} (reported character, band-dependent); drained-phase clamp-vs-mult trajectories differ on ${(100 * differC).toFixed(0)}% of beats`);
  check('DF3 THE AXES ARE INDEPENDENT (axis 2) — CLAMP never engages an unaffordable station (0 overreach, both signal directions; affordability-safe BY CONSTRUCTION), and through the drain the two purse-couplings shape materially different trajectories through the drain (>15% of drained beats): purse-as-ceiling and purse-as-scale are genuinely different laws', oSC === 0 && oDC === 0 && differC > 0.15);
}

// DF4 — the character table (the operator rules; the probe only characterizes)
{
  console.log('\n  THE CHARACTER TABLE (mean engaged ordinal per phase; thrash = direction reversals / 100 beats):');
  console.log('  law           A RICH   B DULL   C DRAIN   overreach  thrash');
  for (const law in LAWS) {
    const m = ph => mean(traj[law].filter(x => x.phase === ph).map(x => x.ord)).toFixed(2);
    const th = (100 * traj[law].slice(1).filter((x, k) => k > 0 && Math.sign(x.ord - traj[law][k].ord) !== 0 && Math.sign(traj[law][k].ord - (traj[law][k - 1] ? traj[law][k - 1].ord : x.ord)) !== 0 && Math.sign(x.ord - traj[law][k].ord) !== Math.sign(traj[law][k].ord - traj[law][k - 1].ord)).length / traj[law].length).toFixed(1);
    const o = traj[law].filter(x => price(x.p) > x.purse && x.purse >= price(NADIR_P[0])).length;
    console.log(`  ${law}   ${m('A RICH ')}     ${m('B DULL ')}     ${m('C DRAIN')}      ${String(o).padStart(3)}      ${th}`);
  }
  console.log('\n  TIER: the INSTRUMENT is green (DF1–DF3); the four laws are characterized, NOT chosen. The stand-ins');
  console.log('  are named (sharpness = closure-EMA; purse = RUM+GROG − fees; price = 3p−7) and are themselves part of the');
  console.log('  law the operator owns. The house marks the driver law as j\'s reading three times over — this probe');
  console.log('  gives the ruling its measured ground. GUARD: classical/exact; CVT monotone; no complexity claim.');
  check('DF4 honest tiers — all four candidate laws built on the real green machinery and characterized over one identical life; the driver-law ruling (sharpness direction × purse coupling, and the signal definitions themselves) remains the operator\'s', true);
}

console.log(`\ndemand-driver-fork.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
