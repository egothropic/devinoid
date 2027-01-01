// THE-QUADRATIC-REFINEMENT.probe.js — the squaring form is the Klein quadric.
//
//   THE-PAULI-LOOP measured: the loop's multiplication group is the extraspecial
//   2-group 2^{1+6}_+ = the real three-qubit Pauli group. In an extraspecial
//   group the squaring map descends to G/Z = F₂⁶ as a quadratic form q whose
//   polarization is the commutation form — the squaring REFINES the symplectic.
//   Here q is measured from the corpus's own table and found to carry the
//   loop's own squaring law:
//
//     q(a,d) = parity(a&d) ⊕ [a≠0]  — verified 64/64 —
//     translations are order-4 (e_a² = −1 uniformly, the loop's law),
//     characters are involutions; Arf(q) = 0 — plus type Q⁺(5,2).
//
//   Its totally-singular geometry then returns the corpus's own numbers:
//   35 noncentral involution classes = the 35 lines of PG(3,2),
//   30 maximal elementary-abelian subgroups = 30 generators,
//   splitting into TWO FAMILIES OF FIFTEEN — by the Klein correspondence
//   (D₃ ≅ A₃) the 15 points and 15 planes of the magic factory's host.
//   And each maximal EA is a maximal commuting subgroup = a stabilizer
//   group: maximal isotropic subspaces ARE the stabilizer subgroups.
//
//     Q1  the group builds 128 = 2·64 classes; q well-defined (0 inconsistent);
//         census {q=0:36, q=1:28} — the plus-type singular count
//     Q2  q(a,d) = parity(a&d) ⊕ [a≠0] on all 64 classes — the loop's
//         uniform e_a² = −1 is the form itself
//     Q3  polarization: q(x)+q(y)+q(xy) = commutation B, 4096/4096;
//         Arf(q) = 0 on a symplectic basis — plus type, no minus remnant
//     Q4  35 noncentral involutions; 30 maximal EA16s; uniform incidence 6;
//         210 incidences — the stabilizer subgroups ARE the generators
//     Q5  the 30 split 15+15 — within-family intersections exactly 2 classes,
//         cross-family {1,4}: the Klein quadric — 35 points ↔ 35 PG(3,2) lines,
//         the two rulings ↔ 15 points + 15 planes of the distillation host
//
const { basisMul } = require('../core/pitfold-compress');
const N = 3, enc = (s, i) => s * (i + 1);
const uMul = (u, v) => { const s = u < 0 ? -1 : 1, i = Math.abs(u) - 1, t = v < 0 ? -1 : 1, j = Math.abs(v) - 1;
  const p = basisMul(i, j, N); return enc(s * t * p.sign, p.index); };
const U = []; for (let i = 0; i < 8; i++) { U.push(enc(1, i)); U.push(enc(-1, i)); }
const perm = u => U.map(v => uMul(u, v));
const comp = (p, q) => U.map((_, k) => p[U.indexOf(q[k])]);
const key = p => p.join(','), neg = p => p.map(v => -v);
const T = a => perm(enc(1, a)), id = U.slice();
const inv = p => { const q = new Array(16); for (let k = 0; k < 16; k++) q[U.indexOf(p[k])] = U[k]; return q; };
const results = [];
const check = (name, pass, detail) => { results.push(pass); console.log(`  ${pass ? '✓' : '✗'} ${name}${detail ? '  —  ' + detail : ''}`); };

// the group, from the table's own products — generators = imaginary translations
const gens = [1, 2, 3, 4, 5, 6, 7].map(a => T(a));
const G = new Map(); G.set(key(id), id);
let fr = gens.map(p => { G.set(key(p), p); return p; });
while (fr.length) { const p = fr.pop();
  for (const g of gens) { const h = comp(p, g), k = key(h); if (!G.has(k)) { G.set(k, h); fr.push(h); } } }
const GE = [...G.values()];
const isI = M => key(M) === key(id), isN = M => key(M) === key(neg(id));
const cls = M => key(M) < key(neg(M)) ? key(M) : key(neg(M));
const classes = new Map(); for (const M of GE) { const c = cls(M); if (!classes.has(c)) classes.set(c, M); }

