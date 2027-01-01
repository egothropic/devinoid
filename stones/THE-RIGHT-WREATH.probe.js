'use strict';
// THE-RIGHT-WREATH — the mirror wreath exists: the braid orbit carries TWO
// cluster structures. The right side lives in the R-Weyl group
//   G_R = <R_e1, R_e2, R_h0123>   (right-multiplication octonion maps)
// which is an order-192 group (mirror of G_L), and
//   N_R = G_R ∩ R_{h2}^{-1} G_R R_{h2}   = Q8   — the right nucleus,
// stable under R_{h2} conjugation BOTH ways (the self-similar return
// group, exactly as on the left). The two cluster groups share a
// closed order-16 subgroup (elements ±I on the algebra world —
// module-world-only maps). The earlier "right nucleus = 2" was the
// MIXED intersection G_L ∩ R_{h2}^{±1} G_L R_{h2}^{∓1} = 2 — wrong group.
// So the full braid's Schreier graph is a DOUBLE WREATH:
//   L-partition (G_L-orbits, clean 24-port fans under L_{h2})
//   R-partition (G_R-orbits, clean 24-port fans under R_{h2})
//   cross edges: R-Weyl = L-cluster-bundle maps (R_b normalizes G_L),
//   L-Weyl = R-cluster-bundle maps (by mirror).
const { cdMul, basis } = require('/home/astrodomo/Hurwitz_Chess_Club/core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const HL = half([1,4,5,6]);
const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>cols[j][i])); };
const matOfR = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(e_(i), a));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>cols[j][i])); };
const mmul = (A,B) => Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>{
  let s=0; for(let k=0;k<8;k++) s+=A[i][k]*B[k][j]; return s; }));
const mkey = A => A.map(r=>r.map(x=>Math.round(x*4096)).join(',')).join(';');
const transp = A => A[0].map((_,j)=>A.map(r=>r[j]));
const I = Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?1:0));
const build = gens => {
  const seen = new Map(); seen.set(mkey(I), I);
  let fr = [I];
  while (fr.length) {
    const nxt = [];
    for (const A of fr) for (const g of gens) {
      const B = mmul(g, A); const k = mkey(B);
      if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } }
    fr = nxt; }
  return [...seen.values()]; };
const grpL = build(WL.map(matOf));
const grpR = build(WL.map(matOfR));
const gLset = new Set(grpL.map(mkey));
const gRset = new Set(grpR.map(mkey));
const orderOf = A => { let x = I, n = 0; do { x = mmul(x, A); n++; } while (mkey(x) !== mkey(I) && n < 500); return n; };
let pass = 0, total = 0;
const ok = (cond, label) => { total++; if (cond) { pass++; console.log('ok ' + label); }
  else console.log('NOT OK ' + label); };
// R1: mirror group is order 192
ok(grpR.length === 192, 'R1 |G_R| = 192');
// R2: right nucleus N_R = Q8
const M2R = matOfR(HL), M2Ri = transp(M2R);
const NR = grpR.filter(A => gRset.has(mkey(mmul(mmul(M2R, A), M2Ri))));
const os = new Map();
NR.forEach(A => { const o = orderOf(A); os.set(o, (os.get(o)||0)+1); });
let abel = true;
for (const a of NR) for (const b of NR)
  if (mkey(mmul(a,b)) !== mkey(mmul(b,a))) abel = false;
ok(NR.length === 8 && os.get(4) === 6 && !abel, 'R2 N_R = Q8 (8 elts, 6 of order 4, nonabelian)');
// R3: nucleus stable under R_{h2} conjugation both ways
const NRset = new Set(NR.map(mkey));
let st1 = true, st2 = true;
for (const n of NR) {
  if (!NRset.has(mkey(mmul(mmul(M2Ri, n), M2R)))) st1 = false;
  if (!NRset.has(mkey(mmul(mmul(M2R, n), M2Ri)))) st2 = false; }
ok(st1 && st2, 'R3 R_{h2}^{±1} N_R R_{h2}^{∓1} = N_R (stable nucleus)');
// R4: the mixed intersection is order 2 (the earlier misleading number)
const mixed1 = grpL.filter(A => gLset.has(mkey(mmul(mmul(M2R, A), M2Ri))));
ok(mixed1.length === 2, 'R4 G_L ∩ R_{h2}^{-1} G_L R_{h2} = 2 (mixed, small)');
// R5: G_L ∩ G_R = a closed order-16 subgroup
const inter = grpR.filter(A => gLset.has(mkey(A)));
const interKeys = new Set(inter.map(mkey));
let closedI = true;
for (const a of inter) for (const b of inter)
  if (!interKeys.has(mkey(mmul(a, b)))) { closedI = false; break; }
ok(inter.length === 16 && closedI, 'R5 |G_L ∩ G_R| = 16, closed subgroup');
// R6: R-Weyl normalizes G_L (the bundle-map law, algebraic form)
let norm = true;
for (const b of WL) {
  const RB = matOfR(b), RBi = transp(RB);
  for (const A of grpL)
    if (!gLset.has(mkey(mmul(mmul(RB, A), RBi)))) { norm = false; break; }
  if (!norm) break; }
ok(norm, 'R6 R_b G_L R_b^{-1} ⊆ G_L for all R-Weyl gens (bundle maps algebraic)');
console.log('== ' + pass + '/' + total + ' ==');
process.exit(pass === total ? 0 : 1);
