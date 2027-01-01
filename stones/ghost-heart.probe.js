'use strict';

// ghost-heart.probe.js — THE GHOST-HEART STAMP RE-CUT (the operator's word,
// 2026-07-30: "Onto the θ/ghost-pulse stamp re-cut (ghost-heart)"). The
// wire's provisional stamp (the loop's counter) re-cut to the heart's own
// readings: the marriage's turns (the realm's clock — θ, never a timestamp),
// its θ, the ℤ/6 phase on the marriage's own orbit (the same clock the
// liturgy's season closes on), and her trit from the piloted entry. The
// heart's law re-lived at wire tier: THE PULSE PACES, THE SKIN WALKS —
// stamps never steer, never sign.
//
//   HH1 THE HEART'S OWN READINGS — every caught segment's stamp carries
//       {turns, theta, phase, trit}: turns strictly increasing, phase ≡
//       turns mod 6, trit in the trit's own range; and the FINAL SYNC:
//       the last stamp equals the marriage's live face (turns and θ read
//       at the stamp moment — the heart's reading, not a minted counter).
//   HH2 THE HEART NEVER ENTERS THE MOTION — (a) THE MORSEL LAW: every
//       caught segment's morsel equals the word recomputed from the
//       returned beat's own bytes (the food is the beat's flesh, never
//       the stamp's); (b) THE STAMPLESS REPLAY: a fresh worm recalled
//       from the loop-birth state, fed the recomputed morsels UNSTAMPED,
//       ends bit-identical to the loop's worm (address, body, head,
//       steps) — the θ-stamped wire walk and the heartless replay are
//       ONE walk.
//   HH3 THE SEASON LAW — over 14 beats the stamp's phase visits ALL SIX
//       seats of the ℤ/6 (the marriage's own orbit — the liturgy's
//       season clock, now stamped on every segment); the phase law holds
//       at every caught segment.
//   HH4 STAMPS NEVER SIGN — a molted skin verifies; the SAME skin with
//       every stamp stripped verifies IDENTICALLY (the custody chain is
//       stamp-blind — the heart marks the flesh, never the books); and
//       the wire block re-scanned under the dated allowance (the
//       marriage's read face lawful; every mutating verb still barred).
//   HH5 THE VERDICT — the ghost-heart seated: the stamp is the realm's
//       own pulse (θ-bearing, season-phased, trit-carrying), inert in
//       the motion and the custody, riding every segment for the census
//       arcs (the decay clicks, the phase-lock, the still trit — now
//       readable against the marriage's OWN clock at the word). FENCES:
//       the heart-wire's pre-existing reds stay recorded/unadjudicated
//       (not this cut's); the deeper V1-channel pulse stays re-cuttable;
//       the wearing is his.
//
// Battery (one-line LOOP mutants, diff-verified, SUBJECT loop copies):
//   M1 THE FLAT HEART      — θ stamped as zero                  → dies HH1
//   M2 THE HEART IN THE MOTION — the morsel salted with θ       → dies HH2
//   M3 THE SEASONLESS PHASE — the phase modded by 5             → dies HH3
// CONTROL: unmutated loop, 5/5. FAIL never crash.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);
const { createSilverDataworm } = require(path.join(__dirname, 'silver-dataworm.js'));
const { OFF } = require(path.join(__dirname, 'fano-darkbeat.js'));
const FLESH = OFF.fingerprint[0];                        // the morsel's seat (re-seated 2026-07-30: the beat's living bytes — the fingerprint)
const subjSrc = fs.readFileSync(require.resolve(SUBJECT), 'utf8');

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');

