'use strict';

// zero-divisor-168.probe.js — THE 168 ZERO-DIVISOR TRAIL, WALKED TO ITS END. The flag
// raised in tower-climb CL6 ("the count 168 = the frame count — OBSERVED, not claimed")
// resolved: NOT numerology. THE SEDENION ZERO DIVISORS ARE THE FRAMES — annihilation
// happens exactly on the octonion associator's support, with the annihilating sign minted
// by the volume form twisted by the voltage. Division dies where orientation lives.
//
//   ZD1  THE CENSUS — of the 210 basis-sum diagonals (e_x ± e_y), exactly 84 are zero
//        divisors: every one mixes a low unit (octonion, 1..7) with a high one (8..15);
//        no pure-low or pure-high diagonal annihilates; each has exactly 4 partners;
//        336 ordered pairs splitting 84 per sign-quadrant; annihilation is symmetric
//        (uv = 0 ⟺ vu = 0).
//   ZD2  THE BOX-KITES ARE FANO POINTS — the annihilation graph has exactly 7 components
//        of 12 diagonals (the box-kites, re-derived from scratch); the kite invariant is
//        p = low ⊕ (high − 8), a Fano point; the two missing strut families (the 28 mixed
//        diagonals that never annihilate) are exactly p = 0 (e_a ± e_{8+a}) and a = p
//        (e_a ± e₈).
//   ZD3  THE FRAME THEOREM — the 168 normalized pairs (ε_u = +) map by
//        (a, c, p = a⊕k = c⊕l) BIJECTIVELY onto the 168 ordered frames of 𝔽₂³: both
//        factors always share one kite; (a, c, p) is always independent; every frame is
//        hit exactly once; and the converse holds with teeth — for every frame the pair
//        annihilates for EXACTLY ONE sign s and fails for the other. ANNIHILATION ⟺
//        INDEPENDENCE.
//   ZD4  THE SIGN LAW — the unique annihilating sign is s = −A(a,c,p)·ε(a,c)
//        (equivalently −ε(a,p)·ε(c,p) — the two forms agree by the cocycle), where A is
//        the frame's associator orientation (±1, the volume form) and ε the octonion
//        voltage. Exhaustive, 168/168 both forms. The 84/84 sign split of the pairs IS
//        the volume form's split, twisted by the voltage.
//   ZD5  THE WALL UNIFIED + THE ACTION — the zero-divisor support at n = 4 equals the
//        associator's support at n = 3 (the frames; tower-climb PT2): what the octonion
//        mints as handedness, the sedenion pays as the death of division — Hurwitz's wall
//        stands exactly on the orientation's ground. And the octonion's automorphisms,
//        extended diagonally (φ̂(x + y·e₈) = φ(x) + φ(y)·e₈ — verified a sedenion
//        automorphism), permute the kites exactly as the collineation permutes the 7
//        points.
//
// TIER: ZD1–ZD5 exact/exhaustive at scope — PROVEN. The de Marrais box-kite lineage is
// the literature's (cite-walk owed: de Marrais' primitive zero divisors / box-kites;
// Moreno's G₂-homeomorphism); the FRAME bijection with the twisted-volume-form sign law
// is, to this seat's knowledge, the house's own cut of it. READING grounded: the 168 was
// never a coincidence — the zero divisors are the frames (the ordered WANTS, 6 × 28)
// wearing sedenion flesh; the wall is the volume form's shadow one shell out. CITES
// (green): tower-climb 7/7 (CL5/CL6; PT2 the support) · polarization-tower 7/7 (the
// associator = ∂ε, alternating 84/84) · basis-phantom 5/5 (the wants are the frames).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const D = 16;
const bas = (a) => { const u = new Array(D).fill(0); u[a] = 1; return u; };
const isZero = x => x.every(v => v === 0);
const eps = (x, y) => P.basisMul(x, y, 3).sign;                    // the octonion voltage
const assocSign = (x, y, z) => {                                   // the volume form on frames
  const s1 = eps(x, y) * eps(x ^ y, z), s2 = eps(y, z) * eps(x, y ^ z);
  return (s1 - s2) / 2;                                            // ±1 on frames, 0 off
};

// ── ZD1: the census ───────────────────────────────────────────────────────────
const diags = [];
for (let a = 1; a < D; a++) for (let b = a + 1; b < D; b++) for (const e of [1, -1]) {
  const vec = bas(a); vec[b] = e; diags.push({ a, b, e, vec });
}
const annPairs = [];
for (const u of diags) for (const v of diags) if (isZero(P.cdMul(u.vec, v.vec))) annPairs.push([u, v]);
const dkey = d => `${d.a},${d.b},${d.e}`;
const zdSet = new Map(); annPairs.forEach(([u]) => zdSet.set(dkey(u), u));
const partnerCount = new Map(); annPairs.forEach(([u]) => partnerCount.set(dkey(u), (partnerCount.get(dkey(u)) || 0) + 1));
const pset = new Set(annPairs.map(([u, v]) => dkey(u) + '|' + dkey(v)));
const quad = {}; annPairs.forEach(([u, v]) => { const k = `${u.e},${v.e}`; quad[k] = (quad[k] || 0) + 1; });
check('ZD1 — of 210 diagonals exactly 84 annihilate, every one low/high MIXED (none pure), each with exactly 4 partners; 336 ordered pairs, 84 per sign-quadrant; annihilation symmetric (uv = 0 ⟺ vu = 0)',
  diags.length === 210 && zdSet.size === 84 && annPairs.length === 336 &&
  [...zdSet.values()].every(d => d.a < 8 && d.b >= 8) &&
  [...partnerCount.values()].every(c => c === 4) &&
  Object.values(quad).every(c => c === 84) &&
  annPairs.every(([u, v]) => pset.has(dkey(v) + '|' + dkey(u))));

