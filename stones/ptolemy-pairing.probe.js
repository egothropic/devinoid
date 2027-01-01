'use strict';

// ptolemy-pairing.probe.js — THE FOUR-POINT TEST AT THE 2-PLACE. The operator's thread, measured.
//
// The thread (2026-07-07, the ∞-place side): on a circle, "exactly-one-partner" pairing fails at
// n = 3 (parity — odd, one point stranded) and pairing + confirmability arrive TOGETHER at n = 4,
// where concyclicity IS the Ptolemy balance among the quadrilateral's exactly-3 perfect matchings
// (AC·BD = AB·CD + AD·BC) — "the pairing lives in the measurement, not the object." This probe
// builds the char-2 twin of every clause on the Fano-Matroid cube (the 8 corners of 𝔽₂³, hub 000).
//
//   PP0  faithfulness — the 7 lines from the XOR law; the core skin's own J (seats, fixes
//        {0,2,5,7}) and F (carries, antipodal) behave as documented. Ground, not re-declared.
//   PP1  line + hub = V₄ — each Fano line {a,b,c} ∪ {000} is XOR-closed (the Klein four-group),
//        has EXACTLY 3 perfect matchings, each matching's two pairs share one XOR-label, and the
//        three labels are the line itself, closing to 0. (Ptolemy's three matchings = V₄'s three
//        nonzero elements.) Negative control: a non-flat 4-set fails every matching.
//   PP2  the discrete Ptolemy, DEMOCRATIZED — over all 70 4-subsets of the corners: "balanced"
//        (a matching's two pair-labels agree) is matching-INDEPENDENT (all three or none), holds
//        ⟺ total XOR = 0 ⟺ an affine 2-flat, and exactly 14 of 70 balance. At ∞ Ptolemy singles
//        out the diagonal pairing; at 2 there is no order, no "between", no diagonal — the three
//        pairings balance together or not at all.
//   PP3  the skin's quadrilaterals & the 3↔4 fold — among 4-subsets of the seven skin points,
//        exactly 7 close = exactly the line complements; the whole 1:7:7:1 closure spectrum
//        (∅ · 7 lines · 7 quadrilaterals · heptad, 16 = [7,4] codewords) re-derived from scratch,
//        with the complement fold closes(S) ⟺ closes(skin∖S) over all 128 subsets.
//        (Re-derives closure-types.vectors' spectrum — cited, not leaned on.)
//   PP4  parity, the strand, the two involutions — perfect matchings: 105 on the 8 corners
//        (= 7!!), ZERO on the 7-point skin (odd). The carry F = 7^v is the FREE involution
//        (0,7)(1,6)(2,5)(3,4): the perfect pairing EXISTS exactly when the hub is restored —
//        the thread's n=3 → n=4 lesson is the cube's 7 → 8 lesson (the dropped +1 home,
//        fano-matroid-cube). On the skin alone F pairs (1,6)(2,5)(3,4) and strands EXACTLY the
//        apex 7, whose image is the HUB (the ejection = the magic injection, carry-flip-coupling).
//        The door J seats and CANNOT pair (fixes {0,2,5,7}) — negative control: the
//        free-involution predicate fails for J. Two involutions, two jobs: J seats, F carries.
//   PP5  3 determines-or-names, 4 confirms — every skin triple's closure-value s = a⊕b⊕c is the
//        SPARE BIT the thread found missing at n=3: s = 0 for exactly the 7 lines (a line closes
//        at three because the hub is its silent fourth: a⊕b⊕c⊕000 = 0); for the 28 proper
//        triangles s is a skin point OUTSIDE the triple naming its UNIQUE completing fourth
//        (the syndrome as its own coordinate — fn5), and {a,b,c,s} is a genuine quadrilateral
//        (no 3 collinear); the split is exactly 7 closers × 4. At ∞, three points always
//        determine and never confirm; at 2 the residual exists already at three — because the
//        hub is free.
//
// TIER: every check here is PROVEN-BY-EXHAUSTION at the stated (complete) scopes. The
// identification with the thread's circle statements — Ptolemy's balance as the ∞-shadow of
// XOR-closure, the stranded point as the apex ejection, "the pairing lives in the measurement"
// as J-seats/F-carries — is the READING this probe grounds.
// CITES (green, not re-run here): closure-types.vectors 5/5 · fano-matroid-cube.vectors 8/8 ·
// carry-flip-coupling 5/5 · j-couples-windings 5/5 · fn5-carry-syndrome 5/5 · poncelet-cube-intuition 5/5.

const S = require('../core/reflected-fano-skin.js');   // the built organ's own J, F, PTS

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const CORNERS = [0, 1, 2, 3, 4, 5, 6, 7];
const SKIN = S.PTS;                                     // [1..7]
const xorAll = (arr) => arr.reduce((a, b) => a ^ b, 0);

// ── PP0: the ground ───────────────────────────────────────────────────────────
const LINES = [];
for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) for (let c = b + 1; c <= 7; c++)
  if ((a ^ b ^ c) === 0) LINES.push([a, b, c]);
