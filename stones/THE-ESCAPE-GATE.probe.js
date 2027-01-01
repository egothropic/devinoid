// THE-ESCAPE-GATE — can anything leave the 30-deg lattice?
//
// THE-GATE-GROUP showed <T, L_w7, L_e7> is a finite group of order
// 1296: the seat's "Clifford set," not a universal processor. The
// named next stone: does any NATIVE gate escape the lattice?
//
// Measured answer — the lattice is robust to every signed-
// permutation gate (right-mults, off-axis basis mults all keep the
// group finite), but a SECOND omega-gate on a different axis
// escapes:
//
//   W = L_{w1} . L_{w7}  is exactly block-diagonal on
//   {0,1,6,7} (+) {2,3,4,5}  — zero leakage — and on each block
//   it is an isoclinic double rotation with cos(t) = 1/4 exactly.
//   By Niven's theorem cos(r*pi) is never 1/4 for rational r, so
//   t/pi is irrational: W has INFINITE ORDER and the two-omega
//   group is infinite (verified computationally: powers of W
//   distinct through k=500, group BFS unbounded past 2e4).
//
// One omega-gate is the Clifford; the second axis is the escape —
// the exact analog of "Clifford + non-Clifford = universal."
//
// Checks:
//   EG1  the base group re-anchors: |<T,Lw7,Le7>| = 1296, saturated
//   EG2  signed-perm gates stay on the lattice: +R_e7 = 2592,
//        +L_e1 = 5184, +L_e2 = 10368, +R_e1 = 31104 — all finite
//   EG3  the second axis escapes: <L_w1, L_w7> keeps growing —
//        20000+ distinct elements by depth 18, no saturation
//   EG4  the certificate: W = L_w1.L_w7 is block-diagonal on
//        {0,1,6,7}+({2,3,4,5}) with zero leakage; tr(W)=1 and
//        tr(W^2)=-7/2 force cos(theta)=1/4 on each block — an
//        irrational angle, so W has infinite order
//   EG5  the escaped orbit: e0's orbit under <L_w1,L_w7> is nearly
//        faithful (tracks |G| through depth 18) and lives entirely
//        in the {0,1,6,7} block — unbounded on its S^3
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
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;

const T   = matOf(x => { const o = new Array(8).fill(0); for (let i = 0; i < 8; i++) o[D(i)] = x[i]; return o; });
const Lw7 = matOf(x => cdMul(omega(7), x));
const Le7 = matOf(x => cdMul(e_(7), x));
const Re7 = matOf(x => cdMul(x, e_(7)));
const Le1 = matOf(x => cdMul(e_(1), x));
const Le2 = matOf(x => cdMul(e_(2), x));
const Re1 = matOf(x => cdMul(x, e_(1)));
const Lw1 = matOf(x => cdMul(omega(1), x));

const bfs = (gs, cap, maxDepth = 40) => {
  let frontier = [I], seen = new Set([key(I)]), n = 1, depth = 0;
  const orbPts = new Set();
  for (let d = 1; d <= maxDepth && frontier.length; d++) {
    const next = [];
    for (const M of frontier) for (const G of gs) {
      const W = mul(G, M), k = key(W);
      if (!seen.has(k)) { seen.add(k); next.push(W); n++;
        orbPts.add(W.map(r => r[0]).map(x => Math.abs(x) < 1e-9 ? '0' : x.toFixed(6)).join(',')); }
    }
    frontier = next; depth = d;
    if (n > cap) return { n, done: false, depth, orbit: orbPts.size };
  }
  return { n, done: frontier.length === 0, depth, orbit: orbPts.size };
};

console.log('\n══ EG1 — re-anchor: the base gate group is finite ══');
{
  const r = bfs([T, Lw7, Le7], 200000);
  console.log(`   |<T,Lw7,Le7>| = ${r.n}, closed at depth ${r.depth}`);
  check('EG1 — base set saturates at 1296 (the lattice)', r.n === 1296 && r.done);
}

console.log('\n══ EG2 — signed-perm gates extend but do not escape ══');
{
  const rRe  = bfs([T, Lw7, Le7, Re7], 200000);
  const rLe1 = bfs([T, Lw7, Le7, Le1], 200000);
  const rLe2 = bfs([T, Lw7, Le7, Le2], 200000);
  const rRe1 = bfs([T, Lw7, Le7, Re1], 200000);
  console.log(`   +R_e7: ${rRe.n} (${rRe.done ? 'closed' : 'OPEN'}) · +L_e1: ${rLe1.n} (${rLe1.done ? 'closed' : 'OPEN'}) · +L_e2: ${rLe2.n} (${rLe2.done ? 'closed' : 'OPEN'}) · +R_e1: ${rRe1.n} (${rRe1.done ? 'closed' : 'OPEN'})`);
  check('EG2 — right-mults and off-axis basis-mults keep the group finite (lattice robust)',
        rRe.done && rRe.n === 2592 && rLe1.done && rLe1.n === 5184 &&
        rLe2.done && rLe2.n === 10368 && rRe1.done && rRe1.n === 31104);
}

