// THRONE-WIRING — the internal lattice of the fourteen A4s.
// Prediction: the V4-sharing graph (involutions shared between
// thrones) IS the Fano incidence graph (7 points + 7 lines, 21
// incidences), and the Z3-bridge graph (shared omega-twirls) IS
// Fano NON-incidence (points off lines, 28 pairs, 4-regular).
// The two denominators would then partition the complete 7x7
// point-line relation: √2 wires incidence, √3 wires non-incidence.
//   W1  each of the 21 involutions sits in exactly 2 V4s
//   W2  V4-sharing graph: exactly 21 edges, all cross-world
//   W3  sharing ⟺ incidence: point-V4(p) ∩ line-V4(l) ≠ {I} iff p∈l
//   W4  Z3-bridges ⟺ non-incidence: shared Z3 iff p∉l (4-regular)
//   W5  <F, V4_7> in AGL(3,2): order-8 elementary abelian, orbits =
//       F's four antipodal pairs — the carry pairing IS a group orbit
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
const invM=A=>{let X=A;while(key(mul(X,A))!=='100010001')X=mul(X,A);return X;};
const gByKey=new Map(G.map(g=>[key(g),g]));
const closure=(a,b)=>{let S=new Set([key(I),key(a),key(b)]),chg=true;
  while(chg){chg=false;for(const ka of[...S])for(const kb of[...S]){
    const k=key(mul(gByKey.get(ka),gByKey.get(kb)));
    if(!S.has(k)){S.add(k);chg=true;if(S.size>12)return null;}}}
  return S.size===12?S:null;};
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

// 14 A4s
const subs=new Set();
for(let i=0;i<168;i++)for(let j=i+1;j<168;j++){
  const S=closure(G[i],G[j]);if(S)subs.add([...S].sort().join('|'));}
const A4s=[...subs].map(s=>[...s.split('|')].map(k=>gByKey.get(k)));
const V4s=A4s.map(S=>{const s=new Set([...S.filter(e=>ord(e)===2),I].map(key));return s;});
console.log('   14 V4s recovered:',new Set(V4s.map(v=>[...v].sort().join(','))).size);

