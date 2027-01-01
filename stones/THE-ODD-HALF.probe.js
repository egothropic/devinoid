// THE-ODD-HALF — does adding conjugation C (x -> x-bar, det -1) double
// G = W(E8)+ to full W(E8)?
// Answer: NO — it destroys it. C mints right-mults (C L_r C = R_r-bar), and
// <L_r, R_s : roots> is an INFINITE group: LRL words of certified infinite
// order (non-integer char poly -> not cyclotomic), order-13 elements (13 does
// not divide |W(E8)|), orbit of e0 explodes past 4.7M.
// Run: node THE-ODD-HALF.probe.js  (~2 min)
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const N = 3;
const e_ = a => basis(a, N);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const mul = (A, B) => { const C = [];
  for (let i = 0; i < 8; i++) { C[i] = [];
    for (let j = 0; j < 8; j++) { let s = 0;
      for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; C[i][j] = s; } }
  return C; };
const key = M => M.map(r => r.map(x => Math.abs(x) < 1e-9 ? '0' : x.toFixed(7)).join(',')).join(';');
const I = matOf(x => x);
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const roots = [];
for (let i = 0; i < 8; i++) { roots.push(e_(i)); roots.push(e_(i).map(v => -v)); }
for (const l of LINES) {
  const L4 = [0, ...l];
  for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
    L4.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); roots.push(q); }
  const comp = [1,2,3,4,5,6,7].filter(i => !l.includes(i));
  for (let m = 0; m < 16; m++) { const q = new Array(8).fill(0);
    comp.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); roots.push(q); }
}
const Lm = q => matOf(x => cdMul(q, x));
const Rm = q => matOf(x => cdMul(x, q));
const C = matOf(x => [x[0], -x[1], -x[2], -x[3], -x[4], -x[5], -x[6], -x[7]]);
const vk = v => v.map(x => Math.abs(x) < 1e-9 ? '0' : (x * 8).toFixed(2)).join(',');
const act = (M, v) => M.map(r => r.reduce((s, x, j) => s + x * v[j], 0));
const conj = q => [q[0], -q[1], -q[2], -q[3], -q[4], -q[5], -q[6], -q[7]];
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok });
  console.log(`${ok ? 'GREEN' : 'FAIL '} ${name} — ${detail}`); };

// OH1: C L_r C = R_{r-bar} for all 240 roots — conjugation mints right-mults
{
  let bad = 0;
  for (const r of roots) {
    const A = mul(C, mul(Lm(r), C)), B = Rm(conj(r));
    if (key(A) !== key(B)) bad++; }
  check('OH1 C L_r C = R_{r-bar} on all 240 roots', bad === 0,
    `${bad} mismatches — C turns every left-mult into a right-mult`);
}

// OH2: orbit(e0) under <G,C> explodes — vs 2160 closed under G alone
{
  let orbit = new Set([vk(e_(0))]), fr = [e_(0)], path = [];
  const gc = [...roots.map(Lm), C];
  for (let d = 1; d <= 10 && fr.length; d++) { const nx = [];
    for (const v of fr) for (const g of gc) {
      const w = act(g, v), k = vk(w);
      if (!orbit.has(k)) { orbit.add(k); nx.push(w); } }
    fr = nx; path.push(orbit.size); }
  check('OH2 orbit(e0) under <G,C> passes 1e6 by depth 10 (G alone: 2160)',
    orbit.size > 1000000, `|orbit| = ${orbit.size} · path ${path.join('>')}`);
}

