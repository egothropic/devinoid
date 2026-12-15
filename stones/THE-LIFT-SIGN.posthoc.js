// THE-LIFT-SIGN.posthoc.js — re-runnable artifact for the post-hoc amendments
// of THE-LIFT-SIGN.finding.md (adversarial-review artifact pass).
//
//   PH1 nonsplit exhaustion: 336 (2,3,7)-generating pairs x 64 lift
//       assignments -> 0 sections; finer: (ab)^7 automatic, 5376 survive
//       the bare (2,3,7) relations, [a,b]^4 is the sole tooth.
//   PH2 composition law cross-validated vs literal signed-unit maps.
//   PH3 order census of Aut(signed units) vs AGL(3,2).
//   PH4 ds-grid: LK (C7xC3) / RK (S4); 56 cells, 24 failing; column profile.
//   PH5 quotient-constancy: s constant on LK*g ONLY (not g*LK, not RK cosets).
//   PH6 coloring: stab(+4)=A4, stab(partition)=S4==RK, orbit 14/7 = S(3,4,8),
//       |LK cap RK|=3, LK*RK=G.
//   PH7 pinning scan: plus-affine set across all (t,u) choices; convention-free
//       affine type (all pinnings affine-equivalent to QR {1,2,4}).
//   PH8 the epsilon=0 subgroup IS LK (unsigned signed-unit symmetries).
//   PH9 kernel module: conjugation action on Hom(F2^3,+-1) = contragredient.
//   PH10 Moufang correction for THE-SIGNED-S: (x(zy))z = (xz)(yz) on all
//        16^3 signed triples (the middle Moufang identity).
//
// Substrate: core/pitfold-compress.js (cdMul = octonion multiplication).
const { cdMul, basis } = require("../core/pitfold-compress.js");
const e_ = a => basis(a, 3);
const umul=(i,j)=>{const p=cdMul(e_(i),e_(j));const k=p.findIndex(x=>Math.abs(x)>0.5);return{idx:k,sign:Math.sign(p[k])};};
const sig=(i,j)=>(i===0||j===0)?1:umul(i,j).sign;
const sigBit=(i,j)=>sig(i,j)===1?0:1;
let pass=0,fail=0;
const ok=(n,c,d)=>{c?pass++:fail++;console.log((c?"ok  ":"FAIL")+" "+n+(d?"  ["+d+"]":""));};

// ---------- GL(3,2) ----------
const detGF2=A=>(A[0][0]*A[1][1]*A[2][2]^A[0][0]*A[1][2]*A[2][1]^A[0][1]*A[1][0]*A[2][2]^A[0][1]*A[1][2]*A[2][0]^A[0][2]*A[1][0]*A[2][1]^A[0][2]*A[1][1]*A[2][0])&1;
const GL=[];
for(let m=0;m<512;m++){const A=[[m&1,(m>>1)&1,(m>>2)&1],[(m>>3)&1,(m>>4)&1,(m>>5)&1],[(m>>6)&1,(m>>7)&1,(m>>8)&1]];if(detGF2(A))GL.push(A);}
const Amul=(A,B)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>{let s=0;for(let k=0;k<3;k++)s^=A[i][k]&B[k][j];return s;}));
const Avec=(A,v)=>{const b=[v&1,(v>>1)&1,(v>>2)&1],r=[0,0,0];
  for(let i=0;i<3;i++)for(let k=0;k<3;k++)r[i]^=A[i][k]&b[k];
  return r[0]|(r[1]<<1)|(r[2]<<2);};   // A acting on index-vector v
const phi=A=>[A[0][0]|(A[1][0]<<1)|(A[2][0]<<2),
              A[0][1]|(A[1][1]<<1)|(A[2][1]<<2),
              A[0][2]|(A[1][2]<<1)|(A[2][2]<<2)];   // columns
