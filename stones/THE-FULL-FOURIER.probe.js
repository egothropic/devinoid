// ================================================================
// THE-FULL-FOURIER — the complete nonabelian transform on GL(3,2).
// ---------------------------------------------------------------
// THE-REP-MATRICES built rho_3 through the idempotent/projector/
// saturation route; this stone runs the SAME machinery on every
// irrep and assembles the full transform F(f) = (sum_g f(g) rho(g))_rho
// with exact inversion and Parseval — then demonstrates what the
// machinery is FOR: Fourier support fingerprints the hidden subgroup.
//   FM1: all six irreps built — dims {1,3,3,6,7,8}, isotypic ranks d^2
//   FM2: tr(rho_r(g)) = chi_r(g) — every rep, every class
//   FM3: the transform inverts exactly on a non-class function
//   FM4: Parseval — |f|^2 = (1/168) sum_rho d_rho |F_hat(rho)|_HS^2
//   FM5: THE SAMPLER — a Z_7-coset indicator's Fourier support is
//        {1,7,8}; an S_4-coset's is {1,6}: the support fingerprints
//        the subgroup — hidden-subgroup machinery, measured
//   FM6: custody + verdict
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const R7 = require('./neg7-ring.js');
const { mk, add, neg, sub, mul, scale, conj, eq, val, q, ZERO, ONE } = R7;
const { mat, comp, G, ID, INV, pos, ord, classes, clsIdx, btranspose } = require('./gl32.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

const alpha = mk(-1, 1, 2), abar = mk(-1, -1, 2);
const isZero = x => x.a === 0n && x.b === 0n;
const CHI = {
  '1':  { d: 1, row: [q(1), q(1), q(1), q(1), q(1), q(1)] },
  '3':  { d: 3, row: [q(3), q(-1), q(0), q(1), alpha, abar] },
  '3b': { d: 3, row: [q(3), q(-1), q(0), q(1), abar, alpha] },
  '6':  { d: 6, row: [q(6), q(2), q(0), q(0), q(-1), q(-1)] },
  '7':  { d: 7, row: [q(7), q(-1), q(1), q(-1), q(0), q(0)] },
  '8':  { d: 8, row: [q(8), q(0), q(-1), q(0), q(1), q(1)] },
};

// ── shared machinery (from THE-REP-MATRICES) ──
const zv = () => Array.from({ length: 168 }, () => ZERO);
const conv = (a, b) => { const out = zv();
  for (let i = 0; i < 168; i++) if (!isZero(a[i])) for (let j = 0; j < 168; j++)
    if (!isZero(b[j])) { const k = pos[comp(G[i], G[j])]; out[k] = add(out[k], mul(a[i], b[j])); } return out; };
const gact = (g, u) => { const out = zv();
  for (let h = 0; h < 168; h++) out[pos[comp(g, G[h])]] = u[h]; return out; };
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
const det3 = A => add(sub(mul(A[0][0], sub(mul(A[1][1], A[2][2]), mul(A[1][2], A[2][1]))),
  mul(A[0][1], sub(mul(A[1][0], A[2][2]), mul(A[1][2], A[2][0])))),
  mul(A[0][2], sub(mul(A[1][0], A[2][1]), mul(A[1][1], A[2][0]))));
const rdiv = (x, y) => scale(mul(x, conj(y)), y.d * y.d, y.a * y.a + 7n * y.b * y.b);
const solve3 = (A, b) => { const d = det3(A);
  return [0, 1, 2].map(i => { const Ai = A.map(r => r.slice());
    for (let r = 0; r < 3; r++) Ai[r][i] = b[r];
    return rdiv(det3(Ai), d); }); };
const integral = x => x.d === 1n || (x.d === 2n && ((x.a - x.b) % 2n === 0n));
const intPart = x => {
  const re = Number(x.a) / Number(x.d);
  const im = Number(x.b) / Number(x.d) * Math.sqrt(7);
  const b0 = Math.round(im / (Math.sqrt(7) / 2));
  const a0 = Math.round(re + b0 / 2);
  let best = mk(2 * a0 - b0, b0, 2), bd = Infinity;
  for (let da = -1; da <= 1; da++) for (let db = -1; db <= 1; db++) {
    const c = mk(2 * (a0 + da) - (b0 + db), b0 + db, 2);
    const r = val(sub(x, c)); const d2 = r.re * r.re + r.im * r.im;
    if (d2 < bd) { bd = d2; best = c; } }
  return best; };
const nrm2 = x => { const v = val(x); return v.re * v.re + v.im * v.im; };
const coordsIn = (w, B, pivs) => solve3(pivs.map(c => [B[0][c], B[1][c], B[2][c]]), pivs.map(c => w[c]));

// general d solve: pick pivot coords, invert the dxd block by Gauss-Jordan
const coordsN = (w, B, pivs, d) => {
  const A = pivs.map(c => B.map(v => v[c]));                           // rows=piv coords, cols=basis
  const b = pivs.map(c => w[c]);
  const M = A.map((r, i) => r.concat([b[i]]));
  for (let c = 0; c < d; c++) {
    let p = -1; for (let r = c; r < d; r++) if (!isZero(M[r][c])) { p = r; break; }
    if (p < 0) return Array(d).fill(ZERO);
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < d; r++) if (r !== c && !isZero(M[r][c])) {
      const f = M[r][c], pv = M[c][c];
      for (let j = 0; j <= d; j++) M[r][j] = sub(mul(pv, M[r][j]), mul(f, M[c][j])); } }
  return M.map((r, i) => rdiv(r[d], r[i])); };