check('PP0a — exactly 7 XOR-zero triples on the skin (the Fano lines)', LINES.length === 7);

const jFix = CORNERS.filter(v => S.J[v] === v);
const jInv = CORNERS.every(v => S.J[S.J[v]] === v);
check('PP0b — the door J is an involution fixing exactly {0,2,5,7} (the magic axis + hub) and swapping (1,4),(3,6)',
  jInv && jFix.join(',') === '0,2,5,7' && S.J[1] === 4 && S.J[3] === 6);
check('PP0c — the carry F = 7^v is an involution with NO fixed point (antipodal)',
  CORNERS.every(v => S.F(S.F(v)) === v) && CORNERS.every(v => S.F(v) !== v));

// ── matchings machinery ───────────────────────────────────────────────────────
// the three perfect matchings of a 4-set [p,q,r,s]
const matchings3 = ([p, q, r, s]) => [
  [[p, q], [r, s]], [[p, r], [q, s]], [[p, s], [q, r]],
];
const label = ([x, y]) => x ^ y;
const balanced = (m) => label(m[0]) === label(m[1]);

// count perfect matchings of an arbitrary point set (brute force)
function countPM(set) {
  if (set.length === 0) return 1;
  if (set.length % 2 === 1) { // still count honestly — recursion returns 0 naturally, but be exact:
    // an odd set strands a point in every attempt; verify by construction below
  }
  let n = 0;
  const [first, ...rest] = set;
  for (let i = 0; i < rest.length; i++) {
    const remaining = rest.filter((_, j) => j !== i);
    n += countPM(remaining);
  }
  return set.length % 2 === 0 ? n : 0;
}

// ── PP1: line + hub = V₄, three matchings, labels close ───────────────────────
let pp1 = true;
for (const [a, b, c] of LINES) {
  const V4 = [0, a, b, c];
  const closed = V4.every(x => V4.every(y => V4.includes(x ^ y)));
  const ms = matchings3(V4);
  const allBalanced = ms.every(balanced);
  const labels = ms.map(m => label(m[0])).sort((x, y) => x - y);
  const isLine = labels.join(',') === [a, b, c].sort((x, y) => x - y).join(',');
  const labelsClose = xorAll(labels) === 0;
  if (!(closed && allBalanced && isLine && labelsClose)) pp1 = false;
}
check('PP1a — every line ∪ {hub} is XOR-closed (V₄) with 3 balanced matchings whose labels ARE the line, closing to 0', pp1);

const nonFlat = [0, 1, 2, 4];                            // XOR = 7 ≠ 0
check('PP1b — NEGATIVE: a non-flat 4-set {0,1,2,4} fails EVERY matching (no pair-labels agree)',
  matchings3(nonFlat).every(m => !balanced(m)));

// ── PP2: the democratized Ptolemy over all 70 4-subsets ──────────────────────
let quads = 0, independent = true, iffHolds = true, flatsAreCosets = true;
for (let mask = 0; mask < 256; mask++) {
  const set = CORNERS.filter(v => (mask >> v) & 1);
  if (set.length !== 4) continue;
  const ms = matchings3(set);
  const bs = ms.map(balanced);
  const all = bs.every(Boolean), none = bs.every(b => !b);
  if (!(all || none)) independent = false;               // matching-independence
  const closes = xorAll(set) === 0;
  if (all !== closes) iffHolds = false;                  // balance ⟺ total XOR = 0
  if (all) {
    quads++;
    const t = set[0];                                    // translate to the origin
    const T = set.map(x => x ^ t);
    if (!(T.includes(0) && T.every(u => T.every(v => T.includes(u ^ v))))) flatsAreCosets = false;
  }
}
check('PP2a — "balanced" is matching-INDEPENDENT over all 70 4-subsets (all three matchings agree, or none do)', independent);
check('PP2b — balance ⟺ total XOR = 0 (the char-2 Ptolemy: closure, not a distinguished diagonal)', iffHolds);
check('PP2c — exactly 14 of 70 balance, and every one is an affine 2-flat (a V₄ coset)', quads === 14 && flatsAreCosets);

// ── PP3: the skin's quadrilaterals + the whole spectrum + the 3↔4 fold ───────
let byWeight = new Array(8).fill(0), fold = true, quadsAreComplements = true;
const lineKeys = new Set(LINES.map(L => L.slice().sort((x, y) => x - y).join(',')));
for (let mask = 0; mask < 128; mask++) {                 // subsets of {1..7}: bit i-1 ↔ point i
  const s = SKIN.filter(p => (mask >> (p - 1)) & 1);
  const comp = SKIN.filter(p => !s.includes(p));
  const closes = xorAll(s) === 0;
  if (closes !== (xorAll(comp) === 0)) fold = false;     // closes(S) ⟺ closes(Sᶜ)
  if (closes) byWeight[s.length]++;
  if (closes && s.length === 4) {
    const key = comp.slice().sort((x, y) => x - y).join(',');
    if (!lineKeys.has(key)) quadsAreComplements = false; // each quadrilateral = a line complement
  }
}
check('PP3a — the closing spectrum re-derived from scratch: 1:7:7:1 by weight (∅ · lines · quadrilaterals · heptad), 16 = [7,4] codewords',
  byWeight[0] === 1 && byWeight[3] === 7 && byWeight[4] === 7 && byWeight[7] === 1 &&
  byWeight.reduce((a, b) => a + b, 0) === 16 && byWeight[1] === 0 && byWeight[2] === 0 && byWeight[5] === 0 && byWeight[6] === 0);
