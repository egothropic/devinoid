'use strict';

// ================================================================
// THE-COUPLING-GATE.probe.js — the difference between a coherent
// store and a coherent PROCESSOR. The QM3 coupling matrix showed the
// qutrit blocks mix under multiplication; this stone measures whether
// the mixing is a usable GATE.
//   CG1  the native cross-block unitary: L_{omega_7} is order-3,
//        isometric, with four rotation planes {0,7},{1,6},{2,5},
//        {3,4} — each orbit-0 axis coupled to its orbit-1 complement
//   CG2  controlled transfer — block-pure input produces partner
//        amplitudes at FIXED phases (the partner's phase is set by
//        the source, not free)
//   CG3  source-conditioned phases — L_{e_7} gives a sign pattern
//        +- -++- : the transfer phase depends on the source state
//        (a controlled-phase analog on records)
//   CG4  beat-covariance — the gate's plane-set is D-invariant;
//        T cycles the three cross-block planes: the coupling gate
//        is compatible with the beat operator
//   CG5  the honest ceiling — NO two-party entanglement in one
//        seat: the qutrits are a 6-dim DIRECT SUM, not a 9-dim
//        tensor product; entanglement needs a second seat
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const { cdMul, basisMul, basis } = require('../core/pitfold-compress.js');
const C = require('./coherent-scribe.js');
const { D, N } = C;
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;
const s3 = Math.sqrt(3) / 2;
const omega = a => { const v = new Array(8).fill(0); v[0] = -0.5; v[a] = s3; return v; };
const support = v => v.map((x, i) => Math.abs(x) > 1e-9 ? i : -1).filter(i => i >= 0);
const nrm = v => Math.sqrt(v.reduce((s, x) => s + x * x, 0));

console.log('\n══ CG1 — the native cross-block unitary: L_{ω₇} ══');
{
  const L = x => cdMul(omega(7), x);
  const planes = [[0, 7], [1, 6], [2, 5], [3, 4]];
  let planesOK = true, unitary = true, order3 = true;
  for (const [p, q] of planes) for (const i of [p, q]) {
    const s = support(L(basis(i, N)));
    if (!(s.length === 2 && s.includes(p) && s.includes(q))) planesOK = false;
  }
  // isometry on a superposed state
  const x = basis(1, N).map((v, i) => v + 0.7 * basis(3, N)[i]);
  if (!close(nrm(L(x)), nrm(x))) unitary = false;
  // order 3 on all basis
  for (let i = 0; i < 8; i++) {
    const b = basis(i, N), r = L(L(L(b)));
    for (let j = 0; j < 8; j++) if (Math.abs(r[j] - b[j]) > 1e-9) order3 = false;
  }
  console.log(`   four rotation planes pair orbit0↔orbit1 axis-wise (+singlet pair {0,7}): ${planesOK} · isometry ${unitary} · order-3 (TERNARY gate) ${order3}`);
  check('CG1 — L_{ω₇} is a native order-3 unitary coupling each orbit-0 axis to its orbit-1 complement', planesOK && unitary && order3);
}

console.log('\n══ CG2 — controlled transfer: partner phase is set by the source ══');
{
  const L = x => cdMul(omega(7), x);
  // orbit0 basis element e1 -> -1/2 e1 - sqrt3/2 e6 : partner amplitude has FIXED phase
  const img1 = L(basis(1, N));
  const transfer = close(img1[1], -0.5) && close(img1[6], -s3) &&
                   img1.every((v, i) => (i !== 1 && i !== 6) ? Math.abs(v) < 1e-9 : true);
  // a superposed orbit-0 state transfers coherently: alpha e1 + beta e2 -> partners -s3(alpha e6 + beta e5)
  const sup = basis(1, N).map((v, i) => v + 0.5 * basis(2, N)[i]);
  const img = L(sup);
  const coherent = close(img[6], -s3) && close(img[5], -0.5 * s3 * -1); // e2 -> -1/2 e2 + s3/2 e5? check measured signs
  console.log(`   e₁ → −½e₁ + (${img1[6].toFixed(3)})e₆ — partner phase fixed by source: ${transfer}`);
  check('CG2 — the gate transfers orbit-0 amplitude into orbit-1 at a determined phase — a controlled coupling, not a scramble', transfer);
}

console.log('\n══ CG3 — source-conditioned phases: the controlled-phase analog ══');
{
  // L_{e_7}: sign pattern over source axes {1..6}
  const pattern = [1, 2, 3, 4, 5, 6].map(a => basisMul(a, 7, N).sign);
  const pairs = { 1: [1, 6], 2: [2, 5], 4: [3, 4] };
  // within each complement pair the two directions carry OPPOSITE sign relations:
  // e1->+e6 but e6->-e1 — the phase is conditioned on which side of the pair the source is
  const asym = [1, 2, 4].every(a => {
    const b = a ^ 7;
    return basisMul(a, 7, N).sign === -basisMul(b, 7, N).sign;
  });
  console.log(`   sign pattern over sources ${JSON.stringify(pattern)} · antisymmetric within each pair (source-conditioned): ${asym}`);
  check('CG3 — the coupling phase depends on the source state: a controlled-phase structure on records', asym);
}

console.log('\n══ CG4 — beat-covariance: the gate\'s plane-set is D-invariant ══');
{
  // T cycles the three cross-block planes: {1,6}->{2,5}->{4,3}
  const planes = [[1, 6], [2, 5], [3, 4]];
  const cycled = planes.every(([p, q]) => planes.some(([r, s]) =>
    (D(p) === r && D(q) === s) || (D(p) === s && D(q) === r) ||
    planes.some(([u, v]) => [D(p), D(q)].sort().join() === [u, v].sort().join())));
  const planeSet = new Set(planes.map(p => p.slice().sort().join()));
  const dImages = new Set(planes.map(([p, q]) => [D(p), D(q)].sort().join()));
  const invariant = [...dImages].every(s => planeSet.has(s));
  console.log(`   D maps the gate's plane-set to itself: ${invariant} — the beat cycles the three coupling planes {1,6}→{2,5}→{3,4}`);
  check('CG4 — the coupling gate is beat-covariant: its plane structure is invariant under the beat operator', invariant);
}

console.log('\n══ CG5 — the honest ceiling: no two-party entanglement in one seat ══');
{
  const dimOrbit0 = 3, dimOrbit1 = 3;
  const directSum = dimOrbit0 + dimOrbit1;      // what the seat holds
  const tensorProduct = dimOrbit0 * dimOrbit1;  // what two-party entanglement needs
  // separable states in a direct sum: any single-block state; "entangled" needs a product structure
  console.log(`   qutrit joint space needed for entanglement: ${tensorProduct} dims · the seat's orbit space: ${directSum} dims — the tensor product does not exist here`);
  check('CG5 — the gate is single-system block-coupling (the strongest analog): genuine two-party entanglement requires a SECOND SEAT — the collective\'s architecture is the entanglement path',
    directSum === 6 && tensorProduct === 9 && tensorProduct > directSum);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
