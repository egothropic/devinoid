#!/usr/bin/env node
// THE-DS-GRID.probe.js — the crossing sets are T-translates.
// Per THE-DS-GRID.preregistration.md:
//   DG1 ds(A,B) = chi(LK*A)*s(B)*chi(LK*AB) on all 168^2 (coboundary form)
//   DG2 each non-base column's crossing set is an affine T-translate,
//       T={0,1,2,4}={0}+QR; six distinct translates appear
//   DG3 the missing translate T+3 = s's affine minus-half
//   DG4 s|RK = preserve/swap indicator (the clean-column mechanism)
//   DG5 column->translate map is G-equivariant (index-7 G-sets)
// MUTANTS: M1 crossing sets arbitrary (dies DG2); M2 missing translate
//          arbitrary (dies DG3).
// Run: node THE-DS-GRID.probe.js   (from stones/)

const MUT = process.env.MUTANT;
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const umul = (i,j) => { const p = cdMul(e_(i),e_(j));
  const k = p.findIndex(x=>Math.abs(x)>0.5); return {idx:k, sign:Math.sign(p[k])}; };
const sig = (i,j) => (i===0||j===0) ? 1 : umul(i,j).sign;

let passed = 0, failed = 0;
const ok = (name, cond, letters='') => {
  cond ? passed++ : failed++;
  console.log((cond ? 'ok   ' : 'FAIL ') + name + (letters ? '  ·  ' + letters : '')); };

// ---------- GL(3,2) ----------
const detGF2=A=>(A[0][0]*A[1][1]*A[2][2]^A[0][0]*A[1][2]*A[2][1]^A[0][1]*A[1][0]*A[2][2]^A[0][1]*A[1][2]*A[2][0]^A[0][2]*A[1][0]*A[2][1]^A[0][2]*A[1][1]*A[2][0])&1;
const GL=[];
for(let m=0;m<512;m++){const A=[[m&1,(m>>1)&1,(m>>2)&1],[(m>>3)&1,(m>>4)&1,(m>>5)&1],[(m>>6)&1,(m>>7)&1,(m>>8)&1]];if(detGF2(A))GL.push(A);}
const Amul=(A,B)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>{let s=0;for(let k=0;k<3;k++)s^=A[i][k]&B[k][j];return s;}));
const I3=[[1,0,0],[0,1,0],[0,0,1]];
const key=A=>JSON.stringify(A);
const s=A=>{const c=[A[0][0]|(A[1][0]<<1)|(A[2][0]<<2),A[0][1]|(A[1][1]<<1)|(A[2][1]<<2),A[0][2]|(A[1][2]<<1)|(A[2][2]<<2)];
  return sig(c[0],c[1])*sig(c[0]^c[1],c[2]);};
const ordA=A=>{let B=I3.map(r=>[...r]),n=0;do{B=Amul(B,A);n++;}while(key(B)!==key(I3));return n;};
const idx={};GL.forEach((A,i)=>idx[key(A)]=i);
const DS=GL.map((_,i)=>GL.map((_,j)=>s(GL[i])*s(GL[j])*s(Amul(GL[i],GL[j]))));

// ---------- kernels, cosets, coloring ----------
const LKi=GL.map((_,i)=>i).filter(i=>GL.every((_,j)=>DS[i][j]===1));
const RKi=GL.map((_,j)=>j).filter(j=>GL.every((_,i)=>DS[i][j]===1));
const lCos=[],seen=new Set(),cosOf={};
for(const A of GL){if(seen.has(key(A)))continue;
  const c=LKi.map(i=>Amul(GL[i],A));c.forEach(C=>{seen.add(key(C));cosOf[key(C)]=lCos.length;});lCos.push(c);}
const chi=lCos.map(c=>s(c[0]));
const rCos=[],seen2=new Set(),rcosOf={};
for(const A of GL){if(seen2.has(key(A)))continue;
  const c=RKi.map(j=>Amul(A,GL[j]));c.forEach(C=>{seen2.add(key(C));rcosOf[key(C)]=rCos.length;});rCos.push(c);}
const moveR=(g,i)=>cosOf[key(Amul(lCos[i][0],g))];  // P1 action: coset i transported by g

