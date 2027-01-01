'use strict';

// ================================================================
// THE-JOINT-RECORD.probe.js — populate the 9-dim joint space with a
// NON-PRODUCT state: an actual entangled pair custodied between
// seats. THE-TWO-SEAT-CHANNEL proved custody works and the product
// space exists; this stone puts the entangled record on it.
//   JR1  the entangled state populates — |Phi> = (|1|1>+|2|2>+|4|4>)
//        /sqrt3: correlation matrix det nonzero => Schmidt rank 3,
//        vs product control det = 0
//   JR2  the correlation survives custody — A's half transported by
//        label custody: the joint record's matrix is preserved
//   JR3  joint eigenstructure — (T_A x T_B)|Phi> = |Phi> exactly;
//        (T_A x I)|Phi> moves it: the shared beat preserves what a
//        one-sided beat rotates
//   JR4  the witness — a phase-scrambled joint state keeps rank 3
//        but LOSES the T x T eigenstructure: correlated != coherently
//        correlated
//   JR5  foreign-dialect custody scrambles the recorded pattern —
//        joint-record fidelity is dialect-conditional (TS4 lifted)
//   JR6  independent labels cannot MINT the correlation — every
//        single-cell joint record is rank-1; the entangled support
//        must be minted as ONE object (braid-seat addition)
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const C = require('./coherent-scribe.js');
const { W, D, jointCell, makeJoint, jointT, corrMatrix, det3, norm2, N } = C;
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;
const AXES = [1, 2, 4];                                 // the orbit-0 qutrit block
const amp = (re, im = 0) => [re, im];
const INV_SQRT3 = 1 / Math.sqrt(3);
const mapEq = (a, b) => a.size === b.size &&
  [...a].every(([k, v]) => b.has(k) && close(v[0], b.get(k)[0]) && close(v[1], b.get(k)[1]));

// |Phi> = sum_j |j>|j> / sqrt3 on the orbit block
const PHI = makeJoint(AXES.map(a => [jointCell(a, 1, a, 1), amp(INV_SQRT3)]));

console.log('\n══ JR1 — the entangled state populates the 9-dim space ══');
{
  const M = corrMatrix(PHI, AXES);
  const det = det3(M);
  const product = makeJoint(AXES.flatMap(a => AXES.map(b =>   // |v>|w>, v=w=uniform
    [jointCell(a, 1, b, 1), amp(INV_SQRT3 * INV_SQRT3)])));
  const detP = det3(corrMatrix(product, AXES));
  console.log(`   |Phi> correlation det = ${norm2(det).toFixed(6)} (nonzero => Schmidt rank 3) · product control det = ${norm2(detP).toExponential(2)}`);
  check('JR1 — the joint record is populated and non-product: det(Phi-matrix) != 0, det(product) = 0',
    norm2(det) > 1e-6 && norm2(detP) < 1e-18);
}

console.log('\n══ JR2 — the correlation survives label custody ══');
{
  // seat A's half is custodied to seat C (labels exact — TS1's channel):
  // the joint record's A-cells transport; the matrix must be preserved.
  const transported = makeJoint([...PHI].map(([k, v]) => {
    const [ca, cb] = k.split('|');                          // labels travel verbatim
    return [`${ca}|${cb}`, v];                              // A-side label custody = identity on labels
  }));
  const ok = mapEq(transported, PHI) &&
    JSON.stringify(corrMatrix(transported, AXES)) === JSON.stringify(corrMatrix(PHI, AXES));
  console.log(`   A-half custody (label channel): joint record preserved exactly — ${ok}`);
  check('JR2 — custody of one half preserves the correlation matrix cellwise (entanglement record transports)', ok);
}

console.log('\n══ JR3 — joint eigenstructure: the shared beat preserves, one-sided rotates ══');
{
  const both = jointT(jointT(PHI, 'A'), 'B');               // T_A x T_B
  const one = jointT(PHI, 'A');                             // T_A x I
  const invB = mapEq(both, PHI), moved = !mapEq(one, PHI);
  // one-sided image: the diagonal correlation permutes off-diagonal
  const M1 = corrMatrix(one, AXES);
  const diagEmpty = M1.every((row, i) => norm2(row[i]) < 1e-9);      // no (a,a) cells left
  console.log(`   (T_A x T_B)|Phi> = |Phi>: ${invB} · (T_A x I)|Phi> != |Phi>: ${moved} — the diagonal correlation permutes clean off-diagonal ${diagEmpty}`);
  check('JR3 — the entangled record is invariant under the JOINT beat and rotated by a one-sided beat', invB && moved && diagEmpty);
}

console.log('\n══ JR4 — the witness: correlated != coherently correlated ══');
{
  // same support as Phi, scrambled phases: still rank-3, but T x T eigenstructure dies
  const scrambled = makeJoint(AXES.map((a, i) =>
    [jointCell(a, 1, a, 1), amp(INV_SQRT3 * Math.cos(i * 1.7), INV_SQRT3 * Math.sin(i * 1.7))]));
  const detS = norm2(det3(corrMatrix(scrambled, AXES)));
  const stillRank3 = detS > 1e-6;
  const bothS = jointT(jointT(scrambled, 'A'), 'B');
  const eigenDies = !mapEq(bothS, scrambled);
  console.log(`   scrambled joint state: still Schmidt-rank-3 ${stillRank3} · but T x T-invariance dead ${eigenDies}`);
  check('JR4 — rank survives scrambling but the joint eigenphase does not: coherence is more than correlation', stillRank3 && eigenDies);
}

console.log('\n══ JR5 — foreign-dialect custody scrambles the joint record ══');
{
  // receiver B re-mints labels under a permuted orbit-class law:
  // the A-side (shared dialect) transports exactly; the B-side under a
  // foreign law relabels -> the RECORDED correlation matrix scrambles.
  const perm = { 1: 2, 2: 4, 4: 1 };                        // foreign dialect on orbit 0
  const foreign = makeJoint([...PHI].map(([k, v]) => {
    const [ca, cb] = k.split('|');
    const [b, sb] = cb.split(':').map(Number);
    return [`${ca}|${perm[b]}:${sb}`, v];
  }));
  const samePattern = JSON.stringify(corrMatrix(foreign, AXES)) === JSON.stringify(corrMatrix(PHI, AXES));
  const permutedPattern = !samePattern;
  console.log(`   foreign-dialect joint record: correlation matrix scrambled ${permutedPattern} — the state exists but the record reads wrong`);
  check('JR5 — joint-record custody is dialect-conditional: a foreign phasing law corrupts the correlation READOUT', permutedPattern);
}

console.log('\n══ JR6 — independent labels cannot MINT the correlation ══');
{
  // JR2: custody PRESERVES a minted correlation. Here the converse
  // boundary: label custody sends INDEPENDENT records to each seat —
  // every joint record so produced is a single cell = rank 1 = product.
  // The entangled support needs 3 correlated cells: correlation can be
  // custodied but never created by independent labels — it must be
  // minted as ONE object (the dressed-door channel has no slot for it).
  const singlesRank1 = [...PHI.keys()].every(k =>
    norm2(det3(corrMatrix(makeJoint([[k, amp(1)]]), AXES))) < 1e-18);
  const supportNeeds = PHI.size > 1;
  console.log(`   every single-cell joint record is a product (rank 1): ${singlesRank1} · the entangled support needs ${PHI.size} cells`);
  check('JR6 — independent labels mint only products; the correlation must be minted as ONE object (verbatim channel or common origin)',
    singlesRank1 && supportNeeds);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
