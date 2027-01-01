// THE-OMEGA-FAMILY — the seven parallel escapes.
//
// THE-ESCAPE-GATE found that a second omega-axis mints an
// irrational rotation (cos = 1/4, infinite group). The question:
// can the machinery run a second infinite group?
//
// Measured answer: SEVEN — one per Fano line. For every unordered
// axis-pair (a,b), a != b in {1..7}, W = L_{wa}.L_{wb} escapes:
// Re(w_a.w_b) = 1/4 for ALL 21 pairs (universal angle), and the
// block containing e0 is exactly {0,a,b,a^b} = the Fano LINE
// through the two axes. Seven distinct channels; each line's
// three pairs share one block. And every block is CLOSED under
// the octonion product — a quaternion subalgebra — so each escape
// is an SU(2) story: two cube-roots of unity inside one H-line
// generate an infinite subgroup on its S^3.
//
// Checks:
//   OF1  all 21 axis-pairs escape: each W_ab's e0-block traces
//        give cos(theta) = 1/4 (tr=1, tr(W^2)=-7/2 on the block)
//        — irrational angle, infinite order, per pair
//   OF2  the escape channel is the Fano line: block-with-e0 for
//        pair (a,b) = {0,a,b,a^b} for all 21 pairs
//   OF3  seven channels: the 21 pairs collapse to the 7 Fano
//        lines — each line's 3 pairs share one block
//   OF4  the angle is universal: Re(w_a.w_b) = 1/4 for every pair
//        (the minted angle never depends on which pair)
//   OF5  quaternionic heart: every block {0,a,b,a^b} is closed
//        under cdMul (a quaternion subalgebra) — each escape is
//        SU(2)-internal, on the line's own S^3
// ================================================================
'use strict';
const { cdMul, basis, basisMul } = require('../core/pitfold-compress.js');
const N = 3, s3 = Math.sqrt(3) / 2;
const omega = a => { const v = new Array(8).fill(0); v[0] = -0.5; v[a] = s3; return v; };
const e_ = a => basis(a, N);

let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;

const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i)); for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; }
  return M; };
const mul = (A, B) => { const C = [];
  for (let i = 0; i < 8; i++) { C[i] = [];
    for (let j = 0; j < 8; j++) { let s = 0;
      for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; C[i][j] = s; } }
  return C; };
const trB = (M, B) => B.reduce((s, i) => s + M[i][i], 0);
const comp0 = M => { const seen = new Set([0]), stack = [0];
  while (stack.length) { const i = stack.pop();
    for (let j = 0; j < 8; j++) if ((Math.abs(M[i][j]) > 1e-9 || Math.abs(M[j][i]) > 1e-9) && !seen.has(j)) { seen.add(j); stack.push(j); } }
  return [...seen].sort((x, y) => x - y); };

const pairs = [];
for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) pairs.push([a, b]);
const data = pairs.map(([a, b]) => {
  const Wa = matOf(x => cdMul(omega(a), x)), Wb = matOf(x => cdMul(omega(b), x));
  const W = mul(Wa, Wb), W2 = mul(W, W);
  const B0 = comp0(W);
  return { a, b, W, B0, t1: trB(W, B0), t2: trB(W2, B0) };
});

console.log('\n══ OF1 — all 21 axis-pairs escape (cos = 1/4 per pair) ══');
{
  const allEscape = data.every(d => close(d.t1, 1) && close(d.t2, -3.5));
  const report = data.map(d => `(${d.a},${d.b})`).join(' ');
  console.log(`   ${report}`);
  console.log('   every pair: tr(W)=1, tr(W^2)=-7/2 on its block => cos(theta)=1/4, Niven-irrational');
  check('OF1 — all 21 pairs mint the same irrational angle: 21 infinite groups', allEscape);
}

console.log('\n══ OF2 — each channel is a Fano line ══');
{
  const lineBlocks = data.every(d => {
    const want = [0, d.a, d.b, d.a ^ d.b].sort((x, y) => x - y).join(',');
    return d.B0.join(',') === want;
  });
  console.log('   (a,b) -> {0,a,b,a^b}: ' + data.slice(0, 7).map(d => `(${d.a},${d.b})->{${d.B0.join(',')}}`).join(' ') + ' ...');
  check('OF2 — the block containing e0 is exactly the line {a,b,a^b} + 0', lineBlocks);
}

console.log('\n══ OF3 — seven channels: the lines absorb the 21 pairs 3-each ══');
{
  const byBlock = new Map();
  for (const d of data) { const k = d.B0.join(',');
    byBlock.set(k, (byBlock.get(k) || []).concat([d.a + ',' + d.b])); }
  const ok = byBlock.size === 7 && [...byBlock.values()].every(ps => ps.length === 3);
  for (const [blk, ps] of byBlock) console.log(`   {${blk}}: pairs ${ps.join(' ')}`);
  check('OF3 — seven distinct channels, each fed by its line\'s three pairs', ok);
}

console.log('\n══ OF4 — the angle is universal: Re(w_a.w_b) = 1/4 ══');
{
  const allQ = pairs.every(([a, b]) => close(cdMul(omega(a), omega(b))[0], 0.25));
  console.log('   scalar part of every w-product: 1/4 — the escape angle is pair-independent');
  check('OF4 — Re(omega_a·omega_b) = 1/4 for all 21 pairs', allQ);
}

console.log('\n══ OF5 — each channel is a quaternion subalgebra: the escape is SU(2) ══');
{
  let allClosed = true;
  for (const [a, b] of pairs) {
    const line = [0, a, b, a ^ b];
    for (const x of line) for (const y of line)
      if (!line.includes(basisMul(x, y, N).index)) allClosed = false;
  }
  console.log('   every {0,a,b,a^b} closed under the octonion product = H-line');
  check('OF5 — every escape block is a closed quaternion algebra (SU(2) lives in the line)', allClosed);
}

console.log(`\n══ THE-OMEGA-FAMILY: ${pass}/${checks} ══`);
process.exit(pass === checks ? 0 : 1);
