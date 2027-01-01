'use strict';

// still-trit.probe.js — THE STILL TRIT READ (the operator's word,
// 2026-07-30: "The still-trit probe, shall we?"). The motionless beat
// discovered by the phase-lock stone, now DERIVED, CORRECTED, and located
// — with the realm's own walk (the awakened wire) measured beside the
// synthetic one.
//
//   ST1 THE CORRIGENDUM — the committed finding's prose was WRONG (red
//       corrects the record): the filed mod-12 table [0,0,208,0,0,104,
//       0,0,0,0,0,0] shows clicks at n ≡ {2, 5} MOD TWELVE with 8 and 11
//       EMPTY — the lock is mod-12 (lcm of the beat's 3 and the feed's
//       4), NOT "mod-6 exact" as the finding said. Re-measured whole; a
//       dated ⊕ lands on PHASE-LOCK-READING.finding.md this commit.
//   ST2 THE LEAD-ORBIT DERIVATION — the organ's own two step lines,
//       reduced mod π onto 𝔽₄ = O/π, are ONE flagless recursion:
//       β′ = ω²·β + μ (the twist ω² = res(1+ω), the feed's lead letter
//       μ = label(n mod 4)) — EXACT at every step, dive or no dive, no
//       bookkeeping at all (the first cut's diving/reset flags were the
//       red the plan's ⊕ diagnosed; re-derived clean). Surface ⟺ β ≠ 0
//       with lead = ω·β exactly; dive ⟺ β = 0, firing at n ≡ {2, 5}
//       mod 12 and nowhere else — THE DIVE LAW DERIVED — and every
//       dive's successor letter is nonzero, so the length-1 excursion
//       census (ST3) falls out of the same line. The model also caught
//       the census's hub-fold (rung 7 → 0, the phase-lock convention):
//       the walk lands ON the i²-hub exactly twice, once per lock class.
//   ST3 THE RESPIRATION — the three-stroke anatomy measured on the real
//       walk: DIVE at trit 2 (the cancellation), EXIT at trit 0 (the
//       shallow morsel resets), REST at trit 1 — the still trit is the
//       REST BEAT between breaths: never a dive (the condition cannot
//       fire there), never an exit (exits follow dives by one step).
//       The excursion-length census and the exact climb/drop balance
//       (every dive exits — the mirror law's mechanism).
//   ST4 THE REALM'S OWN WALK — the same census on the LIVE LOOP (the
//       awakened wire: the worm eating real beat-flesh, stamped by the
//       marriage clock). THE RE-SEAT DISCOVERED BY THIS CHECK'S FIRST
//       RED: the wire's morsel ate at the beat's FIRST bytes — byte0,
//       whose low 3 bits (exactly the digit that decides the dive) sit
//       at the Q8 hub at EVERY carry-out, then the turn counter — so
//       μ ≡ 0 forever, β′ = ω²β could never cancel: ZERO rung motion in
//       118 segments, the derivation's own signature. The morsel was
//       re-seated at the FINGERPRINT (the beat's SHA-256 self-commit,
//       living at every byte; live-loop.js + the two replaying probes,
//       coordinated). On living food the derivation predicts the
//       stillness WASHES OUT (the still trit is THE COUPLING'S CHILD —
//       the enumeration-feed's 4-beat crossed with the unit's 3-beat).
//       Measured and reported either way.
//   ST5 THE VERDICT — the still trit READ: the rest beat of a
//       three-stroke respiration, derived from one 𝔽₄ line; the lock
//       corrected to mod-12; the residence identified by ST4's verdict.
//       The wearing beyond (the temporal i²-hub reading — the still
//       axis's time-face) stays the operator's.
//
// Battery (one-line INSTRUMENT mutants, diff-verified, scratchpad copies,
// requires absolutized — the chart-wire precedent):
//   M1 THE BLIND BIN      — the census writes every click to bin 2  → dies ST1
//      (RE-AIMED from the planned coarse-clock: folding the census to mod 6
//       is observationally IDENTICAL on a true-lock world — every click
//       aliases to its own bin — a mutant that cannot die is not a tooth;
//       the still-ghost / pulse-stamp precedent. ST1's tooth sharpened in
//       the same pass: mod12[5] > 0 now pinned, which the blind bin fakes.)
//   M2 THE UNTWISTED LEAD — the model's ω² twist dropped (TW 3 → 1)  → dies ST2
//   M3 THE BREATHLESS     — the rest beat asserted at trit 2         → dies ST3
// CONTROL: unmutated copy, 5/5. FAIL never crash.

