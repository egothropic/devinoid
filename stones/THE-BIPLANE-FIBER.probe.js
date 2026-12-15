// THE-BIPLANE-FIBER — the attractor's group is 2T ×_{Z/3} 2T.
//   The 192-element group acts faithfully on the two nibbles as a
//   subdirect product of two binary-tetrahedral 24-block quotients,
//   glued over the shared Z/3 abelianization; kernels = Q8 = [2T,2T].
//   The module plane is not a side — it is the second 2T factor.
// Self-contained. Run: node THE-BIPLANE-FIBER.probe.js
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const matOf  = a => { const c=[]; for(let i=0;i<8;i++)c.push(cdMul(a,e_(i)));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>c[j][i])); };
const matOfR = a => { const c=[]; for(let i=0;i<8;i++)c.push(cdMul(e_(i),a));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>c[j][i])); };
const mmul=(A,B)=>A.map((r,i)=>{const o=new Array(8);for(let j=0;j<8;j++){let s=0;for(let k=0;k<8;k++)s+=A[i][k]*B[k][j];o[j]=s;}return o;});
const mkey = A => A.map(r=>r.map(x=>Math.round(x*4096)).join(',')).join(';');
const blkkey=(A,off)=>{const o=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)o.push(Math.round(A[off+i][off+j]*4096));return o.join(',');};
const I = Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?1:0));
const build = gens => {
  const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
  while (fr.length) { const nxt = [];
    for (const A of fr) for (const g of gens) {
      const B = mmul(g, A); const k = mkey(B);
      if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } }
    fr = nxt; } return [...seen.values()]; };
const grpL = build(WL.map(matOf)), grpR = build(WL.map(matOfR));
const alg = A => blkkey(A,0), mod = A => blkkey(A,4);
const S_LA=new Set(grpL.map(alg)), S_LM=new Set(grpL.map(mod));
const S_RA=new Set(grpR.map(alg)), S_RM=new Set(grpR.map(mod));
const eqS=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
ok('B1 two block-sets only: L-mod = R-alg = R-mod (one 24-set); L-alg the other',
   eqS(S_LM,S_RA) && eqS(S_RM,S_LM) && !eqS(S_LA,S_LM)
   && S_LA.size===24 && S_LM.size===24);
const idkeyA=blkkey(I,0), idkeyM=blkkey(I,4);
const kerAlg=grpL.filter(A=>alg(A)===idkeyA), kerMod=grpL.filter(A=>mod(A)===idkeyM);
const ord=A=>{let B=A,n=1;while(mkey(B)!==mkey(I)){B=mmul(B,A);n++;}return n;};
const abel=G=>G.every(A=>G.every(B=>mkey(mmul(A,B))===mkey(mmul(B,A))));
ok('B2 kernels Q8 both ways: |ker|=8, orders {1,2,4x6}, non-abelian, disjoint',
   kerAlg.length===8 && kerMod.length===8
   && kerAlg.map(ord).sort().join(',')==='1,2,4,4,4,4,4,4'
   && kerMod.map(ord).sort().join(',')==='1,2,4,4,4,4,4,4'
   && !abel(kerAlg) && !abel(kerMod)
   && grpL.filter(A=>alg(A)===idkeyA&&mod(A)===idkeyM).length===1);
ok('B3 faithful bi-plane embedding: joint image = 192 = |G|',
   new Set(grpL.map(A=>alg(A)+'|'+mod(A))).size===192);
// Z/3 fiber product: 3 partner-classes of 8 mod-blocks each, partition,
// and class map is multiplicative
const part={}; grpL.forEach(A=>{(part[alg(A)]=part[alg(A)]||new Set()).add(mod(A));});
const setKeys=new Map(); const classOf={};
for(const [a,ms] of Object.entries(part)){
  const k=[...ms].sort().join('|');
  if(!setKeys.has(k))setKeys.set(k,setKeys.size);
  classOf[a]=setKeys.get(k);
}
const sets=[...setKeys.keys()].map(k=>new Set(k.split('|')));
const algOf={}; grpL.forEach(A=>{const a=alg(A);(algOf[a]=algOf[a]||[]).push(A);});
const blkmul=(ka,kb)=>alg(mmul(algOf[ka][0],algOf[kb][0]));
let hom=true;
for(const A of grpL)for(const B of grpL){
  if(((classOf[alg(A)]+classOf[alg(B)])%3)!==classOf[blkmul(alg(A),alg(B))]){hom=false;break;}
}
const algGrp=[...S_LA];
const bord=ka=>{let b=ka,n=1;while(b!==idkeyA&&n<30){b=blkmul(b,ka);n++;}return n;};
const hist={};algGrp.forEach(k=>{const o=bord(k);hist[o]=(hist[o]||0)+1});
ok('B4 Z/3 fiber product: 3 partner-classes x 8 blocks, partition, class map homomorphic',
   sets.length===3 && sets.every(s=>s.size===8)
   && new Set([...sets[0],...sets[1],...sets[2]]).size===24 && hom);
ok('B5 each quotient is 2T: block order histogram {1:1,2:1,3:8,4:6,6:8}',
   hist[1]===1&&hist[2]===1&&hist[3]===8&&hist[4]===6&&hist[6]===8);
console.log('\n   G ~= 2T x_{Z/3} 2T — the Hurwitz group squared and glued by triality.');