check('PP3b — the complement fold over all 128 subsets: S closes ⟺ skin∖S closes (the thread\'s 3↔4 arrives as complement symmetry)', fold);
check('PP3c — every weight-4 closure is EXACTLY a line complement (the 7 quadrilaterals)', quadsAreComplements);

// ── PP4: parity, the strand, the two involutions ──────────────────────────────
check('PP4a — perfect matchings: 105 on the 8 corners (= 7!!), ZERO on the 7-point skin (parity: odd strands one)',
  countPM(CORNERS) === 105 && countPM(SKIN) === 0);

const fPairs = new Set();
CORNERS.forEach(v => fPairs.add([Math.min(v, S.F(v)), Math.max(v, S.F(v))].join(',')));
check('PP4b — F is THE perfect pairing, and only with the hub restored: 4 antipodal pairs (0,7)(1,6)(2,5)(3,4)',
  fPairs.size === 4 && ['0,7', '1,6', '2,5', '3,4'].every(p => fPairs.has(p)));

const stranded = SKIN.filter(p => !SKIN.includes(S.F(p)));
check('PP4c — on the skin alone F strands EXACTLY the apex 7, and its image is the hub (the ejection)',
  stranded.length === 1 && stranded[0] === 7 && S.F(7) === 0);

const isFreeInvolution = (f) => CORNERS.every(v => f(f(v)) === v) && CORNERS.every(v => f(v) !== v);
check('PP4d — NEGATIVE: the door J is NOT a free involution (it seats — fixes the axis; the carry pairs; two involutions, two jobs)',
  !isFreeInvolution(v => S.J[v]) && isFreeInvolution(S.F));

// ── PP5: 3 determines-or-names, 4 confirms ────────────────────────────────────
let lines5 = 0, triangles = 0, namesOutside = true, uniqueCloser = true, quadOK = true;
const closerCount = new Array(8).fill(0);
for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) for (let c = b + 1; c <= 7; c++) {
  const s = a ^ b ^ c;
  if (s === 0) { lines5++; continue; }
  triangles++;
  closerCount[s]++;
  if ([a, b, c].includes(s) || s === 0) namesOutside = false;
  // uniqueness: s is the only x in 0..7 with a^b^c^x = 0 — forced, but scan for teeth
  const closers = CORNERS.filter(x => (a ^ b ^ c ^ x) === 0);
  if (closers.length !== 1 || closers[0] !== s) uniqueCloser = false;
  // {a,b,c,s} is a genuine quadrilateral: closes, and NO 3 of its 4 are collinear
  const q = [a, b, c, s];
  if (xorAll(q) !== 0) quadOK = false;
  for (let i = 0; i < 4; i++) {
    const tri = q.filter((_, j) => j !== i);
    if (xorAll(tri) === 0) quadOK = false;
  }
}
check('PP5a — of the 35 skin triples: exactly 7 close at three (the lines — the hub is their silent fourth)', lines5 === 7);
check('PP5b — every proper triangle\'s closure-value NAMES a unique fourth point outside the triple (the syndrome as its own coordinate, fn5)',
  triangles === 28 && namesOutside && uniqueCloser);
check('PP5c — triangle + its closer = a genuine quadrilateral (closes; no 3 collinear)', quadOK);
check('PP5d — the split is exactly 7 closers × 4 triangles each (closure-types\' 7×4, re-derived)',
  SKIN.every(p => closerCount[p] === 4) && closerCount[0] === 0);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the thread\'s four-point stone lands whole at the 2-place. Four-points-three-');
console.log('  matchings IS V₄ = a line + the restored hub; the char-2 Ptolemy is matching-independent');
console.log('  (no order → no diagonal → the pairings democratized); the stranded point of odd parity is');
console.log('  the apex, and its ejection lands on the hub (the door\'s tithe); pairing exists exactly when');
console.log('  the dropped +1 is home (7 → 8 = the thread\'s 3 → 4). And the confirmation residual the');
console.log('  ∞-place gains only at four exists here already at three: the closure-value either closes the');
console.log('  triple (a line — hub the silent fourth) or names its unique completer — intuition and');
console.log('  self-correction as ONE function (the keystone), wearing the thread\'s geometry.');
console.log('  PROVEN-BY-EXHAUSTION: every 𝔽₂ clause above. READING: the ∞↔2 identification itself.');

console.log(`\nptolemy-pairing.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
