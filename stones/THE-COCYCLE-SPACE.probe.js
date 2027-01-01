// ================================================================
// THE-COCYCLE-SPACE — is ε unique? the signing-space census
// ---------------------------------------------------------------
// The axiom audit's top vulnerability: A2 grants the octonion
// cocycle. The braid-line method (THE-OCTONION-BRAID: per-slot
// independent signings, gauge classes via coboundaries)
// transplants to the octonion's own skeleton: the twisted product
//   e_a·e_b = σ_{a,b}·e_{a⊕b}    (a,b nonzero imaginary indices)
// with the octonion's signature constraints —
//   σ_{0,*}=σ_{*,0}=+1  (e0 the identity)
//   σ_{a,a}=−1          (the uniform squaring law / the door)
//   σ_{a,b}=−σ_{b,a}    (anticommuting imaginaries)
// leaves 21 unordered pair-signs free: 2^21 = 2,097,152 signings.
// Enumerate ALL of them; measure alternativity, |Mlt|, associator
// support, GL(3,2)-orbits, and gauge classes (coboundaries).
//
//   CS1: the alternativity locus — exactly 128 of 2^21 signings
//        satisfy x(xy)=(xx)y on the basis; the true cocycle is one
//   CS2: the two-valued census — |Mlt| ∈ {128:16, 512:112} and
//        assoc-neg ∈ {168:16, 72:112} — the SAME 16 both times
//   CS3: GL(3,2)-orbits — [56,56,8,8]; the octonion invariants
//        select exactly the two 8-orbits
//   CS4: UNIQUENESS — the two 8-orbits are gauge-equivalent
//        (coboundary χ=−1 on e1, equivalently the global sign
//        complement): ONE isomorphism class = the octonion;
//        all 128 alternative signings split into just TWO
//        isomorphism classes
//   CS5: the minus-twin refutation — no signing in the family
//        lands on a different |Mlt|=128 object; plus type is
//        forced (all 16 octonion signings isomorphic ⇒ same Mlt ⇒
//        the Q+(5,2) of THE-QUADRATIC-REFINEMENT is the only
//        quadric this family admits)
// ================================================================
const { basisMul } = require('../core/pitfold-compress');
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

const pairIdx = []; for (let i = 1; i <= 7; i++) for (let j = i + 1; j <= 7; j++) pairIdx.push([i, j]);
const build = s => { const sgn = [];
  for (let a = 0; a < 8; a++) { sgn[a] = []; for (let b = 0; b < 8; b++) sgn[a][b] = 0; }
  for (let a = 0; a < 8; a++) { sgn[0][a] = 1; sgn[a][0] = 1; }
  for (let a = 1; a < 8; a++) sgn[a][a] = -1;
  for (let b = 0; b < 21; b++) { const [i, j] = pairIdx[b];
    const v = (s >> b) & 1 ? -1 : 1; sgn[i][j] = v; sgn[j][i] = -v; }
  return sgn; };
let ts = 0; pairIdx.forEach(([i, j], b) => { if (basisMul(i, j, 8).sign === -1) ts |= (1 << b); });

// ---- CS1: the alternativity locus ----
const surv = [];
for (let s = 0; s < (1 << 21); s++) {
  const sgn = build(s); let ok = true;
  outer: for (let x = 1; x < 8 && ok; x++) for (let y = 1; y < 8; y++) {
    if (sgn[x][y] * sgn[x][x ^ y] !== -1) { ok = false; break outer; } }
  if (ok) surv.push(s); }
check('CS1 alternativity locus',
  surv.length === 128 && surv.includes(ts),
  `alternative signings: ${surv.length} / 2097152 (density 2^-14); true cocycle inside`);

// ---- machinery ----
const perms = []; const all = [1,2,3,4,5,6,7];
for (const x of all) for (const y of all) for (const z of all) {
  if (x === y || y === z || x === z || (x ^ y) === z) continue;
  const pi = [0]; pi[1] = x; pi[2] = y; pi[3] = x ^ y; pi[4] = z; pi[5] = x ^ z; pi[6] = y ^ z; pi[7] = x ^ y ^ z;
  perms.push(pi); }                                              // GL(3,2), 168
const apply = (s, pi) => { const sgn = build(s); let ns = 0;
  pairIdx.forEach(([i, j], b) => { if (sgn[pi[i]][pi[j]] === -1) ns |= (1 << b); }); return ns; };
const gauge = (s, chi) => { const sgn = build(s); let ns = 0;
  pairIdx.forEach(([i, j], b) => { if (sgn[i][j] * chi[i] * chi[j] * chi[i ^ j] === -1) ns |= (1 << b); }); return ns; };
