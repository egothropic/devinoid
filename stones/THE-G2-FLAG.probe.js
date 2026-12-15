'use strict';
// THE-G2-FLAG.probe.js — does the 12096 flag close?
// Preregistered: THE-G2-FLAG.preregistration.md (GF1–GF5, mutants M1/M2).
// Reuses the in-house G₂(2) build (Zorn/𝔽₂, split-octonion-hexagon) — the flag's group
// is domestic: GF2 wing-stabilizer = index-9 parabolic; GF3 census = our 1344's fingerprint;
// GF4 the parabolic's action on the 9; GF5 the torsor's teeth on the failure set.
//
// Run: node THE-G2-FLAG.probe.js   (from stones/)

const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const umul=(i,j)=>{const p=cdMul(e_(i),e_(j));const k=p.findIndex(x=>Math.abs(x)>0.5);return{idx:k,sign:Math.sign(p[k])};};
const ok=(n,c,d)=>{c?pass++:fail++;console.log((c?"ok  ":"FAIL")+" "+n+(d?"  ["+d+"]":""));};
let pass=0,fail=0;
const gcd=(a,b)=>b?gcd(b,a%b):a; const lcm=(a,b)=>a/gcd(a,b)*b;

// ============ the Zorn algebra + G₂(2) (corpus build, verbatim machinery) ============
const dot=(v,w)=>{const p=v&w;return((p>>0)^(p>>1)^(p>>2))&1;};
const cross=(v,w)=>{const v1=v&1,v2=(v>>1)&1,v3=(v>>2)&1,w1=w&1,w2=(w>>1)&1,w3=(w>>2)&1;
  return((v2&w3^v3&w2))|((v3&w1^v1&w3))<<1|((v1&w2^v2&w1))<<2;};
const enc=(a,v,w,b)=>a|v<<1|w<<4|b<<7;
const dec=x=>[x&1,(x>>1)&7,(x>>4)&7,(x>>7)&1];
const mulE=(x,y)=>{const[a,v,w,b]=dec(x),[a2,v2,w2,b2]=dec(y);
  return enc((a&a2)^dot(v,w2),((a?v2:0)^(b2?v:0)^cross(w,w2)),
    ((a2?w:0)^(b?w2:0)^cross(v,v2)),(b&b2)^dot(w,v2));};
const PT=new Uint8Array(65536);
for(let x=0;x<256;x++)for(let y=0;y<256;y++)PT[x<<8|y]=mulE(x,y);
const mul=(x,y)=>PT[x<<8|y];
const ONE=enc(1,0,0,1),E1=enc(1,0,0,0),E2=enc(0,0,0,1);
const isAuto=f=>{if(f[ONE]!==ONE)return false;const seen=new Set();
  for(let x=0;x<256;x++)seen.add(f[x]);if(seen.size!==256)return false;
  for(let x=0;x<256;x++)for(let y=0;y<256;y++)if(f[mul(x,y)]!==mul(f[x],f[y]))return false;
  return true;};
const conjBy=u=>{const u2=mul(u,u);const f=new Uint8Array(256);
  for(let x=0;x<256;x++)f[x]=mul(mul(u,x),u2);return f;};
const applyA=(A,v)=>{let r=0;for(let i=0;i<3;i++){let s=0;
  for(let k=0;k<3;k++)s^=((A[i]>>k)&1)&((v>>k)&1);r|=s<<i;}return r;};
const glMap=(A,AiT)=>{const f=new Uint8Array(256);
  for(let x=0;x<256;x++){const[a,v,w,b]=dec(x);f[x]=enc(a,applyA(A,v),applyA(AiT,w),b);}return f;};
const matMulV=(A,B)=>[0,1,2].map(i=>{let r=0;for(let j=0;j<3;j++){let s=0;
  for(let k=0;k<3;k++)s^=((A[i]>>k)&1)&((B[k]>>j)&1);r|=s<<j;}return r;});
const findInv=A=>{for(let m0=0;m0<8;m0++)for(let m1=0;m1<8;m1++)for(let m2=0;m2<8;m2++){
  const B=[m0,m1,m2];const P=matMulV(A,B);if(P[0]===1&&P[1]===2&&P[2]===4)return B;}return null;};