// label: point-V4 (signature 1+1+2+2+2 -> fixed nonzero point) vs line-V4 (1+1+1+1+4 -> fixed line)
const act=(A,v)=>[(A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
                  (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
                  (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1];
const vOf=x=>[(x&4)>>2,(x&2)>>1,x&1];
const vecOf=v=>v[0]*4+v[1]*2+v[2];
const label=V4=>{
  const els=[...V4].map(k=>gByKey.get(k));
  const fixed=[];
  for(let p=1;p<8;p++){
    if(els.every(e=>vecOf(act(e,vOf(p)))===p))fixed.push(p);}
  if(fixed.length===1)return{world:'P',pt:fixed[0]};
  if(fixed.length===3)return{world:'L',line:fixed};
  return{world:'?',fixed};};
const labels=V4s.map(label);
const pN=labels.filter(l=>l.world==='P').length,lN=labels.filter(l=>l.world==='L').length;
console.log('   labels: '+pN+' point-V4s (pts '+labels.filter(l=>l.world==='P').map(l=>l.pt).sort()+'), '+lN+' line-V4s');

// W1: involution memberships
const invCount=new Map();
for(const g of G)if(ord(g)===2)invCount.set(key(g),0);
for(const V of V4s)for(const k of V)if(invCount.has(k))invCount.set(k,invCount.get(k)+1);
check('W1 each of the 21 involutions sits in exactly 2 V4s',
  invCount.size===21&&[...invCount.values()].every(n=>n===2));

// W2: sharing graph — edges between V4s sharing >=1 involution
const edges=[];
for(let i=0;i<14;i++)for(let j=i+1;j<14;j++){
  const sh=[...V4s[i]].filter(k=>k!=='100010001'&&V4s[j].has(k));
  if(sh.length)edges.push({i,j,n:sh.length,worlds:labels[i].world+labels[j].world});}
const crossW=edges.filter(e=>e.worlds==='PL'||e.worlds==='LP').length;
console.log('   sharing edges: '+edges.length+' ('+crossW+' cross-world), shared-element counts:',[...new Set(edges.map(e=>e.n))]);
check('W2 V4-sharing graph: exactly 21 edges, ALL cross-world (no same-world sharing)',
  edges.length===21&&crossW===21);

// W3: sharing ⟺ Fano incidence p∈l
const lineOf=i=>labels[i].line;
let w3ok=true;
for(const e of edges){
  const p=labels[e.i].world==='P'?labels[e.i].pt:labels[e.j].pt;
  const l=labels[e.i].world==='L'?labels[e.i].line:labels[e.j].line;
  if(!l.includes(p))w3ok=false;}
// and every incidence is realized: 7 lines x 3 pts = 21
check('W3 every sharing edge is a point-ON-line incidence; all 21 incidences realized',
  w3ok&&edges.length===21);

// W4: Z3-bridges ⟺ non-incidence
const z3of=S=>{const s=new Set();
  for(const e of S)if(ord(e)===3)s.add([key(e),key(mul(e,e))].sort().join(','));
  return s;};
const Z3s=A4s.map(z3of);
const bridges=[];
for(let i=0;i<14;i++)for(let j=i+1;j<14;j++){
  if(labels[i].world===labels[j].world)continue;
  const sh=[...Z3s[i]].filter(z=>Z3s[j].has(z)).length;
  if(sh)bridges.push({i,j,n:sh});}
let w4ok=bridges.length===28;
for(const b of bridges){
  const p=labels[b.i].world==='P'?labels[b.i].pt:labels[b.j].pt;
  const l=labels[b.i].world==='L'?labels[b.i].line:labels[b.j].line;
  if(l.includes(p))w4ok=false;}
check('W4 Z3-bridges = NON-incidence: 28 edges, every bridge is a point OFF its line',
  w4ok&&bridges.every(b=>b.n===1));

// W5: <F, V4_7> in AGL(3,2)
// affine maps (A,t): v -> Av + t ; F = (I, 7)
const aMul=(a,b)=>{const A=mul(a.A,b.A);
  const av=act(a.A,b.t);const t=[av[0]^a.t[0],av[1]^a.t[1],av[2]^a.t[2]];
  return{A,t};};
const aAct=(a,v)=>{const av=act(a.A,v);return[av[0]^a.t[0],av[1]^a.t[1],av[2]^a.t[2]];};
const F={A:I,t:[1,1,1]};
const v47=V4s.find((V,i)=>labels[i].world==='P'&&labels[i].pt===7);
const gens=[F,...[...v47].map(k=>({A:gByKey.get(k),t:[0,0,0]}))];
const agKey=a=>key(a.A)+':'+a.t.join('');
let grp=new Map();grp.set(agKey({A:I,t:[0,0,0]}),{A:I,t:[0,0,0]});
let chg=true;
while(chg){chg=false;
  for(const a of [...grp.values()])for(const b of gens){
    const c=aMul(a,b);const k=agKey(c);
    if(!grp.has(k)){grp.set(k,c);chg=true;}}}
const els=[...grp.values()];
let abelian=true,ord2=true;
for(const a of els)for(const b of els)
  if(agKey(aMul(a,b))!==agKey(aMul(b,a)))abelian=false;
for(const a of els)if(agKey(aMul(a,a))!==agKey({A:I,t:[0,0,0]}))ord2=false;
// orbits on the 8 vectors
const seenV=new Set(),orbits=[];
for(let v=0;v<8;v++){if(seenV.has(v))continue;
  const o=new Set();for(const e of els)o.add(vecOf(aAct(e,vOf(v))));
  for(const x of o)seenV.add(x);orbits.push([...o].sort((a,b)=>a-b));}
console.log('   <F,V4_7>: order '+els.length+', abelian '+abelian+', all order<=2 '+ord2+', orbits '+orbits.map(o=>'{'+o.join(',')+'}').join(''));
const fOrb=['{0,7}','{1,6}','{2,5}','{3,4}'].sort().join(' ');
check('W5 <F,V4_7> = Z2^3 (order 8, elementary abelian); orbits = F\'s antipodal pairs',
  els.length===8&&abelian&&ord2&&orbits.map(o=>'{'+o.join(',')+'}').sort().join(' ')===fOrb);

// W6: the wiring is COMPLETE bipartite — every P-L pair is connected
// by exactly ONE denominator (shared involution XOR shared Z3)
let w6ok=true;
for(let i=0;i<14;i++)for(let j=i+1;j<14;j++){
  if(labels[i].world===labels[j].world)continue;
  const shInv=[...V4s[i]].some(k=>k!=='100010001'&&V4s[j].has(k));
  const shZ3=[...Z3s[i]].some(z=>Z3s[j].has(z));
  if(shInv===shZ3)w6ok=false;}
check('W6 every P-L pair is wired by EXACTLY ONE denominator: K_{7,7} = 21 incidence(V4) + 28 non-incidence(Z3); same-world pairs are unwired',
  w6ok&&edges.length+bridges.length===49);

console.log('\nTHRONE-WIRING: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