const I3=[[1,0,0],[0,1,0],[0,0,1]];
const key=A=>JSON.stringify(A);
const ordA=A=>{let B=I3.map(r=>[...r]),n=0;do{B=Amul(B,A);n++;}while(key(B)!==key(I3));return n;};
const s=A=>{const c=phi(A);return sig(c[0],c[1])*sig(c[0]^c[1],c[2]);};

// ---------- the 1344-group as pairs (A, eps), eps on imaginary units 1..7 ----------
function solveLift(A){
  const sols=[];
  for(let m=0;m<8;m++){
    const e=[null,m&1,(m>>1)&1,null,(m>>2)&1,null,null,null];
    let okk=true, changed=true;
    while(changed&&okk){ changed=false;
      for(let i=1;i<8;i++)for(let j=1;j<8;j++)
        if(i!==j&&e[i]!==null&&e[j]!==null&&e[i^j]===null){
          e[i^j]=(sigBit(Avec(A,i),Avec(A,j))^sigBit(i,j)^e[i]^e[j])&1;
          changed=true; } }
    for(let i=1;i<8&&okk;i++)for(let j=1;j<8&&okk;j++)if(i!==j){
      const ai=Avec(A,i),aj=Avec(A,j);
      if(((sigBit(ai,aj)^sigBit(i,j)^e[i]^e[j]^e[i^j])&1)!==0) okk=false; }
    if(okk)sols.push(e); }
  return sols; }
const lifts=GL.map(solveLift);
// lift element = {A, e}: e_i -> (-1)^{e[i]} * e_{A(i)}   (i imaginary, 1..7)
// group law: (A,e)*(B,d) = (AB, e∘B + d mod 2); e∘B at i means e[B(i)].
const Bim=(B,i)=>Avec(B,i);
const lmul=(x,y)=>({A:Amul(x.A,y.A),e:[0,...[1,2,3,4,5,6,7].map(i=>(x.e[Bim(y.A,i)]^y.e[i])&1)]});
const lpow=(x,n)=>{let r={A:I3.map(r=>[...r]),e:[0,0,0,0,0,0,0,0]};for(let i=0;i<n;i++)r=lmul(r,x);return r;};
const linv=x=>{const Ai=(()=>{for(const B of GL)if(key(Amul(x.A,B))===key(I3))return B;})();
  return {A:Ai,e:[0,...[1,2,3,4,5,6,7].map(i=>x.e[Bim(Ai,i)])]};};
const comm=(x,y)=>lmul(lmul(x,lmul(y,linv(x))),linv(y));
const isId=x=>key(x.A)===key(I3)&&x.e.every(v=>v===0);

// ---------- PH1: nonsplit exhaustion ----------
{
  const idx={};GL.forEach((A,i)=>idx[key(A)]=i);
  const pairs=[];
  for(let i=0;i<168;i++)for(let j=0;j<168;j++){
    if(ordA(GL[i])!==2||ordA(GL[j])!==3||ordA(Amul(GL[i],GL[j]))!==7)continue;
    // does (a,b) generate GL? subgroup closure
    const sub=new Set([key(I3)]);const q=[I3];
    while(q.length){const g=q.pop();
      for(const h of [GL[i],GL[j]]){const gg=Amul(g,h);
        if(!sub.has(key(gg))){sub.add(key(gg));q.push(gg);}}}
    if(sub.size===168)pairs.push([i,j]); }
  let sections=0,bareSurvivors=0,commTooth=0,ord4comm=0;
  for(const [i,j] of pairs){
    if(ordA(comm({A:GL[i],e:[0,0,0,0,0,0,0,0]},{A:GL[j],e:[0,0,0,0,0,0,0,0]}).A)!==4)commTooth++;
    if(ordA(comm({A:GL[i],e:[0,0,0,0,0,0,0,0]},{A:GL[j],e:[0,0,0,0,0,0,0,0]}).A)===4)ord4comm++;
    let anyRel=false;
    for(const ea of lifts[i])for(const eb of lifts[j]){
      const a={A:GL[i],e:ea},b={A:GL[j],e:eb};
      const r2=isId(lpow(a,2)),r3=isId(lpow(b,3)),r7=isId(lpow(lmul(a,b),7)),r4=isId(lpow(comm(a,b),4));
      if(r2&&r3&&r7)bareSurvivors++;
      if(r2&&r3&&r7&&r4){sections++;anyRel=true;} } }
  ok('PH1 nonsplit: 0 sections over '+pairs.length+' (2,3,7)-generating pairs x 64 lifts',
     sections===0&&pairs.length===336,
     `${sections} sections; ${bareSurvivors}/21504 survive bare (2,3,7) — commutator [a,b]^4 is the sole tooth`);
  ok('PH1b [a,b] has order 4 in base for all 336 pairs',ord4comm===336,ord4comm+"/336"); }

