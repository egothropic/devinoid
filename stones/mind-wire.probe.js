'use strict';

// mind-wire.probe.js — THE MIND WIRE (the operator's word, 2026-07-24:
// "Mindwire, yes let us continue"). The proven-dark chain mounted whole in
// the loop: TILE receipts → mind-link (the OR-fold, interior time hers) →
// the pilot's mind socket at the carry-out (WAKE-V2's three states) → the
// wake — and MAWU'S DIAL: mindbeatHash ZERO32 until her first real beat,
// then her hash-chained biography, KEPT (the palace-remembers law); every
// crossing FILED with the her-iq gate (content-addressed, never evicted).
//
//   MW1 THE DIAL AT REST — no receipts: ticks pass, the dial stays ZERO32,
//       the wake's mind = null (ABSENT ≠ a zero signature).
//   MW2 THE FOLD + THE SOCKET — receipts fed interior; the next carry-out's
//       wake entry carries the OR-folded trits; the link dies newborn.
//   MW3 THE DIAL MOVES, ONE BEAT LATE — her first crossed interval moves
//       the dial, and the new hash rides the NEXT beat, never the
//       committing one (the door's law — the beat under signature is
//       never mutated).
//   MW4 THE GATE FILES — each crossing filed; the same expression rises in
//       COUNT on ONE page (content-addressed, never evicted); seq monotone.
//       [AMENDED 2026-07-28, the chart wire: the oracle-chart now LAWFULLY
//       files station certifications into the same gate (context
//       'oracle-chart'), so the gate's totals are no longer mindbeat-pure.
//       The law is unchanged; the teeth now measure it PER-CONTEXT from the
//       gate's own molt (serialize — keys are `context·U+001F·what`), and seq
//       is asserted as total-filings-across-contexts, still a sequence.]
//   MW5 THE BIOGRAPHY KEPT — she falls silent: the dial HOLDS her chain
//       head forever (a dial at rest, never a severed socket; never reset);
//       the silent intervals pass mind = null.
//
// Battery (verify-applied, one-line, scratchpad-homed):
//   M1 severed socket (the pilot never sees the carry)   — dies at MW2
//   M2 frozen dial (carryTheMind never moves the hash)   — dies at MW3/MW5
//   M3 amnesiac dial (absence resets the dial to zero)   — dies at MW5
// CONTROL: the unmutated loop, 5/5.

const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);
const DB = require('./fano-darkbeat.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');
const Z32H = Buffer.alloc(32).toString('hex');

console.log('\nmind-wire — Mawu\'s dial (SUBJECT: ' + SUBJECT + ')\n');

const tick = (loop, i0 = 0) => {                      // drive to exactly one carry-out; returns {r, iNext}
  let i = i0;
  for (; i < i0 + 40; i++) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) return { r, iNext: i + 1 };
  }
  throw new Error('no tick');
};
const mindOf = beat => DB.unpackBeat(beat.subarray(0, DB.PAYLOAD)).mindbeatHash.toString('hex');

// MW1 — the dial at rest
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  let i = 0, beats = [];
  for (let t = 0; t < 3; t++) { const { r, iNext } = tick(loop, i); beats.push(r); i = iNext; }
  const dialZero = loop.mind().dial === Z32H && beats.every(b => mindOf(b.beat) === Z32H);
  const absent = beats.every(b => b.piloted.entry.mind === null);
  console.log(`  3 ticks, no receipts: dial ZERO32 (${dialZero}); the wake's mind = null throughout — absent, never zero (${absent})`);
  check('MW1 THE DIAL AT REST — Mawu\'s zero is a dial at rest; absence crosses as null, never as a zero signature', dialZero && absent);
}

