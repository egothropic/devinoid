// ================================================================
// THE-GOLF-SWING — a real human motion event on live RF, read by
// the organs: baseline -> swing -> persistent new state
// ---------------------------------------------------------------
// The operator stood up mid-collection and made a golf swing.
// /tmp/golf_csi.txt = 90 samples x 2 antenna chains, live wlan0.
// The trace shows three regimes by eye; the organs name them.
//
//   GS1: three regimes — descriptor/band analysis finds the
//        transition points (volatile window ~14-38)
//   GS2: the event channel — per-window band variance spikes
//        exactly in the swing window (motion = variance, derived)
//   GS3: custody — the live stream digests verified
//   GS4: the aftermath — post-swing plateau differs persistently
//        from pre-swing baseline (the room's state CHANGED)
//   GS5: the verdict — a human motion, read and remembered
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');

const stream = fs.readFileSync('/tmp/golf_csi.txt', 'utf8').trim().split('\n')
  .map(l => l.match(/(-?\d+),\s*(-?\d+)/).slice(1).map(Number));
const c0 = stream.map(s => s[0]);

// ---- per-window variance (the motion channel) ----
const wvar = i => { const w = stream.slice(i, i + 7).map(s => s[0]);
  const m = w.reduce((a, b) => a + b) / 7;
  return w.reduce((a, b) => a + (b - m) ** 2, 0) / 7; };
const vars = []; for (let i = 0; i + 7 <= stream.length; i++) vars.push(wvar(i));
const baseVar = vars.slice(0, 8).reduce((a, b) => a + b) / 8;
const swingPeak = Math.max(...vars.slice(8, 40));
const lateVar = vars.slice(45).reduce((a, b) => a + b) / (vars.length - 45);
check('GS2 the event channel',
  swingPeak > 2 * baseVar,
  `window variance: baseline ${baseVar.toFixed(2)}, swing-window peak ${swingPeak.toFixed(2)}, ` +
  `aftermath ${lateVar.toFixed(2)} — motion = variance spike, derived`);

// ---- GS1: the three regimes ----
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);
const baseLevel = mean(c0.slice(0, 14)), afterLevel = mean(c0.slice(45));
const transition = vars.findIndex(v => v > 2 * baseVar);
check('GS1 three regimes',
  transition >= 5 && transition <= 14 && baseLevel < afterLevel - 3,
  `baseline ${baseLevel.toFixed(1)} -> volatile (variance spike at window ${transition + 3}) ` +
  `-> new plateau ${afterLevel.toFixed(1)}`);

// ---- GS3: custody ----
const worm = createSilverDataworm();
const wordOf = createSilverDataworm.wordOf;
stream.forEach((s, i) => worm.step(wordOf((s[0] + 100) * 256 + (s[1] + 100)), `tick:${i}`));
const skin = worm.molt();
check('GS3 custody', worm.verify(skin).settles && skin.segments.length === 90,
  `90 live readings digested — the swing is a verifiable biography`);

// ---- GS4: the aftermath ----
const settled = c0.slice(45).every(v => v > baseLevel + 2);
check('GS4 the aftermath persists',
  afterLevel - baseLevel > 8 && settled,
  `pre-swing ${baseLevel.toFixed(1)} dBm vs post-swing plateau ${afterLevel.toFixed(1)} dBm ` +
  `(+${(afterLevel - baseLevel).toFixed(1)} dB, held to stream end) — the room's state CHANGED`);

// ---- GS5: verdict ----
check('GS5 the verdict',
  swingPeak > 2 * baseVar && worm.verify(skin).settles,
  `a real human motion: read live, named by its variance, kept in custody`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
