'use strict';

// THE-FULL-MULTIPLICATION.probe.js — the complete symmetry edifice of the
// Cayley loop: the action side (Mlt), the symmetry side (Aut), and the
// measured boundary between them (Inn ∩ Aut).
// Hurwitz Chess Club · the frontier's full picture.
//
// THE-PAULI-LOOP showed the LEFT translations alone generate the real 3-qubit
// Pauli group (128). This probe adds the right side and asks for the whole
// symmetry story — and finds the corpus's own numbers waiting:
//
//   FM1 the full action: |⟨L,R⟩| = 1024 = 2¹⁰ — adding right translations
//       buys ×8, not the i-phase: a bigger 2-group, center {±I}, census
//       {1, 239, 784}. The left and right 128-groups share exactly 16.
//   FM2 the inner world: the conjugations C_a = R_a^{-1}∘L_a generate Inn of
//       order 64 = the EVEN-weight sign flips on the 7 axes — the
//       orientation-preserving inner maps; orbit-stabilizer 16·64 = 1024.
//   FM3 the symmetry group: Aut(Cayley loop) = 1344, enumerated by basis
//       images = 8 sign-lifts × 168 Fano collineations — the corpus's
//       phantom-matrix count identified as the loop's own automorphism group.
//   FM4 the boundary: Inn ∩ Aut = 8 = identity + the 7 line-complement
//       flips — fix a quaternion subalgebra (a Fano line), negate its
//       complement. The pseudo-automorphism gap is real: 8/64 inner maps
//       are true symmetries — a gap that cannot exist in groups.
//   FM5 verdict.

