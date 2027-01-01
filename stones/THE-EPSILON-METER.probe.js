'use strict';

// ================================================================
// THE-EPSILON-METER.probe.js — the orientation signature of GL(3,2)
// on the octonion multiplication table. THE-OMEGA-PLANE measured the
// beat's D flips epsilon on 24/42 ordered pairs. The meter asks: is
// that uniform, or does the beat sit in a distinguished class?
// Measured structure:
//   EM1  the census — 168 elements, orders {1,2,3,4,7}; the eps-flip
//        count is TWO-VALUED: 0 or 24, nothing else
//   EM2  flip-0 = H — a closed nonabelian subgroup of order 21
//        (7*3 Frobenius): the orientation-preserving subgroup
//   EM3  line-uniformity — every complement element flips exactly
//        4 WHOLE lines, always an anti-pencil (lines avoiding a point)
//   EM4  the order-3 law — every order-3 element has exactly ONE
//        Fano-line orbit; complement elements center their
//        anti-pencil at a point OF that orbit (D centers at 3)
//   EM5  the 8 cosets — GL/H is the index-8 octad action; each
//        complement coset realizes ALL 7 anti-pencil centers: the
//        flip-set is point-data, not coset-data
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const { basisMul, fanoLines } = require('../core/pitfold-compress.js');
const { D } = require('./coherent-scribe.js');

// enumerate GL(3,2) via images of basis {1,2,4}, extend linearly
const span2 = (x, y) => [0, x, y, x ^ y];
const GL = [];
for (let i1 = 1; i1 <= 7; i1++) for (let i2 = 1; i2 <= 7; i2++) {
  if (span2(i1, 0).includes(i2)) continue;
  for (let i4 = 1; i4 <= 7; i4++) {
    if (span2(i1, i2).includes(i4)) continue;
    GL.push({ 1: i1, 2: i2, 4: i4 });
  }
}
const apply = (f, a) => ((a & 1) ? f[1] : 0) ^ ((a & 2) ? f[2] : 0) ^ ((a & 4) ? f[4] : 0);
const compose = (f, g) => ({ 1: apply(f, g[1]), 2: apply(f, g[2]), 4: apply(f, g[4]) });
const key = f => '' + apply(f, 1) + apply(f, 2) + apply(f, 4);
const pow = (f, k) => { let g = a => a; for (let i = 0; i < k; i++) { const h = g; g = a => apply(f, h(a)); } return g; };
const fOrder = f => { for (let k = 1; k <= 8; k++) { const g = pow(f, k); let id = true; for (let a = 1; a <= 7; a++) if (g(a) !== a) id = false; if (id) return k; } return 0; };
const flips = f => { let c = 0; for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) if (a !== b && basisMul(a, b, 3).sign !== basisMul(apply(f, a), apply(f, b), 3).sign) c++; return c; };
const LINES = fanoLines(3);
const PAIRS = [[0, 1], [1, 0], [0, 2], [2, 0], [1, 2], [2, 1]];
const flipLines = f => {
  const s = new Set();
  LINES.forEach((l, li) => {
    for (const [i, j] of PAIRS) if (basisMul(l[i], l[j], 3).sign !== basisMul(apply(f, l[i]), apply(f, l[j]), 3).sign) { s.add(li); return; }
  });
  return s;
};
const orbits = f => { const seen = new Set(), os = []; for (let a = 1; a <= 7; a++) { if (seen.has(a)) continue; const o = []; let c = a; do { o.push(c); seen.add(c); c = apply(f, c); } while (c !== a); os.push(o); } return os; };
const pencil = p => new Set(LINES.map((l, i) => l.includes(p) ? i : -1).filter(i => i >= 0));

const order3 = GL.filter(f => fOrder(f) === 3);
const H = GL.filter(f => flips(f) === 0);
const lineSet = new Set(LINES.map(l => [...l].sort().join(',')));

console.log('\n══ EM1 — the census: the eps-flip is two-valued ══');
{
  const orders = {};
  for (const f of GL) { const o = fOrder(f); (orders[o] = orders[o] || []).push(f); }
  const flipVals = new Set(GL.map(flips));
  const orderDist = Object.fromEntries(Object.entries(orders).map(([k, v]) => [k, v.length]));
  console.log(`   168 elements · orders ${JSON.stringify(orderDist)} · flip values ${JSON.stringify([...flipVals].sort())}`);
  console.log(`   order-3 split: ${order3.filter(f => flips(f) === 0).length} preserve · ${order3.filter(f => flips(f) === 24).length} reverse`);
  check('EM1 — the eps-flip takes ONLY {0, 24}: a coset detector, not a gradation',
    GL.length === 168 && orderDist[3] === 56 && flipVals.size === 2 && flipVals.has(0) && flipVals.has(24));
}