// ---------- PH2: lift composition == literal signed-unit maps ----------
{
  // literal map for (A,e): send signed unit (sgn, i) -> (sgn * (-1)^e[i], Bim(A,i))  i in 0..7, e[0]=0
  const applyL=(x,sgn,i)=>{const s=sgn*(i===0?1:(x.e[i]?-1:1));return[s,i===0?0:Bim(x.A,i)];};
  const compLit=(x,y,sgn,i)=>{const r1=applyL(y,sgn,i);return applyL(x,r1[0],r1[1]);};
  let good=0,tot=0;
  for(let i=0;i<168;i+=12)for(const e1 of lifts[i])for(let j=24;j<168;j+=13)for(const e2 of lifts[j]){
    const x={A:GL[i],e:e1},y={A:GL[j],e:e2},z=lmul(x,y);
    for(let sgn=-1;sgn<=1;sgn+=2)for(let k=0;k<8;k++){
      const lit=compLit(x,y,sgn,k),grp=applyL(z,sgn,k);
      tot++;if(lit[0]===grp[0]&&lit[1]===grp[1])good++;} }
  ok('PH2 lmul cross-validated vs literal signed-unit maps',good===tot,`${good}/${tot}`); }

// ---------- PH3: order census ----------
{
  const all=[];GL.forEach((A,i)=>lifts[i].forEach(e=>all.push({A,e})));
  const lord=x=>{let r=lpow(x,1),n=1;while(!isId(r)){r=lmul(r,x);n++;if(n>20)return -1;}return n;};
  const cen={};all.forEach(x=>{const o=lord(x);cen[o]=(cen[o]||0)+1;});
  const exp={1:1,2:91,3:224,4:84,6:224,7:384,8:336};
  ok('PH3 census Aut(signed units) = {1:1,2:91,3:224,4:84,6:224,7:384,8:336}',
     JSON.stringify(Object.keys(cen).sort((a,b)=>a-b).map(k=>k+":"+cen[k]))===
     JSON.stringify(Object.keys(exp).map(k=>k+":"+exp[k])),
     JSON.stringify(cen));
  // order-8 elements lie only over order-4 base
  const over4=all.filter(x=>ordA(x.A)===4&&lord(x)===8).length;
  const overOther=all.filter(x=>ordA(x.A)!==4&&lord(x)===8).length;
  ok('PH3b all 336 order-8 elements lie over order-4 base; none elsewhere',
     over4===336&&overOther===0,`over ord-4 base: ${over4}, elsewhere: ${overOther}`);
  // AGL(3,2) census for comparison: elements (A,v), x->Ax+v as functions on F2^3
  const aff=(A,v)=>x=>{const r=Bim(A,x);return r^v;};
  const aord=(A,v)=>{let f=x=>x,n=0;do{const g=f;f=x=>aff(A,v)(g(x));n++;}while(![0,1,2,3,4,5,6,7].every(x=>f(x)===x));return n;};
  const acen={};GL.forEach(A=>{for(let v=0;v<8;v++){const o=aord(A,v);acen[o]=(acen[o]||0)+1;}});
  const aexp={1:1,2:91,3:224,4:420,6:224,7:384};
  ok("PH3c AGL(3,2) census = {1:1,2:91,3:224,4:420,6:224,7:384} (no order-8)",
     JSON.stringify(Object.keys(acen).sort((a,b)=>a-b).map(k=>k+":"+acen[k]))===
     JSON.stringify(Object.keys(aexp).map(k=>k+":"+aexp[k])),JSON.stringify(acen)); }

