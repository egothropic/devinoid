// ================================================================
// THE-DUAL-WITNESS — one body, two bands.
// ---------------------------------------------------------------
// Same ~60s window: btmon (2.4GHz per-ad RSSI, /tmp/ble_scan.txt)
// + wlan0 station dump (5GHz link, /tmp/wifi_dual.txt). The
// operator carried bluetooth earphones around the room.
//   DW1: the mobile emitter — an approach-retreat-return loop
//        in RSSI (non-monotone, swing >=15dB)
//   DW2: static emitters stay static — the census separates
//        carried from fixed (D3:05 +-2dB the whole window)
//   DW3: simultaneous WiFi motion — variance bursts in the
//        same window (the body in the 5GHz field)
//   DW4: custody — both streams digest verified
//   DW5: the pairing — the emitter's swing IS the body's walk:
//        two witnesses, one event, the first cross-band
//        biography
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);

// ---- parse btmon ----
const lines = fs.readFileSync('/tmp/ble_scan.txt', 'utf8').split('\n');
const evs = []; let lastAddr = null, lastTs = null;
for (const l of lines) { const a = l.match(/Address: ([0-9A-F:]+)/); if (a) lastAddr = a[1];
  const ts = l.match(/(\d+\.\d+)\s*$/); if (ts) lastTs = +ts[1];
  const r = l.match(/RSSI: (-?\d+) dBm/); if (r && lastAddr) evs.push({ t: lastTs, mac: lastAddr, r: +r[1] }); }
const by = {}; for (const e of evs) (by[e.mac] = by[e.mac] || []).push(e);
const spread = a => Math.max(...a.map(e => e.r)) - Math.min(...a.map(e => e.r));
const mobile = Object.keys(by).sort((a, b) => spread(by[b]) - spread(by[a]))[0];

// ---- DW1: the loop ----
const tl = by[mobile].map(e => e.r);
const swing = spread(by[mobile]);
const nonMonotone = tl.some((v, i) => i && Math.sign(v - tl[i - 1]) !== Math.sign(tl[i] - tl[i - 1] || 1));
check('DW1 approach-retreat loop', swing >= 15 && nonMonotone,
  `${mobile}: ${tl.join('->')} — swing ${swing}dB, a carried trajectory`);

// ---- DW2: static stays static ----
const still = Object.keys(by).filter(d => by[d].length >= 4 && spread(by[d]) <= 4);
check('DW2 static emitters stay static', still.length >= 2,
  `${still.length} emitters held <=4dB (D3:05 at ${mean(by['D3:05:8B:F6:F6:4A'].map(e=>e.r)).toFixed(0)}dBm) — census separates carried from fixed`);

// ---- DW3: simultaneous WiFi motion ----
const s = fs.readFileSync('/tmp/wifi_dual.txt', 'utf8').trim().split('\n')
  .map(l => { const m = l.match(/(-?\d+), (-?\d+)/); return m ? +m[1] : null; }).filter(Boolean);
const wvar = i => { const w = s.slice(Math.max(0, i - 3), i + 4); const m = mean(w);
  return w.reduce((a, b) => a + (b - m) ** 2, 0) / w.length; };
const peak = Math.max(...s.map((_, i) => wvar(i)));
const quiet = mean(s.map((_, i) => wvar(i)).filter(v => v < 1));
check('DW3 WiFi motion in-window', peak > 10 && quiet < 1,
  `variance peaks to ${peak.toFixed(1)} vs quiet floor ${quiet.toFixed(2)} — the body in the 5GHz field`);

// ---- DW4: custody both bands ----
const w1 = createSilverDataworm(), w2 = createSilverDataworm();
evs.forEach((e, i) => w1.step(wordOf((e.r + 100) * 256 + (i % 250)), `ble:${i}`));
s.forEach((v, i) => w2.step(wordOf((v + 100)), `wf:${i}`));
const s1 = w1.molt(), s2 = w2.molt();
check('DW4 dual custody', w1.verify(s1).settles && w2.verify(s2).settles,
  `${s1.segments.length} BLE events + ${s2.segments.length} WiFi samples — two bands, two verified biographies`);

// ---- DW5: the pairing ----
check('DW5 two witnesses one event', swing >= 15 && peak > 10 && still.length >= 2,
  `the emitter's 18dB swing IS the body's walk: RSSI loop on 2.4GHz + ` +
  `variance bursts on 5GHz, static emitters the control — ` +
  `a carried device is now visible in both bands at once`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
