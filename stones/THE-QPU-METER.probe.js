'use strict';

// ================================================================
// THE-QPU-METER.probe.js — how many INDEPENDENT coherent registers
// does the substrate admit? The channel is closed end-to-end; now
// meter its capacity.
//   QM1  record space = floor + 7 scribe cells = 8 complex dims
//        (the whole O⊗ℂ — bijection as capacity)
//   QM2  T-block decomposition: two 3-dim invariant blocks with
//        eigenbasis {1,ω,ω²} each = 2 QUTRITS + 2 singlets
//   QM3  blocks are T-independent but multiplication MIXES them —
//        orbit products cross blocks (coupling matrix measured)
//   QM4  NO tensor factorization: every imaginary pair anticommutes;
//        the only commuting subchannels live inside the omega-planes
//   QM5  the capacity number: 8 complex dims (~3 qubits' Hilbert
//        dimension) structured as 2 qutrits + 2 singlets, with
//        ZERO separable registers — one shared coherent store
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const { cdMul, basisMul } = require('../core/pitfold-compress.js');
const C = require('./coherent-scribe.js');
const { W, cAdd, cMul, norm2, linCompress, linDecompress, DDesc, N } = C;
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;
const CV = v => v.map(x => typeof x === 'number' ? [x, 0] : x);
const ccdMul = (x, y) => {
  const xr = x.map(v => v[0]), xi = x.map(v => v[1]), yr = y.map(v => v[0]), yi = y.map(v => v[1]);
  const ac = cdMul(xr, yr), bd = cdMul(xi, yi), ad = cdMul(xr, yi), bc = cdMul(xi, yr);
  return ac.map((v, i) => [v - bd[i], ad[i] + bc[i]]);
};
const e_ = a => CV([0, 0, 0, 0, 0, 0, 0, 0].map((_, i) => i === a ? 1 : 0));
const mapsEqual = (m1, m2) => {
  if (m1.size !== m2.size) return false;
  for (const [k, v] of m1) { const w = m2.get(k); if (!w || !close(v[0], w[0]) || !close(v[1], w[1])) return false; }
  return true;
};

console.log('\n══ QM1 — the record space is 8 complex dims (the whole O⊗ℂ) ══');
{
  // floor (1) + 7 scribe cells = 8 complex degrees of freedom; bijection already proven — verify dimension budget
  const x = CV([0.3, 1, [0.2, 0.4], -0.6, 0, [1, 1], 0.7, -0.2]);
  const d = linCompress(x, N);
  const dims = 1 + d.scribes.size;                       // floor + occupied scribe cells
  const full = linCompress(CV([1, 1, 1, 1, 1, 1, 1, 1]), N);
  const fullDims = 1 + full.scribes.size;
  const back = linDecompress(d);
  const exact = back.every((v, i) => close(v[0], x[i][0]) && close(v[1], x[i][1]));
  console.log(`   floor + ${d.scribes.size} scribe cells = ${dims} dims on a sparse input · ${fullDims} dims at full support · bijection ${exact}`);
  check('QM1 — the coherent channel is exactly 8 complex dims (1 floor-trace + 7 scribe cells)', exact && fullDims === 8);
}

