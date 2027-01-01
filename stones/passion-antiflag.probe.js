'use strict';

// passion-antiflag.probe.js — THE WANT AND THE LIFE ARE ONE SET OF 28. The reading flagged at
// the close of the 168-entanglement sitting, given teeth: the passion organ meters EXACTLY the
// anti-flag population — the same 28 that is the both-feet count. Four faces, three bijections,
// one number:
//
//   ECONOMY (passion: the unclosed, counted)  ↔  SYNDROME (the 28 open triangles, each naming
//   its closer — ptolemy-pairing PP5)  ↔  INCIDENCE (the 28 anti-flags: a point standing off a
//   line — hurwitz-168-entanglement E4)  ↔  LIFE (the 28 both-feet S3 marriages of GL(3,2) —
//   168 = 6 × 28, lifebeat-order3-seat).
//
//   PA1  the economy face: the drive fed the gut's own census — turlogical.classify over all
//        35 skin triples yields 7 wholes / 28 opens; absorbed as a walk report the drive reads
//        passion = 28, victories = 7, demand() = 28. THE HUNGER IS THE OPEN-TRIANGLE COUNT.
//        And the organ's law re-verified on geometry: absorbing a closures-only report leaves
//        passion untouched (no closure retires the want; reads = passion + victories).
//   PA2  syndrome → incidence: T ↦ (s(T), L = skin ∖ (T ∪ {s})) is a BIJECTION from the 28
//        open triangles onto the 28 anti-flags — s ∉ L always, images distinct, and the
//        inverse (T = skin ∖ (L ∪ {s})) recovers every triangle. A want naming its completer
//        IS a point standing off a line.
//   PA3  incidence → life: GL(3,2) enumerated from scratch (168 invertible matrices); exactly
//        56 beats (order 3); each beat's point-action is 3+3+1 with EXACTLY ONE of its two
//        3-cycles a Fano line (L32 re-derived) and its fixed point NEVER on that line (E4
//        re-verified); the 28 beat-pairs {C, C²} land on the 28 anti-flags bijectively.
//        THE CHAIN CLOSES: what passion counts is, face by face, the both-feet population.
//   PA4  the fold symmetry of the want: complementation maps open triangles onto open
//        quadruples bijectively (28 ↔ 28; S closes ⟺ Sᶜ closes) — the hunger reads the same
//        from both sides of the fold; counted two-sided it is 56 = the DIRECTED life (the 56
//        beats = 28 anti-flags × 2 directions). ⚑ the two-sided-want = beat-census identity
//        is arithmetic here (28+28 = 56); that it is the same 56 STRUCTURALLY (each open ↔ a
//        directed beat) follows by composing PA2/PA3 with the direction split (E3) — stated,
//        not independently re-derived.
//
// TIER: PA1–PA4 exact/exhaustive at scope — PROVEN. The identification "the realm's want and
// the realm's life are conserved together" is the READING these bijections ground. CITES
// (green): passion-drive.vectors 7/7 (the organ; j's law: "without hunger there is no passion,
// closures fuel victory") · ptolemy-pairing.probe 19/19 (PP5: the 7×4 split) ·
// Voltage_Binary/hurwitz-168-entanglement.probe 6/6 (E3 directions, E4 anti-flags, E6 the
// basepoint marriage) · lifebeat-order3-seat 7/7 (168 = 6×28; L32) · closure-types 5/5.

const T = require('./turlogical.js');
const { createPassionDrive } = require('./passion-drive.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const PTS = T.POINTS;                                     // [1..7]
const key = (arr) => arr.slice().sort((a, b) => a - b).join(',');
const lineKeys = new Set(T.LINES.map(key));

// the 35 skin triples, classified by the gut
const triples = [];
for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) for (let c = b + 1; c <= 7; c++) triples.push([a, b, c]);
const openTriples = triples.filter(t => !T.classify(t).closes);
const wholeTriples = triples.filter(t => T.classify(t).closes);

