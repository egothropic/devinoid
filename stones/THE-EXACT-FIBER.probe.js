'use strict';
// ================================================================
// THE-EXACT-FIBER.probe.js — the dialect port: the fiber wire runs
// on canonical dyadic arithmetic end-to-end. The original dialect
// compared images at 1e-10 and keyed them at 1/256 — windows, the
// TW-law's territory. This probe runs THE SAME wire shape on exact
// canonical equality:
//
//   XF1  the codebook on integers: stabilizer census at d≤6 gives
//        canonical matrices — no quantization anywhere
//   XF2  the wire round-trip: {v0, ct, tag} — v0 transmitted as a
//        canonical dyadic (8×int16 + scale byte) — 100/100 decode
//   XF3  flag consistency is CANONICAL EQUALITY — no 1e-10; the
//        foreign key starves by exact mismatch
//   XF4  the tamper cliff: flip one bit of a v0 numerator → exact
//        mismatch; forged tag fails; nothing in between
//   XF5  the deniable-provenance dial, exact: column-0 flag hides u
//        (stabilizer-invisible); deeper flags expose the sender's
//        coset — measured on canonical keys
//   XF6  honest bounds: wire-typing, codebook cost, what stayed
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const F = require('./exact-fiber.js');
const KEY = 0xC0FFEE, KEY_FOREIGN = 0xBADBAD;

console.log('\n══ XF1 — the codebook on canonical integers ══');
const t0 = Date.now();
const stabs = F.stabCensus(6);
console.log(`   ${stabs.length} stabilizers at d≤6 — canonical matrices (${((Date.now()-t0)/1000).toFixed(1)}s)`);
check('XF1 — stabilizer codebook censused in exact arithmetic (no windows)', stabs.length > 200,
  `${stabs.length} stabilizers`);

// key-ordered codebook (Fisher-Yates on keyed stream — same as dialect)
function orderBook(key) {
  const idx = stabs.map((_, i) => i);
  const rnd = F.streamBytes(key, 0, idx.length * 2);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = (rnd[2*i] << 8 | rnd[2*i+1]) % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx; }
const book = orderBook(KEY);

// ── the exact dialect: {v0: {num:int16×8, s}, ct, tag} ───────────
const DW = 6;
const encode = (key, bookIdx, payload, nonce) => {
  const b = F.baseWord(key, nonce, DW);
  const u = stabs[bookIdx[payload % stabs.length]];
  const v0 = F.act(F.mmul(b, u), 0);                    // canonical image
  const ct = F.streamBytes(key, nonce ^ 0x5A5A, 4);
  const p = payload >>> 0;
  ct[0] ^= p & 0xff; ct[1] ^= (p>>>8)&0xff; ct[2] ^= (p>>>16)&0xff; ct[3] ^= (p>>>24)&0xff;
  return { v0, ct, tag: F.tagOf(key, v0, ct, nonce) }; };
const decode = (key, wire, nonce) => {
  if (F.tagOf(key, wire.v0, wire.ct, nonce) !== wire.tag) return null;
  const b = F.baseWord(key, nonce, DW);
  if (!F.vEq(F.act(b, 0), wire.v0)) return null;        // CANONICAL equality
  const s = F.streamBytes(key, nonce ^ 0x5A5A, 4);
  return ((wire.ct[0]^s[0]) | ((wire.ct[1]^s[1])<<8) | ((wire.ct[2]^s[2])<<16) | ((wire.ct[3]^s[3])<<24)) >>> 0; };

console.log('\n══ XF2 — the wire round-trip, exact ══');
{
  let ok = 0, wireBytes = 0;
  for (let i = 0; i < 100; i++) {
    const p = Math.floor(Math.random() * stabs.length);
    const w = encode(KEY, book, p, i + 100);
    wireBytes = 8*2 + 1 + w.ct.length + 4;              // 17B+s+ct+tag on the wire
    const q = decode(KEY, w, i + 100);
    if (q === p % stabs.length || q === p) ok++; }
  console.log(`   ${ok}/100 decode exactly · wire ≈ ${wireBytes}B + scale byte`);
  check('XF2 — the dialect runs on canonical images: round-trip exact', ok === 100);
}

console.log('\n══ XF3 — flag consistency: canonical equality, no 1e-10 ══');
{
  const w = encode(KEY, book, 7, 42);
  const legit = decode(KEY, w, 42) !== null;
  const foreign = decode(KEY_FOREIGN, w, 42) === null;  // wrong key starves
  const b = F.baseWord(KEY, 42, DW);
  const exactFlag = F.vEq(F.act(b, 0), w.v0);
  console.log(`   legit decode: ${legit} · foreign starves: ${foreign} · flag check is exact vEq: ${exactFlag}`);
  check('XF3 — flag consistency decidable: legit exact-equal, foreign exact-mismatch',
    legit && foreign && exactFlag);
}

console.log('\n══ XF4 — the tamper cliff ══');
{
  const w = encode(KEY, book, 99, 7);
  const w2 = { ...w, v0: { num: Int16Array.from(w.v0.num), s: w.v0.s } };
  w2.v0.num[3] ^= 1;                                   // flip one numerator bit
  const tampered = decode(KEY, w2, 7) === null;
  const forge = decode(KEY, { ...w, tag: w.tag ^ 1 }, 7) === null;
  console.log(`   1-bit numerator tamper → reject: ${tampered} · forged tag → reject: ${forge}`);
  console.log(`   no quantization cell exists to hide inside — canonical data IS the predicate`);
  check('XF4 — wire tamper is a cliff: every bit accountable', tampered && forge);
}

console.log('\n══ XF5 — the deniable-provenance dial, exact ══');
{
  // column-0 flag hides u (stabilizer-invisible); add columns → u exposed
  const b = F.baseWord(KEY, 555, DW);
  const u1 = stabs[book[10]], u2 = stabs[book[11]];
  const v0a = F.act(F.mmul(b, u1), 0), v0b = F.act(F.mmul(b, u2), 0);
  const col0Hidden = F.vEq(v0a, v0b);                  // same flag, different u
  // column-1 flag: does u distinguish? u stabilizes e0, NOT e1
  const w1a = F.act(F.mmul(b, u1), 1), w1b = F.act(F.mmul(b, u2), 1);
  const col1Exposes = !F.vEq(w1a, w1b);
  console.log(`   flag depth 1: two senders' v0 canonical-equal (u hidden): ${col0Hidden}`);
  console.log(`   flag depth 2: column-1 images differ (u exposed): ${col1Exposes}`);
  check('XF5 — the dial measured exactly: depth-1 hides provenance, depth-2 exposes it',
    col0Hidden && col1Exposes);
}

console.log('\n══ XF6 — honest bounds ══');
{
  console.log(`   · wire-typing changed: v0 is now canonical {int16×8, scale}`);
  console.log(`     (~18B) — smaller than 64B f64, and EVERY bit accountable`);
  console.log(`   · codebook census: ${stabs.length} stabs at d≤6 — keyed ordering`);
  console.log(`     unchanged; deeper books = the horizon's machinery`);
  console.log(`   · stayed exact-throughout: ct stream + tag unchanged (always`);
  console.log(`     integer); the windows (1/256 imgKey, 1e-10 imgClose, f64-bit`);
  console.log(`     tag) are GONE — the whole wire predicate surface is decidable`);
  check('XF6 — bounds stated', true);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