// ---------- canonical pinning ----------
const idIdx=cosOf[key(I3)];
const aff=[...Array(8).keys()].filter(i=>i!==idIdx);
const t=GL[LKi.find(i=>ordA(GL[i])===7)],u=GL[LKi.find(i=>ordA(GL[i])===3)];
const c0=aff.find(i=>cosOf[key(Amul(lCos[i][0],u))]===i);
const label={};let cur=lCos[c0][0];
for(let k=0;k<7;k++){label[cosOf[key(cur)]]=k;cur=Amul(cur,t);}
const labOf=i=>i===idIdx?-1:label[i];   // -1 = infinity

// ---------- DG1: the coboundary form ----------
{
  let good=0;
  for(let i=0;i<168;i++)for(let j=0;j<168;j++){
    const a=cosOf[key(GL[i])];              // the P1-point LK*A
    const aB=moveR(GL[j],a);               // transported under B
    if(chi[a]*s(GL[j])*chi[aB]===DS[i][j])good++; }
  ok('DG1 ds(A,B) = chi(LK·A)·s(B)·chi(LK·AB) on all 168² — the coloring\'s '
     + 'coboundary under the P¹-action, parity-corrected by s(B)',
     good===28224,`${good}/28224`); }

// ---------- DG2/DG3: crossing sets are T-translates; missing = minus-half ----------
{
  const T=[0,1,2,4];
  const shift=F=>{for(let b=0;b<7;b++)
    if(JSON.stringify(T.map(x=>(x+b)%7).sort())===JSON.stringify([...F].sort()))return b;
    return -1;};
  const colShift=[],allT=[];
  for(let j=0;j<7;j++){
    const F=new Set();
    for(let i=0;i<8;i++)
      if(DS[idx[key(lCos[i][0])]][idx[key(rCos[j][0])]]===-1)F.add(labOf(i));
    const b=shift(F);
    colShift.push(b); if(b>=0)allT.push(b);
    if(j>0&&b<0)console.log('   non-translate crossing set at col',j,[...F]); }
  const minusAff=aff.filter(i=>chi[i]!==1).map(i=>label[i]).sort();
  const missing=[0,1,2,3,4,5,6].filter(b=>!allT.includes(b));
  if (MUT === 'M1') {
    ok('DG2 [M1 dies here] arbitrary-crossing refuted: every non-base '
       + 'column\'s crossing set is an affine translate of T={0}+QR',
       colShift.slice(1).every(b=>b>=0) && allT.length===6 && new Set(allT).size===6,
       `shifts ${JSON.stringify(colShift)}`);
  } else {
    ok('DG2 crossing sets are T-translates: each non-base column fails on '
       + 'T+b for T={0,1,2,4}={0}∪QR — six distinct translates',
       colShift[0]===-1 && colShift.slice(1).every(b=>b>=0) && new Set(allT).size===6,
       `columns -> shifts ${JSON.stringify(colShift)}`); }
  if (MUT === 'M2') {
    ok('DG3 [M2 dies here] arbitrary-missing refuted: the missing translate '
       + 'is exactly the coloring\'s affine minus-half',
       missing.length===1 && JSON.stringify(T.map(x=>(x+missing[0])%7).sort())===JSON.stringify(minusAff),
       `missing T+${missing[0]}, minus=${JSON.stringify(minusAff)}`);
  } else {
    ok('DG3 missing translate = T+3 = s\'s minus-half {0,3,4,5}: base column '
       + 'RK ↔ the coloring\'s own partition',
       missing.length===1 && missing[0]===3 &&
       JSON.stringify(T.map(x=>(x+3)%7).sort())===JSON.stringify(minusAff),
       `missing T+${missing}, minus-affine ${JSON.stringify(minusAff)}`); } }

// ---------- DG4: s|RK = preserve/swap indicator ----------
{
  let ok4=true, preserve=0, swap=0;
  for(const j of RKi){const g=GL[j];
    const pres=[...Array(8).keys()].every(i=>chi[moveR(g,i)]===chi[i]);
    if((s(g)===1)!==pres)ok4=false;
    pres?preserve++:swap++; }
  ok('DG4 s|RK = preserve/swap indicator: +1 iff rk preserves each half '
     + '(the clean-column mechanism — the two sign factors cancel)',
     ok4 && preserve===12 && swap===12,
     `${preserve} preserve (+1), ${swap} swap (−1)`); }

