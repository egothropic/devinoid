#!/usr/bin/env node
// THE-LIFT-SIGN.probe.js — the associator sign's group-side role.
// The seat-sign s(A) on GL(3,2) (via the ASSOCIATOR-168 torsor):
//   GS1 84/84 balanced, non-class, ds fails on 12096 — not a character
//   GS2 the lift: σ_{Ai,Aj} = σ_{ij}·ε_iε_jε_{i⊕j} solvable for every A,
//       exactly 8 solutions — kernel (Z/2)³ = characters of F₂³ —
//       Aut(units) ↠ GL(3,2), an 8-fold cover of order 1344
//   GS3 the associator = volume form: nonassoc indicator = det_F₂ on
//       all 8³; GL-invariant on all 168×512
//   GS4 the seat sign = volume sign: s(A)·s(I) = ε1ε2ε4ε7 on the
//       reference tetrahedron {1,2,4,7} — lift-invariant, all 168
//   GS5 the answer: an 8-fold cover (sign choices), not SL(2,7)
// MUTANTS: M1 s-as-character (dies on GS1's violations);
//          M2 trivial lift ε≡1 (dies on GS2's correction count).
// Run: node THE-LIFT-SIGN.probe.js   (from stones/)

const MUT = process.env.MUTANT;
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const nz = v => v.some(x => Math.abs(x) > 1e-9);
const sub = (a,b) => a.map((x,i)=>x-b[i]);
const umul = (i,j) => { const p = cdMul(e_(i), e_(j));
  const idx = p.findIndex(x=>Math.abs(x)>0.5); return {idx, sign: Math.sign(p[idx])}; };
const sig = (i,j) => (i===0||j===0) ? 1 : umul(i,j).sign;
const sigBit = (i,j) => (i===0||j===0) ? 0 : (umul(i,j).sign===1?0:1);

let passed = 0, failed = 0;
const ok = (name, cond, letters='') => {
  cond ? passed++ : failed++;
  console.log((cond ? 'ok   ' : 'FAIL ') + name + (letters ? '  ·  ' + letters : '')); };

// ---------- GL(3,2) ----------
function detGF2(A){ const s = A[0][0]*A[1][1]*A[2][2] ^ A[0][0]*A[1][2]*A[2][1]
  ^ A[0][1]*A[1][0]*A[2][2] ^ A[0][1]*A[1][2]*A[2][0]
  ^ A[0][2]*A[1][0]*A[2][1] ^ A[0][2]*A[1][1]*A[2][0]; return s&1; }
const GL = [];
for (let m=0;m<512;m++){ const A=[[m&1,(m>>1)&1,(m>>2)&1],[(m>>3)&1,(m>>4)&1,(m>>5)&1],[(m>>6)&1,(m>>7)&1,(m>>8)&1]];
  if(detGF2(A)) GL.push(A); }
const Amul=(A,B)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>{
  let s=0;for(let k=0;k<3;k++)s^=A[i][k]&B[k][j];return s;}));
const Avec=(A,v)=>{const b=[v&1,(v>>1)&1,(v>>2)&1],r=[0,0,0];
  for(let i=0;i<3;i++)for(let k=0;k<3;k++)r[i]^=A[i][k]&b[k];
  return r[0]|(r[1]<<1)|(r[2]<<2);};
const phi = A => [A[0][0]|(A[1][0]<<1)|(A[2][0]<<2),
                  A[0][1]|(A[1][1]<<1)|(A[2][1]<<2),
                  A[0][2]|(A[1][2]<<1)|(A[2][2]<<2)];
const s = A => { const [a,b,c]=phi(A); return sig(a,b)*sig(a^b,c); };
const I3 = [[1,0,0],[0,1,0],[0,0,1]];
const sI = s(I3);
const ord = A => { let B=I3.map(r=>[...r]),n=0;
  do { B=Amul(B,A); n++; } while(JSON.stringify(B)!==JSON.stringify(I3)); return n; };

// ---------- GS1: the balanced non-class partition ----------
let plus=0, dsViol=0;
const byOrder={};
for(const A of GL){ const v=s(A); if(v===1)plus++;
  const o=ord(A); (byOrder[o]=byOrder[o]||[0,0])[v===1?0:1]++; }
for(const A of GL)for(const B of GL) if(s(A)*s(B)*s(Amul(A,B))===-1)dsViol++;
if (MUT === 'M1') {
  ok('GS1 [M1 dies here] s-as-character refuted: s(A)s(B)s(AB) = −1 on '
     + '12,096 pairs', dsViol===12096, `${dsViol} violations — not a homomorphism`);
} else {
  const nonClass = Object.entries(byOrder).filter(([o,[p,m]])=>o>1&&p>0&&m>0).length;
  ok('GS1 balanced partition: s splits 84/84, varies within orders '
     + '{2,3,4,7} (non-class), ds=−1 on 12096 = 3/7 — not a character',
     plus===84 && dsViol===12096 && nonClass===4,
     `by order ${JSON.stringify(byOrder)}`); }