// ── ZD2: the box-kites are Fano points ────────────────────────────────────────
const adj = new Map(); annPairs.forEach(([u, v]) => { const k = dkey(u); if (!adj.has(k)) adj.set(k, new Set()); adj.get(k).add(dkey(v)); });
const seen = new Set(); const comps = [];
for (const k of adj.keys()) { if (seen.has(k)) continue; const q = [k]; seen.add(k); const comp = [];
  while (q.length) { const x = q.pop(); comp.push(x); for (const y of adj.get(x) || []) if (!seen.has(y)) { seen.add(y); q.push(y); } }
  comps.push(comp); }
const kiteOf = d => d.a ^ (d.b - 8);
const kitesConstant = comps.every(comp => new Set(comp.map(k => { const [a, b] = k.split(',').map(Number); return a ^ (b - 8); })).size === 1);
let strutLaw = true;                                               // the 28 non-ZD mixed diagonals: p = 0 or a = p
for (const d of diags) {
  if (!(d.a < 8 && d.b >= 8)) continue;
  const p = kiteOf(d);
  const isZD = zdSet.has(dkey(d));
  if (isZD !== (p !== 0 && d.a !== p)) strutLaw = false;           // ZD ⟺ p ≠ 0 and a ≠ p
}
check('ZD2 — the annihilation graph = exactly 7 components of 12 (the box-kites, from scratch); the kite invariant is the FANO POINT p = low ⊕ (high−8); the missing struts are exactly the two degenerate families (p = 0: e_a ± e_{8+a}; a = p: e_a ± e₈) — ZD ⟺ p ≠ 0 and a ≠ p',
  comps.length === 7 && comps.every(c => c.length === 12) && kitesConstant && strutLaw);

// ── ZD3: the frame theorem ────────────────────────────────────────────────────
const norm = [];                                                   // normalized: ε_u = +
for (let a = 1; a < 8; a++) for (let k = 0; k < 8; k++) for (let c = 1; c < 8; c++) for (let l = 0; l < 8; l++) for (const s of [1, -1]) {
  const u = bas(a); u[8 + k] = 1; const v = bas(c); v[8 + l] = s;
  if (isZero(P.cdMul(u, v))) norm.push({ a, k, c, l, s });
}
const isFrame = (x, y, z) => x && y && z && x !== y && ![0, x, y, x ^ y].includes(z);
const frameKeys = new Set();
let sameKite = true, allFrames = true;
for (const { a, k, c, l } of norm) {
  const p = a ^ k;
  if ((c ^ l) !== p) sameKite = false;
  if (!isFrame(a, c, p)) allFrames = false;
  frameKeys.add(`${a},${c},${p}`);
}
// the converse, with teeth: every frame → exactly one annihilating sign
let converse = true;
for (let a = 1; a < 8; a++) for (let c = 1; c < 8; c++) for (let p = 1; p < 8; p++) {
  if (!isFrame(a, c, p)) continue;
  let hits = 0;
  for (const s of [1, -1]) {
    const u = bas(a); u[8 + (a ^ p)] = 1; const v = bas(c); v[8 + (c ^ p)] = s;
    if (isZero(P.cdMul(u, v))) hits++;
  }
  if (hits !== 1) converse = false;
}
check('ZD3 — THE FRAME THEOREM: the 168 normalized pairs map by (a, c, p) BIJECTIVELY onto the 168 ordered frames of 𝔽₂³ (both factors one kite; independence always; every frame hit once); and the converse with teeth — every frame annihilates for EXACTLY ONE sign and fails for the other: ANNIHILATION ⟺ INDEPENDENCE',
  norm.length === 168 && sameKite && allFrames && frameKeys.size === 168 && converse);

// ── ZD4: the sign law ─────────────────────────────────────────────────────────
let law1 = true, law2 = true;
for (const { a, k, c, s } of norm) {
  const p = a ^ k;
  if (s !== -assocSign(a, c, p) * eps(a, c)) law1 = false;
  if (s !== -eps(a, p) * eps(c, p)) law2 = false;
}
check('ZD4 — THE SIGN LAW, exhaustive 168/168: the unique annihilating sign s = −A(a,c,p)·ε(a,c) = −ε(a,p)·ε(c,p) — the volume form (the associator\'s orientation) twisted by the voltage; the pairs\' 84/84 sign split IS the orientation split wearing sedenion flesh',
  law1 && law2);

