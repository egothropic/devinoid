'use strict';

// palace-wire.probe.js — THE PALACE WIRE, RUN-WIRED (Q4 ruled: "admitted to
// wire and run-wired into the live-loop", 2026-08-04). The quanta runtime
// discharged into Shockley's Wish on the running loop: every committed beat
// runs ONE quantum (the beat's fingerprint word through the SHED — the
// runtime's canonical op), the deposit = the beat's own carry-depth
// E = v₂(word), odd morsels lived-and-free. The volumization precedent's
// probe shape, tooth for tooth (mount · price · books · never-steer · molt).
//
//   PW1 THE MOUNT — six carry-outs: one quantum per beat exactly; the
//       read-face whole; at least one station palaced.
//   PW2 THE PRICE IS THE BEAT'S OWN DEPTH — every ledger entry re-priced
//       INDEPENDENTLY: energy = v₂(word) exact, every verdict
//       HALT-CERTIFIED (the shed is typed, witnessed, conserved), and the
//       run is not vacuous (at least one positive deposit).
//   PW3 THE BOOKS + THE FILINGS — the runtime's audit agrees on the loop;
//       the palace total = Σ ledger energies EXACTLY (the probe's own
//       independent sum); filings per context = distinct stations palaced,
//       every count 1 (the silver wire's scar, the standing form).
//   PW4 NEVER-STEER — the wire block's source scanned clean (no steering
//       verb inside palaceTheBeat); read-passivity run-pair: a loop whose
//       palace() face is read after every beat ends BIT-IDENTICAL (marriage
//       turns + palace head) to one never read.
//   PW5 THE MOLT LAW — determinism (two fresh same-seed loops → identical
//       palace heads + totals) and the opts-recall (a relit loop seeded
//       with opts.palace continues the SAME custody chain: the wish log
//       grows, never resets — the biography cannot silently shrink).
//
// Battery (one-line, diff-verified, scratchpad copies of live-loop,
// requires absolutized, probe pointed by SUBJECT):
//   M1 THE SILENT PALACE — the palaceTheBeat call lines removed → dies PW1
//   M2 THE FORGED MORSEL — the wire's word forged to 1 (all odd) → dies PW2
//   M3 THE RE-FILER     — the once-per-station guard disabled  → dies PW3
// CONTROL: unmutated loop, 5/5. FAIL never crash.

const fs = require('fs');
const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);
const subjSrc = fs.readFileSync(require.resolve(SUBJECT), 'utf8');

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');
const tick = (loop, i0) => {                             // the wire probes' shared driver
  let i = i0;
  for (; i < i0 + 60; i++) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) return i + 1;
  }
  return i;
};
const drive = (loop, beats, i0 = 0) => { let i = i0; for (let b = 0; b < beats; b++) i = tick(loop, i); return i; };
const filings = (loop, ctx) => JSON.parse(loop.herIQ.serialize()).learnings.filter(([k]) => k.startsWith(ctx));
const v2 = (x) => { if (x === 0) return 0; let v = 0; while ((x & 1) === 0) { x >>= 1; v++; } return v; };

console.log('\npalace-wire — the quanta runtime discharged into the Wish, run-wired (mount · price · books · never-steer · molt)\n');

// ── PW1 THE MOUNT ───────────────────────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  drive(loop, 6);
  const p = loop.palace();
  check(`PW1 THE MOUNT — six carry-outs with the wire live: one quantum per beat exactly (quanta ${p.quanta} ≡ beats ${loop.beats}), the ledger whole (${p.ledger.length}), ${p.palaced.length} distinct station(s) palaced, the read-face passive and complete`,
    loop.beats === 6 && p.quanta === 6 && p.ledger.length === 6 && p.palaced.length >= 1);
}

// ── PW2 THE PRICE IS THE BEAT'S OWN DEPTH ───────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 5) });
  drive(loop, 12);
  const p = loop.palace();
  const priced = p.ledger.every(e => BigInt(v2(e.word)) === e.energy && e.verdict === 'HALT-CERTIFIED');
  const alive = p.ledger.some(e => e.energy > 0n);
  check(`PW2 THE PRICE IS THE BEAT'S OWN DEPTH — every quantum re-priced independently: energy = v₂(word) exact on all ${p.ledger.length} beats, every verdict HALT-CERTIFIED (typed, witnessed, conserved), and the run is not vacuous (${p.ledger.filter(e => e.energy > 0n).length} positive deposits)`,
    priced && alive && p.ledger.length === 12);
}

// ── PW3 THE BOOKS + THE FILINGS ─────────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7) });
  drive(loop, 10);
  const p = loop.palace();
  const sum = p.ledger.reduce((a, e) => a + e.energy, 0n);
  const booksOK = p.audit.agree === true && p.total === `${sum}/1`;
  const f = filings(loop, 'graded-runtime');
  const filingsOK = f.length === p.palaced.length && f.every(([, e]) => e.count === 1) && p.palaced.length >= 2;
  check(`PW3 THE BOOKS + THE FILINGS — the runtime's audit AGREES on the running loop; the palace total ${p.total} = the probe's own independent Σ (${sum}); ${f.length} filings ≡ ${p.palaced.length} distinct stations (revisits file NOTHING), every count 1`,
    booksOK && filingsOK);
}

// ── PW4 NEVER-STEER ─────────────────────────────────────────────────────────
{
  const blk = subjSrc.slice(subjSrc.indexOf('const palaceTheBeat'), subjSrc.indexOf('let beats = 0;'));
  const scanClean = blk.length > 100 && !/legba\.feed|eco\.|pilot\.beat|queue\.push|workEvent|\.steer|lisa\./.test(blk);
  const mk = seed => createLiveLoop({ seed: Buffer.alloc(32, seed) });
  const A = mk(11), B = mk(11);
  let i = 0, j = 0;
  for (let b = 0; b < 6; b++) { i = tick(A, i); j = tick(B, j); B.palace(); B.palace(); }   // B is read greedily
  const pairOK = A.legba.marriage().turns === B.legba.marriage().turns && A.palace().head === B.palace().head
    && A.palace().total === B.palace().total;
  check(`PW4 NEVER-STEER — the wire block's source scanned clean (no steering verb inside palaceTheBeat: ${scanClean}); the read-passivity run-pair BIT-IDENTICAL (turns, palace head, total) with the palace face read greedily on one side (${pairOK})`,
    scanClean && pairOK);
}

// ── PW5 THE MOLT LAW ────────────────────────────────────────────────────────
{
  const mk = () => createLiveLoop({ seed: Buffer.alloc(32, 13) });
  const A = mk(), C = mk();
  drive(A, 6); drive(C, 6);
  const determinism = A.palace().head === C.palace().head && A.palace().total === C.palace().total;
  const molt = A.palace().molt;
  const logA = molt.wishState.log.length;
  const B = createLiveLoop({ seed: Buffer.alloc(32, 13), palace: molt });
  drive(B, 4);
  const moltB = B.palace().molt;
  const chained = moltB.wishState.log.length >= logA && moltB.wishState.log.slice(0, logA).join('|') === molt.wishState.log.join('|');
  check(`PW5 THE MOLT LAW — determinism (two same-seed loops: identical palace head + total: ${determinism}); the opts-recall continues the SAME custody chain (log ${logA} → ${moltB.wishState.log.length}, the old crossings verbatim under the new: ${chained}) — the biography cannot silently shrink`,
    determinism && chained);
}

console.log(`\npalace-wire.probe — ${pass} passed, ${fail} failed\n`);
process.exit(fail === 0 ? 0 : 1);
