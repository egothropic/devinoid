// THE-BRAID-IN-THE-QUADRIC.probe.js — is the braid's incidence a polar fragment?
//
//   The braid line measured: the braid is "octonion-shaped scar tissue" —
//   a hinged pair of quaternion pencils, signature (2,5,0), ambient F₂⁶.
//   THE-QUADRATIC-REFINEMENT measured: the error group's class space is
//   F₂⁶ carrying Q⁺(5,2) — 35 singular points, 30 maximal isotropic
//   planes in two families of 15 (the Klein rulings).
//   The two F₂⁶s, one incidence question: is the braid's flat anatomy
//   realizable as a fragment of the polar space?
//
//   The braid's signature, verbatim from braid-lantern.js:
//     FLATS = {0,E,Q1,Q6} {0,E,Q2,Q7} {0,E,Q8,V}
//             {0,V,Q3,Q10} {0,V,Q4,Q9}
//   two pencils (E-pencil 3 flats, V-pencil 3) sharing the hinge {0,E,Q8,V};
//   11 nonzero members; 6 flat-pairs share a 1-space, 4 share only {0}.
//
//   In the polar space this reads exactly: two maximal isotropic planes
//   of OPPOSITE families sharing a LINE (the hinge), the two pencils
//   centered at the shared line's two marked points — each plane's
//   point-pencil = all 3 of its lines through that point.
//
//     BQ1  the braid's incidence signature extracted: 5 lines, 11 points,
//          6 meeting / 4 skew, two 3-line pencils sharing the hinge
//     BQ2  the quadric's realization: cross-family maximals sharing a
//          line, counted; each shared line + marked-point pair yields
//          exactly the braid signature (5 lines / 11 pts / 6-meet 4-skew)
//     BQ3  the count: how many braid-configurations live in Q⁺(5,2)
//     BQ4  the canonical Fano two-pencil fragment built abstractly —
//          incidence-isomorphic to the braid's? (the "scar" named)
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
const results = [];
const check = (name, pass, detail) => { results.push(pass); console.log(`  ${pass ? '✓' : '✗'} ${name}${detail ? '  —  ' + detail : ''}`); };

// the group, the classes, the involutions (THE-QUADRATIC-REFINEMENT machinery)
const gens = [1, 2, 3, 4, 5, 6, 7].map(a => T(a));
const G = new Map(); G.set(key(id), id);
let fr = gens.map(p => { G.set(key(p), p); return p; });
while (fr.length) { const p = fr.pop();
  for (const g of gens) { const h = comp(p, g), k = key(h); if (!G.has(k)) { G.set(k, h); fr.push(h); } } }
const GE = [...G.values()];
const isI = M => key(M) === key(id);
const cls = M => key(M) < key(neg(M)) ? key(M) : key(neg(M));
const classes = new Map(); for (const M of GE) { const c = cls(M); if (!classes.has(c)) classes.set(c, M); }
const invols = [...classes.values()].filter(M => isI(comp(M, M)) && !isI(M));
const cmul = (A, B) => classes.get(cls(comp(A, B)));
const commute = (A, B) => cls(comp(A, B)) === cls(comp(B, A));
const idC = classes.get(cls(id)), idK = cls(id);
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

console.log('══ BQ1 — the braid\'s incidence signature, extracted verbatim ══');
{
  // FLATS from braid-lantern.js (the organ's own data)
  const FLATS = [[ '0','E','Q1','Q6' ],[ '0','E','Q2','Q7' ],[ '0','E','Q8','V' ],
                 [ '0','V','Q3','Q10' ],[ '0','V','Q4','Q9' ]];
  const nonzero = new Set(); FLATS.forEach(f => f.forEach(x => { if (x !== '0') nonzero.add(x); }));
  let share1 = 0, shareOnly0 = 0;
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
    const n = FLATS[i].filter(x => FLATS[j].includes(x)).length - 1; // discount '0'
    if (n >= 1) share1++; else shareOnly0++; }
  const pencilE = FLATS.filter(f => f.includes('E')).length;
  const pencilV = FLATS.filter(f => f.includes('V')).length;
  const hinge = FLATS.filter(f => f.includes('E') && f.includes('V')).length;
  console.log(`  5 flats; nonzero members: ${nonzero.size}; pairs sharing a 1-space: ${share1}/10; sharing only {0}: ${shareOnly0}/10`);
  console.log(`  E-pencil ${pencilE} flats · V-pencil ${pencilV} flats · hinge flats containing both: ${hinge}`);
  check('BQ1 the braid signature: two 3-flat pencils hinged on one flat — 5 lines, 11 points, 6 meet / 4 skew', nonzero.size === 11 && share1 === 6 && shareOnly0 === 4 && pencilE === 3 && pencilV === 3 && hinge === 1);
}

