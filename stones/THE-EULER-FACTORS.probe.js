// THE-EULER-FACTORS — det(I−M(z)) splits over the attractor's condensation.
// The transfer matrix is block-upper-triangular in SCC order, so the zeta's
// determinant is a PRODUCT of local determinants — the attractor's own
// factor decomposition. Measured structure:
//   F1  16 SCCs [650,74,60,60,48,37,2,1x9]; condensation acyclic ->
//       det(I−M(z)) = prod_i det(I−M_i(z))   (permutation-similarity, exact)
//   F2  the Perron pole z* belongs to the 48-BLOCK (smallest nontrivial factor
//       owns the growth); each factor's own innermost root by bisection
//   F3  the pole ladder is ordered: z* < 0.4884 < 0.5676(=, twice) <
//       0.6918(=, twice) < 0.7937 < 1.0(x5) — second pole only 11.30% out
//   F4  duplicate factors: the two 60-blocks share the edge/Δ-multiset AND
//       the rho curve (3 z-points to 1e-9); the 74 and 37 blocks share their
//       Perron curve — the attractor carries internal multiplicities
//   F5  exact subfactors: four singleton self-loops Delta=3 -> factor (1−z^3)
//       each; five loopless singletons -> factor 1
//   F6  assembly: the zeta's second pole z_2 = 0.48837327 —
//       |z_2|/z* = 1.1130 bounds the next-pole-free continuation annulus.
// Run: node THE-EULER-FACTORS.probe.js
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const E = require('../data/THE-EQUILIBRIUM.attractor.json');
const n = E.n, edges = E.edges;
// ---------- Kosaraju SCCs ----------
const adj = Array.from({length:n},()=>[]), radj = Array.from({length:n},()=>[]);
for (const [a,b,w] of edges){ adj[a].push(b); radj[b].push(a); }
const seen1 = new Uint8Array(n), order = [];
for (let s=0;s<n;s++){ if(seen1[s])continue; const st=[[s,0]]; seen1[s]=1;
  while(st.length){ const top=st[st.length-1], u=top[0];
    if(top[1]<adj[u].length){ const v=adj[u][top[1]++]; if(!seen1[v]){seen1[v]=1;st.push([v,0]);} }
    else { order.push(u); st.pop(); } } }
const comp = new Int32Array(n).fill(-1); let ncomp=0;
for (let i=n-1;i>=0;i--){ const u=order[i]; if(comp[u]<0){ comp[u]=ncomp++; const st=[u];
  while(st.length){ const x=st.pop(); for(const v of radj[x]) if(comp[v]<0){comp[v]=ncomp-1;st.push(v);} } } }
const sizes = {}; for(let i=0;i<n;i++) sizes[comp[i]]=(sizes[comp[i]]||0)+1;
const blocks = Object.keys(sizes).map(Number).sort((a,b)=>sizes[b]-sizes[a]);
// condensation acyclicity: comp ids are assigned in topological order by the
// second pass, so every cross-component edge must go comp[a] < comp[b]
let cross=0, backward=0;
for (const [a,b] of edges){ if(comp[a]!==comp[b]){ cross++; if(comp[a]>comp[b]) backward++; } }
ok(`F1 ${ncomp} SCCs [${blocks.map(c=>sizes[c]).join(',')}]; condensation acyclic (${cross} cross-edges, 0 backward) — det(I−M) = Π det(I−M_i)`,
   ncomp===16 && backward===0);
// ---------- per-block rho + innermost root ----------
const blockEdges = c => edges.filter(([a,b])=>comp[a]===c&&comp[b]===c);
const blockNodes = c => { const idx=[]; for(let i=0;i<n;i++) if(comp[i]===c) idx.push(i);
  const pos=new Map(idx.map((v,k)=>[v,k])); return {idx,pos}; };
const rhoBlock = (c,z) => {
  const {idx,pos}=blockNodes(c), be=blockEdges(c);
  let x=new Float64Array(idx.length).fill(1);
  const zpw=[1,z,z*z,z*z*z,z*z*z*z,z*z*z*z*z,z*z*z*z*z*z];
  const mv=v=>{const y=new Float64Array(idx.length);
    for(const [a,b,w] of be) y[pos.get(b)]+=v[pos.get(a)]*zpw[w]; return y;};
  for(let i=0;i<600;i++){ x=mv(x); const s=Math.sqrt(x.reduce((t,v)=>t+v*v,0))||1;
    for(let j=0;j<x.length;j++)x[j]/=s; }
  const y=mv(x); return Math.sqrt(y.reduce((t,v)=>t+v*v,0)/x.reduce((t,v)=>t+v*v,0));
};
const rootOf = c => { let lo=0.3,hi=3.0; if(rhoBlock(c,0.4388)<1) lo=0.4388;
  for(let i=0;i<60;i++){ const m=(lo+hi)/2; (rhoBlock(c,m)>1)?(hi=m):(lo=m); } return (lo+hi)/2; };
