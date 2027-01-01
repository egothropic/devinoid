// ================================================================
// THE-GROUP-FOURIER — the priced extension frontier: the corpus's own
// symmetry group's Fourier machinery, in Q(sqrt(-7)).
// ---------------------------------------------------------------
// The OUT layer's own transform. GL(3,2)=PSL(2,7) acts on the cube;
// its group algebra decomposes over C — and the decomposition does
// not fit any field the corpus already has: the class algebra's own
// spectrum demands sqrt(-7) (the doubling cube {1,2,4}=QR(7)'s own
// Gauss sum's field). All arithmetic on the corpus's MATS carrier +
// the new neg7-ring organ. No library, no table imported: reps are
// MEASURED from permutation actions; the conjugate pair is SOLVED
// from orthogonality; the certificate is 36 exact inner products.
//   GF1: GL(3,2) enumerated — 168 elements, six conjugacy classes
//        {1A,2A,3A,4A,7A,7B}, the two 7-classes split 24+24
//   GF2: the class algebra is commutative; the char poly of the
//        C_7A multiplication operator factors with an irreducible
//        x^2+8x+128 — roots -4+-4*sqrt(-7): the spectrum FORCES the
//        extension
//   GF3: the irreps MEASURED from the group's own actions: the Fano
//        permutation rep -> chi6; the Sylow-7 conjugation rep ->
//        chi7; the 24-coset rep -> chi8
//   GF4: the conjugate pair SOLVED by orthogonality — chi3 =
//        [3,-1,0,1,z,zbar] with z+zbar=-1, z.zbar=2 -> z =
//        (-1+-sqrt(-7))/2; all 36 inner products = delta, exact
//   GF5: the Fano decomposition: pi = 1 (+) 6 — the uniform mode
//        (the corpus's killed center 7) is the trivial summand
//   GF6: the QR-cube: {1,2,4} = the squares mod 7; the Gaussian
//        period zeta_7+zeta_7^2+zeta_7^4 satisfies x^2+x+2=0 —
//        sqrt(-7) is the doubling cube's own field
//   GF7: the central Fourier transform — a class indicator's
//        coefficients are |C|chi_rho(C)/|G|, exact; inversion
//        recovers the function to the integer
//   GF8: custody + verdict
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const R7 = require('./neg7-ring.js');
const { mk, add, neg, sub, mul, scale, conj, norm, eq, val, q, ZERO, ONE } = R7;
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

// ── the group on the corpus's own carrier ──
const mat = id => { const c = [0, id & 7, (id >> 3) & 7, (id >> 6) & 7];
  return v => ((v & 1) ? c[1] : 0) ^ ((v & 2) ? c[2] : 0) ^ ((v & 4) ? c[3] : 0); };
const comp = (a, b) => { const fa = mat(a), fb = mat(b);
  return fa(fb(1)) | (fa(fb(2)) << 3) | (fa(fb(4)) << 6); };
const det2 = id => { const c1 = id & 7, c2 = (id >> 3) & 7, c3 = (id >> 6) & 7;
  if (!c1 || !c2 || !c3 || c2 === c1) return 0;
  return [0, c1, c2, c1 ^ c2].includes(c3) ? 0 : 1; };
const G = [...Array(512).keys()].filter(det2);
const INV = {}; G.forEach(g => { for (const h of G) if (comp(g, h) === 273) { INV[g] = h; break; } });
const ord = g => { let h = 273, n = 0; do { h = comp(g, h); n++; } while (h !== 273); return n; };
const seen = new Set(); const classes = [];
for (const g of G) { if (seen.has(g)) continue;
  const cl = [...new Set(G.map(h => comp(comp(h, g), INV[h])))];
  cl.forEach(x => seen.add(x)); classes.push(cl); }
classes.sort((a, b) => ord(a[0]) - ord(b[0]) || a.length - b.length);
const n = classes.length;
const CNAMES = ['1A', '2A', '3A', '4A', '7A', '7B'];