// class coordinates (a,d): a = permutation part (image of +e0 minus 1);
// d = character part of the diagonal remainder, read against the e0 sign
const coord = M => { const a = Math.abs(M[U.indexOf(1)]) - 1;
  const D = comp(M, inv(T(a)));
  const s0 = D[U.indexOf(1)] === 1 ? 0 : 1;
  const bit = x => ((D[U.indexOf(x + 1)] === x + 1 ? 0 : 1) ^ s0);
  return { a, d: bit(1) | bit(2) << 1 | bit(4) << 2 }; };

console.log('══ Q1 — the squaring map descends to a form on F₂⁶ ══');
const Q = {}; let inconsistent = 0;
for (const M of GE) { const { a, d } = coord(M);
  const sq = comp(M, M);
  const qv = isI(sq) ? 0 : (key(sq) === key(neg(id)) ? 1 : 9);
  const c = a + ',' + d;
  if (Q[c] === undefined) Q[c] = qv; else if (Q[c] !== qv) inconsistent++;
}
const census = {}; for (const c in Q) census[Q[c]] = (census[Q[c]] || 0) + 1;
console.log(`  group order ${GE.length}; classes mod {±1}: ${Object.keys(Q).length}; inconsistent classes: ${inconsistent}`);
console.log(`  q census: ${JSON.stringify(census)} — 36 singular + 28 non-singular = the Q⁺(5,2) count (2⁵+2² / 2⁵−2²)`);
check('Q1 squaring descends to G/Z = F₂⁶: 64 classes, q constant on each ±-pair, census {36 singular, 28 non-singular} — the extraspecial quadratic form, computed from the table',
  GE.length === 128 && Object.keys(Q).length === 64 && inconsistent === 0 && census[0] === 36 && census[1] === 28);

console.log('\n══ Q2 — the closed form: q(a,d) = parity(a&d) ⊕ [a≠0] ══');
const parity = x => { let p = 0; while (x) { p ^= x & 1; x >>= 1; } return p; };
{
  let fit = 0;
  for (const c in Q) { const [a, d] = c.split(',').map(Number);
    if ((parity(a & d) ^ (a !== 0 ? 1 : 0)) === Q[c]) fit++; }
  console.log(`  formula fit: ${fit}/64 — translations (d=0): q = [a≠0] ⟺ e_a² = −1 uniformly; characters (a=0): q = 0 always (involutions)`);
  const qrow = a => { let r = ''; for (let d = 0; d < 8; d++) r += ' ' + Q[a + ',' + d]; return r; };
  console.log(`  q table (rows a=0..7, columns d=0..7):`);
  for (let a = 0; a < 8; a++) console.log(`    a=${a}: ${qrow(a)}`);
  check('Q2 the quadratic form IS the loop\'s squaring law: q(a,d) = a·d ⊕ [a≠0] — the uniform order-4 law of imaginary units on the translation side, all-involution on the character side',
    fit === 64);
}

console.log('\n══ Q3 — polarization and Arf: the refinement is plus-type ══');
{
  const rep = {}; for (const M of GE) { const { a, d } = coord(M); if (!rep[a + ',' + d]) rep[a + ',' + d] = M; }
  let pol = 0, tot = 0;
  for (const c1 in rep) for (const c2 in rep) {
    const AB = comp(rep[c1], rep[c2]), BA = comp(rep[c2], rep[c1]);
    const comm = key(AB) === key(BA) ? 0 : (key(AB) === key(neg(BA)) ? 1 : 9);
    const { a: a3, d: d3 } = coord(AB);
    if ((Q[c1] ^ Q[c2] ^ Q[a3 + ',' + d3]) === comm) pol++;
    tot++;
  }
  console.log(`  q(x+y)+q(x)+q(y) = [x,y] as permutation-composition commutator mod {±1}: ${pol}/${tot}`);
  const qof = (a, d) => Q[a + ',' + d];
  let arf = 0; for (const i of [1, 2, 4]) arf ^= qof(i, 0) & qof(0, i);
  console.log(`  Arf(q) on the symplectic basis (axis-translations × axis-characters): ${arf} — 0 ⟹ plus type Q⁺(5,2)`);
  check('Q3 the squaring form polarizes to the commutation form exactly (4096/4096) and has Arf invariant 0 — the error group\'s squaring refines its symplectic structure as the PLUS quadric',
    pol === tot && arf === 0);
}

