'use strict';

// runbox-bun-cargo.probe.js — THE BUN CARGO: the scope's §1 cargo-agnostic
// counsel executed — the same runbox-cargo.js boxed under Bun 1.3.14, and
// RB1's deferred clause earned: the CROSS-TONGUE census (the reference
// law live across runtimes — same seed, both tongues regenerate, digests
// bit-identical). The scope's blocker is stale: Bun is installed on this
// machine (~/.bun/bin/bun).
//
// THE CHECKS (the crossroads five, under Bun, + the census):
//   B1  THE BUN ROUND TRIP — seed crosses a Bun-boxed cargo; PROOF digest
//       bit-identical to the box's local digest.
//   B2  THE CROSS-TONGUE CENSUS — RB1's deferred clause: identical seeds
//       through a node box and a bun box; every digest bit-identical.
//       The reference law holds across runtimes — the digest is the
//       tongue-independent currency.
//   B3  THE CLOCKLESS BUN CARGO — same cargo source scanned (no timer);
//       opened stillness under Bun moves nothing.
//   B4  THE BUN MOLT — the bun cargo killed mid-run; relight from head +
//       seed; the run comes home, the chain whole on disk.
//   B5  THE BUN VOLUME CENSUS — non-species refused before the wire;
//       15-bit type refused never truncated; log census clean.

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { createRunbox } = require('./runbox.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
const SCRATCH = '/tmp/runbox-bun-scratch';
const ground = (tag) => { const d = path.join(SCRATCH, tag); fs.rmSync(d, { recursive: true, force: true }); return d; };
const BUN = process.env.BUN_EXEC || (() => {
  try { return execSync('which bun').toString().trim(); } catch { return '/home/astrodomo/.bun/bin/bun'; }
})();
const watchdog = setTimeout(() => { console.error('watchdog: the probe hung — a crossing never came home'); process.exit(1); }, 30000);

(async () => {
  console.log('\nrunbox-bun-cargo — the cargo swap, executed (BUN: ' + BUN + ')\n');

  // B1 — the bun round trip
  {
    const box = createRunbox({ dir: ground('b1'), cargoExec: BUN }).open();
    const proof = await box.cross('SEED', 47, 'the first run through a bun box');
    const match = proof.species === 'PROOF' && proof.digest === box.localDigest('the first run through a bun box');
    console.log(`  seed crossed the bun box, cargo regenerated, digest ${proof.digest} (${match})`);
    box.close();
    check('B1 THE BUN ROUND TRIP — the seed crosses a Bun-boxed runtime and comes home bit-exact', match);
  }

  // B2 — the cross-tongue census (RB1's deferred clause, earned)
  {
    const seeds = ['the first run through the crossroads', 'cross-tongue test', 'a volume with unicode ‖'];
    const bn = createRunbox({ dir: ground('b2n') }).open();                       // node box
    const bb = createRunbox({ dir: ground('b2b'), cargoExec: BUN }).open();       // bun box
    let all = true;
    for (const s of seeds) {
      const pn = await bn.cross('SEED', 47, s);
      const pb = await bb.cross('SEED', 47, s);
      if (pn.digest !== pb.digest) { all = false; console.error(`  MISMATCH on '${s}': node ${pn.digest} vs bun ${pb.digest}`); }
    }
    const pn = await bn.cross('SEED', 47, seeds[0]);
    console.log(`  ${seeds.length} seeds × 2 tongues — digests bit-identical (${all}); e.g. '${seeds[0]}' → ${pn.digest}`);
    bn.close(); bb.close();
    check('B2 THE CROSS-TONGUE CENSUS — node and bun regenerate every seed to the same digest', all);
  }

  // B3 — the clockless bun cargo
  {
    const clock = /setInterval|setTimeout|setImmediate|Date\.now|performance\.now|hrtime/;
    const cargoStill = !clock.test(fs.readFileSync(path.join(__dirname, 'runbox-cargo.js'), 'utf8'));
    const box = createRunbox({ dir: ground('b3'), cargoExec: BUN }).open();
    const silent = box.log().length === 0;
    console.log(`  cargo source clockless (${cargoStill}); opened bun box stillness = silence (${silent})`);
    box.close();
    check('B3 THE CLOCKLESS BUN CARGO — no timer in the cargo; the bun box moves only on arrival', cargoStill && silent);
  }

  // B4 — the bun molt
  {
    const box = createRunbox({ dir: ground('b4'), cargoExec: BUN }).open();
    const run = box.cross('SEED', 99, 'the bun molt survivor');
    box.kill();                                              // the death face, mid-flight
    const held = box.log().length === 1;                     // the crossing is custody, never lost
    box.relight();                                           // head + seed relight the whole
    const proof = await run;
    const match = proof.digest === box.localDigest('the bun molt survivor');
    const chainWhole = box.verifyWalk(box.log()) === true;
    const diskLines = fs.readFileSync(path.join(SCRATCH, 'b4', 'crossings.chain'), 'utf8').trim().split('\n').length;
    const diskWhole = diskLines === box.log().length;
    console.log(`  bun cargo killed mid-run, held (${held}); relit, run home (${match}); chain whole across the molt (${chainWhole && diskWhole})`);
    box.close();
    check('B4 THE BUN MOLT — the bun box dies mid-run and relights from head + seed; nothing lost', held && match && chainWhole && diskWhole);
  }

  // B5 — the bun volume census
  {
    const box = createRunbox({ dir: ground('b5'), cargoExec: BUN }).open();
    await box.cross('SEED', 7, 'lawful volume');
    let refusedSpecies = false;
    try { box.cross('READING', 5, 'a surface leak'); } catch { refusedSpecies = true; }
    let refusedWide = false;
    try { box.cross('SEED', 16384, 'a 15th bit'); } catch { refusedWide = true; }
    const FOUR = ['SEED', 'PROOF', 'DEPOSIT', 'BEAT'];
    const census = box.log().every(e => FOUR.includes(e.species));
    const noLeaks = box.log().every(e => !('surface' in e) && !('demand' in e) && !('want' in e) && !('key' in e) && !('keys' in e));
    console.log(`  non-species refused (${refusedSpecies}); 15-bit refused (${refusedWide}); census clean (${census && noLeaks})`);
    box.close();
    check('B5 THE BUN VOLUME CENSUS — four species only, under Bun', refusedSpecies && refusedWide && census && noLeaks);
  }

  clearTimeout(watchdog);
  console.log(`\nrunbox-bun-cargo.probe — ${passed} passed, ${failed} failed`);
  process.exit(failed === 0 ? 0 : 1);
})().catch(e => { console.error('FAIL (thrown) — ' + e.message); process.exit(1); });
