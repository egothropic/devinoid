// THE-ABSOLUTE-SHTUKI.probe.js — the preregistration's own small measurement:
// re-executes the four anatomy claims of THE-ABSOLUTE-SHTUKI.preregistration.md
// at small scale, before the foreign definition lands.
//   AS1 THE CARRIER — <6 Weyls> closes at order 2304 (the self-similar block)
//   AS2 THE TWIST — the conjugation mirror is an exact set-identity at d4
//   AS3 THE ENGINE — the attractor digraph on file: 940 types / 20680 edges
//   AS4 THE VALUES — lambda_L * z* = 1 to 40 digits; 4^4.5 = 512 (the
//       both-worlds mechanism lands on the integer)
// Self-contained. Run: node THE-ABSOLUTE-SHTUKI.probe.js
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])], HL = half([1,4,5,6]);
const matOf  = a => { const c=[]; for(let i=0;i<8;i++)c.push(cdMul(a,e_(i)));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>c[j][i])); };
const matOfR = a => { const c=[]; for(let i=0;i<8;i++)c.push(cdMul(e_(i),a));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>c[j][i])); };
const apply=(A,v)=>A.map(r=>{let s=0;for(let k=0;k<8;k++)s+=r[k]*v[k];return s;});
const mulM=(A,B)=>A.map((r,i)=>{const o=new Array(8);for(let j=0;j<8;j++){let s=0;for(let k=0;k<8;k++)s+=A[i][k]*B[k][j];o[j]=s;}return o;});
const conj=v=>v.map((x,i)=>i===0?x:-x);   // octonion conjugation: the anti-automorphism
const neg=v=>v.map(x=>-x);
const vkey=v=>v.map(x=>Math.round(x*4096)).join(',');
const mkey=A=>A.flat().map(x=>Math.round(x*8)).join(',');
const ML=[...WL.map(matOf),matOf(HL)], MR=[...WL.map(matOfR),matOfR(HL)];
const v0=cdMul(HL,e_(1));

// AS1: the 6-Weyl group closes at 2304
{
  const weyls=[...WL.map(matOf),...WL.map(matOfR)];
  const seen=new Map(), q=[weyls[0]]; seen.set(mkey(weyls[0]),1);
  while(q.length){const g=q.pop();
    for(const a of weyls){const gg=mulM(a,g);const k=mkey(gg);
      if(!seen.has(k)){seen.set(k,1);q.push(gg);}}}
  ok('AS1 <6 Weyls> = G_L*G_R closes at order 2304 (the self-similar block)', seen.size===2304);
  console.log('   group order:',seen.size);
}

// AS2: the mirror — octonion conj (the anti-automorphism) transports the
// R-orbit through v0 to the L-orbit through vbar0 = e1*h2 under the
// conjugated generators {L_conj(a)} — THE-MIRROR's transport, replayed at d5.
{
  const gensLconj=[...WL.map(a=>matOf(conj(a))),matOf(conj(HL))];
  const seed=conj(v0);
  console.log('   conj(v0) = e1*h2:', vkey(seed)===vkey(cdMul(e_(1),HL)));
  const orb=(gens,seed_,dep)=>{const s=new Set([vkey(seed_)]);const pts=[seed_];let fr=[seed_];
    for(let d=0;d<dep;d++){const nx=[];for(const u of fr)for(const M of gens){const w=apply(M,u);const k=vkey(w);if(!s.has(k)){s.add(k);nx.push(w);pts.push(w);}}fr=nx;}return{set:s,pts};};
  const Ro=orb(MR,v0,5), Lc=orb(gensLconj,seed,5);
  const conjSet=new Set(Ro.pts.map(u=>vkey(conj(u))));
  let miss1=0,miss2=0;
  for(const k of conjSet) if(!Lc.set.has(k)) miss1++;
  for(const k of Lc.set) if(!conjSet.has(k)) miss2++;
  ok('AS2 conj(R-orbit(v0)) == L-conj-orbit(e1*h2), '+conjSet.size+' pts exact, misses '+miss1+'+'+miss2,
     miss1===0&&miss2===0&&conjSet.size===Lc.set.size);
}

// AS3: the attractor digraph on file
{
  const fs=require('fs');
  try{
    const A=JSON.parse(fs.readFileSync(__dirname+'/THE-EQUILIBRIUM.attractor.json','utf8'));
    const nTypes=A.n ?? (A.types||A.nodes||[]).length, nEdges=(A.edges||[]).length;
    console.log('   attractor.json: types '+nTypes+', edges '+nEdges);
    ok('AS3 the engine: 940-type attractor on file ('+nTypes+' types, '+nEdges+' edges)', nTypes===940&&nEdges===20680);
  }catch(e){ console.log('   attractor.json unreadable:',e.message); ok('AS3 attractor.json present and parseable',false); }
}

// AS4: the values
{
  const Z=0.4387957933371318173041518107928848314589842884056630017;
  const L_=2.278964418493612549338523042152584014232733428584352118;
  const prod=Z*L_;
  console.log('   z* * lambda_L =', prod);
  ok('AS4 z* * lambda_L = 1 at double precision (the certificate lives beyond it)', Math.abs(prod-1)<1e-14);
  ok('    4^4.5 = 512 — the both-worlds mechanism lands on the integer', Math.pow(4,4.5)===512);
}
console.log('\n   The candidate stands registered: finite carrier, involutive twist,');
console.log('   bundle x legs, determinantal engine, minted constants.');
console.log('   Falsification points armed; the checklist waits on the definition.\n');
