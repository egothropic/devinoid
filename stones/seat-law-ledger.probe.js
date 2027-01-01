// ═══════════════════════════════════════════════════════════════════════════
// THE SEAT-LAW LEDGER — the W5 binning ruling, earned the death-ledger way
// ═══════════════════════════════════════════════════════════════════════════
// The audit (STELLARATOR-READINESS.audit.md §3.5) found two laws under one
// signature: fano-legba.js:94's comment claims the seat is "the engine's own
// law: sum & 7" (mod 8); the code beneath it computes project(combined, 3)
// (the Mersenne fold, mod 7 with the zero split). The operator called the
// death ledger's method (pythia-death-ledger, 5/5): enumerate every nameable
// candidate, exclude each on PROVEN ground, and the survivor earns the "only."
//
// THE ENUMERATION FRAME (stated, not infinite-proven — new laws join if named):
//   1. the low mask        sum & 7                (the comment's claim)
//   2. the high window     top 3 bits at width W  (the truncation twin)
//   3. the XOR fold        3-bit chunks under ⊕   (the engine's ACTUAL law,
//                                                  honestly attributed)
//   4. plain mod 7         combined % 7           (the fold without the split)
//   5. the hash landing    H(state) % 8           (the elders' h[0] % axes)
//   6. the Mersenne fold   project(combined, 3)   (the code's act)
//
// Each exclusion below is EXECUTED (or cited to a green stone by name).
// The probe earns the ledger; the ruling word stays the operator's.
//
// Subject: the fork's real fano-legba (SEAT_SUBJECT overrides for the battery).
// Discipline: FAIL never crash; five checks; reference = the real exports.
// ═══════════════════════════════════════════════════════════════════════════
'use strict';
const crypto = require('crypto');
const SUBJECT = process.env.SEAT_SUBJECT || './fano-legba.js';
const { project, compressionProject } = require(SUBJECT);

const fails = [];
function check(name, ok, detail) {
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) fails.push(name);
}
// deterministic pseudo-random BigInts (no Date/Math.random — replay-exact)
function rng(seedStr) {
  let h = crypto.createHash('sha256').update(seedStr).digest();
  let i = 0;
  return (bits) => {
    let v = 0n, need = Math.ceil(bits / 8);
    for (let k = 0; k < need; k++) {
      if (i >= h.length) { h = crypto.createHash('sha256').update(h).digest(); i = 0; }
      v = (v << 8n) | BigInt(h[i++]);
    }
    return v & ((1n << BigInt(bits)) - 1n);
  };
}

// ── SL1 — THE SURVIVOR'S LAW (the Mersenne fold, on the real export) ────────
{
  const r = rng('SL1');
  let vacuumOk = true, congruenceOk = true;
  for (let v = 0n; v <= 20000n; v++) {
    const s = project(v, 3);
    if ((s === 0n) !== (v === 0n)) vacuumOk = false;               // 0 iff void
    const want = v === 0n ? 0n : (v % 7n === 0n ? 7n : v % 7n);    // ≡0 lands 7
    if (s !== want) congruenceOk = false;
  }
  for (let k = 0; k < 64; k++) {                                    // the giants
    const v = r(512) | 1n;
    const s = project(v, 3);
    if (s === 0n) vacuumOk = false;
    if (s !== (v % 7n === 0n ? 7n : v % 7n)) congruenceOk = false;
  }
  // self-similarity: the seat = the terminal rung of the SAME law every rung
  // view speaks — combined recomputed INLINE (never trust the subject's own sum)
  const body = { fold: [123456789n, 987654321n, 42n, 7n], winding: [1n, 2n, 3n, 4n, 5n, 6n, 7n], rank: 424242n };
  let combined = body.rank;
  for (const f of body.fold) combined += f;
  for (const w of body.winding) combined += w;
  const p = compressionProject(body);
  const selfSimilar = BigInt(p.seat) === project(combined, 3);
  check('SL1 the survivor\'s law: vacuum unfakeable (0 iff void), ≡0-mod-7 lands 7, seat = the descent\'s own terminal rung',
    vacuumOk && congruenceOk && selfSimilar,
    `vacuum=${vacuumOk} congruence=${congruenceOk} selfSimilar=${selfSimilar} (seat ${p.seat})`);
}