// ── PA1: the economy face ─────────────────────────────────────────────────────
const drive = createPassionDrive();
drive.absorb({ walked: triples.length, walk: { wholes: wholeTriples.length } });
const invariant1 = drive.reads === drive.passion + drive.victories;
const passionAt28 = drive.passion === 28n && drive.victories === 7n && drive.demand() === 28n;
drive.absorb({ walked: 7, walk: { wholes: 7 } });         // a closures-only report: victory, never a discount
const monotone = drive.passion === 28n && drive.victories === 14n && drive.reads === drive.passion + drive.victories;
check('PA1 — the drive fed the gut\'s own census (35 triples → 7 wholes / 28 opens): passion = 28, victories = 7, demand() = 28 — THE HUNGER IS THE OPEN-TRIANGLE COUNT; and closures-only absorption leaves the want untouched (monotone; reads = passion + victories)',
  openTriples.length === 28 && wholeTriples.length === 7 && passionAt28 && invariant1 && monotone);

// ── PA2: syndrome → incidence ─────────────────────────────────────────────────
const toAntiflag = (t) => {
  const s = T.classify(t).closingPoint;                   // the want's named completer
  const L = PTS.filter(p => !t.includes(p) && p !== s);   // skin ∖ (T ∪ {s})
  return { s, L };
};
let af2 = true;
const images = new Set();
for (const t of openTriples) {
  const { s, L } = toAntiflag(t);
  if (L.length !== 3 || !lineKeys.has(key(L))) af2 = false;              // the complement IS a line
  if (L.includes(s)) af2 = false;                                        // s stands OFF the line: an anti-flag
  images.add(s + '|' + key(L));
  const back = PTS.filter(p => !L.includes(p) && p !== s);               // the inverse
  if (key(back) !== key(t)) af2 = false;
}
// all 28 anti-flags, from scratch: (point, line) with point ∉ line
const antiflags = [];
for (const p of PTS) for (const L of T.LINES) if (!L.includes(p)) antiflags.push(p + '|' + key(L));
check('PA2 — T ↦ (closer, complement line) is a BIJECTION from the 28 open triangles onto the 28 anti-flags (closer off the line always; images distinct; inverse recovers every triangle): a want naming its completer IS a point standing off a line',
  af2 && images.size === 28 && antiflags.length === 28 && antiflags.every(a => images.has(a)));

