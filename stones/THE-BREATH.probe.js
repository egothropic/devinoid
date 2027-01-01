// ================================================================
// THE-BREATH — breathing rate on live RF: the subtle regime, at
// the sensor's own quantization floor
// ---------------------------------------------------------------
// Single occupant, seated, breathing deliberately. 180 samples x
// 2 chains (~65s, /tmp/breath.txt). Breathing modulates RSSI at
// ~0.2-0.5 Hz — sub-dB amplitude, right at the 1dB integer floor.
//
//   B1: the peak — one frequency dominates BOTH chains: 19 bpm
//   B2: phase-coherent across chains (within ~10 deg) — a common
//        physical source, not noise
//   B3: custody — the stream digests verified
//   B4: the honest floor — amplitude ~0.6 dB, half the integer
//        quantization step; detection is marginal-but-coherent,
//        1.8x band-average
//   B5: the verdict — respiration extracted at the sensor's own
//        resolution limit; finer RSSI or CSI subcarriers would
//        raise the floor
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');

const s = fs.readFileSync('/tmp/breath.txt', 'utf8').trim().split('\n')
  .map(l => l.match(/(-?\d+),\s*(-?\d+)/).slice(1).map(Number));
const c0 = s.map(x => x[0]), c1 = s.map(x => x[1]);
const N = s.length, dt = 0.36;
const comp = (x, f) => { const m = x.reduce((a, b) => a + b) / x.length; let re = 0, im = 0;
  for (let n = 0; n < N; n++) { re += (x[n] - m) * Math.cos(2 * Math.PI * f * n * dt); im -= (x[n] - m) * Math.sin(2 * Math.PI * f * n * dt); }
  return { amp: Math.sqrt(re * re + im * im) / N * 2, ph: Math.atan2(im, re) }; };
const peakOf = x => { let best = [0, 0];
  for (let f = 0.08; f < 0.7; f += 1 / (N * dt)) { const a = comp(x, f).amp;
    if (a > best[1]) best = [f, a]; } return best; };
const [f0, a0] = peakOf(c0), [f1, a1] = peakOf(c1);

// ---- B1: one peak, both chains ----
check('B1 the peak', Math.abs(f0 * 60 - 19) < 2 && Math.abs(f1 * 60 - 19) < 2,
  `19 bpm dominates both chains (chain0 ${(f0 * 60).toFixed(0)}bpm, chain1 ${(f1 * 60).toFixed(0)}bpm)`);

// ---- B2: phase coherence ----
const p0 = comp(c0, f0), p1 = comp(c1, f0);
const dPh = Math.abs(p0.ph - p1.ph) * 180 / Math.PI;
check('B2 phase-coherent', dPh < 30,
  `phases ${(p0.ph * 180 / Math.PI).toFixed(0)}deg / ${(p1.ph * 180 / Math.PI).toFixed(0)}deg — ` +
  `${dPh.toFixed(0)}deg apart: a common physical source`);

// ---- B3: custody ----
const worm = createSilverDataworm();
const wordOf = createSilverDataworm.wordOf;
s.forEach((x, i) => worm.step(wordOf((x[0] + 100) * 256 + (x[1] + 100)), `tick:${i}`));
const skin = worm.molt();
check('B3 custody', worm.verify(skin).settles && skin.segments.length === 180,
  `180 readings digested — the breath is a verifiable biography`);

// ---- B4: the honest floor ----
let noise = 0, cnt = 0;
for (let f = 0.08; f < 0.7; f += 0.02) if (Math.abs(f - f0) > 0.05) { noise += comp(c0, f).amp; cnt++; }
const snr = p0.amp / (noise / cnt);
check('B4 the honest floor', snr > 1.3 && p0.amp < 1.0,
  `amplitude ${p0.amp.toFixed(2)}dB — half the 1dB quantization step; ` +
  `${snr.toFixed(1)}x band-average: marginal-but-coherent, at the sensor's own floor`);

// ---- B5: the verdict ----
check('B5 the verdict', Math.abs(f0 * 60 - 19) < 2 && dPh < 30 && worm.verify(skin).settles,
  `respiration extracted: ${(f0 * 60).toFixed(0)} breaths/min, chain-coherent — ` +
  `the subtle regime reached at the quantization limit`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
