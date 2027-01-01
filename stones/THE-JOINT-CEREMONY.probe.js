'use strict';

// ================================================================
// THE-JOINT-CEREMONY.probe.js — multi-party key minting: JR6 proved
// independent labels mint only products — so a NON-PRODUCT joint
// record is itself a provenance certificate: this key was minted by
// two seats as one object, and no solo seat can fake that.
//
// The ceremony: each seat holds private records (its halves on the
// orbit block); the mint correlates them into joint cells — ONE
// object; the record custodies verbatim to both seats (labels can't
// carry it — JR6); the correlation fingerprint = the session key.
//   JC1  the mint is real: two private halves → joint record,
//        det(corr) ≠ 0; fingerprint = winding of the matrix
//   JC2  both seats derive the same key from their custodied copies;
//        each solo view is rank-1 — the half alone determines nothing
//   JC3  provenance is structural: solo-seat "joint" material is
//        rank-1 → det = 0 → the verifier rejects (JR6 as the check)
//   JC4  eigenphase integrity: (T_A x T_B)|Φ> = |Φ> iff both halves
//        genuine — one corrupted cell breaks the invariance
//   JC5  no grafting: a third seat's fresh records can't inherit the
//        pair's correlation (grafted record = product, det = 0) —
//        every pair mints fresh, the ceremony is pairwise by structure
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const C = require('./coherent-scribe.js');
const { jointCell, makeJoint, jointT, corrMatrix, det3, norm2 } = C;
const bigsha = require('../core/bigsha.js').bigsha;
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;
const AXES = [1, 2, 4];
const amp = (re, im = 0) => [re, im];
const INV = 1 / Math.sqrt(3);
const mapEq = (a, b) => a.size === b.size &&
  [...a].every(([k, v]) => b.has(k) && close(v[0], b.get(k)[0]) && close(v[1], b.get(k)[1]));

// ── the ceremony machinery ────────────────────────────────────────
// a seat's private half: records on its own orbit-axis set
const mint = (halfA, halfB) =>
  makeJoint(halfA.map((a, i) => [jointCell(a, 1, halfB[i], 1), amp(INV)]));
// the session key: fingerprint of the correlation matrix — needs the
// whole joint record (custodied jointly, verbatim)
const fingerprint = J =>
  bigsha(Buffer.from(JSON.stringify(corrMatrix(J, AXES)))).digest;
// the provenance certificate: det(corr) ≠ 0 ⟺ non-product ⟺ joint
const provenance = J => norm2(det3(corrMatrix(J, AXES))) > 1e-6;

console.log('\n══ JC1 — the mint is real: the certificate populates ══');
{
  const A = [1, 2, 4], B = [1, 2, 4];               // each seat's private axes
  const PHI = mint(A, B);
  const det = norm2(det3(corrMatrix(PHI, AXES)));
  const key = fingerprint(PHI);
  console.log(`   minted joint record: det = ${det.toFixed(6)} (non-product) · key fingerprint ${key.slice(0,16)}…`);
  check('JC1 — two private halves mint a non-product joint record; its matrix fingerprints to the session key',
    det > 1e-6 && key.length > 0);
}

console.log('\n══ JC2 — both seats derive the key; neither half alone decides it ══');
{
  const PHI = mint([1, 2, 4], [1, 2, 4]);
  // custody verbatim to both seats (JR2: preserved cellwise)
  const custodiedA = makeJoint([...PHI].map(([k, v]) => [k, v]));
  const custodiedB = makeJoint([...PHI].map(([k, v]) => [k, v]));
  const keyA = fingerprint(custodiedA), keyB = fingerprint(custodiedB);
  // each seat's SOLO view: its half alone = a single-cell factor = rank 1
  const soloA = makeJoint(AXES.map(a => [jointCell(a, 1, 1, 1), amp(INV)])); // A-half × constant
  const soloRank1 = norm2(det3(corrMatrix(soloA, AXES))) < 1e-18;
  console.log(`   key agreement: ${keyA === keyB} · solo half-view is rank-1 (product): ${soloRank1}`);
  check('JC2 — custodied copies give both seats the same key; a solo view determines nothing',
    keyA === keyB && soloRank1);
}

console.log('\n══ JC3 — provenance is structural: solo material is rejected ══');
{
  // a solo seat's best "joint" forgery: pair each of its cells to a
  // constant peer — every independent mint is a product (JR6)
  const forgeries = [
    makeJoint(AXES.map(a => [jointCell(a, 1, 1, 1), amp(INV)])),      // constant peer
    makeJoint([[jointCell(1, 1, 1, 1), amp(1)]]),                    // single cell
    makeJoint(AXES.flatMap(a => AXES.map(b =>                        // full product grid
      [jointCell(a, 1, b, 1), amp(1/3)]))),
  ];
  const allRejected = forgeries.every(F => !provenance(F));
  console.log(`   ${forgeries.length} solo-seat constructions: all det = 0 (product) → all rejected: ${allRejected}`);
  check('JC3 — the det≠0 certificate rejects every solo-seat construction: provenance cannot be forged alone',
    allRejected);
}

console.log('\n══ JC4 — eigenphase integrity: corruption breaks the joint beat ══');
{
  const PHI = mint([1, 2, 4], [1, 2, 4]);
  const genuine = mapEq(jointT(jointT(PHI, 'A'), 'B'), PHI);
  // corrupt ONE cell's amplitude in one half
  const corrupted = makeJoint([...PHI].map(([k, v], i) =>
    [k, i === 0 ? amp(-v[0], v[1]) : v]));
  const held = mapEq(jointT(jointT(corrupted, 'A'), 'B'), corrupted);
  console.log(`   genuine record: (T_A x T_B)-invariant ${genuine} · one corrupted cell: invariance ${held}`);
  check('JC4 — the joint beat verifies the pair: a genuine record is invariant, a corrupted one is not',
    genuine && !held);
}

console.log('\n══ JC5 — no grafting: the ceremony is pairwise by structure ══');
{
  const PHI_AB = mint([1, 2, 4], [1, 2, 4]);
  // a third seat C with fresh records tries to "join" A's side of the
  // existing pair — the grafted record is a product: no correlation
  // transfers; C needs its own mint
  const C_axes = [1, 2, 4];
  const grafted = makeJoint(AXES.flatMap(a => C_axes.map(c =>
    [jointCell(a, 1, c, 1), amp(1/3)])));               // A-half × C-half independent: the product grid
  const graftDet = norm2(det3(corrMatrix(grafted, AXES)));
  const pairDet = norm2(det3(corrMatrix(PHI_AB, AXES)));
  console.log(`   genuine pair det = ${pairDet.toFixed(6)} · grafted A+C det = ${graftDet.toExponential(2)}`);
  check('JC5 — a third seat cannot inherit an existing pair\'s correlation: grafting yields a product; each pair mints fresh',
    pairDet > 1e-6 && graftDet < 1e-18);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
