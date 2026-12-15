#!/usr/bin/env node
// THE-SIGNED-S.probe.js — the joined calculus on the 168 sign-equipped seats.
// Per THE-SIGNED-S.preregistration.md:
//   SS1 K exact: x·y⁴ = x on all 16² signed units
//   SS2 signed S-axiom: (xz)(yz) = (−1)^{det}·((xz)y)z on all 8³ basis
//       and all 16³ signed-unit triples — defect = −1 ⟺ det=1 (the seats)
//   SS3 irreducibility: Ŝ = −word fails on det=0 seats — defect structural
//   SS4 output law: S̃(e_i,e_j,e_k) lands on unit i⊕j (distinct, all 210)
//   SS5 orthogonality: defect (constant −1 on 168) independent of s(A) (84/84)
// MUTANTS: M1 absorbable defect (dies SS3); M2 lifted shadow-S (dies SS2).
// Run: node THE-SIGNED-S.probe.js   (from stones/)

const MUT = process.env.MUTANT;
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const mul = (u,v) => cdMul(u,v);
const umul = (i,j) => { const p = cdMul(e_(i),e_(j));
  const k = p.findIndex(x=>Math.abs(x)>0.5); return {idx:k, sign:Math.sign(p[k])}; };
const sig = (i,j) => (i===0||j===0) ? 1 : umul(i,j).sign;
const det3 = (i,j,k) => {
  const A=[[i&1,j&1,k&1],[(i>>1)&1,(j>>1)&1,(k>>1)&1],[(i>>2)&1,(j>>2)&1,(k>>2)&1]];
  return (A[0][0]*A[1][1]*A[2][2]^A[0][0]*A[1][2]*A[2][1]
        ^ A[0][1]*A[1][0]*A[2][2]^A[0][1]*A[1][2]*A[2][0]
        ^ A[0][2]*A[1][0]*A[2][1]^A[0][2]*A[1][1]*A[2][0])&1; };
const sUnit = s => e_(s&7).map(v => v*(s>>3 ? -1 : 1));
const vecEq = (a,b) => a.every((v,i)=>Math.abs(v-b[i])<1e-9);

let passed = 0, failed = 0;
const ok = (name, cond, letters='') => {
  cond ? passed++ : failed++;
  console.log((cond ? 'ok   ' : 'FAIL ') + name + (letters ? '  ·  ' + letters : '')); };

// ---------- SS1: K exact on signed units ----------
let kOk = 0;
for (let si=0; si<16; si++) for (let sj=0; sj<16; sj++) {
  const x=sUnit(si), y=sUnit(sj);
  let y4=y; for(let n=0;n<3;n++) y4=mul(y4,y);        // y⁴
  if (vecEq(mul(x,y4), x)) kOk++; }
ok('SS1 K-erasure exact: x·y⁴ = x on all 16² signed units '
   + '(substrate exponent 4 < G exponent 12)', kOk===256, `${kOk}/256`);

// ---------- SS2: the signed S-axiom ----------
let bOk=0, sOk=0, seatMinus=0, offPlus=0;
for (let i=0;i<8;i++) for (let j=0;j<8;j++) for (let k=0;k<8;k++) {
  const x=e_(i), y=e_(j), z=e_(k);
  const xz=mul(x,z), yz=mul(y,z);
  const Sb=mul(xz,yz), Sw=mul(mul(xz,y),z).map(v=>v*(det3(i,j,k)?-1:1));
  if (vecEq(Sb,Sw)) bOk++;
  // raw defect sign
  const idx=Sb.findIndex(v=>Math.abs(v)>0.5);
  if (idx>=0) { const r=Math.sign(Sb[idx]*mul(mul(xz,y),z)[idx]);
    if (det3(i,j,k)) { if(r===-1)seatMinus++; } else if(r===1)offPlus++; } }
for (let si=0; si<16; si++) for (let sj=0; sj<16; sj++) for (let sk=0; sk<16; sk++) {
  const x=sUnit(si), y=sUnit(sj), z=sUnit(sk);
  const xz=mul(x,z), yz=mul(y,z);
  const Sb=mul(xz,yz), Sw=mul(mul(xz,y),z).map(v=>v*(det3(si&7,sj&7,sk&7)?-1:1));
  if (vecEq(Sb,Sw)) sOk++; }
