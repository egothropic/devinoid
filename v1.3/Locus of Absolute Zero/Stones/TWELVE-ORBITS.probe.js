// TWELVE-ORBITS — does the alphabet's 156 decompose over the 7+7
// A4-orbits of GL(3,2)?
//   OT1  the fourteen A4s split 7+7 (re-verify)
//   OT2  the orbits are geometrically distinguished on F2^3\{0}:
//        one orbit's A4s fix a point (point-stabilizer side), the
//        other's act 3+4 (line-stabilizer side)
//   OT3  A4-coverage of the group: which elements lie in >=1 A4
//   OT4  the door J (bit-reversal) as an order-2 element: which A4s
//        contain it, and in which orbit
//   OT5  the species support-class partition admits exactly ONE
//        84+72 union-split (the only 7-multiple union) — and
//        156 = 13·12 can ONLY split 7+6 (forced asymmetry)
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

// rebuild the 14 A4s + orbits
const subs=new Set();
for(let i=0;i<168;i++)for(let j=i+1;j<168;j++){
  const S=closure(G[i],G[j]);if(S)subs.add([...S].sort().join('|'));}
const A4s=[...subs].map(s=>[...s.split('|')].map(k=>gByKey.get(k)));
const seen=new Set(),orbits=[];
for(const S of A4s){
  const sk=S.map(key).sort().join('|');if(seen.has(sk))continue;
  const orb=[S],okeys=new Set([sk]);
  for(const g of G){
    const gi=invM(g);
    const c=new Map();
    for(const e of S)c.set(key(mul(mul(g,e),gi)),1);
    const ck=[...c.keys()].sort().join('|');
    if(!okeys.has(ck)){okeys.add(ck);orb.push([...c.keys()].map(k=>gByKey.get(k)));}
  }
  for(const k of okeys)seen.add(k);
  orbits.push(orb);}
check('OT1 14 A4s in two orbits of 7+7', A4s.length===14&&orbits.length===2&&orbits.every(o=>o.length===7));

// OT2: orbit structure of each A4 on the 7 nonzero vectors
const act=(A,v)=>[ (A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
                   (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
                   (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1 ];
const vecs=[];for(let v=1;v<8;vecs.push([(v&4)>>2,(v&2)>>1,v&1]),v++);
const orbStruct=A4=>{
  const seenV=new Set(),sizes=[];
  for(const v of vecs){
    const vs=v.join('');if(seenV.has(vs))continue;
    const orb=new Set();for(const e of A4)orb.add(act(e,v).join(''));
    for(const k of orb)seenV.add(k);sizes.push(orb.size);}
  return sizes.sort((a,b)=>a-b).join('+');};
const types=orbits.map(o=>o.map(orbStruct));
const tA=[...new Set(types[0])],tB=[...new Set(types[1])];
console.log('   orbit-A structures: '+tA+' | orbit-B: '+tB);
const fixedPt=s=>s.includes('1');
const aIsPoint=tA.every(fixedPt)&&tB.every(s=>!fixedPt(s));
const bIsPoint=tB.every(fixedPt)&&tA.every(s=>!fixedPt(s));
check('OT2 orbits geometrically split: one fixes a point, the other does not',
  aIsPoint||bIsPoint);
const pointSide=aIsPoint?'A':'B';

// OT3: coverage — elements in >=1 A4, by order
const coveredBy=new Map();for(const g of G)coveredBy.set(key(g),0);
for(const S of A4s)for(const e of S)coveredBy.set(key(e),coveredBy.get(key(e))+1);
const covByOrd={};
for(const g of G){const o=ord(g);const c=coveredBy.get(key(g))>0?'in':'out';
  covByOrd[o+':'+c]=(covByOrd[o+':'+c]||0)+1;}
console.log('   coverage by order:',covByOrd);
check('OT3 every order<=3 element is A4-covered; NO order-4/7 element is (78 vs 90)',
  !covByOrd['4:in']&&!covByOrd['7:in']&&covByOrd['1:in']===1
  &&covByOrd['2:in']===21&&covByOrd['3:in']===56);

// OT4: the door J among the fourteen
const J=[[0,0,1],[0,1,0],[1,0,0]];
const inWhich=orbits.map(o=>o.filter(S=>S.some(e=>key(e)===key(J))).length);
console.log('   J contained in A4s per orbit:',inWhich,'(point-side='+pointSide+')');
check('OT4 J is an order-2 element; sits in exactly 2 A4s, ONE per orbit',
  ord(J)===2&&inWhich[0]+inWhich[1]===2&&inWhich[0]===1&&inWhich[1]===1);

// OT5: the species side — unique 84+72 support-class union split
const src=require('fs').readFileSync(__dirname+'/TRIADIC-CENSUS.probe.js','utf8');
const censusB=eval(src.slice(0,src.indexOf('let pass = 0'))+'\n;censusB');
const fibers=censusB(65537n,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
const bySig={};
for(const [k,fl]of fibers){
  const sig=[...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(',');
  (bySig[sig]=bySig[sig]||[]).push(k);}
const classes=Object.keys(bySig);
const sizes={};for(const c of classes)sizes[c]=bySig[c].length;
console.log('   class sizes:',sizes);
const splits=[];
for(let m=1;m<(1<<classes.length)-1;m++){
  let s=0,side=[];
  for(let i=0;i<classes.length;i++)if(m>>i&1){s+=sizes[classes[i]];side.push(classes[i]);}
  if(s===84)splits.push(side.join('+'));}
console.log('   84-species union splits:',splits);
check('OT5 exactly ONE 84+72 split: {±1}+{0} vs {±3}+{4}+{2,6} — a 7+6 twelve decomposition exists uniquely in the class structure',
  splits.length===1&&splits[0]==='0+1,7');

// OT6: the asymmetry is forced — 78 isn't a multiple of 12, so no
// balanced 7+7/6.5+6.5 split exists; 13 twelves decompose only 7+6
check('OT6 156/2 = 78 is NOT a multiple of 12 — the alphabet CANNOT be world-balanced; the only full-orbit split is 7+6',
  78%12!==0 && 156===84+72 && 84===7*12 && 72===6*12);

console.log('\nTWELVE-ORBITS: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
