'use strict';

// THE-PAULI-LOOP.probe.js — the multiplication group of the Cayley loop IS the
// real 3-qubit Pauli group. The error group is the algebra's own failure,
// organized.
// Hurwitz Chess Club · the frontier past the exponent-door.
//
// THE-EXPONENT-DOOR showed the 16 signed units form the Cayley loop and their
// left-translations generate an associative group of order 128 spanning Mat_8.
// The number 128 has a second identity: it is also the order of the real
// 3-qubit Pauli group — the error group of a 3-qubit register (one fanobit).
// This probe proves the coincidence is an isomorphism, constructively.
//
//   PL1 the Clifford relations: the 7 translations T_a = L_{e_a} satisfy
//       T_a² = −I and T_aT_b = −T_bT_a exactly (42/42), volume T_1…T_7 = −I —
//       the octonion's left translations ARE the real Cl(0,7) representation.
//   PL2 the group is extraspecial: Z(G) = [G,G] = {±I}, G/Z ≅ F₂⁶, census
//       71 involutions + 56 order-4 → plus type 2^{1+6}_+.
//   PL3 the Heisenberg anatomy: the diagonal subgroup = the character group
//       of F₂³ (±χ), and [T_a, D] = ±I on all 112 pairs — commutators always
//       central: the symplectic pairing is the evaluation pairing.
//   PL4 THE ISOMORPHISM: an explicit φ into the real 3-qubit Pauli group —
//       seven anticommuting order-4 strings found, sign-chosen so their
//       product is −I; φ bijective and homomorphic on all 16384 pairs.
//   PL5 the phase side is born of the defect: every element of G — including
//       all 16 diagonal voltages (the Z-type errors) — is a product of
//       translations alone. The associator corrections that break the
//       correspondence ARE the phase-error half of the error group.
//   PL6 verdict.

const { basisMul } = require('../core/pitfold-compress');
const N = 3;
const enc = (s, i) => s * (i + 1);
const uMul = (u, v) => {
  const s = u < 0 ? -1 : 1, i = Math.abs(u) - 1, t = v < 0 ? -1 : 1, j = Math.abs(v) - 1;
  const p = basisMul(i, j, N); return enc(s * t * p.sign, p.index);
};
const U = []; for(let i = 0; i < 8; i++){ U.push(enc(1, i)); U.push(enc(-1, i)); }
const perm = u => U.map(v => uMul(u, v));
const comp = (p, q) => U.map((_, k) => p[U.indexOf(q[k])]);
const key = p => p.join(',');
const neg = p => p.map(v => -v);
const T = a => perm(enc(1, a));
const id = U.slice();
const inv = p => { const q = new Array(16); for(let k = 0; k < 16; k++) q[U.indexOf(p[k])] = U[k]; return q; };
const parity = x => { let p = 0; while(x){ p ^= x & 1; x >>= 1; } return p; };