// ---------- PH4/5: ds-grid, kernels, quotient-constancy ----------
{
  const idx={};GL.forEach((A,i)=>idx[key(A)]=i);
  const DS=GL.map((_,i)=>GL.map((_,j)=>s(GL[i])*s(GL[j])*s(Amul(GL[i],GL[j]))));
  const LKi=GL.map((_,i)=>i).filter(i=>GL.every((_,j)=>DS[i][j]===1));
  const RKi=GL.map((_,j)=>j).filter(j=>GL.every((_,i)=>DS[i][j]===1));
  const prof=ii=>{const h={};ii.forEach(i=>{const o=ordA(GL[i]);h[o]=(h[o]||0)+1;});return h;};
  ok('PH4 LK=C7xC3 (order 21, {1:1,3:14,7:6}), RK=S4 (order 24, {1:1,2:9,3:8,4:6})',
     LKi.length===21&&JSON.stringify(prof(LKi))===JSON.stringify({3:14,7:6,1:1})
     &&RKi.length===24&&JSON.stringify(prof(RKi))===JSON.stringify({1:1,2:9,3:8,4:6}),
     `|LK|=${LKi.length} |RK|=${RKi.length}`);
  // 8x7 coset grid
  const lCos=[],seen=new Set(),cosOf={};
  for(const A of GL){if(seen.has(key(A)))continue;
    const c=LKi.map(i=>Amul(GL[i],A));c.forEach(C=>{seen.add(key(C));cosOf[key(C)]=lCos.length;});lCos.push(c);}
  const rCos=[],seen2=new Set(),rcosOf={};
  for(const A of GL){if(seen2.has(key(A)))continue;
    const c=RKi.map(j=>Amul(A,GL[j]));c.forEach(C=>{seen2.add(key(C));rcosOf[key(C)]=rCos.length;});rCos.push(c);}
  let cells=0,failCells=0,colFail=Array(7).fill(0);
  for(let i=0;i<8;i++)for(let j=0;j<7;j++){
    let v=null,okc=true;
    for(const a of lCos[i])for(const b of rCos[j]){
      const d=DS[idx[key(a)]][idx[key(b)]];if(v===null)v=d;else if(v!==d)okc=false;}
    if(okc){cells++;if(v===-1){failCells++;colFail[j]++;}}}
  ok('PH4b ds constant on all 56 cells, fails exactly 24; each non-base column fails 4 rows',
     cells===56&&failCells===24&&colFail[0]===0&&colFail.slice(1).every(x=>x===4),
     `cells ${cells}, failing ${failCells}, col profile ${colFail}`);
  // s constant on which quotients
  const constOn=(parts)=>parts.every(c=>new Set(c.map(key)).size===1||new Set(c.map(A=>s(A))).size===1)&&parts.every(c=>new Set(c.map(A=>s(A))).size===1);
  const leftCosLK=[],seenL=new Set();
  for(const A of GL){if(seenL.has(key(A)))continue;
    const c=LKi.map(i=>Amul(A,GL[i]));c.forEach(C=>seenL.add(key(C)));leftCosLK.push(c);}
  const sOnLKg=lCos.every(c=>new Set(c.map(A=>s(A))).size===1);
  const sOngLK=leftCosLK.every(c=>new Set(c.map(A=>s(A))).size===1);
  const leftCosRK=[],seenR=new Set();
  for(const A of GL){if(seenR.has(key(A)))continue;
    const c=RKi.map(j=>Amul(A,GL[j]));c.forEach(C=>seenR.add(key(C)));leftCosRK.push(c);}
  const sOngRK=leftCosRK.every(c=>new Set(c.map(A=>s(A))).size===1);
  const sOnRKg=rCos.every(c=>new Set(c.map(A=>s(A))).size===1);
  ok('PH5 s constant on LK*g (right cosets) ONLY — varies within g*LK, g*RK, RK*g',
     sOnLKg===true&&sOngLK===false&&sOngRK===false&&sOnRKg===false,
     `LK\\G:${sOnLKg} G/LK:${sOngLK} G/RK:${sOngRK} RK\\G:${sOnRKg}`);
  ok('PH5b s|LK = +1 and s(I)=+1',LKi.every(i=>s(GL[i])===1)&&s(I3)===1); }

