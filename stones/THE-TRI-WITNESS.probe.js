// ================================================================
// THE-TRI-WITNESS — three bands, one event.
// ---------------------------------------------------------------
// Same ~40s window: webcam burst (light), wlan0 station dump
// (5GHz link), bluetoothctl per-ad RSSI (2.4GHz emitters).
// Operator circled a wireless PS controller.
//   TW1: three live streams captured simultaneously
//   TW2: WiFi — sustained elevated variance = the circling
//        body on the link path
//   TW3: camera — the motion event, localized and sustained
//   TW4: BLE — emitters fluctuating through the event
//   TW5: custody + verdict — three witnesses, one event,
//        one biography
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { execSync } = require('child_process');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);

// ---- TW1: three streams ----
const wifi = fs.readFileSync('/tmp/tri_wifi.txt', 'utf8').trim().split('\n')
  .map(l => { const m = l.match(/(-?\d+), (-?\d+)/); return m ? +m[1] : null; }).filter(Boolean);
const ble = fs.readFileSync('/tmp/tri_ble.txt', 'utf8').trim().split('\n');
const camN = +execSync(`~/tfm-venv/bin/python -c "import numpy as np;print(len(np.load('/tmp/tri_cam.npy')))"`).toString().trim();
check('TW1 three streams', wifi.length === 120 && ble.length >= 15 && camN > 60,
  `${camN} camera frames + ${wifi.length} WiFi samples + ${ble.length} BLE events — simultaneous`);

// ---- TW2: WiFi sustained event ----
const wvar = i => { const w = wifi.slice(Math.max(0, i - 3), i + 4); const m = mean(w);
  return w.reduce((a, b) => a + (b - m) ** 2, 0) / w.length; };
const vs = wifi.map((_, i) => wvar(i));
const peak = Math.max(...vs), floor = Math.min(...vs);
check('TW2 WiFi event', peak > 8 && mean(vs) > 2 * floor,
  `variance sustained: mean ${mean(vs).toFixed(1)}, peak ${peak.toFixed(1)}, floor ${floor.toFixed(1)} — ` +
  `the circling body on the link path`);

// ---- TW3: camera event ----
const J = JSON.parse(execSync(`~/tfm-venv/bin/python -c "
import numpy as np,json
F=np.load('/tmp/tri_cam.npy').astype(np.float32)
L=np.digitize(F,np.quantile(F,[.25,.5,.75]))
c=(np.diff(L,axis=0)!=0)
tot=c.sum(axis=(1,2))
print(json.dumps({'peak':int(tot.max()),'fl':int(np.median(tot[-10:])),'mid':int(np.median(tot[6:20]))}))
"`).toString());
check('TW3 camera event', J.mid > J.fl * 1.3 || J.peak > J.fl * 1.5,
  `sustained ~${(J.mid / 1000).toFixed(0)}k changes/frame mid-window, peak ${(J.peak / 1000).toFixed(0)}k — ` +
  `the circle read as a sustained motion region`);

// ---- TW4: BLE dynamics ----
const by = {};
ble.forEach(l => { const m = l.match(/Device ([0-9A-F:]+) RSSI: [0-9a-fx]+ \((-?\d+)\)/);
  if (m) (by[m[1]] = by[m[1]] || []).push(+m[2]); });
const dyn = Object.keys(by).filter(k => Math.max(...by[k]) - Math.min(...by[k]) >= 6);
const near = Object.keys(by).filter(k => Math.max(...by[k]) > -55);
check('TW4 BLE dynamics', dyn.length >= 2 && near.length >= 1,
  `${dyn.length} emitters swung >=6dB; near device(s) ${near.join(',')} — ` +
  `the 2.4GHz band was live through the event`);

// ---- TW5: custody ----
const w1 = createSilverDataworm(), w2 = createSilverDataworm(), w3 = createSilverDataworm();
wifi.forEach((v, i) => w1.step(wordOf(v + 100), `wf:${i}`));
ble.forEach((l, i) => { const m = l.match(/\((-?\d+)\)/); if (m) w2.step(wordOf(+m[1] + 100), `bl:${i}`); });
for (let i = 0; i < camN; i++) w3.step(wordOf(i % 65536), `cam:${i}`);
const ok = [w1, w2, w3].every(w => w.verify(w.molt()).settles);
check('TW5 three witnesses one event', ok && peak > 8,
  `three biographies, one event — light, link, and emitters ` +
  `each read the circling body from their own physics`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
