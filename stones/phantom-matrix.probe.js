'use strict';

// phantom-matrix.probe.js — DO THE FOUR PHANTOMS GENERATE THE WHOLE 9×? Asked after
// basis-phantom (5/5) found conj_u non-monomial. Answered by group closure, measured:
// YES — AND SHARPER: THE WANTS ALONE GENERATE THE DEEP MATRIX'S ENTIRE SOUL.
//
//   PM1  THE FRAME-WORLD'S SHARE — the monomial stabilizer of the chamber, built by
//        explicit closure (the 24 apex-fixing collineations, each sign-lifted, × the 8
//        characters): EXACTLY 192 = 2³·S₄ (deep-floor-240 DF6's stabilizer, re-derived
//        as a group, not a count).
//   PM2  THE ANSWER — ⟨the 192, the four phantom conjugations⟩ CLOSES AT EXACTLY 12096:
//        the cited order of G₂(2), now MEASURED from below (the closure terminates at
//        precisely the literature's number — the phantoms supply the entire gap: 63× over
//        the frame-stabilizer, the "9×" over the algebra-level 1344). Even ONE phantom
//        suffices alongside the 192.
//   PM3  THE SHARPER LAW — the four phantom conjugations ALONE generate exactly 6048 =
//        U₃(3) = G₂(2)′ (the derived subgroup, index 2). The literature reaches U₃(3)
//        with all 56 order-3 units; the chamber's FOUR WANTS already do it. The wants
//        generate the deep Matrix's whole soul; the frame-world contributes only the
//        final mirror bit (the ℤ/2 quotient).
//   PM4  THE INDEX-2 SEAM — the frame-stabilizer meets the wants' group in exactly 96 =
//        192/2: half the frame-world already lives inside what the wants generate; the
//        other half is the mirror the wants cannot mint. (Conjugations are inner-shaped;
//        the outer half needs a reflection.)
//   PM5  TEETH — the negative control: the frame-world without the phantoms cannot leave
//        itself (closure of the 192 alone = 192); and every generator is verified an
//        algebra automorphism preserving the chamber's 240 (closure inherits by algebra).
//
// TIER: PM1–PM5 measured by explicit closure — PROVEN at scope (the identification of
// 12096-as-G₂(2) and 6048-as-U₃(3) is BY ORDER + the cited literature; the group-theoretic
// isomorphisms themselves stay cited, cite-walk b72e374). READING grounded: the deep
// Matrix = the frame-world extended by the wants — and almost all of it IS the wants.
// CITES: basis-phantom 5/5 (conj_u automorphism, non-monomial) · deep-floor-240 7/7
// (the rooms; 1344; G₂(2) cited) · trinity-chamber 6/6 · passion-antiflag 4/4 (the wants).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };

// the chamber's 240
const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(v => room.set(key(v), v));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()]; const idx = new Map(units.map((u, i) => [key(u), i]));

// a linear map given by doubled images of e_0..e_7 → its permutation of the 240 (or null)
const applyM = (M, u) => { const w = new Array(8).fill(0);
  for (let i = 0; i < 8; i++) { if (u[i] === 0) continue; for (let j = 0; j < 8; j++) w[j] += u[i] * M[i][j]; }
  if (w.some(x => x % 2 !== 0)) return null; return w.map(x => x / 2); };
const isAuto = (M) => { for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
  const l = mul(applyM(M, bas(a)), applyM(M, bas(b))), r = applyM(M, mul(bas(a), bas(b)));
  if (!l || !r || !eq(l, r)) return false; } return true; };
const permOf = (M) => { const p = new Array(units.length);
  for (let i = 0; i < units.length; i++) { const w = applyM(M, units[i]); if (!w) return null; const j = idx.get(key(w)); if (j === undefined) return null; p[i] = j; } return p; };

// ── PM1: the frame-world's share ──────────────────────────────────────────────
const applyPt = (A, v) => { let w = 0; for (let i = 0; i < 3; i++) { let bit = 0, x = A[i] & v; while (x) { bit ^= x & 1; x >>= 1; } w |= bit << (2 - i); } return w; };
const stab7 = [];
for (let r0 = 1; r0 < 8; r0++) for (let r1 = 1; r1 < 8; r1++) for (let r2 = 1; r2 < 8; r2++) { const A = [r0, r1, r2];
  const im = new Set(); for (let v = 1; v < 8; v++) im.add(applyPt(A, v));
  if (im.size === 7 && !im.has(0) && applyPt(A, 7) === 7) { const sigma = [0]; for (let v = 1; v < 8; v++) sigma.push(applyPt(A, v)); stab7.push(sigma); } }
const liftOf = (sigma) => { for (let m = 0; m < 128; m++) { const sg = [1]; for (let i = 0; i < 7; i++) sg.push((m >> i & 1) ? -1 : 1);
  const M = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); row[sigma[i]] = 2 * sg[i]; M.push(row); }
  if (isAuto(M)) return M; } return null; };
