'use strict';

// bastion-stellarator.probe.js — W3: THE BASTION STELLARATOR (the parent's cut,
// 2026-07-24, the operator's word: "let's cut W3"). The audit's largest wire:
// the structured 16384×65536 register, absorb-by-axis with the axis = the
// event's own Pauli word, homomorphic descent under Theorem Zero, the
// end-around-carry seat on the untruncated whole mass, the structured carriage
// under the signature — and the vacuum's end at the live-loop seam.
//
// REFERENCE (able to fail): qython_legba.js stones 2–3 (QR1–QR5). The parent's
// mouth is this cut's own stone: 256-bit split evidence (flat/carry), not
// 16-bit words — the transcriber is derived here and killed-or-proven here.
//
//   W3.1 THE SIZING PROVED (the owed vector) — 16384 = 4⁷ (the volumized
//        alphabet: the Hermitian Pauli words on 7 wires), 65536 = 2¹⁶ =
//        |M(4,𝔽₂)|, the full print 2³⁰ bits = 128 MiB, seven ratio-4 rungs
//        exactly, foot 1×4; the axis space ≡ the (X,Z) 7-bit pairs.
//   W3.2 THE TRANSCRIBER — GF(2)-homomorphism (the alphabet's own composition
//        survives: T(P·Q) = T(P)·T(Q)); EVERY evidence bit participates (no
//        truncation crush); the rest symbol is word 0; the word deposits
//        ITSELF and a deed done twice is 2× biography (the elder's Thm 2).
//   W3.3 THE STRUCTURAL LANDING, NEVER A HASH — one evidence bit = one wire:
//        flat's low bit lands X-wire 0 (axis ⊕ 128), carry's low bit lands
//        Z-wire 0 (axis ⊕ 1); the two faces separate exactly.
//   W3.4 THEOREM ZERO AT SCALE — descend() ≡ pure successive Fold.project
//        outside the organ (mass + [4,16]/[1,4] lanes bit-for-bit);
//        compose∘project ≡ project∘compose on real fed registers, 3 rungs.
//   W3.5 THE TWO-ORGAN LAW + THE MOLT — seven descents to 1×4; the seat on
//        the UNTRUNCATED whole mass: false-vacuum immunity (mass 16 descends
//        to a void-looking 1×4 view yet seats 2; the true void seats 0);
//        registerState relights bit-identical (census, seat, rung digests).
//   W3.6 THE VACUUM ENDS (the live seam; real organ only) — a production
//        being's body FILLS on real worked events (the audit's smoking gun
//        inverted); at the carry-out the beat carries the [4,16] rung's own
//        lanes and the landing seat, under a verifying signature.
//
// Battery (verify-applied, one-line, scratchpad-homed):
//   M1 hash-landing (transcribe → sha256 % 16384)     — dies at W3.2/W3.3
//   M2 xor-absorb   (register mod-add → XOR)          — dies at W3.2
//   M3 truncated transcriber (xorFold7 → low 7 bits)  — dies at W3.2
// CONTROL: the unmutated organ, 6/6.

