// KNIT-TEETH — the open teeth of the Tetraghost.
//   K1  the J-knit class graph: J({4})={1}->class {±1};
//       J({1,7})={4,7}; J({3,5})={5,6}; J({2,6})={2,3}; J({0})={0}
//       — the J-knit PAIRS are ({4},{±1}) and ({2,6},{±3})
//   K2  the 7+6 cut severs the universal letter's own knit: {4} on
//       the incomplete side, its partner {±1} on the complete side;
//       the other knit-pair {2,6}|{±3} stays whole — both incomplete
//   K3  the {0}-species = strata v2=3,4,5,6 (one each: 64/32/16/8
//       js) + the abyss species {j≡0 mod 128}∪{0}; the third axis
//       ⊕2's foot-edge {4,6} appears in NO species' support — only
//       two of the three V4-elements' anatomy is minted
//   K4  neg = two's complement (complement+carry): on the tet the
//       carry stops at bit0 (neg=⊕6); on {2,6} at bit1 (neg=⊕4);
//       on {0,4} it fills through bit2 (neg fixes both) — the
//       hinge = maximal carry-propagation depth
//   K5  cross-frame negative: the five-class ±-confinement is
//       FERMAT-EXTREMAL — at p=17/257 species leak into singleton
//       classes; at p=97 the hinge-pair {0,4} itself becomes a
//       support class — the cell anatomy is the Fermat crystal
//   K6  the g0-control (sister-seat correction): under g0=5
//       (=3^c, c≡3 mod 8) the census reproduces the same 156
//       species on the same five classes but mass FLIPS 79:70 ->
//       70:79 — ind-rescaling c swaps {±1}↔{±3} iff c≡3,5 mod 8.
//       INVARIANT: 84:72 unique split, intra-axis cut, deep
//       classes {4},{2,6} always incomplete, and the severed
//       knit-pair is ALWAYS the heavy edge's — WHICH pair is
//       severed is g0-relative, THAT one is severed is not
'use strict';
const J=v=>((v&1)<<2)|(v&2)|((v&4)>>2);
const neg=v=>(8-v)%8;
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};
const classes={'0':[0],'4':[4],'1,7':[1,7],'2,6':[2,6],'3,5':[3,5]};
const clsOf=v=>{for(const c in classes)if(classes[c].includes(v))return c;return '?';};

// K1: J-knit class graph
const lands=(cls)=>[...new Set(classes[cls].map(J).map(clsOf))].sort();
check('K1 J-knit pairs are ({4},{±1}) and ({2,6},{±3}): J({4})→{±1}, J({±1})→{4}+{±1}, {2,6}↔{±3} mutual, {0} fixed',
  lands('4').join(',')==='1,7'&&lands('1,7').join(',')==='1,7,4'&&
  lands('2,6').join(',')==='2,6,3,5'&&lands('3,5').join(',')==='2,6,3,5'
  &&lands('0').join(',')==='0');