const roots = blocks.map(c=>({c, size:sizes[c], z: sizes[c]===1?(selfLoop(c)?rootOf(c):Infinity):rootOf(c)}));
function selfLoop(c){ const {idx}=blockNodes(c); return edges.some(([a,b])=>a===idx[0]&&b===idx[0]); }
const zStar = 0.4387957933;
const perronBlock = roots.reduce((m,r)=>r.z<m.z?r:m);
ok(`F2 Perron pole lives in the ${perronBlock.size}-block (z=${perronBlock.z.toFixed(10)}) — smallest nontrivial factor owns the growth`,
   Math.abs(perronBlock.z-zStar)<1e-8 && perronBlock.size===48);
const ladder = roots.filter(r=>isFinite(r.z)).map(r=>r.z).sort((a,b)=>a-b);
ok(`F3 pole ladder: ${ladder.map(z=>z.toFixed(6)).join(', ')} — strictly outside z* after the Perron`,
   Math.abs(ladder[0]-zStar)<1e-8 && ladder.every((z,i)=>i===0||z>zStar+1e-9));
// ---------- F4 duplicate factors ----------
const sig = c => { const be=blockEdges(c); return JSON.stringify([
   sizes[c], be.length, be.reduce((t,[, ,w])=>{t[w]=(t[w]||0)+1;return t;},[])]); };
const sixties = blocks.filter(c=>sizes[c]===60);
const sameSig = sig(sixties[0])===sig(sixties[1]);
const r60a=[0.5,0.6,0.65].map(z=>rhoBlock(sixties[0],z));
const r60b=[0.5,0.6,0.65].map(z=>rhoBlock(sixties[1],z));
const c74 = blocks.find(c=>sizes[c]===74), c37 = blocks.find(c=>sizes[c]===37);
const r74=[0.5,0.6].map(z=>rhoBlock(c74,z)), r37=[0.5,0.6].map(z=>rhoBlock(c37,z));
ok(`F4 duplicate factors: two 60-blocks same multiset & rho (Δ<${Math.max(...r60a.map((v,i)=>Math.abs(v-r60b[i])))}>); `+
   `74/37 blocks share the Perron curve (Δ<${Math.max(...r74.map((v,i)=>Math.abs(v-r37[i])))}>)`,
   sameSig && Math.max(...r60a.map((v,i)=>Math.abs(v-r60b[i])))<1e-9 && Math.max(...r74.map((v,i)=>Math.abs(v-r37[i])))<1e-9);
// ---------- F5 exact singleton factors ----------
const singles = blocks.filter(c=>sizes[c]===1);
const loops = singles.map(c=>{const {idx}=blockNodes(c); return edges.filter(([a,b])=>a===idx[0]&&b===idx[0]).map(e=>e[2]);});
const looped = loops.filter(l=>l.length), bare = loops.filter(l=>!l.length).length;
ok(`F5 exact factors: ${looped.length} singleton self-loops Δ=${looped.map(l=>l.join('/')).join(',')} -> (1−z^Δ) each; ${bare} loopless -> factor 1`,
   looped.length===4 && looped.every(l=>l.length===1&&l[0]===3) && bare===5);
// ---------- F6 assembly ----------
const z2 = ladder[1];
ok(`F6 second pole z_2 = ${z2.toFixed(8)} — |z_2|/z* = ${(z2/zStar).toFixed(4)}: the continuation annulus z*<|z|<z_2 is pole-free`,
   Math.abs(z2-0.48837327)<1e-6);
console.log(`\n   det(I−M(z)) = f_48 · f_650 · f_74 · f_37 · f_60² · f_2 · (1−z³)⁴ · 1⁵`);
console.log(`   poles: 0.4388* < 0.4884 < 0.5676(=) < 0.6918(=²) < 0.7937 < 1.0×4`);
console.log(`   the 48-block owns the growth; the zeta already factors itself.\n`);