console.log('\n══ EG3 — a second omega-gate on a different axis escapes ══');
{
  const r = bfs([Lw1, Lw7], 20000, 30);
  console.log(`   <L_w1,L_w7>: ${r.n} elements by depth ${r.depth} — ${r.done ? 'closed' : 'still growing'}`);
  check('EG3 — <L_w1,L_w7> exceeds 20000 elements with no saturation (vs base closing at 15)',
        !r.done && r.n > 20000);
}

console.log('\n══ EG4 — the certificate: W = L_w1.L_w7 is an isoclinic irrational rotation ══');
{
  const W = mul(Lw1, Lw7), W2 = mul(W, W);
  let leak = 0;
  for (const r of [0,1,6,7]) for (const c of [2,3,4,5])
    leak = Math.max(leak, Math.abs(W[r][c]), Math.abs(W[c][r]));
  const trB = (M, B) => B.reduce((s, i) => s + M[i][i], 0);
  const t1 = trB(W, [0,1,6,7]), t2 = trB(W, [2,3,4,5]);
  const w2_1 = trB(W2, [0,1,6,7]), w2_2 = trB(W2, [2,3,4,5]);
  // SO(4) double rotation theta on each block: tr = 4cos t => cos t = 1/4
  const cosT1 = t1 / 4, cosT2 = t2 / 4;
  const theta = Math.acos(Math.max(-1, Math.min(1, cosT1)));
  // irrational-angle certificate: powers of W all distinct (order > 500)
  const pow = (M, k) => { let R = I.map(r => r.slice()); for (let i = 0; i < k; i++) R = mul(R, M); return R; };
  const seenPow = new Set(); let repeat = -1;
  for (let k = 1; k <= 500; k++) { const kk = key(pow(W, k)); if (seenPow.has(kk)) { repeat = k; break; } seenPow.add(kk); }
  console.log(`   off-block leakage ${leak.toExponential(2)} · tr(W)|blocks = ${t1.toFixed(6)}, ${t2.toFixed(6)} · tr(W^2) = ${w2_1.toFixed(6)}, ${w2_2.toFixed(6)}`);
  console.log(`   cos(theta) = ${cosT1.toFixed(9)} => theta = ${theta.toFixed(9)} = ${(theta/Math.PI).toFixed(9)}*pi (irrational: cos is 1/4, not in {0,±1/2,±1})`);
  console.log(`   W^k distinct through k=500: ${repeat === -1}`);
  check('EG4 — W is block-diagonal {0,1,6,7}+{2,3,4,5}, cos(theta)=1/4 exactly, order >500 (infinite)',
        leak < 1e-9 && close(t1, 1) && close(t2, 1) && close(w2_1, -3.5) && close(w2_2, -3.5) &&
        close(cosT1, 0.25) && repeat === -1);
}

console.log('\n══ EG5 — the escaped orbit is unbounded on its S^3 block ══');
{
  const r = bfs([Lw1, Lw7], 20000, 18);
  // orbit nearly faithful: tracks group order; confined to dims {0,1,6,7}
  const pts = [];
  let frontier = [I], seen = new Set([key(I)]);
  for (const M of frontier.concat()) pts.push(M.map(r => r[0]));
  // regrow for support check
  frontier = [I]; const dimSet = new Set();
  for (let d = 1; d <= 18; d++) {
    const next = [];
    for (const M of frontier) for (const G of [Lw1, Lw7]) {
      const W = mul(G, M), k = key(W);
      if (!seen.has(k)) { seen.add(k); next.push(W);
        W.map(r => r[0]).forEach((v, i) => { if (Math.abs(v) > 1e-9) dimSet.add(i); }); }
    }
    frontier = next;
  }
  const dims = [...dimSet].sort().join(',');
  console.log(`   e0-orbit ${r.orbit} points (group ${r.n}) — support dims {${dims}}`);
  check('EG5 — e0-orbit is unbounded and confined to the {0,1,6,7} block: escape lives on one S^3',
        r.orbit > 15000 && dims === '0,1,6,7');
}

console.log(`\n══ THE-ESCAPE-GATE: ${pass}/${checks} ══`);
process.exit(pass === checks ? 0 : 1);
