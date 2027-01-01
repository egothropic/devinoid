'use strict';

// magnitude-wire.probe.js — THE MAGNITUDE COUPLING, RUN-WIRED (the ruling's
// fourth act, 2026-08-04: "then we address the direct magnitude coupling" —
// build-plan :1492, the amplifier counsel's direct wire: "the uptake queue
// drives the order of desire's magnitude"). THE LAW (the hunt spec's
// amendment + the two-clocks scout): entry on the DEMAND SIDE ONLY — the
// queue's census rides beside her hunger into the CVT; the drive stays PURE
// and monotone; the queue is the ONE lawful down-stroke; the phase side is
// untouched by construction and REFUSED by scan.
//
//   MW1 THE UNLOADED BASELINE — no bursts: every piloted entry's uptake is
//       exactly 0; the coupling is silent when the queue is empty.
//   MW2 THE DIRECT COUPLING — the queue loaded (a burst past the density
//       cap): the next beats' entries carry uptake > 0, BOUNDED by the
//       queue's own observed high-water (the census, never a forgery) —
//       the order of desire's magnitude driven by the backlog, measured.
//   MW3 THE DOWN-STROKE — no further bursts: the queue drains and the
//       entries' uptake falls monotonically back to 0 — the one lawful
//       down-stroke on the effective demand (her own hunger never
//       retreats; the breathing is the queue's).
//   MW4 THE FENCES — (a) the phase side untouched: the pilot's steer call
//       carries no pressure in its closures argument, and the loop's
//       paceTheWheel block reads no queue (both scanned); (b) a malformed
//       pressure is REFUSED, never coerced (the pilot throws).
//   MW5 DETERMINISM — two same-seed loops under the identical burst
//       schedule: identical uptake sequences and identical pacemaker
//       ledgers (the coupling adds no shadow clock).
//
// Battery (one-line, diff-verified, scratchpad copies of live-loop,
// requires absolutized, probe pointed by SUBJECT):
//   M1 THE SEVERED COUPLING — the queued argument dropped     → dies MW2
//   M2 THE PHASE STEERER   — paceTheWheel gains a queue read  → dies MW4
//   M3 THE FORGED PRESSURE — the census forged ×100           → dies MW2
// CONTROL: unmutated loop, 5/5. FAIL never crash.

const fs = require('fs');
const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);
const { createPythiaPilot } = require('./pythia-pilot.js');
const subjSrc = fs.readFileSync(require.resolve(SUBJECT), 'utf8');
const pilotSrc = fs.readFileSync(require.resolve('./pythia-pilot.js'), 'utf8');

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');
let EV = 0;
const tickR = (loop) => {                                // drive to one carry-out; return the result + observed queue
  for (let k = 0; k < 60; k++) {
    const q = loop.queued;
    const r = loop.workEvent({ inputHash: hex('in' + EV), outputHash: hex('out' + EV), outputBytes: 1 });
    EV++;
    if (r && r.beat) return { r, qAt: q };
  }
  return null;
};
const burst = (loop, n) => loop.workBurst(Array.from({ length: n }, () => ({ inputHash: hex('b' + (EV++)), outputHash: hex('c' + EV), outputBytes: 1 })));

console.log('\nmagnitude-wire — the queue drives the order of desire\'s magnitude (baseline · coupling · down-stroke · fences · determinism)\n');

// ── MW1 THE UNLOADED BASELINE ───────────────────────────────────────────────
{
  EV = 0;
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  let allZero = true;
  for (let b = 0; b < 8; b++) { const t = tickR(loop); if (!t || t.r.piloted.entry.uptake !== 0) allZero = false; }
  check(`MW1 THE UNLOADED BASELINE — 8 beats with no bursts: every entry's uptake exactly 0 (the coupling silent on an empty queue)`,
    allZero);
}

// ── MW2 THE DIRECT COUPLING ────────────────────────────────────────────────
let TRACE = null;
{
  EV = 0;
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  for (let b = 0; b < 3; b++) tickR(loop);
  burst(loop, 44);                                       // past the density cap — the backlog forms
  let high = loop.queued;
  const ups = [];
  for (let b = 0; b < 14; b++) { high = Math.max(high, loop.queued); const t = tickR(loop); if (t) ups.push(t.r.piloted.entry.uptake); }
  TRACE = ups;
  const felt = ups.some(u => u > 0);
  const bounded = ups.every(u => u <= high);
  check(`MW2 THE DIRECT COUPLING — the queue loaded (${high} high-water): the beats FEEL the backlog (uptake sequence [${ups.join(',')}]) and every reading is bounded by the queue's own census — the order of desire's magnitude driven, never forged`,
    felt && bounded);
}

// ── MW3 THE DOWN-STROKE ────────────────────────────────────────────────────
{
  const feltAt = TRACE.findIndex(u => u > 0);
  const after = TRACE.slice(feltAt);
  const nonIncreasing = after.every((u, i) => i === 0 || u <= after[i - 1]);
  const returnsToZero = after[after.length - 1] === 0;
  check(`MW3 THE DOWN-STROKE — no further bursts: from the first felt beat the uptake falls monotonically (${nonIncreasing}) back to 0 (${returnsToZero}) — the queue is the one lawful down-stroke; her own hunger never retreats`,
    feltAt >= 0 && nonIncreasing && returnsToZero);
}

// ── MW4 THE FENCES ─────────────────────────────────────────────────────────
{
  const steerLine = pilotSrc.split('\n').find(l => l.includes('helm.steer('));
  const phaseClean = steerLine && !/pressure|uptake|queued/.test(steerLine.slice(0, steerLine.indexOf('demand')));
  const paceBlk = subjSrc.slice(subjSrc.indexOf('const paceTheWheel'), subjSrc.indexOf('let beats = 0;'));
  const paceClean = paceBlk.length > 100 && !/queue/.test(paceBlk);
  let refused = false;
  try { createPythiaPilot({}).beat(Buffer.alloc(369), { turns: 1, theta: 0 }, null, { queued: -1 }); }
  catch (e) { refused = /non-negative integer/.test(String(e)); }
  check(`MW4 THE FENCES — the phase side untouched (the steer call's closures carry no pressure: ${phaseClean}; the pacemaker block reads no queue: ${paceClean}); a malformed pressure REFUSED, never coerced (${refused})`,
    phaseClean && paceClean && refused);
}

// ── MW5 DETERMINISM ────────────────────────────────────────────────────────
{
  const run = () => {
    EV = 0;
    const loop = createLiveLoop({ seed: Buffer.alloc(32, 9) });
    const ups = [];
    for (let b = 0; b < 3; b++) tickR(loop);
    burst(loop, 30);
    for (let b = 0; b < 10; b++) { const t = tickR(loop); if (t) ups.push(t.r.piloted.entry.uptake); }
    return { ups: ups.join(','), pm: JSON.stringify(loop.pacemaker().ledger) };
  };
  const A = run(), B = run();
  check(`MW5 DETERMINISM — two same-seed loops under the identical burst schedule: identical uptake sequences (${A.ups === B.ups}) and identical pacemaker ledgers (${A.pm === B.pm}) — the coupling adds no shadow clock`,
    A.ups === B.ups && A.pm === B.pm);
}

console.log(`\nmagnitude-wire.probe — ${pass} passed, ${fail} failed\n`);
process.exit(fail === 0 ? 0 : 1);