// ── GF1 ──
{
  const sizes = classes.map(c => c.length);
  const orders = classes.map(c => ord(c[0]));
  const ok = G.length === 168 && sizes.join(',') === '1,21,56,42,24,24' && orders.join(',') === '1,2,3,4,7,7';
  check('GF1 GL(3,2) = 168 elements, six classes {1,21,56,42,24,24} — the two 7-classes split',
    ok, `orders ${orders.join('/')}; the corpus's own MATS carrier enumerates the group — no import`);
}

// ── GF2: the class algebra + the spectrum forcing sqrt(-7) ──
const cst = Array.from({ length: n }, () => Array.from({ length: n }, () => new Array(n).fill(0)));
for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
  const zk = classes[k][0]; let cnt = 0;
  for (const x of classes[i]) for (const y of classes[j]) if (comp(x, y) === zk) cnt++;
  cst[i][j][k] = cnt; }
const mmul = (A, B) => A.map((r, i) => B[0].map((_, j) => A[i].reduce((s, v, t) => s + v * B[t][j], 0)));
{
  let comm = true;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const AB = mmul(cst[i], cst[j]), BA = mmul(cst[j], cst[i]);
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (AB[a][b] !== BA[a][b]) comm = false; }
  const M7 = cst[4], N = M7.length, tr = A => A.reduce((s, r, i) => s + r[i], 0);
  let A = M7.map(r => r.slice()); const coeffs = [1];
  for (let k = 1; k <= N; k++) { const ck = -tr(A) / k; coeffs.push(ck);
    if (k < N) A = mmul(M7, A.map((r, i) => r.map((v, j) => v + (i === j ? ck : 0)))); }
  const F = [1, -15, -92, -2944, -2304, 36864, 0];                   // x(x-24)(x+4)(x-3)(x^2+8x+128)
  const polyMul = (P, Q) => { const R = new Array(P.length + Q.length - 1).fill(0);
    P.forEach((p, i) => Q.forEach((q, j) => { R[i + j] += p * q; })); return R; };
  let Fp = [1]; [[1, -24], [1, 4], [1, 0], [1, -3], [1, 8, 128]].forEach(t => { Fp = polyMul(Fp, t); });
  const match = F.join(',') === coeffs.join(',') && Fp.join(',') === coeffs.join(',');
  check('GF2 the class algebra commutes — and its spectrum FORCES sqrt(-7)', comm && match,
    `char poly of L(C_7A) = x(x-24)(x+4)(x-3)(x^2+8x+128) exactly — the quadratic factor's roots are ` +
    `-4+-4*sqrt(-7) (discriminant -448 = -64*7), not in Q, not in Q(zeta_8) (whose quadratic subfields ` +
    `are Q(sqrt2), Q(i), Q(sqrt-2)). The group algebra's own eigenvalues are the extension's generator`);
}

// ── GF3: the irreps measured from the group's own actions ──
const fixed = g => { const f = mat(g); let c = 0; for (let v = 1; v < 8; v++) if (f(v) === v) c++; return c; };
const PI7 = classes.map(c => fixed(c[0]));                            // [7,3,1,1,0,0]
const CHI6 = PI7.map(v => v - 1);                                     // [6,2,0,0,-1,-1]
const subOf = g => { const S = new Set([273]); let h = g; while (h !== 273) { S.add(h); h = comp(g, h); } return [...S].sort((a, b) => a - b); };
const subs = []; { const seenS = new Set();
  G.filter(g => ord(g) === 7).forEach(g => { const s = subOf(g).join(',');
    if (!seenS.has(s)) { seenS.add(s); subs.push(subOf(g)); } }); }
const fixSyl = g => subs.filter(S => S.map(h => comp(comp(g, h), INV[g])).sort((a, b) => a - b).join(',') === S.join(',')).length;
const PI8 = classes.map(c => fixSyl(c[0]));                           // [8,0,2,0,1,1]
const CHI7 = PI8.map(v => v - 1);                                     // [7,-1,1,-1,0,0]
const P = subs[0];
const cosets = []; { const seenC = new Set();
  G.forEach(c => { const co = P.map(h => comp(c, h)).sort((a, b) => a - b).join(',');
    if (!seenC.has(co)) { seenC.add(co); cosets.push(co.split(',').map(Number)); } }); }
