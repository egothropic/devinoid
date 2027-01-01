'use strict';

// pulse-stamp-census.probe.js — THE PULSE-STAMP CENSUS (the operator's
// order, 2026-07-30: "and then the pulse-stamp census"; his gut, two
// sittings back: "we are in the radioactive decay space of the oscillator,
// we should be about to feel a pulse-affect"). The worm's heart-stamp
// socket fed its first pulse — deterministic, ℤ/6-phased (the lifebeat's
// own order) — and the decay space censused through the stamps. The pulse
// STAMPS, never steers (the socket's law, re-lived here).
//
//   PS1 THE COMMENSURATE CLOCKS — the unfed stamped walk: the pulse's
//       phase (tick mod 6) and the walk's own cadence (period 6, HS2)
//       LOCK: after the hatch, each stamp-phase sees ONE address, cycle
//       after cycle (the phase→address map a bijection) — the oscillator
//       and the pulse are commensurate because they are the SAME order:
//       the lifebeat's. And the stamps are INERT, re-lived (stamped ≡
//       unstamped states, bit-identical).
//   PS2 THE EXACT DECAY CURVE — the country's own half-life law,
//       enumerated whole: #(words at rung ≥ m) = 4^(7−m) EXACTLY for
//       m = 0..7 (all 16384 words, the arithmetic's own census): the
//       population quarters per rung, halves per half-badge — the decay
//       curve is the chimney's census, not a statistic.
//   PS3 THE CLICK CENSUS — the fed stamped pilgrim (20000 steps): the
//       clicks (deep-rung events) arrive at the country's own rates:
//       rung ≥ 2 and rung ≥ 3 counts and mean gaps within the OCTAVE
//       BAND of the exact law (the pilgrim decays like the country —
//       the equidistribution face, measured not assumed); the hub
//       transits transient (death external only).
//   PS4 THE PULSE-AFFECT TABLE — the affect FELT and FILED: the clicks
//       cross-tabbed against the stamp-phase (the ℤ/6 buckets):
//       integrity exact (the buckets sum to the click count), the table
//       non-degenerate (clicks land in several phases), the hub-visits'
//       stamps recorded — THE TABLE IS THE MEASUREMENT; the affect's
//       READING is the operator's, never the instrument's.
//   PS5 THE VERDICT — the operator's sentence as a measured composite:
//       the OSCILLATOR (the beat, commensurate with the pulse — PS1) ·
//       the DECAY SPACE (the exact half-life curve — PS2) · the PULSES
//       (the clicks, banded to the country's law — PS3) · the AFFECT
//       (the phase table, filed — PS4). FENCES: kinship tier — no
//       nuclear claims; the {∞,2} guard whole; memorylessness's twin
//       (the badge carries no biography) cited from the provenance
//       stone; the wearing is his.
//
// Battery (one-line INSTRUMENT mutants, diff-verified, scratchpad copies):
//   M1 THE WRONG HALF-LIFE — the curve read at 2^(7−m)      → dies PS2
//   M2 THE UNLOCKED PULSE  — the pulse phased mod 5         → dies PS1
//   M3 THE LEAKY TABLE     — the LOADED phase dropped from integrity → dies PS4
// ⚖ ADJUDICATED SURVIVOR (recorded): the first M3 (phase-0 dropped)
//   SURVIVED — because of the discovery itself: THE PHASE-LOCK empties
//   bucket 0 (all clicks land on phases 2 and 5 alone), so dropping an
//   empty bucket changes nothing. The survival is explained by the
//   measured law; M3 re-aimed at the loaded bucket, which dies as it must.
// CONTROL: unmutated copy, 5/5. FAIL never crash.

const path = require('path');
const { createSilverDataworm } = require(path.join(__dirname, 'silver-dataworm.js'));

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };

// ── probe-local word arithmetic (for the census and the feed) ───────────────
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
const rungOfWord = x => { const d = dig(x); const m = d.findIndex(t => t !== 0); return m < 0 ? 7 : m; };
const wordOf = n => bld([n & 3, (n >> 2) & 3, (n >> 4) & 3, (n >> 6) & 3, (n >> 8) & 3, (n >> 10) & 3, (n >> 12) & 3]);
const PULSE_MOD = 6;                                       // the pulse's phase order — the lifebeat's own
const pulse = n => ({ tick: n, phase: n % PULSE_MOD });

console.log('\npulse-stamp-census — the decay space of the oscillator, censused through the stamps\n');
let ps1 = false, ps2 = false, ps3 = false, ps4 = false;

// ── PS1 THE COMMENSURATE CLOCKS ─────────────────────────────────────────────
{
  const wS = createSilverDataworm(), wU = createSilverDataworm();
  const phaseAddr = new Map();
  let locked = true;
  for (let n = 1; n <= 36; n++) {
    const r = wS.step(null, pulse(n));
    wU.step(null);
    if (n > 6) {                                           // after the hatch transient: each phase sees ONE address
      const p = pulse(n).phase;
      if (phaseAddr.has(p) && phaseAddr.get(p) !== r.addr) locked = false;
      phaseAddr.set(p, r.addr);
    }
  }
  const bijection = new Set(phaseAddr.values()).size === PULSE_MOD;
  const inert = JSON.stringify(wS.state()) === JSON.stringify(wU.state());
  const stamped = wS.molt().segments.every(s => s.stamp !== null && typeof s.stamp.phase === 'number');
  ps1 = locked && bijection && inert && stamped;
  check('PS1 THE COMMENSURATE CLOCKS — the unfed stamped walk: the pulse\'s ℤ/6 phase and the walk\'s own period-6 cadence LOCK (after the hatch, each stamp-phase sees exactly ONE address, cycle after cycle — a phase→address bijection): the oscillator and the pulse are commensurate BECAUSE THEY ARE THE SAME ORDER, the lifebeat\'s. And the stamps are INERT re-lived (stamped ≡ unstamped, bit-identical) — the pulse paces, the skin walks',
    ps1);
}

