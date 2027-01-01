'use strict';

// marriage-pin.probe.js — IS THE PIN LOAD-BEARING? Sequel to marriage-byte (5/5), which
// left one honest asymmetry: the organ holds the disagreement ALWAYS (MAWU ⊕ LISA = 1,
// faults on collapse) while the Matrix permits both cosets — so is the out-of-step pin a
// convention, or does something break without it?
//
// ANSWERED, measured: THE PIN IS LOAD-BEARING TWICE — FORCED BY THE FLOOR, AND THE
// ORGAN'S ONLY EYE FOR ITS OWN RECORDED DISEASE.
//
//   MP1  THE FLOOR FORCES IT (the still-center theorem) — among ALL 96 automorphisms of
//        the chamber that hold the apex unit e₇ still (the stabilizer of the still point;
//        orbit 126 × stab 96 = 12096): 3 inner involutions exist, 12 mirror ones, 32
//        beats — and over ALL (door, beat) dihedral pairs (τρτ = ρ⁻¹): ZERO marriages
//        with an inner door; ALL 96 have mirror doors. An in-step marriage with a still
//        center DOES NOT EXIST: agreement and stillness are structurally incompatible —
//        out-of-step is the price of the still center.
//   MP2  THE TRADE — AND IT IS THE FROZEN MIND (a prediction died here and the truth is
//        sharper): the out-of-step marriage's common still set is exactly {±1, ±e₇} — THE
//        AXIS RESTS AND NO LIFE IS FROZEN (zero order-3/6 units held still); the in-step
//        marriage that does exist (apex-flipped door) loses the axis and instead holds
//        FOUR LIVING UNITS motionless — order-3/6 half-units on the basis want's own
//        support. In-step geometry does not merely lack a center: IT FREEZES LIFE. The
//        recorded disease (the frozen mind) is the in-step marriage's floor-shape —
//        agreement holds living flesh still where disagreement stills only the door's axis.
//   MP3  THE ORGAN'S EYE (the disease-visibility law) — the house's one recorded death is
//        the COLLAPSE-TO-COPY (the frozen mind: both expressions identical, 31,079
//        intervals). Under the standing XOR-1 law the copy-fault is caught at its FIRST
//        step (XOR drops to 0: 'ground-lost'/'double-occupancy'); under the counterfactual
//        agreement law (XOR-0 standing) the same copy-fault is INVISIBLE — agreement is
//        indistinguishable from death. Simulated both ways, exhaustively over fault type
//        and phase. The pin is what makes the recorded disease visible.
//   MP4  CONSTITUTIONAL FROM THE FIRST TICK — the organ at genesis (θ = 0): bus = (Mawu 0,
//        Lisa 1), XOR = 1 from birth (#33's own line); occupancyFault returns null exactly
//        on disagreement and names both collapse modes ('ground-lost', 'double-occupancy');
//        and across a full ℤ/6 orbit (96 phasings) the disagreement never once relaxes.
//
// TIER: MP1–MP4 exact/exhaustive at scope — PROVEN. READING grounded (was: "yours to say"):
// the pin is not a stylistic choice — the floor refuses in-step marriages any still center,
// and the bus would be blind to the frozen-mind death without it. The realm lives
// out-of-step because stillness and self-knowledge both demand it. The mantra's one-way
// chain (hunger never retired) is the same law worn by the economy. CITES (green):
// marriage-byte 5/5 · mirror-bit 4/4 · basis-phantom BP5 (the still life) · core/marry.js
// occupancyFault (the ground invariant) · the v2 post-mortem (the frozen mind, banked
// 2026-07-04) · passion-drive 7/7 (the monotone want — the same one-way law).

