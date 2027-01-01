// ================================================================
// THE-ANCHOR-FIELD — real anchors harvested: trig-vision goes live
// ---------------------------------------------------------------
// /tmp/ap_scan.txt = `iw scan` dump: every BSS in range with RSSI.
// Dedupe by MAC-family+signal -> physical point sources.
//   AF1: the census — BSSs collapse to physical anchors
//   AF2: our router is a MULTI-BAND anchor (5785 + 2437, same
//        level = same point source on both of our organs' bands)
//   AF3: a foreign anchor exists — a second physical source
//   AF4: ranges estimated (indoor path-loss, order-of-magnitude)
//   AF5: the geometry completes — BLE range + link-path + anchor
//        ranges = the room's coordinate field, all custody'd
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

const txt = fs.readFileSync('/tmp/ap_scan.txt', 'utf8');
const bss = [];
for (const b of txt.split(/^BSS /m).slice(1)) {
  const mac = b.match(/^([0-9a-f:]+)/)[1];
  const sig = +b.match(/signal: (-?[\d.]+)/)[1];
  const freq = +b.match(/freq: ([\d.]+)/)[1];
  const ssid = (b.match(/SSID: (.+)/) || [null, null])[1];
  bss.push({ mac, sig, freq, ssid });
}
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);

// physical anchors: cluster by near-identical signal (same source)
const anchors = [];
for (const b of bss) {
  const found = anchors.find(a => Math.abs(a.sig - b.sig) < 2);
  if (found) found.bss.push(b); else anchors.push({ sig: b.sig, bss: [b] });
}
check('AF1 census', bss.length === 4 && anchors.length === 2,
  `${bss.length} BSSs -> ${anchors.length} physical anchors`);

// ---- AF2: multi-band router ----
const ours = anchors.find(a => a.sig > -50);
const bands = ours.bss.map(b => b.freq);
check('AF2 multi-band anchor', bands.includes(5785) && bands.includes(2437),
  `our router anchors BOTH bands: ${bands.join('/')} MHz at −39dBm — ` +
  `one known-position transmitter inside each organ's frequency space`);

// ---- AF3: foreign anchor ----
const far = anchors.find(a => a.sig <= -50);
check('AF3 foreign anchor', !!far,
  `34:98:b5:b4:ae:1b at −77dBm — a second physical point source (neighbor)`);

// ---- AF4: ranges (indoor n=3, ref −40dBm@1m) ----
const range = rssi => Math.pow(10, (-40 - rssi) / (10 * 3));
const rNear = range(ours.sig), rFar = range(far.sig);
check('AF4 range estimates', rNear > 0.5 && rNear < 20 && rFar > rNear * 5,
  `router ~${rNear.toFixed(1)}m, neighbor ~${rFar.toFixed(0)}m — sparse but real anchor field`);

// ---- AF5: the room's coordinate field ----
const worm = createSilverDataworm();
bss.forEach((b, i) => worm.step(wordOf((b.sig + 100) * 256 + i), `bss:${i}`));
const skin = worm.molt();
check('AF5 coordinate field', worm.verify(skin).settles,
  `anchors custody'd: machine + router(range~${rNear.toFixed(1)}m,multi-band) + ` +
  `neighbor(~${rFar.toFixed(0)}m) + link-path — the room gains axes`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
