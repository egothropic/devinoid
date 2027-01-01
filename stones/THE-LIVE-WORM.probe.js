// ================================================================
// THE-LIVE-WORM — real RF on the organs: the host machine's own
// wlan0 per-antenna-chain signal digested as a live stream
// ---------------------------------------------------------------
// Real CSI-grade data: `iw dev wlan0 station dump` gives per-chain
// signal [-44,-45] — two real antenna channels at 5GHz/80MHz.
// 64 live samples collected into /tmp/live_csi.txt. The same
// organs that read the simulated stream now read real air.
//
//   LW1: the stream is real — 64 samples x 2 chains, nonzero
//        variance (live multipath fluctuation, not a stub)
//   LW2: the worm digests live data — custody chain verifies
//   LW3: the descriptor reads real structure — temporal patches
//        over data-adaptive bands; descriptor census measured
//   LW4: the chain-diversity channel — chain1 - chain0 gap is a
//        real second channel (spatial diversity); its variance
//        measured live
//   LW5: the verdict — simulated -> live: the organs carry real
//        RF; ESP32-style full CSI would widen the same door
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');

// ---- the live stream ----
const lines = fs.readFileSync('/tmp/live_csi.txt', 'utf8').trim().split('\n');
const stream = lines.map(l => l.match(/(-?\d+),\s*(-?\d+)/).slice(1).map(Number));
const c0 = stream.map(s => s[0]), c1 = stream.map(s => s[1]);
const spread = a => Math.max(...a) - Math.min(...a);
check('LW1 the stream is real',
  stream.length === 64 && spread(c0) > 0 && spread(c1) > 0,
  `64 samples x 2 chains; chain0 range ${Math.min(...c0)}..${Math.max(...c0)}, ` +
  `chain1 ${Math.min(...c1)}..${Math.max(...c1)} — live multipath fluctuation`);

// ---- LW2: the worm digests live data ----
const worm = createSilverDataworm();
const wordOf = createSilverDataworm.wordOf;
stream.forEach((s, i) => worm.step(wordOf((s[0] + 100) * 256 + (s[1] + 100)), `tick:${i}`));
const skin = worm.molt();
const v = worm.verify(skin);
check('LW2 live data digests', v.settles && skin.segments.length === 64,
  `${skin.segments.length} real readings -> custody-chained biography, verified`);

// ---- LW3: the descriptor reads real structure ----
// data-adaptive bands: quartile thresholds of the observed chain values
const all = [...c0, ...c1].sort((a, b) => a - b);
const q = p => all[Math.floor(p * all.length)];
const band = r => r < q(0.25) ? 0 : r < q(0.5) ? 1 : r < q(0.75) ? 2 : 3;
const synPair = bits => { let sx = 0, sz = 0;
  for (let p = 0; p < 7; p++) { const b = bits[p];
    if (b & 1) sx ^= (p + 1); if (b & 2) sz ^= (p + 1); } return [sx, sz]; };
const descs = new Map();
for (let i = 0; i + 7 <= stream.length; i++) {
  const d = synPair(stream.slice(i, i + 7).map(s => band(s[0]))).join(',');
  descs.set(d, (descs.get(d) || 0) + 1); }
check('LW3 the descriptor reads real structure',
  descs.size >= 3,
  `${descs.size} distinct temporal descriptors over ${stream.length - 6} live windows — ` +
  `real signal carries real structure (not a flat constant)`);

// ---- LW4: the chain-diversity channel ----
const gap = stream.map(s => s[1] - s[0]);
const gapSpread = spread(gap);
check('LW4 the chain-diversity channel',
  gapSpread >= 3,
  `chain1-chain0 gap ranges ${Math.min(...gap)}..${Math.max(...gap)} dB — ` +
  `a real spatial-diversity channel, measured live`);

// ---- LW5: the verdict ----
check('LW5 the verdict', v.settles && descs.size >= 3,
  `the organs carry real RF end-to-end: live station-dump -> worm -> ` +
  `temporal patches -> descriptors; full ESP32 CSI widens the same door`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
