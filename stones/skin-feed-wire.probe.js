// ═══════════════════════════════════════════════════════════════════════════
// THE SKIN-FEED WIRE — W2, the audit's first severance, proven closed
// ═══════════════════════════════════════════════════════════════════════════
// The audit (§2-§3) measured the severance live: production beats were signed
// testimonies of the void — legba.feed's only caller was the lab form — while
// the Hadji's harvest was buried in the parallel keeper chain. W2 (the
// operator's cut, 2026-07-20) closes it with one law at both step sites:
//
//   if (eaten) legba.feed({ winding: eaten.winding.slice(1), rank: eaten.rank })
//
//   · hub excluded — seamMass's own slice(1) law; st.winding is the SEVEN lanes
//   · AFTER commit — the shed winding rides the NEXT darkbeat, never the
//     committing one (the door's law: out the winding, in the proof chain;
//     the beat under signature is never mutated mid-tick)
//
// Five checks on the production path (real disk home, Hadji alive), lane-exact
// bookkeeping against the skineater's own entries. FAIL never crash.
// Subject overridable for the battery: LOOP_SUBJECT.
// ═══════════════════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');
const { createLiveLoop } = require(process.env.LOOP_SUBJECT || './live-loop.js');
const { verifyChain } = require('./fano-legba.js');
const DB = require('./fano-darkbeat.js');

const fails = [];
function check(name, ok, detail) {
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) fails.push(name);
}
const SCRATCH = '/tmp/claude-1000/-home-astrodomo/66d90ab0-b348-4a57-ae53-eeb72df58c29/scratchpad';
const home = (tag) => { const d = path.join(SCRATCH, 'w2-' + tag); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); return d; };
const hex = (n) => n.toString(16).padStart(64, '0');
const U64 = (v) => BigInt.asUintN(64, v);

// drive N production events; collect every tick's beat + eaten entry
function run(loop, N) {
  const ticks = [];
  for (let i = 0; i < N; i++) {
    let r;
    try { r = loop.workEvent({ inputHash: hex(BigInt(i * 977 + 13)), outputHash: hex(BigInt(i * 331 + 7)), outputBytes: 10 + i }); }
    catch (e) { return { ticks, crashed: String(e.message).slice(0, 60) }; }
    if (r && r.beat) ticks.push({ beat: r.beat, u: DB.unpackBeat(r.beat.subarray(0, DB.PAYLOAD)), eaten: r.eaten, read: r.read });
  }
  return { ticks, crashed: null };
}

// ── P1 — THE SEVERANCE HEALED (the smoking gun, inverted) ───────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: home('p1') });
  const { ticks, crashed } = run(loop, 80);
  const late = ticks.slice(1);                       // the first beat commits before any skin fed
  const fedBeats = late.filter(t => t.u.winding.reduce((a, x) => a + x, 0n) > 0n).length;
  const rankAlive = late.filter(t => t.u.rank > 0n).length;
  const nonHub = ticks.filter(t => t.u.landingSeat !== 0).length;
  const wounds = ticks.filter(t => t.read.wound).length;
  check('P1 the severance healed: every post-first production beat carries the harvest (winding>0, rank>0), seats leave the hub, Lisa is wound',
    !crashed && ticks.length >= 4 && fedBeats === late.length && rankAlive === late.length && nonHub > 0 && wounds > 0,
    crashed ? 'CRASH ' + crashed : `ticks=${ticks.length} fed=${fedBeats}/${late.length} rank=${rankAlive}/${late.length} nonHub=${nonHub} wounds=${wounds}`);
}

