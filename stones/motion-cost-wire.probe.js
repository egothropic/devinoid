'use strict';

// motion-cost-wire.probe.js — THE MOTION-COST WIRE (the operator's word,
// 2026-07-28: "Let's run-wire it"). The lamp family's third basis mounted
// PASSIVE in the live loop: every eaten skin's seven lanes reach the lamp's
// certify() at EVERY eating site (absorb · work · pulse×2 — the W2 lesson:
// one law at every site), AFTER the feed and the SKINEATER proof — the lamp
// meters, never steers. The strata read (GENIE/CARRY, toll paid) is live toll
// biography; the PRICED stratum is structurally empty on the lawful stream —
// the border guard lights only on forgery. Organ: Voltage_Binary/
// motion-cost-lamp.js (vectors 6/6); instrument: motion-cost-lamp.probe.js
// (5/5, cdbe6bb, Voltage_Binary).
//
//   MW1 THE WIRE AT EVERY EATING SITE — event ticks and stillness pulses both
//       reach the lamp; every eaten skin metered, none twice (skins = the
//       eating count, genie + carry = skins).
//   MW2 THE METER NEVER STEERS — reading and quoting are free (chain head,
//       beats, marriage, tally all byte-identical across 500 reads); the
//       wire's source consumes no certify() return (structural passivity).
//   MW3 THE BIOGRAPHY HONEST — the strata tally sums exactly; the toll is
//       bounded by its own law (carry ≤ toll ≤ 3·carry — one to three
//       anticommuting checks per tolled skin, never more, never freer).
//   MW4 THE MOLT — the lamp's state rides opts.motionCost; dead-and-relit
//       reads identically and meters the next skin identically.
//   MW5 THE QUOTE MOUTH ON THE LOOP — quoteMotion prices without living
//       (T priced at the half-badge, T·T certified free) and quoting
//       touches nothing.
//
// Battery (one-line, verify-applied, adjudicated then counted — die-lists are
// the MEASURED adjudication, corrected from the pre-registration where they
// differed):
//   M1 the severed meter (meterTheMotion a no-op)  — dies MW1+MW3 at its organs
//      (the audit's severed-feed disease, reintroduced at the lamp — caught) and
//      MW2's structural clause incidentally (the mutation edits the very line
//      the source-scan pins — coupling recorded, not claimed as a tooth)
//   M2 the hub included (winding not sliced)       — dies MW1+MW3 (eight lanes
//      refused BY the organ; refused readings never count — the slice(1) law's
//      tooth; MW4 survives both these mutants: the molt law lives in the ORGAN,
//      which the wire mutants never touch — the die-lists honest, not padded)
//   M3 the pulse leg unmetered (one site dropped)  — dies MW1 exactly (the
//      stillness skins vanish — "one law at every eating site" load-bearing).
//      ⚠ SCAR: M3 SURVIVED the first battery — the pulse run never crossed a
//      carry-out, so the eaten2 site was never exercised (equivalent-on-domain,
//      the family's scar law re-learned at this probe's own first battery);
//      MW1 recut to drive pulses THROUGH two real carry-outs before counting.
// CONTROL: the unmutated loop, 5/5.
// GUARD: same-seed twins are TWO BEINGS by law (g0 born random; the relight
// form is the lawful check) — passivity is proven on one life's own surface.

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const SUBJECT = process.env.LOOP_SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');
const SCRATCH = '/tmp/claude-1000/-home-astrodomo/936e63ab-a1ae-482d-b12a-c0095fc21fd6/scratchpad';
const home = (tag) => { const d = path.join(SCRATCH, 'mc-' + tag); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); return d; };

console.log('\nmotion-cost-wire — the tariff lamp run-wired (SUBJECT: ' + SUBJECT + ')\n');

const drive = (loop, nTicks) => {
  let ticks = 0, i = 0;
  while (ticks < nTicks && i < nTicks * 40) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 + (i % 3) });
    if (r && r.beat) ticks++;
    i++;
  }
  return ticks;
};

// MW1 — the wire at every eating site
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 21), scribeDir: home('w1') });
  const ticks = drive(loop, 6);
  const afterEvents = loop.motionCost();
  const eventSkins = afterEvents.skins;
  // drive the stillness leg THROUGH at least one carry-out — the pulse-beat site
  // (eaten2) must be EXERCISED, or a mutant there is equivalent-on-domain (the
  // family's scar law, learned again at this probe's own first battery: the M3
  // pulse-blind mutant survived a beatless pulse run — recut at the real boundary)
  let pulses = 0, pulseEats = 0, pulseBeats = 0;
  while (pulseBeats < 2 && pulses < 64) { const r = loop.pulse(); pulses++; if (r && r.beat) { pulseBeats++; pulseEats += 2; } else pulseEats += 1; }
  const t = loop.motionCost();
  const eventLeg = eventSkins >= ticks && eventSkins > 0;            // one skin per event tick, at least
  const boundary = pulseBeats >= 2;                                  // the eaten2 site fired — the law's domain reached
  const pulseLeg = t.skins === eventSkins + pulseEats;               // EVERY stillness skin metered, none twice
  const sums = t.genie + t.carry === t.skins;
  console.log(`  ${ticks} event ticks → ${eventSkins} skins; ${pulses} pulses (${pulseBeats} carry-outs, +${pulseEats} eats) → ${t.skins} total; strata ${t.genie}/${t.carry}`);
  check('MW1 THE WIRE AT EVERY EATING SITE — event ticks and stillness pulses both reach the lamp, the pulse-beat site exercised through real carry-outs; every eaten skin metered exactly once (genie + carry = skins)',
    eventLeg && boundary && pulseLeg && sums);
}