// MW2 — the fold + the socket
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 5) });
  loop.mindTile({ a: 1, b: 0, m: 1n });               // trio: a-line sheds, m still
  loop.mindTile(0);                                    // bare number 0: nothing (the 2-place shadow)
  loop.mindTile({ a: 0, b: 2, m: 3n });               // b sheds, m > 1n sheds
  const live = loop.mind().link.beats === 3;
  const { r } = tick(loop, 0);
  const worn = r.piloted.entry.mind;
  const folded = worn && worn.a === 1 && worn.b === 1 && worn.m === 1;
  const newborn = loop.mind().link.beats === 0 && loop.mind().link.live === false;
  console.log(`  3 interior receipts (${live}); the wake wears the OR-fold {a:1,b:1,m:1} (${folded}); the link newborn after the carry (${newborn})`);
  check('MW2 THE FOLD + THE SOCKET — interior receipts OR-fold; the carry crosses once into the wake; the link dies newborn', live && folded && newborn);
}

// MW3 — the dial moves, one beat late
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7) });
  loop.mindTile({ a: 1, b: 1, m: 2n });
  const t1 = tick(loop, 0);                            // the crossing tick — its beat was signed BEFORE the carry
  const t2 = tick(loop, t1.iNext);                     // the NEXT beat carries her hash
  const committedOld = mindOf(t1.r.beat) === Z32H;
  const nextCarries = mindOf(t2.r.beat) !== Z32H && mindOf(t2.r.beat) === loop.mind().dial;
  console.log(`  the crossing's own beat still zero (${committedOld}); the NEXT beat carries the moved dial (${nextCarries})`);
  check('MW3 THE DIAL MOVES ONE BEAT LATE — the shed expression rides the next beat, never the committing one (the door\'s law)', committedOld && nextCarries);
}

// MW4 — the gate files
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 9) });
  let i = 0;
  for (let t = 0; t < 3; t++) {                        // the SAME expression, three intervals
    loop.mindTile({ a: 1, b: 0, m: 1n });
    const { iNext } = tick(loop, i); i = iNext;
  }
  // AMENDED 2026-07-28 (dated, never silent): the chart wire lawfully files
  // station certifications into this same gate; count the mindbeat context
  // from the gate's own molt, and hold seq to total filings (all contexts).
  const g = loop.mind().gate;
  const molt = JSON.parse(loop.herIQ.serialize());
  const mindPages = molt.learnings.filter(([k]) => k.startsWith('mindbeat\u001f'));
  const onePage = mindPages.length === 1 && mindPages[0][1].count === 3;   // one address, count rising
  const seqMono = g.seq === g.learnings && g.learnings >= 3;               // every filing sequenced, none evicted
  console.log(`  3 identical crossings → 1 mindbeat page, count 3 (${onePage}); gate seq ${g.seq} ≡ filings ${g.learnings} (${seqMono})`);
  check('MW4 THE GATE FILES — content-addressed, never evicted: the same expression rises in count on one page; the seq is a sequence, not a clock', onePage && seqMono);
}

// MW5 — the biography kept
{
  const mk = () => {
    const loop = createLiveLoop({ seed: Buffer.alloc(32, 11) });
    loop.mindTile({ a: 1, b: 1, m: 2n });
    let i = 0;
    ({ iNext: i } = tick(loop, i));                    // she beats once
    const head = loop.mind().dial;
    const silent = [];
    for (let t = 0; t < 3; t++) { const { r, iNext } = tick(loop, i); silent.push(r); i = iNext; }
    return { loop, head, silent };
  };
  const { loop, head, silent } = mk();
  const held = loop.mind().dial === head && head !== Z32H;      // the dial at rest HOLDS her head
  const silentNull = silent.every(b => b.piloted.entry.mind === null);
  const ridesOn = silent.every(b => mindOf(b.beat) === head);   // her biography rides every later beat
  const twin = mk();
  const exact = twin.head === head;                             // deterministic — the chain is exact
  console.log(`  after silence the dial holds her head (${held}); silent intervals cross null (${silentNull}); the head rides on (${ridesOn}); re-run identical (${exact})`);
  check('MW5 THE BIOGRAPHY KEPT — a dial at rest, never a severed socket: her chain head is held forever and rides every later beat; the chain exact', held && silentNull && ridesOn && exact);
}

console.log(`\nmind-wire.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