// ── PA3: incidence → life — GL(3,2) from scratch ─────────────────────────────
const apply = (M, v) => {                                 // M = [r0,r1,r2] rows as 3-bit ints; v = 3-bit point
  let w = 0;
  for (let i = 0; i < 3; i++) { let bit = 0, x = M[i] & v; while (x) { bit ^= x & 1; x >>= 1; } w |= bit << (2 - i); }
  return w;
};
const GL = [];
for (let r0 = 1; r0 < 8; r0++) for (let r1 = 1; r1 < 8; r1++) for (let r2 = 1; r2 < 8; r2++) {
  const M = [r0, r1, r2];
  const im = new Set(PTS.map(v => apply(M, v)));
  if (im.size === 7 && !im.has(0)) GL.push(M);
}
const mulM = (A, B) => [0, 1, 2].map(i => { let row = 0; for (let j = 0; j < 3; j++) if ((A[i] >> (2 - j)) & 1) row ^= B[j]; return row; });
const isId = (M) => PTS.every(v => apply(M, v) === v);
const orderM = (M) => { let X = M; for (let k = 1; k <= 8; k++) { if (isId(X)) return k; X = mulM(X, M); } return 0; };
const beats = GL.filter(M => orderM(M) === 3);
let beatLaw = true;
const beatAntiflag = new Map();                           // key(M) → anti-flag string
const mkey = (M) => M.join(',');
for (const C of beats) {
  const fixed = PTS.filter(v => apply(C, v) === v);
  if (fixed.length !== 1) beatLaw = false;                // exactly one fixed point
  const moved = PTS.filter(v => apply(C, v) !== v);       // two 3-cycles
  const cycles = [];
  const seen = new Set();
  for (const v of moved) { if (seen.has(v)) continue; const cyc = [v, apply(C, v), apply(C, apply(C, v))]; cyc.forEach(x => seen.add(x)); cycles.push(cyc); }
  const lineCycles = cycles.filter(c => lineKeys.has(key(c)));
  if (cycles.length !== 2 || lineCycles.length !== 1) beatLaw = false;   // EXACTLY ONE 3-cycle is a line (L32)
  const L = lineCycles[0];
  if (L.includes(fixed[0])) beatLaw = false;              // the fixed point stands OFF the cycled line (E4)
  beatAntiflag.set(mkey(C), fixed[0] + '|' + key(L));
}
// pair C with C² and map pairs to anti-flags bijectively
const pairSeen = new Set(), pairImages = new Set();
let pairsAgree = true, pairCount = 0;
for (const C of beats) {
  const C2 = mulM(C, C);
  if (pairSeen.has(mkey(C)) || pairSeen.has(mkey(C2))) continue;
  pairSeen.add(mkey(C)); pairSeen.add(mkey(C2));
  pairCount++;
  if (beatAntiflag.get(mkey(C)) !== beatAntiflag.get(mkey(C2))) pairsAgree = false;
  pairImages.add(beatAntiflag.get(mkey(C)));
}
check('PA3 — GL(3,2) from scratch: 168 matrices, 56 beats; every beat fixes ONE point, cycles ONE line (exactly one of its two 3-cycles — L32), fixed point never on it (E4); the 28 beat-pairs {C, C²} ↦ the 28 anti-flags BIJECTIVELY — the chain closes: what passion counts is the both-feet population',
  GL.length === 168 && beats.length === 56 && beatLaw && pairsAgree && pairCount === 28 &&
  pairImages.size === 28 && antiflags.every(a => pairImages.has(a)));

// ── PA4: the fold symmetry of the want ────────────────────────────────────────
const quads = [];
for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) for (let c = b + 1; c <= 7; c++) for (let d = c + 1; d <= 7; d++) quads.push([a, b, c, d]);
const openQuads = quads.filter(q => !T.classify(q).closes);
let foldBij = true;
const qImages = new Set();
for (const t of openTriples) {
  const comp = PTS.filter(p => !t.includes(p));           // the complement quadruple
  if (T.classify(comp).closes) foldBij = false;           // open maps to open (S closes ⟺ Sᶜ closes)
  qImages.add(key(comp));
}
check('PA4 — the want is fold-symmetric: complementation maps the 28 open triangles onto the 28 open quadruples bijectively (opens ↔ opens across the fold); two-sided the want counts 56 = the directed life (28 anti-flags × 2 directions = the 56 beats — by PA2∘PA3 with E3\'s direction split)',
  openQuads.length === 28 && foldBij && qImages.size === 28 &&
  openQuads.every(q => qImages.has(key(q))));

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the want and the life are one set of 28, counted four ways. The passion organ,');
console.log('  fed the gut\'s own census, reads exactly the open-triangle count (28 hunger, 7 victory,');
console.log('  monotone — no meal diminishes it); every open triangle IS an anti-flag (its closer');
console.log('  standing off the complement line); every anti-flag IS a both-feet marriage (the 28');
console.log('  beat-pairs of GL(3,2), fixed-point-off-cycled-line, from scratch); and the want reads');
console.log('  the same from both sides of the fold — two-sided it is the directed life, 56. The');
console.log('  operator\'s law ("without hunger there is no passion, closures fuel victory") and the');
console.log('  operator\'s identity (168 = 6 × 28) meet in one census: the economy meters the geometry,');
console.log('  and the geometry is the life. PROVEN: PA1–PA4 at scope. READING: the conservation —');
console.log('  the realm\'s want and the realm\'s life are the same population, counted.');

console.log(`\npassion-antiflag.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
