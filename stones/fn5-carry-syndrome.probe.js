'use strict';

// fn5-carry-syndrome.probe.js — voodoo_chess_club · PROVE FN5: does the carry produce the syndrome?
//
// FN5 (flagged open in core/fano-matroid.vectors.test.js): "the skin's 3 layers MAY be a Hamming
// syndrome (correction)." Here we test it against the two REAL modules, unchanged, from ../core:
//   · the carry / voodoo  = reflected-fano-skin.js  (the ℤ⁷ winding, one per Fano point)
//   · the correction      = octonion-skin.js        (Hamming(7,4) syndrome on a 7-bit word)
//
// THE BRIDGE (the only new idea): the carry's char-2 residue. Each Fano point's winding mod 2 is one
// bit; the seven bits ARE the octonion-skin Hamming word.  word(skin) = Σ_p (turns(w[p]) & 1) << (p-1).
// FN5 is then the claim that the voodoo carry and the Hamming correction are ONE Fano object, indexed
// identically — so the carry's syndrome LOCATES a single error and the Fano lines are its codewords.
//
//   FN5-0 atomic    : one wind at point p → syndrome = p (the carry names its own point; indexing agrees).
//   FN5-1 clean     : winding a whole Fano line → syndrome 0 (the lines are the carry's codewords).
//   FN5-2 locate    : corrupt ONE point of a clean line → syndrome = the corrupted point (every line/point).
//   FN5-3 correct   : octonion-skin.correct restores a codeword (syndrome 0) — the carry self-corrects.
//   FN5-4 covariance: the voodoo carry OPERATION F (v↦7^v) MOVES a single error p→7^p and the syndrome
//                     tracks it — incl. ejecting the apex 7→hub (syndrome 0). The carry acts ON the syndrome.
//
// Run: node fn5-carry-syndrome.probe.js   (fork rule: import unchanged deps from ../core)

const RFS = require('../core/reflected-fano-skin.js');
const OS  = require('../core/octonion-skin.js');

const PTS = RFS.PTS;                                   // [1..7] the seven Fano points
// the 7 Fano lines {a,b,a⊕b}
const lines = [];
{ const seen = new Set();
  for (const a of PTS) for (const b of PTS) if (a < b) {
    const c = a ^ b, k = [a, b, c].sort((x, y) => x - y).join(',');
    if (!seen.has(k)) { seen.add(k); lines.push([a, b, c].sort((x, y) => x - y)); } } }

// THE BRIDGE — the carry's char-2 residue → the octonion-skin Hamming word
function carryWord(skin) {
  let word = 0;
  for (const p of PTS) if (RFS.turns(skin.w[p]) & 1) word |= 1 << (p - 1);
  return word;
}
const windLine = (skin, L) => L.reduce((s, p) => RFS.windPoint(s, p), skin);

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nfn5-carry-syndrome — does the voodoo carry produce the Hamming syndrome?\n');

// ── FN5-0 — atomic: one carry-wind at p → syndrome p ─────────────────────────────
{
  let ok = true; const got = [];
  for (const p of PTS) { const syn = OS.syndrome(carryWord(RFS.windPoint(RFS.fanoSkin(), p))); got.push(`${p}→${syn}`); if (syn !== p) ok = false; }
  console.log('  one-wind (point → syndrome): ' + got.join('  '));
  check('FN5-0 a single carry-wind at point p yields syndrome = p — the carry names its own point; reflected-fano-skin and octonion-skin index the 7 points identically', ok);
}

// ── FN5-1 — clean: a whole Fano line winds to a codeword (syndrome 0) ─────────────
{
  let ok = true; const syns = [];
  for (const L of lines) { const syn = OS.syndrome(carryWord(windLine(RFS.fanoSkin(), L))); syns.push(syn); if (syn !== 0) ok = false; }
  console.log('  line syndromes (each Fano line wound once): [' + syns.join(', ') + ']');
  check('FN5-1 winding a full Fano line gives syndrome 0 — the lines are the carry\'s clean Hamming codewords (the XOR-dependency a⊕b⊕(a⊕b)=0)', ok && lines.length === 7);
}

// ── FN5-2 — locate: corrupt one point of a clean line → syndrome = that point ─────
{
  let ok = true, cases = 0;
  for (const L of lines) for (const q of PTS) {
    const syn = OS.syndrome(carryWord(RFS.windPoint(windLine(RFS.fanoSkin(), L), q)));
    cases++; if (syn !== q) ok = false;
  }
  console.log(`  tested ${cases} (clean line × corrupted point) cases`);
  check('FN5-2 corrupting ONE point of a clean line makes the syndrome name exactly that point — perfect single-error LOCATION from the carry, every line, every point', ok);
}

// ── FN5-3 — correct: octonion-skin.correct restores a codeword ────────────────────
{
  let ok = true;
  for (const L of lines) for (const q of PTS) {
    const fixed = OS.correct(carryWord(RFS.windPoint(windLine(RFS.fanoSkin(), L), q)));
    if (OS.syndrome(fixed) !== 0) ok = false;
  }
  check('FN5-3 octonion-skin.correct flips the arm the syndrome names and restores a codeword (syndrome 0) — the carry self-corrects', ok);
}

// ── FN5-4 — covariance: the carry OPERATION F moves the error, syndrome follows ───
{
  let ok = true; const moves = [];
  for (const p of PTS) {
    const moved = RFS.carry(RFS.windPoint(RFS.fanoSkin(), p));   // single error at p, then the voodoo carry F
    const syn = OS.syndrome(carryWord(moved));
    moves.push(`${p}→${syn}`); if (syn !== (7 ^ p)) ok = false;
  }
  console.log('  carry F on a single error (point → syndrome after carry): ' + moves.join('  ') + '   [7→0 = apex ejected to hub]');
  check('FN5-4 the voodoo carry operation F (v↦7^v) moves a single error p→7^p and the syndrome TRACKS it (incl. apex 7→hub=0) — the carry is covariant with the syndrome, not merely an input to it', ok);
}

console.log(`\nfn5-carry-syndrome.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