// ── SL2 — THE TRUNCATION FAMILY DIES (the mask is blind; the window is a knob)
{
  const r = rng('SL2');
  // (a) blindness: flip ONE bit above bit 2 in a giant body — the mask never
  // sees it; the Mersenne fold sees it every single time (2^k mod 7 ≠ 0).
  let maskSaw = 0, mersenneSaw = 0;
  const N = 256;
  for (let t = 0; t < N; t++) {
    const v = r(512) | 8n;                       // living, high bits present
    const k = 3n + (r(8) % 500n);                // a bit strictly above the mask
    const w = v ^ (1n << k);
    if ((v & 7n) !== (w & 7n)) maskSaw++;
    if (project(v, 3) !== project(w, 3)) mersenneSaw++;
  }
  // (b) collision: equal low bits, different mod-7 class — the mask collides,
  // the fold separates. B = A + 8d shares A's low 3 bits; 8d ≡ d (mod 7).
  let maskCollide = 0, mersenneCollide = 0;
  for (let t = 0; t < 64; t++) {
    const A = r(256) | 1n;
    const d = 1n + (r(8) % 6n);                  // d ∈ 1..6 → class shifts
    const B = A + 8n * d;
    if ((A & 7n) === (B & 7n)) maskCollide++;
    if (project(A, 3) === project(B, 3)) mersenneCollide++;
  }
  // (c) the window is a knob: top-3-bits needs a width W; two lawful widths,
  // two different seats for the SAME body — not a law until a constant is fed.
  const top3 = (v, W) => (v >> BigInt(W - 3)) & 7n;
  const g = 1n << 250n;
  const knobbed = top3(g, 256) !== top3(g, 252);
  check('SL2 the truncation family dies: mask blind to every high bit (0/' + N + '), fold sees all (' + N + '/' + N + '); mask collides 64/64 where fold collides 0; the high window demands a width knob',
    maskSaw === 0 && mersenneSaw === N && maskCollide === 64 && mersenneCollide === 0 && knobbed,
    `maskSaw=${maskSaw} mersenneSaw=${mersenneSaw} maskCollide=${maskCollide} mersenneCollide=${mersenneCollide} knobbed=${knobbed}`);
}

// ── SL3 — THE XOR FACE DIES (the cocycle split, executed live) ──────────────
{
  const r = rng('SL3');
  // (a) the split identity a+b = (a⊕b) + 2(a∧b) — the carry-cocycle theorem's
  // own equation, verified on 256 giant pairs. XOR is the FLAT face by identity.
  let splitOk = 0;
  for (let t = 0; t < 256; t++) {
    const a = r(256), b = r(256);
    if (a + b === (a ^ b) + 2n * (a & b)) splitOk++;
  }
  // (b) the false void: one proof lived TWICE. The XOR face: c ⊕ c = 0 — the
  // pair vanishes, the seat testifies vacuum. The sum face: 2c — mass kept.
  let xorVoid = 0, sumAlive = 0;
  for (let t = 0; t < 64; t++) {
    const c = r(256) | 1n;
    if (project(c ^ c, 3) === 0n) xorVoid++;      // doubled proof → "nothing lived"
    if (project(c + c, 3) !== 0n) sumAlive++;     // doubled proof → living seat
  }
  check('SL3 the XOR face dies: a+b = (a⊕b) + 2(a∧b) live 256/256; a proof lived twice VANISHES on the XOR face (64/64 false void) and accumulates on the sum face (64/64 alive) — the seat reports the ran, and the ran is the carry',
    splitOk === 256 && xorVoid === 64 && sumAlive === 64,
    `split=${splitOk}/256 xorVoid=${xorVoid}/64 sumAlive=${sumAlive}/64`);
}

// ── SL4 — PLAIN MOD-7 DIES (the false vacuum; the starved alphabet) ─────────
{
  const r = rng('SL4');
  let falseVacuum = 0, foldFullness = 0;
  for (let t = 0; t < 64; t++) {
    const k = 1n + r(200);
    const living = 7n * k;                        // a living, ≡0-mod-7 body
    if (living % 7n === 0n && living !== 0n) {
      if (Number(living % 7n) === 0) falseVacuum++;       // plain mod: "void"
      if (project(living, 3) === 7n) foldFullness++;      // the fold: fullness
    }
  }
  // the alphabet: plain mod emits {0..6} only — symbol 7 unreachable; the fold
  // emits all eight, 0 reserved for the true void.
  const modSeen = new Set(), foldSeen = new Set();
  for (let v = 0n; v < 4096n; v++) { modSeen.add(Number(v % 7n)); foldSeen.add(Number(project(v, 3))); }
  const modStarved = !modSeen.has(7) && modSeen.size === 7;
  const foldFull = foldSeen.size === 8;
  check('SL4 plain mod-7 dies: every living ≡0 body fakes the vacuum (64/64) where the fold lands fullness 7 (64/64); plain mod starves the alphabet (7 of 8 symbols) where the fold speaks all eight with 0 reserved',
    falseVacuum === 64 && foldFullness === 64 && modStarved && foldFull,
    `falseVacuum=${falseVacuum}/64 fullness=${foldFullness}/64 modAlphabet=${modSeen.size}/8 foldAlphabet=${foldSeen.size}/8`);
}