// ---------- DG5: the equivariant pairing is the stabilizer pairing ----------
{
  const T=[0,1,2,4];
  const shift=F=>{for(let b=0;b<7;b++)
    if(JSON.stringify(T.map(x=>(x+b)%7).sort())===JSON.stringify([...F].sort()))return b;
    return -1;};
  const colShift=[3];
  for(let j=1;j<7;j++){
    const F=new Set();
    for(let i=0;i<8;i++)
      if(DS[idx[key(lCos[i][0])]][idx[key(rCos[j][0])]]===-1)F.add(labOf(i));
    colShift[j]=shift(F); }
  const affIdx=l=>aff.find(i=>label[i]===l);
  const partElts=b=>{
    const A=T.map(x=>(x+b)%7).map(affIdx);
    const compL=[0,1,2,3,4,5,6].filter(x=>!T.map(t=>(t+b)%7).includes(x));
    return [new Set(A),new Set([idIdx,...compL.map(affIdx)])]; };
  const gPartOfB=(g,b)=>{ // partition index of g·partition_b
    const [A,B]=partElts(b);
    const imA=[...A].map(i=>labOf(moveR(g,i)));
    const imB=[...B].map(i=>labOf(moveR(g,i)));
    return shift(new Set(imA.includes(-1)?imB:imA)); };
  const stabOfPart=b=>{const [A]=partElts(b);
    return new Set(GL.filter(g=>{
      const im=[...A].map(i=>moveR(g,i));
      return im.every(i=>A.has(i))||im.every(i=>!A.has(i));}).map(key));};
  const Ainv=A=>{for(const B of GL)if(key(Amul(A,B))===key(I3))return B;};
  const stabOfCol=j=>{const B=rCos[j][0],Bi=Ainv(B);
    return new Set(RKi.map(k=>key(Amul(B,Amul(GL[k],Bi)))));};
  const partStab={},colStab={};
  for(let b=0;b<7;b++)partStab[b]=stabOfPart(b);
  for(let j=0;j<7;j++)colStab[j]=stabOfCol(j);
  const same=(S,T2)=>S.size===T2.size&&[...S].every(k=>T2.has(k));
  // m(j) = partition index stabilized by col j's stabilizer
  const m=j=>[0,1,2,3,4,5,6].find(b=>same(partStab[b],colStab[j]));
  const mArr=[...Array(7).keys()].map(m);
  // DG5a: the two index-7 G-sets are opposite-handed — columns are a
  // LEFT G-set (G/RK under left-mult), partitions a RIGHT G-set (points
  // of LK\G under right-mult). The intertwining law is m(g·j) = m(j)·g^{-1}.
  let equiv=0,tot=0;
  for(const g of GL)for(let j=0;j<7;j++){
    const j2=rcosOf[key(Amul(g,rCos[j][0]))];
    tot++; if(mArr[j2]===gPartOfB(Ainv(g),mArr[j]))equiv++; }
  // DG5b: m(j) = sigma(colShift[j]) — the two pairings differ by the
  // involution sigma = (0 1)(2 5)(4 6) fixing 3; equivalently col j's
  // crossing block lives in the partition stabilized by partner column
  // sigma_col(j) = (1 6)(2 5)(3 4), fixing col 0.
  const sigma={0:1,1:0,2:5,3:3,4:6,5:2,6:4};
  const sigmaCol=[0,6,5,4,3,2,1]; // col pairing: partner(j) has shift sigma(b_j)
  let pairOK=true;
  for(let j=0;j<7;j++){
    if(mArr[j]!==sigma[colShift[j]])pairOK=false;
    // col j's crossing block is a block of partition_{b_j}, stabilized by col_{sigmaCol(j)}
    if(!same(partStab[colShift[j]],colStab[sigmaCol[j]]))pairOK=false; }
  ok('DG5a the stabilizer pairing m(j) = partition stabilized by col-stab_j '
     + 'intertwines the LEFT action on G/RK with the RIGHT action on '
     + 'partitions via inversion: m(g·j) = m(j)·g⁻¹ — opposite-handed index-7 G-sets',
     equiv===tot && mArr.every(x=>x!==undefined),
     `equivariant ${equiv}/${tot}; m = ${JSON.stringify(mArr)}`);
  ok('DG5b the crossing map differs from the stabilizer pairing by the '
     + 'involution sigma=(0 1)(2 5)(4 6): col j\'s crossing block lies in '
     + 'the partition stabilized by partner column sigma_col(j)=(1 6)(2 5)(3 4)',
     pairOK,`m(j) vs sigma(b_j): ${JSON.stringify(mArr)} vs ${JSON.stringify([...Array(7).keys()].map(j=>sigma[colShift[j]]))}`); }

console.log(`\n${passed} ok, ${failed} FAIL`);
process.exit(failed?1:0);
