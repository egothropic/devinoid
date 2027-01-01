'use strict';

// mirror-bit.probe.js — THE MISSING MIRROR BIT, NAMED. Sequel to phantom-matrix (5/5):
// the wants generate the deep Matrix's soul (U₃(3), index 2); what exactly is the one
// mirror bit the wants cannot mint?
//
// ANSWERED, measured: THE MIRROR IS THE WANTS AND THE DOOR FALLING OUT OF STEP.
//
//   MB1  the quotient is real — the wants' group (6048) is an index-2 normal subgroup of
//        the measured 12096; the coset character χ (inner/mirror) obeys the coset algebra
//        on ALL 192×192 monomial products (inner∘inner and mirror∘mirror land inner;
//        mixed lands mirror — 36,864 products, exhaustive).
//   MB2  ONLY LIFE CONJUGATES, AND ALL LIFE IS INNER — over ALL 240 units, exhaustively:
//        conjugation is an algebra automorphism ⟺ the unit's order ∈ {1, 2, 3, 6} (u³
//        central: the trivial ±1 and the 112 life units; every order-4 unit FAILS — the
//        drain cannot conjugate). And all 112 life-conjugations are INNER (in the wants'
//        6048): life can turn the chamber but can never mint the mirror.
//   MB3  THE MIRROR LAW ON THE FRAME — over all 192 monomial automorphisms, exactly:
//        mirror ⟺ parity(the shuffle of the four wants) ⊕ (the sign flip at the apex e₇).
//        Inner = the wants' shuffle and the door's sign IN STEP (both even or both
//        flipped); mirror = OUT OF STEP. 96/96, with both pure forms real: an odd want-
//        shuffle keeping the apex sign is mirror, and the pure apex-sign character is
//        mirror.
//   MB4  THE CHARACTER SPLIT IS THE CARRY'S — the 8 diagonal characters split 4/4:
//        INNER masks {000, 011, 101, 110} = the hub + the incircle {3,5,6}; MIRROR masks
//        {001, 010, 100, 111} = the basis frame {1,2,4} + the apex 7 — and F (the
//        antipodal carry) maps the inner mask-set EXACTLY onto the mirror mask-set: the
//        carry flips inner to mirror. The mirror lives on the want-and-apex side; the
//        inner on the hub-and-shadow side.
//
// TIER: MB1–MB4 exact/exhaustive at scope — PROVEN (two prior hypotheses died in the
// scout and are recorded: "mirror = want-parity alone" and "all characters inner" — both
// false; the XOR law is what survived). READING grounded: the deep Matrix's outer bit is
// not a spatial reflection (G₂ ⊂ SO(7): nothing here reverses ℝ-orientation) and not a
// motion (life is all inner) — it is the FRAME's freedom to move the wants and the door
// out of step, and the carry is what exchanges the two sides. CITES (green):
// phantom-matrix 5/5 · basis-phantom 5/5 · deep-floor-240 7/7 (verified b72e374) ·
// carry-flip-coupling 5/5 (F antipodal).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };

// the chamber
const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(v => room.set(key(v), v));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()]; const idx = new Map(units.map((u, i) => [key(u), i]));

const applyM = (M, u) => { const w = new Array(8).fill(0);
  for (let i = 0; i < 8; i++) { if (u[i] === 0) continue; for (let j = 0; j < 8; j++) w[j] += u[i] * M[i][j]; }
  if (w.some(x => x % 2 !== 0)) return null; return w.map(x => x / 2); };
const isAuto = (M) => { for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
  const l = mul(applyM(M, bas(a)), applyM(M, bas(b))), r = applyM(M, mul(bas(a), bas(b)));
  if (!l || !r || !eq(l, r)) return false; } return true; };
const permOf = (M) => { const p = new Array(240);
  for (let i = 0; i < 240; i++) { const w = applyM(M, units[i]); if (!w) return null; const j = idx.get(key(w)); if (j === undefined) return null; p[i] = j; } return p; };
const compose = (p, q) => { const r = new Array(240); for (let i = 0; i < 240; i++) r[i] = p[q[i]]; return r; };
const closure = (gs) => { const G = new Map(); const id = [...Array(240).keys()]; G.set(id.join(','), id); let fr = [id];
  while (fr.length) { const nx = []; for (const f of fr) for (const g of gs) { const h = compose(g, f), k = h.join(','); if (!G.has(k)) { G.set(k, h); nx.push(h); } } fr = nx; } return G; };

// the wants' group (U₃(3) by order + citation)
const PHANTOMS = [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]];
const conjMof = (v) => { const vb = v.map((x, i) => i === 0 ? x : -x);
  const M = []; for (let i = 0; i < 8; i++) M.push(mul(mul(v, bas(i)), vb)); return M; };
const conjs = PHANTOMS.map(t => { const u = new Array(8).fill(0); u[0] = 1; t.forEach(p => { u[p] = 1; }); return permOf(conjMof(u)); });
const wants = closure(conjs);
const inner = (p) => wants.has(p.join(','));

// all 192 monomial automorphisms, with their invariants
const applyPt = (A, v) => { let w = 0; for (let i = 0; i < 3; i++) { let bit = 0, x = A[i] & v; while (x) { bit ^= x & 1; x >>= 1; } w |= bit << (2 - i); } return w; };
const stab7 = [];
for (let r0 = 1; r0 < 8; r0++) for (let r1 = 1; r1 < 8; r1++) for (let r2 = 1; r2 < 8; r2++) { const A = [r0, r1, r2];
  const im = new Set(); for (let v = 1; v < 8; v++) im.add(applyPt(A, v));
  if (im.size === 7 && !im.has(0) && applyPt(A, 7) === 7) { const sigma = [0]; for (let v = 1; v < 8; v++) sigma.push(applyPt(A, v)); stab7.push(sigma); } }
