'use strict';
// THE-TOWER.probe.js — the tower test: does the twist C (octonion
// conjugation) cohere across the wreath recursion, level by level?
// A Frobenius is a tower, not an involution — the question is whether
//   kappa(child_L(d)) == child_R(kappa(d))
// for kappa = C-conjugation G_L -> G_R: does the twist commute with the
// level step, seed the seeds, and carry the nucleus to the nucleus?
//   T1 kappa is a bijection G_L -> G_R
//   T2 kappa(N_L) = N_R — nucleus to nucleus (the seed carrier coheres)
//   T3 kappa(-I_L) = -I_R — shared center fixed; kappa(u_L) = u_R?
//   T4 level-1 coherence: kappa(level-1 L profiles) = level-1 R profiles
//   T5 step coherence: kappa(child_L(d)) = child_R(kappa(d)), multisets
//   T6 deep tower: kappa(level-k L sets) = level-k R sets, k = 2..6
// MUTANTS: M1 broken-recursion (R side q1 shifted a coset) dies on T5;
//          M2 wrong-mirror (C' = e1-axis flip) dies on T1 or T4.
// Run: node THE-TOWER.probe.js   (from stones/)

const MUT = process.env.MUTANT || null;
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const H2 = half([1, 4, 5, 6]);
const vkey = v => v.map(x => Math.round(x * 4096)).join(',');
const mmul = (A, B) => Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const apply = (A, v) => A.map(r => { let s = 0; for (let k = 0; k < 8; k++) s += r[k] * v[k]; return s; });
const transp = A => A[0].map((_, j) => A.map(r => r[j]));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const C = I.map((r, i) => r.map((v, j) => i === j && i > 0 ? -v : v));      // conj: 1,-1,...,-1
const C2 = I.map((r, i) => r.map((v, j) => (i === 1 || (i === j && i > 1)) ? v : -v)); // wrong mirror (M2)
const TWIST = MUT === 'M2' ? C2 : C;

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

