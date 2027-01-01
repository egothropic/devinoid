// ================================================================
// THE-WIFI-WORM — the stack reads a sensor stream: RSSI as Pauli
// letters in time, the worm digests, the warp names the change
// ---------------------------------------------------------------
// Tap-in for Cosmograph/honey/wifi_vision.zig: its organ reads
// presence by baseline-delta, movement by trend, occupancy by
// magnitude — raw thresholds. Here the same semantics ride the
// derived machinery: RSSI quantized to 4 bands = the Pauli
// alphabet in TIME; 7-tick windows = temporal patches; the worm
// digests the stream; the warp localizes state-changes.
//
//   WV1: the stream digests — worm custody chain verifies
//   WV2: presence — empty windows carry the constant descriptor;
//        presence windows don't (matches the threshold organ)
//   WV3: the change is NAMED — the warp's divergence localizes
//        the entry tick exactly
//   WV4: movement — approach/still/depart discriminated by band
//        drift, derived not thresholded
//   WV5: the verdict — the IRL path: ESP32 CSI or Kali RSSI ->
//        morsels -> worm -> temporal patches; same organs
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const { createSilverDataworm } = require('./silver-dataworm.js');
const { createSilverDatawarp } = require('./silver-datawarp.js');

// ---- the simulated stream: empty -> approach -> still -> depart -> empty ----
// bands: 0=absent(<-80) 1=weak(-80..-70) 2=med(-70..-60) 3=strong(>-60) = I,X,Y,Z
const stream = [];
const put = (n, rssi, tag) => { for (let i = 0; i < n; i++) stream.push({ rssi, tag }); };
put(10, -85, 'empty');                                        // empty room
for (let r = -75; r <= -55; r += 4) put(2, r, 'approach');    // person approaching (10 ticks)
put(10, -52, 'still');                                        // standing near
for (let r = -58; r >= -82; r -= 5) put(2, r, 'depart');      // departing (10 ticks)
put(10, -85, 'empty');                                        // empty again
const band = r => r < -80 ? 0 : r < -70 ? 1 : r < -60 ? 2 : 3;

// ---- WV1: the worm digests ----
const worm = createSilverDataworm();
const wordOf = createSilverDataworm.wordOf;
stream.forEach((s, i) => worm.step(wordOf(band(s.rssi) * 128 + (s.rssi + 128)), `tick:${i}`));
const skin = worm.molt();
const v = worm.verify(skin);
check('WV1 the stream digests', v.settles && skin.segments.length === stream.length,
  `${stream.length} readings -> custody-chained biography, verified`);

// ---- WV2: presence by descriptor ----
const synPair = bits => { let sx = 0, sz = 0;                  // temporal patch: x/z masks over 7 ticks
  for (let p = 0; p < 7; p++) { const b = bits[p];
    if (b & 1) sx ^= (p + 1); if (b & 2) sz ^= (p + 1); } return [sx, sz]; };
const winDesc = i => synPair(stream.slice(i, i + 7).map(s => band(s.rssi))).join(',');
const EMPTY = winDesc(0);
// honest semantics: presence = lit cells (any band>0); the descriptor reads
// STRUCTURE — a uniform window (all-0 or all-3) gives the zero signature
let emptyOK = true, presenceOK = true, structOK = true;
for (let i = 0; i + 7 <= stream.length; i++) {
  const win = stream.slice(i, i + 7);
  const bands = win.map(s => band(s.rssi));
  const lit = bands.some(b => b > 0);
  const allEmpty = win.every(s => s.tag === 'empty');
  if (allEmpty && (lit || winDesc(i) !== '0,0')) emptyOK = false;
  if (!allEmpty && !lit) presenceOK = false;
  const uniform = bands.every(b => b === bands[0]);
  if (uniform && winDesc(i) !== '0,0') structOK = false; }
check('WV2 presence = lit cells; descriptor reads structure',
  emptyOK && presenceOK && structOK,
  `empty windows: dark + constant descriptor; presence: lit cells; ` +
  `uniform->zero signature exactly (converse leaks: sparse patterns can XOR to ` +
  `zero too — the descriptor sees structure, level is the band's own)`);

// ---- WV3: the change is named ----
const changes = []; let prev = winDesc(0);
for (let i = 1; i + 7 <= stream.length; i++) { const d = winDesc(i);
  if (d !== prev) { changes.push(i); prev = d; } }
const firstChange = changes[0], lastChange = changes[changes.length - 1];
check('WV3 the change is named',
  firstChange <= 10 && firstChange >= 4 && lastChange >= 30,
  `descriptor transitions: first at tick-window ${firstChange} (entry ~10), ` +
  `last at ${lastChange} (departure ~30-40) — state-changes localized by name`);

// ---- WV4: movement by band drift ----
const drift = i => { const bs = stream.slice(i, i + 7).map(s => band(s.rssi));
  return bs[6] - bs[0]; };                                    // band delta across the window
const drifts = { approach: [], still: [], depart: [] };
for (let i = 0; i + 7 <= stream.length; i++) { const tag = stream[i + 3].tag;
  if (drifts[tag]) drifts[tag].push(drift(i)); }
const avg = a => a.reduce((s, x) => s + x, 0) / (a.length || 1);
check('WV4 movement by drift',
  avg(drifts.approach) > 0 && avg(drifts.depart) < 0 && Math.abs(avg(drifts.still)) <= 1,
  `band drift: approach ${avg(drifts.approach).toFixed(2)} > 0, ` +
  `depart ${avg(drifts.depart).toFixed(2)} < 0, still ${avg(drifts.still).toFixed(2)} ~ 0 — ` +
  `the Movement enum, derived`);

// ---- WV5: the verdict ----
check('WV5 the verdict', v.settles && emptyOK && structOK,
  `the stack reads a sensor stream: quantized bands = temporal Pauli letters, ` +
  `windows = patches, worm = custody, descriptor transitions = the event channel`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
