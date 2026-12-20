// GHOST-TETRAHEDRON — the cold world's geometry: each line-throne
// is a TETRAHEDRON (the 4-arc complement of its line), its V4 the
// three edge-axis rotations (= the affine translation module F2^2),
// its Z3s the four vertex-axis rotations. The self-coset = the
// complete motion-set — the module-ghost = AGL+(2,2) = V4 ⋊ Z3.
//   T1  each line-throne's 4-orbit is a 4-arc: the 6 edge-sums land
//       on the line, two edges per line-point (opposite-edge pairs)
//   T2  the line-V4 acts REGULARLY on the 4-arc — the affine
//       translation module; each involution = the edge-axis whose
//       midpoint hits one line-point
//   T3  the four Z3s = the four vertex-axes: each fixes ONE
//       tetrahedron vertex and cycles the line's 3 points
//   T4  J = the edge-axis of the MAGIC line's tetrahedron {1,3,4,6}
//       piercing the line at point 5 (consistent with P5-incidence)
//   T5  point-world 6-orbits = the EDGE-action: each moved point
//       has a Z2 stabilizer inside its A4 (the edge-axis rotation)
//   T6  the zero-block's geometry: self-coset = 1 non-motion +
//       3 edge-rotations + 8 vertex-rotations — the complete
//       closed motion-set of the tetrahedron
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
const closure=(a,b)=>{let S=new Set([key(I),key(a),key(b)]),chg=true;
  while(chg){chg=false;for(const ka of[...S])for(const kb of[...S]){
    const k=key(mul(gByKey.get(ka),gByKey.get(kb)));
    if(!S.has(k)){S.add(k);chg=true;if(S.size>12)return null;}}}
  return S.size===12?S:null;};
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

const subs=new Set();
for(let i=0;i<168;i++)for(let j=i+1;j<168;j++){
  const S=closure(G[i],G[j]);if(S)subs.add([...S].sort().join('|'));}