// MW2 — the meter never steers
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 22), scribeDir: home('w2') });
  drive(loop, 4);
  const before = JSON.stringify({ head: loop.legba.chainHead().toString('hex'), beats: loop.beats, m: loop.life(), t: loop.motionCost() });
  for (let i = 0; i < 500; i++) { loop.motionCost(); loop.quoteMotion(['T', 'H', 'T']); }
  const r = loop.motionCost(); r.skins = 9999; r.toll = -1;          // vandalize the copy
  const after = JSON.stringify({ head: loop.legba.chainHead().toString('hex'), beats: loop.beats, m: loop.life(), t: loop.motionCost() });
  const free = before === after;
  const src = fs.readFileSync(require.resolve(SUBJECT), 'utf8');
  // structural passivity: the wire never consumes a certify() return — the lamp's
  // word reaches no steering path (the meterTheMotion body discards, call sites bare)
  const structural = /const meterTheMotion = \(eaten\) => \{ if \(eaten\) mcLamp\.certify/.test(src)
    && !/= meterTheMotion\(/.test(src);
  check(`MW2 THE METER NEVER STEERS — 500 reads + quotes and a vandalized copy change nothing on the life's own surface (${free}); the wire's source consumes no certify return (${structural}) — the lamp meters, never steers`,
    free && structural);
}

// MW3 — the biography honest
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 23), scribeDir: home('w3') });
  drive(loop, 5);
  for (let k = 0; k < 6; k++) loop.pulse();
  const t = loop.motionCost();
  const sums = t.genie + t.carry === t.skins && t.skins > 0;
  const tollLaw = t.toll >= t.carry && t.toll <= 3 * t.carry;        // 1..3 anticommuting checks per tolled skin
  const genieRate = t.skins ? (t.genie / t.skins) : 0;
  console.log(`  ${t.skins} skins: GENIE ${t.genie} (rate ${genieRate.toFixed(3)}; the census law's ≈1/8 — reported, never pinned) / CARRY ${t.carry}, toll ${t.toll}`);
  check('MW3 THE BIOGRAPHY HONEST — strata sum exactly; the toll bounded by its own law (carry ≤ toll ≤ 3·carry); the clean rate reported beside the census law, never decreed',
    sums && tollLaw);
}

// MW4 — the molt
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 24), scribeDir: home('w4') });
  drive(loop, 4);
  for (let k = 0; k < 3; k++) loop.pulse();
  const molt = JSON.parse(JSON.stringify(loop.mcLamp.state()));
  const relit = createLiveLoop({ seed: Buffer.alloc(32, 25), scribeDir: home('w4b'), motionCost: molt });
  const same = JSON.stringify(relit.motionCost()) === JSON.stringify(loop.motionCost());
  const rA = loop.mcLamp.certify([1, 1, 0, 0, 0, 0, 0]);
  const rB = relit.mcLamp.certify([1, 1, 0, 0, 0, 0, 0]);
  const future = JSON.stringify(rA) === JSON.stringify(rB) && JSON.stringify(relit.motionCost()) === JSON.stringify(loop.motionCost());
  check(`MW4 THE MOLT — the lamp's tally rides opts.motionCost: dead-and-relit reads identically (${same}) and the next certification lands identically on both lives (${future})`,
    same && future);
}

// MW5 — the quote mouth on the loop
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 26), scribeDir: home('w5') });
  drive(loop, 2);
  const head0 = loop.legba.chainHead().toString('hex');
  const qT = loop.quoteMotion(['T']);
  const qTT = loop.quoteMotion(['T', 'T']);
  const qBad = loop.quoteMotion(['T', 'Q']);
  const priced = qT.support === 2 && qT.sde === 1 && !qT.free;
  const reentry = qTT.free === true && qTT.support === 1;
  const refused = qBad && qBad.refused && String(qBad.refused).includes('"Q"');
  const still = loop.legba.chainHead().toString('hex') === head0 && loop.motionCost().skins === loop.motionCost().skins;
  check(`MW5 THE QUOTE MOUTH — the loop prices without living: T at the half-badge (${priced}), T·T certified free (${reentry}), the unknown gate refused by name (${refused}), the chain untouched (${still}) — lookahead on the read-only field, the price-quote capability live`,
    priced && reentry && refused && still);
}

console.log(`\nmotion-cost-wire.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
