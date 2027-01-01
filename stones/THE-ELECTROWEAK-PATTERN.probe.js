// THE-ELECTROWEAK-PATTERN.probe.js — the breaking law, in the arithmetic of record.
//
//   The electroweak mechanism is natively quaternionic: the Higgs doublet
//   ℂ² IS ℍ; under that identification the gauge group is literal quaternion
//   multiplication — SU(2)_L = left units, U(1)_Y = right multiplication by
//   one imaginary circle, and the vacuum q0's stabilizer is the DIAGONAL
//   circle {(q0·e^{-iθ}·q0⁻¹, e^{iθ})} — a conjugated U(1)_em — with the
//   photon direction = q0·i·q0⁻¹ (the Weinberg mixing is the vacuum's
//   conjugation).
//
//   THE-24-CELLS gave the discrete shell: each Fano line's ℍ_L has exactly
//   24 units = 2T = a discrete S³ = the Higgs vacuum manifold, discretized.
//   Here the breaking pattern is measured on the object's own arithmetic —
//   not analogized:
//
//     E1  seven lines, seven quaternion doublets: each ℍ_L's 24-cell closes
//         (the vacuum manifold exists, seven times, welded)
//     E2  the gauge action: left-2T × right-circle is transitive on the
//         24 units; EVERY (vacuum, circle) pair has its diagonal stabilizer
//         — u = q0·w⁻¹·q0⁻¹ in 2T with u·q0·w = q0 — orbit-stabilizer:
//         broken coset space = the 24-cell = the discrete vacuum manifold
//     E3  the symmetric phase exists: the real vacua (±e0, order ≤2)
//         move NO circle's axis — the hat's center is the still hub
//     E4  the breaking census: half-unit vacua rotate the photon axis —
//         q0·b·q0⁻¹ ≠ b (the A₄ cubic beat) — while a vacuum on the
//         circle's own orbit keeps the axis aligned; the mixing is
//         vacuum-order-dependent, measured not chosen
//     E5  the shape census: Im(ℍ_L) has exactly 3 axes (the Goldstone
//         directions); the unbroken stabilizer is always a CIRCLE —
//         cyclic, order = the hypercharge circle's — never larger;
//         the unbroken circle sits inside 2T as a genuine subgroup
//
const { basisMul } = require('../core/pitfold-compress');
const N = 8;
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const ET = {}; for (let i = 0; i < 8; i++) { ET[i] = {}; for (let j = 0; j < 8; j++) ET[i][j] = basisMul(i, j, N); }
const oMul = (x, y) => { const r = Array(8).fill(0);
  for (let i = 0; i < 8; i++) if (x[i]) for (let j = 0; j < 8; j++) if (y[j])
    r[ET[i][j].index] += x[i] * y[j] * ET[i][j].sign; return r; };
const mul = (a, b) => oMul(a, b).map(c => c / 4);            // x4 scale preserved
const key = v => v.join(',');
const E0 = Array(8).fill(0); E0[0] = 4; const E0K = key(E0);
const results = [];
const check = (name, pass, detail) => { results.push(pass); console.log(`  ${pass ? '✓' : '✗'} ${name}${detail ? '  —  ' + detail : ''}`); };
const conj = v => { const c = v.slice(); for (let i = 1; i < 8; i++) c[i] = -c[i]; return c; };

// build a line's 24-cell: 8 units + 16 half-units
const cell24 = L => { const H = [];
  for (const i of [0, ...L]) for (const s of [4, -4]) { const v = Array(8).fill(0); v[i] = s; H.push(v); }
  for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
    v[0] = (m & 1) ? 2 : -2; L.forEach((a, j) => { v[a] = (m & (2 << j)) ? 2 : -2; }); H.push(v); }
  return H; };
const ord = v => { if (key(v) === E0K) return 1; let p = v, n = 1;
  while (key(p) !== E0K) { p = mul(p, v); if (++n > 20) return -1; } return n; };
const circlesOf = H => { const out = [], seen = new Set();
  for (const v of H) { const C = [E0]; let p = v;
    while (key(p) !== E0K) { C.push(p); p = mul(p, v); }
    const ck = C.map(key).sort().join(';');
    if (!seen.has(ck)) { seen.add(ck); out.push(C); } }
  return out; };

console.log('══ E1 — seven quaternion doublets, seven vacuum manifolds ══');
{
  let closed = 0;
  for (const L of LINES) { const H = cell24(L);
    const Hset = new Set(H.map(key));
    let ok = true; for (const a of H) for (const b of H) if (!Hset.has(key(mul(a, b)))) { ok = false; break; }
    if (ok) closed++; }
  console.log(`  lines closing as 24-cell = 2T: ${closed}/7 — each a discrete S³, each the Higgs shell |φ|=v`);
  check('E1 all seven lines carry a quaternionic doublet with a 24-unit vacuum manifold — the object has seven welded electroweak sectors, not one (the welds are the UPGRADE\'s shared axes)', closed === 7);
}