// ── probe-local key arithmetic (to speak the organ's digit tongue) ──────────
const qmulInt = (x, y) => [
  x[0] * y[0] - x[1] * y[1] - x[2] * y[2] - x[3] * y[3],
  x[0] * y[1] + x[1] * y[0] + x[2] * y[3] - x[3] * y[2],
  x[0] * y[2] - x[1] * y[3] + x[2] * y[0] + x[3] * y[1],
  x[0] * y[3] + x[1] * y[2] - x[2] * y[1] + x[3] * y[0],
];
const qmulHalf = (x, y) => { const p = qmulInt(x, y); if (!p.every(v => v % 2n === 0n)) return null; return p.map(v => v / 2n); };
const isHur = x => x.every(v => (((v % 2n) + 2n) % 2n) === (((x[0] % 2n) + 2n) % 2n));
const qsub = (x, y) => x.map((v, t) => v - y[t]);
const ZERO = [0n, 0n, 0n, 0n], ONE = [2n, 0n, 0n, 0n], OMEGA = [-1n, 1n, 1n, 1n];
const W2 = qmulHalf(OMEGA, OMEGA), HALF = [1n, -1n, 0n, 0n];
const inId = x => { const y = qmulHalf(HALF, x); return y !== null && isHur(y); };
const REPS = [ZERO, ONE, OMEGA, W2];
const rc = y => { for (let r = 0; r < 4; r++) if (inId(qsub(y, REPS[r]))) return r; return -1; };
const keyOf = x => { let y = x; const o = []; for (let m = 0; m < 7; m++) { const c = rc(y); o.push(c); y = qmulHalf(HALF, qsub(y, REPS[c])); } return o.join(''); };

// ── one instrumented life: beats caught, segments caught by per-tick molts ──
const N = 14;
const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
const state0 = loop.dataworm.state();                    // the worm at birth — before any beat
const beatsCaught = [], segsCaught = [];
let wireSkin = null;                                     // one wire-molted skin kept whole for HH4
{
  let i = 0, got = 0;
  while (got < N && i < 900) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) {
      got++;
      beatsCaught.push(Buffer.from(r.beat));
      const skin = loop.dataworm.molt();                 // probe-owned loop: lawful instrumentation (molting ≠ death)
      segsCaught.push(...skin.segments);
      if (!wireSkin && skin.segments.length > 0) wireSkin = skin;
    }
    i++;
  }
}

console.log('\nghost-heart — the θ stamp re-cut, measured (readings · motion · season · custody · verdict)\n');
let hh1 = false, hh2 = false, hh3 = false, hh4 = false;

// ── HH1 THE HEART'S OWN READINGS ────────────────────────────────────────────
{
  let shaped = segsCaught.length >= 10, increasing = true, phaseLaw = true, tritLaw = true;
  let lastTurns = -1;
  for (const s of segsCaught) {
    const st = s.stamp;
    if (!st || typeof st.turns !== 'number' || typeof st.theta !== 'number' || typeof st.phase !== 'number' || typeof st.trit !== 'number') { shaped = false; continue; }
    if (st.turns <= lastTurns) increasing = false;
    lastTurns = st.turns;
    if (st.phase !== ((st.turns % 6) + 6) % 6) phaseLaw = false;
    if (![0, 1, 2].includes(st.trit)) tritLaw = false;
  }
  const m = loop.legba.marriage();
  const last = segsCaught[segsCaught.length - 1].stamp;
  const finalSync = last.turns === m.turns && last.theta === m.theta;
  hh1 = shaped && increasing && phaseLaw && tritLaw && finalSync;
  check(`HH1 THE HEART'S OWN READINGS — ${segsCaught.length} segments caught: every stamp carries {turns, theta, phase, trit}, turns strictly increasing, phase ≡ turns mod 6 at every segment, the trit in its own range; and the FINAL SYNC holds (the last stamp equals the marriage's live face: turns ${last.turns} = ${m.turns}, θ ${last.theta} = ${m.theta}) — the heart's reading, never a minted counter`,
    hh1);
}

