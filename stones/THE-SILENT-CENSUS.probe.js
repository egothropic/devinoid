'use strict';
// ================================================================
// THE-SILENT-CENSUS.probe.js — the chartered witness organ, built:
// a statistical witness for silent miscorrections (syndrome-0
// arrivals on VALID WRONG codewords — invisible to any decoder).
// The organ cannot see its own blindness; the census watches the
// stream, never claims a word.
//
//   CS1  the blind is measured: (a) the tail recovers the channel's
//        INTRINSIC silent count; (b) the bound measured — injected
//        corruptions are partition-invisible to the tail but the
//        delta census counts them (injectionEst)
//   CS2  the fingerprints fire: the delta excess concentrates on
//        the seven line-masks — structured, not just elevated
//   CS3  clean-channel honesty: quiet segments raise no alarm —
//        the false-positive floor is measured
//   CS4  the want counts its blindness: suspects feed opens
//   CS5  the bound held: no per-word accusation exists; interval
//        verdicts digest for custody
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const { createSenseCensus, MASKSET } = require('./witness-census.js');
const { createPassionDrive } = require('./passion-drive.js');
const bigsha = require('../core/bigsha.js').bigsha;

// ── the code's own arithmetic (STEANE-CHANNEL verbatim) ──────────
const coordOf = p => p + 1;
const synPair = (x, z) => { let sx = 0, sz = 0;
  for (let p = 0; p < 7; p++) { if (x & (1 << p)) sx ^= coordOf(p);
    if (z & (1 << p)) sz ^= coordOf(p); } return [sx, sz]; };
const DATA_POS = [2, 4, 5, 6];
const encode = nibble => {
  let xw = 0;
  DATA_POS.forEach((p, i) => { if (nibble & (1 << i)) xw |= 1 << p; });
  const [s] = synPair(xw, 0);
  for (let i = 0; i < 3; i++) if (s & (1 << i)) xw |= 1 << ((1 << i) - 1);
  return xw; };
const decode = w => { const [s] = synPair(w, 0);
  return s === 0 ? w : w ^ (1 << (s - 1)); };
const read = w => DATA_POS.reduce((d, p, i) => d | ((w >> p & 1) << i), 0);
const syndrome = w => synPair(w, 0)[0];

// ── the channel: iid flips + injected line-corruptions ───────────
const LINES = [[0,1,2],[0,3,4],[0,5,6],[1,3,5],[1,4,6],[2,3,6],[2,4,5]];
const lineMask = () => {
  const L = LINES[Math.floor(Math.random()*7)];
  return (1<<L[0])|(1<<L[1])|(1<<L[2]);
};
// the source: a mostly-held reading (the sensor-like stream) with
// occasional genuine transitions
const sourceNibble = (i) => {
  const seg = Math.floor(i / 97);                   // long holds
  return [0x5, 0x5, 0xA, 0xA, 0x5, 0x3, 0x3, 0xF][seg % 8] ?? 0x5;
};
// run the stream through the channel; census watches decode-side
function runStream(n, iidP, injectRate, census) {
  let injected = 0, silentArrivals = 0, observed = 0;
  for (let i = 0; i < n; i++) {
    let w = encode(sourceNibble(i));
    // iid corruption
    for (let p = 0; p < 7; p++) if (Math.random() < iidP) w ^= 1 << p;
    // injected line-corruption (the blind part)
    if (Math.random() < injectRate) { w ^= lineMask(); injected++; }
    const s = syndrome(w);
    const fixed = decode(w);
    const nib = read(fixed);
    census.observe(w, s, nib);
    if (s === 0 && fixed !== encode(sourceNibble(i))) silentArrivals++;
    observed++;
  }
  return { injected, silentArrivals, observed };
}