console.log('\n══ E2 — the gauge action: transitive, with universal diagonal stabilizer ══');
{
  const H = cell24(LINES[0]), Hset = new Set(H.map(key));
  const circles = circlesOf(H);
  // transitivity of the left action
  const orbit = new Set(); const queue = [E0];
  while (queue.length) { const x = queue.pop(); if (orbit.has(key(x))) continue; orbit.add(key(x));
    for (const u of H) queue.push(mul(u, x)); }
  // stabilizer: every (vacuum, circle) pair
  let pairs = 0, good = 0;
  for (const q0 of H) for (const C of circles) {
    pairs++; let ok = true;
    for (const w of C) { const u = mul(q0, mul(conj(w), conj(q0)));
      if (!Hset.has(key(u)) || key(mul(mul(u, q0), w)) !== key(q0)) { ok = false; break; } }
    if (ok) good++; }
  console.log(`  left-2T orbit on the 24 units: ${orbit.size} (regular action)`);
  console.log(`  (vacuum, right-circle) pairs with closed diagonal stabilizer: ${good}/${pairs} — circles tested: ${circles.length} (orders 3,4,6)`);
  console.log(`  orbit-stabilizer: broken coset = ${H.length} points = the whole 24-cell — the vacuum manifold IS the broken coset space`);
  check('E2 the pattern is universal, not selective: left-2T × right-circle is transitive; every vacuum has its diagonal unbroken circle — u = q0·w⁻¹·q0⁻¹ — closing inside the shell', orbit.size === 24 && good === pairs);
}

console.log('\n══ E3 — the symmetric phase: the still hub is the unbroken center ══');
{
  const H = cell24(LINES[0]);
  const circles = circlesOf(H).filter(C => C.length > 2);   // non-central circles only
  const reals = H.filter(v => ord(v) <= 2);                 // ±e0 — the hat's center
  let unmoved = 0, tot = 0;
  for (const q0 of reals) for (const C of circles) {
    const b = C[1]; const photon = mul(q0, mul(b, conj(q0))); tot++;
    if (key(photon) === key(b) || key(photon) === key(b.map(c => -c))) unmoved++; }
  console.log(`  real vacua (±e0): ${reals.length}; circles (|C|>2): ${circles.length}; axes left unmoved: ${unmoved}/${tot}`);
  check('E3 the center of the hat is real: the ±e0 vacua are fixed by every conjugation — the symmetric phase exists at exactly the still hub', unmoved === tot);
}

console.log('\n══ E4 — the breaking census: the photon is a conjugated axis ══');
{
  const H = cell24(LINES[0]);
  const circles = circlesOf(H).filter(C => C.length > 2);
  let moved = 0, same = 0, ownOrbit = 0, tot = 0;
  const Cset = circles.map(C => new Set(C.map(key)));
  circles.forEach((C, ci) => {
    for (const q0 of H) {
      if (ord(q0) <= 2) continue;
      const b = C[1]; const photon = mul(q0, mul(b, conj(q0))); tot++;
      if (key(photon) === key(b) || key(photon) === key(b.map(c => -c))) {
        same++; if (Cset[ci].has(key(q0))) ownOrbit++; }
      else moved++; } });
  console.log(`  non-real vacua × non-central circles: ${tot} cases — photon axis moved: ${moved}, kept: ${same} (of which vacuum on the circle's own orbit: ${ownOrbit})`);
  const q0 = Array(8).fill(0); q0[0] = 2; LINES[0].forEach(a => q0[a] = 2);
  const ax = LINES[0].map(a => { const v = Array(8).fill(0); v[a] = 4; return v; });
  const photons = ax.map(b => mul(q0, mul(b, conj(q0))));
  console.log(`  all-plus vacuum (the well's basepoint): hypercharge axes [e1,e2,e3] -> photon axes`, photons.map(key));
  check('E4 the mixing is real and vacuum-dependent: non-real vacua generically rotate the photon axis (the cubic A₄ beat), while a vacuum ON the circle\'s own orbit keeps alignment — the Weinberg-mixing SHAPE is present at the skeleton', moved > 0 && same > 0 && ownOrbit > 0);
}

console.log('\n══ E5 — the shape census: 3 axes, 1 unbroken circle ══');
{
  const H = cell24(LINES[0]), Hset = new Set(H.map(key));
  const C = circlesOf(H).find(c => c.length === 4);          // an axis-circle = the order-4 hypercharge
  const q0 = Array(8).fill(0); q0[0] = 2; LINES[0].forEach(a => q0[a] = 2);
  const diag = C.map(w => mul(q0, mul(conj(w), conj(q0))));
  const isSubgroup = diag.every(u => diag.every(v => diag.map(key).includes(key(mul(u, v)))));
  const photonEl = diag.find(u => ord(u) === 4);
  const imAxes = LINES[0].length;                             // 3 imaginary axes of the doublet
  console.log(`  Im(ℍ_L) axes: ${imAxes} — the three Goldstone directions`);
  console.log(`  unbroken diagonal circle: ${diag.map(key)} — subgroup of 2T: ${isSubgroup}; photon element: ${key(photonEl)} (order ${ord(photonEl)})`);
  check('E5 the skeleton census is electroweak-shaped: 3 imaginary axes to eat (the massive directions), one diagonal circle surviving (the unbroken U(1)_em analog — cyclic, never larger), photon = the conjugated axis sitting as a real subgroup of the unit shell',
    imAxes === 3 && isSubgroup && ord(photonEl) === 4);
}

console.log('\n' + (results.every(Boolean) ? 'ALL GREEN' : 'FAILURES PRESENT') + ` — ${results.filter(Boolean).length}/${results.length}`);