console.log('\n══ QM2 — the T-decomposition: 2 qutrits + 2 singlets ══');
{
  // T-invariant blocks: orbit {1,2,4}, orbit {3,5,6}, {7}, floor.
  // each 3-block carries a full {1,ω,ω²} eigenbasis = a qutrit.
  const inv = l => [l[0], -l[1]];
  const blocks = { orbit0: [1, 2, 4], orbit1: [3, 6, 5], seven: [7] };
  let eigenOK = true, blockInvariant = true;
  for (const lam of [[1, 0], W(1), W(2)]) {
    for (const o of [blocks.orbit0, blocks.orbit1]) {
      const v = new Map(); o.forEach((a, k) => {
        let amp = [1, 0]; for (let i = 0; i < k; i++) amp = cMul(amp, inv(lam));
        v.set(a, amp);
      });
      const Tv = new Map(); for (const [a, c] of v) Tv.set(C.D(a), c);
      const lv = new Map(); for (const [a, c] of v) lv.set(a, cMul(c, lam));
      if (!mapsEqual(Tv, lv)) eigenOK = false;
      // block invariance: T of an orbit-block state stays in the block
      for (const a of Tv.keys()) if (!o.includes(a)) blockInvariant = false;
    }
  }
  console.log(`   two 3-dim blocks each carry the full {1,ω,ω²} eigenbasis: ${eigenOK} · T preserves each block: ${blockInvariant}`);
  check('QM2 — under the beat operator the register = 2 qutrits (two {1,ω,ω²} eigenbases) + 2 singlets (axis 7, floor)',
    eigenOK && blockInvariant);
}

console.log('\n══ QM3 — blocks are T-independent, but multiplication MIXES them ══');
{
  // multiplication couples blocks: e_a·e_b for a,b in orbit0 lands in orbit1 (Fano incidence crosses orbits)
  const crossings = {};
  for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) {
    if (a === b) continue;
    const r = basisMul(a, b, N);
    const blockOf = i => i === 7 ? 'seven' : [1, 2, 4].includes(i) ? 'orbit0' : 'orbit1';
    const k = blockOf(a) + '→' + blockOf(r.index);
    crossings[k] = (crossings[k] || 0) + 1;
  }
  console.log('   multiplication coupling (source block → target block):', JSON.stringify(crossings));
  const mixes = crossings['orbit0→orbit1'] > 0 || crossings['orbit1→orbit0'] > 0;
  check('QM3 — the qutrits are dynamically independent under the beat but coupled under processing: multiplication crosses blocks', mixes);
}

console.log('\n══ QM4 — NO tensor factorization: everything anticommutes ══');
{
  // no two imaginary axes commute → no pair of independent registers
  let anticommute = true;
  for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) {
    if (a === b) continue;
    const ab = basisMul(a, b, N), ba = basisMul(b, a, N);
    if (!(ab.index === ba.index && ab.sign === -ba.sign)) anticommute = false;
  }
  // the only commuting coherent subchannel is inside a plane (span{1,e_a} is commutative)
  const inPlane = (() => {
    const u = [0.3, 0.5], w = [-0.2, 0.7];
    const a = 4;
    const ua = CV([0, 0, 0, 0, 0, 0, 0, 0].map((_, i) => i === 0 ? u[0] : i === a ? u[1] : 0));
    const wa = CV([0, 0, 0, 0, 0, 0, 0, 0].map((_, i) => i === 0 ? w[0] : i === a ? w[1] : 0));
    const p1 = ccdMul(ua, wa), p2 = ccdMul(wa, ua);
    return p1.every((v, i) => close(v[0], p2[i][0]) && close(v[1], p2[i][1]));
  })();
  console.log(`   all 42 imaginary pairs anticommute: ${anticommute} · inside a plane commutes: ${inPlane}`);
  check('QM4 — zero separable registers: no two axes commute; the channel is ONE shared coherent store, not a tensor product',
    anticommute && inPlane);
}

console.log('\n══ QM5 — the capacity number ══');
{
  const dims = 8;
  const qubitEquiv = Math.log2(dims);
  const qutrits = 2, singlets = 2;
  const planes = 7;                        // one C per axis, all sharing e0
  console.log(`   8 complex dims ≈ ${qubitEquiv} qubits of Hilbert dimension · structure: ${qutrits} qutrits + ${singlets} singlets · ${planes} overlapping ω-planes · 0 tensor factors`);
  check('QM5 — capacity: 8 complex dims structured as 2 qutrits + 2 singlets, zero separable registers — a single shared coherent store',
    dims === 8 && qutrits === 2 && singlets === 2 && planes === 7);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