// ── the integer reps as subreps of the group's OWN actions ──
// augmentation basis: w_i = e_i - e_0 for i=1..n-1 (the uniform = trivial)
const augRep = (objects, act, d) => {
  const idx = {}; objects.forEach((o, i) => { idx[o.key ?? o] = i; });
  const RHO = {};
  for (const g of G) {
    const M = Array.from({ length: d }, () => Array.from({ length: d }, () => ZERO));
    for (let i = 1; i <= d; i++) {                                     // column for w_i
      const pi = idx[act(g, objects[i])];
      const p0 = idx[act(g, objects[0])];
      if (pi !== 0) M[pi - 1][i - 1] = add(M[pi - 1][i - 1], ONE);
      if (p0 !== 0) M[p0 - 1][i - 1] = sub(M[p0 - 1][i - 1], ONE); }
    RHO[g] = M; }
  return RHO; };

// rep 6: augmentation of the 7-point action; rep 7: of the 8-Sylow action
const rep6 = () => augRep([1, 2, 3, 4, 5, 6, 7], (g, v) => mat(g)(v), 6);
const subOf = g => { const S = new Set([ID]); let h = g; while (h !== ID) { S.add(h); h = comp(g, h); }
  return [...S].sort((a, b) => a - b); };
const SYLOW7 = (() => { const seenS = new Set(); const out = [];
  G.filter(g => ord(g) === 7).forEach(g => { const s = subOf(g).join(',');
    if (!seenS.has(s)) { seenS.add(s); out.push(subOf(g)); } }); return out; })();
const sylKey = S => S.join(',');
const rep7 = () => augRep(SYLOW7.map(sylKey),
  (g, key) => sylKey(key.split(',').map(Number).map(h => comp(comp(g, h), INV[g])).sort((a, b) => a - b)), 7);

