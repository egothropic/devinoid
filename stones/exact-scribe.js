'use strict';
// ================================================================
// exact-scribe.js — the coherent-scribe's crypto path, on exact
// arithmetic. THE-EXACT-REGISTER proved the eigen sector lives in
// Z[w]; THE-STAGED-LIFTS proved the deposits live in Q(ζ21) and the
// braid layer in dyadic Q; THE-APERIODIC-DRIFT proved irrational-
// angle rotations are exactly representable. This module is the
// DEPLOYED substrate: ALL coefficient arithmetic is BigInt — exact
// at any depth, any drift length.
//
// Records: Maps of jointCell-key -> cell. Two cell shapes:
//   Q(ζ21):   [x0, x1] = x0 + w·x1,  x = 6-tuple of BigInt (Z[ζ7])
//   Q(ζ21,i): {re, im, den} = (re + i·im)/den — the aperiodic layer
//
// Every integrity predicate is a DECIDABLE EQUALITY — no epsilon,
// no threshold, no tolerance. Integrity predicates belong in
// domains where equality is decidable.
// ================================================================
const { D, jointCell, jointT } = require('./coherent-scribe.js');

const Z6 = () => new Array(6).fill(0n);
// ── Z[ζ7]: BigInt 6-tuples a0+a1ζ+...+a5ζ^5, ζ^6 = −Σ_{i<6}ζ^i ────
const z6 = j => { const z = Z6(); const m = ((j % 7) + 7) % 7;
  if (m < 6) z[m] = 1n; else z.fill(-1n); return z; };
const zAdd = (x, y) => x.map((v, i) => v + y[i]);
const zNeg = x => x.map(v => -v);
const zMul = (x, y) => {
  const t = new Array(11).fill(0n);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) t[i+j] += x[i]*y[j];
  for (let k = 10; k >= 7; k--) t[k-7] += t[k];            // ζ^k = ζ^{k-7}
  return t.slice(0, 6).map(v => v - t[6]); };              // fold ζ^6
const zEq = (x, y) => x.every((v, i) => v === y[i]);
const zOrd = z => { let p = z;                             // EXACT order
  for (let k = 1; k <= 7; k++) { if (zEq(p, z6(0))) return k; p = zMul(p, z); }
  return -1; };

// ── Q(ζ21): [x0, x1] = x0 + ω·x1 over Z[ζ7] — BigInt pairs ────────
const ZZ = Object.freeze(Z6());
const QZERO = () => [Z6(), Z6()];
const qAdd = (x, y) => [zAdd(x[0], y[0]), zAdd(x[1], y[1])];
const qNeg = x => [zNeg(x[0]), zNeg(x[1])];
const qSub = (x, y) => qAdd(x, qNeg(y));
const qMul = (x, y) => [
  zAdd(zMul(x[0], y[0]), zNeg(zMul(x[1], y[1]))),
  zAdd(zAdd(zMul(x[0], y[1]), zMul(x[1], y[0])), zNeg(zMul(x[1], y[1])))];
const qEq = (x, y) => zEq(x[0], y[0]) && zEq(x[1], y[1]);
const qMag = x => x[0].reduce((s, v) => s + v*v, 0n)
                + x[1].reduce((s, v) => s + v*v, 0n);      // ≥1n iff ≠0
const qScale = (x, d) => [x[0].map(v => v*d), x[1].map(v => v*d)]; // d BigInt

// constructors: ω^u as (x0 + ω x1); ζ^j as (ζ^j + ω·0)
const W_E = u => { const m = ((u % 3) + 3) % 3;
  return m === 0 ? [z6(0), Z6()] : m === 1 ? [Z6(), z6(0)]
                                           : [zNeg(z6(0)), zNeg(z6(0))]; };
const ZETA_E = j => [z6(j), Z6()];
const deposit_E = (u, v, j) => qAdd(W_E(u), qMul(W_E(v), ZETA_E(j)));