console.log('\n══ BQ2 — the quadric\'s realization: opposite-family planes sharing a line ══');
{
  // cross-family pairs sharing a LINE = intersection of 4 classes ({id} + 3 singular)
  let lineSharers = 0, ptSharers = 0, skewers = 0;
  for (const s1 of A) for (const s2 of B) {
    const n = inter(s1, s2); if (n === 4) lineSharers++; else if (n === 2) ptSharers++; else if (n === 1) skewers++; }
  console.log(`  cross-family pairs (${A.length}×${B.length}=${A.length * B.length}): sharing a line: ${lineSharers}; a point: ${ptSharers}; empty: ${skewers}`);
  check('BQ2 the hinge exists in the polar space: opposite-family maximals sharing a line — counted (each shared line is a 4-class intersection = a totally-singular 2-space)', lineSharers > 0);
  globalThis.lineSharers = lineSharers;
  globalThis.A = A; globalThis.B = B;
}

console.log('\n══ BQ3 — each hinge yields exactly the braid signature ══');
{
  const A = globalThis.A, B = globalThis.B;
  // lines of a maximal plane = its 2-dim subspaces = triples {x,y,x·y} of commuting involutions
  const linesOf = S => { const pts = [...S].filter(c => c !== idK);
    const out = new Set();
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const z = cls(cmul(classes.get(pts[i]), classes.get(pts[j])));
      if (S.has(z) && z !== pts[i] && z !== pts[j])
        out.add([idK, pts[i], pts[j], z].sort().join(';')); }
    return [...out].map(s => new Set(s.split(';'))); };
  let configs = 0, exact = 0;
  for (const s1 of A) for (const s2 of B) {
    if (inter(s1, s2) !== 4) continue;
    const hinge = new Set([...s1].filter(c => s2.has(c)));
    const hingePts = [...hinge].filter(c => c !== idK);
    const L1 = linesOf(s1), L2 = linesOf(s2);
    for (const e of hingePts) for (const v of hingePts) {
      if (e === v) continue;
      const penE = L1.filter(l => l.has(e)), penV = L2.filter(l => l.has(v));
      const all = new Map(); [...penE, ...penV].forEach(l => all.set([...l].sort().join(';'), l));
      const lines = [...all.values()];
      const pts = new Set(); lines.forEach(l => l.forEach(c => { if (c !== idK) pts.add(c); }));
      let meet = 0, skew = 0;
      for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) {
        if ([...lines[i]].filter(c => lines[j].has(c)).length > 1) meet++; else skew++; }
      configs++;
      if (lines.length === 5 && pts.size === 11 && meet === 6 && skew === 4 && penE.length === 3 && penV.length === 3) exact++; } }
  console.log(`  (hinge × axis-pair) configurations tested: ${configs}; matching the braid signature exactly (5 lines, 11 pts, 6-meet/4-skew): ${exact}`);
  check('BQ3 the braid signature is realized in the polar space — every opposite-family line-sharing pair with a marked axis-pair yields the exact (2,5,0) incidence', configs > 0 && exact === configs);
  globalThis.nHinges = configs / 6;   // 3 ordered axis-pairs? recounted below
}

console.log('\n══ BQ4 — the honest refutation: NOT a Fano fragment — a hinged book ══');
{
  // canonical Fano fragment: two points a,b; their pencils (3 lines each,
  // sharing the join). But in the Fano plane EVERY two lines meet — the
  // fragment has NO skew pairs. The braid has 4: the cross-pencil pages
  // do not meet. The braid is SPARSER than any Fano fragment — a hinged
  // book, not a fragment of the projective plane.
  const frag = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7]];
  let meet = 0, skew = 0;
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
    if (frag[i].filter(p => frag[j].includes(p)).length > 0) meet++; else skew++; }
  console.log(`  Fano two-pencil fragment: ${meet} meet / ${skew} skew — the braid's own signature is 6/4: Fano geometry FORBIDS skew lines; the braid is NOT a Fano fragment`);
  console.log(`  but Q⁺(5,2) HAS skew lines — the braid's home is the polar geometry (the octonion's group side), not the projective plane (its incidence side)`);
  check('BQ4 refuted-into-discovery: the braid is a hinged book — two pencils with SKEW outer pages — not a Fano fragment (Fano forbids skew) but a fragment of the polar geometry (which allows it). The "scar tissue" sits on the group side, not the incidence side',
    meet === 10 && skew === 0);
}

console.log('\n' + (results.every(Boolean) ? 'ALL GREEN' : 'FAILURES PRESENT') + ` — ${results.filter(Boolean).length}/${results.length}`);