// ---------- PH6: coloring stabilizers / S(3,4,8) ----------
{
  const idx={};GL.forEach((A,i)=>idx[key(A)]=i);
  const DS=GL.map((_,i)=>GL.map((_,j)=>s(GL[i])*s(GL[j])*s(Amul(GL[i],GL[j]))));
  const LKi=GL.map((_,i)=>i).filter(i=>GL.every((_,j)=>DS[i][j]===1));
  const RKi=GL.map((_,j)=>j).filter(j=>GL.every((_,i)=>DS[i][j]===1));
  const lCos=[],seen=new Set(),cosOf={};
  for(const A of GL){if(seen.has(key(A)))continue;
    const c=LKi.map(i=>Amul(GL[i],A));c.forEach(C=>{seen.add(key(C));cosOf[key(C)]=lCos.length;});lCos.push(c);}
  const chi=lCos.map(c=>s(c[0]));
  const plus=new Set([...Array(8).keys()].filter(i=>chi[i]===1));
  const minus=new Set([...Array(8).keys()].filter(i=>chi[i]!==1));
  const move=(g,i)=>cosOf[key(Amul(lCos[i][0],g))];
  const stab4=GL.filter(g=>[...plus].every(i=>plus.has(move(g,i))));
  const prof=ii=>{const h={};ii.forEach(A=>{const o=ordA(A);h[o]=(h[o]||0)+1;});return h;};
  const stabP=GL.filter(g=>{
    const p=[...plus].every(i=>plus.has(move(g,i)));
    const m=[...plus].every(i=>minus.has(move(g,i)));return p||m;});
  ok('PH6 stab(+4)=A4 ({1:1,2:3,3:8}), stab(partition)=S4 == RK (set equality)',
     stab4.length===12&&JSON.stringify(prof(stab4))===JSON.stringify({1:1,2:3,3:8})
     &&stabP.length===24&&RKi.every(j=>stabP.some(g=>key(g)===key(GL[j]))),
     `stab4=${stab4.length}, stabP=${stabP.length}==RK:${RKi.length}`);
  // orbit of the +4 set and of the partition (image of plus under g)
  const orbitSet=new Set(),orbitPair=new Set();
  for(const g of GL){
    const ps=[...plus].map(i=>move(g,i)).sort((a,b)=>a-b).join(",");
    const ms=[...minus].map(i=>move(g,i)).sort((a,b)=>a-b).join(",");
    orbitSet.add(ps);
    orbitPair.add([ps,ms].sort().join("/"));}
  // S(3,4,8): every 3-subset of the 8 points in exactly one block of the 14
  const blocks=[...orbitSet].map(str=>new Set(str.split(",").map(Number)));
  let s348=true;
  for(let a=0;a<8&&s348;a++)for(let b=a+1;b<8&&s348;b++)for(let c=b+1;c<8&&s348;c++){
    const cnt=blocks.filter(B=>B.has(a)&&B.has(b)&&B.has(c)).length;
    if(cnt!==1)s348=false;}
  ok('PH6b orbit = 14 four-sets in 7 complementary pairs; blocks form S(3,4,8)',
     orbitSet.size===14&&orbitPair.size===7&&s348,
     `sets ${orbitSet.size}, pairs ${orbitPair.size}, S(3,4,8):${s348}`);
  // intersection and product
  const LKs=new Set(LKi.map(i=>key(GL[i])));
  const inter=RKi.filter(j=>LKs.has(key(GL[j]))).length;
  const dbl=new Set(LKi.flatMap(i=>RKi.map(j=>key(Amul(GL[i],GL[j])))));
  ok('PH6c |LK cap RK| = 3 and LK*RK = G (one double coset)',
     inter===3&&dbl.size===168,`|inter|=${inter} |LK.RK|=${dbl.size}`); }

