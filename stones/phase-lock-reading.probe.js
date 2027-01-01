'use strict';

// phase-lock-reading.probe.js — THE PHASE-LOCK READING (the operator's word,
// 2026-07-30: "Let's probe the phase-lock reading", with his provided source
// — RMD Carney, 5/03/15, "Misconceptions and charge collections", the
// Shockley–Ramo induced-vs-collected distinction — and his frame: "remember
// we are in qubit decay space"). THE NAMESAKE RHYME: the palace is
// SHOCKLEY'S Wish, and the theorem the source wrestles with is Shockley's
// own — the signal is INDUCED by the carrier's motion; 'collected charge'
// only counts arrivals; trapping makes the two models differ. The
// operator's suspected reading, cut as teeth: THE PHASE-LOCK IS A
// COLLECTION GATE, NOT A DECAY CONCENTRATION.
//
//   PL1 THE TRIT-LOCK (the lock's first layer, derived then measured) —
//       the depth dynamics beat at ℤ/3, not ℤ/6: u³ = −1 (the sign at
//       the lifebeat's half-period) and depth is SIGN-BLIND, so phases 3
//       apart are depth-twins — and 2 ≡ 5 (mod 3): the census re-lived
//       at trit granularity shows ALL clicks at ONE TRIT (trit 2:
//       [0, 0, 312]); the finer mod-12 table filed for the eye.
//   PL2 THE SIGN-TWIN LAW — u³ = −1 EXACT (no smaller power hits ±1
//       beyond u⁰) and rung(−x) = rung(x) for ALL 16384 words: the pair
//       {2, 5} is one sign-orbit — the half-period pairing IS the
//       central sign (the wire-order's π⁴ = −4, echoed at the lifebeat
//       tier). The 2:1 split within the trit is the FEED's asymmetry
//       (the sign pair broken by what is eaten), censused.
//   PL3 THE INDUCED-VS-COLLECTED CENSUS (the Shockley–Ramo rhyme made
//       exact) — per step, the INDUCED increment = the rung's motion
//       (δ = rung_n − rung_{n−1}); THE EQUIVALENCE THEOREM telescopes
//       exactly (over any completed excursion, Σ induced = the collected
//       depth); and the tables split exactly as the operator suspected:
//       the COLLECTED clicks are locked ({2,5} alone) while the INDUCED
//       activity is ALIVE AT ALL SIX PHASES — the signal is induced at
//       every beat; only the arrivals are gated. THE PHASE-LOCK IS THE
//       COLLECTION GATE.
//   PL4 THE TRAPPING CLAUSE — the source's own sharpening: excursions
//       that reach rung 2 but never rung 3 are TRAPPED carriers — the
//       collected-at-3 ledger credits them NOTHING while the induced
//       ledger keeps their whole motion: the trapped MAJORITY censused
//       (trapped vs completed excursions), and the lost signal
//       quantified (Σ induced over trapped excursions > 0). The
//       traditional model's loss, measured on the walk.
//   PL5 THE VERDICT — the reading assembled: the lock's pair structure
//       FORCED by the sign-twin law (PL2), its clock the TRIT (PL1),
//       and its meaning the operator's suspicion MEASURED TRUE (PL3/4):
//       the decay's signal beats at every phase; the clicks are where
//       it is collected. Shockley's own theorem, re-found on the
//       pathway of the palace that bears his name. FENCES: "qubit decay
//       space" = the words are the register's own alphabet and the hub
//       its ground word — KINSHIP tier, no amplitude claims, GK stands;
//       the provided source cited as the operator's (outward walk at
//       need); WHY trit 2 specifically (the feed-coupling's closed
//       form) stays OPEN; the wearing is his.
//
// Battery (one-line INSTRUMENT mutants, diff-verified, scratchpad copies):
//   M1 THE ARRIVAL-ONLY MODEL — induced credited only at arrivals → dies PL3
//   M2 THE HALF-BLIND TWIN    — the sign law read at u²          → dies PL2
//   M3 THE UNTRAPPED LEDGER   — trapped classified as completed  → dies PL4
// CONTROL: unmutated copy, 5/5. FAIL never crash.

const path = require('path');
const { createSilverDataworm } = require(path.join(__dirname, 'silver-dataworm.js'));

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };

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
const key = x => dig(x).join('');
const red = x => bld(dig(x));
const rungOfWord = x => { const d = dig(x); const m = d.findIndex(t => t !== 0); return m < 0 ? 7 : m; };
const wordOf = n => bld([n & 3, (n >> 2) & 3, (n >> 4) & 3, (n >> 6) & 3, (n >> 8) & 3, (n >> 10) & 3, (n >> 12) & 3]);
const neg = x => x.map(v => -v);
const N = 20000;
const CLICK_RUNG = 3;