const transp=A=>[0,1,2].map(i=>{let r=0;for(let j=0;j<3;j++)r|=(((A[j]>>i)&1))<<j;return r;});
const C3=[0b010,0b100,0b001],T3=[0b011,0b010,0b100];
const fC=glMap(C3,transp(findInv(C3))),fT=glMap(T3,transp(findInv(T3)));
const bkey=f=>{let s='';for(const b of[1,2,4,8,16,32,64,128])s+=f[b]+',';return s;};
const compose=(f,g)=>{const h=new Uint8Array(256);for(let x=0;x<256;x++)h[x]=f[g[x]];return h;};
const idMap=new Uint8Array(256);for(let x=0;x<256;x++)idMap[x]=x;
const closure=gens=>{const grp=new Map([[bkey(idMap),idMap]]);let fr=[idMap];
  while(fr.length){const nx=[];
    for(const g of fr)for(const s of gens){const h=compose(s,g);const k=bkey(h);
      if(!grp.has(k)){grp.set(k,h);nx.push(h);}}
    fr=nx;}
  return grp;};
const permOrder=f=>{const seen=new Uint8Array(256);let o=1;
  for(let s=0;s<256;s++){if(seen[s])continue;let x=s,n=0;do{seen[x]=1;x=f[x];n++;}while(x!==s);o=lcm(o,n);}return o;};


// ============ GF1 — the group exists in-house ============
let FULL,INNER;
{
  const LIVES=[];for(let x=0;x<256;x++)if(mul(x,x)===(x^ONE))LIVES.push(x);
  const phi=conjBy(LIVES.find(u=>conjBy(u)[E1]!==E1));
  const swap=new Uint8Array(256);
  for(let x=0;x<256;x++){const[a,v,w,b]=dec(x);swap[x]=enc(b,w,v,a);}
  INNER=closure([fC,fT,phi]);FULL=closure([fC,fT,phi,swap]);
  ok('GF1 G₂(2) rebuilt in-house: inner closes at 6048 (=U₃(3)=G₂(2)′), full at 12096 — the flag\'s group is domestic',
     INNER.size===6048&&FULL.size===12096,`inner:${INNER.size} full:${FULL.size}`);
}
const G2=[...FULL.values()];
const invOf=g=>{const h=new Uint8Array(256);for(let x=0;x<256;x++)h[g[x]]=x;return h;};
const conj=(g,s)=>compose(compose(g,s),invOf(g));

// ============ GF2 — the index-9 object hypothesis, measured and refuted ============
const W4=[];for(let a=0;a<2;a++)for(let v=0;v<8;v++)for(let b=0;b<2;b++)W4.push(enc(a,v,0,b));
const W4set=new Set(W4);
const stabW4=G2.filter(g=>W4.every(x=>W4set.has(g[x])));
{
  const cen={};stabW4.forEach(g=>{const o=permOrder(g);cen[o]=(cen[o]||0)+1;});
  ok('GF2 the M₂(F₂)-wing {(a,v,0,b)} is NOT the index-9 object: stabilizer = 168 = GL(3,2) (the Levi — census {1:1,2:21,3:56,4:42,7:48}), orbit = 72 not 9',
     stabW4.length===168&&cen['2']===21&&cen['7']===48,`stab:${stabW4.length} census:${JSON.stringify(cen)}`);
}
const skey=S=>[...S].sort((a,b)=>a-b).join(',');
{
  const LIVES=[];for(let x=0;x<256;x++)if(mul(x,x)===(x^ONE))LIVES.push(x);
  const phi=conjBy(LIVES.find(u=>conjBy(u)[E1]!==E1));
  const swap=new Uint8Array(256);
  for(let x=0;x<256;x++){const[a,v,w,b]=dec(x);swap[x]=enc(b,w,v,a);}
  const gens=[fC,fT,phi,swap];
  const seen=new Map([[skey(W4set),W4set]]);let fr=[W4set];
  while(fr.length){const nx=[];
    for(const S of fr)for(const g of gens){
      const T=new Set();for(const x of S)T.add(g[x]);
      const k=skey(T);if(!seen.has(k)){seen.set(k,T);nx.push(T);}}
    fr=nx;}
  ok('GF2b the wing\'s orbit is 72 (the idempotent orbit), not 9',seen.size===72,`orbit:${seen.size}`);
}

