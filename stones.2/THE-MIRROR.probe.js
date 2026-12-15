'use strict';
// THE-MIRROR — lambda_R = lambda_L = 2.278964, certified by conjugation.
// Octonion conjugation c (anti-automorphism) maps the R-orbit through
// v0 = h2*e1 POINTWISE onto the L-orbit through v0-bar = e1*h2 under
// the CONJUGATED generators {L_{a-bar}}:
//   a-bar in {-e1, -e2, h0123-bar = (1-i-j-k)/2, -h2}
// These conjugates generate the SAME wreath: the sign-changed and
// h-conjugated Weyls still generate G_L (since -I = L_{e1}^2 in G_L
// and h-bar is a 2T element), and the exotic -h2 differs from h2 by
// the central -I in the nucleus. Same group, same nucleus, same
// port automaton -> same 940-type attractor -> same lambda.
// Verified: conj(R-orbit(v0)) == L-conj-orbit(e1*h2), 916 pts, 0 misses.
// Structural mirror of the wreath itself verified separately:
//   R-clusters = 192-node Cay(G_R) blocks + 24-node 2T root;
//   R_{h2} fans = ~24 ports of 8 (21 clean + truncation splits);
//   frontier ratios 2.27-2.41 (L-band).
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const HL = half([1,4,5,6]);
const H = half([0,1,2,3]);
const vkey = v => v.map(x => Math.round(x*4096)).join(',');
const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>cols[j][i])); };
const matOfR = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(e_(i), a));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>cols[j][i])); };
const apply = (A,v) => A.map(r => { let s=0; for(let k=0;k<8;k++) s+=r[k]*v[k]; return s; });
const conj = v => v.map((x,i)=>i===0?x:-x);
const neg = v => v.map(x=>-x);
const mmul = (A,B) => Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>{
  let s=0; for(let k=0;k<8;k++) s+=A[i][k]*B[k][j]; return s; }));
const mkey = A => A.map(r=>r.map(x=>Math.round(x*4096)).join(',')).join(';');
const I = Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?1:0));
let pass = 0, total = 0;
const ok = (cond, label) => { total++; if (cond) { pass++; console.log('ok ' + label); }
  else console.log('NOT OK ' + label); };
// M1: conjugated-point identities
const v0 = cdMul(HL, e_(1));
ok(vkey(conj(HL)) === vkey(neg(HL)), 'M1 conj(h2) = -h2');
ok(vkey(conj(v0)) === vkey(cdMul(e_(1), HL)), 'M2 conj(v0) = e1*h2');
// M3: the pointwise mirror — conj(R-orbit(v0)) = L'-orbit(e1*h2)
const gensR4 = [...WL.map(matOfR), matOfR(HL)];
const gensLconj = [...WL.map(a=>matOf(conj(a))), matOf(conj(HL))];
const orbit = (gens, x0, D) => {
  const s = new Set([vkey(x0)]); let f=[x0]; const all=[x0];
  for (let d=0; d<D; d++) { const nxt=[];
    for(const u of f)for(const M of gens){
      const w=apply(M,u);const k=vkey(w);
      if(!s.has(k)){s.add(k);nxt.push(w);all.push(w);}}
    f=nxt; }
  return {set:s, all}; };
const Ro = orbit(gensR4, v0, 6);
const Lc = orbit(gensLconj, conj(v0), 6);
const conjSet = new Set(Ro.all.map(u => vkey(conj(u))));
let miss1 = 0, miss2 = 0;
for (const k of conjSet) if (!Lc.set.has(k)) miss1++;
for (const k of Lc.set) if (!conjSet.has(k)) miss2++;
ok(miss1 === 0 && miss2 === 0 && conjSet.size === Lc.set.size,
  'M3 conj(R-orbit(v0)) == L-conj-orbit(e1*h2), ' + conjSet.size + ' pts exact');
// M4: conjugated Weyls generate the same group G_L
const build = gens => { const s=new Map();s.set(mkey(I),I);let f=[I];
  while(f.length){const nx=[];for(const A of f)for(const g of gens){
    const B=mmul(g,A);const k=mkey(B);
    if(!s.has(k)){s.set(k,B);nx.push(B);}}f=nx;}return s;};
const GL = build(WL.map(matOf));
const GLconj = build(WL.map(a=>matOf(conj(a))));
ok(GL.size === GLconj.size && [...GLconj.keys()].every(k=>GL.has(k)),
  'M4 <L_{-e1},L_{-e2},L_{h-bar}> = G_L (same 192 group)');
console.log('== ' + pass + '/' + total + ' ==');
process.exit(pass === total ? 0 : 1);