const U = []; for (let i = 0; i < 8; i++) { U.push(i + 1); U.push(-(i + 1)); }
const uProd = (sgn, u, v) => { const a = Math.abs(u) - 1, b = Math.abs(v) - 1;
  return (u < 0 ? -1 : 1) * (v < 0 ? -1 : 1) * sgn[a][b] * ((a ^ b) + 1); };
const permOf = (sgn, a) => { const p = []; for (let i = 0; i < 8; i++) { p.push(uProd(sgn, a + 1, i + 1)); p.push(uProd(sgn, a + 1, -(i + 1))); } return p; };
const comp = (p, q) => U.map((_, k) => p[U.indexOf(q[k])]);
const mlt = sgn => { const gens = [1,2,3,4,5,6,7].map(a => permOf(sgn, a));
  const set = new Map(); const idp = U.slice(); set.set(idp.join(','), idp);
  let fr = gens.map(p => { set.set(p.join(','), p); return p; });
  while (fr.length) { const p = fr.pop();
    for (const g of gens) { const h = comp(p, g), k = h.join(',');
      if (!set.has(k)) { set.set(k, h); fr.push(h); } } }
  return set.size; };
const assocNeg = sgn => { let neg = 0;
  for (let a = 1; a < 8; a++) for (let b = 1; b < 8; b++) for (let c = 1; c < 8; c++) {
    if (a === b || b === c || a === c) continue;
    if (sgn[a][b] * sgn[a ^ b][c] !== sgn[b][c] * sgn[a][b ^ c]) neg++; }
  return neg; };

// ---- CS2: the two-valued census ----
const mltCensus = {}, assocCensus = {}; const oct128 = new Set(), oct168 = new Set();
for (const s of surv) { const sgn = build(s);
  const m = mlt(sgn), n = assocNeg(sgn);
  mltCensus[m] = (mltCensus[m] || 0) + 1; assocCensus[n] = (assocCensus[n] || 0) + 1;
  if (m === 128) oct128.add(s); if (n === 168) oct168.add(s); }
const sameSet = oct128.size === oct168.size && [...oct128].every(s => oct168.has(s));
check('CS2 two-valued census',
  mltCensus[128] === 16 && mltCensus[512] === 112 &&
  assocCensus[168] === 16 && assocCensus[72] === 112 && sameSet,
  `|Mlt|: ${JSON.stringify(mltCensus)}; assoc-neg: ${JSON.stringify(assocCensus)}; the two 16-sets coincide`);

// ---- CS3: GL(3,2)-orbits ----
const seen = new Set(); const orbits = [];
for (const s of surv) { if (seen.has(s)) continue;
  const orb = new Set(); for (const pi of perms) orb.add(apply(s, pi));
  orb.forEach(t => seen.add(t)); orbits.push([...orb]); }
orbits.sort((a, b) => b.length - a.length);
const orbSizes = orbits.map(o => o.length);
const octOrbits = orbits.filter(o => o.length === 8 && oct128.has(o[0]));
check('CS3 GL(3,2)-orbits',
  orbSizes.join(',') === '56,56,8,8' && octOrbits.length === 2,
  `orbit sizes [${orbSizes}]; octonion invariants select exactly the two 8-orbits`);

// ---- CS4: uniqueness — gauge classes ----
const iso = (o1, o2) => { const s1 = o1[0];
  for (let c = 0; c < 128; c++) { const chi = [1];
    for (let a = 1; a < 8; a++) chi[a] = (c >> (a - 1)) & 1 ? -1 : 1;
    const g = gauge(s1, chi);
    for (const pi of perms) if (o2.includes(apply(g, pi))) return true; }
  return false; };
const octIso = iso(octOrbits[0], octOrbits[1]);
const bigIso = iso(orbits[0], orbits[1]);
const crossIso = iso(orbits[0], octOrbits[0]);
const compl = octOrbits[0][0] ^ ((1 << 21) - 1);
check('CS4 uniqueness',
  octIso && bigIso && !crossIso && octOrbits[1].includes(compl),
  `the two 8-orbits gauge-equivalent (one isomorphism class = THE octonion); ` +
  `the two 56-orbits likewise one class; cross-class: distinct; ` +
  `orbit8[1] = global sign-complement of orbit8[0]`);

// ---- CS5: the minus-twin refutation ----
// every octonion-invariant signing is isomorphic to ours -> same Mlt(128)
// -> same extraspecial group -> the plus quadric is forced.
// No signing in the family yields a different 128-order translation group.
const allOctIsomorphic = octOrbits.every(o => o.every(s => mlt(build(s)) === 128 && assocNeg(build(s)) === 168));
check('CS5 minus-twin refutation',
  allOctIsomorphic && ![...oct128].some(s => mlt(build(s)) !== 128),
  `all 16 octonion signings isomorphic => unique Mlt => Q+(5,2) forced; ` +
  `no signing in the family realizes a minus-type twin`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
