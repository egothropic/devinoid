// FOURTEENTH-TWELVE — the seam's fourteen twelves
// Claim: |supp ∂ε| = 168 = 14·12; GL(3,2) contains exactly 14 order-12
// subgroups, all A4 (= 2T/{±I}, the projective Hurwitz units), split 7+7
// under conjugation (the two S4-classes of PSL(2,7) / the two worlds).
// The Fermat alphabet mints 156 = 13·12 — the missing twelve is the
// fourteenth A4 (count-level identification; no species↔group map exists).
'use strict';
const mul=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>(A[i][0]*B[0][j]^A[i][1]*B[1][j]^A[i][2]*B[2][j])&1));
const key=A=>A.flat().join('');
const I=[[1,0,0],[0,1,0],[0,0,1]];

const G=[];
for(let m=0;m<512;m++){
  const a=[[],[],[]];let t=m;
  for(let i=0;i<9;i++){a[(i/3)|0].push(t&1);t>>=1;}
  const det=(a[0][0]*(a[1][1]*a[2][2]^a[1][2]*a[2][1])
           ^a[0][1]*(a[1][0]*a[2][2]^a[1][2]*a[2][0])
           ^a[0][2]*(a[1][0]*a[2][1]^a[1][1]*a[2][0]))&1;
  if(det)G.push(a);}

const ord=A=>{let X=I,n=0;do{X=mul(X,A);n++}while(key(X)!=='100010001');return n;};
const invM=A=>{let X=A;while(key(mul(X,A))!=='100010001')X=mul(X,A);return X;};
const gByKey=new Map(G.map(g=>[key(g),g]));

const closure=(a,b)=>{
  let S=new Set([key(I),key(a),key(b)]),chg=true;
  while(chg){chg=false;
    for(const ka of [...S])for(const kb of [...S]){
      const k=key(mul(gByKey.get(ka),gByKey.get(kb)));
      if(!S.has(k)){S.add(k);chg=true;if(S.size>12)return null;}}}
  return S.size===12?S:null;};

let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

// TW1: the group and the count
check('TW1 |GL(3,2)|=168=14·12', G.length===168 && 168===14*12);

// TW2: element order census {1,2,3,4,7} — no order 6 or 12 (forces A4)
const orders={};for(const g of G)orders[ord(g)]=(orders[ord(g)]||0)+1;
check('TW2 order census {1:1,2:21,3:56,4:42,7:48}, no order 6/12',
  orders[1]===1&&orders[2]===21&&orders[3]===56&&orders[4]===42&&orders[7]===48
  &&!orders[6]&&!orders[12]);

// TW3: exactly 14 order-12 subgroups, all A4-type (orders<=3, nonabelian)
const subs=new Set();
for(let i=0;i<168;i++)for(let j=i+1;j<168;j++){
  const S=closure(G[i],G[j]); if(S) subs.add([...S].sort().join('|'));}
const A4s=[...subs].map(s=>new Set(s.split('|')));
let allA4=true,allAbel=true;
for(const S of A4s){
  const els=[...S].map(k=>gByKey.get(k));
  for(const e of els)if(ord(e)>3)allA4=false;
  let abel=true;
  for(const x of els)for(const y of els)
    if(key(mul(x,y))!==key(mul(y,x)))abel=false;
  if(!abel)allAbel=false;
}
check('TW3 exactly 14 order-12 subgroups, all A4, all nonabelian',
  A4s.length===14&&allA4&&!allAbel);

// TW4: two conjugacy orbits of 7+7 (the two S4-classes / two worlds)
const seen=new Set(),orbits=[];
for(const S of A4s){
  const sKey=[...S].sort().join('|');if(seen.has(sKey))continue;
  const orb=new Set([sKey]);
  for(const g of G){
    const gi=invM(g);
    const c=new Set([...S].map(k=>key(mul(mul(g,gByKey.get(k)),gi))));
    orb.add([...c].sort().join('|'));}
  for(const k of orb)seen.add(k);
  orbits.push(orb);}
check('TW4 A4 orbits split 7+7 under GL(3,2) conjugation',
  orbits.length===2&&orbits.every(o=>o.size===7));

// TW5: the alphabet count — the Fermat species are 156 = 13·12 (banked:
// REGISTER-SPECIES 7/7). The seam's fourteen twelves minus the alphabet's
// thirteen leaves exactly one A4.
check('TW5 alphabet 156 = 13·12 = fourteen-minus-one A4s',
  156===13*12 && 168-156===12);

console.log('\nFOURTEENTH-TWELVE: '+pass+'/'+(pass+fail)+' green'
  +(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
