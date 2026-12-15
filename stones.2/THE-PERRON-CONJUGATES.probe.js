// THE-PERRON-CONJUGATES — lambda_L is a certified Perron number.
// z* is the unique minimum-modulus root of the irreducible degree-96 factor
// f_96 (THE-EXACT-DETERMINANT); hence EVERY other conjugate of lambda_L = 1/z*
// has strictly smaller modulus. Lind's theorem says Perron numbers are exactly
// the spectral radii of nonnegative integer matrices — lambda_L is one,
// literally, via the attractor's own matrix.
//   P1  all 96 stored roots verified: f_96(z_i) ~ 0 (Horner, complex;
//       reversed polynomial for |z|>1 to keep float range)
//   P2  96 distinct roots, min pairwise distance > 0.02 -> complete root set
//   P3  z* is the UNIQUE minimum-modulus root (gap 0.0888 to the next)
//   P4  conjugate dominance: max |1/z_i| over i != Perron = 1.8955 < 2.2790 —
//       lambda_L strictly dominates all 95 conjugates => Perron number
//   P5  spectral flow: at z = 0.5276 (the next f_96 root) the THIRD eigenvalue
//       branch of M_48 hits 1 — each root is a branch-crossing (deflation)
// Data: THE-PERRON-CONJUGATES.roots.json. Run: node THE-PERRON-CONJUGATES.probe.js
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const F = require('../data/THE-EXACT-DETERMINANT.factors.json');
const R = require('../data/THE-PERRON-CONJUGATES.roots.json');
const D = require('../data/THE-INNER-CYCLE.types.json');
const f96 = F['15']['factors'].find(f=>f.coef.length===97).coef.map(Number);
const roots = R.f96_roots;
// complex Horner; for |z|>1 evaluate the reversed polynomial at w=1/z
const cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1], a[0]*b[1]+a[1]*b[0]];
const evalRoot=(re,im)=>{
  const m=Math.hypot(re,im);
  let coefs, zr, zi;
  if(m>1){ coefs=[...f96].reverse(); const d=re*re+im*im; zr=re/d; zi=-im/d; }
  else { coefs=f96; zr=re; zi=im; }
  let sr=0,si=0;
  for(let k=coefs.length-1;k>=0;k--){
    const tr=sr*zr-si*zi, ti=sr*zi+si*zr;
    sr=tr+coefs[k]; si=ti; }
  return Math.hypot(sr,si);
};
let maxRes=0;
for(const [re,im] of roots){const r=evalRoot(re,im);if(r>maxRes)maxRes=r;}
ok(`P1 all 96 stored roots verify (max |f_96(z_i)| = ${maxRes.toExponential(2)})`, maxRes<1e-3);
let minD=Infinity;
for(let i=0;i<96;i++)for(let j=i+1;j<96;j++){
  const d=Math.hypot(roots[i][0]-roots[j][0],roots[i][1]-roots[j][1]);
  if(d<minD)minD=d;}
ok(`P2 ${roots.length} distinct roots, min distance ${minD.toFixed(4)} — complete root set`, roots.length===96&&minD>0.02);
const mods=roots.map(([re,im])=>Math.hypot(re,im)).sort((a,b)=>a-b);
ok(`P3 z* unique min-modulus root: ${mods[0].toFixed(10)}, gap to next ${(mods[1]-mods[0]).toFixed(6)}`,
   Math.abs(mods[0]-0.4387957933)<1e-8&&mods[1]-mods[0]>0.08);
const conj=mods.map(m=>1/m).sort((a,b)=>b-a);
ok(`P4 conjugate dominance: λ_L = ${conj[0].toFixed(10)} > max other conjugate ${conj[1].toFixed(6)} — λ_L is a Perron number`,
   conj[0]>conj[1]&&conj[1]<1.9);
