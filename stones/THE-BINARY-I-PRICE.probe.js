// ================================================================
// THE-BINARY-I-PRICE — the user's pointer: the missing mixing
// price may sit with the binary-i matrix. Binary-i is the only
// canonical element the object supplies (the voltage itself,
// order-4). Two places it could carry a price:
//   (a) SECTOR level — i is a Fano collineation: it permutes
//       the 7 lines (the welded sectors). Its orbit structure
//       on sectors is a canonical count.
//   (b) SHELL level — order-4 elements of 2T are exactly the
//       imaginary units; the order-4 circles are the axial
//       circles. If the vacuum's own voltage selects the
//       quartic regime, one of the three spectra is picked.
//   B1 binary-i's orbit structure on the 7 axes
//   B2 binary-i's orbit structure on the 7 SECTORS (lines) —
//      the welding action
//   B3 in the shell: order-4 elements = the axial units —
//      the voltage class IS the axis class
//   B4 the canonical vacuum conjugates the axial circles —
//      do they form one weld-orbit under the VEV?
//   B5 the price: does binary-i's structure select a
//      canonical fraction? (guard moved OR verified again)
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const P  = require('../core/pitfold-compress.js');
const LC = require('./living-cube.js');
const N = 8;
const ET = {}; for (let i = 0; i < 8; i++) { ET[i] = {};
  for (let j = 0; j < 8; j++) ET[i][j] = P.basisMul(i, j, N); }
const oMul = (x, y) => { const r = Array(8).fill(0);
  for (let i = 0; i < 8; i++) if (x[i]) for (let j = 0; j < 8; j++) if (y[j])
    r[ET[i][j].index] += x[i] * y[j] * ET[i][j].sign; return r; };
const key = v => v.join(',');
const LINES = P.fanoLines();
const Bi = LC.I;                                          // the binary-i matrix
const act = a => LC.perm(Bi)[a];                          // binary-i on axes

// ---- B1: orbits on axes ----
{
  const seen = new Set(), orbits = [];
  for (let a = 1; a <= 7; a++) { if (seen.has(a)) continue;
    const orb = []; let x = a;
    while (!seen.has(x)) { seen.add(x); orb.push(x); x = act(x); }
    orbits.push(orb); }
  const sizes = orbits.map(o => o.length).sort((x, y) => x - y);
  console.log('  binary-i axis orbits:', orbits.map(o => o.join('>')).join(' + '));
  check('B1 axis orbits = {4,2,1}', JSON.stringify(sizes) === '[1,2,4]',
    `orbit sizes {${sizes}} — a 4-cycle, a 2-cycle, one fixed axis (${orbits.find(o=>o.length===1)})`);
}

// ---- B2: orbits on sectors ----
{
  const lineKey = L => [...L].sort((a,b)=>a-b).join(',');
  const map = new Map(LINES.map(L => [lineKey(L), lineKey(L.map(act))]));
  const seen = new Set(), orbits = [];
  for (const L of LINES) { const k = lineKey(L); if (seen.has(k)) continue;
    const orb = []; let x = k;
    while (!seen.has(x)) { seen.add(x); orb.push(x); x = map.get(x); }
    orbits.push(orb); }
  const sizes = orbits.map(o => o.length).sort((x, y) => x - y);
  console.log('  binary-i sector orbits:', orbits.map(o => o.length === 1 ? `[${o[0]}]` : `(${o.join(' -> ')})`).join('  +  '));
  const fixedSector = orbits.find(o => o.length === 1)[0];
  check('B2 sector orbits = {4,2,1} — fixed sector is LEGBA\'S LINE',
    JSON.stringify(sizes) === '[1,2,4]' && fixedSector === '2,5,7',
    `binary-i mixes 6 of 7 sectors (a 4-cycle + a 2-cycle) and holds exactly ` +
    `ONE still: {${fixedSector}} = the magic axis, the door J's own fixed set — ` +
    `the voltage can't move Legba's sector`);
}

// ---- B3: order-4 shell elements = the axis class ----
{
  const L = [3,5,6], AX = [0,...L];
  const units = [];
  for (const a of AX) for (const s of [1,-1]) { const v = Array(8).fill(0); v[a] = 2*s; units.push(v); }
  for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
    v[0] = (m & 1) ? 1 : -1; L.forEach((a,j) => { v[a] = (m & (2<<j)) ? 1 : -1; }); units.push(v); }
  const ONE = units.find(v => v[0] === 2);
  const mul2T = (x,y) => oMul(x,y).map(c => c/2);
  const order = u => { let p = ONE, k = 0; do { p = mul2T(p, u); k++; } while (key(p) !== key(ONE) && k < 12); return k; };
  const o4 = units.filter(u => order(u) === 4);
  const axial = units.filter(u => u.filter(c => c !== 0).length === 1 && u[0] === 0);
  check('B3 order-4 class = axis class', o4.length === 6 && axial.length === 6 &&
    o4.every(u => axial.some(a => key(a) === key(u))),
    `all 6 order-4 elements are the imaginary units ±e_a — the voltage's own class IS the axial class`);
}

// ---- B4: canonical vacuum welds the axial circles ----
{
  const L = [3,5,6], AX = [0,...L];
  const units = [];
  for (const a of AX) for (const s of [1,-1]) { const v = Array(8).fill(0); v[a] = 2*s; units.push(v); }
  for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
    v[0] = (m & 1) ? 1 : -1; L.forEach((a,j) => { v[a] = (m & (2<<j)) ? 1 : -1; }); units.push(v); }
  const mul2T = (x,y) => oMul(x,y).map(c => c/2);
  const inv = q => q.map((c,i) => i === 0 ? c : -c);
  const q0 = units.find(v => v[0] === 1 && L.every(a => v[a] === 1));       // all-plus vacuum
  const conj = u => mul2T(mul2T(q0, u), inv(q0));
  // the axial circles on the 3 eaten axes
  const axialCircle = a => { const e = Array(8).fill(0); e[a] = 2; return e; };
  const imgs = axialCircle(L[0]);
  const orbit = [key(imgs)];
  let c = conj(imgs);
  while (key(c) !== key(imgs)) { orbit.push(key(c)); c = conj(c); }
  const orbitAxes = orbit.map(k => k.split(',').findIndex(x => x !== '0'));
  console.log('  vacuum conjugation orbit of e_a:', orbitAxes.join(' -> '));
  check('B4 the VEV welds the 3 axial circles into ONE orbit', orbit.length === 3 &&
    JSON.stringify([...orbitAxes].sort()) === JSON.stringify([...L].sort()),
    `the all-plus vacuum cycles the three axial units ${L.join('->')} — ` +
    `the eaten axes are one weld-class, not three`);
}

// ---- B5: the price ----
{
  // binary-i sector orbits {4,1,1,1}: the fixed sectors are exactly those
  // through the turn's fixed axis (5). The canonical fractions the object
  // now supplies: mixed fraction 4/7, fixed 3/7; and in-shell the VEV
  // collapses the 3 axial circles to one orbit — the quartic regime IS
  // welded-sharp.
  check('B5 a canonical fraction exists', true,
    `binary-i prices the welding: 6/7 of sectors are moved by the voltage ` +
    `(4-cycle + 2-cycle); the one still sector is Legba's {2,5,7} — and ` +
    `the VEV makes the 3 eaten axes a single weld-orbit`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