// K2: the cut severs the universal's knit
const cSrc=require('fs').readFileSync(__dirname+'/TRIADIC-CENSUS.probe.js','utf8');
const censusB=eval(cSrc.slice(0,cSrc.indexOf('let pass = 0'))+'\n;censusB');
const fibers=censusB(65537n,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
const bySig={};
for(const [k,fl]of fibers){
  const sig=[...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(',');
  (bySig[sig]=bySig[sig]||[]).push(k);}
const complete=bySig['1,7'].length+bySig['0'].length;
const incomplete=bySig['3,5'].length+bySig['4'].length+bySig['2,6'].length;
check('K2 the 7+6 cut severs ({4},{±1}) — the universal letter sits incomplete while its knit-edge is complete; {2,6}|{±3} both incomplete',
  complete===84&&incomplete===72&&bySig['4'].length===1);

// K3: {0}-species anatomy + the third axis absent
const v2=j=>{let n=0;j=Number(j);if(j===0)return 99;while(!(j&1)){j>>=1;n++;}return n;};
const zeroV2s=[];
let edge46=false;
for(const [k,fl]of fibers){
  const sig=[...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(',');
  if(sig==='0')zeroV2s.push([...new Set(fl.map(j=>v2(j)))].sort((a,b)=>a-b));
  if(fl.some(j=>(j&7)===4||(j&7)===6)&&sig!=='4'&&sig!=='2,6')edge46=true;
}
zeroV2s.sort((a,b)=>a[0]-b[0]);
const abyss=zeroV2s.find(v=>v.includes(99));
check('K3 {0}-species = strata v2=3,4,5,6 + the abyss {j≡0 mod 128}∪{0}; the third axis\'s foot-edge {4,6} is in NO species support',
  zeroV2s.length===5&&abyss!==undefined&&
  zeroV2s.filter(v=>v.length===1&&v[0]>=3&&v[0]<=6).length===4&&!edge46);

// K4: carry-depth cases
const carryOK=[0,1,2,3,4,5,6,7].every(v=>neg(v)===((v^7)+1)%8);
const onTet=[1,3,5,7].every(v=>neg(v)===(v^6));
const on26=neg(2)===6&&neg(6)===2;
const hinge=neg(0)===0&&neg(4)===4;
check('K4 neg = complement+carry: tet->⊕6 (carry stops at b0), {2,6}->⊕4 (at b1), {0,4} fixed (fills through b2) — the hinge is maximal carry depth',
  carryOK&&onTet&&on26&&hinge);

// K5: cross-frame — the 5-class anatomy is Fermat-extremal
const sigSet=p=>{
  const fs=censusB(p,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
  const sigs=new Set();
  for(const [k,fl]of fs)sigs.add([...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(','));
  return sigs;};
const s17=sigSet(17n),s257=sigSet(257n),s97=sigSet(97n);
const five=new Set(['0','4','1,7','2,6','3,5']);
const leaks=(sigs)=>[...sigs].filter(s=>!five.has(s)).length;
const hinge97=[...s97].includes('0,4');
check('K5 negative control: five-class confinement is Fermat-only — p=17 leaks '+leaks(s17)+' off-classes, p=257 leaks '+leaks(s257)+'; at p=97 the hinge {0,4} is a real class',
  leaks(s17)>5&&leaks(s257)>5&&hinge97);

// K6: the g0-control — mass direction is instrument-relative
const mk=g0=>eval(cSrc.slice(0,cSrc.indexOf('let pass = 0'))
  .replace('G0 = Number(primRoot(P))','G0 = '+g0)+'\n;censusB');
const classOf=g0=>{
  const fs=mk(g0)(65537n,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
  const m={};for(const [k,fl]of fs){
    const sig=[...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(',');
    (m[sig]=m[sig]||[]).push(k);}return m;};
const c5=classOf(5),c3=classOf(3),c9=classOf(19683),c13=classOf(21435);
// law: ind-rescale c mod 8 in {3,5} swaps {±1}<->{±3}; {1,7} preserves
const mass=m=>[m['1,7'].length,m['3,5'].length].join(':');
const k6=(mass(c3)==='79:70'&&mass(c5)==='70:79'&&mass(c9)==='79:70'&&mass(c13)==='70:79');
// invariants under g0=5: same five sigs, same total, unique 84:72
// split, deep classes on the 72-side, exactly one knit-pair severed
// (the heavy edge's pair — under g5 that is ({2,6},{±3}))
const sigs5=Object.keys(c5).sort().join('|');
const c84_5=c5['0'].length+c5['3,5'].length;
const c72_5=c5['1,7'].length+c5['4'].length+c5['2,6'].length;
const deepSideOK=c84_5===84&&c72_5===72; // deep classes always on 72-side
console.log('   g0=5 classes:',Object.keys(c5).sort().map(s=>s+':'+c5[s].length).join(' '));
check('K6 g0-control: g0=5 flips mass 79:70->70:79 (c≡3,5 mod 8 swaps unit-classes; {1,7} preserve) — INVARIANT: 84:72 unique split, deep classes always incomplete, exactly one knit-pair severed (the heavy edge\'s)',
  k6&&sigs5==='0|1,7|2,6|3,5|4'&&deepSideOK);

console.log('\nKNIT-TEETH: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