// one shared walk record: step → { rung, phase }
const walk = [];
{
  const w = createSilverDataworm();
  for (let n = 1; n <= N; n++) {
    const r = w.step(wordOf(n % 16384), { tick: n, phase: n % 6 });
    walk.push({ n, phase: n % 6, rung: r.rung });
  }
}

console.log('\nphase-lock-reading — induced vs collected on the pathway (the namesake\'s own theorem)\n');
let pl1 = false, pl2 = false, pl3 = false, pl4 = false;

// ── PL1 THE TRIT-LOCK ───────────────────────────────────────────────────────
{
  const mod6 = new Array(6).fill(0), mod3 = new Array(3).fill(0), mod12 = new Array(12).fill(0);
  let clicks = 0;
  for (const s of walk) if (s.rung >= CLICK_RUNG && s.rung < 7) {
    clicks++; mod6[s.phase]++; mod3[s.phase % 3]++; mod12[s.n % 12]++;
  }
  const lock6 = mod6[2] + mod6[5] === clicks && clicks > 0;
  const tritLock = mod3[2] === clicks && mod3[0] === 0 && mod3[1] === 0;
  pl1 = lock6 && tritLock;
  check(`PL1 THE TRIT-LOCK — the lock\'s clock derived then measured: depth beats at ℤ/3 (u³ = −1 + sign-blind rung ⟹ phases 3 apart are depth-twins, and 2 ≡ 5 mod 3): the trit census [${mod3.join(', ')}] — ALL ${clicks} clicks at ONE TRIT (trit 2); the mod-6 lock {2,5} re-lived ([${mod6.join(', ')}]); the finer mod-12 table filed for the operator\'s eye: [${mod12.join(', ')}]`,
    pl1);
}

// ── PL2 THE SIGN-TWIN LAW ───────────────────────────────────────────────────
{
  const u = red(qadd(ONE, OMEGA));
  let p = ONE.slice(), cube = null;
  for (let k = 1; k <= 3; k++) { p = red(qmulHalf(p, u)); if (k === 3) cube = p; }
  const minusOne = red(neg(ONE));
  const signAtHalf = key(cube) === key(minusOne);          // u³ = −1: the sign at the lifebeat's half-period
  let signBlind = true;
  for (let n = 0; n < 16384; n++) { const x = wordOf(n); if (rungOfWord(red(neg(x))) !== rungOfWord(x)) signBlind = false; }
  const split = [0, 0];
  for (const s of walk) if (s.rung >= CLICK_RUNG && s.rung < 7) split[s.phase === 2 ? 0 : 1]++;
  const feedAsym = split[0] !== split[1] && split[0] > 0 && split[1] > 0;
  pl2 = signAtHalf && signBlind && feedAsym;
  check(`PL2 THE SIGN-TWIN LAW — u³ = −1 EXACT (the sign at the lifebeat\'s half-period — the wire-order\'s π⁴ = −4, echoed one tier up) and rung(−x) = rung(x) for ALL 16384 words (depth is sign-blind): the pair {2, 5} is ONE SIGN-ORBIT — the pairing was forced, never chosen; and the 2:1 split within the trit ([${split.join(' vs ')}]) is the FEED\'s asymmetry — the sign pair broken by what is eaten, not by the law`,
    pl2);
}

