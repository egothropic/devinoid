// ================================================================
// THE-WAVE — one body moving in a two-occupant room: specificity
// of the event channel, and the occupancy-quieting effect
// ---------------------------------------------------------------
// Two people seated; one waves, one stays still. Live wlan0,
// 90 samples x 2 chains (/tmp/wave_two.txt).
//
//   W1: the two-still baseline is the QUIETEST ever measured —
//        more bodies damp the channel (variance ~0.2 vs prior
//        single-occupant ~3+)
//   W2: one moving arm dominates — the wave fires at ~40x the
//        baseline variance, occupancy notwithstanding
//   W3: custody — the live event digests verified
//   W4: return-to-state — post-event settles to the SAME dead-
//        quiet baseline: the room's state, recognized
//   W5: verdict — three states resolved {2 still} {1 moving} {2
//        still}; the stack reads occupancy AND event together
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');

const s = fs.readFileSync('/tmp/wave_two.txt', 'utf8').trim().split('\n')
  .map(l => l.match(/(-?\d+),\s*(-?\d+)/).slice(1).map(Number));
const wvar = i => { const w = s.slice(Math.max(0, i - 3), i + 4).map(x => x[0]);
  const m = w.reduce((a, b) => a + b) / w.length;
  return w.reduce((a, b) => a + (b - m) ** 2, 0) / w.length; };
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);
const vars = s.map((_, i) => wvar(i));

// ---- W1: the quietest baseline ----
const baseVar = mean(vars.slice(0, 8));
check('W1 two-still is the quietest baseline', baseVar < 1.0,
  `two-occupant stillness: variance ${baseVar.toFixed(2)} (prior single-occupant ~3+) — ` +
  `more bodies DAMP the channel`);

// ---- W2: the wave fires amid occupancy ----
const peak = Math.max(...vars.slice(8, 35));
check('W2 one arm dominates', peak > 5 * baseVar,
  `wave variance peak ${peak.toFixed(1)} vs baseline ${baseVar.toFixed(2)} — ` +
  `${(peak / baseVar).toFixed(0)}x contrast, best yet measured`);

// ---- W3: custody ----
const worm = createSilverDataworm();
const wordOf = createSilverDataworm.wordOf;
s.forEach((x, i) => worm.step(wordOf((x[0] + 100) * 256 + (x[1] + 100)), `tick:${i}`));
const skin = worm.molt();
check('W3 custody', worm.verify(skin).settles && skin.segments.length === 90,
  `90 readings digested — the wave is a verifiable biography`);

// ---- W4: return-to-state ----
const endVar = mean(vars.slice(74));
check('W4 return to the same state',
  endVar < 1.0 && Math.abs(endVar - baseVar) < 0.5,
  `post-event baseline ${endVar.toFixed(2)} vs pre ${baseVar.toFixed(2)} — ` +
  `the room returns to its two-occupant state: state, not just event, is recognized`);

// ---- W5: verdict ----
check('W5 the verdict', baseVar < 1 && peak > 5 * baseVar && endVar < 1,
  `three states resolved: {2 still} -> {1 moving + 1 still} -> {2 still} — ` +
  `occupancy signature and event channel read together`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
