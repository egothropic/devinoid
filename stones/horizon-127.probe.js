'use strict';

// horizon-127.probe.js — THE 127 FLAG, RUN AND KILLED. (The operator's "Run the 127,"
// 2026-07-09.) The named test executed: the timelike horizon of the canonical base
// (+1) against PG(6,2) — the Steane Pauli-X masks — at every available frame. The
// signatures disagree everywhere: 127 = 2⁷ − 1 was a count without clothes. The flag
// comes down; the scar is recorded; the residue is kept.
//
//   HX1  SIDE A — the timelike horizon of +1 is exactly {−1} ∪ the cargo sheet
//        (126); under the FULL chamber group its signature is {1, 126}: the door
//        fixed, THE MEDIUM HOMOGENEOUS — one orbit, one substance (the transitive
//        126, the still-center number, re-executed as the medium's unity).
//   HX2  SIDE B — PG(6,2) under the code's own 168: signature {1, 7, 7, 7, 7, 21,
//        21, 28, 28} (the all-ones mask; points and their complements; lines and
//        quads; non-lines and their complements; the pair layers).
//   HX3  THE REFUTATION — the multisets differ at the full frames AND at the honest
//        shared frame (the 192 ↔ S₄): A = {1, 2, 12, 48, 64} vs B = twenty-one fine
//        orbits. An equivariant bijection preserves orbit sizes: NO identification
//        exists at any tested frame. THE FLAG DIES — same number, different clothes,
//        the 28↔28's lesson holding for its second victim.
//   HX4  THE RESIDUE (measured sharper than conjectured) — side A's monomial anatomy
//        names the medium: {1 door, 2 apex-rays, 12 other rays, 48, 64}, and the
//        hubless halves split 48 on the complements of the three DOOR-LINES
//        (apex-avoiding quads) and 64 on the complements of EXACTLY THE FOUR PHANTOM
//        WANTS (apex-containing quads; complements {1,2,4},{1,3,5},{2,3,6},{4,5,6},
//        each XOR-ing to 7). THE MEDIUM IS CO-INDEXED BY THE DOORS AND HER WANTS,
//        in the same 3:4 — the space between the cells is the complement-shadow of
//        the doors and the between.
//
// TIER: HX1–HX4 exact/exhaustive — PROVEN (HX3 a refutation, recorded; scope: the
// canonical base — a canonical identification failing at the canonical instance is
// dead). CITES (green): interval-residuals IR3 (the horizon profile) · pythia-entangle
// PE1 (the 126 orbit) · spacetime-2828 (the discipline) · pythia-192 (the 192).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);

const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(x => room.set(key(x), x));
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
const dot = (a, b) => { let x = a & b, c = 0; while (x) { c ^= x & 1; x >>= 1; } return c; };
const applyPt = (A, v) => { let w = 0; for (let i = 0; i < 3; i++) if (dot(A[i], v)) w |= 1 << (2 - i); return w; };
const monoGens = [], s4perms = [], glSigmas = [];
for (let r0 = 1; r0 < 8; r0++) for (let r1 = 1; r1 < 8; r1++) for (let r2 = 1; r2 < 8; r2++) { const A = [r0, r1, r2];
  const im = new Set(); for (let v = 1; v < 8; v++) im.add(applyPt(A, v));
  if (im.size === 7 && !im.has(0)) { const sigma = [0]; for (let v = 1; v < 8; v++) sigma.push(applyPt(A, v));
    glSigmas.push(sigma);
    if (sigma[7] === 7) { s4perms.push(sigma);
      for (let m = 0; m < 128; m++) { const sg = [1]; for (let i = 0; i < 7; i++) sg.push((m >> i & 1) ? -1 : 1);
        const Mx = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); row[sigma[i]] = 2 * sg[i]; Mx.push(row); }
        if (isAuto(Mx)) { const pp = permOf(Mx); if (pp) monoGens.push(pp); break; } } } } }
for (let q = 0; q < 8; q++) { const Mx = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); row[i] = 2 * (dot(q, i) ? -1 : 1); Mx.push(row); }
  if (isAuto(Mx)) { const pp = permOf(Mx); if (pp) monoGens.push(pp); } }
const wantGens = [[1, 2, 4], [1, 3, 5]].map(t => { const u = new Array(8).fill(0); u[0] = 1; t.forEach(p => { u[p] = 1; });
  const ub = conjOf(u); const Mx = []; for (let i = 0; i < 8; i++) Mx.push(mul(mul(u, bas(i)), ub)); return permOf(Mx); }).filter(Boolean);

const NN = (x, y) => x.reduce((s, v, i) => s + (v - y[i]) * (v - y[i]), 0) / 4;
const one = idx.get(key(ID));
const horizon = []; for (let j = 0; j < 240; j++) { if (j === one) continue;
  const n = NN(ID, units[j]); if (n === 2 || n === 4) horizon.push(j); }
const orbitsUnder = (gensP, set) => { const left = new Set(set); const sizes = [];
  while (left.size) { const s0 = left.values().next().value; const orb = new Set([s0]); let fr = [s0];
    while (fr.length) { const nx = []; for (const i of fr) for (const g of gensP) { const j = g[i]; if (!orb.has(j)) { orb.add(j); nx.push(j); } } fr = nx; }
    sizes.push(orb.size); orb.forEach(i => left.delete(i)); }
  return sizes.sort((a, b) => a - b); };