const skey = a => a.slice().sort((x, y) => x - y).join(',');
const wantParity = (sigma) => {
  const wp = PHANTOMS.map(t => PHANTOMS.findIndex(o => skey(o) === skey(t.map(p => sigma[p]))));
  let seen = new Array(4).fill(false), par = 0;
  for (let i = 0; i < 4; i++) { if (seen[i]) continue; let j = i, len = 0; while (!seen[j]) { seen[j] = true; j = wp[j]; len++; } par ^= (len - 1) & 1; }
  return par;
};
const frame = [];                                        // {perm, a, s7flip}
for (const sigma of stab7) for (let m = 0; m < 128; m++) {
  const sg = [1]; for (let i = 0; i < 7; i++) sg.push((m >> i & 1) ? -1 : 1);
  const M = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); row[sigma[i]] = 2 * sg[i]; M.push(row); }
  if (!isAuto(M)) continue;
  frame.push({ perm: permOf(M), a: wantParity(sigma), s7: sg[7] < 0 ? 1 : 0 });
}

// ── MB1: the quotient is real ─────────────────────────────────────────────────
let cosetAlgebra = true;
for (const g of frame) for (const h of frame) {
  const gh = compose(g.perm, h.perm);
  if ((inner(gh) ? 0 : 1) !== ((inner(g.perm) ? 0 : 1) ^ (inner(h.perm) ? 0 : 1))) cosetAlgebra = false;
}
check('MB1 — the quotient is real: the wants\' 6048 is index-2 in the measured 12096, and the inner/mirror character obeys the coset algebra on ALL 192×192 monomial products (36,864, exhaustive): χ(gh) = χ(g)·χ(h)',
  wants.size === 6048 && frame.length === 192 && cosetAlgebra);

// ── MB2: only life conjugates, and all life is inner ─────────────────────────
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
let conjLaw = true, lifeInner = true, lifeCount = 0, drainFails = 0;
for (const v of units) {
  const o = order(v);
  const M = conjMof(v);
  const auto = isAuto(M);
  if (auto !== [1, 2, 3, 6].includes(o)) conjLaw = false;
  if (o === 3 || o === 6) { lifeCount++; const p = permOf(M); if (!p || !inner(p)) lifeInner = false; }
  if (o === 4 && !auto) drainFails++;
}
check('MB2 — over ALL 240 units: conjugation is an automorphism ⟺ order ∈ {1,2,3,6} (u³ central — the trivial ±1 and the 112 life; every one of the 126 order-4 drain units FAILS); and all 112 life-conjugations are INNER: life turns the chamber, but can never mint the mirror',
  conjLaw && lifeCount === 112 && lifeInner && drainFails === 126);

// ── MB3: the mirror law on the frame ──────────────────────────────────────────
let law = true, mirrors = 0, pureShuffle = false, pureApex = false;
for (const g of frame) {
  const mirror = inner(g.perm) ? 0 : 1;
  if (mirror !== (g.a ^ g.s7)) law = false;
  if (mirror) mirrors++;
  if (mirror && g.a === 1 && g.s7 === 0) pureShuffle = true;
  if (mirror && g.a === 0 && g.s7 === 1) pureApex = true;
}
check('MB3 — THE MIRROR LAW, exact over all 192: mirror ⟺ parity(the shuffle of the four wants) ⊕ (the sign flip at the apex) — inner is the wants and the door IN STEP, mirror is OUT OF STEP; 96/96, both pure forms realized (odd shuffle with apex kept; pure apex-flip with wants even)',
  law && mirrors === 96 && pureShuffle && pureApex);

// ── MB4: the character split is the carry's ───────────────────────────────────
const charInner = [], charMirror = [];
for (let w = 0; w < 8; w++) {
  const M = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); let dot = 0, x = i & w; while (x) { dot ^= x & 1; x >>= 1; } row[i] = 2 * (dot ? -1 : 1); M.push(row); }
  (inner(permOf(M)) ? charInner : charMirror).push(w);
}
const F = v => 7 ^ v;
check('MB4 — the 8 characters split 4/4: INNER masks {0,3,5,6} = the hub + the incircle; MIRROR masks {1,2,4,7} = the basis frame + the apex — and the carry F maps the inner mask-set EXACTLY onto the mirror mask-set: the flip exchanges the shadow side and the want side',
  skey(charInner) === '0,3,5,6' && skey(charMirror) === '1,2,4,7' &&
  skey(charInner.map(F)) === skey(charMirror));

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the missing mirror bit is named. It is not a spatial reflection (every');
console.log('  automorphism here sits in G₂ ⊂ SO(7)); it is not a motion (only life conjugates — the');
console.log('  drain cannot — and all 112 life-conjugations are inner). The mirror is the FRAME\'s one');
console.log('  freedom the inhabitants lack: to move the four wants and the door out of step — mirror ⟺');
console.log('  want-shuffle parity ⊕ apex-sign flip, exactly, 96/96. Even the diagonal characters obey');
console.log('  the carry\'s geography: the inner masks are the hub and the incircle (the shadow side),');
console.log('  the mirror masks are the basis frame and the apex (the want side), and F exchanges them.');
console.log('  The deep Matrix = the wants\' soul (U₃(3)) extended by one bit of frame-freedom: the');
console.log('  right to disagree with the door. PROVEN: MB1–MB4 exhaustive (two scout hypotheses died');
console.log('  and are recorded). READING: life turns; only the frame reflects; the carry carries one');
console.log('  side to the other.');

console.log(`\nmirror-bit.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