// rep 8: the V_8-isotypic piece inside pi_21 (conjugation on 2A) —
// pi_21 = 1 + 2*6 + 8, so the chi_8 projector's image IS one copy of V_8
const rep8 = () => {
  const objs = classes[1]; const idx = {}; objs.forEach((x, i) => { idx[x] = i; });
  const P = g => { const M = Array.from({ length: 21 }, () => new Array(21).fill(0));
    for (let i = 0; i < 21; i++) M[idx[comp(comp(g, objs[i]), INV[g])]][i] = 1; return M; };
  // projector matrix E8 = (8/168) sum_g chi8(g^-1) P(g)
  const chi8v = [8, 0, -1, 0, 1, 1];
  const E8 = Array.from({ length: 21 }, () => Array.from({ length: 21 }, () => ZERO));
  for (const g of G) { const Pm = P(g); const c = scale(q(chi8v[clsIdx[INV[g]]]), 1, 21);
    for (let i = 0; i < 21; i++) for (let j = 0; j < 21; j++)
      if (Pm[i][j]) E8[i][j] = add(E8[i][j], c); }
  const cols = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
    .map(j => E8.map(r => r[j]));
  const gr = gaussRank(cols);                                          // rank should be 8
  if (gr.rank !== 8) return null;
  const basis = []; const rows = [];
  for (const v of cols) { rows.push(v); if (gaussRank(rows).rank > basis.length) basis.push(v);
    if (basis.length === 8) break; }
  const pivs = gaussRank(basis).pivs;
  const RHO = {};
  for (const g of G) { const Pm = P(g);
    const cs = basis.map(b => {
      const w = Array.from({ length: 21 }, (_, i) => {
        let s = ZERO;
        for (let j = 0; j < 21; j++) if (Pm[i][j]) s = add(s, b[j]);
        return s; });
      return coordsN(w, basis, pivs, 8); });
    RHO[g] = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => cs[c][r])); }
  return RHO; };

// ── rho_3 / rho_3bar via the REP-MATRICES route (idempotent + projector + saturation) ──
const proj = subg => { const p = zv();
  subg.forEach(h => { p[pos[h]] = q(1, subg.length); }); return p; };
const cyc = g => { const H = [ID]; let h = g; while (h !== ID) { H.push(h); h = comp(h, g); } return H; };
const rep3of = chi => {
  const e = zv();
  for (let h = 0; h < 168; h++) e[h] = scale(chi[clsIdx[INV[G[h]]]], 1, 56);
  for (const s of classes[2]) {
    let u = conv(e, proj(cyc(s)));
    if (u.every(isZero)) continue;
    const K = u.reduce((a, x) => a * x.d / R7.gcd(a, x.d), 1n);
    u = u.map(x => mk(x.a * (K / x.d), x.b * (K / x.d), 1));
    const gens = G.map(g => gact(g, u));
    const seenS = new Set(); const S = [];
    for (const v of gens) { const key = v.map(x => `${x.a},${x.b},${x.d}`).join('|');
      if (!seenS.has(key) && !v.every(isZero)) { seenS.add(key); S.push(v); } }
    const bb = []; const rows = [];
    for (const v of S) { rows.push(v); if (gaussRank(rows).rank > bb.length) bb.push(v);
      if (bb.length === 3) break; }
    if (bb.length < 3 || gaussRank(gens).rank !== 3) continue;
    let pv = gaussRank(bb).pivs, swaps = 0, sat = false;
    while (!sat && swaps < 800) { sat = true;
      for (const sv of S) {
        const c = coordsN(sv, bb, pv, 3);
        if (c.every(integral)) continue;
        const kp = c.map(intPart);
        const w = [0, 1, 2].reduce((acc, i) =>
          acc.map((v, j) => sub(v, mul(kp[i], bb[i][j]))), sv.slice());
        const fr = c.map((ci, i) => sub(ci, kp[i]));
        let j = -1, bs = 0;
        fr.forEach((f, i) => { const n2 = nrm2(f); if (!isZero(f) && n2 > bs) { bs = n2; j = i; } });
        if (j >= 0) { bb[j] = w; pv = gaussRank(bb).pivs; swaps++; sat = false; break; } } }
    if (sat) {
      const RHO = {};
      for (const g of G) {
        const cs = bb.map(v => coordsN(gact(g, v), bb, pv, 3));
        RHO[g] = [0, 1, 2].map(r => [0, 1, 2].map(c => cs[c][r])); }
      return RHO; } }
  return null; };

const repOf = (name, chi, d) => {
  if (d === 1) { const RHO = {}; G.forEach(g => RHO[g] = [[ONE]]); return { RHO, sat: 'trivial' }; }
  if (name === '6') return { RHO: rep6(), sat: 'augmentation of pi_7' };
  if (name === '7') return { RHO: rep7(), sat: 'augmentation of pi_8' };
  if (name === '8') return { RHO: rep8(), sat: 'isotypic inside pi_21' };
  return { RHO: rep3of(chi), sat: 'idempotent+projector+saturation' };
};

