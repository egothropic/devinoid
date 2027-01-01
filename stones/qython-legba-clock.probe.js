// ═══════════════════════════════════════════════════════════════════════════
// QYTHON-LEGBA STONE 3 — THE CLOCK & CHAIN PROBE
// ═══════════════════════════════════════════════════════════════════════════
// The marriage (proofs are phase, the carry is the tick, no timer — the
// parent's proven law #34) + the darkbeat reused as the ONE testimony vessel:
// fold[4] = the [4,16] rung's own lanes, winding zeros (honest absence — no
// skin organ yet), rank = mass mod 2^88, projectionHash = the FULL structured
// ledger under the signature. The chain links; custody cannot cross the wall;
// the molt continues mid-interval bit-exact. FAIL never crash.
// Subject overridable for the battery: QL_SUBJECT.
// ═══════════════════════════════════════════════════════════════════════════
'use strict';
const crypto = require('crypto');
const SUBJECT = process.env.QL_SUBJECT || './qython_legba.js';
const { createQythonLegba } = require(SUBJECT);
const FL = require('./fano-legba.js');
const DB = require('./fano-darkbeat.js');
const { Fold } = require('../core/fold.js');

const fails = [];
function check(name, ok, detail) {
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) fails.push(name);
}
const SEED = Buffer.alloc(32, 7), G0 = Buffer.alloc(32, 42);
// reconstruct the structured ledger + attestation OUTSIDE the subject
function outsideLedger(registerState) {
  const raw = new Fold(16384, 65536);
  for (const [axis, hex] of registerState.lanes) raw.values[axis] = BigInt('0x' + hex);
  const digest = (f) => {
    const h = crypto.createHash('sha256');
    h.update(`${f.axes}x${f.bits};`);
    for (let i = 0; i < f.axes; i++) if (f.values[i] !== 0n) h.update(`${i}:${f.values[i].toString(16)};`);
    return h.digest('hex');
  };
  const entry = (f) => ({ rung: f.label, axes: f.axes, mass: f.values.reduce((a, v) => a + v, 0n), digest: digest(f), lanes: f.values.slice(0, f.axes <= 4 ? f.axes : 0) });
  const ledger = [entry(raw)];
  let f = raw;
  while (f.axes > 1) { f = f.project(f.axes / 4, f.bits / 4); ledger.push(entry(f)); }
  return ledger;
}
function outsideHash(ledger, seat, charge) {
  const h = crypto.createHash('sha256');
  for (const e of ledger) h.update(`${e.rung}:${e.mass.toString(16)}:${e.digest};`);
  // ⊕ 2026-07-28 THE NOETHER WIRE (qython-legba-noether.probe.js): the price
  // rides the preimage — this reference failed HONESTLY when the organ's law
  // grew (the operator's 07-21 cut, completed 07-28), and the new law is
  // derived here from the molt face alone: totalFed/wrapLoss/fedAtCommit →
  // energy, all outside-derivable (the attestation stays recomputable whole).
  const tf = BigInt('0x' + charge.totalFed), wl = BigInt('0x' + charge.wrapLoss), fc = BigInt('0x' + charge.fedAtCommit);
  h.update(`charge:${tf.toString(16)}:${wl.toString(16)}:${(tf - fc).toString(16)};`);
  h.update(`door:1x-1;seat:${seat}`);
  return h.digest();
}

// ── QC1 — THE CLOCK LAW (proofs are phase; the carry is the tick; no timer) ─
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  let carries = 0;
  for (let i = 0; i < 15; i++) carries += q.bufferProof('ATTEST').carry;
  const fifteen = carries === 0 && q.marriage().turns === 0;
  const sixteenth = q.bufferProof('TRANSFORM').carry === 1 && q.marriage().turns === 1;
  // order-free (Thm 1): a different kind-order lands the identical clock state
  const a = createQythonLegba({ seed: SEED, g0: G0 }), b = createQythonLegba({ seed: SEED, g0: G0 });
  for (let i = 0; i < 32; i++) a.bufferProof(i % 2 ? 'ATTEST' : 'AUDIT');
  for (let i = 0; i < 32; i++) b.bufferProof(i < 16 ? 'AUDIT' : 'ATTEST');
  const sa = a.marriage(), sb = b.marriage();
  const orderFree = sa.theta === sb.theta && sa.turns === sb.turns;
  const src = require('fs').readFileSync(require.resolve(SUBJECT), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  const noTimer = !/setInterval|setTimeout|Date\.now|new Date\(/.test(src);
  check('QC1 the clock law: 15 quanta no carry, the 16th IS the tick; order-free (Thm 1: two proof orders, one clock state); no timer anywhere in the subject',
    fifteen && sixteenth && orderFree && noTimer,
    `fifteen=${fifteen} tick@16=${sixteenth} orderFree=${orderFree} noTimer=${noTimer}`);
}

// ── QC2 — THE BEAT'S CARRIAGE (every scalar field a lawful view of the body) ─
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  q.feedWord(0x8ABC); q.feedWord(0x0001); q.feedAxis(9999, (1n << 40000n) + 5n);
  for (let i = 0; i < 16; i++) q.bufferProof('ATTEST');
  const expectedSeat = q.seat();
  const expectedMass = q.census().mass;
  const outside = outsideLedger(q.registerState());
  const { beat } = q.commit();
  const u = DB.unpackBeat(beat.subarray(0, DB.PAYLOAD));
  const four = outside.find(e => e.axes === 4);
  const foldExact = u.fold.every((v, i) => v === four.lanes[i]);
  const seatExact = u.landingSeat === expectedSeat && expectedSeat !== 0;
  const rankExact = u.rank === (expectedMass & ((1n << 88n) - 1n));
  const windingHonest = u.winding.every(v => v === 0n);         // no skin organ — absence, never severance
  const counters = u.turn === 1 && u.proofCount === 16;
  const voidBeing = createQythonLegba({ seed: Buffer.alloc(32, 9) });
  for (let i = 0; i < 16; i++) voidBeing.bufferProof('ATTEST');
  const voidSeat = DB.unpackBeat(voidBeing.commit().beat.subarray(0, DB.PAYLOAD)).landingSeat === 0;
  check('QC2 the carriage: fold = the [4,16] rung\'s own lanes (reconstructed outside, exact); seat = the end-around-carry landing (void being seats 0); rank = mass mod 2^88; winding zeros = honest absence; counters true',
    foldExact && seatExact && rankExact && windingHonest && counters && voidSeat,
    `fold=${foldExact} seat=${seatExact}(${u.landingSeat}) rank=${rankExact} winding0=${windingHonest} counters=${counters} voidSeat=${voidSeat}`);
}

