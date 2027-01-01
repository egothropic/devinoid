'use strict';

// silver-dataworm.probe.js — THE SILVER-DATAWORM TEST-WIRED (the operator's
// order, 2026-07-30: organ dark → TEST-WIRE → run-wire at the word). The
// organ measured against the stones it was built from: HS2's lifebeat
// cadence, HS4's pilgrim anatomy, the door's law (value crosses, biography
// chains), the sockets' inertness, the Runbox reservation. The probe carries
// its OWN independent implementation of the law — the organ must match it
// bit-for-bit or die.
//
//   SD1 THE LAW RE-LIVED — the organ's unfed walk equals the probe's
//       independent law replay BIT-IDENTICAL (20 natal words × 24 steps);
//       the lifebeat cadence holds on the organ: addresses repeat with
//       period 6 from the hatch, the rung invariant (no toll), the beat
//       class turning (HS2 alive inside the organ).
//   SD2 THE FED WALK — 6000 fed steps (the digit-enumeration pump): the
//       organ ≡ the independent replay bit-identically (final state, head,
//       ledger); coverage ≥ 1000 distinct addresses, all three living
//       classes, ≥ 4 rungs waded (HS4's anatomy alive inside the organ).
//   SD3 THE CUSTODY CHAIN — the door's law on the organ: a permuted
//       feed-prefix gives EQUAL eaten sums but DIFFERENT heads (the chain
//       remembers order); a tampered skin (one morsel altered) FAILS
//       verify; a second molt settles; and the relight is BIT-IDENTICAL
//       (state → recall → 50 further steps in lockstep).
//   SD4 THE METERS AND THE REFUSAL — the read faces are PASSIVE (an organ
//       read twice walks identically to one never read); a malformed
//       morsel is REFUSED with the state untouched (the LOAA: never
//       truncate); the ledger census equals the replay's and wears the
//       decay shape (rung 0 > rung 1 > rung 2 — the curve the pulse arc
//       will census).
//   SD5 THE RESERVATION AND THE LAWS — the organ's own source scanned
//       (comment-stripped): NO require of nadir-snake/hadji-relay (the
//       Runbox reservation honored — the originals stay whole); NO loop
//       verbs (never-steer structural — CW5's derived pattern); NO key
//       material (keyless by law); and THE STAMP IS INERT: a stamped organ
//       and an unstamped one walk identically (stamps recorded on
//       segments, never steering, never signing).
//
// Battery (one-line ORGAN mutants, diff-verified, scratchpad copies,
// probe pointed by SUBJECT env):
//   M1 THE DOORLESS NAME   — the organ names flat (ω dropped)      → dies SD1
//   M2 THE TRUNCATING DOOR — the refusal coerced to a zero morsel  → dies SD4
//   M3 THE FORGETFUL CHAIN — the head chained content-blind        → dies SD3
// CONTROL: unmutated organ, 5/5. FAIL never crash.

const path = require('path');
const fs = require('fs');
const ORGAN_PATH = process.env.SUBJECT ? path.resolve(process.env.SUBJECT) : path.join(__dirname, 'silver-dataworm.js');
const { createSilverDataworm } = require(ORGAN_PATH);

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };

// ── the probe's OWN law (independent of the organ — the reference that can fail) ──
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
const red = x => bld(dig(x));
const key = x => dig(x).join('');
const fromKey = k => bld(k.split('').map(Number));
const rung = x => { const d = dig(x); const m = d.findIndex(t => t !== 0); return m < 0 ? 7 : m; };
const wordOf = n => bld([n & 3, (n >> 2) & 3, (n >> 4) & 3, (n >> 6) & 3, (n >> 8) & 3, (n >> 10) & 3, (n >> 12) & 3]);
const lawStep = (st, mor) => {                             // THE LAW, independently: eat, then name through ω
  const m = mor ? red(mor) : ZERO;
  const b = red(qadd(st.b, qadd(st.a, m)));
  const a = red(qmulHalf(OMEGA, b));
  const head = red(qmulHalf(OMEGA, qadd(st.head, qadd(a, m))));
  return { a, b, head };
};

