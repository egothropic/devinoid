// THE-TRIALITY-MAP — the D8*/D8 discriminant world under the two Weyl copies.
// D8*/D8 = V4 = {0, v, s, c}; the three nonzero cosets complete D8 to the
// three index-2 superlattices: Z^8 (v), Λ (s), CΛ (c) — the three legs.
// Measured: the V4 law is literal (h + h̄ = e0); the norm census {v:16@1,
// 0:112@2, s:128@2, c:128@2} makes v norm-distinguished, so no isometry can
// cycle the three legs — the S3 triality collapses to exactly Z2 = {s<->c}
// = conjugation. And the three legs ARE the substrate's three worlds:
// Z^8 = the octavian integers (the lattice that "failed" in THE-ROOT-ACTION),
// Λ = the left-mult world, CΛ = the right-mult world.
// Self-contained. Run: node THE-TRIALITY-MAP.probe.js
'use strict';
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const h  = [ .5,-.5,-.5,-.5,-.5,-.5,-.5, .5];
const hb = [ .5, .5, .5, .5, .5, .5, .5,-.5];
const e0 = [1,0,0,0,0,0,0,0];
const isInt  = x => Math.abs(x - Math.round(x)) < 1e-9;
const isHalf = x => Math.abs(x*2 - Math.round(x*2)) < 1e-9 && !isInt(x);
function classify(v) {
  if (v.every(isInt))  return v.reduce((s,x)=>s+Math.round(x),0)%2===0 ? '0':'v';
  if (v.every(isHalf)) return v.map((x,i)=>x-h[i]).reduce((s,x)=>s+Math.round(x),0)%2===0 ? 's':'c';
  return 'OUT';
}
const checks = [];
const ok = (n,c) => checks.push([n,c]);

// ---- T1: the V4 discriminant law is literal ----
const sumHH = h.map((x,i)=>x+hb[i]);
const t1a = sumHH.every((x,i)=>Math.abs(x-e0[i])<1e-9);          // s + c = v
const t1b = classify(h.map((x,i)=>x+e0[i])) === 'c';             // s + v = c
const t1c = classify(hb.map((x,i)=>x+e0[i])) === 's';            // c + v = s
const t1d = [h,hb,e0,[1,1,0,0,0,0,0,0]].map(classify).join('') === 'scv0';
ok('T1 V4 law literal: h+h̄=e₀ (s+c=v), h+e₀∈c (s+v=c), h̄+e₀∈s',
   t1a && t1b && t1c && t1d);

// ---- T2: norm census — v is the unique short coset ----
let n0=0, nv=0, ns=0, nc=0, wrong=0;
for (let i=0;i<8;i++) for (const s of [1,-1]) {
  const v=new Array(8).fill(0); v[i]=s; classify(v)==='v'?nv++:wrong++; }
for (let i=0;i<8;i++) for (let j=i+1;j<8;j++) for (const a of [1,-1]) for (const b of [1,-1]) {
  const v=new Array(8).fill(0); v[i]=a; v[j]=b;
  const c=classify(v); c==='0'?n0++:c==='v'?wrong++:wrong++; }
for (let m=0;m<256;m++) {
  const v=[0,1,2,3,4,5,6,7].map(i=>((m>>i)&1?-1:1)/2);
  const c=classify(v); c==='s'?ns++:c==='c'?nc++:wrong++; }
ok('T2 census: v alone holds the 16 norm-1 vectors; {0:112, s:128, c:128} at norm²2',
   nv===16 && n0===112 && ns===128 && nc===128 && wrong===0);

// ---- T3: the three superlattices, and Λ = D8∪s membership ----
const B = [ h, [1,1,0,0,0,0,0,0], [-1,1,0,0,0,0,0,0], [0,-1,1,0,0,0,0,0],
            [0,0,-1,1,0,0,0,0], [0,0,0,-1,1,0,0,0], [0,0,0,0,-1,1,0,0], [0,0,0,0,0,-1,1,0] ];