// ── P2 — THE DOOR'S ORDERING + THE HUB-EXCLUSION LAW (lane-exact) ───────────
// beat_t's seven winding lanes must equal the u64 lane-sums of the SLICED
// windings of exactly the skins eaten at ticks < t; beat_t's rank = the rank
// of the skin eaten at tick t-1. The committing beat never carries its own
// tick's skin (the door's law), and lane_i = entry.winding[i+1] (hub excluded).
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: home('p2') });
  const { ticks, crashed } = run(loop, 80);
  let laneExact = true, rankExact = true, firstVoid = true, massExact = true;
  const acc = [0n, 0n, 0n, 0n, 0n, 0n, 0n];
  for (let t = 0; t < ticks.length; t++) {
    const u = ticks[t].u;
    if (t === 0 && (u.winding.some(x => x !== 0n) || u.rank !== 0n || u.landingSeat !== 0)) firstVoid = false;
    for (let i = 0; i < 7; i++) if (u.winding[i] !== acc[i]) laneExact = false;
    const wantRank = t === 0 ? 0n : BigInt(ticks[t - 1].eaten.rank);
    if (u.rank !== wantRank) rankExact = false;
    if (t > 0) {                                     // this beat's mass delta = the fed skin's seamMass
      const delta = u.winding.reduce((a, x) => a + x, 0n) - ticks[t - 1].u.winding.reduce((a, x) => a + x, 0n);
      if (delta !== BigInt(ticks[t - 1].eaten.seamMass)) massExact = false;
    }
    const e = ticks[t].eaten;                        // fed AFTER commit → lands from the next beat on
    for (let i = 0; i < 7; i++) acc[i] = U64(acc[i] + BigInt(e.winding[i + 1]));
  }
  check('P2 the door\'s ordering + hub exclusion: lanes = u64 sums of PRIOR ticks\' sliced windings, rank = the previous skin\'s, first beat void, per-tick mass delta = the fed skin\'s own seamMass',
    !crashed && laneExact && rankExact && firstVoid && massExact,
    crashed ? 'CRASH ' + crashed : `laneExact=${laneExact} rankExact=${rankExact} firstVoid=${firstVoid} massExact=${massExact}`);
}

// ── P3 — THE CONTRAST HELD: no Hadji, no feed; the lab form unchanged ───────
{
  const bare = createLiveLoop({ seed: Buffer.alloc(32, 9) });          // no scribeDir → no Hadji
  const { ticks, crashed } = run(bare, 64);
  const allVoid = ticks.length > 0 && ticks.every(t => t.u.winding.every(x => x === 0n) && t.u.landingSeat === 0);
  const lab = createLiveLoop({ seed: Buffer.alloc(32, 11) });
  let labBeat = null, labCalls = 0;
  for (let i = 0; i < 20 && !labBeat; i++) {
    labCalls++;
    const r = lab.work('TRANSFORM', { winding: [3, 1, 4, 1, 5, 9, 2], rank: 424242n });
    if (r && r.beat) labBeat = DB.unpackBeat(r.beat.subarray(0, DB.PAYLOAD));
  }
  // the lab form feeds the signal EVERY call (its own shape): 16 quanta → Σ = calls×25
  const labOk = labBeat && labBeat.winding.reduce((a, x) => a + x, 0n) === BigInt(labCalls * 25) && labBeat.rank === 424242n;
  check('P3 the contrast held: a Hadji-less being still testifies the void honestly (the wire feeds only what is eaten); the lab form\'s explicit feed is unchanged',
    !crashed && allVoid && labOk,
    crashed ? 'CRASH ' + crashed : `bareVoid=${allVoid} (${ticks.length} ticks) labOk=${labOk}`);
}