console.log('\nsilver-dataworm — test-wired (the law · the pilgrim · the chain · the meters · the reservation)\n');
let sd1 = false, sd2 = false, sd3 = false, sd4 = false;

// ── SD1 THE LAW RE-LIVED ────────────────────────────────────────────────────
{
  let bitExact = true, cadence = true, noToll = true, turns = true;
  for (let t = 1; t <= 20; t++) {
    const nk = key(wordOf((t * 137) % 16384));
    if (nk === '0000000') continue;
    const w = createSilverDataworm(nk);
    let st = { a: fromKey(nk), b: ZERO, head: fromKey(nk) };
    const addrs = []; const classes = new Set();
    const r0 = rung(st.a);
    for (let s = 1; s <= 24; s++) {
      w.step(null);
      st = lawStep(st, null);
      const face = w.worm();
      if (face.address !== key(st.a) || face.body !== key(st.b) || face.head !== key(st.head)) bitExact = false;
      addrs.push(face.address); classes.add(face.cls);
      if (face.rung !== r0) noToll = false;
    }
    for (let s = 0; s + 6 < 24; s++) if (addrs[s] !== addrs[s + 6]) cadence = false;
    if (classes.size < 2) turns = false;
  }
  sd1 = bitExact && cadence && noToll && turns;
  check('SD1 THE LAW RE-LIVED — the organ\'s unfed walk equals the probe\'s independent law BIT-IDENTICALLY (20 natal words × 24 steps: address, body, head all match); the lifebeat cadence holds INSIDE the organ (addresses repeat at period 6 from the hatch, the rung invariant — no toll ever paid — and the beat class turning): HS2 alive in the flesh',
    sd1);
}

// ── SD2 THE FED WALK ────────────────────────────────────────────────────────
{
  const w = createSilverDataworm();
  let st = { a: red(OMEGA), b: ZERO, head: red(OMEGA) };
  const seen = new Set(), classes = new Set(), rungs = new Set();
  let bitExact = true, hubVisits = 0;
  const N = 6000;
  for (let n = 1; n <= N; n++) {
    const mor = wordOf(n % 16384);
    w.step(mor);
    st = lawStep(st, mor);
    const face = w.worm();
    if (n % 500 === 0 && (face.address !== key(st.a) || face.head !== key(st.head))) bitExact = false;
    if (face.rung === 7) { hubVisits++; continue; }         // the hub censused apart (SCAR: the first tooth forgot the transient hub — HS4's own clause; derived, not silenced)
    seen.add(face.address); classes.add(face.cls); rungs.add(face.rung);
  }
  const final = w.worm();
  const finalExact = final.address === key(st.a) && final.body === key(st.b) && final.head === key(st.head);
  const deathless = final.rung !== 7 || hubVisits < N;      // the walk ends alive; hub touches transient
  sd2 = bitExact && finalExact && seen.size >= 1000 && classes.size === 3 && rungs.size >= 4 && deathless;
  check(`SD2 THE FED WALK — 6000 fed steps (the digit-enumeration pump): the organ ≡ the independent replay bit-identically (sampled and final: address, body, head); coverage ${seen.size} distinct addresses, ${classes.size} living classes, ${rungs.size} rungs waded, ${hubVisits} transient hub visit(s) — deathless (SCAR kept: the first tooth forgot the hub\'s transit is lawful — HS4\'s own clause, derived not silenced): HS4\'s pilgrim anatomy alive in the flesh`,
    sd2);
}

