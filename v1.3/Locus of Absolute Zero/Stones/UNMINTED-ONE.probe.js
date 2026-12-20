// UNMINTED-ONE — which cell's closed motion-set is the missing twelve.
// Claim: the species' ±-support anatomy is uniquely the anatomy of the
// cell tet{1,3,5,7} over line L{2,4,6} — so the unminted self-coset is
// A4(L{2,4,6}). The ghost is named.
//   U1  neg ≡ ⊕6 ON THE TET: for v in {1,3,5,7}, 8−v = v^6 — the
//       species' ±-pairing IS the edge-axis on the cell
//   U2  neg on the line-space {0,2,4,6} = ⊕4 with the {0,4} hinge
//       un-swapped: pairs {2,6}, fixes 0 and 4
//   U3  (line={2,4,6}, split-pt=4, axis-pt=6) is the UNIQUE
//       (line,split,axis) triple producing the species classes —
//       the alphabet's support anatomy identifies ONE cell
//   U4  v2-depth = contraction through the cell: v2=0 on the tet
//       (2 classes, 149sp), v2=1 on the line's off-4 edge, v2=2 on
//       the split-point, v2>=3 on zero — deeper = closer to zero
//   U5  the ⊕6-involution = the V4-shared element at incidence
//       (6, L{2,4,6}) — the species' pairing is throne-material
//   U6  the pairing motion is IN the unminted block: ⊕6 is an
//       element of the self-coset of A4(L{2,4,6}) — the alphabet's
//       ±-symmetry is one of the twelve missing motions
'use strict';
const mul=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>(A[i][0]*B[0][j]^A[i][1]*B[1][j]^A[i][2]*B[2][j])&1));
const key=A=>A.flat().join('');
const I=[[1,0,0],[0,1,0],[0,0,1]];
const G=[];
for(let m=0;m<512;m++){const a=[[],[],[]];let t=m;
  for(let i=0;i<9;i++){a[(i/3)|0].push(t&1);t>>=1;}
  const det=(a[0][0]*(a[1][1]*a[2][2]^a[1][2]*a[2][1])
           ^a[0][1]*(a[1][0]*a[2][2]^a[1][2]*a[2][0])
           ^a[0][2]*(a[1][0]*a[2][1]^a[1][1]*a[2][0]))&1;
  if(det)G.push(a);}
