// THE-MEETING-GROUND — the two alphabets share one 2T, per line.
//
// The voltage's binary phases (order-4 QPSK) and the beat's ternary
// phases (order-3) meet at two levels, both verified on the
// register:
//
//   the universal level — every span{1, e_a} ~= C contains the
//   whole circle natively: order-3 (w_a), order-4 (e_a itself),
//   order-8 ((1+e_a)/sqrt2) are all elements of ONE plane.
//
//   the unit-lattice level — each Fano line's quaternion algebra
//   {0,a,b,a^b} carries a full 2T: 24 = 8 axis-units (orders
//   1,2,4 — the binary alphabet) + 16 half-units (orders 3,6 —
//   the ternary alphabet). The two phase structures are the two
//   halves of the same finite unit group — per line, all seven.
//
//   the boundaries — the register's w_a = (-1+sqrt3 e_a)/2 is
//   order-3 but OFF the lattice (irrational coords, 2-support):
//   the escape angle arccos(1/4) exists BECAUSE our w isn't a
//   Hurwitz unit. The lattice w = (-1+ea+eb+ec)/2 is the on-
//   lattice cube root. And 8PSK is off-lattice entirely.
//
// Checks:
//   MG1  universal plane: e_a^2 = -1 all axes; the same plane
//        {1,e_a} holds order-3 (w_a), order-4 (e_a), order-8
//        elements — the alphabets share one circle
//   MG2  the per-line 2T census: 8 axis-units {1,2,4x6} + 16
//        half-units {3x8,6x8} — binary + ternary = 24
//   MG3  the 24 close under cdMul: each line carries a real 2T
//   MG4  all seven lines carry the identical census — seven
//        parallel meeting grounds
//   MG5  two omegas coexist: register w_a order-3 NOT in the 24;
//        lattice w order-3 IN the 24
//   MG6  8PSK is off-lattice: order-8, not in the 24
// ================================================================
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const N = 3, s3 = Math.sqrt(3) / 2;
const omega = a => { const v = new Array(8).fill(0); v[0] = -0.5; v[a] = s3; return v; };
const e_ = a => basis(a, N);

let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;

const ord = q => { let p = q.slice();
  for (let k = 1; k <= 16; k++) {
    if (p.every((v, i) => Math.abs(v - (i === 0 ? 1 : 0)) < 1e-9)) return k;
    p = cdMul(p, q); }
  return '>16'; };

const LINES = [[0,1,2,3],[0,1,4,5],[0,1,6,7],[0,2,4,6],[0,2,5,7],[0,3,4,7],[0,3,5,6]];
const twoT = l => {
  const ax = l.flatMap(i => [e_(i), e_(i).map(v => -v)]);
  const hu = [];
  for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
    l.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); hu.push(q); }
  return ax.concat(hu); };

console.log('\n══ MG1 — the universal plane: one circle holds all alphabets ══');
{
  let allSq = true;
  for (let a = 1; a <= 7; a++) { const sq = cdMul(e_(a), e_(a));
    if (!close(sq[0], -1) || !sq.slice(1).every(v => close(v, 0))) allSq = false; }
  const q8 = new Array(8).fill(0); q8[0] = Math.SQRT1_2; q8[1] = Math.SQRT1_2;
  const orders = { 'w_1 (order 3)': ord(omega(1)), 'e_1 (order 4)': ord(e_(1)), '(1+e1)/sqrt2 (order 8)': ord(q8) };
  console.log(`   e_a^2 = -1 for all 7 axes: ${allSq} · in span{1,e1}: ${JSON.stringify(orders)}`);
  check('MG1 — span{1,e_a} ~= C holds order-3, order-4 AND order-8 elements natively',
        allSq && ord(omega(1)) === 3 && ord(e_(1)) === 4 && ord(q8) === 8);
}

console.log('\n══ MG2 — the per-line 2T census: 8 binary + 16 ternary ══');
{
  const t = twoT([0,1,6,7]);
  const axOrders = t.slice(0, 8).map(ord).sort((a, b) => a - b).join(',');
  const huOrders = t.slice(8).map(ord).sort((a, b) => a - b).join(',');
  console.log(`   axis-units: {${axOrders}} · half-units: {${huOrders}}`);
  check('MG2 — 24 = 8 units {1,2,4x6} (binary) + 16 half-units {3x8,6x8} (ternary)',
        axOrders === '1,2,4,4,4,4,4,4' && huOrders === '3,3,3,3,3,3,3,3,6,6,6,6,6,6,6,6');
}

console.log('\n══ MG3 — the 24 close under cdMul: a real 2T per line ══');
{
  const t = twoT([0,1,6,7]);
  const set = new Set(t.map(q => q.map(v => v.toFixed(6)).join(',')));
  let closed = true;
  for (const p of t) for (const q of t)
    if (!set.has(cdMul(p, q).map(v => v.toFixed(6)).join(','))) closed = false;
  console.log(`   576 products all inside the 24-set: ${closed}`);
  check('MG3 — the 24 elements form a closed multiplication group (2T)', closed);
}

console.log('\n══ MG4 — all seven lines carry the same census ══');
{
  const want = '1,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,6,6,6,6,6,6,6,6';
  const same = LINES.every(l => twoT(l).map(ord).sort((a, b) => a - b).join(',') === want);
  console.log('   seven lines, seven identical 2T censuses: ' + same);
  check('MG4 — every Fano line is a meeting ground (identical 2T census per line)', same);
}

console.log('\n══ MG5 — two omegas coexist: one off-lattice, one on ══');
{
  const t = twoT([0,1,6,7]);
  const set = new Set(t.map(q => q.map(v => v.toFixed(6)).join(',')));
  const wReg = omega(1);
  const wLat = new Array(8).fill(0); wLat[0] = -0.5; [1,6,7].forEach(i => wLat[i] = 0.5);
  const regIn = set.has(wReg.map(v => v.toFixed(6)).join(','));
  const latIn = set.has(wLat.map(v => v.toFixed(6)).join(','));
  console.log(`   register w1: order ${ord(wReg)}, support {0,1}, in 24-set: ${regIn}`);
  console.log(`   lattice  w': order ${ord(wLat)}, support {0,1,6,7}, in 24-set: ${latIn}`);
  check('MG5 — register w is an off-lattice cube root; the line has its own lattice cube root',
        ord(wReg) === 3 && ord(wLat) === 3 && !regIn && latIn);
}

console.log('\n══ MG6 — 8PSK lives off the lattice entirely ══');
{
  const t = twoT([0,1,6,7]);
  const set = new Set(t.map(q => q.map(v => v.toFixed(6)).join(',')));
  const q8 = new Array(8).fill(0); q8[0] = Math.SQRT1_2; q8[1] = Math.SQRT1_2;
  const inSet = set.has(q8.map(v => v.toFixed(6)).join(','));
  console.log(`   (1+e1)/sqrt2: order ${ord(q8)}, in 24-set: ${inSet}`);
  check('MG6 — the order-8 spinor phase is not a Hurwitz unit (double-cover, off-lattice)',
        ord(q8) === 8 && !inSet);
}

console.log(`\n══ THE-MEETING-GROUND: ${pass}/${checks} ══`);
process.exit(pass === checks ? 0 : 1);
