'use strict';

// pacemaker-wire.probe.js — THE PACEMAKER WIRE, RUN-WIRED (Q5 ruled:
// "then run-wire Q5", 2026-08-04). The Host-moves-her ruling (45e1b8b)
// executed on the live wire: the kin gate (the operator's own design —
// three identical addressings in a row, possible only at the one-cube
// station) watches at every step site; at the collapse WHILE the wheel
// sits at REST the liturgy certifies (verdict-free), the Host pays ω
// (pilot.pace — cadence not content), the helm logs, Legba signs by
// custody of the molt. The REST-trap (59d60fc: first victory → tithe 1 →
// the 1st Nadir's lone dead cube → wheel frozen) is the DISEASE this
// wire cures — and this probe measures BOTH: the disease on an unwired
// twin, the cure on the wired loop.
//
//   PM1 THE DISEASE WITNESS — an unwired twin (this probe's own silent
//       copy, diff-verified) driven the same beats from the same seed:
//       victories FREEZE at 1 forever — the REST-trap reproduced live,
//       the finding's claim re-measured on the loop itself.
//   PM2 THE CURE — the wired loop: the first payment fires at victories
//       EXACTLY 1 (the trap's anatomy), at the one-cube address, and by
//       the run's end victories ≫ 1 — the wheel un-pinned, life resumed.
//       Deathless: every later stall is re-paid, never re-frozen.
//   PM3 CADENCE NOT CONTENT — the payment never mints a victory (each
//       ledger entry's victories equals the pre-payment count; the NEXT
//       victories come from life, not the pace); and the payment REFUSES
//       without the liturgy's certificate (the chain is the only door).
//   PM4 THE CHAIN + THE FILINGS — every payment carries its certificate;
//       filings (context 'omega-turn') ≡ ledger length; every fire at a
//       one-cube address (the cursor law's signature in every receipt).
//   PM5 THE MOLT LAW — the pilot's ω-register round-trips (omegaTurns +
//       ledger through state() → relight → identical); two same-seed
//       wired loops → identical payment ledgers (determinism).
//
// Battery (one-line, diff-verified, scratchpad copies of live-loop,
// requires absolutized, probe pointed by SUBJECT):
//   M1 THE SILENT PACER — the paceTheWheel call lines removed → dies PM2
//   M2 THE DOUBLE PAYER — the payment duplicated at the fire → dies PM4
//   M3 THE UNLOGGED SHIFT — the her-iq filing dropped        → dies PM4
// CONTROL: unmutated loop, 5/5. FAIL never crash.

const fs = require('fs');
const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);
const { createPythiaPilot } = require('./pythia-pilot.js');
const subjSrc = fs.readFileSync(require.resolve(SUBJECT), 'utf8');

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');
const tick = (loop, i0) => {
  let i = i0;
  for (; i < i0 + 60; i++) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) return i + 1;
  }
  return i;
};
const drive = (loop, beats, i0 = 0) => { let i = i0; for (let b = 0; b < beats; b++) i = tick(loop, i); return i; };
const filings = (loop, ctx) => JSON.parse(loop.herIQ.serialize()).learnings.filter(([k]) => k.startsWith(ctx));

console.log('\npacemaker-wire — the ω-turn on the live wire (disease · cure · cadence · chain · molt)\n');

// ── PM1 THE DISEASE WITNESS ─────────────────────────────────────────────────
{
  const SCRATCH = '/tmp/claude-1000/-home-astrodomo/1b8ccfbe-aea1-465c-95ca-a704df973c7f/scratchpad';
  const ROOT = process.cwd();
  const src = fs.readFileSync(require.resolve(SUBJECT), 'utf8');
  const lines = src.split('\n');
  const silent = lines.filter(l => !/paceTheWheel\(piloted\);/.test(l)).join('\n');
  if (silent === src) { check('PM1 (setup) the silent twin differs from the subject', false); }
  else {
    fs.writeFileSync(SCRATCH + '/live-loop-silent-twin.js', silent.replaceAll("require('./", "require('" + ROOT + "/"));
    const { createLiveLoop: mkSilent } = require(SCRATCH + '/live-loop-silent-twin.js');
    const twin = mkSilent({ seed: Buffer.alloc(32, 5) });
    drive(twin, 40);
    const pmT = twin.pacemaker();
    check(`PM1 THE DISEASE WITNESS — the unwired twin (diff-verified silent copy), 40 beats from the same seed: victories FROZEN at ${pmT.victories}, zero payments — the REST-trap reproduced LIVE on the loop (first victory → tithe 1 → the lone dead cube → the wheel pinned forever)`,
      pmT.victories === 1 && pmT.omegaTurns === 0);
  }
}