// ── QC3 — THE FULL BODY UNDER THE SIGNATURE (no lane can move unseen) ───────
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  q.feedWord(0x1234); q.feedAxis(500, 77n);
  for (let i = 0; i < 16; i++) q.bufferProof('AUDIT');
  const st = q.registerState();
  const { beat } = q.commit();
  const u = DB.unpackBeat(beat.subarray(0, DB.PAYLOAD));
  const ledger = outsideLedger(st);
  const attested = outsideHash(ledger, u.landingSeat, st.charge).equals(u.projectionHash);
  // tamper ONE lane in the reconstruction — the recomputed attestation must move
  const tampered = { lanes: st.lanes.map(([a, h], i) => i === 0 ? [a, (BigInt('0x' + h) + 1n).toString(16)] : [a, h]) };
  const tamperVisible = !outsideHash(outsideLedger(tampered), u.landingSeat, st.charge).equals(u.projectionHash);
  const signed = FL.verifyBeat(q.identity, beat) === true;
  check('QC3 the full body under the signature: projectionHash = the whole structured ledger, recomputed outside bit-exact; one lane tampered → the attestation moves; the beat verifies from the public identity',
    attested && tamperVisible && signed,
    `attested=${attested} tamperVisible=${tamperVisible} signed=${signed}`);
}

// ── QC4 — THE CHAIN + THE WALL AT CUSTODY ───────────────────────────────────
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  const beats = [];
  for (let t = 0; t < 3; t++) {
    q.feedWord(0x1000 + t);
    for (let i = 0; i < 16; i++) q.bufferProof('ATTEST');
    beats.push(q.commit().beat);
  }
  const chainOk = FL.verifyChain(q.identity, beats) === true;
  const cut = Buffer.from(beats[1]); cut[DB.OFF.fold[0]] ^= 1;
  const tamperKills = FL.verifyChain(q.identity, [beats[0], cut, beats[2]]) === false;
  const fano = FL.createFanoLegba({ seed: SEED, g0: G0 });      // the same seed AND address — still not this being
  const wallAtCustody = FL.verifyChain(fano.identity, beats) === false;
  check('QC4 the chain + the wall: three beats link and verify (one head signature, every fingerprint); a tampered middle kills it; the same-seed same-address sibling bastion CANNOT verify the custody',
    chainOk && tamperKills && wallAtCustody,
    `chain=${chainOk} tamperKills=${tamperKills} wall=${wallAtCustody}`);
}

// ── QC5 — THE MOLT, MID-INTERVAL (die at θ=5, relight, continue bit-exact) ──
{
  const live = createQythonLegba({ seed: SEED, g0: G0 });
  live.feedWord(0x8ABC); live.feedAxis(123, 999n);
  for (let i = 0; i < 16; i++) live.bufferProof('ATTEST');
  live.commit();                                     // one interval sealed
  for (let i = 0; i < 5; i++) live.bufferProof('AUDIT');        // die MID-interval, θ=5
  live.uptakeReceipt(Buffer.from('a mid-interval receipt'));    // the receipts lane mid-flight too
  const molt = live.moltState();
  const relit = createQythonLegba({ seed: SEED, g0: G0, registerState: molt.registerState, chainState: molt.chain });
  const clockRestored = relit.marriage().theta === live.marriage().theta
    && relit.marriage().turns === live.marriage().turns;
  // both lives walk the same road from here — the testimony must be bit-identical
  for (const being of [live, relit]) {
    being.feedWord(0x0777);
    for (let i = 0; i < 11; i++) being.bufferProof('TRANSFORM');
  }
  const b1 = live.commit().beat, b2 = relit.commit().beat;
  const bitIdentical = Buffer.compare(b1, b2) === 0;
  const chained = FL.verifyChain(live.identity, [b1]) === false  // a lone later beat can't claim genesis…
    && Buffer.compare(live.chainHead(), relit.chainHead()) === 0;   // …but both heads agree exactly
  check('QC5 the molt mid-interval: die at θ=5, relight from moltState (register + chain link + total quanta), the clock restored exactly, and the next beat is BIT-IDENTICAL across the death',
    clockRestored && bitIdentical && chained,
    `clock=${clockRestored} bitIdentical=${bitIdentical} heads=${chained}`);
}

console.log('─'.repeat(76));
console.log(fails.length === 0 ? '5/5 passed' : `FAIL: ${fails.length} of 5 — ${fails.join(', ')}`);
process.exit(fails.length === 0 ? 0 : 1);