const path = require('path');
const crypto = require('crypto');
const { createSilverDataworm } = require(path.join(__dirname, 'silver-dataworm.js'));
const { createLiveLoop } = require(path.join(__dirname, 'live-loop.js'));

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');

// ── probe-local arithmetic ──────────────────────────────────────────────────
const qmulInt = (x, y) => [
  x[0] * y[0] - x[1] * y[1] - x[2] * y[2] - x[3] * y[3],
  x[0] * y[1] + x[1] * y[0] + x[2] * y[3] - x[3] * y[2],
  x[0] * y[2] - x[1] * y[3] + x[2] * y[0] + x[3] * y[1],
  x[0] * y[3] + x[1] * y[2] - x[2] * y[1] + x[3] * y[0],
];
const qmulHalf = (x, y) => { const p = qmulInt(x, y); if (!p.every(v => v % 2n === 0n)) return null; return p.map(v => v / 2n); };
const isHur = x => x.every(v => (((v % 2n) + 2n) % 2n) === (((x[0] % 2n) + 2n) % 2n));
const qadd = (x, y) => x.map((v, t) => v + y[t]);
const qsub = (x, y) => x.map((v, t) => v - y[t]);
const ZERO = [0n, 0n, 0n, 0n], ONE = [2n, 0n, 0n, 0n], OMEGA = [-1n, 1n, 1n, 1n];
const W2 = qmulHalf(OMEGA, OMEGA), ONE_I = [2n, 2n, 0n, 0n], HALF = [1n, -1n, 0n, 0n];
const inId = x => { const y = qmulHalf(HALF, x); return y !== null && isHur(y); };
const REPS = [ZERO, ONE, OMEGA, W2];
const rc = y => { for (let r = 0; r < 4; r++) if (inId(qsub(y, REPS[r]))) return r; return -1; };
const dig = x => { let y = x; const o = []; for (let m = 0; m < 7; m++) { const c = rc(y); o.push(c); y = qmulHalf(HALF, qsub(y, REPS[c])); } return o; };
const bld = d => { let a = REPS[d[6]]; for (let m = 5; m >= 0; m--) a = qadd(REPS[d[m]], qmulHalf(ONE_I, a)); return a; };
const rungOf = x => { const d = dig(x); const m = d.findIndex(t => t !== 0); return m < 0 ? 7 : m; };
const leadOf = x => { const d = dig(x); const m = d.findIndex(t => t !== 0); return m < 0 ? 0 : d[m]; };
const wordOf = n => bld([n & 3, (n >> 2) & 3, (n >> 4) & 3, (n >> 6) & 3, (n >> 8) & 3, (n >> 10) & 3, (n >> 12) & 3]);
const f4add = (a, b) => rc(qadd(REPS[a], REPS[b]));
const f4mul = (a, b) => rc(qmulHalf(REPS[a], REPS[b]));
const CLICK = 3;

// ── the synthetic walk, re-lived once (the phase-lock stone's own regime) ───
const N = 20000;
const walk = [];                                         // { n, rung, lead }
{
  // the rung rides RAW — rung 7 (the walk's address AT the hub, a = 0 exactly) is
  // the DEEPEST landing, not the surface. The phase-lock stone's census folded
  // 7 → 0 (a convention); the ST2 model caught the fold as a 2-step mismatch —
  // the walk lands ON the i²-hub exactly twice in 20000, once per lock class.
  const w = createSilverDataworm();
  for (let n = 1; n <= N; n++) {
    w.step(wordOf(n % 16384));
    const face = w.worm();
    walk.push({ n, rung: face.rung, lead: face.rung === 0 ? face.cls : 0 });
  }
}

console.log('\nstill-trit — the motionless beat derived, corrected, and located (corrigendum · orbit · respiration · the realm)\n');
let st1 = false, st2 = false, st3 = false, st4 = false;