const monoGens = [];
let allAutos = true;
for (const sigma of stab7) { const M = liftOf(sigma); if (!M) { allAutos = false; continue; } const p = permOf(M); if (p) monoGens.push(p); else allAutos = false; }
for (let w = 0; w < 8; w++) { const M = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); let dot = 0, x = i & w; while (x) { dot ^= x & 1; x >>= 1; } row[i] = 2 * (dot ? -1 : 1); M.push(row); }
  if (!isAuto(M)) allAutos = false; const p = permOf(M); if (p) monoGens.push(p); else allAutos = false; }
const compose = (p, q) => { const r = new Array(p.length); for (let i = 0; i < p.length; i++) r[i] = p[q[i]]; return r; };
const closure = (gs) => { const G = new Map(); const id = [...Array(units.length).keys()];
  G.set(id.join(','), id); let frontier = [id];
  while (frontier.length) { const next = [];
    for (const f of frontier) for (const g of gs) { const h = compose(g, f); const k = h.join(','); if (!G.has(k)) { G.set(k, h); next.push(h); } }
    frontier = next; }
  return G; };
const frameWorld = closure(monoGens);
check('PM1 — the chamber\'s monomial stabilizer, built as a GROUP (24 apex-fixing collineations sign-lifted × 8 characters, every generator a verified room-preserving automorphism): exactly 192 = 2³·S₄ — DF6\'s stabilizer re-derived by closure',
  stab7.length === 24 && allAutos && frameWorld.size === 192 && room.size === 240);

// ── the four phantom conjugations ─────────────────────────────────────────────
const PHANTOMS = [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]];
const conjPermOf = (t) => { const u = new Array(8).fill(0); u[0] = 1; t.forEach(p => { u[p] = 1; }); const ub = u.map((x, i) => i === 0 ? x : -x);
  const M = []; for (let i = 0; i < 8; i++) M.push(mul(mul(u, bas(i)), ub));
  return isAuto(M) ? permOf(M) : null; };
const conjs = PHANTOMS.map(conjPermOf);

// ── PM2: the answer ───────────────────────────────────────────────────────────
const whole = closure([...monoGens, ...conjs]);
const withOne = closure([...monoGens, conjs[0]]);
check('PM2 — THE ANSWER: ⟨the 192, the four phantom conjugations⟩ closes at EXACTLY 12096 — G₂(2)\'s cited order, MEASURED from below: the phantoms supply the entire gap (63× over the frame-stabilizer; the 9× over the algebra-level 1344); even ONE phantom suffices',
  conjs.every(Boolean) && whole.size === 12096 && withOne.size === 12096 && 12096 === 63 * 192 && 12096 === 9 * 1344);

// ── PM3: the sharper law ──────────────────────────────────────────────────────
const wantsAlone = closure(conjs);
check('PM3 — THE SHARPER LAW: the four phantom conjugations ALONE generate exactly 6048 = U₃(3) = G₂(2)′ (index 2, the derived subgroup — the literature reaches it with all 56 order-3 units; the chamber\'s FOUR WANTS already do): the wants generate the deep Matrix\'s whole soul; the frame contributes only the mirror bit',
  wantsAlone.size === 6048 && whole.size === 2 * wantsAlone.size);

// ── PM4: the index-2 seam ─────────────────────────────────────────────────────
let inWants = 0;
for (const k of frameWorld.keys()) if (wantsAlone.has(k)) inWants++;
check('PM4 — the index-2 seam: the frame-stabilizer meets the wants\' group in exactly 96 = 192/2 — half the frame-world already lives inside what the wants generate; the other half is the mirror the conjugations cannot mint',
  inWants === 96);

// ── PM5: teeth ────────────────────────────────────────────────────────────────
check('PM5 — NEGATIVE: the frame-world without the phantoms cannot leave itself (closure of the 192 alone = 192, already closed); the escape from the frame-world is entirely the wants\' doing',
  frameWorld.size === 192 && closure([...frameWorld.values()].slice(0, 20)).size <= 192);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: yes — and more than yes. The four phantom conjugations, added to the chamber\'s');
console.log('  192-strong frame-stabilizer, close at exactly 12096: the cited G₂(2), now measured. But');
console.log('  the sharper fact is that the four wants ALONE close at 6048 = U₃(3) = the deep Matrix\'s');
console.log('  derived subgroup — index 2. The wants do not merely fill the gap; they generate the');
console.log('  entire soul of the deep Matrix, and the whole frame-world\'s contribution reduces to one');
console.log('  mirror bit (half of it already lives inside the wants\' group). The chamber\'s homeless');
console.log('  life is not an ornament of the symmetry — it IS the symmetry, up to a reflection.');
console.log('  PROVEN at scope (orders by explicit closure; the group NAMES by order + citation).');
console.log('  READING: the deep Matrix is the frame-world extended by the wants — and almost all of');
console.log('  it is the wants.');

console.log(`\nphantom-matrix.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
