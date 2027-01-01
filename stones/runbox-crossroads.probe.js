'use strict';

// runbox-crossroads.probe.js — THE CROSSROADS STONE (the operator's word,
// 2026-07-24: "Crossroads is a great term, let's cut it"). The Runbox's
// first stone: the vessel live over stdio (single-writer by construction),
// a NODE cargo boxed first (the box cargo-agnostic; Bun a cargo swap), the
// scope's pre-registered teeth RB1–RB5 exactly as named before the cut.
//
//   RB1 THE ROUND TRIP — the seed crosses, both tongues regenerate, the
//       digests match bit-identical (the reference law live on the wire).
//   RB2 THE CUSTODY CHAIN — every crossing linked + fsync'd as it crosses;
//       one tampered entry kills the walk; the head exposed as the hook.
//   RB3 THE CLOCKLESS BOX — no timer in the box OR the cargo (source-
//       scanned); opened stillness moves nothing (arrival the only mover).
//   RB4 THE MOLT — the cargo killed mid-run; relight from head + seed; the
//       pending run completes; the chain file carries every crossing.
//   RB5 THE VOLUME CENSUS — only the four species ever cross; a
//       non-species is REFUSED at the seam before the wire; the type is a
//       14-bit word, refused never truncated.
//
// Battery (verify-applied, one-line, scratchpad-homed):
//   M1 species-blind seam (the gate waves anything through) — dies at RB5
//   M2 clocked box (a timer smuggled in)                    — dies at RB3
//   M3 frozen head (the chain never links)                  — dies at RB2/RB4
// CONTROL: the unmutated organ, 5/5.
//
// SCAR KEPT: the first write of this probe was severed mid-line by a
// compaction (line 57, "await box.") — rewritten whole from the scope's
// pre-registration, not from the summary's memory of it.

const fs = require('fs');
const path = require('path');
const SUBJECT = process.env.SUBJECT || './runbox.js';
const { createRunbox } = require(SUBJECT);

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
const SCRATCH = '/tmp/claude-1000/-home-astrodomo/66d90ab0-b348-4a57-ae53-eeb72df58c29/scratchpad';
const ground = (tag) => { const d = path.join(SCRATCH, 'runbox-' + tag); fs.rmSync(d, { recursive: true, force: true }); return d; };
const watchdog = setTimeout(() => { console.error('watchdog: the probe hung — a crossing never came home'); process.exit(1); }, 30000);

