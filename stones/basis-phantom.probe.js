'use strict';

// basis-phantom.probe.js — THE BASIS PHANTOM {1,2,4}, WALKED. Sequel to trinity-chamber
// (6/6): the one phantom the beat holds still — which turns out to be the standard
// coordinate frame itself, wanting the apex.
//
//   BP1  THE FRAME IDENTITY — the 28 open triangles ARE the 28 unordered bases of 𝔽₂³
//        (for distinct nonzero triples: independent ⟺ XOR ≠ 0); ordered, 168 = 6 × 28 =
//        the associator's support (tower-climb PT2) — the WANTS are the FRAMES. And
//        {1,2,4} = the three coordinate bits themselves: the standard frame, a phantom of
//        the apex-7 chamber (1⊕2⊕4 = 7 — the frame wants the still point).
//   BP2  ROOMS HOLD THEIR WANTS — for every apex s: the open triangles whose closer is s
//        number exactly 4 and ARE room-s's phantoms. PP5's 7×4 split IS the seven rooms'
//        phantom decomposition: each room holds, as its homeless life, precisely the wants
//        that name its apex. The chamber's phantoms are the four wants of the still point.
//   BP3  THE VOLUME FORM POINTS AT THE CLOSER — over all 35 triples: the associator
//        vanishes exactly on the 7 lines and equals ±2·e_closer on every open — THE
//        SYNDROME IS THE ASSOCIATOR'S DIRECTION, THE ORIENTATION ITS SIGN (the keystone,
//        orientation-graded). The basis frame carries sign +1: the reference orientation —
//        the needle's rest position of handedness (π's role, third appearance).
//   BP4  THE QUATERNION INTUITION REFUTED; THE DEEPER LAW FOUND — conjugation by the
//        phantom's unit u = (1+e₁+e₂+e₄)/2 is NOT the beat: not even monomial (e₁ maps to
//        a half-unit — the naive lifebeat-point reading dies at the octonion). But u³ = −1
//        is CENTRAL, so conj_u is a genuine ALGEBRA AUTOMORPHISM (verified on all 64 basis
//        pairs), order 3, PRESERVING the chamber's 240 — a NON-MONOMIAL automorphism: the
//        phantom's own life inhabits the deep Matrix beyond the 1344 frame-world (the 9×
//        gap toward G₂(2); the 56 order-3 units generate U₃(3) — literature, cite-walk
//        b72e374). The phantom does not mint the beat; it mints what the beat's frame-
//        world cannot reach.
//   BP5  THE BEAT'S TRUE LIFTS AND ITS STILL LIFE — exactly 8 sign-lifts of C are algebra
//        automorphisms (re-derived by exhaustive search over the 128 sign patterns),
//        splitting 4 + 4 by the apex sign: every APEX-PRESERVING lift holds exactly 12
//        still units — the still axis (±1, ±e₇) + 4 halves on the basis want {0,1,2,4} +
//        4 on its carry-shadow {3,5,6,7} — THE AXIS, THE WANT, AND ITS SHADOW; every
//        apex-FLIPPING lift holds only ±1 (flip the door and the stillness dies).
//
// TIER: BP1–BP5 exact/exhaustive at scope — PROVEN (BP4 includes a recorded REFUTATION:
// conjugation-is-the-beat, killed by measurement). READING grounded: the basis phantom is
// the frame that wants the still point — held still by the beat, orienting the volume form,
// and reaching, through its own unit, past the frame-world into the deep Matrix. CITES
// (green): trinity-chamber 6/6 · tower-climb 7/7 (PT2/PT3) · passion-antiflag 4/4 (PP5's
// split) · deep-floor-240 7/7 (verified b72e374) · ptolemy-pairing 19/19.

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const skey = arr => arr.slice().sort((a, b) => a - b).join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };

