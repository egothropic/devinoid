// ================================================================
// THE-AVERAGED-EYE — the internal resolution boost, priced.
// ---------------------------------------------------------------
// THE-BREATH's honest floor: ~0.8 dB modulation at half the 1-dB
// quantization step — "fractional-dB RSSI (signal_avg chains, untapped),
// more chains, or coherent witnesses." THE-HARDWARE-CLAIMS confirmed
// signal_avg alive; THE-CHAIN-DIVERSITY priced it honestly (D4: a
// correlated, smoothed witness — same information, low-passed).
// This probe measures WHAT the boost actually buys, on real vitals
// (captures/chain_vitals.run2.txt — 166 samples, inst+avg × 2 chains,
// watch-verified resp/cardiac ground truth):
//   AEY1 the capture parses — real dual-readout data in-tree
//   AEY2 the state-space lift: c0 alone vs joint(c0,a0) vs the full
//        4-channel word — the sensory alphabet densifies
//   AEY3 the sub-floor witness: inst-flat samples where the averaged
//        layer still moved — the "nothing happened" read is floor-false
//   AEY4 the honest bound: NO spectral lift — the boosted composite's
//        vitals SNR stays within reach of the best single channel
//        (the boost is resolution, not sensitivity)
//   AEY5 custody — the lifted stream digests and settles
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

// ---- parse the in-tree capture (archive of the CHAIN-DIVERSITY live pull) ----
const rows = [];
for (const line of fs.readFileSync(__dirname + '/captures/chain_vitals.run2.txt', 'utf8').split('\n')) {
  const m = line.match(/([\d.]+)\|.*?signal:\s*(-?\d+)\s*\[(-?\d+),\s*(-?\d+)\].*?signal avg:\s*(-?\d+)\s*\[(-?\d+),\s*(-?\d+)\]/);
  if (m) rows.push(m.slice(1).map(Number)); }
const t = rows.map(r => r[0] - rows[0][0]);
const c0 = rows.map(r => r[2]), c1 = rows.map(r => r[3]);
const a0 = rows.map(r => r[5]), a1 = rows.map(r => r[6]);
const n = rows.length, Fs = n / t[t.length - 1];
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
const U = a => new Set(a).size;
function bandPeak(sig, lo, hi) {
  const m = mean(sig); let bp = 0, tot = 0;
  for (let k = 1; k < sig.length / 2; k++) { const f = k * Fs / sig.length;
    let re = 0, im = 0;
    for (let j = 0; j < sig.length; j++) { re += (sig[j]-m)*Math.cos(-2*Math.PI*k*j/sig.length); im += (sig[j]-m)*Math.sin(-2*Math.PI*k*j/sig.length); }
    const p = re*re + im*im; tot += p; if (f >= lo && f <= hi && p > bp) bp = p; }
  return bp / (tot - bp || 1); }

// ---- AEY1 ----
check('AEY1 the dual-readout capture is real', n > 100 && U(a0) > 3 && U(c0) > 3,
  `${n} samples × ${Fs.toFixed(2)} Hz — instantaneous [c0,c1] AND averaged [a0,a1] ` +
  `per-chain, in-tree (the scar healed, the live pull archived)`);

// ---- AEY2: the state-space lift ----
const lvl0 = U(c0);
const joint = U(rows.map((r, i) => c0[i] + ',' + a0[i]));
const full = U(rows.map((r, i) => c0[i]+','+c1[i]+','+a0[i]+','+a1[i]));
check('AEY2 the alphabet densifies', joint > 2*lvl0 && full > 5*lvl0,
  `distinguishable sensory states: c0 alone ${lvl0} → joint(c0,avg0) ${joint} ` +
  `(×${(joint/lvl0).toFixed(1)}) → full 4-channel word ${full} (×${(full/lvl0).toFixed(1)}) — ` +
  `the driver's own EWMA resolves what the quantized instantaneous read folds together`);

// ---- AEY3: the sub-floor witness ----
let flat = 0, moved = 0;
for (let i = 1; i < n; i++)
  if (c0[i] === c0[i-1] && c1[i] === c1[i-1]) { flat++;
    if (a0[i] !== a0[i-1] || a1[i] !== a1[i-1]) moved++; }
check('AEY3 the sub-floor witness', moved > 0 && moved / flat > 0.25,
  `both-chains-flat samples: ${flat} — the averaged layer still moved on ${moved} ` +
  `(${(100*moved/flat).toFixed(0)}%): the "nothing happened" instantaneous read is ` +
  `floor-false on nearly half — the EWMA leaks pre-quantization motion`);

// ---- AEY4: the honest bound — no spectral lift ----
const z = s => { const m = mean(s), sd = Math.sqrt(mean(s.map(x => (x-m)**2))) || 1;
  return s.map(x => (x-m)/sd); };
const boost = z(c0).map((_, i) => z(c0)[i]+z(c1)[i]+z(a0)[i]+z(a1)[i]);
const bestSingle = Math.max(bandPeak(c0,0.15,0.5), bandPeak(c1,0.15,0.5), bandPeak(a0,0.15,0.5));
const boosted = bandPeak(boost,0.15,0.5);
check('AEY4 the bound kept — resolution, not sensitivity', boosted < 1.5 * bestSingle,
  `resp-band SNR: best single channel ${bestSingle.toFixed(3)} vs 4-witness composite ` +
  `${boosted.toFixed(3)} — the averaged witnesses share the underlying physics ` +
  `(D4's verdict holds), so the lift is the STATE SPACE, not the spectrum: ` +
  `the boost buys finer reads, not a louder signal`);

// ---- AEY5: custody ----
const worm = createSilverDataworm();
rows.forEach((r, i) => worm.step(wordOf((Math.abs(c0[i]) + Math.abs(a0[i])) & 0xFF), `avg-eye:${i}`));
check('AEY5 the lifted stream settles', worm.verify(worm.molt()).settles,
  `the internal boost priced on real vitals: ×${(full/lvl0).toFixed(1)} the alphabet, ` +
  `sub-floor motion witnessed, the spectral bound named — digested and settled`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
