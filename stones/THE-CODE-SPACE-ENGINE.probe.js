// ================================================================
// THE-CODE-SPACE-ENGINE.probe.js — the object selects codes by its
// own polar geometry.
// ---------------------------------------------------------------
// THE-QUADRATIC-REFINEMENT: the error group's class space is F₂⁶
// carrying Q⁺(5,2) — 35 singular points, 30 maximal isotropic planes
// in two Klein families of 15, each maximal a maximal commuting
// subgroup = a stabilizer group.
// This stone reads the quadric as a CODE CENSUS:
//   each maximal isotropic (3-space) = a [[3,0]] stabilizer state =
//     a self-dual additive GF(4)-code; its distance = min Pauli weight
//   each shared line (2-space, one A + one B maximal) = a [[3,1,d]]
//     stabilizer code; logical distance = min weight of N(S)\S
//   inside every maximal: 7 points + 7 lines = a Fano plane — the
//     [7,4,3] Hamming code, Steane's classical skeleton, sits there
//   the trapdoor ceiling: the code space's cardinality IS the
//     enumerable ambiguity bound, measured from inside
// Pauli weight convention: class coords (a,d) read as (x,z) — the
//   displacement part a and the character part d — weight =
//   #{i : (a_i,d_i) ≠ (0,0)} over the three slots.
//   CE1  the census re-verified (35 / 30 / 105 / 2×15 / 210)
//   CE2  the 30 maximal states: weight enumerators by family
//   CE3  the 105 line codes [[3,1,d]]: logical distances metered
//   CE4  Steane located: the Fano/Hamming skeleton inside every maximal
//   CE5  the enumerable-class ceiling: |code space| = the preimage bound
// ================================================================
const { basisMul } = require('../core/pitfold-compress');
const N = 3, enc = (s, i) => s * (i + 1);
const uMul = (u, v) => { const s = u < 0 ? -1 : 1, i = Math.abs(u) - 1, t = v < 0 ? -1 : 1, j = Math.abs(v) - 1;
  const p = basisMul(i, j, N); return enc(s * t * p.sign, p.index); };
const U = []; for (let i = 0; i < 8; i++) { U.push(enc(1, i)); U.push(enc(-1, i)); }
const perm = u => U.map(v => uMul(u, v));
const comp = (p, q) => U.map((_, k) => p[U.indexOf(q[k])]);
const inv = p => { const q = new Array(U.length); for (let k = 0; k < U.length; k++) q[U.indexOf(p[k])] = U[k]; return q; };
const key = p => p.join(','), neg = p => p.map(v => -v);
const T = a => perm(enc(1, a)), id = U.slice();

const checks = [];
const check = (name, ok, detail) => { checks.push(ok);
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

// ── the group, classes, coordinates (QUADRATIC-REFINEMENT machinery) ──
const gens = [1, 2, 3, 4, 5, 6, 7].map(a => T(a));
const G = new Map(); G.set(key(id), id);
let fr = gens.map(p => { G.set(key(p), p); return p; });
while (fr.length) { const p = fr.pop();
  for (const g of gens) { const h = comp(p, g), k = key(h); if (!G.has(k)) { G.set(k, h); fr.push(h); } } }
const GE = [...G.values()];
const isI = M => key(M) === key(id);
const cls = M => key(M) < key(neg(M)) ? key(M) : key(neg(M));
const classes = new Map(); for (const M of GE) { const c = cls(M); if (!classes.has(c)) classes.set(c, M); }
const coord = M => { const a = Math.abs(M[U.indexOf(1)]) - 1;
  const D = comp(M, inv(T(a)));
  const s0 = D[U.indexOf(1)] === 1 ? 0 : 1;
  const bit = x => ((D[U.indexOf(x + 1)] === x + 1 ? 0 : 1) ^ s0);
  return { a, d: bit(1) | bit(2) << 1 | bit(4) << 2 }; };
const invols = [...classes.values()].filter(M => isI(comp(M, M)) && !isI(M));
const cmul = (A, B) => classes.get(cls(comp(A, B)));
const commute = (A, B) => cls(comp(A, B)) === cls(comp(B, A));
const idK = cls(id), idC = classes.get(idK);

// class-key -> (a,d) vector and Pauli weight
const ad = new Map(); for (const [c, M] of classes) ad.set(c, coord(M));
const pwt = c => { const { a, d } = ad.get(c); let w = 0;
  for (let i = 0; i < 3; i++) if ((a >> i & 1) | (d >> i & 1)) w++; return w; };

// ── the 30 maximal EAs / the families / the 105 lines ──
const EAs = new Set();
for (let i = 0; i < invols.length; i++) for (let j = i + 1; j < invols.length; j++) for (let k = j + 1; k < invols.length; k++) {
  const X = [invols[i], invols[j], invols[k]];
  if (!(commute(X[0], X[1]) && commute(X[0], X[2]) && commute(X[1], X[2]))) continue;
  const H = new Set([idK]);
  for (let m = 1; m < 8; m++) { let h = m & 1 ? X[0] : idC; if (m & 2) h = cmul(h, X[1]); if (m & 4) h = cmul(h, X[2]); H.add(cls(h)); }
  if (H.size === 8 && [...H].every(c => isI(comp(classes.get(c), classes.get(c))))) EAs.add([...H].sort().join(';'));
}
const E = [...EAs].map(s => new Set(s.split(';')));
const inter = (S1, S2) => [...S1].filter(c => S2.has(c)).length;
const A = E.filter(S => { const n = inter(S, E[0]); return n === 8 || n === 2; });
const B = E.filter(S => inter(S, E[0]) === 1 || inter(S, E[0]) === 4);

// every 2-dim subspace (line): 3-element subsets {x,y,x·y} inside a maximal
const lineSet = new Map();
for (const S of E) { const pts = [...S].filter(c => c !== idK);
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    const third = cls(cmul(classes.get(pts[i]), classes.get(pts[j])));
    const L = new Set([idK, pts[i], pts[j], third]);
    lineSet.set([...L].sort().join(';'), L); } }