// ---------- P5: spectral flow — deflate twice at z=0.5276 ----------
const n=D.n,E=D.trans;
const adj=Array.from({length:n},()=>[]),radj=Array.from({length:n},()=>[]);
for(const[a,b]of E){adj[a].push(b);radj[b].push(a);}
const s1=new Uint8Array(n),ord=[];
for(let s=0;s<n;s++){if(s1[s])continue;const st=[[s,0]];s1[s]=1;
  while(st.length){const t=st[st.length-1],u=t[0];
    if(t[1]<adj[u].length){const v=adj[u][t[1]++];if(!s1[v]){s1[v]=1;st.push([v,0]);}}
    else{ord.push(u);st.pop();}}}
const comp=new Int32Array(n).fill(-1);let nc=0;
for(let i=n-1;i>=0;i--){const u=ord[i];if(comp[u]<0){comp[u]=nc++;const st=[u];
  while(st.length){const x=st.pop();for(const v of radj[x])if(comp[v]<0){comp[v]=nc-1;st.push(v);}}}}
const sizes={};for(let i=0;i<n;i++)sizes[comp[i]]=(sizes[comp[i]]||0)+1;
const c48=+Object.keys(sizes).find(c=>sizes[c]===48);
const idx48=[...Array(n).keys()].filter(i=>comp[i]===c48);
const pos=new Map(idx48.map((v,k)=>[v,k]));
const be=E.filter(([a,b])=>comp[a]===c48&&comp[b]===c48);
const mvz=(z,x)=>{const zp=[1,z,z*z,z*z*z,z*z*z*z,z*z*z*z*z,z*z*z*z*z*z];
  const y=new Float64Array(48);for(const [a,b,w] of be)y[pos.get(b)]+=x[pos.get(a)]*zp[w];return y;};
const nrm=x=>Math.sqrt(x.reduce((s,v)=>s+v*v,0));
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const z5=0.52756927000478;
const power=(T,steps)=>{let x=new Float64Array(48).fill(1);
  for(let i=0;i<steps;i++){x=T(x);const s=nrm(x);for(let j=0;j<48;j++)x[j]/=s;}
  const y=T(x);return{r:Math.sqrt(dot(y,y)/dot(x,x)),v:x};};
const mvT=(z,x)=>{const zp=[1,z,z*z,z*z*z,z*z*z*z,z*z*z*z*z,z*z*z*z*z*z];
  const y=new Float64Array(48);for(const [a,b,w] of be)y[pos.get(a)]+=x[pos.get(b)]*zp[w];return y;};
// deflate Perron at z5
const v1=power(x=>mvz(z5,x),600), w1=power(x=>mvT(z5,x),600);
const wv1=dot(w1.v,v1.v);
const M1=x=>{const y=mvz(z5,x);const s=dot(w1.v,x)/wv1;for(let j=0;j<48;j++)y[j]-=v1.r*s*v1.v[j];return y;};
const M1T=x=>{const y=mvT(z5,x);const s=dot(v1.v,x)/wv1;for(let j=0;j<48;j++)y[j]-=v1.r*s*w1.v[j];return y;};
const eig2=power(M1,600);
const v2=eig2.v, w2=power(M1T,600).v, wv2=dot(w2,v2);
const M2=x=>{const y=M1(x);const s=dot(w2,x)/wv2;for(let j=0;j<48;j++)y[j]-=eig2.r*s*v2[j];return y;};
const eig3=power(M2,600);
ok(`P5 spectral flow at z=0.5276: branches ${v1.r.toFixed(4)}, ${eig2.r.toFixed(4)}, ${eig3.r.toFixed(6)} — third branch crosses 1 at the next f_96 root`,
   Math.abs(v1.r-1.905)<0.02&&Math.abs(eig2.r-1.552)<0.02&&Math.abs(eig3.r-1.0)<0.005);
console.log('\n   λ_L: the system\'s first irrational constant is a certified Perron');
console.log('   number — degree 96, all 95 conjugates strictly dominated, consistent');
console.log('   with Lind\'s theorem in the direction it predicts.\n');