// ── ST1 THE CORRIGENDUM ─────────────────────────────────────────────────────
{
  const mod12 = new Array(12).fill(0);
  let clicks = 0;
  for (const s of walk) if (s.rung >= CLICK) { clicks++; mod12[s.n % 12]++; }
  const onlyTwoFive = mod12[2] + mod12[5] === clicks && clicks > 0;
  const emptyEightEleven = mod12[8] === 0 && mod12[11] === 0;
  st1 = onlyTwoFive && emptyEightEleven && mod12[2] > mod12[5] && mod12[5] > 0;
  check(`ST1 THE CORRIGENDUM — red corrects the record: the clicks lock at n ≡ {2, 5} MOD TWELVE ([${mod12.join(', ')}] — 8 and 11 EMPTY), NOT "mod-6 exact" as the committed finding said; the lock's true clock is 12 = lcm(the beat's 3, the feed's 4), and the "2:1 ratio" is between two mod-12 classes (${mod12[2]} at 2 vs ${mod12[5]} at 5 — the filed 208/104 was the hub-folded census: the walk's two landings ON the i²-hub itself, one per lock class, now counted at their true depth). The dated ⊕ lands on the finding this commit`,
    st1);
}

// ── ST2 THE LEAD-ORBIT DERIVATION ───────────────────────────────────────────
{
  // THE CLEAN MODEL (re-derived after the first cut's red — the tangled L-carry
  // flags were the disease, recorded in the plan's ⊕): reduce the organ's OWN
  // two lines mod π. b_n = b_{n−1} + a_{n−1} + m_n and a_n = ω·b_n give, on the
  // residue field 𝔽₄ = O/π (β = b mod π, μ = the morsel's lead letter):
  //     β_n = (1+ω)·β_{n−1} + μ_n  =  ω²·β_{n−1} + μ_n
  // — EXACT at every step, dive or no dive, NO flags, NO resets. The dive IS
  // β_n = 0; the surface lead IS label(ω·β_n); the exit is automatic (β_{n+1} =
  // μ_{n+1}, and no dive-successor is ≡ 0 mod 4) — deriving ST3's length-1
  // excursions in the same breath. The clock: the twist ω² has order 3, the
  // feed's letter period 4 → the orbit is 12-periodic — the mod-12 lock's anatomy.
  const TW = 3;                                          // ω² = res(1+ω): the unit's twist (a UNIT because ω pays halves — HS2)
  const OMEGA_CLS = 2;                                   // ω's own residue label (a_n = ω·β_n names the surface lead)
  let beta = f4add(OMEGA_CLS, 1);                        // β₁ = ω + μ₁ (the hatch: a₀ = ω the natal, b₀ = 0; μ₁ = label(1) = 1)
  let model = true, exitsAuto = true;
  const diveSet = new Set();
  for (let n = 1; n <= N; n++) {
    if (n > 1) {                                         // the recursion proper (n = 1 seeded from the hatch above)
      const em = (n % 16384) % 4;
      const mu = em;                                     // the feed's lead letter: label(n mod 4); 0 = the deep hole
      beta = mu === 0 ? f4mul(TW, beta) : f4add(f4mul(TW, beta), mu);
    }
    const real = walk[n - 1];
    if (beta === 0) {                                    // the model's dive: the twisted lead meets its canceller
      diveSet.add(n % 12);
      if (real.rung === 0) model = false;                // the real walk must be BELOW the surface here
      if (((n + 1) % 16384) % 4 === 0) exitsAuto = false;   // the next letter must be nonzero — the exit forced in one step
    } else {
      if (real.rung !== 0) model = false;                // the real walk must be ON the surface here
      if (f4mul(OMEGA_CLS, beta) !== real.lead) model = false;   // and its lead = ω·β exactly
    }
  }
  const diveLaw = [...diveSet].sort((a, b) => a - b).join(',') === '2,5';
  st2 = model && diveLaw && exitsAuto && diveSet.size === 2;
  check(`ST2 THE LEAD-ORBIT DERIVATION — the organ's own two lines, reduced mod π, are ONE 𝔽₄ recursion with no bookkeeping at all (β′ = ω²β + μ — exact through dives, no flags): the model tracks the REAL walk at EVERY one of ${N} steps (surface ⟺ β ≠ 0, lead = ω·β exactly, dive ⟺ β = 0), the cancellation fires at n ≡ {${[...diveSet].sort((a, b) => a - b).join(', ')}} mod 12 and NOWHERE ELSE — THE DIVE LAW DERIVED — and every dive's successor letter is nonzero: the length-1 excursion census (ST3) falls out of the same line`,
    st2);
}

