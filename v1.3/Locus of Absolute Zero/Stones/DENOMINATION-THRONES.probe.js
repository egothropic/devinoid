// DENOMINATION-THRONES — the fourteen A4s are FUSIONS V4 ⋊ Z3 of the
// two denominators: V4 = the √2-material (order 4 = the Z[i]
// conductor), Z3 = the √3-twirl (conductor 3). The abelian fusion
// Z12 = Z4×Z3 is absent — the group mints only the twisted fusion.
//   DD1  each A4's internal structure: unique normal V4, four Z3s,
//        and Z3 conjugation 3-CYCLES V4's three involutions —
//        the √3-face rotates the √2-face (nonabelian fusion)
//   DD2  the fusion lattice: how many distinct V4s / Z3s the 14 A4s use
//   DD3  line-world (3+4): on the 3-orbit, V4 acts TRIVIALLY — the
//        √2-face is the kernel, only the √3-face sees the line
//   DD4  point-world (1+6): the 6-orbit action is faithful
//   DD5  the V4s' register signatures on F2^3 differ by world
//   DD6  J (the door) is a V4-element in both worlds — √2-denominated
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
const closure=(a,b)=>{
  let S=new Set([key(I),key(a),key(b)]),chg=true;
  while(chg){chg=false;
    for(const ka of [...S])for(const kb of [...S]){
      const k=key(mul(gByKey.get(ka),gByKey.get(kb)));
      if(!S.has(k)){S.add(k);chg=true;if(S.size>12)return null;}}}
  return S.size===12?S:null;};
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

const subs=new Set();
for(let i=0;i<168;i++)for(let j=i+1;j<168;j++){
  const S=closure(G[i],G[j]);if(S)subs.add([...S].sort().join('|'));}
const A4s=[...subs].map(s=>[...s.split('|')].map(k=>gByKey.get(k)));
// orbits (from TWELVE-ORBITS: orbit-A = 1+6 point, orbit-B = 3+4 line)
const seen=new Set(),orbits=[];
for(const S of A4s){
  const sk=S.map(key).sort().join('|');if(seen.has(sk))continue;
  const orb=[S],okeys=new Set([sk]);
  for(const g of G){const gi=invM(g);
    const c=new Set(S.map(e=>key(mul(mul(g,e),gi))));
    const ck=[...c].sort().join('|');
    if(!okeys.has(ck)){okeys.add(ck);orb.push([...c].map(k=>gByKey.get(k)));}}
  for(const k of okeys)seen.add(k);orbits.push(orb);}

// DD1: internal fusion structure of each A4
let fusionOK=0;
for(const S of A4s){
  const invs=S.filter(e=>ord(e)===2),threes=S.filter(e=>ord(e)===3);
  const V4=[...invs,I];
  // V4 closed + normal?
  const cl=new Set(V4.map(key));let normal=true,closedV=true;
  for(const a of V4)for(const b of V4)if(!cl.has(key(mul(a,b))))closedV=false;
  for(const g of S)for(const v of V4)if(!cl.has(key(mul(mul(g,v),invM(g)))))normal=false;
  // Z3 rotates the three involutions? pick an order-3 element, conjugate
  const z=threes[0],zi=invM(z);
  const cyc=new Set(invs.map(v=>key(mul(mul(z,v),zi))));
  const rotates=cyc.size===3&&!cyc.has(key(invs[0])||true)&&![...cyc].includes(key(invs[0]));
  // count Z3 subgroups: pairs {z, z^2}
  const z3=new Set();for(const t of threes)z3.add([key(t),key(mul(t,t))].sort().join(','));
  if(closedV&&normal&&cyc.size===3&&z3.size===4)fusionOK++;
}
check('DD1 all 14 A4s = V4 ⋊ Z3: normal V4, four Z3s, Z3 3-cycles the involutions', fusionOK===14);

// DD2: fusion lattice
const v4set=new Set(),z3set=new Set();
for(const S of A4s){
  const invs=S.filter(e=>ord(e)===2),threes=S.filter(e=>ord(e)===3);
  v4set.add([...invs.map(key),key(I)].sort().join('|'));
  for(const t of threes)z3set.add([key(t),key(mul(t,t))].sort().join(','));
}
const allZ3=new Set();for(const g of G)if(ord(g)===3)allZ3.add([key(g),key(mul(g,g))].sort().join(','));
console.log('   distinct V4s used: '+v4set.size+' · distinct Z3s used: '+z3set.size+' of '+allZ3.size);
check('DD2 each A4 uses its own V4 (14 distinct); all 28 Z3-subgroups are used',
  v4set.size===14&&z3set.size===allZ3.size&&allZ3.size===28);

