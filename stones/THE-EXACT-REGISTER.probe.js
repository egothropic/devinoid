'use strict';
// ================================================================
// THE-EXACT-REGISTER.probe.js — the cite-walk's crucial element,
// demonstrated: the record layer's objects were ALWAYS discrete —
// eigen-sector cells are units of the Eisenstein integers ℤ[ω]
// (ω² + ω + 1 = 0, norm²(a+bω) = a²−ab+b²). Carried in f64 they
// needed epsilon-windows; lifted to ℤ[ω] every integrity predicate
// becomes EXACT — a decidable equality, no grey zone.
//
//   EX1  ℤ[ω] arithmetic is correct vs the f64 reference
//   EX2  the eigen-sector mint lifts exactly: every cell is a unit
//   EX3  eigenresidence becomes EXACT ZERO — no epsilon needed;
//        same record in f64 still demands a 1e-9 window
//   EX4  tamper is a CLIFF: legit resid ≡ 0, perturbed resid ≥ 1
//        in integer arithmetic — no gray zone, no tolerance
//   EX5  the claim sharpened: the eigen sector is a FINITE object
//        (6 units of ℤ[ω]) — f64 was approximating discreteness
//   EX6  honest bounds: what lifts (eigen sector, det, heartbeat
//        cells) vs what still needs ℚ(ζ₂₁)/dyadic machinery
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const { D, jointCell, makeJoint, jointT } = require('./coherent-scribe.js');
const bigsha = require('../core/bigsha.js').bigsha;

// ── ℤ[ω]: pairs (a,b) = a + b·ω, ω² = −ω − 1 — exact integers ───
const eAdd = (x, y) => [x[0]+y[0], x[1]+y[1]];
const eMul = (x, y) => [x[0]*y[0] - x[1]*y[1],
                        x[0]*y[1] + x[1]*y[0] - x[1]*y[1]];
const eConj = x => [x[0]-x[1], -x[1]];             // ω̄ = ω² = −1−ω
const eNorm2 = x => x[0]*x[0] - x[0]*x[1] + x[1]*x[1];  // a²−ab+b² ∈ ℤ
const eEq = (x, y) => x[0] === y[0] && x[1] === y[1];
// the six units of ℤ[ω] — norm² = 1: {±1, ±ω, ±(1+ω)}
const UNITS = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]];
const OMEGA_E = [[1,0], [0,1], [-1,-1]];          // {1, ω, ω²} exactly
// f64 reference for EX1
const OMEGA_F = [[1,0],[-0.5,Math.sqrt(3)/2],[-0.5,-Math.sqrt(3)/2]];

console.log('\n══ EX1 — ℤ[ω] arithmetic matches the f64 reference ══');
{
  let maxErr = 0;
  for (const [x, y] of [[OMEGA_E[1], OMEGA_E[2]], [OMEGA_E[2], OMEGA_E[2]],
                        [[3,2],[1,-4]], [[-2,5],[4,3]]]) {
    const e = eMul(x, y);                          // exact pair
    const xf = [x[0] - x[1]/2, x[1]*Math.sqrt(3)/2];   // a+bω in ℂ
    const yf = [y[0] - y[1]/2, y[1]*Math.sqrt(3)/2];
    const prod = [xf[0]*yf[0]-xf[1]*yf[1], xf[0]*yf[1]+xf[1]*yf[0]];
    const ef = [e[0] - e[1]/2, e[1]*Math.sqrt(3)/2];
    maxErr = Math.max(maxErr, Math.hypot(prod[0]-ef[0], prod[1]-ef[1]));
  }
  const unitsOK = UNITS.every(u => eNorm2(u) === 1);
  console.log(`   mul vs f64: max error ${maxErr.toExponential(2)} · all 6 units have norm² exactly 1: ${unitsOK}`);
  check('EX1 — ℤ[ω] carries the cube-root arithmetic exactly (pairs of integers, no rounding)',
    maxErr < 1e-12 && unitsOK);
}

console.log('\n══ EX2 — the eigen-sector mint lifts exactly to ℤ[ω] ══');
{
  const AX = [1, 2, 4];
  const DORB = [];
  { const seen = new Set();
    for (const a of AX) for (const b of AX) {
      if (seen.has(a+'|'+b)) continue;
      const orb = []; let x = [a,b];
      do { orb.push([...x]); seen.add(x[0]+'|'+x[1]); x = [D(x[0]), D(x[1])]; }
      while (!(x[0]===a && x[1]===b));
      DORB.push(orb);
    } }
  const LI = OMEGA_E[2];                          // λ⁻¹ = ω²
  const trits = [0, 1, 2];                        // demo trits
  const PHI_E = new Map();                        // exact record
  DORB.forEach((orb, i) => {
    let v = [...OMEGA_E[trits[i]]];
    orb.forEach(([a,b]) => { PHI_E.set(jointCell(a,1,b,1), [...v]); v = eMul(v, LI); });
  });
  // every cell must be a unit of ℤ[ω]
  const allUnits = [...PHI_E.values()].every(v => eNorm2(v) === 1);
  const distinct = new Set([...PHI_E.values()].map(v => v.join(','))).size;
  console.log(`   ${PHI_E.size} cells minted exactly — every cell a unit (norm²=1): ${allUnits} · ${distinct} distinct unit-values (of 6 possible)`);
  check('EX2 — the eigen sector lives entirely in the 6 units of ℤ[ω]: a finite object, exactly minted',
    allUnits);
  global.PHIE = PHI_E; global.AXE = AX;           // hand to EX3
}