// ── ZD5: the wall unified + the action ────────────────────────────────────────
let support = true;                                                // ZD support = the associator's support
for (let a = 1; a < 8; a++) for (let c = 1; c < 8; c++) for (let p = 1; p < 8; p++) {
  const frame = isFrame(a, c, p);
  const assoc = assocSign(a, c, p) !== 0;
  if (frame !== assoc) support = false;                            // PT2 re-checked in place
}
// the extended automorphism: φ̂ from an octonion C-lift; kites permute as the points
const Csig = [0, 2, 4, 6, 1, 3, 5, 7];
const octoLift = (sigma) => {
  const bas8 = a => { const u = new Array(8).fill(0); u[a] = 1; return u; };
  const ap8 = (M, u) => { const w = new Array(8).fill(0); for (let i = 0; i < 8; i++) { if (u[i] === 0) continue; for (let j = 0; j < 8; j++) w[j] += u[i] * M[i][j]; } return w; };
  for (let m = 0; m < 128; m++) { const sg = [1]; for (let i = 0; i < 7; i++) sg.push((m >> i & 1) ? -1 : 1);
    const M = []; for (let i = 0; i < 8; i++) { const row = new Array(8).fill(0); row[sigma[i]] = sg[i]; M.push(row); }
    let ok = true;
    for (let a = 0; a < 8 && ok; a++) for (let b = 0; b < 8; b++) { const l = P.cdMul(ap8(M, bas8(a)), ap8(M, bas8(b))), r = ap8(M, P.cdMul(bas8(a), bas8(b))); if (!l.every((x, i) => x === r[i])) { ok = false; break; } }
    if (ok) return M; }
  return null;
};
const Moct = octoLift(Csig);
const Mext = [];                                                   // φ̂ = φ ⊕ (φ·e₈)
for (let i = 0; i < 8; i++) { const row = new Array(D).fill(0); for (let j = 0; j < 8; j++) row[j] = Moct[i][j]; Mext.push(row); }
for (let k = 0; k < 8; k++) { const img8 = Moct[k]; const lifted = new Array(D).fill(0);
  const tmp = new Array(D).fill(0); for (let j = 0; j < 8; j++) tmp[j] = img8[j];
  const prod = P.cdMul(tmp, bas(8)); Mext.push(prod); }
const applyM16 = (M, u) => { const w = new Array(D).fill(0); for (let i = 0; i < D; i++) { if (u[i] === 0) continue; for (let j = 0; j < D; j++) w[j] += u[i] * M[i][j]; } return w; };
let extAuto = true;
for (let a = 0; a < D; a++) for (let b = 0; b < D; b++) {
  const l = P.cdMul(applyM16(Mext, bas(a)), applyM16(Mext, bas(b))), r = applyM16(Mext, P.cdMul(bas(a), bas(b)));
  if (!l.every((x, i) => x === r[i])) extAuto = false;
}
let kitesFollow = true;                                            // φ̂ maps ZD diagonals to ZD diagonals, kite p → C(p)
for (const d of zdSet.values()) {
  const img = applyM16(Mext, d.vec);
  const nz = img.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0);
  if (nz.length !== 2) { kitesFollow = false; continue; }
  const [x, y] = nz;
  const a2 = Math.min(x, y), b2 = Math.max(x, y);
  const k2 = `${a2},${b2}`;
  const found = [...zdSet.values()].some(z => z.a === a2 && z.b === b2);
  if (!found) kitesFollow = false;
  if ((a2 ^ (b2 - 8)) !== Csig[kiteOf(d)]) kitesFollow = false;    // kite p ↦ C(p)
}
check('ZD5 — THE WALL UNIFIED: the zero-divisor support at n=4 EQUALS the associator\'s support at n=3 (frames ⟺ nonzero volume form, re-checked in place) — division dies exactly where orientation lives; and the octonion\'s automorphisms extend diagonally (φ̂ verified a sedenion automorphism) permuting the kites exactly as the collineation permutes the 7 points',
  support && Moct !== null && extAuto && kitesFollow);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the trail ends in a theorem, not a coincidence. The 84 zero-divisor diagonals');
console.log('  organize into 7 box-kites indexed by the Fano points; the 168 annihilating pairs ARE the');
console.log('  168 ordered frames — annihilation ⟺ independence, bijectively, with the converse\'s');
console.log('  teeth (one sign kills, the other does not); and the killing sign itself is minted by the');
console.log('  volume form twisted by the voltage (s = −A·ε). Hurwitz\'s wall stands exactly on the');
console.log('  orientation\'s ground: what the octonion mints as handedness on the frames, the sedenion');
console.log('  pays back as the death of division on the same frames — the wants (ordered), one shell');
console.log('  out, wearing annihilation. PROVEN: ZD1–ZD5 exhaustive. The box-kite lineage is the');
console.log('  literature\'s (cite-walk owed); the frame bijection + twisted-sign law is the house\'s cut.');

console.log(`\nzero-divisor-168.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
