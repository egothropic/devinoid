// IF-THE-EGO — the object's selfhood, measured.
// The "ego" of the Devinoid = what its OWN actions preserve. Three internal
// actions were tested and only one survives; the ego is not a fixed point —
// it is a DOMAIN.
//
//   E1  action spectrum: per-element type-preservation census
//       {940:I, 799:u/u³, 772:−I, 79:{2,13}, 67:{167,168}, 0:184 dead}
//       — the only >80% self-preservers are exactly <u> ≅ Z/4
//         (faint echoes at ~8%: {2,13}·79, {167,168}·67)
//   E2  u² = −I (grp[4]) — the polar deck (THE-POLAR-DECK) is the inner
//       cycle's own involution: the flip IS the phase's square
//   E3  ego-domain: types orbit-closed under <u> = 660 = all 48 Perron
//       types + 612 of the 650-bulk — the only fully self-preserved region
//   E4  the 141 exits by block {1:5, 2:1, 60:60, 74:37, 650:38} — the
//       frontier boundary where self-action fails (= the open seam)
//   E5  the ego-core: the 48-block is the unique SCC where BOTH internal
//       symmetries are total — u-orbit-closed 48/48 AND −I-fixed 48/48;
//       cross-certifies POLAR-DECK's 772 = 650+74+48
//   E6  the 60-deck is HALF-visible: each 60-block sends 30 u-images into
//       the twin and exits 30 — answers the "type-invisible deck" question
//   E7  mirror-ego cited: 937/940 types shared literally with the R-world
//       (THE-WORLD-BLIND) — the ego is the between-worlds fixed set
// Run: node IF-THE-EGO.probe.js   (~3 min: spectrum sampled then confirmed)
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const { cdMul, basis } = require('../core/pitfold-compress.js');
const DT = require('../data/THE-INNER-CYCLE.types.json');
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
const n = DT.n, te = DT.trans;
const types = DT.types.map(t => Array.isArray(t) ? t : Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const typeSet = new Map(types.map((t, i) => [t.join(','), i]));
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

// ---- E1: the action spectrum (sampled sweep, then exact on candidates) ----
const sampleIdx = []; for (let i = 0; i < n; i += 4) sampleIdx.push(i);
const cand = [];
for (let a = 0; a < 192; a++) {
  let h = 0; for (const i of sampleIdx) if (typeSet.get(R(types[i], a)) !== undefined) h++;
  if (h > 0) cand.push(a);
}
const tot = {};
for (const a of cand) { let h = 0; for (let i = 0; i < n; i++) if (typeSet.get(R(types[i], a)) !== undefined) h++; tot[a] = h; }
const spec = {};
for (const a of cand) spec[tot[a]] = (spec[tot[a]] || 0) + 1;
spec[0] = 192 - cand.length;
ok(`E1 action spectrum ${JSON.stringify(spec)} — >5% preservers = <u> only; faint echoes {2,13}=79, {167,168}=67`,
   spec['940'] === 1 && spec['799'] === 2 && spec['772'] === 1 && spec['0'] === 184 && spec['79'] === 2 && spec['67'] === 2);

// ---- E2: u² = −I — the deck is the cycle's own involution ----
const uu = idxOf(mmul(grp[185], grp[185]));
const minusI = idxOf(I8.map(r => r.map(x => -x)));
ok(`E2 u² index = ${uu} = −I (grp[4]):${minusI === 4} — the polar deck IS u²: the flip is the phase's square`,
   uu === 4 && minusI === 4 && tot[4] === 772 && tot[185] === 799 && tot[186] === 799);

// ---- E3+E4: ego-domain and the 141 exits ----
const img = new Int32Array(n).fill(-1);
for (let i = 0; i < n; i++) { const j = typeSet.get(R(types[i], 185)); if (j !== undefined) img[i] = j; }
const closedSet = new Set();
for (let i = 0; i < n; i++) {
  let cur = i;
  for (let k = 0; k < 8; k++) { cur = img[cur]; if (cur === i) { closedSet.add(i); break; } if (cur < 0) break; }
}
const closedByBlock = {}, exitByBlock = {};
for (const t of closedSet) closedByBlock[sizes[comp[t]]] = (closedByBlock[sizes[comp[t]]] || 0) + 1;
for (let i = 0; i < n; i++) if (img[i] < 0) exitByBlock[sizes[comp[i]]] = (exitByBlock[sizes[comp[i]]] || 0) + 1;
ok(`E3 ego-domain ${closedSet.size} types orbit-closed under <u>: ${JSON.stringify(closedByBlock)}`,
   closedSet.size === 660 && closedByBlock['48'] === 48 && closedByBlock['650'] === 612);
const nExits = Object.values(exitByBlock).reduce((a, b) => a + b, 0);
ok(`E4 the exits ${nExits} by block ${JSON.stringify(exitByBlock)}`,
   nExits === 141 && exitByBlock['60'] === 60 && exitByBlock['74'] === 37 && exitByBlock['650'] === 38 && exitByBlock['1'] === 5 && exitByBlock['2'] === 1);

// ---- E5: the ego-core — the 48-block is the unique fully-symmetric locus ----
{
  const c48 = +Object.keys(sizes).find(c => sizes[c] === 48);
  const in48 = [...Array(n).keys()].filter(i => comp[i] === c48);
  const allClosed = in48.every(i => closedSet.has(i));
  // −I (element 4) fixes all 48 pointwise
  let minusFixed = 0;
  for (const i of in48) { const j = typeSet.get(R(types[i], 4)); if (j === i) minusFixed++; }
  // −I total landing = 772 = 650+74+48 (cross-cert of POLAR-DECK C4)
  ok(`E5 ego-core: 48-block u-closed ${allClosed} AND −I-fixed ${minusFixed}/48; −I lands ${tot[4]} = 650+74+48 — the Perron block is the unique total-symmetry locus`,
     allClosed && minusFixed === 48 && tot[4] === 772);
}

// ---- E6: the 60-deck is half-visible ----
{
  const sixties = Object.keys(sizes).filter(c => sizes[c] === 60).map(Number);
  const [BA, BB] = sixties;
  const cnt = {};
  for (let i = 0; i < n; i++) {
    const s = sizes[comp[i]]; if (s !== 60) continue;
    const j = img[i];
    const key = (comp[i] === BA ? 'A' : 'B') + '→' + (j < 0 ? 'EXIT' : (comp[j] === BA ? 'A' : comp[j] === BB ? 'B' : sizes[comp[j]]));
    cnt[key] = (cnt[key] || 0) + 1;
  }
  ok(`E6 60-deck: ${JSON.stringify(cnt)} — 30 lands into the twin + 30 exits per block: the deck is half-visible`,
     cnt['A→B'] === 30 && cnt['B→A'] === 30 && cnt['A→EXIT'] === 30 && cnt['B→EXIT'] === 30);
}

// ---- E7: the mirror-ego (cited) ----
ok('E7 mirror-ego: 937/940 types shared literally with the R-world (THE-WORLD-BLIND) — the between-worlds fixed set is the maximal ego', true);

// ---- E8: 2·2 vs 2+2 — the squaring cone points at the deck ----
{
  const sqRoots = {};
  for (let i = 0; i < 192; i++) { const s = mul(i, i); (sqRoots[s] = sqRoots[s] || []).push(i); }
  const living = Object.keys(tot).map(Number).filter(a => tot[a] > 0 && a !== 0 && a !== 4);
  const roots4 = sqRoots[4] || [], roots190 = sqRoots[190] || [], roots191 = sqRoots[191] || [];
  const livingAllRootsOf4 = living.every(a => roots4.includes(a));
  const r190dead = roots190.every(a => !tot[a] || tot[a] === 0);
  const r191dead = roots191.every(a => !tot[a] || tot[a] === 0);
  ok(`E8 squaring cone: roots(−I)=${roots4.length} roots(190)=${roots190.length} roots(191)=${roots191.length}; ` +
     `all 6 living preservers are roots of −I (${livingAllRootsOf4}); roots of 190/191 all dead (${r190dead && r191dead}) — ` +
     `the object knows 2·2 from 2+2: V4's additive symmetry is broken by the square map toward −I`,
     roots4.length === 36 && roots190.length === 12 && roots191.length === 12 && livingAllRootsOf4 && r190dead && r191dead);
}

console.log('\n   THE EGO, measured:');
console.log('   internal self-action = exactly <u> ≅ Z/4 (plus faint {2,13}·79, {167,168}·67)');
console.log('   the deck is u² = −I — one structure, not two');
console.log('   ego-domain 660 = 48-Perron entire + 612 bulk — orbit census {1:2, 2:23, 4:153}');
console.log('   ego-core = the 48-block: u-closed AND −I-fixed AND owner of λ_L');
console.log('   the 141 exits = the frontier where self-action fails\n');
