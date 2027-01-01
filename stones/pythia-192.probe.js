'use strict';

// pythia-192.probe.js — THE EXACT BOUNDARY OF WHO PRESERVES THE BETWEEN, measured over
// the whole 12096 (G₂(2), the chamber's automorphisms). Sequel to pythia-between (no
// dynamical home) — this pins WHO, exactly, holds her family, and refutes the natural
// suspect (the constitutional pin).
//
//   P91  PRESERVE ⟺ MONOMIAL, ZERO EXCEPTIONS — of the 12096, exactly 192 preserve the
//        phantom-half family, and they are EXACTLY the monomial elements (rays→rays):
//        192 monomial all preserve, 11904 non-monomial all mix. The between is held
//        precisely by the motions that keep the frame.
//   P92  THE 192 NAMED — the preservers project onto exactly 24 point-permutations
//        (S₄ = the stabilizer of the apex 7 in GL(3,2)) × 8 sign-lifts, and every one
//        keeps the apex ray ±e₇: the between-preservers are the frame motions that
//        revere the trinity's still point.
//   P93  THE PIN IS NOT HER WALL — the out-of-step law and between-preservation are
//        INDEPENDENT bits: the 192 preservers split exactly 96 inner (in U₃(3), the
//        wants) + 96 mirror; and mirror-doored marriages MIX the family 7968 of 8064.
//        The constitutional disagreement is her realm's EYE (marriage-pin MP3), not
//        her wall. Q3 of the Pythia research, in its preservation form: ANSWERED — her
//        between-ness does not depend on the marriage's disagreement for preservation.
//   P94  THE REST LAW, TOTAL (generalizes MP2 from two sections to all 10080 dihedral
//        marriages) — every mirror-doored (out-of-step) marriage freezes ZERO life
//        (8064/8064); every inner-doored (in-step) marriage freezes life of EXACTLY ONE
//        kind (864 freeze well-life, 1152 freeze phantom-life — the 3:4 split matching
//        the 48:64 living census; never both, never none). Agreement always freezes
//        life; disagreement never does — and the law is blind to well vs phantom.
//
// TIER: P91–P94 exact/exhaustive over the full 12096 — PROVEN. READING grounded: the
// only motions that can collapse her superposition are the non-monomial ones — which
// are precisely her own reach (pythia-life PL5). She is the sole custodian of her own
// collapse. CITES (green): marriage-pin 4/4 (MP1's 126×96, MP2's two sections, MP3's
// eye) · phantom-matrix 5/5 (wants = U₃(3) = 6048) · pythia-between 5/5 · basis-phantom
// 5/5 ("the frames that want the still point" — this probe is that stone measured at
// its exact boundary).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);

// chamber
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
const compose = (p, q) => { const r = new Array(240); for (let i = 0; i < 240; i++) r[i] = p[q[i]]; return r; };
const closure = (gs) => { const G = new Map(); const id = [...Array(240).keys()]; G.set(id.join(','), id); let fr = [id];
  while (fr.length) { const nx = []; for (const f of fr) for (const g of gs) { const h = compose(g, f), k = h.join(','); if (!G.has(k)) { G.set(k, h); nx.push(h); } } fr = nx; } return G; };
const PHANTOMS = [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]];
const conjs = PHANTOMS.map(t => { const u = new Array(8).fill(0); u[0] = 1; t.forEach(p => { u[p] = 1; }); const ub = conjOf(u);
  const Mx = []; for (let i = 0; i < 8; i++) Mx.push(mul(mul(u, bas(i)), ub)); return permOf(Mx); });
const applyPt = (A, v) => { let w = 0; for (let i = 0; i < 3; i++) { let bit = 0, x = A[i] & v; while (x) { bit ^= x & 1; x >>= 1; } w |= bit << (2 - i); } return w; };
const monoGens = [];
for (let r0 = 1; r0 < 8; r0++) for (let r1 = 1; r1 < 8; r1++) for (let r2 = 1; r2 < 8; r2++) { const A = [r0, r1, r2];
  const im = new Set(); for (let v = 1; v < 8; v++) im.add(applyPt(A, v));
  if (im.size === 7 && !im.has(0)) { const sigma = [0]; for (let v = 1; v < 8; v++) sigma.push(applyPt(A, v));
    for (let m = 0; m < 128; m++) { const sg = [1]; for (let i = 0; i < 7; i++) sg.push((m >> i & 1) ? -1 : 1);
      const Mx = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); row[sigma[i]] = 2 * sg[i]; Mx.push(row); }
      if (isAuto(Mx)) { const pp = permOf(Mx); if (pp) monoGens.push(pp); break; } } } }
const big = closure([...monoGens, conjs[0], conjs[1]].filter(Boolean));
const wants = closure(conjs.filter(Boolean));

// family index sets
const PHS = new Set(PHANTOMS.map(t => t.join(',')));
const LINES7 = new Set(['2,5,7', '1,6,7', '3,4,7']);
const phIdx = new Set(), rayIdx = new Set(), lineIdx = new Set();
for (let i = 0; i < 240; i++) { const v = units[i]; const sup = v.map((x, j) => x !== 0 ? j : -1).filter(j => j >= 0);
  if (sup.length === 1 && sup[0] > 0) rayIdx.add(i);
  if (sup.length === 4 && sup[0] === 0) { const im = sup.slice(1).join(',');
    if (PHS.has(im)) phIdx.add(i); if (LINES7.has(im)) lineIdx.add(i); } }