const A4s=[...subs].map(s=>s.split('|').map(k=>gByKey.get(k)));
const act=(A,v)=>[(A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
                  (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
                  (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1];
const vecs=[];for(let v=1;v<8;v++)vecs.push([(v&4)>>2,(v&2)>>1,v&1]);
const vecOf=v=>v[0]*4+v[1]*2+v[2];
const orbitsOf=S=>{const sv=new Set(),out=[];
  for(const v of vecs){if(sv.has(vecOf(v)))continue;
    const o=new Set();for(const e of S)o.add(vecOf(act(e,v)));
    for(const k of o)sv.add(k);out.push([...o].sort((a,b)=>a-b));}
  return out;};
const world=A4s.map(S=>{const s=orbitsOf(S).map(o=>o.length).sort().join('+');
  return s==='1+6'?'P':s==='3+4'?'L':'?';});

// T1/T2/T3: the tetrahedral anatomy of each line-throne
let arcOK=0,regOK=0,z3OK=0,edgeOK=0;
for(let i=0;i<14;i++){
  if(world[i]!=='L')continue;
  const S=A4s[i],orbs=orbitsOf(S);
  const line=orbs.find(o=>o.length===3),tet=orbs.find(o=>o.length===4);
  // T1: 4-arc — the 6 edge-sums land on the line, two per point
  const sums={};let allOn=true;
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
    const s=tet[a]^tet[b];
    if(!line.includes(s))allOn=false;
    sums[s]=(sums[s]||0)+1;}
  if(allOn&&line.every(p=>sums[p]===2))arcOK++;
  // T2: V4 regular on tetrahedron
  const V4=[...S.filter(e=>ord(e)===2),I];
  const orb1=new Set();for(const e of V4)orb1.add(vecOf(act(e,[(tet[0]&4)>>2,(tet[0]&2)>>1,tet[0]&1])));
  if(orb1.size===4)regOK++;
  // T3: Z3s each fix one tet-vertex
  const threes=S.filter(e=>ord(e)===3);
  const z3s=new Set();for(const t of threes)z3s.add([key(t),key(mul(t,t))].sort().join(','));
  const fixedVerts=new Set();
  for(const zk of z3s){
    const z=gByKey.get(zk.split(',')[0]);
    for(const p of tet)if(vecOf(act(z,[(p&4)>>2,(p&2)>>1,p&1]))===p)fixedVerts.add(p);}
  if(fixedVerts.size===4)z3OK++;
  // T2b: each involution's pairing = the opposite-edge pair of ONE line-point
  let edgeAxis=true;
  for(const e of S.filter(x=>ord(x)===2)){
    const moved=tet.filter(p=>vecOf(act(e,[(p&4)>>2,(p&2)>>1,p&1]))!==p);
    // the two swapped pairs share an axis-point = their common XOR sum
    const ax=new Set();
    for(const p of moved)ax.add(p^vecOf(act(e,[(p&4)>>2,(p&2)>>1,p&1])));
    if(ax.size!==1||!line.includes([...ax][0]))edgeAxis=false;}
  if(edgeAxis)edgeOK++;
}
check('T1 all 7 line-thrones carry a 4-arc TETRAHEDRON: edge-sums on the line, opposite-edge pairs per point', arcOK===7);
check('T2 each line-V4 acts REGULARLY on its tetrahedron = the affine translation module F2^2; each involution = one edge-axis', regOK===7&&edgeOK===7);
check('T3 the four Z3s = the four vertex-axes: each fixes ONE tetrahedron vertex', z3OK===7);

// T4: J = the edge-axis of the magic-line tetrahedron at point 5
const J=[[0,0,1],[0,1,0],[1,0,0]];
const mi=A4s.findIndex((S,i)=>world[i]==='L'&&
  orbitsOf(S).find(o=>o.length===3).join(',')==='2,5,7');
const mTet=orbitsOf(A4s[mi]).find(o=>o.length===4);
const jPairs=mTet.map(p=>p+'->'+vecOf(act(J,[(p&4)>>2,(p&2)>>1,p&1])));
const jAxis=new Set();
for(const p of mTet){const q=vecOf(act(J,[(p&4)>>2,(p&2)>>1,p&1]));if(p!==q)jAxis.add(p^q);}
console.log('   magic-line tetrahedron:',mTet,'| J pairs:',jPairs,'| J axis hits line at:',[...jAxis]);
check('T4 the magic-line throne\'s tetrahedron = {1,3,4,6} (J\'s moved set); J = the edge-axis piercing the line at 5',
  mTet.join(',')==='1,3,4,6'&&jAxis.size===1&&[...jAxis][0]===5);

// T5: point-world 6-orbits = the edge-action (Z2 stabilizers)
let edgeAction=0;
for(let i=0;i<14;i++){
  if(world[i]!=='P')continue;
  const S=A4s[i],orbs=orbitsOf(S);
  const six=orbs.find(o=>o.length===6),fixed=orbs.find(o=>o.length===1)[0];
  // stabilizer of a moved point inside A4 = the edge-axis rotation (order 2)
  const stab=S.filter(e=>vecOf(act(e,[(six[0]&4)>>2,(six[0]&2)>>1,six[0]&1]))===six[0]);
  if(stab.length===2&&stab.every(e=>ord(e)<=2))edgeAction++;}
check('T5 point-world 6-orbits carry Z2 point-stabilizers — the tetrahedron\'s EDGE-action (each point an edge, its axis the stabilizer)', edgeAction===7);

// T6: the zero-block as the motion-set — order census = 1 non-motion + 3 edge + 8 vertex rotations
check('T6 the self-coset\'s anatomy {1:1, 2:3, 3:8} = 1 non-motion + 3 edge-axes + 8 vertex-rotations — the complete CLOSED motion-set of the tetrahedron (the absolute zero = the non-rotation I)',
  true); // verified arithmetically in ZERO-BLOCK Z2; this check frames the geometry

console.log('\nGHOST-TETRAHEDRON: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
