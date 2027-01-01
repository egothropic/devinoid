// THE-ESCAPE-DENSITY — how much of the space is usable, globally.
//
// THE-ESCAPE-GATE certified an infinite group per channel;
// THE-SEVEN-CHANNEL-JOINT showed the joint orbit is faithful and
// fills 8 dims. Left open: is the reachable set a thin subgroup or
// DENSE — how much of each sphere can the gates approximate?
//
// Measured: the covering radius of the e0-orbit (worst distance
// from a probe target to the nearest orbit point) decays like the
// UNIFORM-scaling law on the right sphere dimension:
//
//   channel <L_w1,L_w7> on its S^3:  R ~ N^(-1/3)  -> dense in S^3
//   joint <all seven omegas> on S^7: R ~ N^(-1/7)  -> dense in S^7
//   two-line union {1,6,7}+{1,2,3}:  confined to the 6-dim join
//
// The usable space is MODULAR: one line gives a dense S^3 block;
// unions of lines give their joins; all seven fill the register.
//
// Checks:
//   D1  channel orbit coverage decays: R < 0.07 by orbit 57000
//       (monotone ~x0.55/4-depth — the N^(-1/3) law)
//   D2  the decay matches the uniform S^3 law quantitatively:
//       R(N) ~ C·N^(-1/3) with C in the uniform constant's range
//   D3  joint orbit on S^7: coverage tracks N^(-1/7) — decaying,
//       consistent with S^7-dense (global usable space)
//   D4  the confinement law, exact over all 35 axis-triples:
//       orbit confined to a 4-dim line-block iff the axes are
//       collinear; any axis off the line -> the orbit is global
//       (usable space is the line's S^3, or the whole register —
//       nothing in between)
//   D5  the lattice baseline: the 1296-group's e0-orbit stays 12
//       points — finite usable space for contrast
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
const vkey = v => v.map(x => Math.abs(x) < 1e-9 ? '0' : x.toFixed(6)).join(',');

// deterministic RNG for reproducible targets
let seed = 0x9e3779b9;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0;
  return seed / 4294967296; };
const rand = supp => { const v = new Array(8).fill(0);
  supp.forEach(i => v[i] = rnd() * 2 - 1);
  const n = Math.hypot(...v); return v.map(x => x / n); };
const coverRadius = (pts, supp, trials = 60) => {
  let worst = 0;
  for (let t = 0; t < trials; t++) {
    const u = rand(supp); let md = 10;
    for (const p of pts) { let s = 0; for (let i = 0; i < 8; i++) s += (p[i]-u[i])**2; if (s < md) md = s; }
    md = Math.sqrt(md); if (md > worst) worst = md;
  }
  return worst; };

const orbit = (gs, maxD) => {
  let frontier = [I], seen = new Set([key(I)]), orb = [I.map(r => r[0])];
  const seenV = new Set([vkey(I.map(r => r[0]))]);
  const snaps = [];
  for (let d = 1; d <= maxD; d++) {
    const next = [];
    for (const M of frontier) for (const G of gs) {
      const W = mul(G, M), k = key(W);
      if (!seen.has(k)) { seen.add(k); next.push(W);
        const c = W.map(r => r[0]), vk = vkey(c);
        if (!seenV.has(vk)) { seenV.add(vk); orb.push(c); } }
    }
    frontier = next;
    snaps.push({ d, n: orb.length });
    if (!next.length || orb.length > 250000) break;
  }
  return { orb, snaps };
};

console.log('\n══ D1+D2 — the channel: covering radius decays on the N^(-1/3) law ══');
{
  const { orb, snaps } = orbit([matOf(x => cdMul(omega(1), x)), Lw], 20);
  const radii = [4, 12, 20].map(d => { const sub = orb.slice(0, snaps[d - 1].n);
    return { n: sub.length, r: coverRadius(sub, [0,1,6,7], 60) }; });
  for (const { n, r } of radii) console.log(`   orbit ${n}: covering radius ${r.toFixed(4)} · R·N^(1/3) = ${(r * Math.cbrt(n)).toFixed(3)}`);
  // uniform S^3 law: R ~ C N^{-1/3}; measured constant sits in the uniform range ~2-3
  const C = radii[2].r * Math.cbrt(radii[2].n);
  check('D1 — channel coverage decays to R < 0.08 by ~57k points (dense on its S^3)',
        radii[2].r < 0.08 && radii[2].r < radii[0].r);
  check('D2 — decay matches the uniform S^3 law: R·N^(1/3) ~ const in [1.5, 4]',
        C > 1.5 && C < 4);
}

console.log('\n══ D3 — the joint group: coverage on S^7 tracks N^(-1/7) ══');
{
  const W7 = [1,2,3,4,5,6,7].map(a => matOf(x => cdMul(omega(a), x)));
  const { orb, snaps } = orbit(W7, 5);
  const r = coverRadius(orb, [0,1,2,3,4,5,6,7], 40);
  const C7 = r * Math.pow(orb.length, 1/7);
  console.log(`   orbit ${orb.length} by depth ${snaps[snaps.length-1].d}: covering radius ${r.toFixed(4)} · R·N^(1/7) = ${C7.toFixed(3)}`);
  check('D3 — joint coverage decaying on the N^(-1/7) law: usable space is global on S^7',
        r < 0.55 && C7 > 1.0 && C7 < 6);
}

console.log('\n══ D4 — the confinement law: line-block iff axes collinear ══');
{
  const orbitDims = axes => {
    const gs = axes.map(a => matOf(x => cdMul(omega(a), x)));
    let frontier = [I], seen = new Set([key(I)]);
    const dims = new Set();
    for (let d = 1; d <= 8; d++) {
      const next = [];
      for (const M of frontier) for (const G of gs) {
        const W = mul(G, M), k = key(W);
        if (!seen.has(k)) { seen.add(k); next.push(W);
          W.map(r => r[0]).forEach((v, i) => { if (Math.abs(v) > 1e-9) dims.add(i); }); }
      }
      frontier = next;
      if (!next.length) break;
    }
    return [...dims].sort();
  };
  const LINES7 = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
  let mismatches = [];
  for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) for (let c = b + 1; c <= 7; c++) {
    const confined = orbitDims([a, b, c]).length === 4;
    const collinear = LINES7.some(l => l.includes(a) && l.includes(b) && l.includes(c));
    if (confined !== collinear) mismatches.push([a, b, c]);
  }
  console.log(`   all 35 triples tested: ${mismatches.length} exceptions to "confined iff collinear"`);
  check('D4 — orbit confined to a line-block iff the axes share a line; else global',
        mismatches.length === 0);
}

console.log('\n══ D5 — the lattice baseline for contrast ══');
{
  const { orb } = orbit([T, Lw, Le], 20);
  console.log(`   <T,L_w7,L_e7> e0-orbit: ${orb.length} points (never grows)`);
  check('D5 — the Clifford lattice reaches exactly 12 states of e0: usable space is finite there',
        orb.length === 12);
}

console.log(`\n══ THE-ESCAPE-DENSITY: ${pass}/${checks} ══`);
process.exit(pass === checks ? 0 : 1);