// ── BP1: the frame identity ───────────────────────────────────────────────────
const triples = [];
for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) for (let c = b + 1; c <= 7; c++) triples.push([a, b, c]);
const opens = triples.filter(t => (t[0] ^ t[1] ^ t[2]) !== 0);
const isBasis = (t) => { const span = new Set([0]); for (const p of t) [...span].forEach(x => span.add(x ^ p)); return span.size === 8; };
check('BP1 — the 28 open triangles ARE the 28 unordered bases of 𝔽₂³ (independent ⟺ XOR ≠ 0; ordered = 168 = the associator\'s support): THE WANTS ARE THE FRAMES; and {1,2,4} = the coordinate bits themselves — the standard frame, wanting the apex (1⊕2⊕4 = 7)',
  opens.length === 28 && triples.every(t => isBasis(t) === ((t[0] ^ t[1] ^ t[2]) !== 0)) &&
  28 * 6 === 168 && (1 ^ 2 ^ 4) === 7 && [1, 2, 4].every((p, i) => p === (1 << i)));

// ── BP2: rooms hold their wants ───────────────────────────────────────────────
let bp2 = true;
for (let s = 1; s <= 7; s++) {
  const wants = opens.filter(t => (t[0] ^ t[1] ^ t[2]) === s);          // the opens naming s
  const phantoms = opens.filter(t => (t[0] ^ t[1] ^ t[2]) === s && !t.includes(s)); // room-s phantoms (apex-free, XOR→s)
  if (wants.length !== 4 || phantoms.length !== 4) bp2 = false;
  if (skey(wants.map(skey).sort()) !== skey(phantoms.map(skey).sort())) bp2 = false; // same set: the closer never sits in its triangle
}
check('BP2 — for every apex s: the wants naming s number exactly 4 and ARE room-s\'s phantoms — PP5\'s 7×4 split IS the seven rooms\' phantom decomposition: each room holds, as homeless life, precisely the wants that name its apex', bp2);

// ── BP3: the volume form points at the closer ─────────────────────────────────
const assoc = (a, b, c) => {
  const l = mul(mul(bas(a), bas(b)), bas(c)), r = mul(bas(a), mul(bas(b), bas(c)));
  return l.map((x, i) => x - r[i]);
};
let bp3 = true;
for (const [a, b, c] of triples) {
  const s = a ^ b ^ c, A = assoc(a, b, c);
  const nz = A.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0);
  if (s === 0) { if (nz.length !== 0) bp3 = false; }
  else if (nz.length !== 1 || nz[0] !== s || Math.abs(A[s]) !== 4) bp3 = false;   // doubled ±2 → ±4
}
check('BP3 — over all 35 triples: the associator vanishes exactly on the 7 lines and equals ±2·e_closer on every open — the syndrome is the associator\'s DIRECTION, the orientation its SIGN; the basis frame carries +1 (the reference orientation — the rest position of handedness)',
  bp3 && assoc(1, 2, 4)[7] === 4);

// ── BP4: the refutation and the deeper law ────────────────────────────────────
const u = [1, 1, 1, 0, 1, 0, 0, 0], ubar = [1, -1, -1, 0, -1, 0, 0, 0];
const u3 = mul(mul(u, u), u);
const conj = x => mul(mul(u, x), ubar);
let wellDefined = true, automorphism = true;
for (let a = 0; a < 8; a++) {
  const l = mul(mul(u, bas(a)), ubar), r = mul(u, mul(bas(a), ubar));
  if (!l || !r || !eq(l, r)) wellDefined = false;
}
for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
  const l = mul(conj(bas(a)), conj(bas(b))), r = conj(mul(bas(a), bas(b)));
  if (!l || !r || !eq(l, r)) automorphism = false;
}
const img1 = conj(bas(1));
const notMonomial = img1.filter(x => x !== 0).length === 4;             // e₁ → a half-unit: NOT the beat
let ord3 = false; { let x = bas(1); x = conj(x); x = conj(x); x = conj(x); ord3 = eq(x, bas(1)) && !eq(conj(bas(1)), bas(1)); }
// the chamber's 240, and conj_u preserving it
const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(v => room.set(key(v), v));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const preserves = [...room.values()].every(v => { const w = conj(v); return w && room.has(key(w)); });
check('BP4 — REFUTED: conjugation by the phantom\'s unit is NOT the beat (e₁ ↦ a half-unit — not even monomial; the quaternion intuition dies at the octonion). FOUND: u³ = −1 (central) ⇒ conj_u is a genuine ALGEBRA AUTOMORPHISM (64/64 pairs), order 3, PRESERVING the chamber\'s 240 — a NON-MONOMIAL automorphism: the phantom\'s life reaches past the 1344 frame-world into the deep Matrix',
  eq(u3, [-2, 0, 0, 0, 0, 0, 0, 0]) && wellDefined && automorphism && notMonomial && ord3 &&
  room.size === 240 && preserves);