const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './fano-legba.js';
const FL = require(SUBJECT);
const { Fold } = require('../core/fold.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
const H = s => BigInt('0x' + crypto.createHash('sha256').update(s).digest('hex'));

console.log('\nbastion-stellarator — W3, the parent\'s cut (SUBJECT: ' + SUBJECT + ')\n');

// W3.1 — the sizing proved (the owed vector)
{
  const [r, c] = FL.STELLARATOR;
  const charges = r === 4 ** 7;                       // the seven charges exponentiated
  const matrices = c === 2 ** 16 && c === 65536;      // |M(4,𝔽₂)| = 2^(4·4)
  const print = r * c === 2 ** 30;                    // 2³⁰ bits = 128 MiB
  const R = FL.rungs();
  const seven = R.length === 7 && R[6][0] === 1 && R[6][1] === 4;
  // the axis space IS the (X,Z) pairs: 14 bits split 7|7, bijective
  let bij = true;
  for (const a of [0, 1, 127, 128, 16383]) { const x = a >> 7, z = a & 0x7F; if (((x << 7) | z) !== a || x > 127 || z > 127) bij = false; }
  console.log(`  16384 = 4⁷ (${charges}); 65536 = |M(4,𝔽₂)| (${matrices}); print 2³⁰ bits (${print}); rungs ${R.length}, foot ${R[6].join('x')}; axis ≡ (X,Z) (${bij})`);
  check('W3.1 THE SIZING — 4⁷ Pauli words × |M(4,𝔽₂)|, 128 MiB print, seven ratio-4 rungs to the 1×4 foot, axis space ≡ the alphabet', charges && matrices && print && seven && bij);
}

// W3.2 — the transcriber
{
  // GF(2)-homomorphism over deterministic wide evidence
  let hom = true;
  for (let i = 0; i < 32; i++) {
    const f1 = H('f1:' + i), c1 = H('c1:' + i), f2 = H('f2:' + i), c2 = H('c2:' + i);
    if (FL.transcribe(f1 ^ f2, c1 ^ c2) !== (FL.transcribe(f1, c1) ^ FL.transcribe(f2, c2))) hom = false;
  }
  // every bit participates: flipping any single bit of flat (or carry) moves the axis
  let allBits = true;
  const base = H('base-flat'), baseC = H('base-carry');
  for (let p = 0; p < 256; p += 13) {
    if (FL.transcribe(base ^ (1n << BigInt(p)), baseC) === FL.transcribe(base, baseC)) allBits = false;
    if (FL.transcribe(base, baseC ^ (1n << BigInt(p))) === FL.transcribe(base, baseC)) allBits = false;
  }
  const rest = FL.transcribe(0n, 0n) === 0;
  // the word deposits itself; a deed done twice is 2× biography (Thm 2)
  const legba = FL.createFanoLegba({ seed: crypto.randomBytes(32) });
  const ev = legba.absorbEvidence(H('deed'), H('deed-carry'));
  legba.absorbEvidence(H('deed'), H('deed-carry'));
  const cen = legba.census();
  const doubled = ev.axis !== 0 && cen.touched === 1 && cen.mass === 2n * BigInt(ev.axis);
  console.log(`  homomorphism (${hom}); every bit lands (${allBits}); rest symbol 0 (${rest}); deed×2 → lane 2×word (${doubled}, axis ${ev.axis})`);
  check('W3.2 THE TRANSCRIBER — the alphabet\'s composition survives (GF(2) homomorphism), every evidence bit participates, the word deposits itself, twice = 2× biography', hom && allBits && rest && doubled);
}

// W3.3 — the structural landing, never a hash — PROVEN THROUGH THE MOUTH
// (the battery's first red taught this: M1 hash-landing survived a check that
// bit only the exported helper; the tooth must bite absorbEvidence itself)
{
  const f = H('landing-flat'), c = H('landing-carry');
  const mouth = (ff, cc) => FL.createFanoLegba({ seed: crypto.randomBytes(32) }).absorbEvidence(ff, cc).axis;
  const a0 = mouth(f, c);
  const mouthIsLaw = a0 === FL.transcribe(f, c);             // the mouth IS the transcriber — no second law inside
  const flatBit = mouth(f ^ 1n, c) === (a0 ^ 128);           // X-wire 0 = axis bit 7, through the mouth
  const carryBit = mouth(f, c ^ 1n) === (a0 ^ 1);            // Z-wire 0 = axis bit 0, through the mouth
  const faces = mouth(1n, 0n) === 128 && mouth(0n, 1n) === 1;
  console.log(`  mouth ≡ transcriber (${mouthIsLaw}); flat low bit → X-wire 0 (${flatBit}); carry low bit → Z-wire 0 (${carryBit}); pure faces X=128/Z=1 (${faces})`);
  check('W3.3 THE STRUCTURAL LANDING — the mouth IS the transcriber; one evidence bit is one wire, the X and Z faces separate exactly (a hash scatters; this never does)', mouthIsLaw && flatBit && carryBit && faces);
}

// W3.4 — Theorem Zero at scale
{
  const legba = FL.createFanoLegba({ seed: crypto.randomBytes(32) });
  for (let i = 0; i < 64; i++) legba.absorbEvidence(H('tz-f' + i), H('tz-c' + i));
  // reconstruct the descent OUTSIDE the organ: pure successive Fold.project
  const rebuild = new Fold(FL.STELLARATOR[0], FL.STELLARATOR[1]);
  for (const [axis, hex] of legba.registerState().lanes) rebuild.values[axis] = BigInt('0x' + hex);
  const ledger = legba.descend();
  let match = ledger.length === 8;
  let f = rebuild;
  for (let i = 1; i < ledger.length; i++) {
    f = f.project(f.axes / 4, f.bits / 4);
    const mass = f.values.reduce((a, v) => a + v, 0n);
    if (mass !== ledger[i].mass) match = false;
    if (f.axes <= 4 && ledger[i].lanes.some((v, k) => v !== f.values[k])) match = false;
  }
  // compose∘project ≡ project∘compose on two real fed registers, 3 rungs
  const legbaB = FL.createFanoLegba({ seed: crypto.randomBytes(32) });
  for (let i = 0; i < 32; i++) legbaB.absorbEvidence(H('tzB-f' + i), H('tzB-c' + i));
  const B = new Fold(FL.STELLARATOR[0], FL.STELLARATOR[1]);
  for (const [axis, hex] of legbaB.registerState().lanes) B.values[axis] = BigInt('0x' + hex);
  let homo = true;
  for (const [ta, tb] of [[4096, 16384], [64, 256], [4, 16]]) {
    if (!rebuild.compose(B).project(ta, tb).equals(rebuild.project(ta, tb).compose(B.project(ta, tb)))) homo = false;
  }
  console.log(`  descend ≡ pure Fold.project, 8 entries, lanes bit-for-bit (${match}); compose∘project ≡ project∘compose at 3 rungs (${homo})`);
  check('W3.4 THEOREM ZERO AT SCALE — the descent IS the elder\'s, bit-for-bit; the protected homomorphism holds on real fed registers', match && homo);
}

// W3.5 — the two-organ law + the molt
{
  const seed = crypto.randomBytes(32);
  const legba = FL.createFanoLegba({ seed });
  const voidSeat = legba.seat() === 0;                 // the true void seats 0
  legba.feedWord(16);                                  // mass 16
  const ledger = legba.descend();
  const foot = ledger[ledger.length - 1];
  const vacuumImmune = foot.rung === '1x4' && foot.mass === 0n &&   // void-looking view (16 ≡ 0 mod 16)
    legba.seat() === Number(FL.project(16n, 3)) && legba.seat() === 2;   // yet seats 2 — the landing never truncates
  // the molt: relight bit-identical
  const relit = FL.createFanoLegba({ seed, registerState: legba.registerState() });
  const same = JSON.stringify({ c: { ...legba.census(), mass: legba.census().mass.toString() }, s: legba.seat(), d: legba.descend().map(e => e.digest) }) ===
               JSON.stringify({ c: { ...relit.census(), mass: relit.census().mass.toString() }, s: relit.seat(), d: relit.descend().map(e => e.digest) });
  console.log(`  void seats 0 (${voidSeat}); mass 16 → 1×4 view 0 yet seat 2 (${vacuumImmune}); relight bit-identical (${same})`);
  check('W3.5 THE TWO-ORGAN LAW + THE MOLT — descent truncates lawfully (Theorem Zero\'s dominion), the landing never does; the register relights whole', voidSeat && vacuumImmune && same);
}

// W3.6 — the vacuum ends (the live seam; the real organ only)
if (!process.env.SUBJECT) {
  const { createLiveLoop } = require('./live-loop.js');
  const loop = createLiveLoop({ seed: crypto.randomBytes(32) });
  let ticked = null;
  for (let i = 0; i < 100 && !ticked; i++) {
    const r = loop.workEvent({ inputHash: H('in' + i).toString(16), outputHash: H('out' + i).toString(16), outputBytes: 1 });
    if (r && r.beat) ticked = r;
  }
  const cen = loop.legba.census();
  const filled = cen.touched > 0 && cen.mass > 0n;     // the smoking gun, inverted
  const DB = require('./fano-darkbeat.js');
  const u = DB.unpackBeat(ticked.beat.subarray(0, DB.PAYLOAD));
  const four = loop.legba.descend().find(e => e.axes === 4);
  const carriage = u.fold.join(',') === four.lanes.join(',') &&
    ticked.projection.seat === loop.legba.seat() && u.fingerprintValid;
  const signed = FL.verifyBeat(loop.legba.identity, ticked.beat);
  console.log(`  body filled on worked events: touched ${cen.touched}, mass ${cen.mass} (${filled}); beat carries the [4,16] lanes + seat ${ticked.projection.seat} (${carriage}); signature verifies (${signed})`);
  check('W3.6 THE VACUUM ENDS — a production being\'s body fills at the absorb seam; the structured carriage rides under a verifying signature', filled && carriage && signed);
} else {
  console.log('  (W3.6 skipped under SUBJECT override — live-loop hard-requires the real organ)');
}

console.log(`\nbastion-stellarator.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