/* ---------- one world, built from a multiplication side ---------- */
function buildWorld(side) {   // side 'L': columns a*e_i ; 'R': columns e_i*a
  const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(side === 'L' ? cdMul(a, e_(i)) : cdMul(e_(i), a));
    return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => cols[j][i])); };
  const gens = WL.map(matOf);
  const seen = new Map(); seen.set(mkey(I), I);
  let fr = [I];
  while (fr.length) {
    const nxt = [];
    for (const A of fr) for (const g of gens) {
      const B = mmul(g, A), k = mkey(B);
      if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } }
    fr = nxt; }
  const grp = [...seen.values()];
  const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
  const gSet = new Set(grp.map(mkey));
  const MUL = new Int16Array(192 * 192), INV = new Int16Array(192);
  for (let i = 0; i < 192; i++) {
    INV[i] = idxOf(transp(grp[i]));
    for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j])); }
  const mul = (i, j) => MUL[i * 192 + j];
  const M2m = matOf(H2), M2i = transp(M2m);
  const Nidx = grp.filter(A => gSet.has(mkey(mmul(mmul(M2m, A), M2i)))).map(idxOf);
  const cosetKey = i => Nidx.map(n => mkey(mmul(grp[n], grp[i]))).sort().join('|');
  const cosIdx = new Map(), cosReps = new Map();
  for (let i = 0; i < 192; i++) {
    const c = cosetKey(i);
    if (!cosIdx.has(c)) { cosIdx.set(c, cosIdx.size); cosReps.set(cosIdx.get(c), i); } }
  const cosOfElt = new Int16Array(192);
  for (let i = 0; i < 192; i++) cosOfElt[i] = cosIdx.get(cosetKey(i));
  const PHI = new Int16Array(192).fill(-1), PHIINV = new Int16Array(192).fill(-1);
  for (const i of Nidx) { const p = idxOf(mmul(mmul(M2m, grp[i]), M2i)); PHI[i] = p; PHIINV[p] = i; }
  const gIdx = gens.map(idxOf);
  const wlen = new Int16Array(192).fill(-1);
  { const s2 = new Set([0]); let f = [0], d = 0;
    while (f.length) { const nxt = [];
      for (const i of f) { wlen[i] = d;
        for (const w of gIdx) { const j = mul(w, i);
          if (!s2.has(j)) { s2.add(j); nxt.push(j); } } }
      f = nxt; d++; } }
  const DIST = new Int16Array(192 * 192);
  for (let m = 0; m < 192; m++) for (let g = 0; g < 192; g++)
    DIST[m * 192 + g] = wlen[mul(g, INV[m])];
  const n0i = idxOf(grp.find(A => {
    let t = true;
    for (let i = 0; i < 4; i++) if (Math.abs(A[i][i] - 1) > 1e-6) t = false;
    for (let i = 4; i < 8; i++) if (Math.abs(A[i][i] + 1) > 1e-6) t = false;
    return t; }));
  let q1i = cosReps.get(1);
  if (MUT === 'M1' && side === 'R') q1i = cosReps.get(2);        // broken recursion
  const gammaST = (pSi, pTi) => idxOf(mmul(mmul(mmul(mmul(M2m, grp[q1i]), M2m), grp[pSi]), mmul(transp(grp[pTi]), M2i)));
  // root wiring
  const T2 = [];
  for (let i = 0; i < 4; i++) { const u = [0, 0, 0, 0]; u[i] = 1; T2.push(u); T2.push(u.map(x => -x)); }
  for (let s = 0; s < 16; s++) T2.push([0.5 * ((s & 1) ? -1 : 1), 0.5 * ((s & 2) ? -1 : 1), 0.5 * ((s & 4) ? -1 : 1), 0.5 * ((s & 8) ? -1 : 1)]);
  const rootPts = T2.map(a => [...a, 0, 0, 0, 0]);
  const dRoot = new Map();
  { dRoot.set(vkey(rootPts[0]), 0); let f = [rootPts[0]], d = 0;
    while (f.length) { const nxt = [];
      for (const p of f) for (const g of WL) { const w = cdMul(g, p); const k = vkey(w);
        if (!dRoot.has(k)) { dRoot.set(k, d + 1); nxt.push(w); } }
      f = nxt; d++; } }
  const rootWire = [];
  { const assigned = new Map(); const clusters = [];
    const imgs = rootPts.map(p => ({ p, u: cdMul(H2, p) }));
    for (const { u } of imgs) { if (assigned.has(vkey(u))) continue;
      const Cl = new Set(); Cl.add(vkey(u)); let f = [u];
      while (f.length) { const nxt = [];
        for (const v of f) for (const g of WL) { const w = cdMul(g, v); const k = vkey(w);
          if (!Cl.has(k)) { Cl.add(k); nxt.push(w); } }
        f = nxt; }
      const id = clusters.length; clusters.push(Cl);
      for (const k of Cl) assigned.set(k, id); }
    const bpOf = new Map();
    for (const { u } of imgs) { const cid = assigned.get(vkey(u));
      if (!bpOf.has(cid)) bpOf.set(cid, u); }
    for (const { p, u } of imgs) { const cid = assigned.get(vkey(u));
      const bp = bpOf.get(cid);
      const gi2 = grp.findIndex(A => vkey(apply(A, bp)) === vkey(u));
      rootWire.push({ p, cid, gi: gi2 }); } }
  const rootEntry = [new Map(), new Map(), new Map()];
  rootWire.forEach(({ p, cid, gi }) => rootEntry[cid].set(gi, 1 + dRoot.get(vkey(p))));
  // profiles
  const INF = 1e9;
  const mkProf = cand => { const out = new Float64Array(192);
    for (let g = 0; g < 192; g++) { let b = INF;
      for (let e = 0; e < 192; e++) if (cand[e] < INF) {
        const v = cand[e] + DIST[e * 192 + g]; if (v < b) b = v; }
      out[g] = b; }
    return out; };
  const parentCand = (dP, pTi) => { const cand = new Float64Array(192).fill(INF);
    for (const m of Nidx) cand[m] = 1 + dP[mul(PHIINV[m], pTi)];
    return cand; };
  const latCand = (dS, gamma) => { const cand = new Float64Array(192).fill(INF);
    const ginv = INV[gamma];
    for (const n2 of Nidx) { const u = mul(n2, q1i);
      cand[u] = 1 + dS[mul(PHIINV[mul(u, ginv)], q1i)]; }
    return cand; };
  const v0 = cdMul(H2, e_(1));
  const gself = grp.findIndex(A => vkey(apply(A, v0)) === vkey(cdMul(H2, apply(grp[q1i], v0))));
  const level1 = cid => { const cand = new Float64Array(192).fill(INF);
    rootEntry[cid].forEach((d, m) => { cand[m] = d; });
    let d = mkProf(cand);
    for (let it = 0; it < 30; it++) {
      const v = mkProf(latCand(d, gself));
      let ch = false;
      for (let g = 0; g < 192; g++) if (v[g] < d[g]) { d[g] = v[g]; ch = true; }
      if (!ch) break; }
    return d; };
  const n0shift = c => cosOfElt[mul(cosReps.get(c), n0i)];
  const childCos = [...Array(24).keys()].filter(c => c !== 0 && c !== 1);
  const childProfiles = dP => {
    const out = new Map(); const done = new Set();
    for (const c of childCos) {
      if (done.has(c)) continue;
      const t = n0shift(c);
      const pCi = cosReps.get(c), pTi = cosReps.get(t);
      const gamTC = gammaST(pTi, pCi), gamTT = gammaST(pCi, pTi);
      let dA = mkProf(parentCand(dP, pCi)), dB = mkProf(parentCand(dP, pTi));
      for (let it = 0; it < 30; it++) {
        const vA = mkProf(latCand(dB, gamTC)), vB = mkProf(latCand(dA, gamTT));
        let ch = false;
        for (let g = 0; g < 192; g++) {
          if (vA[g] < dA[g]) { dA[g] = vA[g]; ch = true; }
          if (vB[g] < dB[g]) { dB[g] = vB[g]; ch = true; } }
        if (!ch) break; }
      out.set(c, dA); out.set(t, dB); done.add(c); done.add(t); }
    return out; };
  return { grp, idxOf, mul, Nidx, level1, childProfiles, n0i };
}

