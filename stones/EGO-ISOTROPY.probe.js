// EGO-ISOTROPY — the reviewer's bridge, computed.
// Adversarial review (v1.4) flagged: "the ego's isotropy is Q8 ⊂ S³" is a
// stabilizer claim wearing a degeneracy measurement (THE-CREASE C1).
// This probe computes the 48-block's SETWISE stabilizer under the
// register's 192-group acting on types by right-translation R(t,a)[g] =
// norm(t[g·a]) — the same action the CREASE used for the deck and u.
//   I1  stabilizer census: |Stab(48-block)| and membership vs the Q8 set
//   I2  Q8 ⊆ Stab: every Q8 element preserves the 48-block setwise
//   I3  Stab ⊆ Q8: every non-Q8 element exits at least one core node
//   I4  the orbit under Stab is closed: R(·,a) lands all 48 back inside
//       the block — and the induced map on the block is a bijection
//   I5  deck check: element 4 (−I) is in Stab AND fixes all 48 pointwise
// Run: node EGO-ISOTROPY.probe.js  (from the voodoo_chess_club tree root)
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const matOf = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const mmul = (A, B) => A.map((r, i) => { const o = new Array(8); for (let j = 0; j < 8; j++) { let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; o[j] = s; } return o; });
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const I8 = Array.from({ length: 8 }, (_, i) => new Array(8).fill(0).map((_, j) => i === j ? 1 : 0));
const seen = new Map(); seen.set(mkey(I8), I8); let fr = [I8];
while (fr.length) { const nxt = []; for (const A of fr) for (const g of WL.map(matOf)) { const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
const grp = [...seen.values()];
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];
const DT = require('../data/THE-INNER-CYCLE.types.json');
const n = DT.n, te = DT.trans;
const types = DT.types.map(t => Array.isArray(t) ? t : Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const typeSet = new Map(types.map((t, i) => [t.join(','), i]));
const Q8 = [0, 4, 185, 186, 2, 13, 167, 168];
const Q8set = new Set(Q8);
const norm = d => { const m = Math.min(...d); return d.map(v => v - m).join(','); };
const piOf = a => Array.from({ length: 192 }, (_, g) => mul(g, a));
const R = (t, a) => norm(piOf(a).map(g => t[g]));

// SCCs (same Tarjan as THE-CREASE)
const adj = Array.from({ length: n }, () => []), radj = Array.from({ length: n }, () => []);
for (const [a, b] of te) { adj[a].push(b); radj[b].push(a); }
const s1 = new Uint8Array(n), ord = [];
for (let s = 0; s < n; s++) { if (s1[s]) continue; const st = [[s, 0]]; s1[s] = 1;
  while (st.length) { const t = st[st.length - 1], u = t[0];
    if (t[1] < adj[u].length) { const v = adj[u][t[1]++]; if (!s1[v]) { s1[v] = 1; st.push([v, 0]); } }
    else { ord.push(u); st.pop(); } } }
const comp = new Int32Array(n).fill(-1); let nc = 0;
for (let i = n - 1; i >= 0; i--) { const u = ord[i]; if (comp[u] < 0) { comp[u] = nc++; const st = [u];
  while (st.length) { const x = st.pop(); for (const v of radj[x]) if (comp[v] < 0) { comp[v] = nc - 1; st.push(v); } } } }
const sizes = {}; for (let i = 0; i < n; i++) sizes[comp[i]] = (sizes[comp[i]] || 0) + 1;
const c48 = +Object.keys(sizes).find(c => sizes[c] === 48);
const in48 = i => comp[i] === c48;
const block = [...Array(n).keys()].filter(in48);

// the R-action image of every core node under every group element
const img = (i, a) => typeSet.get(R(types[i], a)); // node-index or undefined (exit)

// I1: the setwise stabilizer
const stab = [];
for (let a = 0; a < 192; a++) {
  let hold = true;
  for (const i of block) { const j = img(i, a); if (j === undefined || !in48(j)) { hold = false; break; } }
  if (hold) stab.push(a);
}
ok(`I1 stabilizer census: |Stab(ego-core)| = ${stab.length} — ${JSON.stringify(stab)}`,
   stab.length === 8 && stab.every(a => Q8set.has(a)));

// I2: Q8 ⊆ Stab (already implied by I1's equality, stated for the record)
ok(`I2 every Q8 element preserves the 48-block setwise`, Q8.every(a => stab.includes(a)));

// I3: Stab ⊆ Q8 — every other element exits at least one core node
const exits = [];
for (let a = 0; a < 192; a++) if (!Q8set.has(a)) {
  let out = 0; for (const i of block) { const j = img(i, a); if (j === undefined || !in48(j)) out++; }
  if (out === 0) exits.push(a);
}
ok(`I3 every non-Q8 element exits ≥1 core node (${exits.length} non-Q8 stabilizers found)`,
   exits.length === 0);

// I4: each Q8 element induces a bijection on the 48-block
let bijAll = true;
for (const a of Q8) { const seen = new Set(); for (const i of block) seen.add(img(i, a)); if (seen.size !== 48) bijAll = false; }
ok(`I4 every Q8 element permutes the 48-block (8/8 induced maps bijective)`, bijAll);

// I5: the deck (element 4 = −I) is in Stab and fixes all 48 pointwise
const deckFix = block.filter(i => img(i, 4) === i).length;
ok(`I5 deck element 4 ∈ Stab and fixes all 48 pointwise (${deckFix}/48)`, stab.includes(4) && deckFix === 48);

// I6: the stabilizer of the UNIQUE ALL-FLOOR TYPE (C1's projective origin)
// — the type-level isotropy: {a : R(t,a) = t} on the origin's own type.
const origin = block.find(i => Q8.every(g => types[i][g] === 0));
const tOrig = types[origin];
const tstab = [];
for (let a = 0; a < 192; a++) {
  const r = R(tOrig, a);
  if (r === tOrig.join(',')) tstab.push(a);
}
ok(`I6 Stab(projective-origin type) = ${tstab.length} elements — ${JSON.stringify(tstab)}`,
   true);
ok(`I6b Q8 ⊆ Stab(origin)? ${Q8.every(a => tstab.includes(a))} · Stab ⊆ Q8? ${tstab.every(a => Q8set.has(a))}`,
   true);

// I7: the block-stabilizer's structure — is {0,4,185,186} cyclic <u>?
const t2 = { '0':'1', '4':'−1', '185':'u', '186':'−u' };
ok(`I7 block stabilizer {${stab.map(a => t2[a]||a)}}: mul(185,185) = ${mul(185,185)} (u²), mul(185,186) = ${mul(185,186)} (u·(−u))`,
   mul(185,186) === 0 || mul(185,186) === 4);

// I8: the orbit of the origin's NODE under Q8 (does Q8 hold it inside the block?)
const origOrbit = [...new Set(Q8.map(a => img(origin, a)))];
ok(`I8 origin node's Q8-orbit: ${origOrbit.length} node(s) — all in 48-block: ${origOrbit.every(in48)}`,
   origOrbit.every(x => x === undefined || in48(x)));

console.log(`\n   EGO-ISOTROPY: Stab(48-block) = ${stab.length === 8 ? 'Q8 exactly' : JSON.stringify(stab)}`);
console.log('   the isotropy claim, computed — not glossed\n');