console.log('\n══ Q4 — the singular geometry: stabilizers are the generators ══');
{
  const invols = [...classes.values()].filter(M => isI(comp(M, M)) && !isI(M));
  const cmul = (A, B) => classes.get(cls(comp(A, B)));
  const commute = (A, B) => cls(comp(A, B)) === cls(comp(B, A));
  const idC = classes.get(cls(id));
  const EAs = new Set();
  for (let i = 0; i < invols.length; i++) for (let j = i + 1; j < invols.length; j++) for (let k = j + 1; k < invols.length; k++) {
    const X = [invols[i], invols[j], invols[k]];
    if (!(commute(X[0], X[1]) && commute(X[0], X[2]) && commute(X[1], X[2]))) continue;
    const H = new Set([cls(id)]);
    for (let m = 1; m < 8; m++) { let h = m & 1 ? X[0] : idC; if (m & 2) h = cmul(h, X[1]); if (m & 4) h = cmul(h, X[2]); H.add(cls(h)); }
    if (H.size === 8 && [...H].every(c => isI(comp(classes.get(c), classes.get(c))))) EAs.add([...H].sort().join(';'));
  }
  const E = [...EAs].map(s => new Set(s.split(';')));
  const cnt = {}; for (const s of EAs) for (const c of s.split(';')) if (c !== cls(id)) cnt[c] = (cnt[c] || 0) + 1;
  const vs = Object.values(cnt);
  const inc = vs.reduce((a, b) => a + b, 0);
  console.log(`  noncentral involution classes (singular points): ${invols.length}`);
  console.log(`  maximal elementary-abelian subgroups (rank-4, order-16, all-involution classes): ${E.length}`);
  console.log(`  incidence: every singular class in exactly ${Math.min(...vs)} maximals; total ${inc} = 7 × ${E.length}`);
  check('Q4 the totally-singular census is the quadric\'s own: 35 singular classes and 30 maximal EAs at uniform incidence 6 — maximal commuting subgroups (the stabilizer subgroups) ARE the maximal isotropic subspaces of the squaring form',
    invols.length === 35 && E.length === 30 && Math.min(...vs) === 6 && Math.max(...vs) === 6 && inc === 210);
  globalThis.E = E;
  globalThis.invols = invols;
}

console.log('\n══ Q5 — two families of fifteen: the Klein quadric of the distillation host ══');
{
  const E = globalThis.E;
  // family of E0: same family iff pairwise intersection is {identity}+1 class (2 classes) or equal
  const inter = (S1, S2) => [...S1].filter(c => S2.has(c)).length;
  const A = E.filter(S => { const n = inter(S, E[0]); return n === 8 || n === 2; });
  const B = E.filter(S => inter(S, E[0]) === 1 || inter(S, E[0]) === 4);
  let okA = true, okB = true, okX = true;
  for (const s1 of A) for (const s2 of A) { if (s1 === s2) continue; if (inter(s1, s2) !== 2) okA = false; }
  for (const s1 of B) for (const s2 of B) { if (s1 === s2) continue; if (inter(s1, s2) !== 2) okB = false; }
  for (const s1 of A) for (const s2 of B) if (![1, 4].includes(inter(s1, s2))) okX = false;
  console.log(`  family A: ${A.length} maximals — pairwise share exactly one involution class: ${okA}`);
  console.log(`  family B: ${B.length} maximals — pairwise share exactly one involution class: ${okB}`);
  console.log(`  cross-family intersections all in {1,4}: ${okX}`);
  console.log(`  Klein reading: 35 singular points ↔ 35 PG(3,2) lines; families ↔ the host's 15 points and 15 planes`);
  check('Q5 the 30 generators split into two rulings of fifteen — the Klein correspondence Q⁺(5,2) ≅ PG(3,2) lines: the error group\'s singular points are the magic factory\'s line count, and the host\'s own point/plane duality is the squaring form\'s two families',
    A.length === 15 && B.length === 15 && okA && okB && okX);
}

console.log('\n' + (results.every(Boolean) ? 'ALL GREEN' : 'FAILURES PRESENT') + ` — ${results.filter(Boolean).length}/${results.length}`);