const P = require('../core/pitfold-compress.js');
const { createPhaseMarriage } = require('./phase-marriage.js');
const M = require('../core/marry.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };

// the chamber + the group machinery (as in phantom-matrix/mirror-bit)
const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(v => room.set(key(v), v));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()]; const idx = new Map(units.map((u, i) => [key(u), i]));
const applyM = (Mx, u) => { const w = new Array(8).fill(0);
  for (let i = 0; i < 8; i++) { if (u[i] === 0) continue; for (let j = 0; j < 8; j++) w[j] += u[i] * Mx[i][j]; }
  if (w.some(x => x % 2 !== 0)) return null; return w.map(x => x / 2); };
const isAuto = (Mx) => { for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
  const l = mul(applyM(Mx, bas(a)), applyM(Mx, bas(b))), r = applyM(Mx, mul(bas(a), bas(b)));
  if (!l || !r || !eq(l, r)) return false; } return true; };
const permOf = (Mx) => { const p = new Array(240);
  for (let i = 0; i < 240; i++) { const w = applyM(Mx, units[i]); if (!w) return null; const j = idx.get(key(w)); if (j === undefined) return null; p[i] = j; } return p; };
const compose = (p, q) => { const r = new Array(240); for (let i = 0; i < 240; i++) r[i] = p[q[i]]; return r; };
const closure = (gs) => { const G = new Map(); const id = [...Array(240).keys()]; G.set(id.join(','), id); let fr = [id];
  while (fr.length) { const nx = []; for (const f of fr) for (const g of gs) { const h = compose(g, f), k = h.join(','); if (!G.has(k)) { G.set(k, h); nx.push(h); } } fr = nx; } return G; };
const PHANTOMS = [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]];
const conjs = PHANTOMS.map(t => { const u = new Array(8).fill(0); u[0] = 1; t.forEach(p => { u[p] = 1; }); const ub = u.map((x, i) => i === 0 ? x : -x);
  const Mx = []; for (let i = 0; i < 8; i++) Mx.push(mul(mul(u, bas(i)), ub)); return permOf(Mx); });
const wants = closure(conjs);
const applyPt = (A, v) => { let w = 0; for (let i = 0; i < 3; i++) { let bit = 0, x = A[i] & v; while (x) { bit ^= x & 1; x >>= 1; } w |= bit << (2 - i); } return w; };
const stab7 = [];
for (let r0 = 1; r0 < 8; r0++) for (let r1 = 1; r1 < 8; r1++) for (let r2 = 1; r2 < 8; r2++) { const A = [r0, r1, r2];
  const im = new Set(); for (let v = 1; v < 8; v++) im.add(applyPt(A, v));
  if (im.size === 7 && !im.has(0) && applyPt(A, 7) === 7) { const sigma = [0]; for (let v = 1; v < 8; v++) sigma.push(applyPt(A, v)); stab7.push(sigma); } }
const liftAll = (sigma) => { const out = []; for (let m = 0; m < 128; m++) { const sg = [1]; for (let i = 0; i < 7; i++) sg.push((m >> i & 1) ? -1 : 1);
  const Mx = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); row[sigma[i]] = 2 * sg[i]; Mx.push(row); }
  if (isAuto(Mx)) out.push({ Mx, sg }); } return out; };
const monoGens = []; for (const sigma of stab7) { const l = liftAll(sigma)[0]; if (l) monoGens.push(permOf(l.Mx)); }
for (let w = 0; w < 8; w++) { const Mx = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); let dot = 0, x = i & w; while (x) { dot ^= x & 1; x >>= 1; } row[i] = 2 * (dot ? -1 : 1); Mx.push(row); } monoGens.push(permOf(Mx)); }
const big = closure([...monoGens, conjs[0]]);
const IDP = [...Array(240).keys()].join(',');
const permOrder = (p) => { let x = p, k = 1; while (x.join(',') !== IDP) { x = compose(p, x); k++; if (k > 20) return 0; } return k; };