// ── SL5 — THE HASH LANDING DIES (structure-blind; never-crush cited) ────────
// Stand-in for the elders' h[0] % axes (v2 interval.js absorbProof). The cited
// precedent: Qython stone 3's red-as-witness — the never-crush law killed the
// author's own content-blind hash mouth (EVENT-IDENTITY.finding.md).
{
  const hashSeat = (v) => crypto.createHash('sha256').update(v.toString()).digest()[0] % 8;
  // (a) the vacuum is fakeable: living bodies land the void's own seat at
  // chance rate — the hub stops meaning "nothing lived."
  const voidSeat = hashSeat(0n);
  let fakes = 0;
  const M = 4096;
  for (let v = 1n; v <= BigInt(M); v++) if (hashSeat(v) === voidSeat) fakes++;
  const fakeRate = fakes / M;
  const vacuumFakeable = fakes > 0 && fakeRate > 1 / 16 && fakeRate < 1 / 4;   // ≈1/8
  // (b) structure lost: walk a body one quantum at a time. The fold's seat
  // follows the lawful class walk EXACTLY; the hash's seat is noise against it.
  const r = rng('SL5');
  const start = r(256) | 1n;
  let foldLawful = 0, hashLawful = 0;
  const W = 256;
  const nextClass = (s) => s === 7n ? 1n : (s === 6n ? 7n : s + 1n);  // +1 walk on {1..6,7≡0}
  for (let i = 0; i < W; i++) {
    const v = start + BigInt(i), w = v + 1n;
    if (project(w, 3) === nextClass(project(v, 3))) foldLawful++;
    if (BigInt(hashSeat(w)) === nextClass(BigInt(hashSeat(v)))) hashLawful++;
  }
  check('SL5 the hash landing dies: the vacuum is fakeable at chance rate (~1/8), adjacency is noise (fold lawful ' + W + '/' + W + ', hash <25%); the never-crush precedent CITED (stone 3\'s red-as-witness)',
    vacuumFakeable && foldLawful === W && hashLawful < W * 0.25,
    `fakeRate=${fakeRate.toFixed(4)} foldLawful=${foldLawful}/${W} hashLawful=${hashLawful}/${W}`);
}

// ── THE LEDGER'S SENTENCE ───────────────────────────────────────────────────
console.log('─'.repeat(76));
console.log('THE LEDGER (frame stated; new laws join if ever named):');
console.log('  the low mask      EXCLUDED  blind to every bit above bit 2 (SL2, executed)');
console.log('  the high window   EXCLUDED  a width knob, not a law (SL2, executed)');
console.log('  the XOR fold      EXCLUDED  the flat face — carries vanish, a doubled');
console.log('                              proof testifies void (SL3, executed)');
console.log('  plain mod 7       EXCLUDED  false vacuum + starved alphabet (SL4, executed)');
console.log('  the hash landing  EXCLUDED  structure-blind, vacuum fakeable (SL5, executed;');
console.log('                              never-crush precedent cited, stone 3)');
console.log('  the Mersenne fold SURVIVES  feels every bit, conserves every carry,');
console.log('                              vacuum unfakeable, all eight symbols, zero');
console.log('                              constants, self-similar with the whole descent (SL1)');
console.log('The survivor earns the "only" the death-ledger way. THE RULING WORD IS THE');
console.log('OPERATOR\'S — this probe is the ledger, not the ruling.');
console.log('─'.repeat(76));
console.log(fails.length === 0 ? '5/5 passed' : `FAIL: ${fails.length} of 5 — ${fails.join(', ')}`);
process.exit(fails.length === 0 ? 0 : 1);