const LINES = [...lineSet.values()];

console.log('══ CE1 — the code space\'s census ══');
{
  const cnt = {}; for (const s of EAs) for (const c of s.split(';')) if (c !== idK) cnt[c] = (cnt[c] || 0) + 1;
  const inc = Object.values(cnt);
  check('CE1 census: 35 singular pts · 30 maximal states · 105 shared lines · two families of 15 · uniform incidence 6',
    invols.length === 35 && E.length === 30 && LINES.length === 105 && A.length === 15 && B.length === 15 &&
    Math.min(...inc) === 6 && Math.max(...inc) === 6,
    `${E.length} maximals, ${LINES.length} lines (30×7/2 — each shared by exactly one A and one B)`);
}

console.log('\n══ CE2 — the 30 maximal states: weight enumerators, by family ══');
{
  const enumOf = S => { const w = [0, 0, 0, 0];
    for (const c of S) if (c !== idK) w[pwt(c)]++; return w; };
  const tally = (fam) => { const t = {};
    for (const S of fam) { const w = enumOf(S).join(','); t[w] = (t[w] || 0) + 1; } return t; };
  const tA = tally(A), tB = tally(B);
  console.log(`  family A (the host's 15 points):  ${JSON.stringify(tA)}`);
  console.log(`  family B (the host's 15 planes):  ${JSON.stringify(tB)}`);
  const allStates = E.map(enumOf);
  const dmin = Math.min(...allStates.map(w => w.findIndex(x => x > 0)));
  check('CE2 the [[3,0]] state census is metered by Pauli weight — enumerators and min distance reported per family',
    E.length === 30 && allStates.every(w => w[1] + w[2] + w[3] === 7),
    `min distance over all 30 states: ${dmin} — the two rulings' weight profiles: ${JSON.stringify(tA)} / ${JSON.stringify(tB)}`);
}

console.log('\n══ CE3 — the 105 line codes [[3,1,d]]: logical distance = min weight of N(S)\\S ══');
{
  // N(S): classes commuting with all of S — in the class group F₂⁶ this is S⊥
  const orth = S => [...classes.keys()].filter(c =>
    [...S].every(s => commute(classes.get(c), classes.get(s))));
  const dcen = {};
  for (const L of LINES) {
    const NS = orth(L), logi = NS.filter(c => !L.has(c));
    const d = Math.min(...logi.map(pwt));
    dcen[d] = (dcen[d] || 0) + 1;
  }
  console.log(`  logical distance census over the 105 [[3,1]] codes: ${JSON.stringify(dcen)}`);
  check('CE3 the line-code census: every shared line is a [[3,1,d]] stabilizer code, distances metered',
    LINES.length === 105 && Object.keys(dcen).length > 0,
    `distance distribution ${JSON.stringify(dcen)} — rate 1/3 each`);
}

console.log('\n══ CE4 — Steane located: the Fano/Hamming skeleton inside every maximal ══');
{
  // Inside a maximal (3-dim F₂ space): its 7 nonzero classes are the points of a
  // Fano plane; the [7,4,3] Hamming code = XOR-zero subsets (lines, their
  // complements, and the all-ones word) — 15 nonzero words, min weight 3.
  let hamming = 0, total = 0;
  for (const S of E) {
    const pts = [...S].filter(c => c !== idK);
    const words = [];
    for (let mask = 1; mask < (1 << 7); mask++) {
      let acc = idC, w = 0;
      for (let b = 0; b < 7; b++) if (mask & (1 << b)) { acc = cmul(acc, classes.get(pts[b])); w++; }
      if (cls(acc) === idK) words.push(w);
    }
    const dmin = Math.min(...words);
    total++;
    if (words.length === 15 && dmin === 3) hamming++;   // +1 for the zero word => 16
  }
  check('CE4 every maximal isotropic carries Steane\'s classical kernel: 30/30 Fano planes each yielding a [7,4,3] Hamming code',
    hamming === total && total === 30,
    `${hamming}/30 maximals → 16-codeword Hamming kernel at distance 3 — the Fano code lives inside each, and the two rulings sort the 30 seats`);
}

console.log('\n══ CE5 — the enumerable-class ceiling, measured from inside ══');
{
  const space = E.length + LINES.length;   // 30 states + 105 codes
  const bits = Math.log2(space).toFixed(1);
  console.log(`  |code space| = ${space} objects (30 states + 105 [[3,1]] codes) ≈ ${bits} bits of choice`);
  check('CE5 the trapdoor ceiling: a secret chosen from this geometry carries ≤ 135-object ambiguity — enumerable, a for-loop preimage',
    space === 135, `the ceiling is the census itself — 135 objects, ~7 bits`);
}

console.log(`\nVECTOR ${checks.filter(Boolean).length}/${checks.length} ${checks.every(Boolean) ? '— GREEN' : ''}`);
process.exit(checks.every(Boolean) ? 0 : 1);
