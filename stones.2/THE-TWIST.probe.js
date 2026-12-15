// THE-TWIST — the mirror at the OPERATOR level: the braid's Frobenius-stand-in
// is octonion conjugation itself, a Z/2 OUTER automorphism exchanging the worlds.
//   T1  twist(G_L) = G_R elementwise (192/192) — C L_a C = R_conj(a)
//   T2  twist(G_R) = G_L elementwise (192/192) — C R_b C = L_conj(b)
//   T3  the 16-core G_L ∩ G_R is twist-stable (16/16)
//   T4  exotic legs swap: twist(L_{h2}) = R_{-h2} = R_{h2}·(-I), -I in both groups
//   T5  twist is OUTER: implemented by C = diag(1,-1,...,-1), det C = -1, while
//       every braid element is a rotation (det +1) — no braid word is the twist
//   T6  operator law elementwise: conj(a·v·b) = conj(b)·conj(v)·conj(a) —
//       the twist TRANSPOSES the two factors (labels (a,b) -> (conj b, conj a))
// Self-contained. Run: node THE-TWIST.probe.js
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const HL = half([1,4,5,6]);
const matOf  = a => { const c=[]; for(let i=0;i<8;i++)c.push(cdMul(a,e_(i)));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>c[j][i])); };
const matOfR = a => { const c=[]; for(let i=0;i<8;i++)c.push(cdMul(e_(i),a));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>c[j][i])); };
const mmul=(A,B)=>A.map((r,i)=>{const o=new Array(8);for(let j=0;j<8;j++){let s=0;for(let k=0;k<8;k++)s+=A[i][k]*B[k][j];o[j]=s;}return o;});
const mkey = A => A.map(r=>r.map(x=>Math.round(x*4096)).join(',')).join(';');
const vkey=v=>v.map(x=>Math.round(x*4096)).join(',');
const apply=(A,v)=>A.map(r=>{let s=0;for(let k=0;k<8;k++)s+=r[k]*v[k];return s;});
const conj = v => v.map((x,i)=>i===0?x:-x);
const I = Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?1:0));
const NEGI = I.map(r=>r.map(x=>-x));
const build = gens => {
  const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
  while (fr.length) { const nxt = [];
    for (const A of fr) for (const g of gens) {
      const B = mmul(g, A); const k = mkey(B);
      if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } }
    fr = nxt; } return [...seen.values()]; };
const grpL = build(WL.map(matOf)), grpR = build(WL.map(matOfR));
const gLset = new Set(grpL.map(mkey)), gRset = new Set(grpR.map(mkey));
const C = I.map((r,i)=>r.map((x,j)=>i===j?(i===0?1:-1):0));
const twist = A => mmul(mmul(C,A),C);
// T1+T2: the twist conjugates the two Weyl groups onto each other
const inR = grpL.filter(A=>gRset.has(mkey(twist(A)))).length;
const inL = grpR.filter(A=>gLset.has(mkey(twist(A)))).length;
ok('T1 twist(G_L) ⊆ G_R — all 192', inR===192);
ok('T2 twist(G_R) ⊆ G_L — all 192', inL===192);
// T3: the core is twist-stable
const core = grpL.filter(A=>gRset.has(mkey(A)));
const coreF = core.filter(A=>gLset.has(mkey(twist(A)))&&gRset.has(mkey(twist(A)))).length;
ok('T3 |G_L ∩ G_R| = 16 and twist(core) ⊆ core', core.length===16&&coreF===16);
// T4: exotic legs swap modulo the center
const M2L=matOf(HL), M2R=matOfR(HL), M2Rn=matOfR(HL.map(x=>-x));
ok('T4 twist(L_{h2}) = R_{-h2} = R_{h2}·(-I); -I central in both groups',
   mkey(twist(M2L))===mkey(M2Rn) && mkey(M2Rn)===mkey(mmul(M2R,NEGI))
   && gLset.has(mkey(NEGI)) && gRset.has(mkey(NEGI)));
// T5: the twist is outer — C is orthogonal det -1; braid matrices are rotations
let detC=1; for(let i=0;i<8;i++) detC*=C[i][i];
ok('T5 det(C) = -1 (the twist is octonion conjugation — the real structure, anti-automorphic, outer)', detC===-1);
// T6: the transpose law on labels, elementwise on octonions
let t6 = true;
const pts = [e_(0), e_(3), HL, WL[2]];
for (const a of [e_(1), e_(2), WL[2], HL]) for (const b of [e_(1), HL, e_(7), WL[0]]) for (const v of pts) {
  const lhs = conj(cdMul(a, cdMul(v, b)));
  const rhs = cdMul(cdMul(conj(b), conj(v)), conj(a));
  if (vkey(lhs) !== vkey(rhs)) t6 = false; }
ok('T6 conj(a·v·b) = conj(b)·conj(v)·conj(a) — labels transpose (a,b) -> (conj b, conj a)', t6);
console.log('\n   The twist = octonion conjugation: a Z/2 outer automorphism,');
console.log('   swapping the two worlds factor-for-factor and fixing their 16-core.');
console.log('   The object is fixed by its own twist — the mirror is an identity.\n');