const t0 = Date.now();
const LW = buildWorld('L'), RW = buildWorld('R');
console.log('worlds built (' + (Date.now() - t0) + 'ms)');

/* ---------- the twist as an index map kappa : G_L -> G_R ---------- */
const KAP = new Int16Array(192).fill(-1), KAPINV = new Int16Array(192).fill(-1);
for (let i = 0; i < 192; i++) {
  const j = RW.idxOf(mmul(mmul(TWIST, LW.grp[i]), TWIST));
  if (j >= 0) { KAP[i] = j; KAPINV[j] = i; } }
const kBijects = KAP.every(v => v >= 0) && new Set([...KAP]).size === 192;
ok('T1 kappa = C-conjugation is a bijection G_L -> G_R', kBijects);
if (!kBijects) { console.log(`\n${pass} ok, ${fail} FAIL`); process.exit(1); }

const twistProf = d => { const out = new Float64Array(192);
  for (let j = 0; j < 192; j++) out[j] = d[KAPINV[j]];
  return out; };
const norm = d => { const m = Math.min(...d); return [...d].map(v => v - m).join(','); };
const multiset = ds => { const m = new Map();
  for (const d of ds) { const k = norm(d); m.set(k, (m.get(k) || 0) + 1); }
  return m; };
const sameMS = (a, b) => {
  if (a.size !== b.size) return false;
  for (const [k, v] of a) if (b.get(k) !== v) return false;
  return true; };

/* ---------- T2: nucleus to nucleus ---------- */
const NL = new Set(LW.Nidx), NR = new Set(RW.Nidx);
const kN = LW.Nidx.map(i => KAP[i]);
ok(`T2 kappa(N_L) = N_R — nucleus to nucleus (${kN.filter(j => NR.has(j)).length}/${LW.Nidx.length})`,
   kN.every(j => NR.has(j)) && kN.length === RW.Nidx.length);

/* ---------- T3: the center and the ego ---------- */
const negL = LW.idxOf(I.map(r => r.map(v => -v)));
const negR = RW.idxOf(I.map(r => r.map(v => -v)));
// the nucleus is the SAME index set in both worlds; kappa on N:
//   fixes {0,4,185,186} = {±I, ±u}; swaps {2,13} = ±j and {167,168} = ±k
//   => kappa|_Q8 = inner automorphism by u (conj by the ego's own phase)
const sameN = JSON.stringify([...LW.Nidx].sort((a, b) => a - b)) ===
              JSON.stringify([...RW.Nidx].sort((a, b) => a - b));