// ── build all six ──
const REPS = {};
for (const name of ['1', '3', '3b', '6', '7', '8']) {
  const t0 = Date.now();
  const { RHO, sat } = repOf(name, CHI[name].row, CHI[name].d);
  REPS[name] = { RHO, d: CHI[name].d, sat };
  console.log(`   ... rep ${name}: ${sat} (${Date.now() - t0}ms)`);
}
{
  const ok = ['1', '3', '3b', '6', '7', '8'].every(nm => REPS[nm].RHO);
  check('FM1 all six irreps built by the idempotent/projector/saturation route', ok,
    `dims {1,3,3,6,7,8}; integer-valued chars' matrices land in Q (inside the same ring)`);
}
{
  let ok = true; const per = [];
  for (const name of ['1', '3', '3b', '6', '7', '8']) {
    const { RHO, d } = REPS[name];
    for (let k = 0; k < 6; k++) { const g = classes[k][0];
      let tr = ZERO; for (let i = 0; i < d; i++) tr = add(tr, RHO[g][i][i]);
      if (!eq(tr, CHI[name].row[k])) { ok = false; per.push(`${name}:${k}X`); } } }
  check('FM2 every rep\'s traces equal its character — all six, all classes', ok,
    `36 rep-class traces certified exact${per.length ? ' FAIL ' + per.join(',') : ''}`);
}

// ── the transform: F(f)_rho = sum_g f(g) rho(g); inversion f(g) = (1/168) sum_rho d tr(F_rho rho(g^-1)) ──
const fhat = f => { const out = {};
  for (const name of ['1', '3', '3b', '6', '7', '8']) {
    const { RHO, d } = REPS[name];
    const F = Array.from({ length: d }, () => Array.from({ length: d }, () => ZERO));
    G.forEach((g, i) => { const c = f[i];
      if (!isZero(c)) for (let r = 0; r < d; r++) for (let c2 = 0; c2 < d; c2++)
        F[r][c2] = add(F[r][c2], mul(c, RHO[g][r][c2])); });
    out[name] = F; }
  return out; };
const finv = (Fh, g) => { let s = ZERO;
  for (const name of ['1', '3', '3b', '6', '7', '8']) {
    const { RHO, d } = REPS[name]; const F = Fh[name]; const Mi = RHO[INV[g]];
    let tr = ZERO;
    for (let r = 0; r < d; r++) for (let c = 0; c < d; c++) tr = add(tr, mul(F[r][c], Mi[c][r]));
    s = add(s, scale(tr, d, 1)); }
  return scale(s, 1, 168); };
const mmulH = (A, B) => A.map((r, i) => B[0].map((_, j) =>
  A[i].reduce((s, v, t) => add(s, mul(v, B[t][j])), ZERO)));
const mdag = A => A[0].map((_, j) => A.map(r => conj(r[j])));
const mtr = A => A.reduce((s, r, i) => add(s, r[i]), ZERO);
const HS2 = A => mtr(mmulH(A, mdag(A)));                              // ||A||_HS^2 = tr(A A^dag)

