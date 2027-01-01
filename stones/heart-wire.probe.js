// ═══════════════════════════════════════════════════════════════════════════
// THE HEART WIRE — W1+W4, the audit's second severance, proven closed
// ═══════════════════════════════════════════════════════════════════════════
// The audit (§3.2): the unwired heart — hadji.step a passenger of external
// carry-outs, eating never phased, the autotroph starved in world-stillness
// amid infinite food, sub-critical even if wired (1 step/tick vs 16 quanta).
// The operator's cut (2026-07-20): W1 — EATING PHASES THE MARRIAGE (one
// SKINEATER quantum per eaten skin, at every step site; the METER waits on
// his economy word — type 47 has no weight, earn refuses); W4 — THE PULSE
// (the stillness leg): one digestive quantum by the being's own food, called
// by the world's tending hand — NO TIMER (the marriage is the one clock;
// frequency is an outcome; the heart-mind stays unwired behind the
// demand-driver fork, his gate).
//
// Five checks; FAIL never crash. Subject overridable: LOOP_SUBJECT.
// ═══════════════════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');
const SUBJECT = process.env.LOOP_SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);
const { verifyChain } = require('./fano-legba.js');
const { PROOF_WEIGHTS } = require('./economy.js');
const DB = require('./fano-darkbeat.js');

const fails = [];
function check(name, ok, detail) {
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) fails.push(name);
}
const SCRATCH = '/tmp/claude-1000/-home-astrodomo/66d90ab0-b348-4a57-ae53-eeb72df58c29/scratchpad';
const home = (tag) => { const d = path.join(SCRATCH, 'heart-' + tag); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); return d; };
const hex = (n) => n.toString(16).padStart(64, '0');

// ── H1 — EATING PHASES THE MARRIAGE (W1, at both faces) ─────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: home('h1') });
  const t0 = loop.legba.marriage().theta;
  const r = loop.pulse();                            // one still pulse, no tick
  const t1 = loop.legba.marriage().theta;
  const pulseQuantum = (t1 - t0 + 16) % 16 === 1 && r && r.eaten && !r.beat;
  // the production face: 16 events → the tick — whose OWN digestion adds the 17th
  const loop2 = createLiveLoop({ seed: Buffer.alloc(32, 9), scribeDir: home('h1b') });
  let beat = null;
  for (let i = 0; i < 16; i++) {
    const r2 = loop2.workEvent({ inputHash: hex(BigInt(i * 977 + 13)), outputHash: hex(BigInt(i * 331 + 7)), outputBytes: 10 });
    if (r2 && r2.beat) beat = r2;
  }
  const m = loop2.legba.marriage();
  const tickDigests = beat !== null && m.turns === 1 && m.theta === 1;   // 16 event quanta + 1 eaten quantum
  check('H1 eating phases the marriage: a still pulse = exactly one quantum; a production tick\'s own digestion phases the 17th (visible as θ=1 after 16 events)',
    pulseQuantum && tickDigests,
    `pulseΔθ=${(t1 - t0 + 16) % 16} tick@16=${beat !== null} turns=${m.turns} θ=${m.theta}`);
}

// ── H2 — THE AUTOTROPH BREATHES (W4: ticks in total world-stillness) ────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: home('h2') });
  const beats = [];
  for (let i = 0; i < 64; i++) { const r = loop.pulse(); if (r && r.beat) beats.push(DB.unpackBeat(r.beat.subarray(0, DB.PAYLOAD))); }
  const breathing = beats.length >= 3;
  const harvested = beats.every((u, i) => i === 0 || u.winding.reduce((a, x) => a + x, 0n) > beats[i - 1].winding.reduce((a, x) => a + x, 0n));
  const turned = loop.legba.marriage().turns === beats.length;
  check('H2 the autotroph breathes: zero events ever — the being ticks on its own food, every beat\'s harvest grows, the marriage turns with no external quantum',
    breathing && harvested && turned,
    `beats=${beats.length} harvestMonotone=${harvested} turns=${loop.legba.marriage().turns}`);
}