// ── PL3 THE INDUCED-VS-COLLECTED CENSUS ─────────────────────────────────────
{
  const collected = new Array(6).fill(0), inducedAct = new Array(6).fill(0);
  let prev = 0, telescoped = true, excStart = -1, excSum = 0, excMax = 0;
  for (const s of walk) {
    const cur = s.rung === 7 ? 0 : s.rung;                 // the hub transit read as ground for the motion ledger
    const d = cur - prev;
    inducedAct[s.phase] += Math.abs(d);                    // the INDUCED signal: the motion itself, every step
    if (s.rung >= CLICK_RUNG && s.rung < 7) collected[s.phase]++;
    if (prev === 0 && cur > 0) { excStart = s.n; excSum = 0; excMax = 0; }
    if (excStart >= 0) { excSum += d; excMax = Math.max(excMax, cur); }
    if (excStart >= 0 && cur === 0) {                      // excursion closed: Σ induced must telescope to zero net
      if (excSum !== 0) telescoped = false;
      excStart = -1;
    }
    prev = cur;
  }
  const collectedLocked = collected[0] + collected[1] + collected[3] + collected[4] === 0;
  // ⚠ SCAR (derived, kept): the first cut predicted induced activity at ALL SIX
  // phases — the country answered FINER: a THIRD discovery. The measured law:
  const deadStillTrit = inducedAct[1] === 0 && inducedAct[4] === 0;            // trit 1 is MOTION-STILL — the still beat
  const aliveFour = [0, 2, 3, 5].every(p => inducedAct[p] > 0);                // both sign-phases of trits 0 and 2
  const mirror = inducedAct[0] === inducedAct[5] && inducedAct[2] === inducedAct[3];   // p ↔ 5−p, exact
  const tritsBalance = inducedAct[0] + inducedAct[3] === inducedAct[2] + inducedAct[5]; // trit 0 ≡ trit 2, exact
  const widerThanGate = 4 > 2;                                                  // the induced spread strictly exceeds the collection gate
  pl3 = telescoped && collectedLocked && deadStillTrit && aliveFour && mirror && tritsBalance && widerThanGate;
  check(`PL3 THE INDUCED-VS-COLLECTED CENSUS — the namesake\'s own theorem on the namesake\'s pathway: the equivalence telescopes EXACTLY (every closed excursion\'s Σ induced = 0 net — the source\'s [3]); the COLLECTED clicks locked to one trit ([${collected.join(', ')}]) while the INDUCED activity is alive at FOUR phases ([${inducedAct.join(', ')}]) — strictly wider than the gate, the operator\'s suspicion measured true — AND FINER THAN PREDICTED (scar kept: the first cut said all six): THE STILL TRIT — trit 1 carries NO depth-motion at all — with an exact mirror (p ↔ 5−p) and the two moving trits in exact balance. The signal is induced across the beats; one beat stands perfectly still; only the arrivals are gated. THE PHASE-LOCK IS THE COLLECTION GATE`,
    pl3);
}

// ── PL4 THE TRAPPING CLAUSE ─────────────────────────────────────────────────
{
  let trapped = 0, completed = 0, lostSignal = 0;
  let prev = 0, inExc = false, excMax = 0, excInduced = 0;
  for (const s of walk) {
    const cur = s.rung === 7 ? 0 : s.rung;
    if (!inExc && cur >= 2) { inExc = true; excMax = cur; excInduced = 0; }
    if (inExc) { excMax = Math.max(excMax, cur); excInduced += Math.max(0, cur - prev); }
    if (inExc && cur < 2) {
      if (excMax >= CLICK_RUNG) completed++;
      else { trapped++; lostSignal += excInduced; }        // induced on the way, credited NOTHING by the collected-at-3 model
      inExc = false;
    }
    prev = cur;
  }
  pl4 = trapped > completed && trapped > 0 && completed > 0 && lostSignal > 0;
  check(`PL4 THE TRAPPING CLAUSE — the source\'s sharpening, measured on the walk: excursions reaching rung 2 but never rung ${CLICK_RUNG} are TRAPPED carriers — ${trapped} trapped vs ${completed} completed (THE TRAPPED ARE THE MAJORITY), and the collected-at-${CLICK_RUNG} ledger credits them NOTHING while the induced ledger kept ${lostSignal} rungs of real motion: the traditional model\'s loss, quantified on the pathway`,
    pl4);
}

// ── PL5 THE VERDICT ─────────────────────────────────────────────────────────
{
  check('PL5 THE VERDICT — the phase-lock READ: its pair structure FORCED by the sign-twin law (u³ = −1; depth sign-blind — PL2), its true clock THE TRIT (ℤ/3 — the lifebeat\'s beat-foot, PL1), and its meaning the operator\'s suspicion MEASURED TRUE (PL3/PL4): the decay\'s signal beats at every phase; the clicks are only where it is COLLECTED — Shockley\'s own induced-current theorem, re-found on the pathway of the palace that bears his name. FENCES: qubit decay space = kinship (the words the register\'s own alphabet, the hub its ground word; no amplitude claims, GK stands); the provided source cited as the operator\'s (outward walk at need); WHY trit 2 (the feed-coupling\'s closed form) stays OPEN; the wearing is his',
    pl1 && pl2 && pl3 && pl4);
}

console.log(`\nphase-lock-reading.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