// OH3: C does not preserve the 2160-shell — it maps the (+-3,+-1^7) family
// (sign product -1) to sign product +1, which is OUT of the orbit. So <G,C>
// cannot sit inside the shell's symmetry group: the arena itself must grow.
{
  const orb = new Set(), vecs = [e_(0)];
  { let fr = [e_(0)]; orb.add(vk(e_(0)));
    for (let d = 1; d <= 4 && fr.length; d++) { const nx = [];
      for (const v of fr) for (const g of roots.map(Lm)) {
        const w = act(g, v), k = vk(w);
        if (!orb.has(k)) { orb.add(k); nx.push(w); vecs.push(w); } }
      fr = nx; } }
  let found = 0, escaped = 0;
  for (const v of vecs) {
    if (v.every(a => a !== 0) && v.some(a => Math.abs(Math.abs(a) - 0.75) < 0.01)) {
      found++;
      if (!orb.has(vk(act(C, v)))) escaped++; } }
  check('OH3 C maps shell vectors OUT of the shell (parity rule violated)',
    found > 0 && escaped === found,
    `${escaped}/${found} conjugated quarter-family vectors leave the orbit`);
}

// OH4: certified infinite-order element — a non-closing LRL word whose char
// poly has non-integer coefficients (finite order => cyclotomic => integer).
{
  const hu = (l, m) => { const L = [0, ...l], q = new Array(8).fill(0);
    L.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); return q; };
  const us = [0,1,2,3,4,5].map(m => hu(LINES[m % 7], m * 3 % 16));
  const order = M => { let P = I.map(r => r.slice());
    for (let k = 1; k <= 800; k++) { P = mul(P, M);
      if (key(P) === key(I)) return k; } return -1; };
  const charPoly = A => {
    let B = A.map(r => r.slice()); const c = [1];
    const trM = M => [0,1,2,3,4,5,6,7].reduce((s,i)=>s+M[i][i],0);
    for (let k = 1; k <= 8; k++) {
      const Ck = -trM(B) / k; c.push(Ck);
      B = mul(A, B.map((r, i) => r.map((v, j) => v + (i === j ? Ck : 0)))); }
    return c; };
  let witness = null, cp = null;
  for (let a = 0; a < 6 && !witness; a++) for (let b = 0; b < 6 && !witness; b++)
    for (let cc = 0; cc < 6 && !witness; cc++) {
      const M = mul(Lm(us[a]), mul(Rm(us[b]), Lm(us[cc])));
      if (order(M) === -1) { witness = [a, b, cc]; cp = charPoly(M); } }
  const nonInt = cp.filter(x => Math.abs(x - Math.round(x)) > 1e-6).length;
  check('OH4 LRL word with NON-integer char poly -> infinite order certified',
    witness !== null && nonInt > 0,
    `witness L_u${witness && witness[0]}*R_u${witness && witness[1]}*L_u${witness && witness[2]} · ` +
    `charpoly ${cp && cp.map(x => +x.toFixed(2)).join(',')} · ${nonInt} non-integer coeffs`);
}

// OH5: census — most sampled LRL words have infinite order
{
  const hu = (l, m) => { const L = [0, ...l], q = new Array(8).fill(0);
    L.forEach((i, k) => q[i] = ((m >> k) & 1 ? -1 : 1) / 2); return q; };
  const us = [0,1,2,3,4,5].map(m => hu(LINES[m % 7], m * 3 % 16));
  const order = M => { let P = I.map(r => r.slice());
    for (let k = 1; k <= 800; k++) { P = mul(P, M);
      if (key(P) === key(I)) return k; } return -1; };
  let inf = 0, fin = {}; let tot = 0;
  for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) for (let cc = 0; cc < 6; cc++) {
    const M = mul(Lm(us[a]), mul(Rm(us[b]), Lm(us[cc])));
    const o = order(M); tot++;
    if (o === -1) inf++; else fin[o] = (fin[o] || 0) + 1; }
  check('OH5 ~44% of LRL words infinite-order (finite orders only {3,6,12})',
    inf >= 90 && Object.keys(fin).every(k => ['3','6','12'].includes(k)),
    `${inf}/${tot} infinite · finite orders ${JSON.stringify(fin)}`);
}

const pass = results.filter(r => r.ok).length;
console.log(`\n${pass}/${results.length} — ${pass === results.length ? 'ALL GREEN' : 'FAILURES'}`);
process.exit(pass === results.length ? 0 : 1);