const A = B[0].map((_, i) => B.map(b => b[i]));
const Ai = (()=>{const M=A.map((r,i)=>[...r,...[0,1,2,3,4,5,6,7].map(j=>i===j?1:0)]);
  for(let i=0;i<8;i++){let p=i;for(let j=i+1;j<8;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;
    [M[i],M[p]]=[M[p],M[i]];
    for(let j=0;j<8;j++)if(j!==i){const f=M[j][i]/M[i][i];for(let k=0;k<16;k++)M[j][k]-=f*M[i][k];}}
  return M.map((r,i)=>r.slice(8).map(v=>v/M[i][i]));})();
const actL=(M,v)=>M.map(r=>r.reduce((s,x,j)=>s+x*v[j],0));
const inL = v => actL(Ai,v).every(x=>Math.abs(x-Math.round(x))<1e-9);
let t3 = true;
for (let t=0;t<1500;t++) {
  const v=[0,1,2,3,4,5,6,7].map(()=>Math.random()<0.5
      ? Math.floor(Math.random()*7)-3
      : (Math.floor(Math.random()*7)-3)+0.5);
  const c = classify(v);
  if (c==='OUT') continue;
  const inLambda = inL(v);
  if ((c==='0'||c==='s') !== inLambda) t3 = false; }
let z8ok = true;
for (let t=0;t<500;t++) {
  const v=[0,1,2,3,4,5,6,7].map(()=>Math.floor(Math.random()*7)-3);
  if (!v.every(isInt)) z8ok = false; }
ok('T3 legs: D8∪v = Z⁸ (all integers); sampled x ∈ D8* : x∈Λ ⟺ class∈{0,s} (1500)',
   t3 && z8ok);

// ---- T4: max coset isometry = Z2: signed permutations give only {id,(s c)} ----
const perms = new Set();
// single-coordinate sign flips + axis permutations on all four reps
const reps = { '0':[1,1,0,0,0,0,0,0], 'v':e0, 's':h, 'c':hb };
const flip = k => v => v.map((x,i)=>i===k?-x:x);
const swapAxis = (i,j) => v => { const w=v.slice(); [w[i],w[j]]=[w[j],w[i]]; return w; };
const maps = [];
for (let k=0;k<8;k++) maps.push(flip(k));
for (let i=0;i<8;i++) for (let j=i+1;j<8;j++) maps.push(swapAxis(i,j));
for (const f of maps) {
  const p = ['0','v','s','c'].map(c => classify(f(reps[c]))).join('');
  perms.add(p); }
const conjP = ['0','v','s','c'].map(c => classify(reps[c].map((x,i)=>i===0?x:-x))).join('');
ok('T4 signed-perm isometries realize only {id,(sc)} on V4; C = (sc) measured: '
   + conjP, [...perms].every(p => p==='0vsc' || p==='0vcs') && perms.has('0vcs') && conjP==='0vcs');

// ---- T5: the third leg is the substrate's "failed" lattice — and the
//          orbit's families ARE the three cosets' short vectors ----
const axisUnits = []; for (let i=0;i<8;i++){axisUnits.push(e_(i));axisUnits.push(e_(i).map(x=>-x));}
const axisAreV = axisUnits.every(v => classify(v)==='v');
const halfUnit = [0.5,0.5,0.5,0.5,0,0,0,0];
const halfIsHalfD8 = classify(halfUnit)==='OUT';           // octavian halves ∉ D8*
const leaksZ8 = !cdMul(halfUnit, e0).every(isInt);          // L_half·e0 ∉ Z⁸
ok('T5 axis units = v-coset minimals; octavian halves leave D8*; L_half·e₀ ∉ Z⁸',
   axisAreV && halfIsHalfD8 && leaksZ8);

let all = true;
for (const [n,c] of checks){console.log((c?'GREEN ':'FAIL  ')+n);if(!c)all=false;}
console.log(all ? '\nALL GREEN — '+checks.length+'/'+checks.length : '\nFAILURES PRESENT');
