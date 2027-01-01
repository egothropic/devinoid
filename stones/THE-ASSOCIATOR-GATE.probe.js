// THE-ASSOCIATOR-GATE — the defect is a gate, twice over.
//
// THE-SEVEN-CHANNEL-JOINT measured that octonion non-associativity
// acts inside the joint group (736/800 elements not pure left-
// mults). This stone names the two gate-objects the associator
// actually IS:
//
//   1. THE SIGN ASSOCIATOR (basis elements):
//      S_{a,b} = L_{ab}^{-1} . L_a . L_b  is a DIAGONAL +-1 gate —
//      +1 exactly on the pair's Fano-line block {0,a,b,a^b}, -1 on
//      the complement. The associator marks line-membership: the
//      triple (a,b,c) associates iff c is in the line's algebra.
//      7 line-gates; the three lines THROUGH 7 are already inside
//      the base Clifford group, the four avoiding 7 are not.
//
//   2. THE ROTATION ASSOCIATOR (omega elements):
//      Dw_{a,b} = L_{wa wb}^{-1} . L_wa . L_wb  is IDENTITY on the
//      line block and an isoclinic rotation on the complement with
//      cos = -1/8 — another Niven-irrational angle, infinite order.
//      It fixes exactly the subspace where association holds and
//      turns exactly where it fails — the defect made concrete.
//      And it is provably NOT a left-mult (a left-mult fixing a
//      4-dim subspace is +-I; this is neither).
//
// Checks:
//   AG1  S_{a,b} is exactly diag(+1 on {0,a,b,a^b}, -1 else) for
//        all 21 pairs — the associator IS the line-sign gate
//   AG2  the law is exact: (e_a e_b)e_c associates iff
//        c in {0,a,b,a^b} — zero mismatches over all triples
//   AG3  membership splits on the 7: the three through-7 lines'
//        sign-gates are inside <T,L_w7,L_e7>; the four others are
//        outside the 1296
//   AG4  the omega-associator: Dw = I on the line block, and on
//        the complement tr=-1/2, tr(Dw^2)=-31/8 forcing cos=-1/8 —
//        infinite order (distinct powers through 300)
//   AG5  the rotation associator is NOT a left-mult: it fixes a
//        4-dim subspace pointwise without being +-I — no single
//        L_q can express it
// ================================================================
'use strict';
const { cdMul, basis, basisMul } = require('../core/pitfold-compress.js');
const { D } = require('./coherent-scribe.js');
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
const key = M => M.map(r => r.map(x => Math.abs(x) < 1e-9 ? '0' : x.toFixed(7)).join(',')).join(';');
const I = matOf(x => x);
const T = matOf(x => { const o = new Array(8).fill(0); for (let i = 0; i < 8; i++) o[D(i)] = x[i]; return o; });
const Lw = matOf(x => cdMul(omega(7), x));
const Le = matOf(x => cdMul(e_(7), x));
const invLq = q => { const qc = q.slice(); for (let i = 1; i < 8; i++) qc[i] = -qc[i]; return matOf(x => cdMul(qc, x)); };
const trB = (M, B) => B.reduce((s, i) => s + M[i][i], 0);
const signAssoc = (a, b) => { const ab = cdMul(e_(a), e_(b));
  return mul(mul(invLq(ab), matOf(x => cdMul(e_(a), x))), matOf(x => cdMul(e_(b), x))); };
const lineOf = (a, b) => [0, a, b, a ^ b];
const pairs = [];
for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) pairs.push([a, b]);

console.log('\n══ AG1 — the associator defect IS the line-sign gate ══');
{
  let exact = true;
  for (const [a, b] of pairs) {
    const S = signAssoc(a, b), line = lineOf(a, b);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const want = i === j ? (line.includes(i) ? 1 : -1) : 0;
      if (!close(S[i][j], want, 1e-9)) exact = false;
    }
  }
  console.log('   S_{a,b} = diag(+1 on line-block, -1 on complement) for all 21 pairs');
  check('AG1 — the associator defect of a pair is exactly its Fano-line sign gate', exact);
}

console.log('\n══ AG2 — association holds iff the third point is in the line ══');
{
  let mismatches = 0;
  for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) if (b !== a)
    for (let c = 1; c <= 7; c++) if (c !== a && c !== b) {
      const lhs = cdMul(cdMul(e_(a), e_(b)), e_(c));
      const rhs = cdMul(e_(a), cdMul(e_(b), e_(c)));
      const assoc = lhs.every((v, i) => Math.abs(v - rhs[i]) < 1e-9);
      if (assoc !== lineOf(a, b).includes(c)) mismatches++;
    }
  console.log(`   all ordered triples tested: ${mismatches} exceptions to the line rule`);
  check('AG2 — (a,b,c) associates iff c in {0,a,b,a^b}: the line IS the associative locus',
        mismatches === 0);
}

