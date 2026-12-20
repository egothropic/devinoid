// ODD-SECTOR — can "the odd unmint shape" be made into an operator?
//   The kaon-seat claim needs "CP-odd" to be a MEASURED property,
//   not an exclusion label. Candidates for the parity operator:
//     (a) permutation sign of group actions (cosets, register, poset)
//     (b) the fixed-locus pattern f(t,H) = |{gH : g^-1 t g in H}|
//     (c) the alphabet's own ±-involution neg on the register
//   O1  GL(3,2)=PSL(2,7) is SIMPLE -> no sign character: every group
//       element acts EVENLY on the 8-register and the 7-point Fano
//   O2  on every A4 coset space: every involution fixes exactly 2
//       cosets and acts evenly — parity on cosets is FLAT, cannot
//       distinguish the ghost's space
//   O3  BUT neg (the alphabet's own ±-involution) on the 8-register
//       is ODD (3 transpositions) — provably unmintable by O1:
//       oddness is outside the group by THEOREM, not by exclusion
//   O4  neg = (2 6) o tv6: the alphabet's pairing = the ghost's
//       transvection PLUS ONE carry-transposition on the hinge-edge
//       {2,6} — the odd element IS the carry on the v2=1 letter's edge
//   O5  tv6 (neg's linear part) is an element of A4(L{2,4,6}) — the
//       odd pairing's group-shadow sits inside the Tetraghost
//   O6  THE SIGN OPERATOR, FOUND: every A4's own involutions fix
//       exactly {self + hot} on its quotient — the fixed locus is
//       the NORMALIZER N(A4) = S4 (order 24 = self ∪ hot). The hot
//       coset's census {2:6,4:6} IS S4\A4 — the ODD permutations.
//       The natural sign operator exists (N/H = Z2 — a real
//       character) — and under it the UNMINTED self-coset is the
//       EVEN kernel. The odd sector is minted; the even sector is
//       missing. "CP-odd by exclusion" measured: WRONG SIGN.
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
const labels=A4s.map((S,i)=>label(V4s[i]));
const inv=A=>{for(const B of G)if(key(mul(A,B))==='100010001')return B;};
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

const permSign=(n,f)=>{const seen=new Array(n).fill(false);let parity=1;
  for(let s=0;s<n;s++){if(seen[s])continue;let len=0,x=s;
    while(!seen[x]){seen[x]=true;x=f(x);len++;}
    if(len%2===0)parity=-parity;}
  return parity;};

// O1: every group element is EVEN on the register (8 pts) and on Fano (7 pts)
let allEven8=true,allEven7=true;
for(const g of G){
  if(permSign(8,v=>vecOf(act(g,vOf(v))))===-1)allEven8=false;
  if(permSign(7,i=>vecOf(act(g,vOf(i+1)))-1)===-1)allEven7=false;}
check('O1 every GL(3,2) element acts EVENLY on the 8-register and the 7-point Fano — the simple group has no sign character (oddness is unmintable by theorem)',
  allEven8&&allEven7);

// cosets: for each A4, partition G into 14 left cosets
const cosetsOf=H=>{const seen=new Set(),cs=[];
  for(const g of G){const k=key(g);if(seen.has(k))continue;
    const cos=H.map(h=>key(mul(g,h)));cos.forEach(c=>seen.add(c));cs.push(cos);}
  return cs;};
const cosetIndexOf=(cs,g)=>cs.findIndex(c=>c.includes(key(g)));
const COS=A4s.map(cosetsOf);

// O2: sign of L_t on every coset space — involutions only (the
// odd-carrying order); fixed-point counts
const involutions=G.filter(g=>ord(g)===2);
let flatSign=true;const fixedCounts=new Set();
for(let hi=0;hi<14;hi++){const cs=COS[hi];
  for(const t of involutions){
    const L=cs.map(c=>cosetIndexOf(cs,mul(t,gByKey.get(c[0]))));
    let f=0;for(let i=0;i<14;i++)if(L[i]===i)f++;
    fixedCounts.add(f);
    if(permSign(14,i=>L[i])!==1)flatSign=false;}}
check('O2 every involution fixes exactly 2 cosets and acts EVENLY on all 14 coset spaces — coset-space parity is flat',
  flatSign&&fixedCounts.size===1&&fixedCounts.has(2));

// O3: neg on the 8-register — the alphabet's own pairing is ODD
const neg=v=>(8-v)&7;
const swaps=[],fixs=[];
{const seen=new Set();for(let v=0;v<8;v++)
  if(!seen.has(v)){seen.add(v);seen.add(neg(v));
    if(neg(v)===v)fixs.push(v);else swaps.push([v,neg(v)]);}}
check('O3 neg on the register: sign = -1 — ODD (3 transpositions '+JSON.stringify(swaps)+', fixes {'+fixs.join(',')+'}) — the alphabet pairs oddly; oddness unmintable by O1',
  permSign(8,neg)===-1&&swaps.length===3);

// the ⊕6-transvection: fixes the even plane pointwise, moves the tet
const tv6=G.find(g=>ord(g)===2&&[1,2,3,4,5,6,7].every(p=>{
  const q=vecOf(act(g,vOf(p)));
  return [2,4,6].includes(p)?q===p:q===(p^6);}));
const tvAct=v=>vecOf(act(tv6,vOf(v)));