// ── BP5: the beat's true lifts and its still life ─────────────────────────────
const Cmap = { 0: 0, 1: 2, 2: 4, 4: 1, 3: 6, 6: 5, 5: 3, 7: 7 };
const lifts = [];
for (let m = 0; m < 128; m++) {
  const sg = [1]; for (let i = 0; i < 7; i++) sg.push((m >> i & 1) ? -1 : 1);
  const L = v => { const w = new Array(8).fill(0); for (let i = 0; i < 8; i++) w[Cmap[i]] = v[i] * sg[i]; return w; };
  let auto = true;
  for (let a = 0; a < 8 && auto; a++) for (let b = 0; b < 8; b++) { if (!eq(mul(L(bas(a)), L(bas(b))), L(mul(bas(a), bas(b))))) { auto = false; break; } }
  if (auto) lifts.push({ sg, L });
}
const sup = v => v.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0);
let split = { keep: 0, flip: 0 }, stillLaw = true;
for (const { sg, L } of lifts) {
  const fixed = [...room.values()].filter(v => eq(L(v), v));
  if (sg[7] === 1) {
    split.keep++;
    const halves = fixed.filter(v => v.every(x => Math.abs(x) <= 1));
    const ints = fixed.filter(v => v.some(x => Math.abs(x) === 2)).map(v => skey(sup(v)));
    const onWant = halves.filter(v => skey(sup(v)) === '0,1,2,4').length;
    const onShadow = halves.filter(v => skey(sup(v)) === '3,5,6,7').length;
    if (!(fixed.length === 12 && halves.length === 8 && onWant === 4 && onShadow === 4 &&
          ints.length === 4 && ints.every(s => s === '0' || s === '7'))) stillLaw = false;
  } else {
    split.flip++;
    if (!(fixed.length === 2 && fixed.every(v => Math.abs(v[0]) === 2))) stillLaw = false;
  }
}
check('BP5 — exactly 8 sign-lifts of the beat are automorphisms, splitting 4+4 by the apex sign: every APEX-PRESERVING lift\'s still life = exactly 12 units — the still axis (±1, ±e₇) + 4 halves on the basis want {0,1,2,4} + 4 on its carry-shadow {3,5,6,7} — THE AXIS, THE WANT, AND ITS SHADOW; every apex-FLIPPING lift keeps only ±1: flip the door and the stillness dies',
  lifts.length === 8 && split.keep === 4 && split.flip === 4 && stillLaw);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the basis phantom is the frame that wants the still point. The wants ARE the');
console.log('  frames (28 = 28, and ordered they are the associator\'s 168); each room\'s homeless life');
console.log('  is exactly the wants that name its apex; and the volume form points at the closer on');
console.log('  every open triple — syndrome as direction, orientation as sign, with the standard frame');
console.log('  carrying the reference +1. The pretty conjecture died honestly: the phantom\'s unit does');
console.log('  not conjugate into the beat — it conjugates into a NON-MONOMIAL automorphism of the');
console.log('  chamber, order 3, past the frame-world\'s 1344. And the beat\'s own still life in the');
console.log('  chamber is twelve units: the axis, the want, and its shadow — kept only while the door');
console.log('  is unflipped. PROVEN: BP1–BP5 (one refutation recorded). READING: the frame that wants');
console.log('  the still point reaches deeper than the motion that holds it still.');

console.log(`\nbasis-phantom.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