console.log('\n══ CS1 — the blind is measured, both instruments ══');
{
  // (a) the tail measures the channel's INTRINSIC silent rate:
  //     iid-only stream at p=0.12 → N·P(codeword-error) silent arrivals
  const census = createSenseCensus({ window: 5000 });
  const N = 5000, P = 0.12;
  const r = runStream(N, P, 0, census);
  const v = census.interval();
  const expectedSilent = N * (7*Math.pow(P,3)*Math.pow(1-P,4)
    + 7*Math.pow(P,4)*Math.pow(1-P,3) + Math.pow(P,7));
  console.log(`   iid channel p=0.12: true silents ${r.silentArrivals} · model-expected ${expectedSilent.toFixed(0)} · tail silentEst=${v.silentEst.toFixed(0)} (p̂=${v.pHat.toFixed(3)})`);
  const tailOK = Math.abs(v.silentEst - r.silentArrivals) < Math.max(20, expectedSilent * 0.5);
  // (b) THE MEASURED BOUND: injected line-corruptions are partition-
  //     invariant — the tail cannot see them; the delta census can
  const census2 = createSenseCensus({ window: 5000 });
  const r2 = runStream(N, 0.02, 0.04, census2);
  const v2 = census2.interval();
  const expectSilent2 = r2.injected * Math.pow(1-0.02, 7);
  const injRec = v2.injectionEst / Math.max(1, expectSilent2);
  console.log(`   injected ${r2.injected} → true silent ${r2.silentArrivals}: tail sees ${v2.silentEst.toFixed(0)} (partition-invariant — bound measured) · DELTA census injectionEst=${v2.injectionEst.toFixed(0)} (${(injRec*100).toFixed(0)}% recovery)`);
  check('CS1 — the tail measures intrinsic blindness; injected silents are tail-invisible but delta-census-counted',
    tailOK && v2.silentEst < 30 && injRec > 0.5 && injRec < 1.6);
}

console.log('\n══ CS2 — the fingerprints fire: structured excess on the seven masks ══');
{
  const census = createSenseCensus({ window: 3000 });
  const N = 3000, P = 0.02, INJ = 0.10;        // heavy burst
  const r = runStream(N, P, INJ, census);
  const v = census.interval();
  // the seven masks are 7 of 15 nonzero nibbles — uniform share ≈ 47%
  const uniformShare = 7/15;
  const concentrated = v.maskShare > uniformShare * 1.4;
  console.log(`   burst of ${r.injected} injected: mask-share of nonzero deltas = ${(v.maskShare*100).toFixed(0)}% vs uniform ${(uniformShare*100).toFixed(0)}% — excess ${(v.lineExcess*100).toFixed(0)}pts`);
  check('CS2 — the delta excess is structured: concentrated on the seven line-masks, not spread',
    concentrated);
}

console.log('\n══ CS3 — clean-channel honesty: the false-positive floor ══');
{
  const census = createSenseCensus({ window: 5000 });
  const N = 5000, P = 0.005;                    // quiet channel, no injections
  const r = runStream(N, P, 0, census);
  const v = census.interval();
  console.log(`   quiet stream (p=0.005, no injections): silentEst=${v.silentEst.toFixed(1)} lineExcess=${v.lineExcess.toFixed(3)} suspectOpens=${v.suspectOpens} — true silents were ${r.silentArrivals}`);
  check('CS3 — the witness does not cry wolf on healthy traffic: silent verdict ≈ 0',
    v.silentEst < N * 0.01 && v.suspectOpens < 20);
}

console.log('\n══ CS4 — the want counts its blindness ══');
{
  const drive = createPassionDrive();
  const census = createSenseCensus({ window: 4000 });
  runStream(4000, 0.02, 0.05, census);
  const v = census.interval();
  const before = drive.passion;
  for (const s of census.drainSuspects())
    for (let i = 0; i < s; i++) drive.feed({ closes: false });
  const fed = drive.passion - before;
  console.log(`   suspects (tail ${v.silentEst.toFixed(0)} + injected ${v.injectionEst.toFixed(0)}) = ${v.suspectOpens} → opens grew by ${fed} — the want counts what the organ knows it missed`);
  check('CS4 — suspected silents feed opens: hunger reflects the blindness, not just the seen',
    fed > 0n && fed === BigInt(v.suspectOpens));
}

console.log('\n══ CS5 — the bound held + custody ══');
{
  const census = createSenseCensus({ window: 1000 });
  // structural: no per-word accusation surface exists
  const noAccuse = typeof census.accuse === 'undefined'
    && typeof census.which === 'undefined'
    && typeof census.flagged === 'undefined';
  runStream(1000, 0.02, 0.03, census);
  const v = census.interval();
  // interval verdicts digest for custody — the report is a record, not an oracle
  const digests = [bigsha(Buffer.from(JSON.stringify({
    silentEst: Math.round(v.silentEst), injectionEst: Math.round(v.injectionEst), pHat: +v.pHat.toFixed(5),
    lineExcess: +v.lineExcess.toFixed(5), maskShare: +v.maskShare.toFixed(5),
  }))).digest.slice(0, 32)];
  console.log(`   per-word accusation API: ${noAccuse ? 'absent (the bound holds by construction)' : 'PRESENT — violation'}`);
  console.log(`   interval verdict digests: ${digests[0]} — custody-grade`);
  check('CS5 — the witness reports counts, never identities: no accusation API; verdicts digest for custody',
    noAccuse && digests.length === 1);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