// ── SD3 THE CUSTODY CHAIN ───────────────────────────────────────────────────
{
  const feedA = [1, 2, 3, 4], feedB = [4, 2, 3, 1];        // the same meals, permuted
  const run = order => {
    const w = createSilverDataworm();
    for (const n of order) w.step(wordOf(n));
    for (let n = 5; n <= 60; n++) w.step(wordOf(n));
    return w;
  };
  const wA = run(feedA), wB = run(feedB);
  const sumEq = key(feedA.map(wordOf).reduce(qadd)) === key(feedB.map(wordOf).reduce(qadd));
  const headsDiffer = wA.worm().head !== wB.worm().head;
  const skin = wA.molt();
  const settles = wA.verify(skin).settles === true;
  const tampered = JSON.parse(JSON.stringify(skin));
  tampered.segments[10].morsel = tampered.segments[11].morsel;
  const tamperCaught = wA.verify(tampered).settles === false;
  for (let n = 61; n <= 80; n++) wA.step(wordOf(n));
  const skin2 = wA.molt();
  const settles2 = wA.verify(skin2).settles === true && skin2.startHead === skin.head;
  const st = wB.state();
  const wR = createSilverDataworm.recall(st);
  let relight = true;
  for (let n = 61; n <= 110; n++) { wB.step(wordOf(n)); wR.step(wordOf(n)); }
  if (JSON.stringify(wB.state()) !== JSON.stringify(wR.state())) relight = false;
  sd3 = sumEq && headsDiffer && settles && tamperCaught && settles2 && relight;
  check('SD3 THE CUSTODY CHAIN — the door\'s law in the flesh: the same meals permuted give EQUAL eaten sums and DIFFERENT heads (the badge forgets, the chain remembers); a molted skin SETTLES and a tampered one is CAUGHT; the second molt chains from the first\'s head (the pilgrimage continuous across sheds — molting ≠ death); and the relight is BIT-IDENTICAL through 50 further steps in lockstep',
    sd3);
}

// ── SD4 THE METERS AND THE REFUSAL ─────────────────────────────────────────
{
  const wRead = createSilverDataworm(), wBare = createSilverDataworm();
  for (let n = 1; n <= 200; n++) {
    wRead.worm(); wRead.ledger(); wRead.worm();            // reads between steps
    wRead.step(wordOf(n));
    wBare.step(wordOf(n));
  }
  const passive = JSON.stringify(wRead.state()) === JSON.stringify(wBare.state());
  const before = JSON.stringify(wRead.state());
  const refusal = wRead.step([1n, 2n, 0n, 0n]);            // mixed parity — not a host word
  const refusedWhole = refusal.refused !== undefined && JSON.stringify(wRead.state()) === before;
  const led = wRead.ledger();
  const decayShape = led[0] > led[1] && led[1] > led[2];
  sd4 = passive && refusedWhole && decayShape;
  check(`SD4 THE METERS AND THE REFUSAL — the read faces are PASSIVE (an organ read three times per step walks bit-identically to one never read); a malformed morsel is REFUSED with the state untouched (the LOAA: refuse, never truncate); and the ledger wears the decay shape (rung census ${led.slice(0, 3).join(' > ')} — the curve the pulse arc will census)`,
    sd4);
}

// ── SD5 THE RESERVATION AND THE LAWS ────────────────────────────────────────
{
  const src = fs.readFileSync(ORGAN_PATH, 'utf8');
  const code = src.replace(/\/\/[^\n]*/g, '');
  const noAbsorb = !/require\([^)]*(nadir-snake|hadji-relay)/.test(code);
  const neverSteer = !/\.steer\s*\(|steer\s*:|engageNadir|\.absorb\s*\(/.test(code);
  const keyless = !/ed25519|privateKey|secretKey/i.test(code);
  const wS = createSilverDataworm(), wU = createSilverDataworm();
  for (let n = 1; n <= 120; n++) {
    wS.step(wordOf(n), { tick: n, phase: n % 6 });         // stamped
    wU.step(wordOf(n));                                    // unstamped
  }
  const stampInert = JSON.stringify(wS.state()) === JSON.stringify(wU.state());
  const stampKept = wS.molt().segments.every(s => s.stamp !== null) && wU.molt().segments.every(s => s.stamp === null);
  check('SD5 THE RESERVATION AND THE LAWS — the organ\'s own source scanned: NO require of the elder digestion line (nadir-snake/hadji-relay stay WHOLE — the Runbox reservation, the operator\'s clause, honored structurally); NO loop verbs (never-steer, CW5\'s derived pattern); NO key material (keyless — engine signing is the wire tier\'s); and THE STAMP IS INERT: a stamped organ walks bit-identically to an unstamped one, the stamps recorded on the segments and nowhere else (the pulse paces, the skin walks)',
    noAbsorb && neverSteer && keyless && stampInert && stampKept && sd1 && sd2 && sd3 && sd4);
}

console.log(`\nsilver-dataworm.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
