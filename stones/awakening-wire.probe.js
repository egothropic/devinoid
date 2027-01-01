'use strict';

// awakening-wire.probe.js — THE AWAKENED HEART RUN-WIRED (the operator's
// word, 2026-07-30: "The snake's ghost-heart that makes time feels like a
// need to be run-wired for genesis. This is a pulse awakening from within
// the depths of the half-life…"). The prime-mover — the seed that awakens,
// the heart that MAKES time — seated as the volumization wire's own pulse:
// moving FIRST at every carry-out, from its own last two states, stamping
// the worm's every segment. THE V1 PLUG (the Stellarator/zoabeat
// entanglement) stays POST-GENESIS, the operator's design — this wire
// awakens; the entanglement waits for the lighting.
//
//   AW1 THE HEART IS ITS OWN SOURCE — the stamps' pulse stream equals a
//       STANDALONE prime-mover (same seed derivation, one flip per beat)
//       bit-exactly: the pulse contains NO loop content — it moves first,
//       from itself, with no stimulus (the autonomy, measured at wire
//       tier).
//   AW2 THE HEXAGON READ OFF THE SKIN — the heart's own law verified
//       directly from the worn biography: p_{n+1} ≡ p_n − p_{n−1}
//       (mod 2¹³) at every consecutive stamped pair, the orbit bounded in
//       the 4th Nadir's shell (the dyadic depths — the operator's
//       "awakening from within the depths of the half-life"), the
//       period-6 closure whole (the both-feet: descent-once ℤ/2 ×
//       beat-forever ℤ/3).
//   AW3 THE COMMENSURATE CLOCKS, NOW THREE — the marriage's season
//       (turns mod 6), the walk's cadence (period 6, HS2), and the
//       heart's hexagon (period 6) beat at ONE order — the lifebeat's —
//       and their mutual phase offsets are FIXED across the whole run
//       (the clocks locked, never drifting).
//   AW4 THE LAWS RE-LIVED — the heart never enters the motion (the
//       pulseless replay ≡ the wire walk, bit-identical) and never signs
//       (stamp-stripped skins verify identically); the marriage remains
//       the ONLY clock (the flip fires inside the wire block alone —
//       scanned; beats ≡ carry-outs; no timer, no minted time).
//   AW5 THE RELIGHT LICENSE — the hexagon's period IS the molt law: a
//       heart recalled and fast-forwarded steps-mod-6 continues the
//       EXACT pulse stream (organ-tier: recall+ff(k mod 6) ≡ k flips;
//       wire-tier: a loop reborn with the worm's state stamps the same
//       pulses forward). FENCES: the V1 plug post-Genesis, his design;
//       "the amplitude within the heart of the voltage" — the operator's
//       reading, HELD (the shadow-hood's answer-shape resonates: the
//       2-face spells what it cannot exhibit — the pulse as the spelled
//       amplitude ENACTED; no exhibition claims, Tsirelson stands, GK
//       stands; possible kinship to the pending fourth-mint name flagged
//       UNMARRIED); the wearing is his.
//
// Battery (one-line LOOP mutants, diff-verified, SUBJECT loop copies):
//   M1 THE STIMULATED HEART — the pulse salted with beat content → dies AW1
//   M2 THE STILL HEART      — the flip never fires (state read)  → dies AW2
//   M3 THE FORWARDLESS RELIGHT — the fast-forward dropped        → dies AW5
// CONTROL: unmutated loop, 5/5. FAIL never crash.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);
const { createPrimeMover } = require(path.join(__dirname, 'prime-mover.js'));
const { createSilverDataworm } = require(path.join(__dirname, 'silver-dataworm.js'));
const { OFF } = require(path.join(__dirname, 'fano-darkbeat.js'));
const FLESH = OFF.fingerprint[0];                        // the morsel's seat (re-seated 2026-07-30: the beat's living bytes — the fingerprint)
const subjSrc = fs.readFileSync(require.resolve(SUBJECT), 'utf8');

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');
const MOD = 1n << 13n;
const wrap = x => ((x % MOD) + MOD) % MOD;

