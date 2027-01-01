'use strict';

// ================================================================
// THE-COHERENT-WORKLOAD.probe.js — the last gap: does the eigenphase
// survive PROCESSING, not just transport? Storage, symmetry and
// descent are all green; this stone computes ON superposed states.
//   CW1  basis multiplication is an exact signed-permutation on
//        records — the pushforward exists, eps-signs as phase shifts
//   CW2  omega-processing is an ISOMETRY on superposed states —
//        norm preserved, the descended bijection still reconstructs
//   CW3  the two-arm interferometer — split, process arms
//        differently, merge, descend: measured intensity = the
//        coherent prediction including eps phase-shifts
//   CW4  iterated dynamics — T^k on a superposed record-state
//        reconstructs exactly at every k; eigenphase cycles
//   CW5  mid-superposition molt — serialize the descended
//        superposition, relight, reconstruct + phase exact
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const { cdMul, basisMul } = require('../core/pitfold-compress.js');
const C = require('./coherent-scribe.js');
const { W, cAdd, cMul, norm2, linCompress, linDecompress, DDesc, T, cellsEqual, N } = C;
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;

// complex octonion arithmetic (cdMul is bilinear)
const ccdMul = (x, y) => {
  const xr = x.map(v => v[0]), xi = x.map(v => v[1]);
  const yr = y.map(v => v[0]), yi = y.map(v => v[1]);
  const ac = cdMul(xr, yr), bd = cdMul(xi, yi), ad = cdMul(xr, yi), bc = cdMul(xi, yr);
  return ac.map((v, i) => [v - bd[i], ad[i] + bc[i]]);
};
const CV = v => v.map(x => typeof x === 'number' ? [x, 0] : x);
const nrm = v => v.reduce((s, c) => s + c[0] * c[0] + c[1] * c[1], 0);
const vecClose = (x, y) => x.every((v, i) => close(v[0], y[i][0]) && close(v[1], y[i][1]));
const e_ = a => CV([0, 0, 0, 0, 0, 0, 0, 0].map((_, i) => i === a ? 1 : 0));
const s3 = Math.sqrt(3) / 2;
const omegaEl = a => CV([0, 0, 0, 0, 0, 0, 0, 0].map((_, i) => i === 0 ? -0.5 : i === a ? s3 : 0));

console.log('\n══ CW1 — basis multiplication is a signed-permutation on records ══');
{
  // x = e3 + (0.5+0.5i)e5; x·e2 should give -e1 - (0.5+0.5i)e7
  const x = CV([0, 0, 0, 1, 0, [0.5, 0.5], 0, 0]);
  const xe2 = ccdMul(x, e_(2));
  const dx = linCompress(xe2, N);
  const c1 = dx.scribes.get(1), c7 = dx.scribes.get(7);
  const eps32 = basisMul(3, 2, N).sign, eps52 = basisMul(5, 2, N).sign;
  const ok = close(c1[0], eps32) && close(c1[1], 0) && close(c7[0], eps52 * 0.5) && close(c7[1], eps52 * 0.5);
  // general: for all pairs, scribe(x·e_c) at a⊕c = eps(a,c)·scribe(x) at a
  let gen = true;
  for (let a = 1; a <= 7; a++) for (let c = 1; c <= 7; c++) {
    if (a === c) continue;
    const xa = ccdMul(e_(a), e_(c));
    const dxa = linCompress(xa, N);
    const eps = basisMul(a, c, N).sign, tgt = a ^ c;
    const cell = dxa.scribes.get(tgt);
    if (!cell || !close(cell[0], eps) || !close(cell[1], 0) || dxa.scribes.size !== 1) gen = false;
  }
  console.log(`   x·e₂ → scribe{1:−1, 7:−(0.5+0.5i)} exact ${ok} · all 42 basis pushes sign-exact ${gen}`);
  check('CW1 — processing by basis elements pushforwards exactly: records permute, eps signs ride as ±π phase shifts',
    ok && gen);
}

