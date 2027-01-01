'use strict';

// ================================================================
// THE-OMEGA-PLANE.probe.js — the gut-flag correction to NG3.
// THE-NATIVE-GENERATOR proved: no Z/3 GRADING on the discrete basis
// (exponent-2 kills homomorphisms; the scalar channel caps at ±1).
// But the algebra is a LINEAR space: span{1, e_a} ≅ C for every axis
// (e_a² = −1), and C contains ω. The stepped-over element: ω exists
// natively as an ELEMENT — and the plane it lives in is exactly the
// descent's floor+scribe pair.
//   OP1  ω is a native element — ω_a = −½+√3/2·e_a, ω_a³ = 1, all 7
//   OP2  L_ω is a native order-3 isometry — its rotation planes are
//        the Fano pencil through the axis
//   OP3  the coherent scribe IS the ω-plane — cAdd/cMul ≅ cdMul on
//        span{e_0, e_a}: the register was the subalgebra all along
//   OP4  honest: no global scalar — per-axis ω's don't commute,
//        products leak into the quaternion support
//   OP5  the descent's address space is the ω-plane — ω_a's support
//        {0,a} is the floor+scribe pair; round-trip exact
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const { cdMul, basis } = require('../core/pitfold-compress.js');
const C = require('./coherent-scribe.js');
const { W, cMul, cCompress, cDecompress, N } = C;
const close = (x, y, t = 1e-9) => x.every((v, i) => Math.abs(v - y[i]) < t);
const support = v => v.map((x, i) => Math.abs(x) > 1e-9 ? i : null).filter(x => x !== null);
const s3 = Math.sqrt(3) / 2;
const omega = a => { const v = new Array(8).fill(0); v[0] = -0.5; v[a] = s3; return v; };
const UNIT = (() => { const u = new Array(8).fill(0); u[0] = 1; return u; })();

console.log('\n══ OP1 — ω is a native ELEMENT: primitive 3rd root of unity at every axis ══');
{
  let ok = true;
  for (let a = 1; a <= 7; a++) {
    const w = omega(a), w2 = cdMul(w, w), w3 = cdMul(w2, w);
    // ω³ = 1, ω² = ω̄ (conjugate), |ω|² = 1
    const wbar = [...w]; wbar[a] = -wbar[a];
    const nrm = w.reduce((s, x) => s + x * x, 0);
    if (!close(w3, UNIT) || !close(w2, wbar) || Math.abs(nrm - 1) > 1e-9) ok = false;
  }
  console.log('   ω_a = −½ + (√3/2)e_a : ω³=1, ω²=ω̄, |ω|=1 — all 7 axes');
  check('OP1 — the 3rd roots of unity live INSIDE the octonions, one per complex subalgebra span{1,e_a}', ok);
}

console.log('\n══ OP2 — L_ω is a native order-3 isometry on the Fano pencil ══');
{
  const a = 1, w = omega(a), Lw = x => cdMul(w, x);
  let order3 = true, pencil = true;
  for (let i = 0; i <= 7; i++) {
    const b = basis(i, N);
    if (!close(Lw(Lw(Lw(b))), b)) order3 = false;
  }
  // the rotation planes: {0,a} plus the Fano lines through a — for a=1: {2,3},{4,5},{6,7}
  const planes = [[0, 1], [2, 3], [4, 5], [6, 7]];
  for (const [p, q] of planes) {
    for (const i of [p, q]) {
      const img = support(Lw(basis(i, N)));
      if (!(img.length === 2 && img.includes(p) && img.includes(q))) pencil = false;
    }
  }
  console.log(`   L_ω₁³ = I on all 8 basis elements: ${order3} · rotation planes = {0,1},{2,3},{4,5},{6,7} — the Fano pencil through axis 1: ${pencil}`);
  check('OP2 — left-multiplication by ω is an order-3 isometry whose planes are the axis\'s own Fano lines',
    order3 && pencil);
}

