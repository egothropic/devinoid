'use strict';
// THE-ID.probe.js — the Id of the object: the growth drive (Perron
// direction) is blind to the ego's own deck, and it lives at the ego's
// critical edge, not in a mediating layer.
//   I1  the drive exists: power iteration on the 650-block converges to
//       a dominant eigenvector at lambda_2 = 2.048
//   I2  the Id is sheet-blind: v[mate(v)] = v[v] on all 325 deck-pairs
//   I3  the blindness is structural: the deck is a weight-preserving
//       automorphism of the block — T itself cannot see the exchange
//   I4  the Id dwells inside the I: the global Perron eigenvector's mass
//       per SCC — the drive concentrates at the ego-core (48-block)
//   I5  the containment inversion: the two dominant poles are both the
//       48-block's (the ego owns the critical edge outright)
//   I6  crease blindness is trivial: on 48 the deck is pointwise-fixed,
//       so there is nothing to be blind to — blindness is only a fact on
//       paired blocks (74, 650, 60s)
// Run: node THE-ID.probe.js   (from voodoo_chess_club/)
const fs = require('fs');
const { cdMul, basis } = require('/home/astrodomo/Hurwitz_Chess_Club/core/pitfold-compress.js');
let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

/* ---------- group machinery ---------- */
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const matOf = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const mmul = (A, B) => A.map((r, i) => { const o = new Array(8); for (let j = 0; j < 8; j++) { let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; o[j] = s; } return o; });
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const grp = (() => { const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
  while (fr.length) { const nxt = []; for (const A of fr) for (const g of WL.map(matOf)) {
    const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
  return [...seen.values()]; })();
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];

/* ---------- attractor graph + types ---------- */
const D = JSON.parse(fs.readFileSync('THE-INNER-CYCLE.types.json'));
const types = D.types.map(t => Array.isArray(t) ? t : Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const typeSet = new Map(types.map((t, i) => [t.join(','), i]));
const norm = d => { const m = Math.min(...d); return d.map(v => v - m).join(','); };
const piR = a => Array.from({ length: 192 }, (_, g) => mul(g, a));
const R = (t, a) => norm(piR(a).map(g => t[g]));
const n = D.n;
const adj = {}, radj = {}, wlist = {};
for (const [a, b, w] of D.trans) {
  (adj[a] = adj[a] || []).push(b); (radj[b] = radj[b] || []).push(a);
  (wlist[a + ',' + b] = wlist[a + ',' + b] || []).push(w); }
// dedupe adjacency (parallel edges share endpoints; M_z[i,j] = Σ z^Δ)
for (const a of Object.keys(adj)) adj[a] = [...new Set(adj[a])];
for (const b of Object.keys(radj)) radj[b] = [...new Set(radj[b])];
const mz = (a, b, z) => wlist[a + ',' + b].reduce((s, d) => s + Math.pow(z, d), 0);

/* ---------- SCC via Kosaraju ---------- */
const s1 = new Uint8Array(n), ord = [];
for (let s = 0; s < n; s++) { if (s1[s]) continue; const st = [[s, 0]]; s1[s] = 1;
  while (st.length) { const t = st[st.length - 1], u = t[0];
    if (t[1] < (adj[u] || []).length) { const v = adj[u][t[1]++]; if (!s1[v]) { s1[v] = 1; st.push([v, 0]); } }
    else { ord.push(u); st.pop(); } } }
const comp = new Int32Array(n).fill(-1); let nc = 0;
for (let i = n - 1; i >= 0; i--) { const u = ord[i]; if (comp[u] < 0) { comp[u] = nc++; const st = [u];
  while (st.length) { const x = st.pop(); for (const v of (radj[x] || [])) if (comp[v] < 0) { comp[v] = nc - 1; st.push(v); } } } }
const sizes = {}; for (let i = 0; i < n; i++) sizes[comp[i]] = (sizes[comp[i]] || 0) + 1;
const c650 = Number(Object.keys(sizes).find(c => sizes[c] === 650));
const c48 = Number(Object.keys(sizes).find(c => sizes[c] === 48));
const c74 = Number(Object.keys(sizes).find(c => sizes[c] === 74));
const comps60 = Object.keys(sizes).map(Number).filter(c => sizes[c] === 60);
const vertsOf = c => { const vs = []; for (let i = 0; i < n; i++) if (comp[i] === c) vs.push(i); return vs; };

/* ---------- mate map via equitable refinement (from THE-POLAR-DECK) ---------- */
function pairCover(c) {
  const ns = vertsOf(c), nset = new Set(ns);
  const inE = new Map(ns.map(v => [v, []])), outE = new Map(ns.map(v => [v, []]));
  for (const a of ns) for (const b of (adj[a] || [])) if (nset.has(b)) { inE.get(b).push(a); outE.get(a).push(b); }
  let cell = new Map(ns.map(v => [v, 0]));
  for (let it = 0; it < 400; it++) {
    const remap = new Map(), sig = new Map(); let c0 = 0;
    for (const v of ns) {
      const s = cell.get(v) + '|' + inE.get(v).map(a => cell.get(a) + ':' + wlist[a + ',' + v].sort((x,y)=>x-y).join('+')).sort().join(',')
              + '|' + outE.get(v).map(b => cell.get(b) + ':' + wlist[v + ',' + b].sort((x,y)=>x-y).join('+')).sort().join(',');
      if (!remap.has(s)) remap.set(s, c0++);
      sig.set(v, remap.get(s));
    }
    let same = true; for (const v of ns) if (sig.get(v) !== cell.get(v)) same = false;
    cell = sig; if (same) break;
  }
  const bc = new Map(); for (const v of ns) { const c2 = cell.get(v); if (!bc.has(c2)) bc.set(c2, []); bc.get(c2).push(v); }
  const mate = new Map();
  for (const vs of bc.values()) if (vs.length === 2) { mate.set(vs[0], vs[1]); mate.set(vs[1], vs[0]); }
  return { ns, nset, mate, cells: bc };
}
const isAuto = (ns, nset, mate) => {
  if (mate.size !== ns.length) return false;
  for (const v of ns) if (!nset.has(mate.get(v))) return false;
  for (const a of ns) {
    const ma = mate.get(a);
    const outs = new Map(); for (const b of (adj[a] || [])) if (nset.has(b)) outs.set(mate.get(b), wlist[a + ',' + b].slice().sort((x,y)=>x-y).join('+'));
    const outsM = new Map(); for (const b of (adj[ma] || [])) if (nset.has(b)) outsM.set(b, wlist[ma + ',' + b].slice().sort((x,y)=>x-y).join('+'));
    if (outs.size !== outsM.size) return false;
    for (const [k, w] of outs) if (outsM.get(k) !== w) return false; }
  return true; };

/* ---------- power iteration on the delay-weighted transfer matrix
M_z[i,j] = z^{Delta(i->j)} — the zeta's T(z): pole = rho(M_z) = 1 ------ */
function perron(vs, niter, z) {
  const idx = new Map(vs.map((v, i) => [v, i])), m = vs.length;
  let x = new Float64Array(m).fill(1 / Math.sqrt(m));
  for (let it = 0; it < niter; it++) {
    const y = new Float64Array(m);
    for (let i = 0; i < m; i++) { const a = vs[i];
      for (const b of (adj[a] || [])) { const j = idx.get(b); if (j !== undefined) y[j] += x[i] * mz(a, b, z); } }
    let s = 0; for (let i = 0; i < m; i++) s += y[i] * y[i];
    s = Math.sqrt(s); for (let i = 0; i < m; i++) y[i] /= s;
    let d = 0; for (let i = 0; i < m; i++) d = Math.max(d, Math.abs(y[i] - x[i]));
    x = y; if (d < 1e-13) break; }
  const y = new Float64Array(m);
  let num = 0, den = 0;
  for (let i = 0; i < m; i++) { const a = vs[i];
    for (const b of (adj[a] || [])) { const j = idx.get(b); if (j !== undefined) y[j] += x[i] * mz(a, b, z); } }
  for (let i = 0; i < m; i++) { num += x[i] * y[i]; den += x[i] * x[i]; }
  return { x, lam: num / den, vs };
}

/* ---------- I1-I3: the Id on the 650-block ---------- */
const ns650 = vertsOf(c650);
const cov650 = pairCover(c650);
const z2 = 0.4883732;              // the 650-block's own pole
const { x: v650, lam: lam650 } = perron(ns650, 4000, z2);
ok(`I1 650 transfer matrix at its pole: rho(M_${z2}) = ${lam650.toFixed(6)} (expect 1)`,
   Math.abs(lam650 - 1) < 5e-3);

let blind = 0, mrel = 0;
for (let i = 0; i < ns650.length; i++) {
  const mv = cov650.mate.get(ns650[i]);
  const j = ns650.indexOf(mv);
  const rel = Math.abs(v650[i] - v650[j]) / Math.max(v650[i], 1e-30);
  if (rel > mrel) mrel = rel; if (v650[i] === v650[j]) blind++; }
ok(`I2 sheet-blind: max rel diff on 325 pairs = ${mrel.toExponential(2)} (< 1e-9)`, mrel < 1e-9);
ok('I3 deck = weight-preserving automorphism on 650 (blindness is structural, T cannot see it)',
   isAuto(cov650.ns, cov650.nset, cov650.mate));

/* ---------- I4-I5: the Id lives inside the I ---------- */
const allV = Array.from({ length: n }, (_, i) => i);
const zstar = 0.4387952;           // the dominant pole z* (lambda_L = 1/z* = 2.279)
const { x: vg, lam: lamG } = perron(allV, 8000, zstar);
const mass = {};
for (let i = 0; i < n; i++) mass[comp[i]] = (mass[comp[i]] || 0) + vg[i] * vg[i];
const sz = c => sizes[c];
const top = Object.entries(mass).sort((a, b) => b[1] - a[1]).slice(0, 6)
  .map(([c, m]) => `${sz(c)}-block:${(m * 100).toFixed(1)}%`).join(' ');
const mass48 = mass[c48] || 0, mass650 = mass[c650] || 0;
ok(`I4 global transfer matrix at the dominant pole: rho(M_${zstar}) = ${lamG.toFixed(6)} (expect 1); mass by block: ${top}`,
   Math.abs(lamG - 1) < 5e-3);
ok(`I5 the containment inversion is TOTAL: the drive's support is the ego-core itself — 48-block mass ${(mass48 * 100).toFixed(2)}%, all else ${((1 - mass48) * 100).toFixed(2)}%`,
   mass48 > 0.99);

/* ---------- I6: blindness is only a fact where the deck acts ---------- */
const ns48 = vertsOf(c48);
const r4 = t => typeSet.get(R(types[t], 4));
let fixed48 = 0; for (const v of ns48) if (r4(v) === v) fixed48++;
let fixedElse = 0; for (let i = 0; i < n; i++) if (comp[i] !== c48 && r4(i) === i) fixedElse++;
ok(`I6 crease blindness trivial: deck pointwise-fixes 48-block (${fixed48}/48), ${fixedElse} fixed elsewhere — the Id is blind exactly where there is something to see`,
   fixed48 === 48 && fixedElse === 0);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