// display only — never a predicate
const zF64 = z => { let re = 0, im = 0;
  for (let i = 0; i < 6; i++) { const a = 2*Math.PI*i/7;
    re += Number(z[i])*Math.cos(a); im += Number(z[i])*Math.sin(a); }
  return [re, im]; };
const qF64 = x => { const A = zF64(x[0]), B = zF64(x[1]);
  const w = [-0.5, Math.sqrt(3)/2];
  return [A[0] + w[0]*B[0] - w[1]*B[1], A[1] + w[0]*B[1] + w[1]*B[0]]; };

// ── record ops: Maps jointCell-key -> Q(ζ21) pair ─────────────────
const AXE = [1, 2, 4];
const dOrbits = () => {
  const seen = new Set(), orbs = [];
  for (const a of AXE) for (const b of AXE) {
    if (seen.has(a + '|' + b)) continue;
    const orb = []; let x = [a, b];
    do { orb.push([...x]); seen.add(x[0] + '|' + x[1]);
         x = [D(x[0]), D(x[1])]; }
    while (!(x[0] === a && x[1] === b));
    orbs.push(orb); }
  return orbs; };

// the corpus mint, exact: sector-P (sB=-1) = ω^tritA + ω^tritB·ζ^j;
// sector-E (sB=+1) = orbit eigenstepping by λ⁻¹ = ω²
const mintJointE = (tritA, tritB, eigTrits, lambda = 1) => {
  const cells = new Map(); let j = 0;
  for (const a of AXE) for (const b of AXE) {
    cells.set(jointCell(a, 1, b, -1), deposit_E(tritA(a, b), tritB(a, b), j)); j++; }
  const LI = W_E(-lambda);
  dOrbits().forEach((orb, i) => {
    let v = W_E(eigTrits[i]);
    orb.forEach(([a, b]) => { cells.set(jointCell(a, 1, b, 1), v);
                             v = qMul(v, LI); }); });
  return cells; };

const corrMatrixE = (joint, axes = AXE, sA = 1, sB = -1) =>
  axes.map(a => axes.map(b => joint.get(jointCell(a, sA, b, sB)) || QZERO()));

const qDet3 = m => {
  const [a, b, c] = m[0], [d, e, f] = m[1], [g, h, i] = m[2];
  return qAdd(qSub(qMul(a, qSub(qMul(e, i), qMul(f, h))),
                   qMul(b, qSub(qMul(d, i), qMul(f, g)))),
              qMul(c, qSub(qMul(d, h), qMul(e, g)))); };

// det≠0 as a DECIDABLE predicate: the exact certificate
const certifiedE = joint => qMag(qDet3(corrMatrixE(joint))) > 0n;

// evolution: jointT permutes keys only — values ride through exact
const evolveE = joint => jointT(jointT(joint, 'A'), 'B');

// eigenresidence: max qMag(ev(k) − λ·Φ(k)) over sector-E — ≡0 exact
const eigenResidE = (joint, lambda = 1) => {
  const LAM = W_E(lambda), ev = evolveE(joint); let r = 0n;
  for (const [k, v] of ev) {
    if (!k.endsWith(':1')) continue;
    const base = joint.get(k); if (!base) continue;
    const m = qMag(qSub(v, qMul(LAM, base))); if (m > r) r = m; }
  return r; };

// ζ-drift: multiply every cell by ζ^j (exact, period divides 7)
const driftE = (joint, j = 1) => {
  const z = ZETA_E(j), out = new Map();
  for (const [k, v] of joint) out.set(k, qMul(v, z));
  return out; };
const epochE = joint => driftE(evolveE(joint), 1);

// the organ's duty-split health check — decidable, no payload read
const organCheckE = (joint, lambda = 1) => ({
  eigen: eigenResidE(joint, lambda) === 0n,
  certified: certifiedE(joint) });
const recordEqE = (a, b) => a.size === b.size &&
  [...a].every(([k, v]) => b.has(k) && qEq(v, b.get(k)));