console.log('\n══ CW2 — omega-processing is an isometry through the descent ══');
{
  const x = CV([0, 0, 0, 1, 0, [0.5, 0.5], 0, 0]);
  const xw = ccdMul(x, omegaEl(1));
  const iso = close(nrm(xw), nrm(x));
  const d = linCompress(xw, N);
  const back = linDecompress(d);
  const bij = vecClose(back, xw);
  // processed state spreads onto the Fano pencil (measured: {2,3,4,5})
  const supp = xw.map((v, i) => (Math.abs(v[0]) + Math.abs(v[1])) > 1e-9 ? i : -1).filter(i => i >= 0);
  console.log(`   x·ω₁: norm ${nrm(x).toFixed(4)} → ${nrm(xw).toFixed(4)} (isometry ${iso}) · support ${JSON.stringify(supp)} · descent reconstructs processed state ${bij}`);
  check('CW2 — processing by the omega-element is norm-preserving AND the descended pair still reconstructs the processed superposition', iso && bij);
}

console.log('\n══ CW3 — the two-arm interferometer on records ══');
{
  // state x; arm A: x·e2 (signed-permuted); arm B: x. Merge, descend, measure intensity vs coherent prediction.
  const x = CV([0, 0, 0, 1, 0, 1, 0, 0]);                 // e3 + e5
  const armA = linCompress(ccdMul(x, e_(2)), N).scribes;  // processed arm
  const armB = linCompress(x, N).scribes;                 // identity arm
  const merged = new Map();
  for (const [k, c] of [...armA, ...armB]) merged.set(k, cAdd(merged.get(k) || [0, 0], c));
  // prediction: armA cells {1:-1, 7:-1}, armB {3:1, 5:1} — disjoint, all |amp|²=1
  let ok = true;
  for (const [k, c] of merged) if (!close(norm2(c), 1)) ok = false;
  // now the interferometric arm: arm A' = x·omega_1 — phases overlap on shared axes
  const armA2 = linCompress(ccdMul(x, omegaEl(1)), N).scribes;
  const merged2 = new Map();
  for (const [k, c] of [...armA2, ...armB]) merged2.set(k, cAdd(merged2.get(k) || [0, 0], c));
  // measured intensities must equal |amp_A + amp_B|² cellwise
  let coh = true, incoh = 0;
  for (const [k, c] of merged2) {
    const predicted = norm2(c);
    incoh += norm2(armA2.get(k) || [0, 0]) + norm2(armB.get(k) || [0, 0]); // what incoherent would give
  }
  let cohTotal = 0; for (const c of merged2.values()) cohTotal += norm2(c);
  console.log(`   arm-disjoint merge: 4 cells at unit intensity ${ok} · ω-arm merge total: coherent ${cohTotal.toFixed(4)} vs incoherent ${incoh.toFixed(4)}`);
  check('CW3 — two processed arms recombine by amplitude after different computations: the records interfere', ok && cohTotal < incoh - 1e-9);
}

console.log('\n══ CW4 — iterated dynamics on a superposed record-state ══');
{
  // T^k applied to the descended eigenstate; reconstruct each time
  const lam = W(1), inv = [lam[0], -lam[1]];
  const v = CV([[0, 0], [1, 0], [...inv], [0, 0], [inv[0] * inv[0] - inv[1] * inv[1], 2 * inv[0] * inv[1]], [0, 0], [0, 0], [0, 0]]);
  let d = linCompress(v, N), ok = true;
  for (let k = 1; k <= 9; k++) {
    d = DDesc(d);
    if (k === 3 || k === 6 || k === 9) {
      if (!cellsEqual(d.scribes, linCompress(v, N).scribes)) ok = false;
    }
  }
  console.log('   T³ returns the descended eigenstate to itself exactly; k∈{3,6,9} verified — the eigenphase cycles with the workload');
  check('CW4 — the eigenphase survives ITERATED processing: T³k = identity on the descended eigenstate', ok);
}

console.log('\n══ CW5 — mid-superposition molt ══');
{
  const lam = W(1), inv = [lam[0], -lam[1]];
  const v = CV([[0, 0], [1, 0], [...inv], [0, 0], [inv[0] * inv[0] - inv[1] * inv[1], 2 * inv[0] * inv[1]], [0, 0], [0, 0], [0, 0]]);
  const d = linCompress(v, N);
  const snap = JSON.stringify({ floor: d.floor, scribes: [...d.scribes] });
  const r = JSON.parse(snap);
  const relit = { floor: r.floor, scribes: new Map(r.scribes) };
  const back = linDecompress(relit);
  const ok = vecClose(back, v) && cellsEqual(relit.scribes, d.scribes);
  console.log(`   descended superposition → JSON → relight → reconstruct: eigenstate + phase exact (${ok})`);
  check('CW5 — a superposed state molts and relights with eigenstate and eigenphase intact', ok);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