(async () => {
  console.log('\nrunbox-crossroads — the first stone (SUBJECT: ' + SUBJECT + ')\n');

  // RB1 — the round trip
  {
    const box = createRunbox({ dir: ground('rb1') }).open();
    const proof = await box.cross('SEED', 47, 'the first run through the crossroads');
    const local = box.localDigest('the first run through the crossroads');
    const match = proof.species === 'PROOF' && proof.digest === local && proof.digest.length > 0;
    box.close();
    console.log(`  seed crossed, cargo regenerated, digests bit-identical (${match})`);
    check('RB1 THE ROUND TRIP — both tongues regenerate the seed; only digests cross back; bit-identical (the reference law live on the wire)', match);
  }

  // RB2 — the custody chain
  {
    const dir = ground('rb2');
    const box = createRunbox({ dir }).open();
    await box.cross('SEED', 1, 'alpha');
    await box.cross('DEPOSIT', 2, 'beta');
    await box.cross('BEAT', 3, 'tick');                       // the silent species rides the chain too
    const entries = box.log();
    const linked = box.verifyWalk(entries) === true && box.head() !== 'genesis';
    const disk = fs.readFileSync(path.join(dir, 'crossings.chain'), 'utf8').trim().split('\n');
    const diskWhole = disk.length === entries.length && disk.every((l, k) => JSON.parse(l).head === entries[k].head);
    const tampered = box.log(); tampered[1].digest = 'a forged proof';
    const caught = box.verifyWalk(tampered) === false;
    box.close();
    console.log(`  ${entries.length} crossings linked+fsync'd (${linked}); disk chain byte-for-head faithful (${diskWhole}); one forged proof kills the walk (${caught})`);
    check('RB2 THE CUSTODY CHAIN — every crossing linked as it crosses; the disk chain is the truth; one tampered entry kills the walk; the head exposed', linked && diskWhole && caught);
  }

  // RB3 — the clockless box
  {
    const subjPath = require.resolve(SUBJECT);
    const cargoSrcPath = path.join(path.dirname(subjPath), 'runbox-cargo.js');
    const clock = /setInterval|setTimeout|setImmediate|Date\.now|performance\.now|hrtime/;
    const boxStill = !clock.test(fs.readFileSync(subjPath, 'utf8'));
    const cargoStill = !clock.test(fs.readFileSync(cargoSrcPath, 'utf8'));
    const box = createRunbox({ dir: ground('rb3') }).open();
    const silent = box.log().length === 0 && box.inFlight() === 0;   // opened, nothing arrived — nothing moved
    box.close();
    console.log(`  box source clockless (${boxStill}); cargo source clockless (${cargoStill}); opened stillness = silence (${silent})`);
    check('RB3 THE CLOCKLESS BOX — no timer in box or cargo (scanned); arrival is the only mover; stillness is silence, honestly', boxStill && cargoStill && silent);
  }

  // RB4 — the molt
  {
    const dir = ground('rb4');
    const box = createRunbox({ dir }).open();
    const run = box.cross('SEED', 100, 'the molt survivor');   // in flight...
    box.kill();                                                // ...and the box dies mid-run, same tick
    const held = box.inFlight() === 1;                         // the run is not lost — the chain holds it
    box.relight();                                             // head + seed: respawn, re-cross the pending
    const proof = await run;
    const match = proof.digest === box.localDigest('the molt survivor');
    const chainWhole = box.verifyWalk(box.log()) === true;
    const diskLines = fs.readFileSync(path.join(dir, 'crossings.chain'), 'utf8').trim().split('\n').length;
    const diskWhole = diskLines === box.log().length;
    box.close();
    console.log(`  killed mid-run, run held (${held}); relit and the run came home (${match}); chain whole across the molt (${chainWhole && diskWhole})`);
    check('RB4 THE MOLT — the box dies mid-run and relights from head + seed; nothing lost, the round trip completes, the chain carries every crossing', held && match && chainWhole && diskWhole);
  }

  // RB5 — the volume census
  {
    const box = createRunbox({ dir: ground('rb5') }).open();
    await box.cross('SEED', 7, 'lawful volume');
    let refusedSpecies = false;
    try { box.cross('READING', 5, 'a surface leak'); } catch { refusedSpecies = true; }   // surface never crosses
    let refusedWide = false;
    try { box.cross('SEED', 16384, 'a 15th bit'); } catch { refusedWide = true; }         // refuse, never truncate
    const FOUR = ['SEED', 'PROOF', 'DEPOSIT', 'BEAT'];
    const census = box.log().every(e => FOUR.includes(e.species));
    const noLeaks = box.log().every(e => !('surface' in e) && !('demand' in e) && !('want' in e) && !('key' in e) && !('keys' in e));
    box.close();
    console.log(`  non-species refused at the seam (${refusedSpecies}); 15-bit type refused, never truncated (${refusedWide}); log census = four species only, no leak fields (${census && noLeaks})`);
    check('RB5 THE VOLUME CENSUS — nothing but the four species ever crossed; surface/demand/keys zero; refuse-never-truncate at the type gate', refusedSpecies && refusedWide && census && noLeaks);
  }

  clearTimeout(watchdog);
  console.log(`\nrunbox-crossroads.probe — ${passed} passed, ${failed} failed`);
  process.exit(failed === 0 ? 0 : 1);
})().catch(e => { console.error('FAIL (thrown) — ' + e.message); process.exit(1); });