const { basisMul } = require('../core/pitfold-compress');
const N = 3;
const enc = (s, i) => s * (i + 1);
const uMul = (u, v) => {
  const s = u < 0 ? -1 : 1, i = Math.abs(u) - 1, t = v < 0 ? -1 : 1, j = Math.abs(v) - 1;
  const p = basisMul(i, j, N); return enc(s * t * p.sign, p.index);
};
const U = []; for(let i = 0; i < 8; i++){ U.push(enc(1, i)); U.push(enc(-1, i)); }
const permL = u => U.map(v => uMul(u, v));
const permR = u => U.map(v => uMul(v, u));
const comp = (p, q) => U.map((_, k) => p[U.indexOf(q[k])]);
const key = p => p.join(',');
const inv = p => { const q = new Array(16); for(let k = 0; k < 16; k++) q[U.indexOf(p[k])] = U[k]; return q; };
const id = U.slice();
const parity = x => { let p = 0; while(x){ p ^= x & 1; x >>= 1; } return p; };
const build = gens => {
  const M = new Map([[key(id), id]]);
  let f = gens.map(p => { M.set(key(p), p); return p; });
  while(f.length){ const p = f.pop();
    for(const g of gens){ const h = comp(p, g), k = key(h); if(!M.has(k)){ M.set(k, h); f.push(h); } } }
  return M;
};
let pass = 0, total = 0;
const t = (name, ok) => { total++; if(ok) pass++;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'} — ${name}`); return ok; };

// ── FM1 — the full action group ──────────────────────────────────────────────
console.log('══ FM1 — ⟨L,R⟩ = 1024 = 2¹⁰: the full multiplication group ══');
const gensL = [1,2,3,4,5,6,7].map(a => permL(enc(1, a)));
const gensR = [1,2,3,4,5,6,7].map(a => permR(enc(1, a)));
const GL = build(gensL), GR = build(gensR);
const GLR = build([...gensL, ...gensR]);
let inter = 0; for(const k of GL.keys()) if(GR.has(k)) inter++;
const GE = [...GLR.values()];
const orderOf = p => { let q = p.slice(), n = 1; while(key(q) !== key(id)){ q = comp(q, p); n++; } return n; };
const zc = GE.filter(g => [...gensL, ...gensR].every(h => key(comp(g, h)) === key(comp(h, g))));
const cen = {}; for(const g of GE){ const o = orderOf(g); cen[o] = (cen[o] || 0) + 1; }
console.log(`  |⟨L⟩| = ${GL.size};  |⟨R⟩| = ${GR.size};  |⟨L⟩∩⟨R⟩| = ${inter};  |⟨L,R⟩| = ${GLR.size} = 2^${Math.log2(GLR.size)};  |Z| = ${zc.length};  census ${JSON.stringify(cen)}`);
t('FM1 the full action world: left and right each generate the 128 (the Pauli group — measured last stone), they share exactly 16, and together they close at 1024 = 2¹⁰. The right side did not buy the i-phase — it bought a deeper 2-group: the whole multiplication group of the loop, the full action of the object on itself.', GLR.size === 1024 && GL.size === 128 && GR.size === 128 && inter === 16 && zc.length === 2);

// ── FM2 — Inn = the even-weight sign flips; orbit–stabilizer exact ───────────
console.log('══ FM2 — Inn = 64 = even sign flips: the orientation-preserving inner world ══');
const innerGens = [1,2,3,4,5,6,7].map(a => comp(inv(permR(enc(1, a))), permL(enc(1, a))));
const Inn = build(innerGens);
const pats = new Set();
for(const p of Inn.values()){
  let bits = 0;
  for(let i = 1; i < 8; i++) if(p[U.indexOf(i + 1)] < 0) bits |= 1 << (i - 1);
  pats.add(bits);
}
const allEven = [...pats].every(x => parity(x) === 0);
const stabCount = GE.filter(p => p[U.indexOf(1)] === 1).length;
console.log(`  |Inn| = ${Inn.size};  distinct sign patterns: ${pats.size}, all even-weight: ${allEven};  stabilizer of +e₀ in Mlt: ${stabCount} (orbit 16 × stab = ${16 * stabCount})`);
t('FM2 the inner world is measured twice, agreeing: the conjugations generate Inn of order 64 = the stabilizer of the real unit (orbit–stabilizer: 16 units × 64 = 1024) — and its action on the 7 axes is EXACTLY the even-weight sign flips. Inner maps cannot reflect: the loop\'s own conjugations are forced orientation-preserving. The inner world is the rotation side, not the reflection side.', Inn.size === 64 && pats.size === 64 && allEven && stabCount === 64);

// ── FM3 — Aut = 1344: the phantom-matrix group is the loop's symmetry group ──
console.log('══ FM3 — Aut(Cayley loop) = 1344 = 8 lifts × GL(3,2) ══');
const imgs = []; for(let i = 1; i < 8; i++){ imgs.push(i + 1); imgs.push(-(i + 1)); }
const idxOf = u => Math.abs(u) - 1;
let autCount = 0;
for(let i1 = 0; i1 < 14; i1++) for(let i2 = 0; i2 < 14; i2++) for(let i4 = 0; i4 < 14; i4++){
  const b1 = idxOf(imgs[i1]), b2 = idxOf(imgs[i2]), b4 = idxOf(imgs[i4]);
  const f = x => ((x & 1) ? b1 : 0) ^ ((x & 2) ? b2 : 0) ^ ((x & 4) ? b4 : 0);
  const seen = new Set(); let inj = true;
  for(let x = 1; x < 8; x++){ const y = f(x); if(seen.has(y) || y === 0) inj = false; seen.add(y); }
  if(!inj) continue;
  const sgn = { 1: imgs[i1] > 0 ? 1 : -1, 2: imgs[i2] > 0 ? 1 : -1, 4: imgs[i4] > 0 ? 1 : -1 };
  const derive = (a, b) => {
    const p = basisMul(a, b, N), q = basisMul(f(a), f(b), N);
    return sgn[a] * sgn[b] * q.sign * p.sign;
  };
  sgn[3] = derive(1, 2); sgn[5] = derive(1, 4); sgn[6] = derive(2, 4); sgn[7] = derive(3, 4);
  const phi = u => { const s = u < 0 ? -1 : 1, i = Math.abs(u) - 1;
    return i === 0 ? u : s * sgn[i] * (f(i) + 1); };
  let ok = true;
  outer: for(const u of U) for(const v of U)
    if(phi(uMul(u, v)) !== uMul(phi(u), phi(v))){ ok = false; break outer; }
  if(ok) autCount++;
}
console.log(`  automorphisms enumerated: ${autCount} = ${autCount / 8} collineations × 8 sign-lifts`);
t('FM3 the corpus\'s own phantom number, identified: Aut(Cayley loop) = 1344, enumerated by images of the F₂-basis {e₁,e₂,e₄} — exactly 8 sign-lifts per Fano collineation (GL(3,2) = 168). The 1344 signed automorphisms the deep floor measured are the loop\'s symmetry group. The phantom Matrix was always the automorphism group of the door\'s object.', autCount === 1344);

// ── FM4 — the boundary: Inn ∩ Aut = identity + the 7 line-flips ──────────────
console.log('══ FM4 — the pseudo-automorphism gap: Inn ∩ Aut = 8 ══');
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const isAut = p => {
  for(const u of U) for(const v of U)
    if(p[U.indexOf(uMul(u, v))] !== uMul(p[U.indexOf(u)], p[U.indexOf(v)])) return false;
  return true;
};
const autPatterns = [];
for(const p of Inn.values()){
  if(isAut(p)){
    let bits = 0;
    for(let i = 1; i < 8; i++) if(p[U.indexOf(i + 1)] < 0) bits |= 1 << (i - 1);
    autPatterns.push(bits);
  }
}
const lineComplements = LINES.map(L => {
  let bits = 0;
  for(let i = 1; i < 8; i++) if(!L.includes(i)) bits |= 1 << (i - 1);
  return bits;
});
const exact = autPatterns.length === 8 && autPatterns.includes(0) &&
  lineComplements.every(b => autPatterns.includes(b));
console.log(`  inner automorphisms: ${autPatterns.length}/64;  patterns: ${autPatterns.map(b => b.toString(2).padStart(7, '0')).join(', ')};  = identity + 7 line-complement flips: ${exact}`);
t('FM4 the boundary is sharp and geometric: only 8 of the 64 inner maps are true automorphisms — identity plus the SEVEN line-complement reflections (fix a quaternion subalgebra, negate its complement). In a group every inner map is an automorphism; the loop\'s non-associativity opens a real gap — 8/64 — and the true inner symmetries are exactly the ℍ-reflections, one per Fano line.', autPatterns.length === 8 && exact);

// ── FM5 — verdict ────────────────────────────────────────────────────────────
console.log('══ VERDICT ══');
console.log('  THE COMPLETE SYMMETRY EDIFICE OF THE CAYLEY LOOP:');
console.log('   • action:  Mlt = ⟨L,R⟩ = 1024 = 2¹⁰ (contains the Pauli 128 on the left);');
console.log('   • inner:   Inn = 64 = even sign flips — orientation-preserving inner maps;');
console.log('   • symmetry: Aut = 1344 = 8 × 168 — the corpus\'s phantom-matrix group;');
console.log('   • boundary: Inn ∩ Aut = 8 = {I} + the 7 ℍ-reflections.');
t('VERDICT the symmetry story is closed and it lands on the corpus\'s own numbers: the object\'s full action on itself is a 2-group of order 1024; its inner world is the even sign flips — the orientation-preserving side; its true symmetry group is exactly the 1344 the deep floor already counted as the phantom matrix — now identified as Aut of the door\'s object; and the measured boundary Inn ∩ Aut = 8 is the pseudo-automorphism gap, a phenomenon groups cannot have. Action 1024, inner 64, symmetry 1344, meeting at 8: the associator\'s full group-theoretic anatomy.', pass === 4);

console.log(`\nfull-multiplication.probe — ${pass} passed, ${total - pass} failed`);
process.exit(pass === total ? 0 : 1);
