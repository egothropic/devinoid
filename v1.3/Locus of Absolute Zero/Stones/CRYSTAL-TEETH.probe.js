// CRYSTAL-TEETH — the open teeth of TETRA-CRYSTAL.
//   T1  cell adjacency: each tet shares exactly ONE edge with each
//       of the other 6 — the tet's 6 edges ARE its 6 neighbors (K7 cells)
//   T2  the seam IS the crystal's face-set: 28 faces x 6 orderings
//       = 168 = |GL(3,2)| — ordered bases = ordered faces; every
//       face's sum-triple {p⊕q,p⊕r,q⊕r} is itself a line (the
//       complementary line = the face's unique carrier cell)
//   T3  edge <-> involution bijection: edge {a,b} <-> incidence
//       (s=a⊕b, {a,b,s}) <-> the V4-shared involution = the edge-axis
//       of tet({a,b,s}) piercing at s (fixed = own line-space,
//       moved = the tet, moved-pairs sum to s)
//   T4  the TWIST: the edge is glued between the two OTHER lines'
//       tets through s — each involution's axis-cell is the one tet
//       that does NOT carry its edge (3 lines through s: 1 axis-cell
//       + 2 gluing-cells)
//   T5  element-doubling mirrors edge-doubling: every non-identity
//       low-order element (21 inv + 56 ord-3) sits in exactly 2 A4s
//       — one per world; I in all 14; order-4/7 elements in NONE
//   T6  species side (negative): the five support-class sizes
//       {5,79,1,70,1} do NOT match crystal multiplicities {4,2,1,7}
//       — no class->layer map; but the complete side 84 = 7x12 =
//       exactly one twelve per cell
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
const act=(A,v)=>[(A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
                  (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
                  (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1];
const vOf=x=>[(x&4)>>2,(x&2)>>1,x&1];
const vecOf=v=>v[0]*4+v[1]*2+v[2];
const closure=(a,b)=>{let S=new Set([key(I),key(a),key(b)]),chg=true;
  while(chg){chg=false;for(const ka of[...S])for(const kb of[...S]){
    const k=key(mul(gByKey.get(ka),gByKey.get(kb)));
    if(!S.has(k)){S.add(k);chg=true;if(S.size>12)return null;}}}
  return S.size===12?S:null;};
const subs=new Set();
for(let i=0;i<168;i++)for(let j=i+1;j<168;j++){
  const S=closure(G[i],G[j]);if(S)subs.add([...S].sort().join('|'));}
const A4s=[...subs].map(s=>s.split('|').map(k=>gByKey.get(k)));
const V4s=A4s.map(S=>new Set([...S.filter(e=>ord(e)===2),I].map(key)));
const label=V4=>{
  const els=[...V4].map(k=>gByKey.get(k)),fixed=[];
  for(let p=1;p<8;p++)if(els.every(e=>vecOf(act(e,vOf(p)))===p))fixed.push(p);
  return fixed.length===1?{world:'P',pt:fixed[0]}:{world:'L',line:fixed};};
const labels=V4s.map(label);
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};
const LINES=[[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const PTS=[1,2,3,4,5,6,7];
const tets=LINES.map(l=>PTS.filter(p=>!l.includes(p)));
const edgesOf=t=>{const e=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)e.push([t[i],t[j]].sort((a,b)=>a-b).join(','));return e;};
const tetEdges=tets.map(edgesOf);

check('T0 machinery: 14 A4s, 7 point + 7 line thrones',
  A4s.length===14&&labels.filter(l=>l.world==='P').length===7);

// T1: cell adjacency = K7 — every tet-pair shares exactly 1 edge
let adj=true;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)
  if(tetEdges[i].filter(e=>tetEdges[j].includes(e)).length!==1)adj=false;
check('T1 every tet-pair shares exactly ONE edge — each cell\'s 6 edges are its 6 neighbors (K7 of cells)',
  adj);

// T2: faces x orderings = the seam
const isLine=(a,b,c)=>(a^b^c)===0;
let nonColl=0,sumIsLine=0;
for(let a=1;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++)
  if(!isLine(a,b,c)){nonColl++;
    if(isLine(a^b,a^c,b^c))sumIsLine++;}
check('T2 the seam IS the crystal\'s face-set: 28 faces x 6 orderings = 168 = |GL(3,2)|; every face\'s sum-triple is a line (its carrier cell)',
  nonColl===28&&nonColl*6===168&&sumIsLine===28);

// T3: edge <-> involution — the edge-axis of the own-line tet at s
const lineIdx=(a,b)=>{const l=[a,b,a^b].sort((x,y)=>x-y).join(',');
  return LINES.findIndex(x=>x.join(',')===l);};
const invOfIncidence=(s,li)=>{
  const lv4i=labels.findIndex(x=>x.world==='L'&&x.line.join(',')===LINES[li].join(','));
  const pv4i=labels.findIndex(x=>x.world==='P'&&x.pt===s);
  return [...V4s[lv4i]].filter(k=>V4s[pv4i].has(k)&&k!==key(I))[0];};
let t3=true;
for(let a=1;a<8;a++)for(let b=a+1;b<8;b++){
  const s=a^b,li=lineIdx(a,b),g=gByKey.get(invOfIncidence(s,li));
  const moved=PTS.filter(v=>vecOf(act(g,vOf(v)))!==v);
  if(moved.join(',')!==tets[li].join(',')||
     !moved.every(v=>(v^vecOf(act(g,vOf(v))))===s))t3=false;}
check('T3 each of the 21 edges <-> the involution at incidence (a⊕b,{a,b,a⊕b}): it fixes its line-space and moves the OWN tet in pairs summing to a⊕b — the edge-axis piercing at s',
  t3);

// T4: the twist — edge glued between the OTHER two lines' cells
let t4=true;
for(let a=1;a<8;a++)for(let b=a+1;b<8;b++){
  const s=a^b,own=lineIdx(a,b);
  const holders=tets.map((t,i)=>(t.includes(a)&&t.includes(b))?i:-1).filter(i=>i>=0);
  const throughS=LINES.map((l,i)=>l.includes(s)?i:-1).filter(i=>i>=0);
  if(throughS.length!==3||holders.join(',')!==throughS.filter(i=>i!==own).join(','))t4=false;}
check('T4 the twist: each edge is glued between the tets of the OTHER two lines through s — the involution\'s axis-cell is the one cell NOT carrying its edge',
  t4);

// T5: element-doubling = edge-doubling
const memb={};for(const e of G)memb[key(e)]=0;
for(const S of A4s)for(const e of S)memb[key(e)]++;
let t5=memb[key(I)]===14,zeroHot=0,crossBad=0;
for(const e of G){const o=ord(e);
  if(o===4||o===7)zeroHot+=(memb[key(e)]!==0?1:0);
  if(o===2||o===3){
    if(memb[key(e)]!==2)t5=false;
    else{const idx=A4s.map((S,i)=>S.some(x=>key(x)===key(e))?i:-1).filter(i=>i>=0);
      if(new Set(idx.map(i=>labels[i].world)).size!==2)crossBad++;}}}
check('T5 every non-identity low-order element sits in exactly 2 A4s — one per world; I in all 14; order-4/7 in none',
  t5&&zeroHot===0&&crossBad===0);

// T6: species classes vs crystal multiplicities (negative datum)
const cSrc=require('fs').readFileSync(__dirname+'/TRIADIC-CENSUS.probe.js','utf8');
const censusB=eval(cSrc.slice(0,cSrc.indexOf('let pass = 0'))+'\n;censusB');
const fibers=censusB(65537n,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
const bySig={};
for(const [k,fl]of fibers){
  const sig=[...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(',');
  (bySig[sig]=bySig[sig]||[]).push(k);}
const sizes=Object.keys(bySig).sort().map(c=>bySig[c].length).sort((a,b)=>a-b);
console.log('   support-class sizes:',sizes,'vs crystal multiplicities {1,2,4,7}');
check('T6 negative: class sizes '+sizes+' are NOT the crystal multiplicities {4,2,1,7} — no class->layer map; but complete side 84=7x12 = one twelve per cell',
  sizes.join(',')==='1,1,5,70,79'&&(bySig['1,7'].length+bySig['0'].length)===84);

console.log('\nCRYSTAL-TEETH: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