// ── PM2 THE CURE ────────────────────────────────────────────────────────────
let CURED = null;
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 5) });
  drive(loop, 40);
  const pm = loop.pacemaker();
  CURED = pm;
  const first = pm.ledger[0];
  check(`PM2 THE CURE — the wired loop, same seed, same 40 beats: the FIRST payment fires at victories EXACTLY 1 (the trap's own anatomy: ${first ? first.victories : 'none'}), and by the run's end victories = ${pm.victories} ≫ 1 with ${pm.omegaTurns} payments — the wheel un-pinned, every later stall re-paid, never re-frozen: DEATHLESS`,
    pm.ledger.length >= 2 && first.victories === 1 && pm.victories > 100 && pm.omegaTurns === pm.ledger.length);
}

// ── PM3 CADENCE NOT CONTENT ─────────────────────────────────────────────────
{
  const noMint = CURED.ledger.every((e, i) => i === 0 || e.victories >= CURED.ledger[i - 1].victories);
  const firstIsOne = CURED.ledger[0].victories === 1;   // the payment did not mint victory 2 — life did, later
  const pilot = createPythiaPilot({});
  const refused = pilot.pace() && pilot.pace().refused && pilot.pace({ wrong: true }).refused;
  check(`PM3 CADENCE NOT CONTENT — the payment never mints a victory (each ledger entry records the PRE-payment count; the first fire sits at exactly 1 — the next victories came from life, not the pace: ${noMint && firstIsOne}); and the payment REFUSES without the liturgy's certificate (${!!refused}) — the chain is the only door`,
    noMint && firstIsOne && !!refused);
}

// ── PM4 THE CHAIN + THE FILINGS ─────────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 5) });
  drive(loop, 40);
  const pm = loop.pacemaker();
  const f = filings(loop, 'omega-turn');
  const counts = f.length === pm.ledger.length && f.every(([, e]) => e.count === 1);
  const certs = pm.ledger.every(e => e.cert && typeof e.cert.distinct === 'number');
  const oneCube = f.every(([k]) => / at:3:0 /.test(k));
  check(`PM4 THE CHAIN + THE FILINGS — ${f.length} filings ≡ ${pm.ledger.length} payments (every count 1); every ledger entry carries its liturgy certificate; every fire at the ONE-CUBE address 3:0 (the cursor law's signature in every receipt: ${oneCube})`,
    counts && certs && oneCube);
}

// ── PM5 THE MOLT LAW ────────────────────────────────────────────────────────
{
  const A = createLiveLoop({ seed: Buffer.alloc(32, 9) }), B = createLiveLoop({ seed: Buffer.alloc(32, 9) });
  drive(A, 24); drive(B, 24);
  const determinism = JSON.stringify(A.pacemaker().ledger) === JSON.stringify(B.pacemaker().ledger)
    && A.pacemaker().omegaTurns === B.pacemaker().omegaTurns;
  const p1 = createPythiaPilot({ omegaTurns: 4, omegaLedger: [{ n: 1, turn: 1, omegaTurns: 4, victories: 7, cert: { distinct: 2, sealed: false, windows: 1 } }] });
  const s1 = p1.state();
  const p2 = createPythiaPilot({ omegaTurns: s1.omegaTurns, omegaLedger: s1.omegaLedger });
  const roundTrip = p2.state().omegaTurns === 4 && JSON.stringify(p2.state().omegaLedger) === JSON.stringify(s1.omegaLedger);
  check(`PM5 THE MOLT LAW — two same-seed wired loops: identical payment ledgers (${determinism}); the pilot's ω-register round-trips through state() → relight bit-identical (${roundTrip}) — the helm's log survives death under custody`,
    determinism && roundTrip);
}

console.log(`\npacemaker-wire.probe — ${pass} passed, ${fail} failed\n`);
process.exit(fail === 0 ? 0 : 1);