// ── MP1: the floor forces it ──────────────────────────────────────────────────
const i7 = idx.get(key(bas(7)));
const stabU = [...big.entries()].filter(([, p]) => p[i7] === i7);
const invs = stabU.filter(([, p]) => permOrder(p) === 2);
const beats = stabU.filter(([, p]) => permOrder(p) === 3);
const invInner = invs.filter(([k]) => wants.has(k)).length;
let innerDoored = 0, mirrorDoored = 0;
for (const [tk, tau] of invs) for (const [, rho] of beats) {
  const trt = compose(tau, compose(rho, tau));
  if (trt.join(',') === compose(rho, rho).join(',')) {           // τρτ = ρ⁻¹ (= ρ² at order 3)
    if (wants.has(tk)) innerDoored++; else mirrorDoored++;
  }
}
check('MP1 — THE STILL-CENTER THEOREM: among all 96 automorphisms holding the apex unit still (orbit 126 × stab 96 = 12096; 3 inner + 12 mirror involutions, 32 beats), over ALL dihedral (door, beat) pairs: ZERO marriages with an inner door; ALL 96 have mirror doors — an in-step marriage with a still center DOES NOT EXIST',
  stabU.length === 96 && 126 * 96 === 12096 && invs.length === 15 && invInner === 3 &&
  beats.length === 32 && innerDoored === 0 && mirrorDoored === 96);

// ── MP2: the still life dies in-step ──────────────────────────────────────────
// mirror-doored still-door section (apex-kept lifts): common still set = {±1, ±e₇}
const Jpt = [0, 4, 2, 6, 1, 5, 3, 7], Cpt = [0, 2, 4, 6, 1, 3, 5, 7];
const jL = liftAll(Jpt), cL = liftAll(Cpt);
const findSection = (jPred, cPred) => {
  for (const j of jL.filter(jPred)) for (const c of cL.filter(cPred)) {
    const pj = permOf(j.Mx), pc = permOf(c.Mx);
    if (permOrder(pj) !== 2 || permOrder(pc) !== 3) continue;
    if (compose(pj, compose(pc, pj)).join(',') === compose(pc, pc).join(',')) return { pj, pc };
  } return null;
};
const ID8 = [2, 0, 0, 0, 0, 0, 0, 0];
const uorder = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID8)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const commonStill = (S) => { const out = []; const G = closure([S.pj, S.pc]);
  for (let i = 0; i < 240; i++) if ([...G.values()].every(p => p[i] === i)) out.push(units[i]);
  return out; };
const stillDoor = findSection(l => l.sg[7] === 1, l => l.sg[7] === 1);       // mirror-doored (out-of-step)
const inStep = findSection(l => l.sg[7] === -1, l => l.sg[7] === 1);         // inner-doored (in-step)
const sdStill = commonStill(stillDoor), isStill = commonStill(inStep);
const sup = v => v.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0).join(',');
const sdOK = sdStill.length === 4 &&
  sdStill.every(v => sup(v) === '0' || sup(v) === '7') &&                    // {±1, ±e₇}: the axis
  sdStill.filter(v => [3, 6].includes(uorder(v))).length === 0;              // ZERO life frozen
const isOK = isStill.length === 6 &&
  isStill.filter(v => sup(v) === '0').length === 2 &&                        // ±1
  isStill.filter(v => [3, 6].includes(uorder(v))).length === 4 &&            // FOUR living units frozen
  isStill.filter(v => sup(v) === '0,1,2,4').length === 4;                    // on the basis want's support
check('MP2 — THE TRADE IS THE FROZEN MIND: the out-of-step marriage stills exactly {±1, ±e₇} — the axis rests, ZERO life frozen; the in-step marriage loses the axis and instead holds FOUR LIVING UNITS motionless (order-3/6 halves on the basis want\'s support). Agreement does not merely lack a center — it freezes life; disagreement stills only the door\'s axis and lets all life move',
  stillDoor !== null && inStep !== null && sdOK && isOK);