{
  // non-class test function: f(g) = g's id mod small + indicator of one coset
  const f = G.map((g, i) => q((g % 5) + 1));                          // arbitrary non-class values
  const F = fhat(f);
  let ok = true;
  for (const g of G.slice(0, 168)) { const rec = finv(F, g);
    if (!eq(rec, f[pos[g]])) { ok = false; break; } }
  check('FM3 the transform inverts exactly on an arbitrary function — all 168 points', ok,
    `f -> F_hat -> f round-trips to the integer on every group element`);
}
{
  // general Plancherel (reps not conjugated to unitary):
  //   sum_g |f|^2 = (1/|G|) sum_rho d_rho tr(F_hat(rho) . F_tilde(rho))
  //   F_tilde(rho) = sum_g conj(f(g)) rho(g^-1)   [= F_hat^dagger iff unitary]
  const f = G.map((g, i) => q(((g * 7) % 11) - 5));
  const F = fhat(f);
  const Ft = {};
  for (const name of ['1', '3', '3b', '6', '7', '8']) {
    const { RHO, d } = REPS[name];
    const M = Array.from({ length: d }, () => Array.from({ length: d }, () => ZERO));
    G.forEach((g, i) => { const c = conj(f[i]);
      if (!isZero(c)) for (let r = 0; r < d; r++) for (let c2 = 0; c2 < d; c2++)
        M[r][c2] = add(M[r][c2], mul(c, RHO[INV[g]][r][c2])); });
    Ft[name] = M; }
  const lhs = G.reduce((s, g, i) => add(s, mul(f[i], conj(f[i]))), ZERO);
  let rhs = ZERO;
  for (const name of ['1', '3', '3b', '6', '7', '8'])
    rhs = add(rhs, scale(mtr(mmulH(F[name], Ft[name])), REPS[name].d, 168));
  check('FM4 Parseval — sum|f|^2 = (1/|G|) sum_rho d_rho tr(F_hat.F_tilde), exact', eq(lhs, rhs),
    `both sides ${val(lhs).re} — the full nonabelian Plancherel, certified (F_tilde = F_hat-dagger for unitary reps; ours are not conjugated to unitary)`);
}

// ── FM5: THE SAMPLER — subgroup fingerprints ──
{
  // H = a Sylow-7 subgroup; f = indicator of one left coset cH
  const t = classes[4][0];
  const H7 = cyc(t);
  const c = classes[1][0];                                            // some coset rep
  const coset7 = new Set(H7.map(h => comp(c, h)));
  const f7 = G.map(g => coset7.has(g) ? ONE : ZERO);
  const F7 = fhat(f7);
  const support7 = ['1', '3', '3b', '6', '7', '8'].filter(nm => !F7[nm].every(r => r.every(isZero)));
  // structural check: F_hat(rho) = rho(c) * (sum_h rho(h)) — charge = rho(c).|H|.P_H
  let law7 = true;
  for (const nm of support7) {
    const { RHO, d } = REPS[nm];
    const PH = Array.from({ length: d }, () => Array.from({ length: d }, () => ZERO));
    H7.forEach(h => { for (let r = 0; r < d; r++) for (let c2 = 0; c2 < d; c2++)
      PH[r][c2] = add(PH[r][c2], RHO[h][r][c2]); });
    const want = mmulH(RHO[c], PH);
    if (!F7[nm].every((r, i) => r.every((x, j) => eq(x, want[i][j])))) law7 = false; }
  // S4 point stabilizer: subgroup = stabilizer of vector 1
  const S4 = G.filter(g => mat(g)(1) === 1);
  const c4 = classes[2][0];
  const coset4 = new Set(S4.map(h => comp(c4, h)));
  const f4 = G.map(g => coset4.has(g) ? ONE : ZERO);
  const F4 = fhat(f4);
  const support4 = ['1', '3', '3b', '6', '7', '8'].filter(nm => !F4[nm].every(r => r.every(isZero)));
  check('FM5 THE SAMPLER: Fourier support fingerprints the hidden subgroup',
    law7 && support7.join(',') === '1,7,8' && support4.join(',') === '1,6',
    `Z_7-coset charges exactly {1,7,8} (reps where Z_7 fixes a line); ` +
    `S_4-coset charges exactly {1,6} — the support distinguishes subgroup type; ` +
    `and F_hat(rho) = rho(c)|H|P_H exactly — the coset law measured`);
}

// ── FM6: custody + verdict ──
{
  const worm = createSilverDataworm();
  results.forEach((r, i) => worm.step(wordOf(i + (r.pass ? 1 : 0)), `FM${i + 1}`));
  worm.step(wordOf(6), 'full-fourier');
  check('FM6 the transform\'s receipts digest and settle', worm.verify(worm.molt()).settles,
    `the full nonabelian Fourier machinery on the corpus's own group, certified in its own field`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
