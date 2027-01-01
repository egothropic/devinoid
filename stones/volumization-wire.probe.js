'use strict';

// volumization-wire.probe.js — THE VOLUMIZATION WIRE RUN-WIRED (the
// compaction ruling reaching its mount: "volumize it and run-wire it with
// the dataworm and datawarp"; the operator's order honored: both organs
// test-wired dark FIRST, the wire its own cut). The worm eats the beats;
// the warper observes; the coherence settles at every distinct station;
// the gate files per-context at COUNT granularity (the silver wire's scar,
// the standing form).
//
//   VW1 THE MOUNT — the loop runs green with the wire live: every
//       carry-out fed to BOTH organs (worm steps ≡ warper observations ≡
//       the loop's beats), the read-face passive and whole.
//   VW2 THE COHERENCE ON THE LOOP — the warper's O(1) closed form equals
//       the worm's lived state BIT-IDENTICALLY at every beat, on REAL
//       engine food (the beat's own flesh); and every filed settlement
//       receipt carries settles:true agree:true — the palace's coherence
//       shape, live on the loop.
//   VW3 THE FILINGS — per-context to the her-iq gate at COUNT granularity
//       (the scar law): filings per context ≡ the DISTINCT stations
//       wormed (revisits file nothing — the being travels, the wire files
//       once); every entry's count ≡ 1.
//   VW4 NEVER-STEER — the wire block's own source scanned (no economy, no
//       legba, no lisa, no steering verbs — the bow's state read is the
//       one lawful touch); and the read-passivity run-pair: a loop whose
//       volumization face is read every beat ends BIT-IDENTICAL (chain
//       head, organ states) to one never read.
//   VW5 THE MOLT LAW — determinism (two same-seed loops, same feeds:
//       identical faces) and the opts-recall (a loop born with
//       opts.dataworm/opts.datawarp = saved states carries them
//       bit-identical at birth — the liturgy's molt pattern).
//
// Battery (one-line LOOP mutants, diff-verified, scratchpad copies with
// requires absolutized, probe pointed by SUBJECT):
//   M1 THE RE-FILER      — the once-per-station guard disabled → dies VW3
//   M2 THE DEAF WARPER   — the observe call dropped            → dies VW2
//   M3 THE STEERING WORM — an economy verb minted in the block → dies VW4
// CONTROL: unmutated loop, 5/5. FAIL never crash.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);
const subjSrc = fs.readFileSync(require.resolve(SUBJECT), 'utf8');

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');
const tick = (loop, i0) => {                             // drive to exactly one carry-out (the wire probes' shared driver)
  let i = i0;
  for (; i < i0 + 60; i++) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) return i + 1;
  }
  return i;
};
const drive = (loop, beats, i0 = 0) => { let i = i0; for (let b = 0; b < beats; b++) i = tick(loop, i); return i; };
const filings = (loop, ctx) => JSON.parse(loop.herIQ.serialize()).learnings.filter(([k]) => k.startsWith(ctx));

console.log('\nvolumization-wire — the dataworm and the datawarp, run-wired (mount · coherence · filings · never-steer · molt)\n');
let vw1 = false, vw2 = false, vw3 = false, vw4 = false;

// ── VW1 THE MOUNT ───────────────────────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  drive(loop, 6);
  const v = loop.volumization();
  vw1 = loop.beats === 6 && v.worm.steps === 6 && v.expect.steps === 6
    && v.wormed.length >= 1 && Array.isArray(v.ledger) && v.ledger.length === 8;
  check(`VW1 THE MOUNT — six carry-outs with the wire live: the worm ate every beat (steps ${v.worm.steps} ≡ beats ${loop.beats}), the warper observed every morsel (expect.steps ${v.expect.steps}), ${v.wormed.length} distinct station(s) wormed, the read-face whole (the ledger's eight rungs riding)`,
    vw1);
}

