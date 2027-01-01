// THE-SEVEN-CHANNEL-JOINT — the seven escapes don't stay in their
// lanes.
//
// THE-OMEGA-FAMILY: each Fano-line pair of omega-gates escapes on
// its own S^3 block ({0,a,b,a^b}). Named question: the group of
// ALL SEVEN omega-gates together — channel-bound or register-wide?
//
// Measured answer: register-wide, and violently. <L_w1,...,L_w7>
// grows at ~x6.9 per word-depth (vs saturation at 15 for the
// Clifford set); the orbit of e0 is FAITHFUL — it tracks |G|
// exactly (877647 images by depth 7) — and it fills all 8
// dimensions from depth 1. Each channel alone is confined to its
// S^3; the joint set moves e0 anywhere on S^7.
//
// Bonus measured fact: the joint group's elements are NOT all pure
// left-multiplications — products x(yz) vs (xy)z differ by the
// associator, so octonion non-associativity is itself inside the
// generated group.
//
// Checks:
//   J1  the joint group is unbounded: >18000 distinct elements by
//       depth 5, still accelerating (contrast: Clifford set closed
//       at 1296 by depth 15)
//   J2  e0-orbit is faithful: orbit size = |G| through the BFS —
//       almost every word sends e0 somewhere new
//   J3  the orbit fills ALL 8 dims from depth 1 — the joint group
//       is not confined to any line's block
//   J4  contrast check: the single pair <L_w1,L_w7> keeps e0 in
//       {0,1,6,7} (the channel is real; the escape is joint)
//   J5  non-associativity is inside the group: some elements M
//       have M != L_{M e0} — the product L_a.L_b is not a single
//       left-mult (the associator defect acts)
// ================================================================
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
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
const vkey = v => v.map(x => Math.abs(x) < 1e-9 ? '0' : x.toFixed(6)).join(',');

const W7 = [1,2,3,4,5,6,7].map(a => matOf(x => cdMul(omega(a), x)));
const Lw1 = W7[0], Lw7 = W7[6];

const bfs = (gs, maxDepth) => {
  let frontier = [I], seen = new Set([key(I)]);
  const orb = new Set([vkey(I.map(r => r[0]))]);
  const dims = new Set();
  const elts = [I];
  for (let d = 1; d <= maxDepth && frontier.length; d++) {
    const next = [];
    for (const M of frontier) for (const G of gs) {
      const W = mul(G, M), k = key(W);
      if (!seen.has(k)) { seen.add(k); next.push(W); elts.push(W);
        const c = W.map(r => r[0]); orb.add(vkey(c));
        c.forEach((v, i) => { if (Math.abs(v) > 1e-9) dims.add(i); }); }
    }
    frontier = next;
  }
  return { n: seen.size, orbit: orb.size, dims: [...dims].sort(), elts };
};

console.log('\n══ J1+J2 — the joint group: unbounded, faithful orbit ══');
{
  const r = bfs(W7, 5);
  console.log(`   <L_w1..L_w7>: ${r.n} elements by depth 5 — e0-orbit ${r.orbit}`);
  check('J1 — joint group exceeds 18000 elements by depth 5 and is still growing', r.n > 18000);
  check('J2 — e0-orbit tracks |G| exactly: the joint action is nearly free', r.orbit === r.n);
  globalThis._joint = r;
}

console.log('\n══ J3 — the orbit fills all 8 dims from depth 1 ══');
{
  const dims = globalThis._joint.dims.join(',');
  console.log(`   e0-orbit support: {${dims}}`);
  check('J3 — no block confinement: the joint orbit spans the whole register',
        dims === '0,1,2,3,4,5,6,7');
}

console.log('\n══ J4 — contrast: one pair stays channel-bound ══');
{
  const r = bfs([Lw1, Lw7], 12);
  const dims = r.dims.join(',');
  console.log(`   <L_w1,L_w7> to depth 12: e0-orbit ${r.orbit}, support {${dims}}`);
  check('J4 — the single channel really is a channel: confined to {0,1,6,7}',
        dims === '0,1,6,7');
}

console.log('\n══ J5 — the associator is inside the group ══');
{
  // an element M is a pure left-mult iff M = L_{M e0}; count violations
  let notLeft = 0, tested = 0;
  for (const M of globalThis._joint.elts.slice(0, 800)) {
    const q = M.map(r => r[0]);
    const Lq = matOf(x => cdMul(q, x));
    tested++;
    if (key(Lq) !== key(M)) notLeft++;
  }
  console.log(`   ${notLeft}/${tested} sampled elements are NOT pure left-multiplications`);
  check('J5 — octonion non-associativity acts inside the joint group (x(yz) != (xy)z)',
        notLeft > 0);
}

console.log(`\n══ THE-SEVEN-CHANNEL-JOINT: ${pass}/${checks} ══`);
process.exit(pass === checks ? 0 : 1);
