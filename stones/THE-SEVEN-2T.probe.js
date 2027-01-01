// THE-SEVEN-2T — the seven meeting grounds build the 240 roots.
//
// THE-MEETING-GROUND: each Fano line's H-block carries a full 2T
// (8 axis-units + 16 half-units). The question: do the seven 2T's
// reassemble the octonion's unit structure — the 240 roots?
//
// Measured:
//   * the seven 2T's meet pairwise in exactly {+-e0, +-e_p} —
//     four elements = the shared axis's own QPSK alphabet (Fano
//     lines meet in one point; the meeting grounds meet on it)
//   * union = 128 units: 16 axis (+-e_i, all i) + 112 line-half
//   * the missing 112 = the COMPLEMENT family: half-units on the
//     four imaginary coords avoiding each line — the same 4-sets
//     that were the sign-gates' minus-patterns (FOUR-LINE-GAP's
//     simplex words). Union + complement = 240 norm-1 units: the
//     octavian/E8 roots, realized on the register
//   * the 240 is NOT a group: cross-line products leave the set.
//     The seven closed pieces assemble a non-closed root system.
//
// Checks:
//   S1  pairwise 2T intersections = {+-e0, +-e_p} for every one of
//       the 21 line-pairs (4 elements, the shared axis's alphabet)
//   S2  union of the seven = 128 = 16 axis + 112 line-half units
//   S3  the complement family adds 112 disjoint units; union +
//       complement = 240, all norm-1 — the E8 roots realized
//   S4  zero overlap between the union and the complement family
//   S5  the 240-set is not closed: cross-line products escape
//       (sampled counterexample + nonzero escape fraction)
// ================================================================
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const N = 3;
const e_ = a => basis(a, N);

let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const twoT = l => {
  const L = [0, ...l];
  const ax = L.flatMap(i => [e_(i), e_(i).map(v => -v)]);
  const hu = [];
  for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
    L.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); hu.push(q); }
  return ax.concat(hu); };
const vkey = q => q.map(v => Math.abs(v) < 1e-9 ? '0' : v.toFixed(6)).join(',');
const sets = LINES.map(l => new Map(twoT(l).map(q => [vkey(q), q])));

console.log('\n══ S1 — the meeting grounds meet on the shared axis ══');
{
  let all4 = true;
  for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) {
    const inter = [...sets[i].keys()].filter(k => sets[j].has(k));
    const shared = LINES[i].find(a => LINES[j].includes(a));
    const want = [e_(0), e_(0).map(v => -v), e_(shared), e_(shared).map(v => -v)]
      .map(vkey).sort().join('|');
    if (inter.length !== 4 || inter.sort().join('|') !== want) all4 = false;
  }
  console.log('   all 21 line-pairs: intersection = {±e0, ±e_shared} (4 units each)');
  check('S1 — every pair of 2T\'s shares exactly the shared axis\'s alphabet {±e0, ±e_p}', all4);
}

console.log('\n══ S2 — the union is 128 of the 240 ══');
{
  const U = new Map();
  for (const s of sets) for (const [k, q] of s) U.set(k, q);
  const axis = [...U.values()].filter(q => q.filter(v => Math.abs(v) > 1e-9).length === 1).length;
  const half = [...U.values()].filter(q => q.filter(v => Math.abs(v) > 1e-9).length === 4).length;
  console.log(`   union: ${U.size} = ${axis} axis-units + ${half} half-units`);
  check('S2 — union of the seven 2T\'s = 128 = 16 axis + 112 line-half', U.size === 128 && axis === 16 && half === 112);
  globalThis._U = U;
}

console.log('\n══ S3+S4 — the complement family completes the 240 ══');
{
  const comp = new Map();
  for (const l of LINES) {
    const c = [1,2,3,4,5,6,7].filter(i => !l.includes(i));
    for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
      c.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); comp.set(vkey(q), q); }
  }
  const overlap = [...comp.keys()].filter(k => globalThis._U.has(k)).length;
  const all = new Map(globalThis._U); for (const [k, q] of comp) all.set(k, q);
  const allUnit = [...all.values()].every(q => Math.abs(Math.hypot(...q) - 1) < 1e-9);
  console.log(`   complement family: ${comp.size} units · overlap with union: ${overlap} · total: ${all.size} (all norm-1: ${allUnit})`);
  check('S3 — union + complement-family = exactly 240 norm-1 units (the octavian roots)', all.size === 240 && comp.size === 112 && allUnit);
  check('S4 — the two families are disjoint (the complements carry the missing half)', overlap === 0);
  globalThis._all = all;
}

console.log('\n══ S5 — the whole is a root system, not a group ══');
{
  const els = [...globalThis._all.values()];
  let out = 0, tested = 0;
  for (let i = 0; i < 4000; i++) {
    const p = els[i % els.length], q = els[(i * 7 + 13) % els.length];
    tested++; if (!globalThis._all.has(vkey(cdMul(p, q)))) out++;
  }
  console.log(`   sampled products leaving the 240-set: ${out}/${tested}`);
  check('S5 — the 240 units are NOT closed: seven closed pieces assemble a non-closed whole', out > 0);
}

console.log(`\n══ THE-SEVEN-2T: ${pass}/${checks} ══`);
process.exit(pass === checks ? 0 : 1);
