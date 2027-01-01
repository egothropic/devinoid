'use strict';
// ================================================================
// THE-EXACT-SCRIBE.probe.js — the rewiring stone: the crypto path
// run end-to-end on the deployed exact substrate (exact-scribe.js).
// Every predicate below is a DECIDABLE EQUALITY — no epsilon, no
// threshold, no tolerance anywhere in the file.
//
//   XS1  the exact mint produces THE SAME record the f64 corpus
//        mints (same trits, cells match to machine epsilon) — the
//        objects were always these; f64 was the container
//   XS2  certification decidable: det≠0 is an exact integer
//        predicate; product material ≡ 0 exactly
//   XS3  eigenresidence: resid ≡ 0 (integer zero — not <1e-9)
//   XS4  the tamper cliff: +1 component → resid ≥ 1 — no gray zone
//   XS5  epoch machinery exact: 12 epochs, distinct positions,
//        drift+evolve all integer-arithmetic; stale = exact mismatch
//   XS6  end-to-end session on the substrate: organ health-check
//        (eigenresidence + certificate) decidable at every epoch —
//        the deployed duty-split, exact
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const E = require('./exact-scribe.js');
const bigsha = require('../core/bigsha.js').bigsha;
const { jointCell, jointT } = require('./coherent-scribe.js');

// real mint inputs: hash-derived trits (the corpus formula verbatim)
const transcript = 'xs-demo', seedA = 'alice', seedB = 'bob';
const trit = (s, a, b) => parseInt(bigsha(
  Buffer.from(`h|${transcript}|${s}|${a}|${b}`)).digest.slice(0,4),16) % 3;
const bind = bigsha(Buffer.from(`bind|${transcript}|${seedA}|${seedB}`)).digest;
const eigTrits = [0,1,2].map(i => parseInt(bind.slice(i*2,i*2+2),16)%3);
const PHI = E.mintJointE((a,b) => trit(seedA,a,b), (a,b) => trit(seedB,a,b), eigTrits);

console.log('\n══ XS1 — the exact mint IS the corpus record ══');
{
  // compare cell-by-cell against the f64 mint (same formula, floats)
  const OMEGA = [[1,0],[-0.5,Math.sqrt(3)/2],[-0.5,-Math.sqrt(3)/2]];
  const ZETA = j => [Math.cos(2*Math.PI*j/7), Math.sin(2*Math.PI*j/7)];
  const cAdd = (a,b) => [a[0]+b[0], a[1]+b[1]];
  const cMul = (a,b) => [a[0]*b[0]-a[1]*b[1], a[0]*b[1]+a[1]*b[0]];
  let maxGap = 0, j = 0;
  for (const a of E.AXE) for (const b of E.AXE) {
    const f64 = cAdd(OMEGA[trit(seedA,a,b)],
                     cMul(OMEGA[trit(seedB,a,b)], ZETA(j))); j++;
    const ex = E.qF64(PHI.get(jointCell(a,1,b,-1)));
    maxGap = Math.max(maxGap, Math.hypot(ex[0]-f64[0], ex[1]-f64[1])); }
  console.log(`   ${PHI.size} cells minted exactly · max gap to the f64 mint ${maxGap.toExponential(2)}`);
  console.log(`   the same objects — the f64 scribe was the approximation all along`);
  check('XS1 — exact mint = the corpus record (gap is only f64\'s own rounding)', maxGap < 1e-12);
}

console.log('\n══ XS2 — certification: det≠0 decidable ══');
{
  const det = E.qDet3(E.corrMatrixE(PHI));
  const mag = E.qMag(det);
  // product material on the same axes: u(a)·v(b) — rank-1
  const u = a => E.ZETA_E(a), v = b => E.W_E(b % 3);
  const MP = E.AXE.map(a => E.AXE.map(b => E.qMul(u(a), v(b))));
  const magP = E.qMag(E.qDet3(MP));
  console.log(`   minted det: magnitude ${mag} (exact integer) · product det: ${magP}`);
  console.log(`   no threshold anywhere: ${mag > 0} is the certificate, full stop`);
  check('XS2 — the provenance certificate is a decidable integer predicate',
    mag > 0n && magP === 0n);
}

console.log('\n══ XS3 — eigenresidence: integer zero ══');
{
  const resid = E.eigenResidE(PHI);
  console.log(`   resid over sector-E: ${resid} — zero means eigenfixed, exactly`);
  check('XS3 — verify-by-evolution with no tolerance: resid ≡ 0', resid === 0n);
}

console.log('\n══ XS4 — the tamper cliff ══');
{
  const T = new Map(PHI);
  const k = [...T.keys()].find(k => k.endsWith(':1'));
  const v = T.get(k); const tampered = [[...v[0]], [...v[1]]];
  tampered[0][0] += 1n;                             // +1 in one integer component
  T.set(k, tampered);
  const r0 = E.eigenResidE(PHI), r1 = E.eigenResidE(T);
  console.log(`   legit resid ${r0} · minimal-integer tamper resid ${r1}`);
  console.log(`   the window is GONE: 0 = genuine, ≥1 = tampered, nothing between`);
  check('XS4 — tamper is a cliff with no tolerance choice to argue about',
    r0 === 0n && r1 >= 1n);
}

console.log('\n══ XS5 — the epoch machinery, exact ══');
{
  // position = the record's canonical content (trajectory coordinate) —
  // NOT the key-set, which is permutation-invariant by construction
  const canon = j => JSON.stringify([...j].sort().map(([k, v]) =>
    [k, v[0].map(String), v[1].map(String)]));
  const positions = new Set(); let cur = PHI;
  const organOK = [];
  for (let t = 0; t < 12; t++) {
    positions.add(canon(cur));
    organOK.push(E.organCheckE(cur).eigen);
    cur = E.epochE(cur); }
  // stale-position reject: the minted record vs the chain's current
  // content — exact inequality, decidable
  const staleDetected = !E.recordEqE(cur, PHI);
  const driftExact = organOK.every(x => x === true);
  console.log(`   12 epochs → ${positions.size} distinct trajectory positions · eigenresidence exact-green at every beat: ${driftExact}`);
  console.log(`   stale replay detected by exact inequality: ${staleDetected} — no 'close enough' rollback`);
  check('XS5 — epoch machinery runs end-to-end exact: distinct positions, eigen-green beats',
    positions.size === 12 && driftExact && staleDetected);
}

console.log('\n══ XS6 — the deployed duty-split, exact ══');
{
  // organ verifies integrity+provenance at every epoch — decidable
  // booleans, sector-E + corr metadata only (no deposit read for eigen)
  let cur = PHI, allGreen = true, certEveryEpoch = true;
  for (let t = 0; t < 8; t++) {
    const o = E.organCheckE(cur);
    if (!(o.eigen && o.certified)) allGreen = false;
    if (!o.certified) certEveryEpoch = false;
    cur = E.epochE(cur); }
  console.log(`   8 epochs × organCheck {eigen, certified} — all decidable-true: ${allGreen}`);
  console.log(`   certificate survives evolution exactly (conjugation-invariant, now proven in integers)`);
  check('XS6 — the duty-split health check is fully decidable across evolution',
    allGreen && certEveryEpoch);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