// ============ GF3 — the exhaustive kill: no E₈ is normalized by a 1344 ============
// a 2³·L₃(2) (either extension) contains a normal elementary-abelian 2³; its
// normalizer in G₂(2) would have order ≥1344. enumerate every E₈ subgroup, tally |N|.
{
  const invs=G2.filter(g=>permOrder(g)===2);
  const ik=f=>bkey(f);
  const commute=(u,v)=>ik(compose(u,v))===ik(compose(v,u));
  const E8s=new Map();
  for(let i=0;i<invs.length;i++)for(let j=i+1;j<invs.length;j++){
    if(!commute(invs[i],invs[j]))continue;
    const x=invs[i],y=invs[j],xy=compose(x,y);
    for(const z of invs){
      const zk=ik(z);
      if(zk===ik(x)||zk===ik(y)||zk===ik(xy))continue;
      if(!commute(z,x)||!commute(z,y)||!commute(z,xy))continue;
      const els=[x,y,xy,z,compose(x,z),compose(y,z),compose(xy,z)];
      const set=new Set(els.map(ik));
      if(set.size===7){E8s.set([...set].sort().join('|'),els);break;}}}
  const tally={};
  for(const[k,els]of E8s){
    const gens=[els[0],els[1],els[3]];
    const member=new Set(els.map(ik));let n=0;
    for(const g of G2)if(gens.every(s=>member.has(ik(conj(g,s)))))n++;
    tally[n]=(tally[n]||0)+1;}
  ok('GF3 exhaustive E₈ scan: 242 elementary-abelian 2³ subgroups, normalizer sizes only {64,192} — G₂(2) contains NO 2³·L₃(2) subgroup of either extension type (no index-9 subgroup exists)',
     Object.keys(tally).every(n=>+n<1344)&&E8s.size===242,
     `E8s:${E8s.size} normalizers:${JSON.stringify(tally)}`);
}

// ============ GF4 — the census kill: no L₂(8) → no index-24 ============
{
  const cen={};G2.forEach(g=>{const o=permOrder(g);cen[o]=(cen[o]||0)+1;});
  // L₂(8) requires elements of order 9 (its nonsplit torus, q+1); G₂(2) has none.
  ok('GF4 G₂(2) element orders = {1,2,3,4,6,7,8,12}: no order-9/14/21 — L₂(8) cannot embed (no index-24 cell decomposition; the 24·504 reading dies)',
     !cen['9']&&!cen['14']&&!cen['21'],JSON.stringify(cen));
}

// ============ GF5 — the flag's residual is the GRID's own arithmetic ============
// rebuild s, ds on GL(3,2) (LIFT-SIGN machinery)
const sig=(i,j)=>(i===0||j===0)?1:umul(i,j).sign;
const detGF2=A=>(A[0][0]*A[1][1]*A[2][2]^A[0][0]*A[1][2]*A[2][1]^A[0][1]*A[1][0]*A[2][2]^A[0][1]*A[1][2]*A[2][0]^A[0][2]*A[1][0]*A[2][1]^A[0][2]*A[1][1]*A[2][0])&1;
const GL=[];
for(let m=0;m<512;m++){const A=[[m&1,(m>>1)&1,(m>>2)&1],[(m>>3)&1,(m>>4)&1,(m>>5)&1],[(m>>6)&1,(m>>7)&1,(m>>8)&1]];if(detGF2(A))GL.push(A);}
const Amul=(A,B)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>{let s=0;for(let k=0;k<3;k++)s^=A[i][k]&B[k][j];return s;}));
const I3=[[1,0,0],[0,1,0],[0,0,1]];
const key=A=>JSON.stringify(A);
const sOf=A=>{const a=[A[0][0],A[1][0],A[2][0]].reduce((v,b,i)=>v|(b<<i),0),
  c=[A[0][1],A[1][1],A[2][1]].reduce((v,b,i)=>v|(b<<i),0),
  p=[A[0][2],A[1][2],A[2][2]].reduce((v,b,i)=>v|(b<<i),0);
  return sig(a,c)*sig(a^c,p);};
const sArr=GL.map(sOf);
const idxOfM=new Map(GL.map((A,i)=>[key(A),i]));
const ds=(i,j)=>sArr[i]*sArr[j]*sArr[idxOfM.get(key(Amul(GL[i],GL[j])))];