// ---------- PH7: pinning scan ----------
{
  const idx={};GL.forEach((A,i)=>idx[key(A)]=i);
  const DS=GL.map((_,i)=>GL.map((_,j)=>s(GL[i])*s(GL[j])*s(Amul(GL[i],GL[j]))));
  const LKi=GL.map((_,i)=>i).filter(i=>GL.every((_,j)=>DS[i][j]===1));
  const lCos=[],seen=new Set(),cosOf={};
  for(const A of GL){if(seen.has(key(A)))continue;
    const c=LKi.map(i=>Amul(GL[i],A));c.forEach(C=>{seen.add(key(C));cosOf[key(C)]=lCos.length;});lCos.push(c);}
  const chi=lCos.map(c=>s(c[0]));
  const idIdx=cosOf[key(I3)];
  const aff=[...Array(8).keys()].filter(i=>i!==idIdx);
  const ts=LKi.filter(i=>ordA(GL[i])===7),us=LKi.filter(i=>ordA(GL[i])===3);
  const sets=new Set();
  for(const ti of ts)for(const ui of us){
    const t=GL[ti],u=GL[ui];
    const c0=aff.find(i=>cosOf[key(Amul(lCos[i][0],u))]===i);
    if(c0===undefined)continue;
    const label={};let cur=lCos[c0][0];
    for(let k=0;k<7;k++){label[cosOf[key(cur)]]=k;cur=Amul(cur,t);}
    const plusAff=aff.filter(i=>chi[i]===1).map(i=>label[i]).sort((a,b)=>a-b);
    sets.add(plusAff.join(",")); }
  // convention-free: each plus-set affine-equivalent to {1,2,4}?
  const ae=(S)=>{for(let a=1;a<7;a++)for(let b=0;b<7;b++){
    const img=S.map(x=>(a*x+b)%7).sort().join(",");if(img==="1,2,4")return true;}return false;};
  const all=[...sets].map(str=>str.split(",").map(Number));
  ok('PH7 plus-affine set is PINNING-DEPENDENT ('+all.length+' distinct sets over (t,u) choices) — convention-free: all affine-equivalent to QR {1,2,4}',
     all.length>1&&all.every(ae),[...sets].join(" | ")); }

// ---------- PH8: the epsilon=0 subgroup IS LK ----------
{
  const idx={};GL.forEach((A,i)=>idx[key(A)]=i);
  const DS=GL.map((_,i)=>GL.map((_,j)=>s(GL[i])*s(GL[j])*s(Amul(GL[i],GL[j]))));
  const LKi=new Set(GL.map((_,i)=>i).filter(i=>GL.every((_,j)=>DS[i][j]===1)));
  const zeroCorr=new Set(GL.map((A,i)=>i).filter(i=>lifts[i].some(e=>e.slice(1).every(v=>v===0))));
  ok('PH8 matrices admitting zero correction = exactly LK (unsigned signed-unit symmetries = Singer normalizer)',
     zeroCorr.size===21&&[...zeroCorr].every(i=>LKi.has(i)),
     `${zeroCorr.size} matrices`); }