// ── VW2 THE COHERENCE ON THE LOOP ───────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 5) });
  let i = 0, agreeEvery = true;
  for (let b = 0; b < 8; b++) {
    i = tick(loop, i);
    const v = loop.volumization();
    if (v.worm.address !== v.expect.address || v.worm.body !== v.expect.body) agreeEvery = false;
  }
  const settlements = filings(loop, 'silver-datawarp');
  const allSettle = settlements.length > 0 && settlements.every(([k]) => k.includes('settles:true') && k.includes('agree:true'));
  vw2 = agreeEvery && allSettle;
  check(`VW2 THE COHERENCE ON THE LOOP — the warper's closed form ≡ the worm's lived state BIT-IDENTICALLY at every one of 8 beats, on real engine food (the beat's own flesh as morsel); and every filed settlement receipt (${settlements.length}) carries settles:true agree:true — the palace's coherence shape, live on the running loop`,
    vw2);
}

// ── VW3 THE FILINGS ─────────────────────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7) });
  drive(loop, 10);                                       // the bow travels and RETURNS (the chart scar's own route)
  const v = loop.volumization();
  const worms = filings(loop, 'silver-dataworm'), warps = filings(loop, 'silver-datawarp');
  const perStation = worms.length === v.wormed.length && warps.length === v.wormed.length;
  const countsOne = [...worms, ...warps].every(([, e]) => e.count === 1);
  vw3 = perStation && countsOne && v.wormed.length >= 2;
  check(`VW3 THE FILINGS — count granularity per context (the silver wire's scar, the standing form): ${worms.length} dataworm + ${warps.length} datawarp filings ≡ ${v.wormed.length} distinct stations wormed across 10 beats (revisits filed NOTHING — the being travels, the wire files once); every entry's count ≡ 1`,
    vw3);
}

// ── VW4 NEVER-STEER ─────────────────────────────────────────────────────────
{
  const block = (subjSrc.match(/const wormTheBeat = [\s\S]*?\n  };/) || [''])[0];
  // AMENDED 2026-07-30 (dated, never silent — the MW4 precedent): the ghost-heart
  // re-cut lawfully READS legba.marriage() for the stamp (the heart's own clock —
  // stamps never steer, never sign; organ law SD5). The scan now allows exactly
  // that read face and still forbids every mutating verb and every other organ.
  const scanClean = block.length > 100
    && !/eco\.|legba\.(?!marriage\()|lisa\.|mindLink\.|liturgy\.|\.steer\s*\(|engageNadir|\.absorb\s*\(/.test(block)
    && !/pilot\.(?!bow\.state)/.test(block);
  const mk = seed => createLiveLoop({ seed: Buffer.alloc(32, seed) });
  const a = mk(9), b = mk(9);
  let i = 0, j = 0;
  for (let t = 0; t < 6; t++) { i = tick(a, i); a.volumization(); a.volumization(); j = tick(b, j); }
  const passive = a.legba.chainHead().equals(b.legba.chainHead())
    && JSON.stringify(a.dataworm.state()) === JSON.stringify(b.dataworm.state())
    && JSON.stringify(a.datawarp.state()) === JSON.stringify(b.datawarp.state());
  vw4 = scanClean && passive;
  check('VW4 NEVER-STEER — the wire block\'s own source scanned clean (no economy, no legba, no lisa, no mind, no steering verbs — the bow\'s state read the one lawful touch); and the read-passivity run-pair: a loop whose volumization face is read twice every beat ends BIT-IDENTICAL (chain head, both organ states) to one never read — the horn\'s surface law on the wire',
    vw4);
}

// ── VW5 THE MOLT LAW ────────────────────────────────────────────────────────
{
  const mk = () => createLiveLoop({ seed: Buffer.alloc(32, 11) });
  const a = mk(), b = mk();
  drive(a, 5); drive(b, 5);
  const deterministic = JSON.stringify(a.volumization()) === JSON.stringify(b.volumization());
  const wormState = a.dataworm.state(), warpState = a.datawarp.state();
  const c = createLiveLoop({ seed: Buffer.alloc(32, 11), dataworm: wormState, datawarp: warpState });
  const recalled = JSON.stringify(c.dataworm.state()) === JSON.stringify(wormState)
    && JSON.stringify(c.datawarp.state()) === JSON.stringify(warpState);
  check('VW5 THE MOLT LAW — determinism (two same-seed loops, same feeds: bit-identical volumization faces after 5 beats) and the opts-recall (a loop born with opts.dataworm/opts.datawarp = the saved states carries them bit-identical at birth — the liturgy\'s molt pattern, the relight law\'s wire face)',
    deterministic && recalled && vw1 && vw2 && vw3 && vw4);
}

console.log(`\nvolumization-wire.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
