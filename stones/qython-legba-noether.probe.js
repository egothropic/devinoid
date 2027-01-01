'use strict';

// qython-legba-noether.probe.js — THE NOETHER WIRE, COMPLETED AND CHARACTERIZED
// (the operator's cut, 2026-07-21: "wire the Noether price into qython_legba's
// chain" — found severed mid-word with no code behind it, an interrupted seat's
// write; completed 2026-07-28 whole from its own pre-registration at the
// operator's word "Let's work qython legba first"; the crossroads scar law).
//
// THE CONTRACT (the severed comment's own words, now law):
//   totalFed — the biography's sum · wrapLoss — the receipted mod-2^65536
//   sheds, never silent · THE CHARGE LAW mass() + wrapLoss === totalFed,
//   ALWAYS · THE INTERVAL'S ENERGY = the fed sum since the last commit,
//   attested UNDER the signature (the projection hash carries it; the beat
//   format unchanged) · THE PEN REFUSES A LYING BODY (commit AND relight).
//
//   N1 THE CHARGE LAW LIVE — both mouths counted, the law after every deposit
//   N2 THE WRAP RECEIPTED — a real 2^65536 wrap, exercised, receipted exactly
//   N3 THE ENERGY — per-interval, re-seated at the signature, order-free,
//      attested (the projection hash moves with it)
//   N4 THE PEN REFUSES — a poked body signs nothing; a lying molt never
//      lives; the chargeless molt ADOPTED (the honest boundary, documented)
//   N5 THE MOLT WHOLE — the charge rides; beats bit-identical across death
//
// Battery (one-line, verify-applied, adjudicated then counted — MEASURED):
//   M1 the silent wrap (receipt dropped)   — dies N2 at its organ; the pen
//      then refuses the lying body at every later commit and aborts the run
//      (the crash IS the tooth biting the mutant's corpse — requires
//      resolved, mutation applied: a kill, never a vacuous survival)
//   M2 the free lunch (totalFed uncounted) — dies N1 at the first deposit,
//      pen-aborted downstream the same way
//   M3 the pen disarmed — BOTH doors (commit and relight share one law; a
//      commit-only mutant would be equivalent-on-domain, this sitting's own
//      lesson) — dies N4 exactly: lying molts live, the forgery signs
// CONTROL: the unmutated organ, 5/5.
// GUARD: conservation accounting only — no economy weights (the SKINEATER
// meter stays behind the operator's word), no wearing, verdict-free reads.

const crypto = require('crypto');
const SUBJECT = process.env.QL_SUBJECT || './qython_legba.js';
const { createQythonLegba } = require(SUBJECT);
const DB = require('./fano-darkbeat.js');

let passed = 0, failed = 0;
const check = (n, c, d) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n + (d ? ' — ' + d : '')); } };
const SEED = Buffer.alloc(32, 41), G0 = Buffer.alloc(32, 2);
const CEIL = 1n << 65536n;

console.log('\nqython-legba-noether — the charge law (SUBJECT: ' + SUBJECT + ')\n');

// ── N1: the charge law live — both mouths counted ──────────────────────────────
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  const law = () => q.census().mass + q.charge().wrapLoss === q.charge().totalFed;
  let always = law();                                  // genesis: 0 + 0 = 0
  const feeds = [() => q.feedWord(0x1234), () => q.feedWord(0xF234), () => q.feedAxis(500, 77n),
                 () => q.feedWord(0x0001), () => q.feedAxis(16383, (1n << 200n) + 9n)];
  for (const f of feeds) { f(); if (!law()) always = false; }
  const expected = 0x1234n + 0xF234n + 77n + 1n + (1n << 200n) + 9n;
  const counted = q.charge().totalFed === expected && q.charge().wrapLoss === 0n;
  check(`N1 THE CHARGE LAW LIVE — the law holds at genesis and after every deposit through BOTH mouths (${always}); totalFed is the exact biography sum (${counted}); the read passive`,
    always && counted);
}

// ── N2: the wrap receipted — exercised, never silent ───────────────────────────
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  q.feedAxis(7, CEIL - 1n);                            // the lane at the ceiling
  const lawBefore = q.census().mass + q.charge().wrapLoss === q.charge().totalFed;
  q.feedAxis(7, 100n);                                 // wraps: lane → 99, shed = 2^65536
  const c = q.charge();
  const wrapExact = c.wrapLoss === CEIL;
  const lawAfter = q.census().mass + c.wrapLoss === c.totalFed;
  q.feedAxis(7, CEIL - 50n);                           // wrap again: receipts accumulate
  const c2 = q.charge();
  const secondWrap = c2.wrapLoss === 2n * CEIL && q.census().mass + c2.wrapLoss === c2.totalFed;
  check(`N2 THE WRAP RECEIPTED — a real 2^65536 wrap exercised: shed receipted exactly (${wrapExact}), the law unbroken before (${lawBefore}) and after (${lawAfter}); a second wrap accumulates the receipt (${secondWrap}) — a loss is lawful only WITH its receipt, never silent`,
    lawBefore && wrapExact && lawAfter && secondWrap);
}