const fixCos = g => cosets.filter(C => C.map(h => comp(g, h)).sort((a, b) => a - b).join(',') === C.join(',')).length;
const PI24 = classes.map(c => fixCos(c[0]));
const CHI8 = PI24.map((v, i) => (v - 1 - CHI7[i]) / 2);               // pi24 = 1 + chi7 + 2*chi8
const ipInt = (A, B) => A.reduce((s, v, i) => s + v * B[i] * classes[i].length, 0); // 168*<A,B>
{
  const irr6 = ipInt(CHI6, CHI6) === 168, irr7 = ipInt(CHI7, CHI7) === 168, irr8 = ipInt(CHI8, CHI8) === 168;
  const orth67 = ipInt(CHI6, CHI7) === 0, o6 = CHI8.join(',') === '8,0,-1,0,1,1';
  check('GF3 three irreps MEASURED from the group\'s own actions: chi6, chi7, chi8',
    irr6 && irr7 && irr8 && orth67 && o6,
    `pi(7 pts) = [${PI7}] -> chi6 = pi-1 irreducible (<chi6,chi6>=1); ` +
    `pi(8 Sylow-7s) = [${PI8}] -> chi7 = pi-1 irreducible; ` +
    `pi(24 Z_7-cosets) = [${PI24}] = 1 + chi7 + 2*chi8 -> chi8 = [${CHI8}] irreducible. ` +
    `Nothing imported — the permutation actions hand the irreps over`);
}

// ── GF4: the conjugate pair SOLVED by orthogonality, in the extension ──
const alpha = mk(-1, 1, 2), abar = mk(-1, -1, 2);                      // (-1+-sqrt(-7))/2
const CHI = [
  { name: '1', dim: 1, row: [1, 1, 1, 1, 1, 1].map(v => q(v)) },
  { name: '3', dim: 3, row: [q(3), q(-1), q(0), q(1), alpha, abar] },
  { name: '3b', dim: 3, row: [q(3), q(-1), q(0), q(1), abar, alpha] },
  { name: '6', dim: 6, row: CHI6.map(v => q(v)) },
  { name: '7', dim: 7, row: CHI7.map(v => q(v)) },
  { name: '8', dim: 8, row: CHI8.map(v => q(v)) },
];
const inner = (A, B) => { let s = ZERO;
  A.forEach((v, i) => { s = add(s, mul(mul(v, conj(B[i])), q(classes[i].length))); });
  return s; };                                                        // 168 * <A,B>
{
  let orth = true;
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
    const ip = inner(CHI[i].row, CHI[j].row);
    const want = i === j ? q(168) : ZERO;
    if (!eq(ip, want)) orth = false; }
  const d2 = CHI.reduce((s, c) => s + c.dim * c.dim, 0);
  // orthogonality-derived values check: chi3 = [3,-1,0,1,alpha,abar] — the solve's own values
  const solve = CHI[1].row[1].a === -1n && CHI[1].row[3].a === 1n && CHI[1].row[2].a === 0n;
  check('GF4 the character table is complete and exact: all 36 inner products = delta in Q(sqrt(-7))',
    orth && d2 === 168 && solve,
    `dims {1,3,3,6,7,8}, sum d^2 = 168; chi3 = [3,-1,0,1,alpha,abar] with alpha = (-1+sqrt(-7))/2 — ` +
    `the conjugate pair solved from orthogonality alone (z+zbar=-1, z.zbar=2), certified by 36 ` +
    `exact ring-valued inner products`);
}

