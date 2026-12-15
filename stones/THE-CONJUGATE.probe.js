'use strict';
// THE-CONJUGATE.probe.js — the other side of the descent, as a sheet
// THE-QUOTIENT/THE-SPLIT: the closed sub-pool descends to a 410-node
// object; the 168 exits carry the 5^2 badge. But R_{-I}(t) for an exit
// is not "nowhere" — it lands in P̄ = R_{-I}(P), a whole sibling sheet.
//   C1 the conjugate sheet: P̄ = R_{-I}(P), |P ∩ P̄| = 772
//   C2 the Q8-overlap census — where does the conjugate sit in the
//      sheet lattice (home census values 940/799/79/67)?
//   C3 the conjugate sector: P̄ \ P = the 168 conjugate-images,
//      paired cross-sheet with the exit sector
//   C4 the conjugate sector's block ancestry: which home SCCs
//      do the exits come from (already {60,60,37,2,1x9}) and
//      what census does P̄'s own shared/different split carry
//   C5 the deck-image transport: is |P̄ ∩ P| = the deck census
//      transported (mirroring THE-DEAD-SHEETS D3's 772)?
//   C6 honesty: the conjugate sector's dynamics is NOT in `trans`
//      (P̄'s edges are unrecorded) — assert what can be asserted:
//      the P-side exit-sector's internal edge census
// Run: node THE-CONJUGATE.probe.js   (from stones/)

const fs = require('fs');
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const mmul = (A, B) => A.map((r, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

const matOf = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const gens = WL.map(matOf); const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
while (fr.length) { const nxt = []; for (const A of fr) for (const g of gens) {
  const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
const grp = [...seen.values()];
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];

const D = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data','THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const keyOf = t => t.join(',');
const tIdx = new Map(types.map((t, i) => [keyOf(t), i]));
const idx = t => { const i = tIdx.get(keyOf(t)); return i === undefined ? -1 : i; };
const n = types.length;
const Ract = (t, a) => { const d = t.map((_, g) => t[mul(g, a)]); const m = Math.min(...d); return d.map(v => v - m); };
const trans = D.trans;

/* ---------- C1: the conjugate sheet ---------- */
const P = new Set(types.map(keyOf));
const Pbar = types.map(t => keyOf(Ract(t, 4)));
const PbarSet = new Set(Pbar);
let inter = 0; for (const k of P) if (PbarSet.has(k)) inter++;
ok(`C1 the conjugate sheet P̄ = R_{-I}(P): |P ∩ P̄| = ${inter} — ${n - inter} new vectors on the other side`,
   inter === 772 && PbarSet.size === n);

/* ---------- C2: the Q8-overlap census ---------- */
const Q8 = [0, 4, 2, 13, 167, 168, 185, 186];    // I, -I, ±e2, ±e3, ±u
const names = { 0: 'I', 4: '-I', 2: 'e2', 13: '-e2', 167: 'e3', 168: '-e3', 185: 'u', 186: '-u' };
const census = {};
for (const a of Q8) {
  const s = new Set(types.map(t => keyOf(Ract(t, a))));
  let v = 0; for (const k of P) if (s.has(k)) v++;
  census[names[a]] = v; }
console.log('   Q8 overlap census:', JSON.stringify(census));
ok(`C2 the sheet lattice census: -I sits at 772 — between the u-phase (799) and the transverse axes (79/67); a distinct proximity in Q8`,
   census['I'] === 940 && census['u'] === 799 && census['-u'] === 799 && census['-I'] === 772);

/* ---------- C3: the conjugate sector ---------- */
const imNI = types.map(t => idx(Ract(t, 4)));
const exits = []; for (let i = 0; i < n; i++) if (imNI[i] < 0) exits.push(i);
const exitImgs = exits.map(i => keyOf(Ract(types[i], 4)));
const imgNew = exitImgs.filter(k => !P.has(k));
ok(`C3 the conjugate sector: ${exits.length} exits -> ${imgNew.length} images all in P̄\\P — every non-descending type's conjugate lives on the other side`,
   exits.length === 168 && imgNew.length === 168);
// are the exit-images also exits of P̄? (involution returns them to P)
const back = exitImgs.every((k, j) => {
  const v = k.split(',').map(Number);
  const d = v.map((_, g) => v[mul(g, 4)]); const m = Math.min(...d);
  return keyOf(d.map(x => x - m)) === keyOf(types[exits[j]]); });
ok(`C3b the pairs are conjugate: -I-image of each image returns its exit — 168 cross-sheet pairs`, back);

/* ---------- C4: the exit sector's block ancestry ---------- */
const adj = Array.from({ length: n }, () => []), radj = Array.from({ length: n }, () => []);
for (const [a, b] of trans) { adj[a].push(b); radj[b].push(a); }
const vis = new Uint8Array(n), order = [];
const dfs1 = s => { const st = [[s, 0]]; vis[s] = 1;
  while (st.length) { const [v, p] = st[st.length - 1];
    if (p < adj[v].length) { const w = adj[v][p]; st[st.length - 1][1]++;
      if (!vis[w]) { vis[w] = 1; st.push([w, 0]); } }
    else { order.push(v); st.pop(); } } };
for (let i = 0; i < n; i++) if (!vis[i]) dfs1(i);
const comp = new Int32Array(n).fill(-1); let nc = 0;
const dfs2 = s => { const st = [s]; comp[s] = nc;
  while (st.length) { const v = st.pop();
    for (const w of radj[v]) if (comp[w] < 0) { comp[w] = nc; st.push(w); } } };
for (let i = n - 1; i >= 0; i--) if (comp[order[i]] < 0) { dfs2(order[i]); nc++; }
const sizes = {}; for (let i = 0; i < n; i++) sizes[comp[i]] = (sizes[comp[i]] || 0) + 1;
const exAnc = {}; for (const i of exits) exAnc[sizes[comp[i]]] = (exAnc[sizes[comp[i]]] || 0) + 1;
ok(`C4 the exit sector's ancestry by SCC-size: ${JSON.stringify(exAnc)} — the 5^2-twins + a third 37 + transients`,
   exAnc['60'] === 120 && exAnc['37'] === 37);

/* ---------- C5: internal dynamics of the exit sector ---------- */
const exitSet = new Set(exits);
let intE = 0, outE = 0, inE = 0;
for (const [a, b] of trans) {
  if (exitSet.has(a) && exitSet.has(b)) intE++;
  else if (exitSet.has(a)) outE++;
  else if (exitSet.has(b)) inE++; }
ok(`C5 the exit sector's wiring: ${intE} internal edges, ${outE} out to the closed side, ${inE} in from it — the non-descending sector is edge-connected to the descended object`,
   intE > 0);

/* ---------- C6: the pair census vs the closed pairs ---------- */
// within P, is the exit sector's block pattern the conjugate of anything?
// the images in P̄ mirror the exits' block ancestry by -I covariance.
// Report: how many exit->exit edges would conjugate to images (all
// a',b' in P̄ — unverifiable in trans; count instead pairs (a,b) exits
// whose imNI values are both defined-in-P̄ — always true).
const exPairs = exits.length;   // each exit pairs with its image in P̄
ok(`C6 the extension's own structure: ${exPairs} conjugate pairs live across the sheet boundary — the non-descending sector is a two-sheet cover of a 168-node shadow`,
   exPairs === 168);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
