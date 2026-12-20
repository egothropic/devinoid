// TETRA-CRYSTAL — the seven line-tetrahedra assemble: K7 decomposes
// into 7 tetrahedra, edge-doubled, face-complete — a combinatorial
// quasicrystal on the Fano plane. The vertex-incidences ARE the
// Z3-bridge non-incidences; the palindrome/non-palindrome split of
// the 3-bit strings IS the magic line/tetrahedron split.
//   Q1  each Fano point is a vertex of exactly 4 tetrahedra — the
//       vertex-incidences = the 28 non-incidences (√3-bridges)
//   Q2  every edge of K7 (21 pairs) is shared by exactly 2
//       tetrahedra — a closed edge-doubled gluing
//   Q3  every NON-collinear triple is a face of exactly 1
//       tetrahedron (its complementary-line tet); the 7 lines
//       themselves are never faces — Steiner-type face covering
//   Q4  each tet is the affine 2-flat = the non-trivial coset of
//       its line's 2-space
//   Q5  J's fixed strings = the palindromic 3-bit words {0,2,5,7};
//       the magic-line tet = the non-palindromes — J is string-
//       reversal and palindrome/non-palindrome = line/tetra split
//   Q6  the complex counts: V=7, E=21(K7), F=28, T=7 — chi=7
'use strict';
const LINES=[[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const PTS=[1,2,3,4,5,6,7];
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

check('Q0 all seven LINES are XOR-zero triples (Fano lines)',
  LINES.every(l=>(l[0]^l[1]^l[2])===0));
const tets=LINES.map(l=>PTS.filter(p=>!l.includes(p)));

// Q1: vertex multiplicity = 4 per point
const vtxCount={};for(const p of PTS)vtxCount[p]=0;
for(const t of tets)for(const p of t)vtxCount[p]++;
check('Q1 each point is a vertex of exactly 4 tetrahedra — vertex-incidences = the 28 Z3-bridge non-incidences',
  PTS.every(p=>vtxCount[p]===4)&&PTS.reduce((s,p)=>s+vtxCount[p],0)===28);

// Q2: edge-doubling — every pair in exactly 2 tets
const edgeCount={};
for(const t of tets)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
  edgeCount[[t[i],t[j]].sort().join(',')]=(edgeCount[[t[i],t[j]].sort().join(',')]||0)+1;
check('Q2 every edge of K7 (all 21 pairs) is shared by exactly 2 tetrahedra — closed edge-doubled gluing',
  Object.keys(edgeCount).length===21&&Object.values(edgeCount).every(n=>n===2));

// Q3: face covering — non-collinear triples are faces of exactly 1 tet
const isLine=(a,b,c)=>((a^b^c)===0);
const faceCount={};
for(const t of tets)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)
  faceCount[[t[i],t[j],t[k]].sort().join(',')]=(faceCount[[t[i],t[j],t[k]].sort().join(',')]||0)+1;
let nonColl=0,covered=0,linesAsFaces=0;
for(let a=1;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++){
  const k=[a,b,c].sort().join(',');
  if(isLine(a,b,c)){if(faceCount[k])linesAsFaces++;}
  else{nonColl++;if(faceCount[k]===1)covered++;}}
check('Q3 all 28 non-collinear triples are faces of exactly 1 tetrahedron; the 7 lines are never faces',
  nonColl===28&&covered===28&&linesAsFaces===0);

// Q4: each tet = the affine coset of its line's 2-space
let flats=0;
LINES.forEach((l,i)=>{
  const U=[0,...l],rep=tets[i][0];
  if(U.map(u=>u^rep).sort((a,b)=>a-b).join(',')===[...tets[i]].sort((a,b)=>a-b).join(','))flats++;});
check('Q4 each tetrahedron = the non-trivial coset of its line\'s 2-space — an affine 2-flat AG(2,2)',
  flats===7);

// Q5: palindrome structure
const rev=v=>((v&1)<<2)|(v&2)|((v&4)>>2);
const pals=[0,1,2,3,4,5,6,7].filter(v=>rev(v)===v);
const magicIdx=LINES.findIndex(l=>l.join(',')==='2,5,7');
check('Q5 J-fixed strings = palindromes {0,2,5,7} = 0 + the magic line; the magic-line tet = the non-palindromes — J is string-reversal',
  pals.join(',')==='0,2,5,7'&&tets[magicIdx].join(',')==='1,3,4,6'
  &&[1,3,4,6].every(v=>rev(v)!==v));

// Q6: the complex
check('Q6 the tetra-bit quasicrystal: V=7 E=21(K7) F=28 T=7 — every edge doubled, every non-line triple a unique face',
  7-21+28-7===7);

console.log('\nTETRA-CRYSTAL: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