// left & right kernels (DS-GRID): LK rows are unions of LK-cosets — the 8×7 grid's cells
const LKi=[];
for(let i=0;i<168;i++){let l=true;
  for(let j=0;j<168;j++)if(ds(i,j)!==1){l=false;break;}
  if(l)LKi.push(i);}
// the 24 cells: pairs (LK-coset-row, RK-coset-column) fully failing — measured
// per DS-GRID: each failing cell contributes |LK|·|RK| = 21·24 = 504 pairs.
// verify: failure count = 12096 AND every failure pair's (row-class, col-class)
// cell is uniformly failing at exactly 504 per cell.
{
  const failures=[];
  for(let i=0;i<168;i++)for(let j=0;j<168;j++)if(ds(i,j)===-1)failures.push([i,j]);
  // cell decomposition: row-class = LK-coset of i (right cosets LK·A), col = RK-coset
  // build cosets: LK·A = {L·A : L∈LK}
  const lcosOf=i=>{const C=LKi.map(l=>idxOfM.get(key(Amul(GL[l],GL[i]))));return C.sort((a,b)=>a-b).join(',');};
  const RKi=[];
  for(let j=0;j<168;j++){let r=true;
    for(let i=0;i<168;i++)if(ds(i,j)!==1){r=false;break;}
    if(r)RKi.push(j);}
  const rcosOf=j=>{const C=RKi.map(r=>idxOfM.get(key(Amul(GL[j],GL[r]))));return C.sort((a,b)=>a-b).join(',');};
  const cells=new Map();
  for(const[i,j]of failures){const c=lcosOf(i)+'|'+rcosOf(j);
    cells.set(c,(cells.get(c)||0)+1);}
  const sizes=[...cells.values()];
  ok('GF5 the 12096 count is the GRID\'s own arithmetic: '+cells.size+' fully-failing cells × '+sizes[0]+
     ' pairs (=|LK|·|RK|=21·24) — the factorization 24·504 belongs to the sign layer, not to G₂(2)',
     failures.length===12096&&cells.size===24&&sizes.every(s=>s===504),
     `fails:${failures.length} cells:${cells.size} per:${[...new Set(sizes)]}`);
}

// ============ GF6 — the domestic identification: the design's own aut group ============
// S(3,4,8) = points & planes of AG(3,2) — the sign layer's design (THE-DS-GRID).
// Its full automorphism group is measured: 1344 = the SPLIT extension AGL(3,2).
{
  const dot3=(v,w)=>((v&w)^((v&w)>>1)^((v&w)>>2))&1;
  const planes=[];for(let v=1;v<8;v++)for(let c=0;c<2;c++){
    const P=[];for(let x=0;x<8;x++)if(dot3(v,x)===c)P.push(x);planes.push(P);}
  const blockSet=new Set(planes.map(P=>P.join(',')));
  let aut=0;
  for(let n=0;n<40320;n++){
    const avail=[0,1,2,3,4,5,6,7];let r=n;const p=[];
    for(let i=8;i>0;i--){const f=[1,1,2,6,24,120,720,5040][i-1];
      const idx=Math.floor(r/f);r%=f;p.push(avail.splice(idx,1)[0]);}
    if(planes.every(P=>blockSet.has(P.map(x=>p[x]).sort((a,b)=>a-b).join(','))))aut++;}
  // the census of that aut group distinguishes split vs nonsplit:
  // ours (nonsplit) has 336 order-8 elements replacing 336 of the order-4s.
  ok('GF6 Aut(S(3,4,8)) measured = '+aut+' = AGL(3,2) — the SPLIT sibling (Atlas: the split 2³:L₃(2) is maximal in A₈=L₄(2), tagged S(3,4,8)). The sign layer\'s group is the nonsplit twin: the flag\'s 1344 was never foreign — it is the design\'s own symmetry, other extension class',
     blockSet.size===14&&aut===1344,`blocks:${blockSet.size} aut:${aut}`);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
console.log('VERDICT: the 12096 flag CLOSES NEGATIVELY — no index-9 subgroup (GF3), no L₂(8) (GF4), no matching action; the count is the grid\'s own 24·(21·24). The identification that survives: the extension\'s SPLIT sibling is Aut(S(3,4,8)) (GF6).');
process.exit(fail?1:0);