console.log('\n══ OP3 — the coherent scribe IS the ω-plane ══');
{
  // (a, s, amp z) ↔ element z₀·e_0 + z₁·(s·e_a): register arithmetic = subalgebra arithmetic
  let ok = true;
  const toAlg = (a, s, z) => { const v = new Array(8).fill(0); v[0] = z[0]; v[a] = s * z[1]; return v; };
  for (const a of [1, 3, 7]) for (const s of [1, -1]) {
    const z = [0.3, 0.8], w = [-0.6, 0.5];
    const zAlg = toAlg(a, s, z), wAlg = toAlg(a, s, w);
    const prodAlg = cdMul(zAlg, wAlg);                       // subalgebra product
    const prodReg = cMul(z, w);                              // register amp product
    const back = [prodAlg[0], s * prodAlg[a]];               // read back in scribe coords
    if (!close(back, prodReg)) ok = false;
  }
  console.log('   scribe {axis, sign, amp} ↔ element of span{e_0, ±e_a}: amp-multiplication = cdMul restricted to the plane');
  check('OP3 — the register\'s coherent arithmetic IS complex multiplication in the subalgebra — it was native all along', ok);
}

console.log('\n══ OP4 — honest: no global scalar — the phase is per-plane ══');
{
  const w1 = omega(1), w2 = omega(2), w3 = omega(3);
  const noncommute = !close(cdMul(w1, w2), cdMul(w2, w1));
  const prodSupp = support(cdMul(w1, w2));                   // {0,1,2,3} — the quaternion line's support
  const w1w3plane = support(cdMul(w1, w3));
  console.log(`   ω₁·ω₂ ≠ ω₂·ω₁: ${noncommute} · ω₁·ω₂ support ${JSON.stringify(prodSupp)} (leaks into ℍ) · ω₁·ω₃ support ${JSON.stringify(w1w3plane)}`);
  check('OP4 — per-axis ω\'s are noncommuting and leak into the quaternion support — NG3\'s "no global grading" stands, but as per-plane structure, not absence',
    noncommute && prodSupp.length === 4);
}

console.log('\n══ OP5 — the descent\'s address space is the ω-plane ══');
{
  // ω_a's support {0,a} is exactly the descent's floor+scribe pair.
  // the phased element (a, +1, amp ω^ρ) under the coherent descent round-trips exact.
  let ok = true;
  for (let a = 1; a <= 7; a++) for (let rho = 0; rho < 3; rho++) {
    const e = { sign: 1, index: a, rho, amp: W(rho) };
    const back = cDecompress(cCompress(e, N).scribe);
    if (back.index !== a || back.rho !== rho ||
        Math.abs(back.amp[0] - W(rho)[0]) > 1e-9) ok = false;
  }
  // and the scribe channel's (axis,sign) = the choice of plane: 14 planes, each containing ω
  console.log('   ω_a sits on the {0,a} support — the pair the descent splits into floor+scribe; phased elements round-trip through it exactly');
  check('OP5 — the channel that carries the phase is the channel the descent already writes: {0,a} = floor+scribe = the ω-plane', ok);
}

console.log('\n══ OP6 — the two order-3 natives do NOT conjugate (the ε-obstruction) ══');
{
  const { basisMul } = require('../core/pitfold-compress.js');
  const { D } = C;
  // D on vectors (label permutation) vs L_ω (algebra isometry):
  // D(L_{ω_a}(x)) ?= L_{ω_{D(a)}}(D(x)) — fails; the obstruction is ε.
  const Dv = v => { const o = new Array(8).fill(0); for (let i = 0; i < 8; i++) o[D(i)] = v[i]; return o; };
  let conjFails = 0;
  for (let a = 1; a <= 7; a++) {
    const wa = omega(a), wDa = omega(D(a));
    for (let i = 0; i <= 7; i++) {
      const x = basis(i, N);
      if (!close(Dv(cdMul(wa, x)), cdMul(wDa, Dv(x)))) conjFails++;
    }
  }
  // the obstruction measured: D flips ε on how many ordered pairs?
  let flips = 0;
  for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) if (a !== b) {
    if (basisMul(a, b, N).sign !== basisMul(D(a), D(b), N).sign) flips++;
  }
  console.log(`   conjugacy fails ${conjFails}/56 — and the obstruction is measured: D flips ε on ${flips}/42 pairs`);
  console.log('   D is a Fano-INCIDENCE automorphism but ORIENTATION-REVERSING — the label-operator and the linear-isometry live in different symmetry groups (GL(3,2) matroid vs algebra)');
  check('OP6 — D does not lift to an algebra automorphism (ε flipped on 24/42 pairs): the beat\'s two order-3 natives are genuinely different objects',
    conjFails > 0 && flips === 24);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
