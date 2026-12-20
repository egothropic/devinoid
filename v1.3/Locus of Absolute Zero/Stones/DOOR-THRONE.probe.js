// DOOR-THRONE — where J and F sit in the throne lattice.
// J's fixed set {0,2,5,7} = the magic-line subspace: J should be a
// TRANSVECTION of the line-throne V4 — √2-material of the magic
// line — and its moved set {1,3,4,6} = the off-line coset = the
// non-incidence locus (the √3-bridge set) of its own throne.
//   T1  J in the line-V4 of the magic line {2,5,7}
//   T2  the magic-line V4 = {I, t2, t5=J, t7}: three conditional
//       translations by the axis elements on the off-coset
//   T3  J's point-A4 is the point-throne at one of {2,5,7}
//       (the incidence edge J sits on)
//   T4  J's moved set = the off-axis coset = the non-incidence
//       locus of its own throne
//   T5  the magic line is F-saturated: {0,7}∪{2,5} = exactly two
//       of F's four antipodal pairs
//   T6  the universal letter's throne (point 4) is Z3-BRIDGED to
//       the magic-line throne — 4 ∉ {2,5,7} → non-incidence —
//       door and letter connected by exactly one √3-twirl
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
const A4s=[...subs].map(s=>[...s.split('|')].map(k=>gByKey.get(k)));
const act=(A,v)=>[(A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
                  (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
                  (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1];
const vOf=x=>[(x&4)>>2,(x&2)>>1,x&1];
const vecOf=v=>v[0]*4+v[1]*2+v[2];
const fixedPts=S=>{const els=[...S].map(k=>gByKey.get(k));const out=[];
  for(let p=1;p<8;p++)if(els.every(e=>vecOf(act(e,vOf(p)))===p))out.push(p);
  return out;};
// label thrones
const thrones=A4s.map(S=>{
  const V4=new Set([...S.filter(e=>ord(e)===2),I].map(key));
  const fp=fixedPts(V4);
  return{V4,world:fp.length===1?'P':'L',pt:fp.length===1?fp[0]:null,line:fp.length===3?fp:null};});
console.log('   thrones:',thrones.map(t=>t.world==='P'?'P'+t.pt:'L{'+t.line.join(',')+'}').join(' '));

const J=[[0,0,1],[0,1,0],[1,0,0]];
const MAGIC=[2,5,7];

// T1: J in the magic line's V4
const magicIdx=thrones.findIndex(t=>t.world==='L'&&t.line.join(',')===MAGIC.join(','));
const magicV4=thrones[magicIdx].V4;
check('T1 J is an element of the magic-line {2,5,7} throne\'s V4 (a transvection with that axis)',
  magicIdx>=0&&magicV4.has(key(J)));

// T2: the three involutions of the magic V4 = conditional translations by 2,5,7 on the off-coset {1,3,4,6}
const invs=[...magicV4].filter(k=>k!=='100010001').map(k=>gByKey.get(k));
const tBy=(a,v)=>{const off=![0,2,5,7].includes(vecOf(v));
  return off?vecOf(v)^a:vecOf(v);};
let t2ok=true;
for(const e of invs){
  // find which axis element this transvection translates by
  const a=vecOf(act(e,vOf(1)))^1;
  const correct=[1,3,4,6].every(v=>vecOf(act(e,vOf(v)))===(v^a));
  if(!correct||!MAGIC.includes(a))t2ok=false;
  console.log('   magic-line involution translates off-coset by',a, a===5?'(= J? '+ (key(e)===key(J)) +')':'');
}
check('T2 the three magic-line involutions = conditional translations by 2,5,7 on the off-coset; J = the t5-transvection',
  t2ok&&invs.some(e=>key(e)===key(J)&&vecOf(act(e,vOf(1)))===4));

// T3: J's point-throne — which of {2,5,7}?
const jThrones=thrones.map((t,i)=>t.V4.has(key(J))?i:-1).filter(i=>i>=0);
const jPt=thrones.map((t,i)=>thrones[i].world==='P'&&jThrones.includes(i)?thrones[i].pt:null).filter(x=>x!==null)[0];
console.log('   J in thrones:',jThrones.map(i=>thrones[i].world==='P'?'P'+thrones[i].pt:'L{'+thrones[i].line.join(',')+'}'));
check('T3 J sits in a point-throne on the magic line (the incidence edge) — point '+jPt+' ∈ {2,5,7}',
  jThrones.length===2&&MAGIC.includes(jPt));

// T4: J's moved set = off-axis coset = non-incidence locus
const jMoved=[1,2,3,4,5,6,7].filter(v=>vecOf(act(J,vOf(v)))!==v);
check('T4 J moves exactly {1,3,4,6} = the off-magic-line coset = the non-incidence set of its own throne',
  jMoved.join(',')==='1,3,4,6'&&jMoved.every(v=>!MAGIC.includes(v)));

// T5: magic line = union of two F-pairs
const fPair=v=>v===0?7:v===7?0:7-v;
const fPairs=[[0,7],[1,6],[2,5],[3,4]];
const onLine=fPairs.filter(p=>p.every(v=>MAGIC.includes(v)||v===0));
check('T5 the magic line is F-SATURATED: it is the union of exactly two antipodal pairs {0,7}∪{2,5}',
  onLine.length===2&&[...new Set(onLine.flat())].sort().join(',')==='0,2,5,7');

// T6: universal letter's throne (point 4) Z3-bridged to magic-line throne
const p4Idx=thrones.findIndex(t=>t.world==='P'&&t.pt===4);
const z3of=i=>{const s=new Set();
  for(const e of A4s[i])if(ord(e)===3)s.add([key(e),key(mul(e,e))].sort().join(','));
  return s;};
const shared=[...z3of(p4Idx)].filter(z=>z3of(magicIdx).has(z));
const sharedInv=[...thrones[p4Idx].V4].filter(k=>k!=='100010001'&&magicV4.has(k));
console.log('   P4 ↔ magic-line: shared Z3s: '+shared.length+', shared involutions: '+sharedInv.length);
check('T6 the universal letter\'s throne (point 4) is Z3-BRIDGED to the magic-line throne — door and letter joined by exactly one √3-twirl, zero √2',
  shared.length===1&&sharedInv.length===0);

console.log('\nDOOR-THRONE: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
