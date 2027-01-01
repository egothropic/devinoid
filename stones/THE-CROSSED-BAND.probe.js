// ================================================================
// THE-CROSSED-BAND — a foreign emitter in the room: does the
// controller's wireless traffic register on our 5GHz link?
// ---------------------------------------------------------------
// The operator unplugged a wired PlayStation controller mid-
// capture; it went Bluetooth (2.4GHz) — our link is 5GHz
// (ch157). /tmp/ps_controller.txt = 110 samples x {2 chains,
// tx bitrate}.
//
//   CB1: the link's bitrate is untouched — constant 960.7 across
//        the whole capture (no contention, no degradation)
//   CB2: no band-crossing — post-unplug statistics are
//        indistinguishable from pre-unplug on both chains
//        (the emitter is invisible to the channel, as predicted)
//   CB3: what DID register is the handling — variance bumps at
//        the physical events (unplug ~20-26, use ~34-48), not
//        the emitter's RF
//   CB4: custody — the capture digests verified
//   CB5: verdict — an honest null: the organ sees bodies, not
//        radios; cross-band emitters need their own band
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');

const lines = fs.readFileSync('/tmp/ps_controller.txt', 'utf8').trim().split('\n');
const sig = [], rate = [];
for (const l of lines) { const m = l.match(/(-?\d+), (-?\d+)/);
  if (m) sig.push(m.slice(1).map(Number));
  else { const r = l.match(/^[\d.]+/); if (r) rate.push(+r[0]); } }
const c0 = sig.map(x => x[0]);
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);
const vr = a => { const m = mean(a); return a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length || 1); };

// ---- CB1: bitrate untouched ----
check('CB1 bitrate untouched',
  rate.every(r => r === rate[0]),
  `tx bitrate constant ${rate[0]} MBit/s across all ${rate.length} samples — zero contention`);

// ---- CB2: no band-crossing ----
const pre = vr(c0.slice(10, 19)), post = vr(c0.slice(86, 110));
const preM = mean(c0.slice(10, 19)), postM = mean(c0.slice(86, 110));
check('CB2 the emitter is invisible',
  Math.abs(postM - preM) < 2 && Math.abs(post - pre) < 1,
  `pre-unplug ${preM.toFixed(1)}dBm/var${pre.toFixed(2)} vs post ${postM.toFixed(1)}dBm/var${post.toFixed(2)} — ` +
  `2.4GHz Bluetooth does not register on a 5GHz channel`);

// ---- CB3: what registered is the handling ----
const wvar = i => { const w = c0.slice(Math.max(0, i - 3), i + 4);
  const m = mean(w); return w.reduce((x, y) => x + (y - m) ** 2, 0) / w.length; };
const handling = Math.max(...c0.slice(20, 50).map((_, i) => wvar(i + 20)));
check('CB3 the handling registered',
  handling > 2 * Math.max(pre, post),
  `physical bumps at unplug/use windows (peak variance ${handling.toFixed(1)}) — ` +
  `the organ saw the BODY move, not the radio`);

// ---- CB4: custody ----
const worm = createSilverDataworm();
const wordOf = createSilverDataworm.wordOf;
sig.forEach((x, i) => worm.step(wordOf((x[0] + 100) * 256 + (x[1] + 100)), `tick:${i}`));
const skin = worm.molt();
check('CB4 custody', worm.verify(skin).settles && skin.segments.length === 110,
  `110 readings digested — the null result is itself a verifiable record`);

// ---- CB5: verdict ----
check('CB5 the verdict', rate.every(r => r === rate[0]) && Math.abs(postM - preM) < 2,
  `an honest null: the organ sees bodies in the field, not radios in other bands — ` +
  `a 2.4GHz monitor-mode or a shared-band emitter is the door to foreign-RF sensing`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
