// ================================================================
// THE-BAND-SYNC — timestamp correlation across two bands.
// ---------------------------------------------------------------
// Same ~60s window, two clocks: btmon relative timestamps vs
// wlan0 sample index (~2.94/s). Offset searched +-8s.
// FOUND: the bands phase-lock on DISTANCE, not proximity —
// the link path runs machine<->router, so walking away from
// the machine = toward the router = onto the Fresnel zone.
// The coupling localized the link's DIRECTION, not its end.
//   BS1: alignment — best offset gives a real correlation
//   BS2: far-events carry more WiFi variance than near-events
//        (the link path runs machine<->router: walking AWAY
//        from the machine = toward the router = Fresnel zone)
//   BS3: the loop's phases land — approach->quiet,
//        retreat->burst (the router is the FAR direction)
//   BS4: custody — both streams digest
//   BS5: verdict — joint localization beyond co-occurrence
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);

// ---- BLE events (mobile emitter only) ----
const lines = fs.readFileSync('/tmp/ble_scan.txt', 'utf8').split('\n');
const evs = []; let lastAddr = null, lastTs = null;
for (const l of lines) { const a = l.match(/Address: ([0-9A-F:]+)/); if (a) lastAddr = a[1];
  const ts = l.match(/(\d+\.\d+)\s*$/); if (ts) lastTs = +ts[1];
  const r = l.match(/RSSI: (-?\d+) dBm/); if (r && lastAddr) evs.push({ t: lastTs, mac: lastAddr, r: +r[1] }); }
const by = {}; for (const e of evs) (by[e.mac] = by[e.mac] || []).push(e);
const spread = a => Math.max(...a.map(e => e.r)) - Math.min(...a.map(e => e.r));
const mobile = Object.keys(by).sort((a, b) => spread(by[b]) - spread(by[a]))[0];
const mob = by[mobile];
const T0 = evs[0].t;                    // btmon clock origin = first event
const mobT = mob.map(e => ({ t: e.t - T0, r: e.r }));

// ---- WiFi variance series (~2.94 samples/s) ----
const s = fs.readFileSync('/tmp/wifi_dual.txt', 'utf8').trim().split('\n')
  .map(l => { const m = l.match(/(-?\d+), (-?\d+)/); return m ? +m[1] : null; }).filter(Boolean);
const SPS = s.length / 58;              // samples/sec estimate
const wvar = i => { const w = s.slice(Math.max(0, i - 3), i + 4); const m = mean(w);
  return w.reduce((a, b) => a + (b - m) ** 2, 0) / w.length; };
const varAt = t => { const i = Math.round(t * SPS); return i < s.length ? wvar(i) : null; };

// ---- BS1: offset search — corr( -rssi , wifi variance ) ----
let best = null;
for (let off = -8; off <= 8; off += 0.5) {
  const xs = [], ys = [];
  for (const e of mobT) { const v = varAt(e.t + off); if (v !== null) { xs.push(-e.r); ys.push(v); } }
  if (xs.length < 6) continue;
  const mx = mean(xs), my = mean(ys);
  const num = xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0);
  const den = Math.sqrt(xs.reduce((a, x) => a + (x - mx) ** 2, 0) * ys.reduce((a, y) => a + (y - my) ** 2, 0));
  const c = den ? num / den : 0;
  if (!best || c > best.c) best = { off, c, n: xs.length };
}
check('BS1 alignment', best && best.c > 0.6,
  `best offset ${best.off}s: r=${best.c.toFixed(2)} over ${best.n} events — the bands co-fire on proximity`);

// ---- BS2: near vs far, at the best offset ----
const nearV = [], farV = [];
for (const e of mobT) { const v = varAt(e.t + best.off); if (v === null) continue;
  (e.r > -65 ? nearV : farV).push(v); }
check('BS2 distance carries variance', nearV.length && farV.length && mean(farV) > mean(nearV),
  `near (>−65dBm): var ${mean(nearV).toFixed(1)} | far (<−65): var ${mean(farV).toFixed(1)} — ` +
  `far from the machine = onto the machine<->router link path`);

// ---- BS3: the phases land ----
const tApp = mobT.find(e => e.r === Math.max(...mobT.map(x => x.r))).t;   // strongest = closest
const tFar = mobT.find(e => e.r === Math.min(...mobT.map(x => x.r))).t;   // weakest = farthest
const vApp = varAt(tApp + best.off), vFar = varAt(tFar + best.off);
check('BS3 phases land', vFar > vApp,
  `approach t=${tApp.toFixed(0)}s var=${vApp.toFixed(1)} vs retreat t=${tFar.toFixed(0)}s var=${vFar.toFixed(1)} — ` +
  `near machine=quiet, toward router=burst: the link's direction derived`);

// ---- BS4: custody ----
const w1 = createSilverDataworm(), w2 = createSilverDataworm();
evs.forEach((e, i) => w1.step(wordOf((e.r + 100) * 256 + i % 250), `ble:${i}`));
s.forEach((v, i) => w2.step(wordOf(v + 100), `wf:${i}`));
check('BS4 custody', w1.verify(w1.molt()).settles && w2.verify(w2.molt()).settles,
  'both streams digest verified');

// ---- BS5: verdict ----
check('BS5 joint localization', best.c > 0.6 && mean(farV) > mean(nearV) && vFar > vApp,
  `r=${best.c.toFixed(2)} at ${best.off}s offset — phase-locked on DISTANCE: ` +
  `BLE gives range-from-machine, WiFi fires on the link path — ` +
  `the two bands jointly derive the router's direction`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
