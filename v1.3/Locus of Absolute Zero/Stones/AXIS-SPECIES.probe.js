// AXIS-SPECIES — the open edges of CRYSTAL-TEETH.
//   A1  the cell-K7 adjacency is 7-colored by points: each point's
//       color class = the triangle on its 3 lines; the 7 triangles
//       partition all 21 edges — an STS(7) ON THE CELLS (Fano
//       structure reproduces at the cell level)
//   A2  the cell-level Fano: each cell sits in exactly 3 triangles
//       (its line's points); cells-as-points + triangles-as-lines =
//       a second Fano plane = the point-world as edge-coloring
//   A3  the species' ±-classes ARE crystal edges: {1,7},{2,6},{3,5}
//       + vertex {4} + zero {0} — every species confined to ONE
//       class (each species denominated on one crystal object)
//   A4  the two heavy classes {1,7} (79sp) and {3,5} (70sp) are
//       OPPOSITE EDGES of tet{2,4,6}={1,3,5,7} — ONE edge-axis
//       piercing at 6: 149/156 species live on a single axis
//   A5  the world-split cuts the axis: {1,7} on the complete side
//       (84), {3,5}+{4}+{2,6} on the incomplete (72) — the 7+6
//       asymmetry cuts through ONE edge-axis, not between cells
//   A6  the species matching vs throne-pairings: {1,7},{3,5} are
//       ⊕6-pairs (V4(P6) orbits); {2,6} is a ⊕4-pair (V4(P4)) —
//       the arithmetic matching coincides with V4(P6) on 2/3 pairs
//   A7  negation = carry-composed flip: neg(v) = F(v)+1 (arithmetic
//       +1, not XOR) — the ±-pairing is carry-denominated (why it's
//       invisible to the register-linear thrones)
'use strict';
const LINES=[[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const PTS=[1,2,3,4,5,6,7];
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};
const tets=LINES.map(l=>PTS.filter(p=>!l.includes(p)));
const edgesOf=t=>{const e=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)e.push([t[i],t[j]].sort((a,b)=>a-b).join(','));return e;};
const tetEdges=tets.map(edgesOf);

// A1: color classes
const colCount={};
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
  const e=tetEdges[i].find(e=>tetEdges[j].includes(e));
  const [a,b]=e.split(',').map(Number);(colCount[a^b]=colCount[a^b]||[]).push([i,j].join('-'));}
let a1=Object.keys(colCount).length===7;
for(const s in colCount){
  const thrS=LINES.map((l,i)=>l.includes(+s)?i:-1).filter(i=>i>=0);
  const pairs=[];for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)pairs.push(thrS[a]+'-'+thrS[b]);
  if(colCount[s].sort().join('|')!==pairs.sort().join('|'))a1=false;}
check('A1 cell-K7 adjacency is 7-colored by points; each color class = the triangle on the 3 lines through s — all 21 edges covered exactly once (STS(7) on cells)',
  a1&&Object.values(colCount).every(c=>c.length===3));

// A2: each cell in exactly 3 triangles; any cell-pair in exactly 1
let a2=true;
for(let i=0;i<7;i++){
  const tris=Object.keys(colCount).filter(s=>colCount[s].some(p=>p.split('-').includes(''+i)));
  if(tris.length!==3)a2=false;}
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
  const n=Object.keys(colCount).filter(s=>colCount[s].includes(i+'-'+j)).length;
  if(n!==1)a2=false;}
check('A2 cell-level Fano: each cell in exactly 3 triangles (its line\'s points); each cell-pair in exactly 1 — cells+triangles = a second Fano plane',
  a2);

// A3/A4/A5: species census
const cSrc=require('fs').readFileSync(__dirname+'/TRIADIC-CENSUS.probe.js','utf8');
const censusB=eval(cSrc.slice(0,cSrc.indexOf('let pass = 0'))+'\n;censusB');
const fibers=censusB(65537n,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
const bySig={};
for(const [k,fl]of fibers){
  const sig=[...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(',');
  (bySig[sig]=bySig[sig]||[]).push(k);}
const sigs=Object.keys(bySig).sort();
check('A3 species confined to single ±-classes; the five sigs = 3 edges {1,7},{2,6},{3,5} + vertex {4} + zero {0}',
  sigs.join('|')==='0|1,7|2,6|3,5|4');

const t246=tets[3]; // {1,3,5,7}
const opposite=(a,b,c,d)=>(a^b)===(c^d);
check('A4 {1,7} and {3,5} are OPPOSITE EDGES of tet{2,4,6}={1,3,5,7} — one edge-axis piercing at 6; '+ (bySig['1,7'].length+bySig['3,5'].length) +'/156 species on that single axis',
  t246.join(',')==='1,3,5,7'&&opposite(1,7,3,5)&&(1^7)===6
  &&(bySig['1,7'].length+bySig['3,5'].length)===149);

const complete=bySig['0'].length+bySig['1,7'].length;
const incomplete=bySig['3,5'].length+bySig['4'].length+bySig['2,6'].length;
check('A5 the 7+6 split cuts through the ONE axis: {1,7} complete-side ('+complete+'), {3,5}+{4}+{2,6} incomplete ('+incomplete+') — the asymmetry is intra-axis',
  complete===84&&incomplete===72);

// A6: matching vs V4 pairings
const xorPairs=p=>{const pr=[],seen=new Set();
  for(let v=1;v<8;v++)if(!seen.has(v)){pr.push([v,v^p].sort((x,y)=>x-y).join(','));seen.add(v);seen.add(v^p);}return pr;};
const p6=xorPairs(6),p4=xorPairs(4);
check('A6 {1,7},{3,5} are ⊕6-pairs (V4(P6) orbits); {2,6} is a ⊕4-pair (V4(P4)) — species matching = V4(P6)-pairing on 2/3, swapping {2,4} for {2,6}',
  p6.includes('1,7')&&p6.includes('3,5')&&p4.includes('2,6')&&p6.includes('2,4'));

// A7: negation = F(v)+1 — carry-composed antipodal flip (arithmetic)
const F=v=>v^7; // antipodal XOR-complement... check: F(v)=7-v for v in 0..7? XOR-7 flips all 3 bits = 7-v. yes.
let a7=true;
for(let v=0;v<8;v++)if(((8-v)&7)!==v&&v!==0){} // neg on {1..7}: 8-v
const neg=v=>(8-v)%8;
for(let v=0;v<8;v++)if(neg(v)!==(F(v)+1)%8)a7=false;
check('A7 negation = carry-composed flip: neg(v) = F(v)+1 (arithmetic +1 — the carry, not XOR) — the species pairing is carry-denominated, hence invisible to register-linear thrones',
  a7&&neg(1)===7&&neg(2)===6&&neg(4)===4);

console.log('\nAXIS-SPECIES: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