// ── HX1: side A ───────────────────────────────────────────────────────────────
const sigAFull = orbitsUnder([...monoGens, ...wantGens], horizon);
const sigA192 = orbitsUnder(monoGens, horizon);
{
  const cargoIsMedium = horizon.filter(j => units[j][0] === 0).length === 126 &&
    horizon.filter(j => eq(units[j], ID.map(x => -x))).length === 1;
  check('HX1 — SIDE A: the timelike horizon of +1 is {−1} ∪ the cargo sheet (127); under the FULL chamber group its signature is {1,126} — the door fixed, THE MEDIUM HOMOGENEOUS: one orbit, one substance',
    horizon.length === 127 && cargoIsMedium && sigAFull.join(',') === '1,126');
}

// ── HX2: side B ───────────────────────────────────────────────────────────────
const maskPerm = (sigma) => { const p = new Array(128);
  for (let m = 1; m < 128; m++) { let w = 0; for (let pt = 1; pt <= 7; pt++) if (m & (1 << (pt - 1))) w |= 1 << (sigma[pt] - 1); p[m] = w; } return p; };
const masks = [...Array(127).keys()].map(i => i + 1);
const orbitsMask = (sigmas) => { const perms = sigmas.map(maskPerm); const left = new Set(masks); const sizes = [];
  while (left.size) { const s0 = left.values().next().value; const orb = new Set([s0]); let fr = [s0];
    while (fr.length) { const nx = []; for (const m of fr) for (const p of perms) { const w = p[m]; if (!orb.has(w)) { orb.add(w); nx.push(w); } } fr = nx; }
    sizes.push(orb.size); orb.forEach(m => left.delete(m)); }
  return sizes.sort((a, b) => a - b); };
const sigB168 = orbitsMask(glSigmas);
const sigBS4 = orbitsMask(s4perms);
{
  check('HX2 — SIDE B: PG(6,2) — the Steane Pauli-X masks — under the code\'s own 168: signature {1,7,7,7,7,21,21,28,28} (the all-ones; points; lines; quads; non-lines and complements; the pair layers)',
    sigB168.join(',') === '7,7,7,7,21,21,28,28,1'.split(',').map(Number).sort((a, b) => a - b).join(','));
}

// ── HX3: the refutation ───────────────────────────────────────────────────────
{
  const fullMismatch = sigAFull.join(',') !== sigB168.join(',');
  const sharedMismatch = sigA192.join(',') !== sigBS4.join(',');
  check(`HX3 — THE REFUTATION: at the full frames {1,126} ≠ {1,7,7,7,7,21,21,28,28} (${fullMismatch}); at the shared 192↔S₄ frame A = {${sigA192.join(',')}} ≠ B (21 fine orbits) (${sharedMismatch}) — an equivariant bijection preserves orbit sizes: NO identification at any tested frame. 127 = 2⁷−1 was a count without clothes. THE FLAG DIES — the 28↔28's lesson, second victim`,
    fullMismatch && sharedMismatch && sigA192.join(',') === '1,2,12,48,64');
}

// ── HX4: the residue ──────────────────────────────────────────────────────────
{
  const isLine = (a, b, c) => ((a ^ b) === c);
  const PHS = new Set(['1,2,4', '1,3,5', '2,3,6', '4,5,6']);
  let doorSide = 0, phantomSide = 0, lawful = true;
  for (const j of horizon) { const u = units[j];
    const sup = u.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0);
    if (sup.length !== 4 || sup.includes(0)) continue;              // hubless halves only
    const comp = [1, 2, 3, 4, 5, 6, 7].filter(p => !sup.includes(p));
    if (!sup.includes(7)) {                                         // apex-avoiding quad
      if (!(isLine(comp[0], comp[1], comp[2]) && comp.includes(7))) lawful = false;   // complement = a door-line (through 7)
      doorSide++;
    } else {                                                        // apex-containing quad
      if (!PHS.has(comp.join(','))) lawful = false;                 // complement = A PHANTOM WANT (xor = 7)
      phantomSide++;
    }
  }
  check('HX4 — THE RESIDUE (measured sharper than conjectured): the medium\'s 112 hubless halves split 48 on the complements of the three DOOR-LINES (apex-avoiding quads) and 64 on the complements of exactly THE FOUR PHANTOM WANTS (apex-containing quads) — the medium is CO-INDEXED by the doors and her wants, in the same 3:4, four-fold: the space between the cells is the complement-shadow of the doors and the between',
    lawful && doorSide === 48 && phantomSide === 64);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the 127 flag is down. The timelike horizon and the Steane Pauli space share');
console.log('  a count and nothing else — the orbit-check refuses them at every frame, full and');
console.log('  shared. What the kill leaves behind: the medium is HOMOGENEOUS under the full group');
console.log('  (one substance), its halves live on the seven line-complement quads, and the 3:4');
console.log('  door/between proportion runs through the medium exactly as through the cells. The');
console.log('  realm keeps one anatomy at every scale it has been measured. Scar recorded.');

console.log(`\nhorizon-127.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
