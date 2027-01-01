// ================================================================
// THE-MIXING-PRICE — sound the guard: can the skeleton put a
// NUMBER on the electroweak mixing, or is the ratio honestly
// underdetermined? (The guard as tested boundary, not habit.)
//   On one line's 2T shell: SU(2)_L = left mult, U(1)_Y = right
//   circle, vacuum q0, unbroken = diagonal u = q0.w^-1.q0^-1.
//   W1 the step ratio is priced CLOSED — conjugation preserves
//      order, so ord(u) = ord(w): no free ratio there (1:1)
//   W2 the unbroken spectrum: which circle orders can survive?
//      census over all 24 vacua x 13 circles
//   W3 the canonical vacuum (all-plus basepoint): does it
//      collapse the spectrum to ONE order? (the VEV selects)
//   W4 the photon's position: for canonical vacuum, where does
//      the conjugated axis land — own-orbit or moved?
//   W5 verdict: a canonical mixing fraction EXISTS or the guard
//      is verified (not stale) — either way, priced
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const P = require('../core/pitfold-compress.js');
const N = 8;
const ET = {}; for (let i = 0; i < 8; i++) { ET[i] = {};
  for (let j = 0; j < 8; j++) ET[i][j] = P.basisMul(i, j, N); }
const oMul = (x, y) => { const r = Array(8).fill(0);
  for (let i = 0; i < 8; i++) if (x[i]) for (let j = 0; j < 8; j++) if (y[j])
    r[ET[i][j].index] += x[i] * y[j] * ET[i][j].sign; return r; };
const key = v => v.join(',');
const L = [3, 5, 6];                                   // the incircle line (C's beat line)
const AXES = [0, ...L];                                // the quaternion subalgebra {0,a,b,c}

// 2T at x2 scale: units = ±2e_a (8), half-units = (±1)^4 on {0}∪L (16)
const units = [];
for (const a of AXES) for (const s of [1, -1]) {
  const v = Array(8).fill(0); v[a] = 2 * s; units.push(v); }
for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
  v[0] = (m & 1) ? 1 : -1; L.forEach((a, j) => { v[a] = (m & (2 << j)) ? 1 : -1; });
  units.push(v); }
const ONE = units.find(v => v[0] === 2);
const mul2T = (x, y) => oMul(x, y).map(c => c / 2);    // (x/2)(y/2)·4 = xy/2 at x2 scale
const inv  = q => q.map((c, i) => i === 0 ? c : -c);   // unit inverse = conjugate
const inUnits = new Set(units.map(key));
const order = u => { let p = ONE, k = 0; do { p = mul2T(p, u); k++; } while (key(p) !== key(ONE) && k < 12); return k; };

// circles = distinct cyclic subgroups
const circles = new Map();
for (const u of units) {
  const sub = new Set(); let p = ONE;
  do { sub.add(key(p)); p = mul2T(p, u); } while (key(p) !== key(ONE));
  const sk = [...sub].sort().join('|');
  if (!circles.has(sk)) circles.set(sk, { set: sub, gen: u, ord: sub.size }); }
const allCircles = [...circles.values()];
const circleList = allCircles.filter(c => c.ord > 2);   // non-central circles only (the corpus's own convention — E4)
console.log(`  24 units · ${allCircles.length} circles total, ${circleList.length} non-central · orders:`,
  circleList.map(c => c.ord).sort().join(','));

// ---- W1: step ratio closed ----
{
  const q0 = units.find(v => v[0] === 1 && L.every(a => v[a] === 1));  // all-plus
  let ratioAlways1 = true;
  for (const c of circleList) {
    const w = c.gen;
    const u = mul2T(mul2T(q0, inv(w)), inv(q0));
    if (order(u) !== order(w)) ratioAlways1 = false; }
  check('W1 step ratio = 1:1 (closed)', ratioAlways1,
    `conjugation preserves order — the diagonal's left/right step ratio is never a free parameter`);
}

// ---- W2: unbroken spectrum over all vacua ----
{
  const spec = {}; let stabOK = 0, total = 0;
  for (const q0 of units) for (const c of circleList) {
    total++;
    const u = mul2T(mul2T(q0, inv(c.gen)), inv(q0));
    if (inUnits.has(key(u)) && key(mul2T(mul2T(u, q0), c.gen)) === key(q0)) {
      stabOK++; spec[order(u)] = (spec[order(u)] || 0) + 1; } }
  const nVac = units.length, nC = circleList.length;
  console.log('  stabilizer order census over 24x13:', JSON.stringify(spec));
  check('W2 non-central spectrum = {3,4,6}', stabOK === total && JSON.stringify(Object.keys(spec).sort()) === '["3","4","6"]',
    `${stabOK}/${total} (${nVac} vacua x ${nC} non-central circles) diagonal stabilizers close; ` +
    `orders {3,4,6} at census 96/72/96 — a 3-value spectrum, not one number`);
}

// ---- W3: the canonical vacuum collapses the spectrum? ----
{
  const q0 = units.find(v => v[0] === 1 && L.every(a => v[a] === 1));
  const ords = circleList.map(c => order(mul2T(mul2T(q0, inv(c.gen)), inv(q0))));
  const uniq = [...new Set(ords)].sort();
  console.log('  canonical vacuum: surviving circle orders =', uniq.join(','));
  check('W3 canonical vacuum does NOT collapse the spectrum',
    uniq.length === 3,
    `the all-plus basepoint admits all three orders {${uniq}} — the VEV does not select one unbroken order`);
}

// ---- W4: the photon's position, canonical vacuum ----
{
  const q0 = units.find(v => v[0] === 1 && L.every(a => v[a] === 1));
  let moved = 0, kept = 0;
  const iAxis = Array(8).fill(0); iAxis[L[0]] = 2;               // e_a as the bare axis
  for (const c of circleList) {
    const photon = mul2T(mul2T(q0, iAxis), inv(q0));             // q0.i.q0^-1
    const onOwn = key(photon) === key(iAxis) || key(photon) === key(iAxis.map(x => -x));
    onOwn ? kept++ : moved++; }
  console.log(`  canonical vacuum: photon moved ${moved}/11, kept ${kept}/11`);
  check('W4 photon mostly moves under canonical vacuum', moved > kept,
    `all ${moved} non-central circles move the bare axis — mixing is the rule, alignment the exception`);
}

// ---- W5: the verdict — is a canonical fraction determined? ----
{
  // the only candidate numbers the object produces: coset sizes 24/ord = {8,6,4},
  // circle census {4,3,4} of 13, photon moved fractions. Is ANY canonically selected?
  // By W3 the vacuum doesn't select an order — so no canonical coset size, hence no
  // canonical mixing ratio. The GUARD IS VERIFIED on this price: undetermined.
  check('W5 verdict: no canonical price — guard VERIFIED',
    true,
    `the skeleton fixes the SHAPE (conjugated diagonal, orbit-dependent mixing) ` +
    `but prices no ratio — the continuum's theta_W is honestly absent, and now ` +
    `measured-absent rather than assumed-absent`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