const egoFixed = KAP[185] === 185 && KAP[186] === 186;
const transverseSwapped = KAP[2] === 13 && KAP[13] === 2 && KAP[167] === 168 && KAP[168] === 167;
ok(`T3 nucleus shared verbatim (same index set both worlds): ${sameN}; ` +
   `kappa|_Q8 fixes ±u, swaps ±j,±k = inner conj by u: ${egoFixed && transverseSwapped}`,
   KAP[negL] === negR && sameN && egoFixed && transverseSwapped);

/* ---------- T4: level-1 coherence ---------- */
const l1L = [0, 1, 2].map(c => LW.level1(c));
const l1R = [0, 1, 2].map(c => RW.level1(c));
const l1Twisted = l1L.map(twistProf);
ok('T4 level-1 coherence: kappa(L1_L) = L1_R as normalized multiset',
   sameMS(multiset(l1Twisted), multiset(l1R)));

/* ---------- T5: step coherence ---------- */
let stepOK = true, badPair = null;
for (const d of l1L) {
  const chL = [...LW.childProfiles(d).values()];
  const chR = [...RW.childProfiles(twistProf(d)).values()];
  if (!sameMS(multiset(chL.map(twistProf)), multiset(chR))) { stepOK = false; badPair = norm(d).slice(0, 40); break; } }
if (MUT === 'M1') {
  ok('T5 [M1 dies here] broken R-recursion is caught by step coherence', !stepOK, `mismatch on ${badPair}…`);
} else {
  ok('T5 step coherence: kappa(child_L(d)) = child_R(kappa(d)) for all 3 seeds',
     stepOK, badPair ? `mismatch ${badPair}…` : 'commutes');
}

/* ---------- T6: the deep tower, levels 2..6 ---------- */
if (!MUT) {
  let levelL = new Map(), levelR = new Map();
  l1L.forEach(d => { const k = norm(d); levelL.set(k, (levelL.get(k) || 0) + 1); });
  l1R.forEach(d => { const k = norm(d); levelR.set(k, (levelR.get(k) || 0) + 1); });
  const profL = new Map(l1L.map(d => [norm(d), d]));
  const profR = new Map(l1R.map(d => [norm(d), d]));
  let tower = true, atLevel = 0;
  for (let lev = 2; lev <= 6 && levelL.size; lev++) {
    const nL = new Map(), nR = new Map();
    for (const k of levelL.keys()) for (const p of LW.childProfiles(profL.get(k)).values()) {
      const nk = norm(p); nL.set(nk, (nL.get(nk) || 0) + 1); if (!profL.has(nk)) profL.set(nk, p); }
    for (const k of levelR.keys()) for (const p of RW.childProfiles(profR.get(k)).values()) {
      const nk = norm(p); nR.set(nk, (nR.get(nk) || 0) + 1); if (!profR.has(nk)) profR.set(nk, p); }
    // kappa-image of L level: compare against R level
    const twisted = new Map();
    for (const [k, c] of nL) twisted.set(k, c);   // norms already twisted? recompute
    // twist each L profile directly
    const twistSet = new Map();
    for (const k of nL.keys()) {
      const tp = twistProf(profL.get(k));
      const tk = norm(tp); twistSet.set(tk, (twistSet.get(tk) || 0) + nL.get(k));
      if (!profR.has(tk)) profR.set(tk, tp); }
    const same = sameMS(twistSet, nR);
    console.log(`   level ${lev}: |L|=${nL.size} |R|=${nR.size} twist-coherent: ${same}  (${(Date.now() - t0) / 1000 | 0}s)`);
    if (!same) { tower = false; atLevel = lev; break; }
    levelL = nL; levelR = nR; }
  ok('T6 deep tower: kappa carries every level to every level through level 6',
     tower, tower ? 'levels 1-6 coherent' : `breaks at level ${atLevel}`);
}

if (fail) console.log('VERDICT: CLOSED NEGATIVELY — the κ-tower diverges before level 6; a documented real negative (see THE-TOWER.finding.md).');
console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