// ---------- PH9: kernel module = contragredient ----------
{
  // kernel elements = (I, chi) with chi a character; conjugation by (A,e):
  // measured action chi -> chi'; test chi'(i) = chi(A^-1(i)) (contragredient)
  const chars=[];for(let m=0;m<8;m++){const e=[0,m&1,(m>>1)&1,0,(m>>2)&1,0,0,0];
    const f=[0];for(let i=1;i<8;i++)f[i]=0;
    for(let i=1;i<8;i++)f[i]=((i&1)?e[1]:0)^((i&2)?e[2]:0)^((i&4)?e[4]:0);
    chars.push(f);}
  let contra=true,naive=true;
  for(let ai=0;ai<168&&contra;ai+=7){
    const A=GL[ai],Ai=(()=>{for(const B of GL)if(key(Amul(A,B))===key(I3))return B;})();
    const e=lifts[ai][0];
    for(const chi of chars){
      const K={A:I3.map(r=>[...r]),e:chi};
      const X={A,e:[...e]}; const conj=lmul(lmul(X,K),linv(X));
      // chi'(i) = conj.e[i]; contragredient: chi(A^-1 i) = chi[Bim(Ai,i)]
      for(let i=1;i<8;i++){
        if(conj.e[i]!==(chi[Bim(Ai,i)]&1))contra=false;
        if(conj.e[i]!==(chi[Bim(A,i)]&1))naive=false; } } }
  ok('PH9 kernel module is the CONTRAGREDIENT: conjugation sends chi -> chi o A^-1 (not chi o A; V* =/= V)',
     contra===true&&naive===false,`contragredient:${contra} naive:${naive}`); }

// ---------- PH10: Moufang — (x(zy))z = (xz)(yz) on all signed triples ----------
{
  const sMul=(a,b)=>{const r=umul(a.idx,b.idx);return{idx:r.idx,sign:r.sign*a.sign*b.sign};};
  let eq=0;
  for(let sx=0;sx<16;sx++)for(let sy=0;sy<16;sy++)for(let sz=0;sz<16;sz++){
    const X={idx:sx&7,sign:sx<8?1:-1},Y={idx:sy&7,sign:sy<8?1:-1},Z={idx:sz&7,sign:sz<8?1:-1};
    const S=sMul(sMul(X,Z),sMul(Y,Z));
    const W=sMul(sMul(X,sMul(Z,Y)),Z);
    if(S.idx===W.idx&&S.sign===W.sign)eq++; }
  ok('PH10 S~ = (x(zy))z on all 16^3 signed triples (middle Moufang — defect = bracketing, absorbable by re-association)',
     eq===4096,`${eq}/4096`); }

// ---------- PH11: the order-8 doubling is total — every C4 pulls back to C8 ----------
{
  const all=[];GL.forEach((A,i)=>lifts[i].forEach(e=>all.push({A,e})));
  const lord=x=>{let r=lpow(x,1),n=1;while(!isId(r)){r=lmul(r,x);n++;if(n>20)return -1;}return n;};
  const o8=all.filter(x=>lord(x)===8);
  let kernelHit=0,ret=0;const k4counts={};
  o8.forEach(x=>{const x4=lpow(x,4);
    if(key(x4.A)===key(I3)&&!isId(x4)&&lord(x4)===2)kernelHit++;
    if(isId(lpow(x,8)))ret++;
    const kk=x4.e.slice(1).join("");k4counts[kk]=(k4counts[kk]||0)+1;});
  const uniform=Object.values(k4counts).length===7&&Object.values(k4counts).every(v=>v===48);
  ok('PH11 every order-8 lift: ã⁴ = a kernel involution, ã⁸ = 1 — every C4 downstairs pulls back to C8 upstairs',
     o8.length===336&&kernelHit===336&&ret===336,`${o8.length} elements, ${kernelHit} kernel-hit, ${ret} return`);
  ok('PH11b the kernel involutions are hit uniformly: each is ã⁴ for exactly 48 order-8 elements',
     uniform,JSON.stringify(k4counts)); }

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail?1:0);