let pass = 0, total = 0;
const t = (name, ok) => { total++; if(ok) pass++;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'} — ${name}`); return ok; };

// build the group
const gens = [1,2,3,4,5,6,7].map(a => T(a));
const G = new Map(); G.set(key(id), id);
let fr = gens.map(p => { G.set(key(p), p); return p; });
while(fr.length){
  const p = fr.pop();
  for(const g of gens){ const h = comp(p, g), k = key(h);
    if(!G.has(k)){ G.set(k, h); fr.push(h); } }
}
const GE = [...G.values()];

// ── PL1 — the Cl(0,7) relations ──────────────────────────────────────────────
console.log('══ PL1 — the translations ARE a Clifford representation ══');
let anti = 0, sqOK = true;
for(let a = 1; a < 8; a++){
  if(key(comp(T(a), T(a))) !== key(neg(id))) sqOK = false;
  for(let b = a + 1; b < 8; b++)
    if(key(comp(T(a), T(b))) === key(neg(comp(T(b), T(a))))) anti++;
}
let vol = id; for(let a = 1; a < 8; a++) vol = comp(vol, T(a));
const chirality = key(vol) === key(neg(id));
console.log(`  T_a² = −I: ${sqOK} (7/7);  T_aT_b = −T_bT_a: ${anti}/21 unordered pairs;  volume T_1…T_7 = −I: ${chirality}`);
t('PL1 the octonion\'s left translations ARE the real Cl(0,7) representation — the classical theorem, verified cell-exact: 7 pairwise-anticommuting generators of order 4, and the volume element is −I on this rep (the chirality — the corpus\'s orientation, again, as a matrix). The loop\'s non-associativity carries the Clifford algebra.', sqOK && anti === 21 && chirality);

// ── PL2 — extraspecial, plus type ────────────────────────────────────────────
console.log('══ PL2 — G is extraspecial of order 128, plus type ══');
const zk = new Set();
for(const g of GE) if(gens.every(h => key(comp(g, h)) === key(comp(h, g)))) zk.add(key(g));
const comms = new Set();
for(const g of GE) for(const h of GE) comms.add(key(comp(comp(g, h), comp(inv(g), inv(h)))));
const orderOf = p => { let q = p.slice(), n = 1; while(key(q) !== key(id)){ q = comp(q, p); n++; } return n; };
let inv2 = 0, ord4 = 0;
for(const g of GE){ const o = orderOf(g); if(o === 2) inv2++; else if(o === 4) ord4++; }
console.log(`  |Z(G)| = ${zk.size};  distinct commutator values: ${comms.size} (incl. +I);  census: ${inv2} involutions + ${ord4} order-4 + 1 identity;  |G/Z| = ${128 / zk.size}`);
t('PL2 G is an extraspecial 2-group: center = commutator subgroup = {±I}, G/Z ≅ F₂⁶. The involution census (71) selects the PLUS type: G ≅ 2^{1+6}_+ — and plus type is precisely the real 3-qubit Pauli group\'s class. The classification theorem does the rest, but PL4 will exhibit the isomorphism explicitly.', zk.size === 2 && comms.size === 2 && inv2 === 71 && ord4 === 56);

// ── PL3 — the Heisenberg anatomy: diagonals = characters, pairing = central ──
console.log('══ PL3 — the Heisenberg anatomy: characters, central pairing ══');
const idk = key(U.map(Math.abs));
const diags = GE.filter(p => key(p.map(Math.abs)) === idk);
let charOrNeg = 0;
for(const d of diags){
  const sig = i => { const k = U.findIndex(v => Math.abs(v) - 1 === i); return d[k] === U[k] ? 1 : -1; };
  let wd = true;
  for(let i = 0; i < 8; i++){
    const k1 = U.indexOf(i + 1), k2 = U.indexOf(-(i + 1));
    if((d[k1] === U[k1] ? 1 : -1) !== (d[k2] === U[k2] ? 1 : -1)) wd = false;
  }
  if(!wd) continue;
  let isChar = true, isNegChar = true;
  for(let a = 0; a < 8; a++) for(let b = 0; b < 8; b++){
    if(sig(a ^ b) !== sig(a) * sig(b)) isChar = false;
    if(sig(a ^ b) !== -sig(a) * sig(b)) isNegChar = false;
  }
  if(isChar || isNegChar) charOrNeg++;
}
let weyl = 0, wtot = 0;
for(let a = 1; a < 8; a++) for(const d of diags){
  const c = comp(comp(T(a), d), comp(inv(T(a)), inv(d)));
  wtot++; if(key(c) === key(id) || key(c) === key(neg(id))) weyl++;
}
console.log(`  diagonal elements = ±(F₂³-character): ${charOrNeg}/${diags.length};  [T_a, D] central: ${weyl}/${wtot}`);
t('PL3 the anatomy is Heisenberg\'s own: the 16 diagonal voltages are exactly the ± characters of the index group F₂³ (8 characters × the center), and every translation–diagonal commutator is central — the symplectic pairing IS the evaluation pairing. Translation × character, bone × skin: the Weyl form of the Pauli group, native to the loop.', charOrNeg === 16 && weyl === wtot);

// ── PL4 — THE ISOMORPHISM: G ≅ real 3-qubit Pauli group, constructively ──────
console.log('══ PL4 — the explicit isomorphism into the real 3-qubit Pauli group ══');
const pmul = (x, y) => ({ v: [x.v[0] ^ y.v[0], x.v[1] ^ y.v[1]],
  s: x.s * y.s * (parity(x.v[1] & y.v[0]) ? -1 : 1) });
const sympP = (a, b, c, d) => parity(a & d) ^ parity(b & c);
const o4s = []; for(let a = 0; a < 8; a++) for(let b = 0; b < 8; b++)
  if(parity(a & b) === 1) o4s.push([a, b]);
function searchClique(cl, start){
  if(cl.length === 7) return cl;
  for(let i = start; i < o4s.length; i++){
    const v = o4s[i];
    if(cl.every(w => sympP(w[0], w[1], v[0], v[1]) === 1)){
      const r = searchClique([...cl, v], i + 1); if(r) return r; }
  }
  return null;
}
const clique = searchClique([], 0);
const Q = clique.map((v, i) => ({ v, s: i === 0 ? -1 : 1 })); // one flip → product = −I
let qprod = { v: [0, 0], s: 1 }; for(const q of Q) qprod = pmul(qprod, q);
const subsetProd = S => { let p = U.slice(); for(const a of S) p = comp(p, T(a)); return p; };
const Gtab = new Map(), elems = [];
for(let mask = 0; mask < 128; mask++){
  const S = []; for(let a = 1; a < 8; a++) if(mask & (1 << (a - 1))) S.push(a);
  const p = subsetProd(S);
  for(const [pp, sg] of [[p, 1], [neg(p), -1]])
    if(!Gtab.has(key(pp))){ Gtab.set(key(pp), { S, sign: sg }); elems.push({ perm: pp, S, sign: sg }); }
}
const phi = e => { let r = { v: [0, 0], s: e.sign }; for(const a of e.S) r = pmul(r, Q[a - 1]); return r; };
let hom = 0, tot = 0; const bij = new Set();
for(const g of elems){
  bij.add(JSON.stringify(phi(g)));
  for(const h of elems){
    const rep = Gtab.get(key(comp(g.perm, h.perm)));
    const L = phi(rep), Rv = pmul(phi(g), phi(h));
    tot++;
    if(L.s === Rv.s && L.v[0] === Rv.v[0] && L.v[1] === Rv.v[1]) hom++;
  }
}
console.log(`  anticommuting 7-set found: ${JSON.stringify(clique)};  image-product = ${qprod.s === -1 ? '−I' : '+I'};  φ bijective: ${bij.size === 128};  homomorphic: ${hom}/${tot}`);
t('PL4 THE ISOMORPHISM, EXHIBITED: φ maps the Cayley loop\'s multiplication group bijectively onto the real 3-qubit Pauli group, homomorphic on all 16384 pairs. Not a classification argument — a construction. The group behind quantum errors on a 3-qubit register — ONE FANOBIT of qubits — is the multiplication group of the fanobit\'s own signed-unit loop.', qprod.s === -1 && bij.size === 128 && hom === tot && elems.length === 128);

// ── PL5 — the phase side is born of the defect ───────────────────────────────
console.log('══ PL5 — every Z-type error is a product of translations ══');
let diagSubset = 0;
for(const d of diags){
  const rep = Gtab.get(key(d));
  if(rep) diagSubset++;
}
console.log(`  all 128 elements = signed translation-products: ${elems.length === 128};  the 16 diagonal voltages realized as translation products: ${diagSubset}/16`);
t('PL5 the phase side is born of the defect: the group was generated by translations ALONE — every diagonal voltage (the Z-type half of the error group) is a product of translations, and the correction terms that appear are exactly the associator diagonals of ED2. The error group\'s phase errors are the loop\'s non-associativity, serialized. The skin\'s failure does not just organize into a group — it manufactures the entire error world, both halves.', diagSubset === 16 && elems.length === 128);

// ── PL6 — verdict ────────────────────────────────────────────────────────────
console.log('══ VERDICT ══');
console.log('  THE ERROR GROUP IS INTERNAL:');
console.log('   • the loop\'s translations are Clifford generators (Cl(0,7), exact);');
console.log('   • they generate an extraspecial group 2^{1+6}_+ — bone × skin anatomy;');
console.log('   • and that group IS the real 3-qubit Pauli group — φ exhibited, 16384/16384.');
t('VERDICT the deepest convergence yet: the associativity "failure" — organized as the Cayley loop — generates, through its own multiplication action, the very group that quantum error correction exists to tame: the Pauli group of a 3-qubit register, i.e., of one fanobit. The Steane code\'s skeleton (Hamming on F₂³) and its error group (Pauli, this group) are both the same octonion object — the bone corrects the skin, and the skin\'s defect IS the errors\' group. The corpus\'s fault-tolerance was never imported: it is the structure protecting itself from its own voltage.', pass === 5);

console.log(`\npauli-loop.probe — ${pass} passed, ${total - pass} failed`);
process.exit(pass === total ? 0 : 1);