console.log('\n══ AG3 — membership splits on the 7 ══');
{
  let frontier = [I], seen = new Set([key(I)]);
  for (let d = 1; d <= 30 && frontier.length; d++) {
    const next = [];
    for (const M of frontier) for (const G of [T, Lw, Le]) {
      const W = mul(G, M), k = key(W);
      if (!seen.has(k)) { seen.add(k); next.push(W); }
    }
    frontier = next;
  }
  const lines = [[1,6,7],[2,5,7],[3,4,7],[1,2,3],[1,4,5],[2,4,6],[3,5,6]];
  const has7 = l => l.includes(7);
  let ok = true;
  for (const [a, b] of [[1,6],[2,5],[3,4],[1,2],[1,4],[2,4],[3,5]]) {
    const l = [a, b, a ^ b];
    const inG = seen.has(key(signAssoc(a, b)));
    const want = has7(l);
    if (inG !== want) ok = false;
    console.log(`   S_{${l.join(',')}}: ${inG ? 'inside' : 'OUTSIDE'} <T,L_w7,L_e7> (line ${has7(l) ? 'through' : 'avoids'} 7)`);
  }
  check('AG3 — sign-gates of the three through-7 lines are in the Clifford set; the four others are not', ok);
}

console.log('\n══ AG4 — the omega-associator: identity on its line, irrational on the rest ══');
{
  let ok = true, report = [];
  for (const [a, b] of [[1,7],[1,2],[3,4]]) {
    const wab = cdMul(omega(a), omega(b));
    const Dw = mul(mul(invLq(wab), matOf(x => cdMul(omega(a), x))), matOf(x => cdMul(omega(b), x)));
    const line = lineOf(a, b), comp = [0,1,2,3,4,5,6,7].filter(i => !line.includes(i));
    const idOnLine = line.every(i => close(Dw[i][i], 1)) &&
      line.every(i => [0,1,2,3,4,5,6,7].every(j => i === j || Math.abs(Dw[i][j]) < 1e-9));
    const t = trB(Dw, comp), t2 = trB(mul(Dw, Dw), comp);
    const iso = close(t, -0.5) && close(t2, -3.875); // 4cos = -1/2 => cos = -1/8
    report.push(`(${a},${b}): id-line ${idOnLine} cos~${(t/4).toFixed(4)}`);
    if (!(idOnLine && iso)) ok = false;
  }
  // infinite-order certificate on one: distinct powers through 300
  const wab = cdMul(omega(1), omega(7));
  const Dw = mul(mul(invLq(wab), matOf(x => cdMul(omega(1), x))), matOf(x => cdMul(omega(7), x)));
  const pow = (M, k) => { let R = I.map(r => r.slice()); for (let i = 0; i < k; i++) R = mul(R, M); return R; };
  const seenP = new Set(); let rep = -1;
  for (let k = 1; k <= 300; k++) { const kk = key(pow(Dw, k)); if (seenP.has(kk)) { rep = k; break; } seenP.add(kk); }
  console.log('   ' + report.join(' · ') + ` · Dw(1,7)^k distinct thru 300: ${rep === -1}`);
  check('AG4 — omega-associator fixes its line and turns the complement at cos = -1/8 (infinite order)', ok && rep === -1);
}

console.log('\n══ AG5 — the rotation associator is not a left-mult ══');
{
  const wab = cdMul(omega(1), omega(7));
  const Dw = mul(mul(invLq(wab), matOf(x => cdMul(omega(1), x))), matOf(x => cdMul(omega(7), x)));
  // Dw fixes the {0,1,6,7} block pointwise; a left-mult L_q fixing a
  // 4-dim subspace is +-I (L_q e_i = e_i on a basis => q = 1). Dw is
  // neither I nor -I on the complement => not expressible as L_q.
  const line = [0,1,6,7], comp = [2,3,4,5];
  const idLine = line.every(i => close(Dw[i][i], 1));
  const notPlusI = !line.concat(comp).every(i => close(Dw[i][i], 1));
  const notMinusI = !line.concat(comp).every(i => close(Dw[i][i], -1));
  console.log(`   Dw|line = I: ${idLine} · Dw != +I: ${notPlusI} · Dw != -I: ${notMinusI}`);
  check('AG5 — the associator gate is genuinely new: identity on a 4-block but not +-I', idLine && notPlusI && notMinusI);
}

console.log(`\n══ THE-ASSOCIATOR-GATE: ${pass}/${checks} ══`);
process.exit(pass === checks ? 0 : 1);