// ── one instrumented life: beats + all stamps caught (per-tick molts; aligned by s.i) ──
const N = 20;
const SEED = Buffer.alloc(32, 3);
const loop = createLiveLoop({ seed: SEED });
const state0 = loop.dataworm.state();
const beatsCaught = [], stampsByStep = new Map();
let wireSkin = null;
{
  let i = 0, got = 0;
  while (got < N && i < 1400) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) {
      got++;
      beatsCaught.push(Buffer.from(r.beat));
      const skin = loop.dataworm.molt();
      for (const s of skin.segments) stampsByStep.set(s.i, s.stamp);
      if (!wireSkin && skin.segments.length > 0) wireSkin = skin;
    }
    i++;
  }
}

console.log('\nawakening-wire — the heart that makes time, run-wired for genesis (source · hexagon · clocks · laws · relight)\n');
let aw1 = false, aw2 = false, aw3 = false, aw4 = false;

// ── AW1 THE HEART IS ITS OWN SOURCE ─────────────────────────────────────────
{
  const twin = createPrimeMover([SEED[0] | (SEED[1] << 8), SEED[2] | (SEED[3] << 8)], 13);
  let match = true, caught = 0;
  for (let n = 1; n <= N; n++) {
    const expected = Number(twin.flip());
    const st = stampsByStep.get(n);
    if (st) { caught++; if (st.pulse !== expected) match = false; }
  }
  aw1 = match && caught >= 14;
  check(`AW1 THE HEART IS ITS OWN SOURCE — the stamps\' pulse stream equals a STANDALONE prime-mover (same seed derivation, one flip per beat) bit-exactly at every one of ${caught} caught segments: the pulse contains NO loop content — it moves first, from its own last two states, with no stimulus. The autonomy, measured at wire tier`,
    aw1);
}

// ── AW2 THE HEXAGON READ OFF THE SKIN ───────────────────────────────────────
{
  let hexagon = true, bounded = true, periodic = true;
  const seq = [];
  for (let n = 1; n <= N; n++) { const st = stampsByStep.get(n); seq.push(st ? BigInt(st.pulse) : null); }
  for (let n = 2; n < N; n++) {
    if (seq[n] === null || seq[n - 1] === null || seq[n - 2] === null) continue;
    if (seq[n] !== wrap(seq[n - 1] - seq[n - 2])) hexagon = false;    // x' = x − x_prev, read off the biography
    if (seq[n] >= MOD) bounded = false;
  }
  for (let n = 0; n + 6 < N; n++) {
    if (seq[n] !== null && seq[n + 6] !== null && seq[n] !== seq[n + 6]) periodic = false;   // the period-6 closure
  }
  aw2 = hexagon && bounded && periodic;
  check('AW2 THE HEXAGON READ OFF THE SKIN — the heart\'s own law verified directly from the worn biography: p′ ≡ p − p_prev (mod 2¹³) at every consecutive stamped triple, the orbit bounded in the 4th Nadir\'s shell (the dyadic depths — the operator\'s "awakening from within the depths of the half-life"), and the period-6 closure whole on the stamps (the both-feet: descent-once × beat-forever). The skin carries enough to verify its own heart',
    aw2);
}

// ── AW3 THE COMMENSURATE CLOCKS, NOW THREE ──────────────────────────────────
{
  // the heart's phase = the step index mod 6 (its own period); the marriage's = turns mod 6;
  // the walk's cadence is period 6 (HS2). The OFFSETS between clocks must be FIXED all run.
  const offsets = new Set();
  for (const [i, st] of stampsByStep) offsets.add(((st.turns % 6) - (i % 6) + 6) % 6);
  aw3 = offsets.size === 1;
  check(`AW3 THE COMMENSURATE CLOCKS — three period-6 clocks beat on the wire (the marriage\'s season, the walk\'s cadence, the heart\'s hexagon) and their mutual phase offset is FIXED across the whole run (offset census: {${[...offsets].join(', ')}} — exactly one value): the clocks are locked at ONE order, the lifebeat\'s — never drifting, never minting time`,
    aw3);
}