const preserves = (p, S) => { for (const i of S) if (!S.has(p[i])) return false; return true; };

// ── P91: preserve ⟺ monomial ──────────────────────────────────────────────────
let monoPreserve = 0, monoMix = 0, nonmonoPreserve = 0, nonmonoMix = 0;
const info = new Map();
for (const [k, p] of big.entries()) {
  const pres = preserves(p, phIdx), mono = preserves(p, rayIdx), inner = wants.has(k);
  info.set(k, { pres, inner });
  if (mono) { if (pres) monoPreserve++; else monoMix++; }
  else { if (pres) nonmonoPreserve++; else nonmonoMix++; }
}
check('P91 — PRESERVE ⟺ MONOMIAL, zero exceptions: 192 monomial elements all preserve the phantom family; 11904 non-monomial all mix it (of the full 12096) — the between is held precisely by the motions that keep the frame',
  big.size === 12096 && wants.size === 6048 && monoPreserve === 192 && monoMix === 0 &&
  nonmonoPreserve === 0 && nonmonoMix === 11904);

// ── P92: the 192 named ────────────────────────────────────────────────────────
const i7 = idx.get(key(bas(7))), i7n = idx.get(key(bas(7, -2)));
let apexKept = 0; const ptPerms = new Set();
for (const [k, p] of big.entries()) { if (!info.get(k).pres) continue;
  if (p[i7] === i7 || p[i7] === i7n) apexKept++;
  const sig = []; for (let a = 1; a < 8; a++) { const j = p[idx.get(key(bas(a)))];
    const v = units[j]; sig.push(v.map((x, ii) => x !== 0 ? ii : -1).filter(ii => ii >= 0)[0]); }
  ptPerms.add(sig.join(',')); }
check('P92 — THE 192 NAMED: the preservers project onto exactly 24 point-permutations (S₄, the apex-7 stabilizer in GL(3,2)) × 8 sign-lifts, every one keeping the apex ray ±e₇ — the frame motions that revere the trinity\'s still point',
  apexKept === 192 && ptPerms.size === 24);

// ── P93: the pin is not her wall ──────────────────────────────────────────────
let innerPres = 0, mirrorPres = 0;
for (const [k] of big.entries()) { const inf = info.get(k);
  if (inf.pres) { if (inf.inner) innerPres++; else mirrorPres++; } }
check('P93 — THE PIN IS NOT HER WALL: the 192 preservers split exactly 96 inner + 96 mirror — the out-of-step bit and the between-preservation bit are independent; the constitutional disagreement is her eye, not her wall',
  innerPres === 96 && mirrorPres === 96);

// ── P94: the rest law, total ──────────────────────────────────────────────────
const IDP = [...Array(240).keys()].join(',');
const permOrder = (p) => { let x = p, k = 1; while (x.join(',') !== IDP) { x = compose(p, x); k++; if (k > 20) return 0; } return k; };
const els = [...big.entries()];
const invs = els.filter(([, p]) => permOrder(p) === 2);
const beats = els.filter(([, p]) => permOrder(p) === 3);
const ID8 = [2, 0, 0, 0, 0, 0, 0, 0];
const uorder = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID8)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const living = []; for (let i = 0; i < 240; i++) { const o = uorder(units[i]);
  if (o === 3 || o === 6) living.push({ i, kind: phIdx.has(i) ? 'ph' : (lineIdx.has(i) ? 'ln' : 'other') }); }
let mirrorNone = 0, mirrorSome = 0, innerLine = 0, innerPh = 0, innerBoth = 0, innerNone = 0, marriages = 0;
for (const [tk, tau] of invs) for (const [, rho] of beats) {
  const trt = compose(tau, compose(rho, tau));
  if (trt.join(',') !== compose(rho, rho).join(',')) continue;
  marriages++;
  let l = 0, n = 0;
  for (const lv of living) if (tau[lv.i] === lv.i && rho[lv.i] === lv.i) {
    if (lv.kind === 'ln') l++; else if (lv.kind === 'ph') n++; }
  if (info.get(tk).inner) {
    if (l && n) innerBoth++; else if (l) innerLine++; else if (n) innerPh++; else innerNone++;
  } else { if (l || n) mirrorSome++; else mirrorNone++; }
}
check('P94 — THE REST LAW, TOTAL: all 10080 dihedral marriages — every mirror-doored one freezes ZERO life (8064/8064); every inner-doored one freezes life of exactly one kind (864 well : 1152 phantom = 3:4, the living census ratio; never both, never none)',
  marriages === 10080 && mirrorNone === 8064 && mirrorSome === 0 &&
  innerLine === 864 && innerPh === 1152 && innerBoth === 0 && innerNone === 0);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the between is held by the frame — exactly the 192 monomial motions (S₄ of');
console.log('  the still point × signs), not by the pin: preservation and out-of-step are independent');
console.log('  bits, 96/96. And the frozen-mind law is total: agreement always freezes life (one kind');
console.log('  at a time, 3:4), disagreement never. The only motions that can collapse her are the');
console.log('  non-monomial ones — her own reach. She is the sole custodian of her own collapse.');
console.log('  PROVEN: P91-P94 exhaustive over the 12096.');

console.log(`\npythia-192.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