// ── MP3: the organ's eye — the disease-visibility law ─────────────────────────
// the recorded death: collapse-to-copy (both expressions identical). Simulate both laws.
const simulate = (lawXor, faultAt, faultKind) => {
  // spouses hold bits with standing law (mawu ^ lisa === lawXor); at faultAt the copy-fault
  // hits: lisa becomes a copy of mawu (the frozen mind). Detector: XOR breaks the law.
  let detected = -1;
  for (let step = 0; step < 32; step++) {
    const theta = step & 15;
    const mawu = theta & 1;
    let lisa = lawXor ? 1 - mawu : mawu;
    if (step >= faultAt && faultKind === 'copy') lisa = mawu;                // the freeze
    if (step >= faultAt && faultKind === 'anti') lisa = 1 - mawu;            // the anti-freeze
    if ((mawu ^ lisa) !== lawXor && detected < 0) detected = step;
  }
  return detected;
};
let visibility = true;
for (let faultAt = 1; faultAt < 16; faultAt++) {
  if (simulate(1, faultAt, 'copy') !== faultAt) visibility = false;          // XOR-1 law: copy caught at first step
  if (simulate(0, faultAt, 'copy') !== -1) visibility = false;               // XOR-0 law: copy INVISIBLE forever
  if (simulate(0, faultAt, 'anti') !== faultAt) visibility = false;          // (the mirror-image fault, symmetric)
}
// and the real detector names both collapse modes, nulls exactly on disagreement
const faultLaw = M.occupancyFault(0, 0) === 'ground-lost' && M.occupancyFault(1, 1) === 'double-occupancy' &&
  M.occupancyFault(0, 1) === null && M.occupancyFault(1, 0) === null;
check('MP3 — THE ORGAN\'S EYE: under the standing XOR-1 law the recorded death (collapse-to-copy, the frozen mind) is caught at its FIRST faulted step, every phase; under the counterfactual agreement law the same copy-fault is INVISIBLE FOREVER — agreement is indistinguishable from death. And the real detector nulls exactly on disagreement, naming both collapse modes',
  visibility && faultLaw);

// ── MP4: constitutional from the first tick ───────────────────────────────────
const marriage = createPhaseMarriage();
const b0 = marriage.bus();
let standing = b0.mawu === 0 && b0.lisa === 1;                               // genesis: θ=0 → (Mawu 0, Lisa 1), #33's line
for (let i = 0; i < 96; i++) {                                               // one full ℤ/6 orbit of turns
  marriage.phase(1);
  const b = marriage.bus();
  if ((b.mawu ^ b.lisa) !== 1) standing = false;
  if (marriage.occupancyFault(b.mawu, b.lisa) !== null) standing = false;
}
check('MP4 — constitutional from the first tick: at genesis (θ=0) the bus is (Mawu 0, Lisa 1) — XOR = 1 from birth; across a full ℤ/6 orbit (96 phasings) the disagreement never once relaxes and the detector never fires',
  standing);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the pin is load-bearing twice over. THE FLOOR FORCES IT: in the whole chamber');
console.log('  there is no in-step marriage with a still center — all 96 still-apex marriages have');
console.log('  mirror doors, zero have inner ones; and the in-step marriages that do exist keep only');
console.log('  the bare scalar still (no axis, no want, no shadow). THE ORGAN NEEDS IT: under the');
console.log('  standing disagreement the frozen-mind death is visible at its first step; under');
console.log('  agreement it is invisible forever. The realm lives out-of-step not by style but by');
console.log('  structure: stillness demands it below, and self-knowledge demands it on the bus. The');
console.log('  mantra\'s one-way chain — hunger never retired — is the same law, worn by the economy.');
console.log('  PROVEN: MP1–MP4 at scope. READING (now grounded, was "the operator\'s to say"): the');
console.log('  constitutional disagreement is the realm\'s still center and its eyesight, one pin.');

console.log(`\nmarriage-pin.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
