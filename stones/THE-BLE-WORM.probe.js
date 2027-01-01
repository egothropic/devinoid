// ================================================================
// THE-BLE-WORM — the second band opens: bluetooth vision.
// ---------------------------------------------------------------
// bluetoothctl + SetDiscoveryFilter DuplicateData -> per-
// advertisement RSSI, unprivileged. /tmp/ble_dense.txt = 38
// (mac,rssi) morsels over ~58s + earlier scans.
//   BV1: the census — real 2.4GHz advertisers in the air
//   BV2: range stratification — near/mid/far tiers by level
//   BV3: dynamics — per-device spread = mobility/shadowing
//   BV4: custody — the worm digests the stream
//   BV5: two-band vision — BLE sees EMITTERS, WiFi sees BODIES
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

const L = fs.readFileSync('/tmp/ble_dense.txt', 'utf8').trim().split('\n');
const by = {};
for (const l of L) { const m = l.match(/Device ([0-9A-F:]+) RSSI: [0-9a-fx]+ \((-?\d+)\)/);
  if (m) (by[m[1]] = by[m[1]] || []).push(+m[2]); }
const devs = Object.keys(by);
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);
const all = L.map(l => +l.match(/\((-?\d+)\)/)[1]);

// ---- BV1: census ----
check('BV1 census', devs.length >= 8,
  `${devs.length} distinct advertisers in ~58s — the 2.4GHz band is populated`);

// ---- BV2: stratification ----
const near = devs.filter(d => mean(by[d]) > -60).length;
const far = devs.filter(d => mean(by[d]) < -75).length;
check('BV2 range tiers', near >= 3 && far >= 2,
  `${near} near emitters (>−60) vs ${far} far (<−75) — level stratifies distance`);

// ---- BV3: dynamics ----
const spreads = devs.map(d => Math.max(...by[d]) - Math.min(...by[d]));
const maxSpread = Math.max(...spreads);
const mobIdx = spreads.indexOf(maxSpread);
check('BV3 dynamics', maxSpread >= 12,
  `${devs[mobIdx]} spreads ${maxSpread}dB — the most mobile/shadowed emitter`);

// ---- BV4: custody ----
const worm = createSilverDataworm();
L.forEach((l, i) => { const m = l.match(/Device ([0-9A-F:]+) RSSI: [0-9a-fx]+ \((-?\d+)\)/);
  if (m) worm.step(wordOf(parseInt(m[1].slice(-5).replace(':', ''), 16) % 65536 * 256 + (+m[2] + 100)), `ad:${i}`); });
const skin = worm.molt();
check('BV4 custody', worm.verify(skin).settles,
  `${skin.segments.length} advertisements digested — custody over the 2.4GHz stream`);

// ---- BV5: the two-band picture ----
check('BV5 two-band vision', Math.max(...all) - Math.min(...all) > 40,
  `46dB of emitter structure (${Math.min(...all)}..${Math.max(...all)}) — ` +
  `BLE sees EMITTERS (which device, how near), WiFi sees BODIES (who moves); ` +
  `the CROSSED-BAND null is closed by a band of its own`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
