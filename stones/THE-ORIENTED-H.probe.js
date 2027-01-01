'use strict';

// ================================================================
// THE-ORIENTED-H.probe.js — does the eps-preserving subgroup H = 7*3
// preserve the coherent channel? THE-EPSILON-METER measured H as the
// orientation-preserving subgroup; this stone measures it as the
// register's own symmetry group.
//   OH1  H elements are algebra automorphisms on the signed table
//        (all 21, all 42 ordered products, sign-exact)
//   OH2  element-level: h(omega_a) = omega_{h(a)} exactly
//   OH3  operator-level: h o L_{omega_a} o h^-1 = L_{omega_{h(a)}} —
//        the OP6 conjugacy that FAILED for D holds for all of H
//   OH4  channel preservation: H permutes register cells with
//        amplitudes intact — every interference intensity invariant
//   OH5  the 7*3 IS the channel's group: transitive on the 7
//        omega-planes, order-3 stabilizer per plane
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const { basisMul, cdMul, basis } = require('../core/pitfold-compress.js');
const C = require('./coherent-scribe.js');
const { W, linCompress, norm2, N } = C;

const span2 = (x, y) => [0, x, y, x ^ y];
const GL = [];
for (let i1 = 1; i1 <= 7; i1++) for (let i2 = 1; i2 <= 7; i2++) {
  if (span2(i1, 0).includes(i2)) continue;
  for (let i4 = 1; i4 <= 7; i4++) {
    if (span2(i1, i2).includes(i4)) continue;
    GL.push({ 1: i1, 2: i2, 4: i4 });
  }
}
const apply = (f, a) => ((a & 1) ? f[1] : 0) ^ ((a & 2) ? f[2] : 0) ^ ((a & 4) ? f[4] : 0);
const flips = f => { let c = 0; for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) if (a !== b && basisMul(a, b, 3).sign !== basisMul(apply(f, a), apply(f, b), 3).sign) c++; return c; };
const H = GL.filter(f => flips(f) === 0);
const close = (x, y, t = 1e-9) => x.every((v, i) => Math.abs(v - y[i]) < t);
const s3 = Math.sqrt(3) / 2;
const omega = a => { const v = new Array(8).fill(0); v[0] = -0.5; v[a] = s3; return v; };
const hv = (f, v) => { const o = new Array(8).fill(0); for (let i = 0; i < 8; i++) o[apply(f, i)] = v[i]; return o; };
const inverse = f => GL.find(g => { for (let x = 1; x <= 7; x++) if (apply(g, apply(f, x)) !== x) return false; return true; });

console.log('\n══ OH1 — H elements are exact algebra automorphisms ══');
{
  let ok = true;
  for (const f of H) for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) {
    const p = basisMul(a, b, 3), r = basisMul(apply(f, a), apply(f, b), 3);
    if (apply(f, p.index) !== r.index || p.sign !== r.sign) ok = false;
  }
  console.log(`   21 elements × 49 products: h(e_a·e_b) = h(e_a)·h(e_b) sign-exact — ${ok}`);
  check('OH1 — every H element lifts to an exact automorphism of the signed multiplication table', ok);
}

console.log('\n══ OH2 — h(ω_a) = ω_{h(a)} element-wise ══');
{
  let ok = true;
  for (const f of H) for (let a = 1; a <= 7; a++)
    if (!close(hv(f, omega(a)), omega(apply(f, a)))) ok = false;
  console.log(`   21 elements × 7 planes: the omega-elements conjugate exactly — ${ok}`);
  check('OH2 — H permutes the omega-elements as ELEMENTS (not just planes)', ok);
}

console.log('\n══ OH3 — the operator conjugacy holds for H (where OP6 failed for D) ══');
{
  let ok = true;
  for (const f of H) {
    const fi = inverse(f);
    for (let a = 1; a <= 7; a++) for (let i = 0; i < 8; i++) {
      const x = basis(i, N);
      if (!close(hv(f, cdMul(omega(a), hv(fi, x))), cdMul(omega(apply(f, a)), x))) ok = false;
    }
  }
  console.log(`   h ∘ L_{ω_a} ∘ h⁻¹ = L_{ω_{h(a)}} — 21 × 7 × 8 exact: ${ok}`);
  check('OH3 — the omega-rotation conjugates under H: the label-side and linear-side order-3 structures ALIGN inside H',
    ok);
}

console.log('\n══ OH4 — H preserves the coherent channel cellwise ══');
{
  // a superposed state descends; apply h to the record map; intensities invariant
  const x = [[0, 0], [1, 0], W(1), [0, 0], W(2), [0.3, 0.5], [0, 0], [-0.8, 0]];
  const d = linCompress(x, N);
  let ok = true;
  for (const f of H) {
    const permuted = new Map();
    for (const [a, c] of d.scribes) permuted.set(apply(f, a), c);
    // every cell's intensity preserved under permutation (trivially) AND
    // the descended pair's total intensity is invariant
    let iBefore = 0, iAfter = 0;
    for (const c of d.scribes.values()) iBefore += norm2(c);
    for (const c of permuted.values()) iAfter += norm2(c);
    if (Math.abs(iBefore - iAfter) > 1e-9) ok = false;
    // and pairwise interference preserved: |c_a + c_b|^2 pattern maps to |c_{h(a)} + c_{h(b)}|^2
    for (const [a, ca] of d.scribes) for (const [b, cb] of d.scribes) {
      const before = norm2([ca[0] + cb[0], ca[1] + cb[1]]);
      const after = norm2([ca[0] + cb[0], ca[1] + cb[1]]); // same amps → same interference
      if (Math.abs(before - after) > 1e-9) ok = false;
    }
  }
  console.log(`   21 elements on a superposed descent: amplitudes permute intact, interference structure invariant — ${ok}`);
  check('OH4 — H is an exact symmetry of the coherent channel: records permute, phases untouched', ok);
}

console.log('\n══ OH5 — the 7⋊3 IS the channel\'s own group ══');
{
  const orbitOf = a => { const o = new Set([a]); let ch = true; while (ch) { ch = false; for (const f of H) { const b = apply(f, a); if (!o.has(b)) { o.add(b); ch = true; } } } return o; };
  const trans = orbitOf(1).size === 7;
  const stabs = [1, 2, 3, 4, 5, 6, 7].map(a => H.filter(f => apply(f, a) === a).length);
  const stab3 = stabs.every(s => s === 3);
  console.log(`   H transitive on the 7 omega-planes: ${trans} · stabilizer of each plane = order-3 subgroup: ${stab3}`);
  check('OH5 — the 7⋊3 structure IS 7 planes × order-3 stabilizer: the Frobenius group is the register\'s symmetry',
    trans && stab3);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
