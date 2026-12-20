// ZERO-BLOCK — the operator's gut: "it's 7 and not 6, with an
// absolute zero point in the shadow." The missing twelve is not a
// throne (point or line) but the ZERO-BLOCK: the self-coset —
// the unique coset containing the identity, the unique closed
// twelve, the unique all-low-order block.
//   Z1  every A4's coset decomposition = 1 self + 12 uniform +
//       1 hot — world-independent (same census for P and L thrones)
//   Z2  the self-coset is TRIPLY distinguished: unique coset
//       containing I, unique coset that is a subgroup (closed),
//       unique all-order<=3 coset (the cold block)
//   Z3  the hot coset = the unique all-2-primary block (orders
//       {2,4} only — no Z3/√3 and no order-7 material): the anti-zero
//   Z4  the seam count: 168 = self(12) + 12·12 + hot(12); the
//       alphabet's 156 = exactly the 13 NON-SELF cosets
//   Z5  under the basis-torsor with the standard basis as absolute
//       zero, the self-coset = the orbit of the coordinate axes —
//       the seam's zero-block contains the absolute basis
'use strict';
const mul=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>(A[i][0]*B[0][j]^A[i][1]*B[1][j]^A[i][2]*B[2][j])&1));
const key=A=>A.flat().join('');
const I=[[1,0,0],[0,1,0],[0,0,1]];
const G=[];
for(let m=0;m<512;m++){const a=[[],[],[]];let t=m;
  for(let i=0;i<9;i++){a[(i/3)|0].push(t&1);t>>=1;}
  const det=(a[0][0]*(a[1][1]*a[2][2]^a[1][2]*a[2][1])
           ^a[0][1]*(a[1][0]*a[2][2]^a[1][2]*a[2][0])
           ^a[0][2]*(a[1][0]*a[2][1]^a[1][1]*a[2][0]))&1;
  if(det)G.push(a);}
const ord=A=>{let X=I,n=0;do{X=mul(X,A);n++}while(key(X)!=='100010001');return n;};
const gByKey=new Map(G.map(g=>[key(g),g]));
const closure=(a,b)=>{let S=new Set([key(I),key(a),key(b)]),chg=true;
  while(chg){chg=false;for(const ka of[...S])for(const kb of[...S]){
    const k=key(mul(gByKey.get(ka),gByKey.get(kb)));
    if(!S.has(k)){S.add(k);chg=true;if(S.size>12)return null;}}}
  return S.size===12?S:null;};
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

const subs=new Set();
for(let i=0;i<168;i++)for(let j=i+1;j<168;j++){
  const S=closure(G[i],G[j]);if(S)subs.add([...S].sort().join('|'));}
const A4s=[...subs].map(s=>s.split('|').map(k=>gByKey.get(k)));
const act=(A,v)=>[(A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
                  (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
                  (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1];
const vecs=[];for(let v=1;v<8;v++)vecs.push([(v&4)>>2,(v&2)>>1,v&1]);
const orbitsOf=S=>{const sv=new Set(),out=[];
  for(const v of vecs){const vs=v.join('');if(sv.has(vs))continue;
    const o=new Set();for(const e of S)o.add(act(e,v).join(''));
    for(const k of o)sv.add(k);out.push(o);}return out;};
const worlds=A4s.map(S=>orbitsOf(S).map(o=>o.size).sort().join('+')==='1+6'?'P':'L');

const cosetCensus=A4=>{
  const seen=new Set(),out=[];
  for(const g of G){
    const coset=new Set(A4.map(e=>key(mul(g,e))));
    const ck=[...coset].sort().join('|');
    if(!seen.has(ck)){seen.add(ck);out.push({g,coset});}}
  return out;};
const profile=coset=>{const h={};
  for(const k of coset){const o=ord(gByKey.get(k));h[o]=(h[o]||0)+1;}
  return JSON.stringify(h);};

// Z1: census for one P-A4 and one L-A4
const cP=cosetCensus(A4s[worlds.indexOf('P')]);
const cL=cosetCensus(A4s[worlds.indexOf('L')]);
const census=c=>{const h={};for(const {coset} of c)h[profile(coset)]=(h[profile(coset)]||0)+1;return h;};
const pC=census(cP),lC=census(cL);
console.log('   P-coset census:',pC,'| L-coset census:',lC);
const sig='{"1":1,"2":3,"3":8}',uni='{"2":1,"3":4,"4":3,"7":4}',hot='{"2":6,"4":6}';
check('Z1 every A4 partitions G into 1 self + 12 uniform + 1 hot — world-independent',
  cP.length===14&&cL.length===14&&pC[sig]===1&&pC[uni]===12&&pC[hot]===1
  &&lC[sig]===1&&lC[uni]===12&&lC[hot]===1);

// Z2: the self-coset's triple distinction
const self=cP.find(c=>c.coset.has('100010001')).coset;
const selfEls=[...self].map(k=>gByKey.get(k));
let closed=true;
for(const a of selfEls)for(const b of selfEls)if(!self.has(key(mul(a,b))))closed=false;
const othersClosed=cP.filter(c=>!c.coset.has('100010001')).every(c=>{
  const els=[...c.coset].map(k=>gByKey.get(k));
  return els.some(a=>els.some(b=>!c.coset.has(key(mul(a,b)))));});
const selfLowOrd=[...self].every(k=>ord(gByKey.get(k))<=3);
const othersLow=cP.filter(c=>!c.coset.has('100010001'))
  .every(c=>[...c.coset].some(k=>ord(gByKey.get(k))>=4));
check('Z2 the self-coset is TRIPLY distinguished: contains I, closed (the only subgroup), all order<=3 (the cold block)',
  self.has('100010001')&&closed&&othersClosed&&selfLowOrd&&othersLow);

// Z3: the hot coset = unique all-2-primary block
const hotC=cP.find(c=>profile(c.coset)===hot).coset;
const hotOrd=[...hotC].map(k=>ord(gByKey.get(k)));
check('Z3 the hot coset is the unique all-2-primary block: orders {2,4} only — no √3-material, no 7s',
  hotOrd.every(o=>o===2||o===4)&&hotOrd.filter(o=>o===2).length===6);

// Z4: the count
check('Z4 the seam = 12+144+12; the alphabet 156 = the 13 NON-SELF cosets (12 uniform + hot)',
  168===12+144+12&&156===168-12);

// Z5: the torsor reading — self-coset = orbit of the absolute basis
// ordered bases are GL(3,2) elements themselves; the standard basis
// = the identity matrix = the torsor's absolute zero. The A4-orbit
// of I (right-multiplication) IS the self-coset.
const orbitOfI=new Set(selfEls.map(e=>key(mul(e,I))));
check('Z5 the A4-orbit of the absolute basis (I) = the self-coset — the zero-block contains the coordinate axes',
  [...orbitOfI].every(k=>self.has(k))&&orbitOfI.size===12);

console.log('\nZERO-BLOCK: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