// O4: neg = (2 6) o tv6 — the oddness is ONE hinge transposition
const hinge=v=>v===2?6:v===6?2:v;
let decomp=true;for(let v=0;v<8;v++)if(hinge(tvAct(v))!==neg(v))decomp=false;
check('O4 neg = (2 6) o ⊕6-transvection exactly — the alphabet\'s pairing = the ghost\'s transvection + ONE carry-transposition on the hinge-edge {2,6} (the v2=1 letter\'s support)',
  decomp);

// O5: tv6 inside the Tetraghost's self-coset
const ghostIdx=labels.findIndex(l=>l.world==='L'&&l.line.join(',')==='2,4,6');
const ghost=A4s[ghostIdx];
check('O5 the ⊕6-transvection (neg\'s linear part) is an ELEMENT of A4(L{2,4,6}) — the odd pairing\'s group-shadow sits inside the Tetraghost',
  ghost.includes(tv6));

// O6: fixed-locus signature — for each A4, which cosets do its OWN
// V4 involutions fix on its own quotient? classify by census type
const typeOf=cos=>{const c={1:0,2:0,3:0,4:0,7:0};
  for(const k of cos)c[ord(gByKey.get(k))]++;
  if(c[1]===1&&c[2]===3&&c[3]===8)return 'self';
  if(c[2]===6&&c[4]===6)return 'hot';
  return 'uniform';};
const sigTable=A4s.map((H,hi)=>{const cs=COS[hi],types=cs.map(typeOf),sigs=[];
  for(const k of V4s[hi]){const t=gByKey.get(k);if(key(t)==='100010001')continue;
    const L=cs.map(c=>cosetIndexOf(cs,mul(t,gByKey.get(c[0]))));
    const fixed=[];for(let i=0;i<14;i++)if(L[i]===i)fixed.push(types[i]);
    sigs.push(fixed.sort().join('+'));}
  return {hi,lab:labels[hi],sigs:sigs.sort()};});
const ghostSig=sigTable[ghostIdx];
console.log('   signature table (own-V4 fixed coset types):');
for(const r of sigTable)
  console.log('     '+(r.hi===ghostIdx?'GHOST ':'     ')+
    (r.lab.world==='P'?'P'+r.lab.pt:'L{'+r.lab.line.join(',')+'}')+
    ' : '+r.sigs.join(' | '));
// every A4's own involutions fix 'self' (t in H) + one more; count
// how often the second is 'hot' vs 'uniform'
const ghostHot=ghostSig.sigs.filter(s=>s.includes('hot')).length;
const allHot=sigTable.every(r=>r.sigs.every(s=>s==='hot+self'));
// the sign operator: N(A4) = S4 = self ∪ hot; the hot coset IS the
// odd half S4\A4 ({2:6,4:6} = transpositions + 4-cycles); the self
// coset is the EVEN kernel — so under the natural sign, the
// unminted twelve is EVEN and the minted hot block is odd
let normOK=true;
for(let hi=0;hi<14;hi++){const H=A4s[hi],cs=COS[hi],types=cs.map(typeOf);
  const Hk=new Set(H.map(key));
  const N=G.filter(g=>{const gi=inv(g);
    return H.every(h=>Hk.has(key(mul(mul(g,h),gi))));});
  const Nk=new Set(N.map(key));
  const union=new Set([...cs[types.indexOf('self')],...cs[types.indexOf('hot')]]);
  const closed=N.every(a=>N.every(b=>Nk.has(key(mul(a,b)))));
  const cen={1:0,2:0,3:0,4:0,7:0};N.forEach(g=>cen[ord(g)]++);
  if(!(N.length===24&&union.size===24&&[...union].every(k=>Nk.has(k))
    &&closed&&cen[2]===9&&cen[4]===6))normOK=false;}
check('O6 THE SIGN OPERATOR: every A4\'s own involutions fix exactly {self+hot} = its NORMALIZER N(A4) = S4 (order 24, census {1:1,2:9,3:8,4:6}, closed); the hot coset is the ODD half S4\\A4 — under the natural sign the UNMINTED self-coset is EVEN, so "CP-odd by exclusion" measures WRONG SIGN',
  allHot&&normOK);

// O7: the oddness lives AT the dorsal stations — the complement
// x -> -x mod (2^k-1) on each skin ring is an odd permutation with
// a MERSENNE transposition count; the odd sign is born from the
// skin's own quotient (all-ones word folded to zero)
let o7=true;const o7rows=[];
for(let k=2;k<=13;k++){const M=(1<<k)-1;
  let fixed=0,swaps=0;const seen=new Set();
  for(let x=0;x<M;x++){if(seen.has(x))continue;
    const y=(-x%M+M)%M;seen.add(x);seen.add(y);
    if(y===x)fixed++;else swaps++;}
  o7rows.push('k='+k+' M='+M+' swaps='+swaps);
  if(!(fixed===1&&swaps===(1<<(k-1))-1&&swaps%2===1))o7=false;}
console.log('   station sign scan: '+o7rows.join(' ; '));
check('O7 the dorsal complement x->-x mod (2^k-1) has exactly 2^(k-1)-1 transpositions — a MERSENNE count — hence sign -1 at EVERY station k>=2 (oddness Mersenne-counted; born from the all-ones word folding to 0 mod 2^k-1)',
  o7);

console.log('\nODD-SECTOR: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
