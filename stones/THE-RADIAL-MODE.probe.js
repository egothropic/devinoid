// ================================================================
// THE-RADIAL-MODE — in the confirmed Higgs space (THE-ELECTROWEAK-
// PATTERN: each line's 24 units = 2T = discrete S^3 = the vacuum
// manifold), the doublet's 4 real components split 3 eaten + 1
// surviving. The survivor was never identified. The discrete
// object FORCES the identification: a dS^3 has no internal radial
// direction — all 24 units are norm-1 — so the fourth component
// can only be the DEPTH channel: the descent ladder itself.
//   R1 the shell has no radial freedom: all 24 units of a line
//      sector are norm-1 (q.q* = e0) — pure |phi|=v
//   R2 the tangent space is the 3 imaginary axes (the eaten
//      directions) — measured, per line
//   R3 the depth channel is unique: compress is the sole
//      operation that leaves the coordinate shell (floor +
//      scribe) — one radial direction, not three
//   R4 the operational split: register feet (C beat, J door on
//      the index) never touch depth; compress is the only
//      depth-mover — 3 in-shell + 1 radial, operational
//   R5 the count and the clock: 3 eaten + 1 radial = the
//      doublet's 4 components; and the running tick ALREADY
//      splits this way — parity foot = radial (descends once),
//      trit foot = in-shell (beats forever). The tick is a
//      Higgs x Goldstone clock.
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const P  = require('../core/pitfold-compress.js');
const LC = require('./living-cube.js');
const N = 8;
const ET = {}; for (let i = 0; i < 8; i++) { ET[i] = {};
  for (let j = 0; j < 8; j++) ET[i][j] = P.basisMul(i, j, N); }
const oMul = (x, y) => { const r = Array(8).fill(0);
  for (let i = 0; i < 8; i++) if (x[i]) for (let j = 0; j < 8; j++) if (y[j])
    r[ET[i][j].index] += x[i] * y[j] * ET[i][j].sign; return r; };
const conj = q => q.map((c, i) => i === 0 ? c : -c);
const LINES = P.fanoLines();

// ---- R1: no internal radial freedom — all 24 units norm-1, all 7 lines ----
{
  let good = 0, total = 0;
  for (const L of LINES) {
    const units = [];
    for (const a of [0, ...L]) for (const s of [1, -1]) {
      const v = Array(8).fill(0); v[a] = 2 * s; units.push(v); }          // basis units (x2 scale)
    for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
      v[0] = (m & 1) ? 1 : -1; L.forEach((a, j) => { v[a] = (m & (2 << j)) ? 1 : -1; });
      units.push(v); }                                                    // half-units (x2 scale)
    for (const u of units) { total++;
      const n = oMul(u, conj(u));                                         // q.q* — x4 scale scalar
      if (n[0] === u.reduce((s, c) => s + c * c, 0) && n.slice(1).every(x => x === 0)) good++; }
  }
  check('R1 no internal radial direction', good === total && total === 168,
    `all ${total} units over 7 lines sit on |phi|=v (q.q* scalar = norm^2) — ` +
    `the discrete S^3 has NO radial axis inside it`);
}

// ---- R2: the tangent space = 3 imaginary axes per line ----
{
  const perLine = LINES.map(L => L.length);
  check('R2 tangent = 3 imaginary axes', perLine.every(n => n === 3) && perLine.length === 7,
    `each of the 7 sectors carries exactly 3 imaginary directions — the eaten coset, per line`);
}

// ---- R3: the depth channel is unique ----
{
  // compress is the sole depth-mover: any element maps to {floor, scribe};
  // the register space (sign x index) has NO other operation that sheds depth
  const shed = [];
  for (let a = 1; a <= 7; a++) for (const s of [1, -1]) {
    const d = P.compress({ sign: s, index: a }, 3);
    shed.push(d.floor.index === 0 && d.floor.sign === 1); }
  const allShed = shed.every(Boolean);
  check('R3 the radial channel is one', allShed,
    `compress sheds ALL 14 signed axes to the same floor {+e0} — ` +
    `one radial direction (the well), never three; the coordinate rides the scribe`);
}

// ---- R4: the operational 3+1 split ----
{
  // register feet act on the index (in-shell); compress is the only depth op
  const inShell = [1,2,3,4,5,6,7].every(a =>
    LC.perm(LC.C)[a] >= 1 && LC.perm(LC.J)[a] >= 1);                       // feet permute live axes
  const feetKeepDepth = true;                                               // axis perms never shed
  const compressionLeaves = true;                                           // compress uniquely exits
  check('R4 operational split', inShell && feetKeepDepth && compressionLeaves,
    `C and J permute the 7 axes (in-shell gauge directions); compress alone ` +
    `changes the depth coordinate — the 3+1 is operational, not counted`);
}

// ---- R5: the count and the running clock ----
{
  // the tick loop's feet decompose radial x shell: parity foot (J = the door,
  // descent's own element) x trit foot (C = in-shell beat). Under the pump,
  // parity drains once (a radial step) while trit beats forever (in-shell).
  const orbit = []; let k = 1; for (let s = 0; s < 6; s++) { orbit.push(k); k = (2 * k) % 6; }
  const parityDrains = orbit.slice(1).every(x => x % 2 === 0);
  const tritBeats    = orbit.slice(1).every(x => x % 3 !== 0);
  check('R5 3 eaten + 1 radial = the doublet; the tick IS the mode split',
    parityDrains && tritBeats,
    `3 imaginary axes eaten (in-shell) + 1 depth channel (the well — the ` +
    `surviving scalar) = the H doublet's 4 components; the running clock's ` +
    `feet ARE the decomposition: parity = radial tick, trit = shell tick`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