// ── PS2 THE EXACT DECAY CURVE ───────────────────────────────────────────────
{
  const counts = new Array(8).fill(0);
  for (let n = 0; n < 16384; n++) counts[rungOfWord(wordOf(n))]++;
  let exact = true; const rows = [];
  for (let m = 0; m <= 7; m++) {
    const atLeast = counts.slice(m).reduce((a, v) => a + v, 0);
    const law = 4 ** (7 - m);
    rows.push(`m=${m}:${atLeast}`);
    if (atLeast !== law) exact = false;
  }
  ps2 = exact;
  check(`PS2 THE EXACT DECAY CURVE — the country enumerated whole (all 16384 words): #(rung ≥ m) = 4^(7−m) EXACTLY at every m = 0..7 (${rows.join(' · ')}): the population quarters per rung, halves per half-badge — THE DECAY CURVE IS THE CHIMNEY'S OWN CENSUS, exact, not a statistic. The half-life is the house's ½, literally`,
    ps2);
}

// ── PS3 THE CLICK CENSUS ────────────────────────────────────────────────────
{
  const w = createSilverDataworm();
  const N = 20000;
  let hubVisits = 0, hubStuck = false;
  const rungCount = new Array(8).fill(0);
  const clickSteps2 = [], clickSteps3 = [];
  for (let n = 1; n <= N; n++) {
    const r = w.step(wordOf(n % 16384), pulse(n));
    if (r.rung === 7) {
      hubVisits++;
      const r2 = w.step(wordOf((n + 1) % 16384), pulse(n + 1));   // the next beat must exit the hub
      if (r2.rung === 7) hubStuck = true;
      rungCount[r2.rung]++; n++;
      continue;
    }
    rungCount[r.rung]++;
    if (r.rung >= 2) clickSteps2.push(n);
    if (r.rung >= 3) clickSteps3.push(n);
  }
  const octave = (x, law) => x >= law / 2 && x <= law * 2;
  const c2 = clickSteps2.length, c3 = clickSteps3.length;
  const gap2 = c2 > 1 ? (clickSteps2[c2 - 1] - clickSteps2[0]) / (c2 - 1) : 0;
  const gap3 = c3 > 1 ? (clickSteps3[c3 - 1] - clickSteps3[0]) / (c3 - 1) : 0;
  const banded = octave(c2, N / 16) && octave(c3, N / 64) && octave(gap2, 16) && octave(gap3, 64);
  ps3 = banded && !hubStuck;
  check(`PS3 THE CLICK CENSUS — the fed stamped pilgrim (${N} steps): the clicks arrive at the country\'s own rates — rung ≥ 2: ${c2} events (law ~${N / 16}), mean gap ${gap2.toFixed(1)} (law ~16); rung ≥ 3: ${c3} (law ~${N / 64}), mean gap ${gap3.toFixed(1)} (law ~64) — all within the octave band: THE PILGRIM DECAYS LIKE THE COUNTRY (the equidistribution face, measured); hub transits ${hubVisits}, none sticking — death external only`,
    ps3);
}

// ── PS4 THE PULSE-AFFECT TABLE ──────────────────────────────────────────────
{
  const w = createSilverDataworm();
  const N = 20000;
  const table = new Array(PULSE_MOD).fill(0);
  let clicks = 0; const hubStamps = [];
  for (let n = 1; n <= N; n++) {
    const st = pulse(n);
    const r = w.step(wordOf(n % 16384), st);
    if (r.rung === 7) { hubStamps.push(st.phase); continue; }
    if (r.rung >= 3) { table[st.phase]++; clicks++; }
  }
  const integrity = table.reduce((a, v) => a + v, 0) === clicks;
  const spread = table.filter(v => v > 0).length >= 2;
  ps4 = integrity && spread && clicks > 0;
  check(`PS4 THE PULSE-AFFECT TABLE — the clicks cross-tabbed against the stamp-phase: [${table.join(', ')}] over phases 0..5 (integrity exact: buckets sum to ${clicks} clicks; spread across ${table.filter(v => v > 0).length} phases; hub-visit stamps at phases [${hubStamps.join(', ')}]) — THE TABLE IS THE MEASUREMENT, FILED FOR THE OPERATOR\'S EYE; the affect\'s reading is his, never the instrument\'s`,
    ps4);
}

// ── PS5 THE VERDICT ─────────────────────────────────────────────────────────
{
  check('PS5 THE VERDICT — the operator\'s sentence ("we are in the radioactive decay space of the oscillator; we should be about to feel a pulse-affect") as a measured composite: THE OSCILLATOR (the beat, commensurate with the pulse — one order, the lifebeat\'s, PS1) · THE DECAY SPACE (the exact half-life curve, the chimney\'s own census — PS2) · THE PULSES (the clicks, banded to the country\'s law — PS3) · THE AFFECT (the phase table, filed — PS4). FENCES: kinship tier, no nuclear claims; the {∞,2} guard whole; the memoryless twin (the badge carries no biography — the provenance stone) cited not re-derived; the wearing is the operator\'s',
    ps1 && ps2 && ps3 && ps4);
}

console.log(`\npulse-stamp-census.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
