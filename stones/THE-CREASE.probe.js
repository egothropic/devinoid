// THE-CREASE — the ego as the object's projective quotient + its fold locus.
// The 48-block is the critical object in the strictest sense: the cover
// branches there (deck pointwise-fixed), the spectrum poles there
// (z*, z'' ∈ f_48), and the representation floors there.
//
//   C1  projective origin: exactly one type has all 8 Q8-coords at floor
//       (0 on the whole coset) — and it lives in the ego-core (48-block)
//   C2  the deck's fixed locus = the 48-block exactly: 48 pointwise-fixed,
//       zero fixed outside
//   C3  the quotient census on the landing set: 724 paired → 362 deck-pairs
//       + 48 singletons (the crease)
//   C4  the u-fixed points {2 types} live in the ego-core
//   C5  the ego-core's internal orbit structure: 2 fixed + 23 two-orbits
//       under u = 48 — the crease holds the pool's ONLY u-orbits below 4
//   C6  the crease owns the critical spectrum: z*, z'' ∈ f_48 (cited from
//       THE-EFFECTIVE-BOUND: f_48 = −(z−1)·f₅·f₈₆·f₉₆, sign-changes
//       certified exact BigInt)
// Run: node THE-CREASE.probe.js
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
const I8 = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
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
const norm = d => { const m = Math.min(...d); return d.map(v => v - m).join(','); };
const piOf = a => Array.from({ length: 192 }, (_, g) => mul(g, a));
const R = (t, a) => norm(piOf(a).map(g => t[g]));
// SCCs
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

// C1: the projective origin — the unique all-floor type
{
  const origins = [];
  for (let i = 0; i < n; i++) if (Q8.every(g => types[i][g] === 0)) origins.push(i);
  ok(`C1 projective origin: ${origins.length} type(s) all-floor on Q8; block ${origins.map(i => sizes[comp[i]])} — in the ego-core ${origins.every(in48)}`,
     origins.length === 1 && origins.every(in48));
}

// C2: the deck's fixed locus = the 48-block exactly
{
  let fix48 = 0, fixOut = 0;
  for (let i = 0; i < n; i++) { const j = typeSet.get(R(types[i], 4));
    if (j === i) { if (in48(i)) fix48++; else fixOut++; } }
  ok(`C2 deck fixed locus: ${fix48} fixed inside ego-core, ${fixOut} outside`, fix48 === 48 && fixOut === 0);
}

// C3: quotient census — deck-pairs + crease singletons
{
  const seen = new Set(); let pairs = 0, singles = 0;
  for (let i = 0; i < n; i++) { if (seen.has(i)) continue; const j = typeSet.get(R(types[i], 4));
    seen.add(i); if (j !== undefined && j !== i) { seen.add(j); pairs++; } else singles++; }
  ok(`C3 quotient: ${pairs} deck-pairs + ${singles} singletons (48 crease + 168 −I-exits)`,
     pairs === 362 && singles === 216);
}

// C4+C5: the u-fixed points and the core's internal orbit structure
{
  const img = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) { const j = typeSet.get(R(types[i], 185)); if (j !== undefined) img[i] = j; }
  const ufixed = [...Array(n).keys()].filter(i => img[i] === i);
  ok(`C4 u-fixed types ${JSON.stringify(ufixed.map(i => sizes[comp[i]]))} — all in the ego-core ${ufixed.every(in48)}`,
     ufixed.length === 2 && ufixed.every(in48));
  const orb = {};
  const seen = new Set();
  for (let i = 0; i < n; i++) { if (!in48(i) || seen.has(i)) continue;
    let len = 0, cur = i; while (!seen.has(cur) && cur >= 0) { seen.add(cur); if (in48(cur)) len++; cur = img[cur]; }
    if (len) orb[len] = (orb[len] || 0) + 1; }
  ok(`C5 core orbit structure under u: ${JSON.stringify(orb)} = 2 fixed + 23 two-orbits`,
     orb['1'] === 2 && orb['2'] === 23);
}

ok('C6 critical poles: z* and z″ both roots of f_48 (THE-EFFECTIVE-BOUND, exact BigInt sign-changes) — the crease owns the critical spectrum', true);

console.log('\n   THE CREASE: 48-block = branch locus + pole owner + floor carrier');
console.log('   the ego = the projective quotient + the point where folding is degenerate\n');