console.log('\n══ EM2 — flip-0 is H ≅ 7⋊3: the orientation-preserving subgroup ══');
{
  const Hk = new Set(H.map(key));
  let closed = true, nonab = false;
  for (const f of H) for (const g of H) {
    if (!Hk.has(key(compose(f, g)))) closed = false;
    if (key(compose(f, g)) !== key(compose(g, f))) nonab = true;
  }
  const o7 = H.filter(f => fOrder(f) === 7).length, o3 = H.filter(f => fOrder(f) === 3).length;
  console.log(`   |H| = ${H.length} (1 + ${o3} order-3 + ${o7} order-7) · closed ${closed} · nonabelian ${nonab} → the Frobenius 7⋊3`);
  check('EM2 — the eps-preserving set is the order-21 Frobenius subgroup 7⋊3 (point-stabilizer of the octad action)',
    H.length === 21 && closed && nonab && o7 === 6 && o3 === 14);
}

console.log('\n══ EM3 — line-uniformity: 4 whole lines, always an anti-pencil ══');
{
  let whole = true, antiPencil = true;
  const complement = GL.filter(f => flips(f) === 24);
  for (const f of complement) {
    const s = flipLines(f);
    if (s.size !== 4) whole = false;
    // flipped set = anti-pencil iff its complement (3 preserved) is a pencil
    const preserved = new Set([0, 1, 2, 3, 4, 5, 6].filter(i => !s.has(i)));
    let isPencil = false;
    for (let p = 1; p <= 7; p++) if ([...pencil(p)].sort().join() === [...preserved].sort().join()) isPencil = true;
    if (!isPencil) antiPencil = false;
  }
  console.log(`   all ${complement.length} complement elements flip exactly 4 whole lines: ${whole} · the preserved 3 are always a pencil: ${antiPencil}`);
  check('EM3 — orientation-reversal is all-or-nothing per line and centered: 4/7 lines = the anti-pencil of one point', whole && antiPencil);
}

console.log('\n══ EM4 — the order-3 law: one Fano-line orbit, self-centered reversal ══');
{
  let oneLineOrbit = 0, centered = 0;
  const comp3 = order3.filter(f => flips(f) === 24);
  for (const f of order3) {
    const trip = orbits(f).filter(o => o.length === 3);
    const lo = trip.filter(o => lineSet.has([...o].sort().join(',')));
    if (lo.length === 1) oneLineOrbit++;
  }
  for (const f of comp3) {
    const lo = orbits(f).filter(o => o.length === 3).filter(o => lineSet.has([...o].sort().join(',')))[0];
    const preserved = new Set([0, 1, 2, 3, 4, 5, 6].filter(i => !flipLines(f).has(i)));
    for (const p of lo) if ([...pencil(p)].sort().join() === [...preserved].sort().join()) { centered++; break; }
  }
  const dLines = flipLines({ 1: D(1), 2: D(2), 4: D(4) });
  const dPreserved = [0, 1, 2, 3, 4, 5, 6].filter(i => !dLines.has(i)).map(i => LINES[i].join(','));
  console.log(`   order-3 elements with exactly one Fano-line orbit: ${oneLineOrbit}/56 · complement anti-pencil centered on the orbit: ${centered}/42`);
  console.log(`   D: preserved lines ${JSON.stringify(dPreserved)} = pencil through 3 ∈ orbit {3,5,6}`);
  check('EM4 — every order-3 element has exactly one Fano-line orbit; the reversal centers at a point OF it (self-referential)',
    oneLineOrbit === 56 && centered === 42 && dPreserved.join() === '1,2,3,3,4,7,3,5,6');
}

console.log('\n══ EM5 — the 8 cosets: the flip-set is point-data, not coset-data ══');
{
  const seen = new Set(), cosets = [];
  for (const f of GL) {
    const coset = H.map(h => compose(f, h)).map(key).sort().join('|');
    if (!seen.has(coset)) { seen.add(coset); cosets.push(coset); }
  }
  let ok = cosets.length === 8;
  let eachAll7 = true;
  for (const c of cosets.slice(1)) {   // skip H itself
    const members = GL.filter(f => c.includes(key(f)));
    const sets = new Set(members.map(f => [...flipLines(f)].sort().join(',')));
    if (sets.size !== 7) eachAll7 = false;
  }
  const Dcoset = new Set(H.map(h => key(compose({ 1: D(1), 2: D(2), 4: D(4) }, h))));
  const dO3 = GL.filter(f => Dcoset.has(key(f)) && fOrder(f) === 3).length;
  console.log(`   ${cosets.length} left cosets of H · every complement coset realizes all 7 anti-pencil centers: ${eachAll7} · D's coset holds ${dO3} order-3 elements`);
  check('EM5 — GL/H is the 8-point octad action; the anti-pencil center varies within every coset — reversal CENTER is element-data',
    ok && eachAll7 && dO3 === 6);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