// ── the i-extension: Q(ζ21)(i) = {re + i·im}/den — aperiodic ──────
// u = (3+4i)/5 has INFINITE ORDER: (3+4i)/5 is no root of unity —
// Q(i)'s only roots are ±1,±i (its units). Denominators stay in 5^t.
const qiOf = (re, im = QZERO(), den = 1n) => ({ re, im, den });
const qiLift = x => qiOf(x);                            // Q(ζ21) → Q(ζ21,i)
const qiMul = (a, b) => qiOf(
  qSub(qMul(a.re, b.re), qMul(a.im, b.im)),
  qAdd(qMul(a.re, b.im), qMul(a.im, b.re)),
  a.den * b.den);
const qiAdd = (a, b) => qiOf(
  qAdd(qScale(a.re, b.den), qScale(b.re, a.den)),
  qAdd(qScale(a.im, b.den), qScale(b.im, a.den)), a.den * b.den);
const qiNeg = a => qiOf(qNeg(a.re), qNeg(a.im), a.den);
const qiSub = (a, b) => qiAdd(a, qiNeg(b));
const qiConj = a => qiOf(a.re, qNeg(a.im), a.den);
const qiEq = (a, b) => qEq(qSub(qScale(a.re, b.den), qScale(b.re, a.den)),
                         QZERO()) &&
                       qEq(qSub(qScale(a.im, b.den), qScale(b.im, a.den)),
                           QZERO());
const qiMag = a => qMag(a.re) + qMag(a.im);            // ≥1n iff ≠0
const U_DRIFT = () => qiOf(                            // u = (3+4i)/5
  [z6(0).map(v => v*3n), Z6()], [z6(0).map(v => v*4n), Z6()], 5n);
const qiDrift = (joint, u = U_DRIFT()) => {
  const out = new Map();
  for (const [k, v] of joint) out.set(k, qiMul(v, u));
  return out; };
const epochAE = joint => qiDrift(evolveE(joint));      // aperiodic epoch
const eigenResidAE = (joint, lambda = 1) => {
  const LAM = qiOf(W_E(lambda)), ev = evolveE(joint); let r = 0n;
  for (const [k, v] of ev) {
    if (!k.endsWith(':1')) continue;
    const base = joint.get(k); if (!base) continue;
    const m = qiMag(qiSub(v, qiMul(LAM, base))); if (m > r) r = m; }
  return r; };
const qiDet3 = m => {
  const [a,b,c] = m[0], [d,e,f] = m[1], [g,h,i] = m[2];
  return qiAdd(qiSub(qiMul(a, qiSub(qiMul(e,i), qiMul(f,h))),
                     qiMul(b, qiSub(qiMul(d,i), qiMul(f,g)))),
               qiMul(c, qiSub(qiMul(d,h), qiMul(e,g)))); };
const corrMatrixAE = (joint, axes = AXE, sA = 1, sB = -1) =>
  axes.map(a => axes.map(b => joint.get(jointCell(a, sA, b, sB)) || qiOf(QZERO())));
const certifiedAE = joint => qiMag(qiDet3(corrMatrixAE(joint))) > 0n;
const organCheckAE = (joint, lambda = 1) => ({
  eigen: eigenResidAE(joint, lambda) === 0n,
  certified: certifiedAE(joint) });

module.exports = {
  z6, zAdd, zNeg, zMul, zEq, zOrd, ZZ,
  QZERO, qAdd, qNeg, qSub, qMul, qEq, qMag, qScale, qF64,
  W_E, ZETA_E, deposit_E,
  AXE, dOrbits, mintJointE, corrMatrixE, qDet3, certifiedE,
  evolveE, eigenResidE, driftE, epochE, organCheckE, recordEqE,
  qiOf, qiLift, qiMul, qiAdd, qiNeg, qiSub, qiConj, qiEq, qiMag,
  U_DRIFT, qiDrift, epochAE, eigenResidAE, qiDet3, corrMatrixAE,
  certifiedAE, organCheckAE,
};