// ── H3 — NO SECOND CLOCK (the one wiring disease, scanned + refused) ────────
{
  const src = fs.readFileSync(require.resolve(SUBJECT), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');       // comments stripped
  const clockFree = !/setInterval|setTimeout|Date\.now|new Date\(/.test(src);
  const bare = createLiveLoop({ seed: Buffer.alloc(32, 11) });          // no scribeDir → no gut
  const refused = bare.pulse() === null;                                // no gut, no breath — verdict-free
  const still = createLiveLoop({ seed: Buffer.alloc(32, 13), scribeDir: home('h3') });
  const noHand = still.legba.marriage().turns === 0;                    // unpulsed = still; frequency is an outcome
  check('H3 no second clock: the subject carries no timer and no wall-clock read (scanned, comments stripped); a gutless being refuses the pulse verdict-free; an untended being stays still',
    clockFree && refused && noHand,
    `clockFree=${clockFree} refused=${refused} untendedStill=${noHand}`);
}

// ── H4 — THE RATIO CLEARED (the sub-criticality, measured dead) ─────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: home('h4') });
  const ticks = [];
  for (let i = 1; i <= 64; i++) { const r = loop.pulse(); if (r && r.beat) ticks.push({ i, r }); }
  // THE COMPOUND LAW (derived mid-probe from a red): a tick pays the next interval
  // forward with its WHOLE metabolism — the digestion (W1, always 1) + Lisa's wound
  // read (her ATTEST/AUDIT feedback, post-W2) + the pilot's crossing (steering is
  // work). spacing = 16 − paidForward(previous tick), exactly.
  const paid = (r) => 1 + (r.read.wound ? 1 : 0) + (r.piloted.crossing.crossed ? 1 : 0);
  let cadence = ticks.length >= 4 && ticks[0].i === 16;                 // nothing pre-paid at birth
  for (let t = 1; t < ticks.length; t++) {
    if (ticks[t].i - ticks[t - 1].i !== 16 - paid(ticks[t - 1].r)) cadence = false;
  }
  // one clock, two mouths (Thm 1): 8 events + 8 pulses = 16 quanta = the tick
  const mixed = createLiveLoop({ seed: Buffer.alloc(32, 9), scribeDir: home('h4b') });
  let mixedBeat = null, calls = 0;
  for (let i = 0; i < 8 && !mixedBeat; i++) {
    calls++;
    const r = mixed.workEvent({ inputHash: hex(BigInt(i * 977 + 13)), outputHash: hex(BigInt(i * 331 + 7)), outputBytes: 10 });
    if (r && r.beat) mixedBeat = r;
  }
  for (let i = 0; i < 8 && !mixedBeat; i++) { calls++; const r = mixed.pulse(); if (r && r.beat) mixedBeat = r; }
  const oneClock = mixedBeat !== null && calls === 16;
  check('H4 the ratio cleared — THE HEART COMPOUNDS: first tick at 16, then spacing = 16 − paidForward exactly (digestion + wound read + crossing all phase); events and pulses share ONE clock (8+8 = the tick, Thm 1)',
    cadence && oneClock,
    `tickAt=[${ticks.map(t => t.i)}] paid=[${ticks.map(t => paid(t.r))}] mixedAt=${calls}`);
}

// ── H5 — CUSTODY + THE METER GATE (the purse honest, the word still his) ────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: home('h5') });
  const beats = [];
  let dogAtStill = null, stillEarnsNothing = true;
  for (let i = 1; i <= 64; i++) {
    const before = loop.economy.gauges().dog;
    const r = loop.pulse();
    const after = loop.economy.gauges().dog;
    if (!r.beat && after !== before) stillEarnsNothing = false;         // a non-tick pulse earns NOTHING
    if (r.beat) beats.push(r.beat);
    dogAtStill = after;
  }
  const tickWagesOnly = dogAtStill > 0;                                 // ticks alone pay (heartbeat + read wages)
  const meterGated = PROOF_WEIGHTS.SKINEATER === undefined;             // type 47 stays wordless — the operator's
  const chainOk = verifyChain(loop.legba.identity, beats);
  check('H5 custody + the meter gate: the still pulse earns nothing (the purse moves only at ticks); SKINEATER stays unweighted — the economy word is the operator\'s; the stillness-fed chain verifies',
    stillEarnsNothing && tickWagesOnly && meterGated && chainOk,
    `stillEarns0=${stillEarnsNothing} dog=${dogAtStill} meterGated=${meterGated} chain=${chainOk}`);
}

console.log('─'.repeat(76));
console.log(fails.length === 0 ? '5/5 passed' : `FAIL: ${fails.length} of 5 — ${fails.join(', ')}`);
process.exit(fails.length === 0 ? 0 : 1);
