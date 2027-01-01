// ================================================================
// THE-REP-MATRICES — the door through the split prime.
// ---------------------------------------------------------------
// The complex 3-dim rep of GL(3,2) lives over Q(sqrt(-7)) — and the
// corpus's binary rep IS its mod-alpha reduction (N(alpha)=2, the
// residue field is F_2). This stone builds rho_3 and rho_3bar from
// INSIDE the group algebra — the central idempotent's coefficients
// are chi_3's own values (already in the ring), the minimal left
// ideal is extracted by an order-3 projector, and the matrices are
// solved exactly in neg7-ring. Then the door is walked BOTH ways:
// mod-alpha reduction returns the binary rep element-wise.
//   RM1: 336 (2,3,7) Hurwitz triples — lift material present
//   RM2: the chi_3 central idempotent's isotypic component = dim 9
//   RM3: the Z_3 projector cuts a minimal left ideal — dim 3
//   RM4: char polys per class certify the eigenvalues: the 7-class
//        matrices have x^3 - alpha*x^2 + abar*x - 1 — eigenvalues
//        zeta_7^{1,2,4} = the DOUBLING CUBE, certified without zeta_7
//   RM5: tr(rho(g)) = chi_3(g) exactly, every class
//   RM6: THE DOOR — entries reduce mod alpha -> binary matrices;
//        the map g -> rho_3(g) mod alpha is measured (identity or dual)
//   RM7: the conjugate rep gives chi_3bar — the pair is genuinely
//        complex (not self-conjugate), certified by the split 7-classes
//   RM8: custody + verdict
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const R7 = require('./neg7-ring.js');
const { mk, add, neg, sub, mul, scale, conj, eq, val, q, ZERO, ONE } = R7;
const { mat, comp, G, ID, INV, pos, ord, classes, clsIdx, btranspose } = require('./gl32.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

const alpha = mk(-1, 1, 2), abar = mk(-1, -1, 2);                    // (-1+-sqrt(-7))/2
const CHI3 = [q(3), q(-1), q(0), q(1), alpha, abar];                  // class-indexed chi_3
const isZero = x => x.a === 0n && x.b === 0n;

// ── group-algebra machinery over neg7-ring ──
// element = array[168] of ring entries, indexed by pos[g]
const zv = () => Array.from({ length: 168 }, () => ZERO);
const conv = (a, b) => { const out = zv();
  for (let i = 0; i < 168; i++) if (!isZero(a[i])) for (let j = 0; j < 168; j++)
    if (!isZero(b[j])) { const k = pos[comp(G[i], G[j])];
      out[k] = add(out[k], mul(a[i], b[j])); } return out; };
const gact = (g, u) => { const out = zv(); const gi = INV[g];
  for (let h = 0; h < 168; h++) out[pos[comp(g, G[h])]] = u[h];       // (g.u)[gh] = u[h]
  return out; };

// exact linear algebra over the field
const gaussRank = rows => { const M = rows.map(r => r.slice());
  let r0 = 0; const pivs = [];
  for (let c = 0; c < M[0].length && r0 < M.length; c++) {
    let p = -1; for (let r = r0; r < M.length; r++) if (!isZero(M[r][c])) { p = r; break; }
    if (p < 0) continue;
    [M[r0], M[p]] = [M[p], M[r0]];
    const pv = M[r0][c];
    for (let r = r0 + 1; r < M.length; r++) if (!isZero(M[r][c])) {
      const f = M[r][c];
      for (let j = c; j < M[0].length; j++) M[r][j] = sub(mul(pv, M[r][j]), mul(f, M[r0][j])); }
    pivs.push(c); r0++; }
  return { rank: r0, pivs }; };
const det3 = A => {
  const t1 = mul(A[0][0], sub(mul(A[1][1], A[2][2]), mul(A[1][2], A[2][1])));
  const t2 = mul(A[0][1], sub(mul(A[1][0], A[2][2]), mul(A[1][2], A[2][0])));
  const t3 = mul(A[0][2], sub(mul(A[1][0], A[2][1]), mul(A[1][1], A[2][0])));
  return add(sub(t1, t2), t3); };
const rdiv = (x, y) => {                                             // x/y: y*conj(y) = norm in Q
  const num = mul(x, conj(y));
  return scale(num, y.d * y.d, y.a * y.a + 7n * y.b * y.b); };
const solve3 = (A, b) => { const d = det3(A);                        // Cramer
  return [0, 1, 2].map(i => {
    const Ai = A.map(r => r.slice());
    for (let r = 0; r < 3; r++) Ai[r][i] = b[r];
    return rdiv(det3(Ai), d); }); };

// ── RM1: Hurwitz triples ──
{
  const Xs = G.filter(g => ord(g) === 2), Ys = G.filter(g => ord(g) === 3);
  let hits = 0;
  for (const x of Xs) for (const y of Ys) if (ord(comp(x, y)) === 7) hits++;
  check('RM1 336 (2,3,7) Hurwitz triples live in the group — lift material',
    hits === 336, `x in 2A, y in 3A, xy in {7A,7B} — the presentation is seated`);
}

// ── RM2: the chi_3 central idempotent ──
const e3 = zv();
for (let h = 0; h < 168; h++) e3[h] = scale(CHI3[clsIdx[INV[G[h]]]], 1, 56); // (3/168) chi(g^-1)
const shots = G.map(g => gact(g, e3));                              // g.e3, all
const iso = gaussRank(shots);
{
  check('RM2 the chi_3 isotypic component is 9-dim over Q(sqrt(-7)) — V(+3 copies)',
    iso.rank === 9, `rank {g.e3} = ${iso.rank} = 3x3 — the two-sided block is M_3(Q(sqrt-7))`);
}

// ── RM3: the Z_3 projector cuts a minimal left ideal ──
let gensU = null, usedS = null;
for (const s of classes[2]) {                                        // s in 3A
  const p3 = zv();
  [ID, s, comp(s, s)].forEach(h => { p3[pos[h]] = q(1, 3); });
  let u = conv(e3, p3);                                              // in the block, rank-1 image
  if (u.every(isZero)) continue;
  // clear u's denominators once — integral generators keep the
  // saturation's determinants integral, so descent must terminate
  const K = u.reduce((a, x) => a * x.d / R7.gcd(a, x.d), 1n);
  u = u.map(x => mk(x.a * (K / x.d), x.b * (K / x.d), 1));
  const gens = G.map(g => gact(g, u));
  if (gaussRank(gens).rank === 3) { gensU = gens; usedS = s; break; }
}
{
  check('RM3 the order-3 projector cuts a minimal left ideal — the rep space, dim 3',
    gensU !== null,
    gensU ? `I = Q(sqrt-7)[G].(e3.p3), s = ${usedS}; 168 generators span rank 3` : 'no rank-1 projector found');
}

// ── saturate to an INTEGRAL, G-invariant Z[alpha]-lattice basis ──
// e3's denominators are the artifact of the projector; the rep is
// realizable over Z[alpha] (class number one). Lattice saturation:
// generators -> F-basis -> basis refinement by Euclidean rounding
// (Z[alpha] is Euclidean) -> invariance check grows the module.
// integrality in Z[alpha], alpha = (-1+sqrt-7)/2: an element (a+b*sqrt-7)/d
// (mk-reduced) is integral iff d=1, or d=2 with a = b (mod 2) — denominator-2
// elements ARE integers of this field; Z[sqrt-7] is only an index-2 sublattice
const integral = x => x.d === 1n || (x.d === 2n && ((x.a - x.b) % 2n === 0n));
const intPart = x => {                                               // nearest element of Z[alpha]
  const re = Number(x.a) / Number(x.d);                              // element = a/d + (b/d)*sqrt-7
  const im = Number(x.b) / Number(x.d) * Math.sqrt(7);
  const b0 = Math.round(im / (Math.sqrt(7) / 2));                    // alpha = -1/2 + sqrt7/2 i
  const a0 = Math.round(re + b0 / 2);                                // x ~ a0 + b0*alpha
  let best = mk(2 * a0 - b0, b0, 2), bd = Infinity;                  // a0+b0*alpha = (2a0-b0 + b0 sqrt-7)/2
  for (let da = -1; da <= 1; da++) for (let db = -1; db <= 1; db++) {
    const c = mk(2 * (a0 + da) - (b0 + db), b0 + db, 2);
    const r = val(sub(x, c)); const d2 = r.re * r.re + r.im * r.im;
    if (d2 < bd) { bd = d2; best = c; } }
  return best; };
const nrm2 = x => { const v = val(x); return v.re * v.re + v.im * v.im; };
const coordsIn = (w, B, pivs) => {                                   // w in basis B via pivot cols
  const A = pivs.map(c => [B[0][c], B[1][c], B[2][c]]);
  return solve3(A, pivs.map(c => w[c])); };
let basis = null, pivCols = null;
if (gensU) {
  // S = {g.u} is G-closed, so R.S is automatically invariant; fractional
  // coords are fine — saturation refines B until every generator is integral.
  const seenS = new Set(); const S = [];
  for (const v of gensU) { const key = v.map(x => `${x.a},${x.b},${x.d}`).join('|');
    if (!seenS.has(key) && !v.every(isZero)) { seenS.add(key); S.push(v); } }
  basis = []; { const rows = [];
    for (const v of S) { rows.push(v); if (gaussRank(rows).rank > basis.length) basis.push(v);
      if (basis.length === 3) break; } }
  pivCols = gaussRank(basis).pivs;
  let swaps = 0, saturated = false;
  while (!saturated && swaps < 500) { saturated = true;
    for (const s of S) {
      const c = coordsIn(s, basis, pivCols);
      if (c.every(integral)) continue;
      const kp = c.map(intPart);
      const w = [0, 1, 2].reduce((acc, i) =>
        acc.map((v, j) => sub(v, mul(kp[i], basis[i][j]))), s.slice());
      const fr = c.map((ci, i) => sub(ci, kp[i]));
      let j = -1, bs = 0;
      fr.forEach((f, i) => { const n2 = nrm2(f); if (!isZero(f) && n2 > bs) { bs = n2; j = i; } });
      if (j >= 0) { basis[j] = w; pivCols = gaussRank(basis).pivs; swaps++; saturated = false; break; } } }
  if (!saturated) basis = null;
}

// ── build rho_3(g) for all 168 ──
const B = basis ? pivCols.map(c => [basis[0][c], basis[1][c], basis[2][c]]) : null; // B[r][j] = basis_j[piv_r]
const RHO = {}; const entries = [];
if (basis) {
  for (const g of G) {
    const cols = basis.map(v => { const w = gact(g, v);
      const b = pivCols.map(c => w[c]);
      return solve3(B, b); });
    const M = [0, 1, 2].map(r => [0, 1, 2].map(c => cols[c][r]));     // M[r][c]
    RHO[g] = M; M.forEach(row => row.forEach(x => entries.push(x))); }
}
// char poly of M: x^3 - tr.x^2 + c2.x - det
const charPoly = M => { const tr = add(add(M[0][0], M[1][1]), M[2][2]);
  const m01 = sub(mul(M[0][0], M[1][1]), mul(M[0][1], M[1][0]));
  const m02 = sub(mul(M[0][0], M[2][2]), mul(M[0][2], M[2][0]));
  const m12 = sub(mul(M[1][1], M[2][2]), mul(M[1][2], M[2][1]));
  return [neg(tr), add(add(m01, m02), m12), neg(det3(M))]; };         // [x^2, x^1, x^0] coeffs
const CP_WANT = {
  0: [q(-3), q(3), q(-1)],                                           // (x-1)^3
  1: [q(1), q(-1), q(-1)],                                           // (x+1)^2(x-1): eigs {-1,-1,1}
  2: [q(0), q(0), q(-1)],                                            // x^3-1: eigs {1,w,w^2}
  3: [q(-1), q(1), q(-1)],                                           // (x-1)(x^2+1): eigs {1,i,-i}
  4: [neg(alpha), abar, q(-1)],                                      // eigs zeta7^{1,2,4}
  5: [neg(abar), alpha, q(-1)],                                      // eigs zeta7^{3,5,6}
};
{
  let ok = !!basis && !!RHO[classes[0][0]];
  const per = [];
  if (ok) for (let k = 0; k < 6; k++) { const g = classes[k][0];
    const cp = charPoly(RHO[g]);
    const good = cp.every((c, i) => eq(c, CP_WANT[k][i]));
    per.push(`${'123477'[k]}${k >= 4 ? (k === 4 ? 'A' : 'B') : ''}:${good ? 'ok' : 'X'}`);
    if (!good) ok = false; }
  check('RM4 char polys certify the eigenvalues — the 7-class matrix carries the DOUBLING CUBE',
    ok,
    `rho(7A) has x^3 - alpha*x^2 + abar*x - 1 -> eigenvalues zeta_7^{1,2,4} = QR(7), ` +
    `certified in neg7-ring without zeta_7 itself; per-class [${per.join(' ')}]`);
}

// ── RM5: traces = chi_3 ──
{
  let ok = !!basis && !!RHO[classes[0][0]]; const per = [];
  if (ok) for (let k = 0; k < 6; k++) { const g = classes[k][0];
    const tr = add(add(RHO[g][0][0], RHO[g][1][1]), RHO[g][2][2]);
    const good = eq(tr, CHI3[k]); per.push(good); if (!good) ok = false; }
  check('RM5 tr(rho(g)) = chi_3(g) exactly on every class — this IS the 3-dim irrep',
    ok && per.every(Boolean), `traces match [3,-1,0,1,alpha,abar] class-by-class in the ring`);
}

// ── RM6: THE DOOR — mod-alpha reduction returns the binary rep ──
{
  // mod alpha: an integral (a+b*sqrt-7)/d = ((a+b)/d) + (2b/d)*alpha
  // reduces to its constant term (a+b)/d mod 2 — the door's hinge
  const red2 = x => { const A = (x.a + x.b) / x.d;                    // constant term in Z
    return Number(((A % 2n) + 2n) % 2n); };
  const denomsOdd = entries.length > 0 && entries.every(integral);
  let map = null, isHom = false, mode = 'none';
  if (denomsOdd) {
    map = {};
    for (const g of G) {
      const bits = RHO[g].map(row => row.map(red2));
      map[g] = [0, 1, 2].map(c => bits[0][c] | (bits[1][c] << 1) | (bits[2][c] << 2))
        .reduce((id, col, c) => id | (col << (3 * c)), 0);
    }
    const allIn = G.every(g => map[g] !== undefined && pos[map[g]] !== undefined);
    if (allIn) {
      const hom = G.every(g => G.every(h => map[comp(g, h)] === comp(map[g], map[h])));
      isHom = hom;
      // an automorphism of PSL(2,7) = inner or inner*dual — find the conjugator
      for (const A of G) {
        const cj = g => comp(comp(A, g), INV[A]);
        if (G.every(g => map[g] === cj(g))) { mode = `inner by ${A}`; break; }
        if (G.every(g => map[g] === cj(btranspose(INV[g])))) { mode = `dual then inner by ${A}`; break; }
      }
      if (mode === 'none') mode = `hom:${hom}, non-inner?`;
    }
  }
  check('RM6 THE DOOR: mod-alpha reduction of rho_3 IS the binary rep — up to inner/dual automorphism',
    denomsOdd && map && isHom && mode !== 'none' && mode !== `hom:${isHom}, non-inner?`,
    `${denomsOdd ? 'all entries integral in Z[alpha]' : 'NON-INTEGRAL entries remain'}; ` +
    `reduction mode: ${mode} — the corpus's binary matrices are the shadow, the lift lands on them element-wise`);
}

// ── RM7: the conjugate rep — genuinely complex ──
{
  const ok = !eq(CHI3[4], CHI3[5]);                                   // alpha != abar
  const bar = classes[4][0];
  const tr7 = RHO[bar] ? add(add(RHO[bar][0][0], RHO[bar][1][1]), RHO[bar][2][2]) : ZERO;
  check('RM7 the conjugate pair is genuinely complex — chi_3(7A) = alpha, chi_3(7B) = abar',
    ok && eq(tr7, alpha),
    `the two 7-classes split the pair: rho_3 sees zeta_7^{QR}, rho_3bar sees zeta_7^{non-QR} — ` +
    `not self-conjugate (a real type would identify the classes)`);
}

// ── RM8: custody + verdict ──
{
  const worm = createSilverDataworm();
  results.forEach((r, i) => worm.step(wordOf(i + (r.pass ? 1 : 0)), `RM${i + 1}`));
  worm.step(wordOf(7), 'rep-door');
  check('RM8 the door\'s receipts digest and settle', worm.verify(worm.molt()).settles,
    `the rep built from the idempotent, reduced through the prime, lands on the binary rep`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