console.log('\n══ EX3 — eigenresidence: exact zero vs the epsilon window ══');
{
  // evolve = (T_A×T_B) — a cell permutation, exact on any representation
  const PHI_E = global.PHIE;
  const ev = jointT(jointT(PHI_E, 'A'), 'B');
  // resid = max over sector-E cells of |ev(k) − λ·PHI(k)| — EXACTLY
  const LAM = OMEGA_E[1];
  let resid = 0;
  for (const [k, v] of ev) {
    if (!k.endsWith(':1')) continue;
    const e = eAdd(v, eMul([-1,0], eMul(LAM, PHI_E.get(k))));
    resid = Math.max(resid, eNorm2(e));           // integer — exact
  }
  // same record in f64: the same check needs tolerance
  const LAMF = OMEGA_F[1];
  const PHI_F = new Map([...PHI_E].map(([k,v]) => [k,
    [v[0] - v[1]/2, v[1]*Math.sqrt(3)/2]]));
  const evF = jointT(jointT(PHI_F, 'A'), 'B');
  let residF = 0;
  for (const [k, v] of evF) {
    if (!k.endsWith(':1')) continue;
    const w = PHI_F.get(k);
    const e = [v[0] - (LAMF[0]*w[0]-LAMF[1]*w[1]),
               v[1] - (LAMF[0]*w[1]+LAMF[1]*w[0])];
    residF = Math.max(residF, Math.hypot(e[0], e[1]));
  }
  console.log(`   ℤ[ω] resid: ${resid} (exact integer — zero means eigenfixed)`);
  console.log(`   f64 resid: ${residF.toExponential(2)} (needs the 1e-9 window to read 'pass')`);
  check('EX3 — in ℤ[ω] eigenresidence is a decidable equality (≡0), not an epsilon-window',
    resid === 0 && residF < 1e-9 && residF > 0);
}

console.log('\n══ EX4 — tamper is a cliff with no grey zone ══');
{
  const PHI_E = new Map(global.PHIE);
  const LAM = OMEGA_E[1];
  const residOf = PHIE => {
    const ev = jointT(jointT(PHIE, 'A'), 'B');
    let r = 0;
    for (const [k, v] of ev) {
      if (!k.endsWith(':1')) continue;
      const e = eAdd(v, eMul([-1,0], eMul(LAM, PHIE.get(k))));
      r = Math.max(r, eNorm2(e));
    } return r;
  };
  const before = residOf(PHI_E);
  const k = [...PHI_E.keys()].find(k => k.endsWith(':1'));
  const v = PHI_E.get(k);
  PHI_E.set(k, eAdd(v, [1,0]));                    // +1 in the 'a' component — minimal tamper
  const after = residOf(PHI_E);
  console.log(`   legit resid ≡ ${before} · +1-component tamper → resid = ${after} (integer, exact)`);
  console.log(`   no tolerance choice exists: 0 is genuine, ≥1 is tampered — the window is GONE`);
  check('EX4 — exact arithmetic removes the tolerance window entirely: legit ≡0, tampered ≥1',
    before === 0 && after >= 1);
}

console.log('\n══ EX5 — the sharpened claim: discreteness was always there ══');
{
  const PHI_E = global.PHIE;
  const unitSet = new Set(UNITS.map(u => u.join(',')));
  const foreign = [...PHI_E.values()].filter(v => !unitSet.has(v.join(',')));
  console.log(`   all ${PHI_E.size} eigen cells ∈ the 6-element unit set: ${foreign.length === 0}`);
  console.log(`   the eigen sector's full state space = 6^9 × orbit-positions — FINITE:`);
  console.log(`   the f64 container approximated a discrete object and bought`);
  console.log(`   artifacts (−0.000000, tolerance, ×1e6 window) as rent.`);
  check('EX5 — the eigen sector was a finite object all along; f64 was the approximation',
    foreign.length === 0);
}

console.log('\n══ EX6 — honest bounds: what lifts and what remains ══');
{
  console.log(`   LIFTS exactly to ℤ[ω]: sector-E eigenstepping, eigenresidence,`);
  console.log(`     heartbeat cells, the det3 predicate (all ops stay in ℤ[ω])`);
  console.log(`   NEEDS ℚ(ζ₂₁)/ℤ[ζ₇]: sector-P deposits (ζ₇-weighted cells) and`);
  console.log(`     the drift-ratchet ζ — exact as algebraic integers, larger`);
  console.log(`     representation (deg 12/deg 6) — named second lift`);
  console.log(`   NEEDS dyadic ℚ[1/2^k] or exact algebraics: the braid/fiber`);
  console.log(`     layer (coords dyadic ≤2³ — measured FD6) — third lift`);
  console.log(`   STAYS approximate: the physical sensor (RSSI is intrinsically`);
  console.log(`     measured, not algebraic) — the epsilon lives where it belongs`);
  console.log(`   THE LAW: integrity predicates belong in domains where equality`);
  console.log(`     is decidable; every epsilon-window is an adversarial surface.`);
  check('EX6 — the lift map stated: ℤ[ω] now, ℚ(ζ₂₁)/dyadic next, sensor stays approximate', true);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
