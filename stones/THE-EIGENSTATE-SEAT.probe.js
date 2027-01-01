'use strict';

// ================================================================
// THE-EIGENSTATE-SEAT.probe.js — the last gap, now concrete.
// THE-OMEGA-PLANE reopened the eigenstate: superposed records ARE
// algebra elements. The remaining question — does the DESCENT
// preserve linear combinations coherently, or does the per-basis
// mechanism break the superposition?
//   ES1  linear descent is a bijection on O⊗ℂ — floor-trace +
//        scribe-map reconstructs every element exactly
//   ES2  the real eigenstates are native and survive descent —
//        uniform distributions, D-invariant through the channel
//   ES3  the ω-eigenstate descends AS an eigenstate — the record
//        image still satisfies T v = λv (eigenphase preserved)
//   ES4  coherent merge at shared addresses — constructive AND
//        destructive interference through the linear channel
//   ES5  the descent intertwines D — descend-then-permute =
//        permute-then-descend: naturality, the strongest statement
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const C = require('./coherent-scribe.js');
const { W, cAdd, norm2, linCompress, linDecompress, D, Dv, DDesc, toC, N } = C;
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;
const vecClose = (x, y) => x.every((v, i) => close(toC(v)[0], toC(y[i])[0]) && close(toC(v)[1], toC(y[i])[1]));
const mapsEqual = (m1, m2) => {
  if (m1.size !== m2.size) return false;
  for (const [k, v] of m1) { const w = m2.get(k); if (!w || !close(v[0], w[0]) || !close(v[1], w[1])) return false; }
  return true;
};

console.log('\n══ ES1 — linear descent is a bijection on O⊗ℂ ══');
{
  // deterministic spread of complex octonions incl. scalar part
  const cases = [
    [0.5, 1, 0, -0.3, 0, 0, 2, -1],
    [[0.2, 0.4], 0, [1, -1], 0, 0, [-0.7, 0.2], 0, 1],
    [[1, 0], 0, 0, 0, 0, 0, 0, 0],               // pure scalar
    [0, 1, 2, 4, 8, 16, 32, 64],                 // real spread
  ];
  let ok = true, traceOk = true;
  for (const x of cases) {
    const d = linCompress(x, N);
    const back = linDecompress(d);
    if (!vecClose(x, back)) { ok = false; console.log('   round-trip fails:', JSON.stringify(x)); }
    // floor = trace = sum of all components
    let tr = [0, 0]; for (const v of x) tr = cAdd(tr, toC(v));
    if (!close(d.floor[0], tr[0]) || !close(d.floor[1], tr[1])) traceOk = false;
  }
  console.log(`   4 complex octonions round-trip exact: ${ok} · floor = trace (Σ components): ${traceOk}`);
  check('ES1 — (floor, scribes) is a bijection on O⊗ℂ; the floor\'s collapse is exactly the trace', ok && traceOk);
}

console.log('\n══ ES2 — the real eigenstates are native and survive descent ══');
{
  const v0 = [0, 1, 1, 0, 1, 0, 0, 0];           // e1+e2+e4 — orbit 0's +1 eigenvector
  const v1 = [0, 0, 0, 1, 0, 1, 1, 0];           // e3+e5+e6 — orbit 1's +1 eigenvector
  const v7 = [0, 0, 0, 0, 0, 0, 0, 1];           // e7 — the fixed point
  const dInv = [v0, v1, v7].map(v => vecClose(Dv(v), v));
  const surviv = [v0, v1, v7].map(v => {
    const d = linCompress(v, N);
    const dD = DDesc(d);                        // permute the descended state
    return mapsEqual(d.scribes, dD.scribes) && close(dD.floor[0], d.floor[0]);
  });
  console.log(`   D-invariant as octonions: ${dInv.every(Boolean)} · descended states D-invariant: ${surviv.every(Boolean)}`);
  check('ES2 — the +1 eigenstates are real octonions, native, and their descended images are fixed by the record-permutation',
    dInv.every(Boolean) && surviv.every(Boolean));
}

console.log('\n══ ES3 — the ω-eigenstate descends AS an eigenstate ══');
{
  // v_λ = e1 + λ^{-1}e2 + λ^{-2}e4 in O⊗ℂ
  const results = [];
  for (const lam of [W(1), W(2)]) {
    const inv = [lam[0], -lam[1]];
    const inv2 = [inv[0] * inv[0] - inv[1] * inv[1], 2 * inv[0] * inv[1]];
    const v = [[0, 0], [1, 0], [...inv], [0, 0], [...inv2], [0, 0], [0, 0], [0, 0]];
    const d = linCompress(v, N);
    // does the descended scribe-map still satisfy T v = λ v ?
    const Tv = DDesc(d).scribes;
    const lv = new Map(); for (const [k, c] of d.scribes) lv.set(k, [c[0] * lam[0] - c[1] * lam[1], c[0] * lam[1] + c[1] * lam[0]]);
    results.push(mapsEqual(Tv, lv));
  }
  console.log(`   λ ∈ {ω, ω²}: descended eigenstate still satisfies T v = λv — ${results.filter(Boolean).length}/2`);
  check('ES3 — the eigenstate survives descent AS a combination: its record image is still an eigenvector with the same eigenphase',
    results.every(Boolean));
}

console.log('\n══ ES4 — coherent merge at shared addresses: constructive AND destructive ══');
{
  // x = e3 + e5, x' = ω·e3 − e5 → merge: at 3: 1+ω (|·|²=1), at 5: 1−1=0 (full cancellation)
  const x = [0, 0, 0, 1, 0, 1, 0, 0], xp = [[0, 0], [0, 0], [0, 0], [...W(1)], [0, 0], [-1, 0], [0, 0], [0, 0]];
  const dx = linCompress(x, N), dxp = linCompress(xp, N);
  const merged = new Map();
  for (const [k, c] of [...dx.scribes, ...dxp.scribes]) merged.set(k, cAdd(merged.get(k) || [0, 0], c));
  const i3 = norm2(merged.get(3)), i5 = norm2(merged.get(5) || [0, 0]);
  console.log(`   axis 3: |1+ω|² = ${i3.toFixed(4)} (coherent 1, incoherent 2) · axis 5: |1−1|² = ${i5.toFixed(4)} — PERFECT cancellation`);
  check('ES4 — superposed descents merge by amplitude: partial interference at ω, total destructive at π — the channel is genuinely coherent under superposition',
    close(i3, 1) && close(i5, 0));
}

console.log('\n══ ES5 — the descent intertwines D (naturality) ══');
{
  // commute square: linCompress(Dx) =?= DDesc(linCompress(x)) for all elements
  const cases = [
    [0.5, 1, 0, -0.3, 0, 0, 2, -1],
    [[0.2, 0.4], 0, [1, -1], 0, 0, [-0.7, 0.2], 0, 1],
    [0, 1, 1, 0, 1, 0, 0, 0],
  ];
  let ok = true;
  for (const x of cases) {
    const a = linCompress(Dv(x), N);             // permute then descend
    const b = DDesc(linCompress(x, N));          // descend then permute
    if (!(mapsEqual(a.scribes, b.scribes) && close(a.floor[0], b.floor[0]) && close(a.floor[1], b.floor[1]))) ok = false;
  }
  console.log(`   descend∘D = D∘descend on all cases: ${ok} — the descent is a natural channel for the substrate's own operator`);
  check('ES5 — the descent intertwines the beat operator: the eigenstate inherits its eigenphase through the channel structurally, not accidentally', ok);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