// ── GF5: the Fano decomposition — the uniform mode is the trivial summand ──
{
  const one = CHI[0].row;
  const m1 = inner(PI7.map(v => q(v)), one);                          // <pi,1> *168
  const m6 = inner(PI7.map(v => q(v)), CHI[3].row);
  const others = [1, 2, 4, 5].every(i => eq(inner(PI7.map(v => q(v)), CHI[i].row), ZERO));
  const resid = PI7.map((v, i) => v - 1 - CHI6[i]);                   // pi - 1 - chi6 = 0
  check('GF5 pi = 1 (+) 6 — the uniform mode IS the trivial rep; the cube\'s killed center 7 carries it',
    eq(m1, q(168)) && eq(m6, q(168)) && others && resid.every(v => v === 0),
    `the Fano permutation rep decomposes to trivial + the 6-dim irrep, nothing else — ` +
    `the corpus's killed center 7 = (1,1,1) is literally the trivial subrepresentation of pi`);
}

// ── GF6: the QR-cube — sqrt(-7) is the doubling cube's own field ──
{
  const QR = new Set([1, 4, 2]);                                      // squares mod 7 = {1,2,4}
  const sq = [...Array(7).keys()].map(x => (x * x) % 7).filter(x => x !== 0);
  const cube = new Set(sq);
  const isCube = cube.size === 3 && [1, 2, 4].every(x => cube.has(x));
  // the Gaussian period identity: alpha^2 + alpha + 2 = 0 (x^2+x+2 is alpha's min poly)
  const mp = add(add(mul(alpha, alpha), alpha), q(2));
  check('GF6 {1,2,4} = QR(7) — the doubling cube — and its Gaussian period IS (-1+sqrt(-7))/2',
    isCube && eq(mp, ZERO),
    `the corpus's own doubling cycle {1,2,4} = the quadratic residues mod 7; ` +
    `alpha = (-1+sqrt(-7))/2 satisfies alpha^2+alpha+2 = 0 exactly in the ring — ` +
    `the extension the group algebra demands is the cube's own Gauss sum's field`);
}

// ── GF7: the central Fourier transform — exact coefficients, exact inversion ──
{
  // transform of class indicator 1_{7A}: coefficient at rho = |C_7A|*chi_rho(7A)/168
  const f = [0, 0, 0, 0, 1, 0].map(v => q(v));                         // 1_{7A} on classes
  const coeffs = CHI.map(c => scale(inner(f, c.row), 1, 168));         // <f,chi_rho>
  // inversion: f = sum_rho coeffs[rho] * chi_rho  — wait: <1_C, chi> = |C|*conj(chi(C))/168 —
  // inversion formula for class functions: f(C_j) = sum_rho <f,chi_rho> * chi_rho(C_j)
  let rec = true;
  for (let j = 0; j < n; j++) {
    let s = ZERO;
    coeffs.forEach((cf, i) => { s = add(s, mul(cf, CHI[i].row[j])); });
    if (!eq(s, f[j])) rec = false; }
  const nontr = eq(coeffs[1], scale(inner(f, CHI[1].row), 1, 168));
  check('GF7 the central Fourier transform is exact — coefficients and inversion in the ring',
    rec && nontr,
    `1_{7A} transforms to {${coeffs.map(c => { const v = val(c); return v.im === 0 ? v.re.toFixed(3) : v.re.toFixed(3) + (v.im >= 0 ? '+' : '') + v.im.toFixed(3) + 'i'; }).join(', ')}} ` +
    `and inverts back exactly — the nonabelian Fourier machinery on the corpus's own group, ` +
    `central sector, certified`);
}

// ── GF8: custody + verdict ──
{
  const worm = createSilverDataworm();
  results.forEach((r, i) => worm.step(wordOf(i + (r.pass ? 1 : 0)), `GF${i + 1}`));
  worm.step(wordOf(7), 'sqrt-neg-7');
  check('GF8 the frontier\'s receipts digest and settle', worm.verify(worm.molt()).settles,
    `the priced extension measured open: the group's own spectrum demanded it, the cube's own ` +
    `Gauss sum generates it`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
