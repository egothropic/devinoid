// ================================================================
// THE-TRIG-WORM — a second channel buys triangulation: presence
// localized by intersecting Eisenstein ring-bands (trig-vision
// on the lattice's own metric — no Euclidean trig needed)
// ---------------------------------------------------------------
// One channel (THE-WIFI-WORM) sees presence/movement. Two or more
// channels see WHERE: each sensor's RSSI band is a coarse range
// constraint = an annulus on the hex lattice; intersect the
// annuli and the survivor cells are the localization. The
// interval-law norm IS the ranging metric.
//
//   TV1: one band = one annulus — a channel's band maps to a
//        range constraint on the lattice
//   TV2: the estimate contains the truth — the true cell is in
//        every 2-channel intersection (0 misses over all cells)
//   TV3: the third channel sharpens — median region shrinks
//        2ch -> 3ch
//   TV4: the channels digest — multi-channel stream keeps custody
//   TV5: the verdict — trig-vision is ring arithmetic; sensors are
//        lattice points, ranges are norms, position is intersection
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const { createSilverDataworm } = require('./silver-dataworm.js');

const dist = (a, b) => (Math.abs(a) + Math.abs(b) + Math.abs(a + b)) / 2;
const R = 5;
const cells = []; for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++)
  if (dist(a, b) <= R) cells.push([a, b]);
const key = c => c.join(',');
// sensors at three lattice corners
const SENSORS = [[-3, -3], [3, -3], [0, 3]];
// path loss: band by range (coarse, as the wifi organ's bands)
const bandOf = d => d <= 1 ? 3 : d <= 3 ? 2 : d <= 5 ? 1 : 0;
const rangeOf = b => b === 3 ? [0, 1] : b === 2 ? [2, 3] : b === 1 ? [4, 5] : [6, 99];

// ---- TV1: one band = one annulus ----
const annulus = (s, b) => { const [lo, hi] = rangeOf(b);
  return new Set(cells.filter(c => { const d = dist(s[0] - c[0], s[1] - c[1]);
    return d >= lo && d <= hi; }).map(key)); };
const a1 = annulus([0, 0], 2), a0 = annulus([0, 0], 0);   // centered sensor: full rings, no clipping
check('TV1 one band = one annulus',
  a1.size === 30 && a0.size === 0,
  `band-2 annulus around a centered sensor = ${a1.size} cells (rings 2+3), ` +
  `band-0 far-field empty — the range constraint is a lattice ring set`);

// ---- TV2/TV3: the intersection localizes ----
const localize = (P, nSensors) => { let reg = new Set(cells.map(key));
  for (let s = 0; s < nSensors; s++) {
    const d = dist(SENSORS[s][0] - P[0], SENSORS[s][1] - P[1]);
    const A = annulus(SENSORS[s], bandOf(d));
    reg = new Set([...reg].filter(k => A.has(k))); }
  return reg; };
let misses = 0, sz2 = [], sz3 = [];
for (const P of cells) {
  const r2 = localize(P, 2), r3 = localize(P, 3);
  if (!r2.has(key(P)) || !r3.has(key(P))) misses++;
  sz2.push(r2.size); sz3.push(r3.size); }
const med = a => a.sort((x, y) => x - y)[Math.floor(a.length / 2)];
check('TV2 the estimate contains the truth', misses === 0,
  `0 misses over all ${cells.length} positions — every true cell inside its 2- and 3-channel intersection`);
check('TV3 the third channel sharpens',
  med(sz3) < med(sz2),
  `median region: 2 channels -> ${med(sz2)} cells; 3 channels -> ${med(sz3)} cells`);

// ---- TV4: the channels digest ----
const worm = createSilverDataworm();
const wordOf = createSilverDataworm.wordOf;
cells.slice(0, 30).forEach(P => SENSORS.forEach((s, i) => {
  const d = dist(s[0] - P[0], s[1] - P[1]);
  worm.step(wordOf(bandOf(d) * 16 + i), `ch${i}@${key(P)}`); }));
const skin = worm.molt();
check('TV4 the channels digest',
  worm.verify(skin).settles && skin.segments.length === 90,
  `${skin.segments.length} channel-readings (30 positions x 3 sensors) -> one custody chain`);

// ---- TV5: the verdict ----
check('TV5 the verdict', misses === 0 && med(sz3) < med(sz2),
  `trig-vision = ring arithmetic on the lattice's own metric: ` +
  `sensors are points, ranges are norms, position is annulus intersection`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