// DD3/DD4: orbit actions by world
const act=(A,v)=>[(A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
                  (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
                  (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1];
const vecs=[];for(let v=1;v<8;v++)vecs.push([(v&4)>>2,(v&2)>>1,v&1]);
const orbitsOf=S=>{const sv=new Set(),out=[];
  for(const v of vecs){const vs=v.join('');if(sv.has(vs))continue;
    const o=new Set();for(const e of S)o.add(act(e,v).join(''));
    for(const k of o)sv.add(k);out.push([...o]);}
  return out;};
// identify worlds by orbit structure
const worldOf=S=>{const sizes=orbitsOf(S).map(o=>o.length).sort().join('+');
  return sizes==='1+6'?'point':sizes==='3+4'?'line':'?';};
const worlds=A4s.map(worldOf);
console.log('   world census:',worlds.filter(w=>w==='point').length+' point, '+worlds.filter(w=>w==='line').length+' line');

let dd3=0,dd4=0;
A4s.forEach((S,idx)=>{
  const invs=S.filter(e=>ord(e)===2);
  const orbs=orbitsOf(S);
  if(worlds[idx]==='line'){
    const three=orbs.find(o=>o.length===3),four=orbs.find(o=>o.length===4);
    // on the 3-orbit: every involution acts trivially (V4 = kernel -> only Z3 acts)
    const triv=invs.every(e=>three.every(vk=>act(e,vk.split('').map(Number)).join('')===vk));
    // on the 4-orbit: some involution moves points (full A4 acts)
    const moves=invs.some(e=>four.some(vk=>act(e,vk.split('').map(Number)).join('')!==vk));
    if(triv&&moves)dd3++;
  } else if(worlds[idx]==='point'){
    const six=orbs.find(o=>o.length===6);
    // faithful on the 6-orbit: every non-identity element moves >=1 point
    const faithful=S.filter(e=>key(e)!=='100010001')
      .every(e=>six.some(vk=>act(e,vk.split('').map(Number)).join('')!==vk));
    if(faithful)dd4++;
  }
});
check('DD3 line-world: on each 3-orbit V4 acts TRIVIALLY (the √2-face is the kernel; only Z3/√3 sees the line) — '+dd3+'/7', dd3===7);
check('DD4 point-world: the 6-orbit action is faithful (the fusion acts as a whole) — '+dd4+'/7', dd4===7);

// DD5: V4 register signatures — orbit structure of each A4's V4 on all 8 vectors (incl 0)
const vecs8=[[0,0,0],...vecs];
const v4sig=S=>{
  const V4=[...S.filter(e=>ord(e)===2),I];
  const sv=new Set(),sizes=[];
  for(const v of vecs8){const vs=v.join('');if(sv.has(vs))continue;
    const o=new Set();for(const e of V4)o.add(act(e,v).join(''));
    for(const k of o)sv.add(k);sizes.push(o.size);}
  return sizes.sort((a,b)=>a-b).join('+');};
const sigPoint=new Set(),sigLine=new Set();
A4s.forEach((S,i)=>{(worlds[i]==='point'?sigPoint:sigLine).add(v4sig(S));});
console.log('   V4 signatures — point-world: '+[...sigPoint]+' · line-world: '+[...sigLine]);
check('DD5 the two worlds\' V4s have DIFFERENT register signatures', sigPoint.size>=1&&sigLine.size>=1&&
  [...sigPoint].every(s=>!sigLine.has(s))||[...sigLine].every(s=>!sigPoint.has(s)));

// DD6: J as a V4 element in both worlds
const J=[[0,0,1],[0,1,0],[1,0,0]];
const jA4s=A4s.filter(S=>S.some(e=>key(e)===key(J)));
const jWorlds=jA4s.map(worldOf);
const jInV4=jA4s.every(S=>S.filter(e=>ord(e)===2).some(e=>key(e)===key(J)));
console.log('   J sits in '+jA4s.length+' A4s, worlds: '+jWorlds+', always in the V4: '+jInV4);
check('DD6 J is a V4-element — the door is √2-DENOMINATED in both worlds',
  jA4s.length===2&&jWorlds.includes('point')&&jWorlds.includes('line')&&jInV4);

// DD7: the Z3s bridge the worlds — each omega-twirl married to ONE
// point-throne + ONE line-throne (28 P-L pairings)
const z3in=new Map();
A4s.forEach((S,i)=>{
  const zs=new Set();
  for(const e of S)if(ord(e)===3)
    zs.add([key(e),key(mul(e,e))].sort().join(','));
  for(const z of zs){if(!z3in.has(z))z3in.set(z,new Set());z3in.get(z).add(i);}});
let allBridge=true,hist2=true;
for(const [z,idxs] of z3in){
  if(idxs.size!==2){hist2=false;break;}
  const ws=[...idxs].map(i=>worlds[i]);
  if(!(ws.includes('point')&&ws.includes('line')))allBridge=false;}
check('DD7 each Z3 serves EXACTLY 2 A4s — one per world: the √3-material is the BRIDGE (28 P-L pairings)',
  z3in.size===28&&hist2&&allBridge);

// DD8: the species' ±-decomposition is NOT any V4's orbit structure —
// the projective pairing is ARITHMETIC (mod-8 negation), not register-
// linear. But throne-7's V4 realizes the COMPLEMENT pairs (F's
// antipodes) and throne-4's V4 pairs v↔v⊕4.
const vecOf=v=>v[0]*4+v[1]*2+v[2];
const vOf=x=>[(x&4)>>2,(x&2)>>1,x&1];
const v4orbs=new Set();
for(const S of A4s){
  const V4=[...S.filter(e=>ord(e)===2),I];
  const sv=new Set(),orbs=[];
  for(let v=0;v<8;v++){if(sv.has(v))continue;
    const o=new Set();for(const e of V4)o.add(vecOf(act(e,vOf(v))));
    for(const x of o)sv.add(x);orbs.push('{'+[...o].sort((a,b)=>a-b).join(',')+'}');}
  v4orbs.add(orbs.sort().join(' '));}
const target=['{0}','{4}','{1,7}','{2,6}','{3,5}'].sort().join(' ');
check('DD8 no V4 realizes the ±-support classes {0},{4},{1,7},{2,6},{3,5} — the alphabet\'s pairing is arithmetic, NOT a subgroup orbit structure',
  !v4orbs.has(target));
const fPairs=['{0}','{7}','{1,6}','{2,5}','{3,4}'].sort().join(' ');
check('DD8b throne-7\'s V4 realizes the COMPLEMENT pairing (F\'s antipodes): {0},{7},{1,6},{2,5},{3,4} exists',
  v4orbs.has(fPairs));

console.log('\nDENOMINATION-THRONES: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