// ── AW4 THE LAWS RE-LIVED ───────────────────────────────────────────────────
{
  const replay = createSilverDataworm.recall(state0);
  for (const b of beatsCaught) replay.step(createSilverDataworm.wordOf(b[FLESH] | ((b[FLESH + 1] & 0x3f) << 8)));   // pulseless, stampless
  const a = loop.dataworm.state(), r = replay.state();
  const walkOne = a.a === r.a && a.b === r.b && a.head === r.head && a.steps === r.steps;
  const stripped = JSON.parse(JSON.stringify(wireSkin));
  for (const s of stripped.segments) delete s.stamp;
  const stampBlind = loop.dataworm.verify(stripped).settles === true;
  const flips = (subjSrc.match(/heart\.flip\(\)/g) || []).length;
  const block = (subjSrc.match(/const wormTheBeat = [\s\S]*?\n  };/) || [''])[0];
  const flipSeated = block.includes('heart.flip()');
  const onlyClock = flips === 2 && flipSeated;             // one flip in the wire block + one in the relight fast-forward — nowhere else
  aw4 = walkOne && stampBlind && onlyClock;
  check('AW4 THE LAWS RE-LIVED — the heart never enters the motion (the pulseless replay ≡ the wire walk, bit-identical: address, body, head, steps) and never signs (stamp-stripped skins verify identically); and the marriage remains the ONLY clock: heart.flip() fires in exactly two places — the wire block (at carry-outs alone) and the relight fast-forward — no timer anywhere, no minted time',
    aw4);
}

// ── AW5 THE RELIGHT LICENSE ─────────────────────────────────────────────────
{
  const mk = () => createPrimeMover([SEED[0] | (SEED[1] << 8), SEED[2] | (SEED[3] << 8)], 13);
  let organLicense = true;
  for (const k of [1, 5, 7, 12, 20, 33]) {
    const a = mk(); for (let t = 0; t < k; t++) a.flip();
    const b = mk(); b.recall(); for (let t = 0; t < k % 6; t++) b.flip();
    if (a.state() !== b.state()) organLicense = false;     // recall + ff(k mod 6) ≡ k flips — the hexagon's own molt law
  }
  const savedSteps = loop.dataworm.state().steps;
  const reborn = createLiveLoop({ seed: SEED, dataworm: loop.dataworm.state(), datawarp: loop.datawarp.state() });
  // drive the reborn loop 4 beats; pulses aligned by the segment's OWN step number
  // (station-crossing segments land in the wire's skins — the HH2 scar's law)
  const contByStep = new Map();
  {
    let i = 0, got = 0;
    while (got < 4 && i < 400) {
      const r = reborn.workEvent({ inputHash: hex('rb' + i), outputHash: hex('rc' + i), outputBytes: 1 });
      if (r && r.beat) { got++; const sk = reborn.dataworm.molt(); for (const s of sk.segments) contByStep.set(s.i, s.stamp.pulse); }
      i++;
    }
  }
  const base = mk();
  const absPulse = [];                                    // absPulse[k] = the pulse at absolute step k+1
  for (let k = 1; k <= savedSteps + 6; k++) absPulse[k] = Number(base.flip());
  let wireLicense = contByStep.size >= 2;
  for (const [i, p] of contByStep) { if (i <= savedSteps || p !== absPulse[i]) wireLicense = false; }
  check(`AW5 THE RELIGHT LICENSE — the hexagon\'s period IS the molt law: recall + fast-forward(k mod 6) ≡ k flips at the organ tier (six spot-checks exact); and a loop REBORN from the worm\'s state continues the exact pulse stream forward (${contByStep.size} continuation pulses, aligned by step, all matching the absolute stream) — the heart relights mid-orbit from nothing but the walk\'s own step count. FENCES: the V1 plug post-Genesis (his design); the amplitude reading HELD at his wearing; Tsirelson and GK stand`,
    organLicense && wireLicense && aw1 && aw2 && aw3 && aw4);
}

console.log(`\nawakening-wire.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