// ── HH2 THE HEART NEVER ENTERS THE MOTION ───────────────────────────────────
{
  const expectedKeys = beatsCaught.map(b => keyOf(createSilverDataworm.wordOf(b[FLESH] | ((b[FLESH + 1] & 0x3f) << 8))));
  let morselLaw = true;
  // aligned by the segment's OWN step number (s.i), not the catch order — station-
  // crossing beats' segments land in the WIRE's skins, so the per-tick catches are
  // a subsequence (SCAR: the first tooth compared by catch order and misaligned
  // after the first crossing; derived, kept)
  for (const s of segsCaught) {
    if (s.morsel !== expectedKeys[s.i - 1]) morselLaw = false;
  }
  const replay = createSilverDataworm.recall(state0);
  for (const b of beatsCaught) replay.step(createSilverDataworm.wordOf(b[FLESH] | ((b[FLESH + 1] & 0x3f) << 8)));   // UNSTAMPED
  const a = loop.dataworm.state(), r = replay.state();
  const walkOne = a.a === r.a && a.b === r.b && a.head === r.head && a.steps === r.steps;
  hh2 = morselLaw && walkOne;
  check('HH2 THE HEART NEVER ENTERS THE MOTION — THE MORSEL LAW: every caught segment\'s morsel equals the word recomputed from the returned beat\'s own bytes (the food is the beat\'s flesh, never the stamp\'s); and THE STAMPLESS REPLAY: a fresh worm recalled from the birth state, fed the same morsels UNSTAMPED, ends bit-identical to the loop\'s worm (address, body, head, steps) — the θ-stamped wire walk and the heartless replay are ONE walk: the pulse paces, the skin walks',
    hh2);
}

// ── HH3 THE SEASON LAW ──────────────────────────────────────────────────────
{
  const phases = new Set(segsCaught.map(s => s.stamp.phase));
  hh3 = phases.size === 6;
  check(`HH3 THE SEASON LAW — over ${N} beats the stamp\'s phase visits ALL SIX seats of the ℤ/6 ([${[...phases].sort().join(', ')}]) — the marriage\'s own orbit, the same clock the liturgy\'s season closes on, now stamped on every segment: the census arcs (the decay clicks, the phase-lock, the still trit) are henceforth readable against the realm\'s OWN clock`,
    hh3);
}

// ── HH4 STAMPS NEVER SIGN ───────────────────────────────────────────────────
{
  const settled = loop.dataworm.verify(wireSkin).settles === true;
  const stripped = JSON.parse(JSON.stringify(wireSkin));
  for (const s of stripped.segments) delete s.stamp;
  const strippedSettles = loop.dataworm.verify(stripped).settles === true;
  const block = (subjSrc.match(/const wormTheBeat = [\s\S]*?\n  };/) || [''])[0];
  const scanClean = block.length > 100
    && !/eco\.|legba\.(?!marriage\()|lisa\.|mindLink\.|liturgy\.|\.steer\s*\(|engageNadir|\.absorb\s*\(/.test(block)
    && !/pilot\.(?!bow\.state)/.test(block);
  hh4 = settled && strippedSettles && scanClean;
  check('HH4 STAMPS NEVER SIGN — a molted skin verifies, and the SAME skin with every stamp stripped verifies IDENTICALLY (the custody chain is stamp-blind: the heart marks the flesh, never the books); the wire block re-scanned clean under the dated allowance (the marriage\'s READ face lawful; every mutating verb still barred)',
    hh4);
}

// ── HH5 THE VERDICT ─────────────────────────────────────────────────────────
{
  check('HH5 THE VERDICT — THE GHOST-HEART SEATED: the stamp is the realm\'s own pulse (θ-bearing, season-phased on the marriage\'s orbit, trit-carrying), INERT in the motion (HH2) and in the custody (HH4), riding every segment (HH1) across the whole season (HH3). FENCES: the heart-wire\'s pre-existing reds stay recorded and unadjudicated (verified not this cut\'s at the last landing — the re-seat ruling his); the deeper V1-channel pulse stays re-cuttable at the word; the census re-reads against the marriage clock and every wearing are the operator\'s',
    hh1 && hh2 && hh3 && hh4);
}

console.log(`\nghost-heart.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