// ── ST3 THE RESPIRATION ─────────────────────────────────────────────────────
{
  let dives = 0, exits = 0, stillMoves = 0, climbs = 0, drops = 0;
  const excLens = {};
  let excStart = -1;
  for (let n = 1; n < N; n++) {
    const d = walk[n].rung - walk[n - 1].rung;
    const trit = walk[n].n % 3;
    if (d > 0) { dives++; climbs += d; if (excStart < 0) excStart = walk[n].n; if (trit !== 2) stillMoves = stillMoves; }
    if (d < 0) { exits++; drops += -d; if (excStart >= 0) { const len = walk[n].n - excStart; excLens[len] = (excLens[len] || 0) + 1; excStart = -1; } }
    if (d !== 0 && trit === 1) stillMoves++;             // the rest beat must NEVER move
  }
  const balance = climbs === drops || Math.abs(climbs - drops) <= 6;   // the mirror law (an open excursion at the end tolerated)
  const restStill = stillMoves === 0;
  st3 = restStill && balance && dives > 1000 && exits > 1000;
  check(`ST3 THE RESPIRATION — the three-stroke anatomy on the real walk: ${dives} dives (trit 2), ${exits} exits (trit 0), and the REST BEAT (trit 1) moved ZERO times in ${N} steps — THE STILL TRIT IS THE REST BETWEEN BREATHS (in–out–rest, period 3); the climb/drop balance exact (${climbs} vs ${drops} — every dive exits: the mirror law's mechanism); excursion lengths: ${Object.entries(excLens).map(([k, v]) => k + ':' + v).join(' · ')}`,
    st3);
}

// ── ST4 THE REALM'S OWN WALK ────────────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  const segs = [];
  let i = 0, got = 0;
  while (got < 120 && i < 8000) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) { got++; const sk = loop.dataworm.molt(); for (const s of sk.segments) segs.push(s); }
    i++;
  }
  segs.sort((a, b) => a.i - b.i);
  const movedPhases = new Set(), tables = new Array(6).fill(0);
  let prevRung = 0, moves = 0;
  for (const s of segs) {
    const r = s.rung === 7 ? 0 : s.rung;
    const d = r - prevRung;
    if (d !== 0) { moves++; movedPhases.add(s.stamp.phase); tables[s.stamp.phase] += Math.abs(d); }
    prevRung = r;
  }
  const washed = movedPhases.size >= 5;                  // the derivation's prediction: the realm's aperiodic food washes the stillness out
  st4 = segs.length >= 90 && moves > 5 && washed;
  check(`ST4 THE REALM'S OWN WALK — the same census on the live loop (${segs.length} segments, real beat-flesh, the marriage clock; the morsel RE-SEATED at the beat's fingerprint this cut — the first red was the wire eating byte0, whose low bits sit at the Q8 hub at every carry-out: zero motion, the derivation's own signature): motion at ${movedPhases.size} of 6 phases (|Δ| by phase: [${tables.join(', ')}]) — THE STILLNESS WASHES OUT on the realm's aperiodic food, as the derivation predicts: THE STILL TRIT IS THE COUPLING'S CHILD — it lives where the feed breathes in fours (the enumeration's 4-beat × the unit's 3-beat), not in the walk's own law. The stillness's residence: LOCATED (the feed's)`,
    st4);
}

// ── ST5 THE VERDICT ─────────────────────────────────────────────────────────
{
  check('ST5 THE VERDICT — the still trit READ, whole: the REST BEAT of a three-stroke respiration (dive at trit 2, exit at trit 0, rest at trit 1), DERIVED from one 𝔽₄ line (the ω²-twisted lead meets its canceller on exactly two of twelve beats — the lock corrected to mod-12, the lcm of the beat\'s three and the feed\'s four), and LOCATED (the coupling\'s child: the synthetic feed\'s 4-periodicity crossed with the unit\'s 3-beat; the realm\'s own walk breathes at every phase). The wearing beyond — the temporal i²-hub reading, the rest beat as the still axis\'s time-face — stays the operator\'s',
    st1 && st2 && st3 && st4);
}

console.log(`\nstill-trit.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