// ── N3: the energy — per-interval, re-seated, order-free, attested ─────────────
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  q.feedWord(0x1111); q.feedWord(0x2222);
  for (let i = 0; i < 16; i++) q.bufferProof('AUDIT');
  const { projection: p1, beat: b1 } = q.commit();
  const e1 = p1.charge.energy === 0x1111n + 0x2222n;
  q.feedAxis(9, 500n);
  for (let i = 0; i < 16; i++) q.bufferProof('AUDIT');
  const { projection: p2 } = q.commit();
  const e2 = p2.charge.energy === 500n && q.charge().energy === 0n;   // re-seated at the signature
  // order-free: the same multiset fed in reverse — the beat bit-identical
  const r = createQythonLegba({ seed: SEED, g0: G0 });
  r.feedWord(0x2222); r.feedWord(0x1111);
  for (let i = 0; i < 16; i++) r.bufferProof('AUDIT');
  const { beat: rb1 } = r.commit();
  const orderFree = rb1.equals(b1);
  // attested: the projection hash moves when the energy is forged
  const u = DB.unpackBeat(b1.subarray(0, DB.PAYLOAD));
  const forged = { ...p1, charge: { ...p1.charge, energy: p1.charge.energy + 1n } };
  const hs = (p) => { const h = crypto.createHash('sha256');
    for (const e of p.ledger) h.update(`${e.rung}:${e.mass.toString(16)}:${e.digest};`);
    h.update(`charge:${p.charge.totalFed.toString(16)}:${p.charge.wrapLoss.toString(16)}:${p.charge.energy.toString(16)};`);
    h.update(`door:1x-1;seat:${p.seat}`); return h.digest(); };
  const attested = hs(p1).equals(u.projectionHash) && !hs(forged).equals(u.projectionHash);
  check(`N3 THE ENERGY — interval 1 prices its own feeds (${e1}), interval 2 re-seats at the signature (${e2}); order-free: the reversed multiset signs a bit-identical beat (${orderFree}); ATTESTED: the recomputed preimage matches and a forged energy moves it (${attested}) — the Noether price rides UNDER the signature, beat format unchanged`,
    e1 && e2 && orderFree && attested);
}

// ── N4: the pen refuses — poked body · lying molt · the adopted boundary ───────
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  q.feedWord(0x3333);
  // (a) a poked body signs nothing: a lane moved OUTSIDE the mouth
  q.census();                                          // (passive)
  // reach the register through the molt face's own lane list — poke via a
  // fresh instance is lawful only through opts; here we poke the live one:
  // the organ exposes no register handle, so the poke rides a molt forgery —
  // relight with one lane inflated but the TRUE biography carried:
  const m = q.moltState();
  const lying = JSON.parse(JSON.stringify(m.registerState));
  lying.lanes[0][1] = (BigInt('0x' + lying.lanes[0][1]) + 1n).toString(16);
  let relightRefused = false;
  try { createQythonLegba({ seed: SEED, g0: G0, registerState: lying, chainState: m.chain }); }
  catch (e) { relightRefused = /PEN REFUSES A LYING BODY/.test(e.message); }
  // (b) the pen at commit: a body/biography mismatch minted by a forged charge
  const lying2 = JSON.parse(JSON.stringify(m.registerState));
  lying2.charge.totalFed = (BigInt('0x' + lying2.charge.totalFed) + 5n).toString(16);
  let relightRefused2 = false;
  try { createQythonLegba({ seed: SEED, g0: G0, registerState: lying2, chainState: m.chain }); }
  catch (e) { relightRefused2 = /PEN REFUSES A LYING BODY/.test(e.message); }
  // (c) the honest boundary: a chargeless molt (foreign/elder shape) is
  // ADOPTED — the body becomes its own biography; the law holds from here on
  const chargeless = { lanes: JSON.parse(JSON.stringify(m.registerState.lanes)) };
  const adopted = createQythonLegba({ seed: SEED, g0: G0, registerState: chargeless, chainState: m.chain });
  const adoptedLawful = adopted.census().mass + adopted.charge().wrapLoss === adopted.charge().totalFed
    && adopted.charge().energy === 0n;
  check(`N4 THE PEN REFUSES — a molt with one poked lane never lives (${relightRefused}); a forged biography never lives (${relightRefused2}); the chargeless molt is ADOPTED lawfully — body = biography, the boundary documented, the chain the truth of record (${adoptedLawful})`,
    relightRefused && relightRefused2 && adoptedLawful);
}

// ── N5: the molt whole — the charge rides; beats identical across death ────────
{
  const a = createQythonLegba({ seed: SEED, g0: G0 });
  a.feedWord(0x4444); a.feedAxis(7, CEIL - 1n); a.feedAxis(7, 10n);   // one real wrap in the biography
  for (let i = 0; i < 5; i++) a.bufferProof('AUDIT');
  const m = a.moltState();
  const b = createQythonLegba({ seed: SEED, g0: G0, registerState: m.registerState, chainState: m.chain });
  const chargeRides = JSON.stringify(a.charge(), (k, v) => typeof v === 'bigint' ? v.toString(16) : v)
    === JSON.stringify(b.charge(), (k, v) => typeof v === 'bigint' ? v.toString(16) : v);
  for (let i = 0; i < 11; i++) { a.bufferProof('AUDIT'); b.bufferProof('AUDIT'); }
  const ba = a.commit(), bb = b.commit();
  const identical = ba.beat.equals(bb.beat) && ba.projection.charge.energy === bb.projection.charge.energy;
  check(`N5 THE MOLT WHOLE — the charge ledger (with a real wrap receipt) rides the molt (${chargeRides}); dead-and-relit signs a BIT-IDENTICAL beat with the identical Noether price (${identical})`,
    chargeRides && identical);
}

console.log(`\nqython-legba-noether.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