// ---------- GS2: the lift — every A solvable, exactly 8 lifts ----------
function solveLift(A){
  const sols=[];
  for(let m=0;m<8;m++){
    const e=[null,m&1,(m>>1)&1,null,(m>>2)&1,null,null,null];
    let ok=true, changed=true;
    while(changed&&ok){ changed=false;
      for(let i=1;i<8;i++)for(let j=1;j<8;j++)
        if(i!==j&&e[i]!==null&&e[j]!==null&&e[i^j]===null){
          e[i^j]=(sigBit(Avec(A,i),Avec(A,j))^sigBit(i,j)^e[i]^e[j])&1;
          changed=true; } }
    for(let i=1;i<8&&ok;i++)for(let j=1;j<8&&ok;j++)if(i!==j){
      const ai=Avec(A,i),aj=Avec(A,j);
      if(((sigBit(ai,aj)^sigBit(i,j)^e[i]^e[j]^e[i^j])&1)!==0) ok=false; }
    if(ok) sols.push(e); }
  return sols; }
const lifts = GL.map(solveLift);
const counts = new Set(lifts.map(l=>l.length));
const needCorr = lifts.filter((L,ai)=>{
  // does the trivial ε≡0 work for A? count matrices needing nonzero correction
  const e=L[0]; return e.some((x,i)=>i>0&&x===1); }).length;
if (MUT === 'M2') {
  ok('GS2 [M2 dies here] trivial lift refuted: ε≡0 fails on the corrected '
     + 'matrices', needCorr>0, `${needCorr} of 168 need sign corrections`);
} else {
  ok('GS2 the lift: σ_{Ai,Aj} = σ_{ij}·ε_iε_jε_{i⊕j} solvable ∀A, exactly '
     + '8 lifts each — kernel (Z/2)³ — Aut(units) ↠ GL(3,2), order 1344',
     lifts.every(l=>l.length>0) && counts.size===1 && [...counts][0]===8,
     `8 lifts/matrix; ${needCorr} need nonzero correction`); }

// ---------- GS3: the associator is the F₂³ volume form ----------
const det3 = (i,j,k) => detGF2([[i&1,j&1,k&1],[(i>>1)&1,(j>>1)&1,(k>>1)&1],[(i>>2)&1,(j>>2)&1,(k>>2)&1]]);
let isDet = true;
for(let i=0;i<8&&isDet;i++)for(let j=0;j<8&&isDet;j++)for(let k=0;k<8;k++){
  const anz = nz(sub(cdMul(cdMul(e_(i),e_(j)),e_(k)),cdMul(e_(i),cdMul(e_(j),e_(k)))));
  if(anz!==!!det3(i,j,k)){ isDet=false; break; } }
let glInv = true;
for(const A of GL)for(let i=1;i<8&&glInv;i++)for(let j=1;j<8&&glInv;j++)for(let k=1;k<8;k++){
  const anz = nz(sub(cdMul(cdMul(e_(i),e_(j)),e_(k)),cdMul(e_(i),cdMul(e_(j),e_(k)))));
  const anzA = nz(sub(cdMul(cdMul(e_(Avec(A,i)),e_(Avec(A,j))),e_(Avec(A,k))),
                     cdMul(e_(Avec(A,i)),cdMul(e_(Avec(A,j)),e_(Avec(A,k))))));
  if(anz!==anzA){ glInv=false; break; } }
ok('GS3 associator = volume form: nonassoc indicator = det_F₂ on all 8³; '
   + 'GL-invariant on all 168×512', isDet && glInv,
   'the sign-flip seats are exactly det=1 triples');

// ---------- GS4: the seat-sign is the lift's volume sign ----------
let liftInv=true, volOK=true;
for(let a=0;a<GL.length;a++){
  const prod = lifts[a].map(e=>(e[1]^e[2]^e[4]^e[7]));
  if(new Set(prod).size!==1) liftInv=false;
  else if((prod[0]===1?-1:1)!==s(GL[a])*sI) volOK=false; }
ok('GS4 seat sign = volume sign: s(A)·s(I) = ε1ε2ε4ε7 on reference '
   + 'tetrahedron {1,2,4,7} — invariant across the 8 lifts, all 168',
   liftInv && volOK, 'the ± datum is the cover’s tetrahedral product');

// ---------- GS5: the resolution — 8-fold cover, not SL(2,7) ----------
ok('GS5 resolution: the sign structure supplies an 8-fold cover '
   + '(kernel (Z/2)³, order 8·168 = 1344), not the Z/2 double cover '
   + 'SL(2,7) — measured answer to the flagged question',
   lifts.every(l=>l.length===8), `cover order ${8*168}`);

console.log(`\n${passed} ok, ${failed} FAIL`);
process.exit(failed ? 1 : 0);
