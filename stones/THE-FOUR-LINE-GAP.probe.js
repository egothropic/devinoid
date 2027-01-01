// THE-FOUR-LINE-GAP — the off-7 line-gates: extension, not escape.
//
// THE-ASSOCIATOR-GATE showed the sign associator S_line is inside
// the 1296 Clifford set for the three lines through 7, and outside
// for the four lines avoiding 7. Question: does adjoining an
// outside sign-gate enlarge the lattice or break it?
//
// Measured: it EXTENDS, never escapes. Each off-7 gate doubles the
// group (1296 -> 2592, closed); all four together give the SAME
// 2592 — one Z2 extension absorbs them all. The enlarged group is
// a different 2592 from <T,L_w7,L_e7,R_e7> (S_{1,2,3} not inside).
//
// And the sign-gates' own group is the Fano's code: the seven
// line-gates generate Z2^3 of order 8 whose seven nonzero patterns
// are exactly the seven line-complements — the SIMPLEX code, the
// Hamming dual — and they multiply to +I: every point lies on
// exactly 3 lines, so each coordinate collects (+1)^3.(-1)^4 = +1.
// The associator's sign-group IS the incidence cocycle.
//
// (Meanwhile the 21 omega-defect rotations are all distinct and
// satisfy no cocycle — prod != +-I.)
//
// Checks:
//   G1  one off-7 sign gate doubles the group: 1296 -> 2592 closed
//   G2  all four off-7 gates together still give 2592 — one
//       extension absorbs all (and it is a DIFFERENT 2592 than
//       the R_e7 extension: S_{1,2,3} not inside it)
//   G3  incidence cocycle: prod of the seven sign gates = +I
//       (each point on 3 lines => (+1)^3.(-1)^4 = +1 per coord)
//   G4  the sign-gate group is the simplex code: |<S_lines>| = 8
//       and its 7 nonzero patterns are the 7 line-complements
//   G5  the 21 omega-defects are all distinct, no cocycle
//       (prod of one-per-line != +-I)
// ================================================================
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const { D } = require('./coherent-scribe.js');
const N = 3, s3 = Math.sqrt(3) / 2;
const omega = a => { const v = new Array(8).fill(0); v[0] = -0.5; v[a] = s3; return v; };
const e_ = a => basis(a, N);

let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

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
const Re7 = matOf(x => cdMul(x, e_(7)));
const S = line => { const M = I.map(r => r.slice());
  for (let i = 0; i < 8; i++) M[i][i] = line.includes(i) ? 1 : -1; return M; };
const LINES = [[0,1,2,3],[0,1,4,5],[0,1,6,7],[0,2,4,6],[0,2,5,7],[0,3,4,7],[0,3,5,6]];
const OFF7 = LINES.filter(l => !l.includes(7));
const invLq = q => { const qc = q.slice(); for (let i = 1; i < 8; i++) qc[i] = -qc[i]; return matOf(x => cdMul(qc, x)); };
const DwOf = (a, b) => { const wab = cdMul(omega(a), omega(b));
  return mul(mul(invLq(wab), matOf(x => cdMul(omega(a), x))), matOf(x => cdMul(omega(b), x))); };

const bfs = (gs, cap, md = 40) => {
  let frontier = [I], seen = new Set([key(I)]), n = 1;
  for (let d = 1; d <= md && frontier.length; d++) {
    const next = [];
    for (const M of frontier) for (const G of gs) {
      const W = mul(G, M), k = key(W);
      if (!seen.has(k)) { seen.add(k); next.push(W); n++; }
    }
    frontier = next;
    if (n > cap) return { n, done: false, depth: d, seen };
  }
  return { n, done: true, depth: md, seen };
};

console.log('\n══ G1 — one off-7 sign gate: doubles, never escapes ══');
{
  const rs = OFF7.map(l => bfs([T, Lw, Le, S(l)], 200000));
  console.log('   ' + OFF7.map((l, i) => `+S_{${l.join(',')}}: ${rs[i].n}`).join('  '));
  check('G1 — each off-7 sign gate enlarges 1296 -> 2592, all closed',
        rs.every(r => r.done && r.n === 2592));
}

console.log('\n══ G2 — all four together: still 2592 — one extension absorbs all ══');
{
  const rAll = bfs([T, Lw, Le, ...OFF7.map(S)], 300000);
  const rRe = bfs([T, Lw, Le, Re7], 300000);
  const sInRe = rRe.seen.has(key(S([0,1,2,3])));
  console.log(`   + all 4 off-7 gates: ${rAll.n} ${rAll.done ? '(closed)' : 'OPEN'} · same order as +R_e7 (${rRe.n}) but S_{1,2,3} in it: ${sInRe}`);
  check('G2 — four off-7 gates saturate at the same 2592; a distinct extension from +R_e7',
        rAll.done && rAll.n === 2592 && !sInRe);
}

console.log('\n══ G3 — the incidence cocycle: prod of seven sign gates = +I ══');
{
  let P = I.map(r => r.slice());
  for (const l of LINES) P = mul(P, S(l));
  const isI = key(P) === key(I);
  console.log('   each coord: (+1)^3 on-lines x (-1)^4 off-lines = +1 -> prod = I: ' + isI);
  check('G3 — the seven line-gates multiply to identity (Fano incidence cocycle)', isI);
}

console.log('\n══ G4 — the sign-gate group is the simplex code ══');
{
  const sg = bfs(LINES.map(S), 10000);
  const pat = M => [0,1,2,3,4,5,6,7].map(i => M[i][i] > 0 ? '+' : '-').join('');
  let fr = [I], s2 = new Set([key(I)]), pats = new Set([pat(I)]);
  while (fr.length) { const nx = [];
    for (const M of fr) for (const G of LINES.map(S)) {
      const W = mul(G, M), k = key(W);
      if (!s2.has(k)) { s2.add(k); pats.add(pat(W)); nx.push(W); } }
    fr = nx; }
  const lineComp = p => { const minus = [...p].map((c, i) => c === '-' ? i : -1).filter(i => i >= 0);
    return minus.length === 0 || LINES.some(l =>
      minus.join(',') === [0,1,2,3,4,5,6,7].filter(i => !l.includes(i)).join(',')); };
  const allLineComps = [...pats].every(lineComp);
  console.log(`   |group| = ${sg.n}, patterns = {I} u {7 line-complements}: ${allLineComps}`);
  check('G4 — <S_lines> = Z2^3 of order 8, nonzero words = the 7 line-complements (simplex code)',
        sg.n === 8 && allLineComps);
}

console.log('\n══ G5 — the rotation defects: 21 distinct, no cocycle ══');
{
  const dws = new Set();
  const dwList = [];
  for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) { const D2 = DwOf(a, b); dws.add(key(D2)); dwList.push(D2); }
  let Q = I.map(r => r.slice());
  for (const [a, b] of [[1,6],[2,5],[3,4],[1,2],[1,4],[2,4],[3,5]]) Q = mul(Q, DwOf(a, b));
  const noCocycle = key(Q) !== key(I) && key(Q) !== key(I.map(r => r.map(v => -v)));
  console.log(`   ${dws.size} distinct D_w defects · prod of one-per-line ${noCocycle ? '!= +-I (no cocycle)' : '= +-I'}`);
  check('G5 — 21 distinct omega-defects, no incidence cocycle among them', dws.size === 21 && noCocycle);
}

console.log(`\n══ THE-FOUR-LINE-GAP: ${pass}/${checks} ══`);
process.exit(pass === checks ? 0 : 1);
