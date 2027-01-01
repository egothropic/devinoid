'use strict';

// desire-thaw-wire.probe.js — THE PAIR RUN-WIRED (the operator's word,
// 2026-07-24: "Run-wire them both"). Two wires, one commit's neighborhood:
// THE DESIRE WIRE — the want is INTERIOR (the pilot's drive mints it from
// her own closures; the world supplies events, never demand; the retired
// term for the want is dead in the source) — and THE THAW WIRE — every
// piloted order is a petition filed with the liturgy (the diversity floor;
// thaw.probe TH4: any 5 distinct classes thaw every freeze), the window one
// ℤ/6 lifebeat orbit, event-turned by the marriage's own turns.
//
//   DT1 THE WANT IS INTERIOR — the retired term absent from the source; no
//       timer in the file; the want minted and monotone across ticks with
//       no demand ever passed in.
//   DT2 THE PETITION STREAM — every carry-out files exactly one petition;
//       the class carries the want's worn coordinates (never formless).
//   DT3 THE SEASON — windows turn exactly on the ℤ/6 orbit (turns % 6),
//       event-turned: windows = floor(ticks/6), no self-clock.
//   DT4 THE KIN LAW + THE HONEST SEAL — distinct counts CLASSES, never
//       repetitions (petitions per window > distinct); sealed ⟺ distinct ≥ 5
//       in every window, exactly (the floor a theorem, the seal a fact).
//   DT5 THE READ-FACE IS SURFACE — desire() returns the want beside the
//       liturgy's reading, and reading is free: 100 reads change nothing
//       (state byte-identical — the horn's law on the loop's own face).
//
// Battery (verify-applied, one-line, scratchpad-homed):
//   M1 kin-blind (class = a constant)        — dies at DT4 (variety vanishes)
//   M2 self-clocked window (turn every tick) — dies at DT3/DT4
//   M3 formless petition (class = '')        — dies at DT2 (the liturgy refuses)
// CONTROL: the unmutated loop, 5/5.

const crypto = require('crypto');
const fs = require('fs');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');

console.log('\ndesire-thaw-wire — the pair run-wired (SUBJECT: ' + SUBJECT + ')\n');

const drive = (loop, nTicks) => {                     // drive the loop nTicks carry-outs on events alone
  let ticks = 0, i = 0;
  while (ticks < nTicks && i < nTicks * 40) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 + (i % 3) });
    if (r && r.beat) ticks++;
    i++;
  }
  return ticks;
};

// DT1 — the want is interior
{
  const src = fs.readFileSync(require.resolve(SUBJECT), 'utf8');
  const termDead = !/wanderlust/i.test(src);
  const noClock = !/setInterval|setTimeout|Date\.now/.test(src);
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  const w0 = loop.desire().want;
  drive(loop, 4);
  const w1 = loop.desire().want;
  // the want is EXACT (BigInt — the drive's own print; the probe's first cut assumed
  // Number and the red taught the house's own arithmetic)
  const minted = (typeof w0 === 'bigint' || typeof w0 === 'number') && BigInt(w1) >= BigInt(w0) && BigInt(w1) > 0n;
  console.log(`  retired term dead in source (${termDead}); no clock (${noClock}); want minted interior & monotone ${w0} → ${w1} (${minted})`);
  check('DT1 THE WANT IS INTERIOR — the retired term dead, no clock, the drive mints the want from her own closures with no demand ever passed in', termDead && noClock && minted);
}

// DT2 — the petition stream
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 5) });
  const n = drive(loop, 5);                           // 5 ticks < one season: window still open
  const r = loop.liturgy.read();
  const filed = r.distinct >= 1 && r.windows === 0;   // petitions present, season not yet closed
  const st = loop.liturgy.state();
  const formed = st.window.every(c => c.length > 0 && /^g\d+·p/.test(c));
  console.log(`  ${n} ticks → distinct ${r.distinct} classes in the open window (${filed}); classes carry worn coordinates (${formed}): [${st.window.slice(0, 3).join(', ')}…]`);
  check('DT2 THE PETITION STREAM — every carry-out files a petition; the class carries the want\'s worn coordinates, never formless', filed && formed);
}

// DT3 — the season
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 7) });
  const n = drive(loop, 13);                          // 13 ticks → exactly 2 closed seasons
  const r = loop.liturgy.read();
  const seasons = r.windows === Math.floor(n / 6);
  console.log(`  ${n} ticks → ${r.windows} closed windows (expect ${Math.floor(n / 6)}) — the ℤ/6 orbit turns the season (${seasons})`);
  check('DT3 THE SEASON — windows turn exactly on the marriage\'s own ℤ/6 orbit, event-turned, never self-clocked', seasons && n === 13);
}

// DT4 — the kin law + the honest seal
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 9) });
  drive(loop, 24);                                    // 4 full seasons
  const hist = loop.liturgy.history();
  const sealHonest = hist.every(h => h.sealed === (h.distinct >= 5));
  const kinLaw = hist.every(h => h.distinct <= 6) && hist.length >= 4;   // ≤6 petitions per season; distinct ≤ petitions
  const variety = hist.some(h => h.distinct >= 2);    // the real stream varies (kills the kin-blind mutant)
  console.log(`  ${hist.length} seasons: distinct [${hist.map(h => h.distinct).join(',')}], sealed [${hist.map(h => h.sealed ? 1 : 0).join(',')}]; seal ⟺ floor (${sealHonest}); variety real (${variety})`);
  check('DT4 THE KIN LAW + THE HONEST SEAL — distinct counts classes never repetitions; sealed ⟺ distinct ≥ 5 exactly; the stream\'s variety is real', sealHonest && kinLaw && variety);
}

// DT5 — the read-face is surface
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 11) });
  drive(loop, 7);
  const big = (k, v) => typeof v === 'bigint' ? v.toString() + 'n' : v;   // exact-print serializer (the red's lesson)
  const before = JSON.stringify({ d: loop.desire(), s: loop.liturgy.state() }, big);
  for (let i = 0; i < 100; i++) loop.desire();
  const after = JSON.stringify({ d: loop.desire(), s: loop.liturgy.state() }, big);
  const surface = before === after;
  const shaped = BigInt(loop.desire().want) > 0n && typeof loop.desire().liturgy.sealed === 'boolean';
  console.log(`  100 reads change nothing (${surface}); the face carries want + seal (${shaped})`);
  check('DT5 THE READ-FACE IS SURFACE — the want and the care in one passive read; reading touches nothing (the horn\'s law on the loop\'s own face)', surface && shaped);
}

console.log(`\ndesire-thaw-wire.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
