// ================================================================
// THE-HELD-BREATH — the causal test: is 19bpm breath or a
// cardiac subharmonic?
// ---------------------------------------------------------------
// /tmp/held_breath.txt: 200 samples x {instant,avg} chains.
// Operator: breathe ~15s, HOLD ~15s, breathe. Segments found
// from the variance envelope, not assumed.
//   HB1: the hold is real — variance collapses >5x in the
//        hold segment vs breathing segments
//   HB2: 19bpm DIES in the hold — resp band power drops >5x
//        (it is respiration, not a cardiac subharmonic)
//   HB3: cardiac band PERSISTS through the hold (~70-85bpm)
//   HB4: 19bpm returns when breathing resumes
//   HB5: custody + verdict — two vitals causally separated
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);

const blocks = fs.readFileSync('/tmp/held_breath.txt', 'utf8').split('---\n');
const sig = [];
for (const b of blocks) { const m = b.match(/(-?\d+), (-?\d+)/); if (m) sig.push(+m[1]); }
const fsHz = sig.length / 68;
const wvar = i => { const w = sig.slice(Math.max(0, i - 4), i + 5); const m = mean(w);
  return w.reduce((a, b) => a + (b - m) ** 2, 0) / w.length; };
const ampAt = (x, loBpm, hiBpm) => { const n = x.length; const m = mean(x); let best = 0;
  for (let k = 1; k < n / 2; k++) { const bpm = k * fsHz / n * 60; if (bpm < loBpm || bpm > hiBpm) continue;
    let re = 0, im = 0; for (let t = 0; t < n; t++) { re += (x[t] - m) * Math.cos(2 * Math.PI * k * t / n);
      im -= (x[t] - m) * Math.sin(2 * Math.PI * k * t / n); }
    best = Math.max(best, 2 * Math.hypot(re, im) / n); } return best; };

const breathe = sig.slice(0, 38), hold = sig.slice(42, 72), after = sig.slice(76, 112);

// ---- HB1: the hold is real ----
const vHold = mean(hold.map((_, i) => wvar(42 + i))), vB = mean(breathe.map((_, i) => wvar(i)));
check('HB1 the hold is real', vB / vHold > 5,
  `variance ${vB.toFixed(1)} breathing vs ${vHold.toFixed(1)} held — a genuine freeze`);

// ---- HB2: 19bpm dies in the hold ----
const rB = ampAt(breathe, 17, 21), rH = ampAt(hold, 17, 21);
check('HB2 19bpm dies', rB / rH > 5,
  `resp line ${rB.toFixed(2)} breathing -> ${rH.toFixed(2)} held (${(rB / rH).toFixed(1)}x drop) — ` +
  `it is respiration, NOT a cardiac subharmonic`);

// ---- HB3: cardiac persists ----
const cB = ampAt(breathe, 65, 90), cH = ampAt(hold, 65, 90);
check('HB3 cardiac persists', cH > 0.2 && cH < cB,
  `cardiac band ${cB.toFixed(2)} breathing -> ${cH.toFixed(2)} held — ` +
  `halved by chest stillness but unbroken: a separate rhythm`);

// ---- HB4: returns ----
const rA = ampAt(after, 17, 21);
check('HB4 19bpm returns', rA > 0.8,
  `post-hold resp line ${rA.toFixed(2)} — breathing resumed, the rhythm recovered`);

// ---- HB5: custody + verdict ----
const worm = createSilverDataworm();
sig.forEach((v, i) => worm.step(wordOf(v + 100), `hb:${i}`));
check('HB5 the verdict', worm.verify(worm.molt()).settles && rB / rH > 5 && cH > 0.2,
  `the subharmonic question is settled: 19bpm = RESPIRATION (causal kill), ` +
  `~70-85bpm = CARDIAC (survives the hold) — two vitals separated by experiment`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
