// ================================================================
// THE-EISENSTEIN-FIELD — the image plane: hex raster + typed
// metric + the retina run over a test image (layer 1 of the
// machine-vision lane, on Fable's cell)
// ---------------------------------------------------------------
//   EF1: the raster — a radius-4 hexagon of Eisenstein cells;
//        61 cells = 3R(R+1)+1; 37 deg-6 interior, 24 boundary
//   EF2: the interval-law metric — the norm-ring census is the
//        Loeschian sequence {1:6, 3:6, 4:6, 7:12, 9:6, 12:6,
//        13:12, 16:6}; under Fable's typing N=4^t 3^s m, the
//        NULL (toll-free) rings are exactly the norms coprime
//        to 6 — {1,7,13} here — the field's native anisotropy:
//        propagation pays nothing on the null rings
//   EF3: the retina on the field — a disk image (N <= 9, 36
//        cells); the Fano-retina orbit descriptor segments the
//        plane: flat inside, flat outside, firing at the boundary
//   EF4: the edge field is EXACT — a cell fires iff its 7-cell
//        receptive field straddles the image boundary (the halo);
//        measured 49/49, no misses, no false positives
//   EF5: the verdict — a working image plane: hex topology
//        (EF1), typed metric (EF2), exact derived edge detection
//        (EF3-4) — and no learned parameter anywhere
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

const UNITS = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const N = (a,b) => a*a + a*b + b*b;
const key = (a,b) => a+','+b;
const dist = (a,b) => (Math.abs(a)+Math.abs(b)+Math.abs(a+b))/2;
const R = 4;
const cells = [];
for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++)
  if (dist(a,b) <= R) cells.push([a,b]);
const inField = new Set(cells.map(([a,b])=>key(a,b)));

// ---- EF1: the raster ----
let interior = 0, boundary = 0;
for (const [a,b] of cells) {
  const deg = UNITS.filter(([da,db])=>inField.has(key(a+da,b+db))).length;
  if (deg === 6) interior++; else boundary++; }
check('EF1 the raster', cells.length === 61 && interior === 37 && boundary === 24,
  `radius-4 hexagon: ${cells.length} cells = 3R(R+1)+1; ${interior} interior deg-6, ${boundary} boundary`);

// ---- EF2: the interval-law metric ----
const rings = {};
cells.forEach(([a,b]) => { const n = N(a,b); rings[n] = (rings[n]||0)+1; });
const EXPECT = {0:1, 1:6, 3:6, 4:6, 7:12, 9:6, 12:6, 13:12, 16:6};
const censusOK = Object.keys(EXPECT).every(k => rings[k] === EXPECT[k]) &&
  Object.keys(rings).length === Object.keys(EXPECT).length;
const decomp = n => { let t = 0, s = 0, m = n;
  while (m % 4 === 0) { m /= 4; t++; }
  while (m % 3 === 0) { m /= 3; s++; }
  return { t, s, m }; };
const nullRings = [1,3,4,7,9,12,13,16].filter(n => { const {t,s} = decomp(n); return t===0 && s===0; });
const typing = {1:'null',3:'space',4:'time',7:'null',9:'space',12:'mixed',13:'null',16:'time'};
const typeOK = [1,3,4,7,9,12,13,16].every(n => { const {t,s} = decomp(n);
  const ty = (t===0&&s===0)?'null':(t>s?'time':(t>0&&s>0?'mixed':'space'));
  return ty === typing[n]; });
check('EF2 interval-law metric', censusOK && typeOK && nullRings.join(',') === '1,7,13',
  `Loeschian ring census exact; NULL rings = norms coprime to 6: {${nullRings}} — ` +
  `alternating null/space/time typing, the field's native anisotropy`);

// ---- EF3: the retina on the field ----
const img = new Set();
cells.forEach(([a,b]) => { if (N(a,b) > 0 && N(a,b) <= 9) img.add(key(a,b)); });
const L0 = c => c + 1;
const syn = bits => { let s = 0; for (let c = 0; c < 7; c++) if (bits & (1<<c)) s ^= L0(c); return s; };
const rot = i => i === 0 ? 0 : (i % 6) + 1;
const rotBits = b => { let nb = b & 1;
  for (let i = 1; i <= 6; i++) if (b & (1<<i)) nb |= 1 << rot(i); return nb; };
const patch = (a,b) => { let bits = img.has(key(a,b)) ? 1 : 0;
  UNITS.forEach(([da,db], i) => { if (img.has(key(a+da,b+db))) bits |= 1 << (i+1); });
  return bits; };
const sig = bits => { const o = []; let b = bits;
  for (let k = 0; k < 6; k++) { o.push(syn(b)); b = rotBits(b); }
  return o.sort((a,b)=>a-b).join(','); };
const FLAT = '0,0,0,0,0,0';
const sigMap = {}; const firing = new Set();
cells.forEach(([a,b]) => { const s = sig(patch(a,b)); sigMap[key(a,b)] = s;
  if (s !== FLAT) firing.add(key(a,b)); });
const flatInside = cells.filter(([a,b]) => img.has(key(a,b)) && sigMap[key(a,b)] === FLAT).length;
check('EF3 retina on the field', img.size === 36 && flatInside > 0 && firing.size === 49,
  `disk image ${img.size} cells; ${flatInside} flat interior; ` +
  `${firing.size} firing cells at the boundary`);

// ---- EF4: the edge field is exact ----
const halo = new Set();
cells.forEach(([a,b]) => {
  const n = UNITS.filter(([da,db])=>img.has(key(a+da,b+db))).length + (img.has(key(a,b))?1:0);
  if (n > 0 && n < 7) halo.add(key(a,b)); });
const exact = firing.size === halo.size && [...firing].every(k => halo.has(k));
check('EF4 exactness', exact,
  `firing cells == boundary halo: ${firing.size}/${halo.size} — ` +
  `the descriptor fires IFF the receptive field straddles the image boundary`);

// ---- EF5: verdict ----
check('EF5 the image plane', cells.length === 61 && exact && nullRings.length === 3,
  `hex topology + interval-typed metric + exact derived edge field — ` +
  `the machine-vision substrate, with zero learned parameters`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