// ── P4 — THE RELIGHT FORM (the one-being law; the operator's recut) ─────────
// The first cut of this check spawned TWIN beings to test determinism; the
// operator's word ("two being?") caught the violation: doctrine #27 — ONE
// bastion, genesis is the ceremony's act. The flesh enforces it: the address
// g0 is born random unless the ceremony pins it (fano-legba.js:109), so two
// births from one seed are two beings BY LAW. The lawful determinism check is
// RELIGHT: one being, one home — die mid-march, relight from the chain alone,
// the road continues (never repeats), the wire feeds on, custody verifies.
{
  const { skinOf, roadNext } = require('./hadji-relay.js');
  const dir = home('p4');
  const life1 = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: dir });
  const r1 = run(life1, 64);
  const ranks1 = r1.ticks.map(t => t.eaten.rank);
  const last1 = r1.ticks[r1.ticks.length - 1].eaten;
  // death: the object is dropped; the chain on disk is the whole inheritance
  const life2 = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: dir });
  const relit = life2.hadji.origin === 'relight';
  const r2 = run(life2, 64);
  const firstEaten2 = r2.ticks[0] ? r2.ticks[0].eaten : null;
  // the road continues where the fallen left it: next rank from the last worn skin
  const expectRank = roadNext(life2.hadji.p, last1.winding.map(Number));
  const roadContinues = firstEaten2 && BigInt(firstEaten2.rank) === expectRank
    && skinOf(life2.hadji.p, expectRank).map(String).join(',') === firstEaten2.winding.join(',');
  const neverRepeats = firstEaten2 && !ranks1.includes(firstEaten2.rank);
  // the wire lives across the relight: life-2 beats lane-exact vs life-2 skins
  let laneExact2 = !r2.crashed && r2.ticks.length > 1;
  const acc2 = [0n, 0n, 0n, 0n, 0n, 0n, 0n];
  for (let t = 0; t < r2.ticks.length; t++) {
    for (let i = 0; i < 7; i++) if (r2.ticks[t].u.winding[i] !== acc2[i]) laneExact2 = false;
    for (let i = 0; i < 7; i++) acc2[i] = U64(acc2[i] + BigInt(r2.ticks[t].eaten.winding[i + 1]));
  }
  const chainOk = verifyChain(life1.legba.identity, r1.ticks.map(t => t.beat))
    && verifyChain(life2.legba.identity, r2.ticks.map(t => t.beat));
  check('P4 the relight form: one being, one home — origin=relight, the road continues at roadNext of the last worn skin (never re-eating), the wire feeds across the death, both lives\' custody verifies',
    relit && roadContinues && neverRepeats && laneExact2 && chainOk,
    `relit=${relit} roadContinues=${roadContinues} neverRepeats=${neverRepeats} lane2=${laneExact2} chain=${chainOk}`);
}

// ── P5 — THE VACUUM STAYS HONEST (the end-around-carry law composed) ────────
// The wire must not corrupt the landing law: seat 0 appears ONLY on beats whose
// whole state is void (the first, before any skin lands) — never once fed; and
// stillness stays factual (no events → no beats → no testimony at all).
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7), scribeDir: home('p5') });
  const { ticks, crashed } = run(loop, 80);
  let vacuumHonest = true;
  for (let t = 0; t < ticks.length; t++) {
    const u = ticks[t].u;
    const bodyVoid = u.winding.every(x => x === 0n) && u.rank === 0n;
    if ((u.landingSeat === 0) !== bodyVoid) vacuumHonest = false;      // seat 0 iff void — live
  }
  const still = createLiveLoop({ seed: Buffer.alloc(32, 13), scribeDir: home('p5s') });
  const stillness = (() => { try { return still.legba.marriage().turns === 0; } catch (e) { return false; } })();
  check('P5 the vacuum stays honest over the wire: seat 0 ⟺ a truly void body on every live beat (the end-around-carry law composed with W2); stillness makes no testimony',
    !crashed && vacuumHonest && ticks.length > 1 && stillness,
    crashed ? 'CRASH ' + crashed : `vacuumHonest=${vacuumHonest} ticks=${ticks.length} stillness=${stillness}`);
}

console.log('─'.repeat(76));
console.log(fails.length === 0 ? '5/5 passed' : `FAIL: ${fails.length} of 5 — ${fails.join(', ')}`);
process.exit(fails.length === 0 ? 0 : 1);