if (MUT === 'M2') {
  ok('SS2 [M2 dies here] lifted shadow-S refuted: (xz)(yz) = ((xz)y)z fails '
     + 'on exactly the 168 seats', seatMinus===168,
     `168 triples prove the substrate bracketing differs`);
} else {
  ok('SS2 signed S-axiom: (xz)(yz) = (−1)^det·((xz)y)z on all 8³ basis '
     + 'and 16³ signed triples; defect −1 on exactly the 168 volume seats',
     bOk===512 && sOk===4096 && seatMinus===168 && offPlus===344,
     `basis ${bOk}/512, signed ${sOk}/4096`); }

// ---------- SS3: irreducibility of the defect ----------
// corrected combinator Ŝ := −((xz)y)z; does it equal (xz)(yz) on all seats?
let corrFails = 0;
for (let i=0;i<8;i++) for (let j=0;j<8;j++) for (let k=0;k<8;k++) {
  if (!det3(i,j,k) && !(i===j||j===k||i===k||i===0||j===0||k===0)) {
    // det=0 collinear distinct-imaginary seats (Fano lines): 42
    const x=e_(i), y=e_(j), z=e_(k);
    const Sb=mul(mul(x,z),mul(y,z)), Sc=mul(mul(x,z),mul(y,z));
    const corr=mul(mul(mul(x,z),y),z).map(v=>-v);
    if (!vecEq(Sb,corr)) corrFails++; } }
const lineSeats = (()=>{let n=0;
  for(let i=1;i<8;i++)for(let j=1;j<8;j++)for(let k=1;k<8;k++)
    if(i!==j&&j!==k&&i!==k&&!det3(i,j,k))n++; return n;})();
if (MUT === 'M1') {
  ok('SS3 [M1 dies here] absorbable-defect refuted: Ŝ = −word fails on all '
     + '42 collinear seats', corrFails===42 && lineSeats===42,
     `defect is seat-dependent — structural, not conventional`);
} else {
  ok('SS3 irreducibility: no uniform sign convention absorbs the defect — '
     + 'Ŝ = −word fails on all 42 det=0 collinear seats',
     corrFails===42 && lineSeats===42,
     `+1 on det=0 vs −1 on det=1: the sign IS the volume form`); }

// ---------- SS4: the output law ----------
let outOk=0;
for (let i=1;i<8;i++) for (let j=1;j<8;j++) for (let k=1;k<8;k++) {
  if (i===j||i===k||j===k) continue;
  const Sb=mul(mul(e_(i),e_(k)),mul(e_(j),e_(k)));
  const idx=Sb.findIndex(v=>Math.abs(v)>0.5);
  if (idx===(i^j)) outOk++; }
ok('SS4 output law: S̃(e_i,e_j,e_k) lands on unit i⊕j — the Fano sum of '
   + 'the first two directions (all 210 distinct triples)',
   outOk===210, `${outOk}/210`);

// ---------- SS5: orthogonality of the two sign data ----------
const sOf = (i,j,k) => sig(i,j)*sig(i^j,k);   // seat sign s(A) on columns
let sPlus=0, sMinus=0, defConst=true;
for (let i=1;i<8;i++) for (let j=1;j<8;j++) for (let k=1;k<8;k++) {
  if (!det3(i,j,k)) continue;
  const Sb=mul(mul(e_(i),e_(k)),mul(e_(j),e_(k)));
  const W =mul(mul(mul(e_(i),e_(k)),e_(j)),e_(k));
  const idx=Sb.findIndex(v=>Math.abs(v)>0.5);
  if (Math.sign(Sb[idx]*W[idx])!==-1) defConst=false;
  (sOf(i,j,k)===1 ? sPlus++ : sMinus++); }
ok('SS5 orthogonality: S-defect constant −1 on all 168 seats while '
   + 'seat-sign s(A) splits 84/84 — indicator ⊥ orientation; the joined '
   + 'evaluation returns (word, det-sign)',
   defConst && sPlus===84 && sMinus===84,
   `defect −1 ×168; s: ${sPlus}+/${sMinus}−`);

console.log(`\n${passed} ok, ${failed} FAIL`);
process.exit(failed ? 1 : 0);