const ord=A=>{let X=I,n=0;do{X=mul(X,A);n++}while(key(X)!=='100010001');return n;};
const gByKey=new Map(G.map(g=>[key(g),g]));
const act=(A,v)=>[(A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
                  (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
                  (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1];
const vOf=x=>[(x&4)>>2,(x&2)>>1,x&1];
const vecOf=v=>v[0]*4+v[1]*2+v[2];
const closure=(a,b)=>{let S=new Set([key(I),key(a),key(b)]),chg=true;
  while(chg){chg=false;for(const ka of[...S])for(const kb of[...S]){
    const k=key(mul(gByKey.get(ka),gByKey.get(kb)));
    if(!S.has(k)){S.add(k);chg=true;if(S.size>12)return null;}}}
  return S.size===12?S:null;};
const subs=new Set();
for(let i=0;i<168;i++)for(let j=i+1;j<168;j++){
  const S=closure(G[i],G[j]);if(S)subs.add([...S].sort().join('|'));}
const A4s=[...subs].map(s=>s.split('|').map(k=>gByKey.get(k)));
const V4s=A4s.map(S=>new Set([...S.filter(e=>ord(e)===2),I].map(key)));
const label=V4=>{
  const els=[...V4].map(k=>gByKey.get(k)),fixed=[];
  for(let p=1;p<8;p++)if(els.every(e=>vecOf(act(e,vOf(p)))===p))fixed.push(p);
  return fixed.length===1?{world:'P',pt:fixed[0]}:{world:'L',line:fixed};};
const labels=V4s.map(label);
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

const LINES=[[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const PTS=[1,2,3,4,5,6,7];
const neg=v=>(8-v)%8;

// U1: neg = ⊕6 on the tet
check('U1 neg ≡ ⊕6 on tet{1,3,5,7}: the species\' ±-pairing IS the edge-axis on the cell',
  [1,3,5,7].every(v=>neg(v)===(v^6)));

// U2: neg on line-space = ⊕4 with {0,4} hinge un-swapped
check('U2 neg on the line-space {0,2,4,6}: pairs {2,6}, fixes {0},{4} — = ⊕4 with the antipodal hinge un-swapped',
  neg(2)===6&&neg(6)===2&&neg(0)===0&&neg(4)===4);

// U3: unique (line,split,axis)
const target=[[4],[2,6],[1,7],[3,5]].map(x=>x.join(',')).sort().join('|');
const hits=[];
for(const l of LINES){
  const tetL=PTS.filter(p=>!l.includes(p));
  for(const s of l)for(const t of l){
    const moved=new Set(),pairs=[];
    for(const v of tetL)if(!moved.has(v)){pairs.push([v,v^t].sort((a,b)=>a-b));moved.add(v);moved.add(v^t);}
    const part=[[s],l.filter(p=>p!==s),...pairs].map(x=>x.join(',')).sort().join('|');
    if(part===target)hits.push({l,s,t});}}
check('U3 (L{2,4,6}, split=4, axis=6) is the UNIQUE triple producing the species classes — the support anatomy identifies ONE cell',
  hits.length===1&&hits[0].l.join(',')==='2,4,6'&&hits[0].s===4&&hits[0].t===6);

// U4: v2-depth = contraction through the cell
const cSrc=require('fs').readFileSync(__dirname+'/TRIADIC-CENSUS.probe.js','utf8');
const censusB=eval(cSrc.slice(0,cSrc.indexOf('let pass = 0'))+'\n;censusB');
const fibers=censusB(65537n,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
const bySig={};
for(const [k,fl]of fibers){
  const sig=[...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(',');
  (bySig[sig]=bySig[sig]||[]).push(k);}
const onTet=bySig['1,7'].length+bySig['3,5'].length;
const onLineEdge=bySig['2,6'].length,onSplitPt=bySig['4'].length,onZero=bySig['0'].length;
check('U4 depth = contraction through the cell: v2=0 on the tet ('+onTet+'sp), v2=1 on line-edge {2,6} ('+onLineEdge+'), v2=2 on split-point {4} ('+onSplitPt+'), v2>=3 on zero ('+onZero+')',
  onTet===149&&onLineEdge===1&&onSplitPt===1&&onZero===5);

// U5: the ⊕6-involution is the V4-shared element at (6, L{2,4,6})
const li=LINES.findIndex(l=>l.join(',')==='2,4,6');
const lv4i=labels.findIndex(x=>x.world==='L'&&x.line.join(',')==='2,4,6');
const p6i=labels.findIndex(x=>x.world==='P'&&x.pt===6);
const shared6=[...V4s[lv4i]].filter(k=>V4s[p6i].has(k)&&k!==key(I))[0];
const g6=gByKey.get(shared6);
const moved6=PTS.filter(v=>vecOf(act(g6,vOf(v)))!==v);
const pairsOk=[1,3,5,7].every(v=>vecOf(act(g6,vOf(v)))===(v^6));
check('U5 the axis = the V4-shared involution at incidence (6,L{2,4,6}): moves tet{1,3,5,7} as pairs {v,v⊕6} — throne material',
  moved6.join(',')==='1,3,5,7'&&pairsOk&&ord(g6)===2);

// U6: ⊕6 is IN the self-coset of A4(L{2,4,6}) — the alphabet's
// pairing is a motion of the unminted block
const A4cell=A4s[lv4i];
const inCoset=A4cell.some(e=>key(e)===shared6);
check('U6 the pairing-motion IS in the unminted block: ⊕6 ∈ self-coset of A4(L{2,4,6}) — the alphabet\'s ±-symmetry is one of the twelve missing motions',
  inCoset&&A4cell.length===12);

console.log('\nUNMINTED-ONE: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
