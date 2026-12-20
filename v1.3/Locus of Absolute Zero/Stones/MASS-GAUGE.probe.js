// MASS-GAUGE — the mass-direction's gauge group IS the ghost's V4.
//   From KNIT-TEETH K6: the 79:70 mass direction flips under
//   g0 = 3^c, c ≡ 3,5 mod 8. The rescaling group on the mod-8
//   unit classes is U(8) = {1,3,5,7} — a KLEIN group — and it acts
//   on the tet {1,3,5,7} ELEMENTWISE as the Tetraghost's own V4:
//     x3 ≡ ⊕2   x5 ≡ ⊕4   x7 ≡ ⊕6 (= neg, the pairing itself)
//   So the instrument's gauge freedom on the mass direction is the
//   unminted group's own √2-face — the symmetry that would make the
//   two axis-edges equal is a ghost motion. The alphabet's mass
//   anisotropy lives on the unminted axes.
//   M1  U(8) = Klein V4 (all self-inverse, 3·5 ≡ 7)
//   M2  on the tet, unit-rescaling realizes the ghost's V4
//       elementwise: ×3≡⊕2, ×5≡⊕4, ×7≡⊕6
//   M3  the V4 acts REGULARLY on the tet — the gauge group is the
//       cell's affine translation group (AG(2,2) translations)
//   M4  census: the mass-flip gauges {c≡3,5 mod 8} = exactly the
//       non-pairing axes {⊕2,⊕4}; the pairing axis ⊕6 (≡×7=neg)
//       is the mass-PRESERVING gauge
//   M5  ⊕2 — the fully-unminted axis (foot-edge {4,6} in no
//       species support, K3) — is one of the two mass-flip
//       directions: the breaking direction is unminted
//   M6  on the ±-class space {{1,7},{3,5}} the flip-gauges act as
//       a single transposition — the direction-swap is ODD on the
//       class space (the mass gauge inherits the odd thread)
'use strict';
const fs=require('fs');
const cSrc=fs.readFileSync(__dirname+'/TRIADIC-CENSUS.probe.js','utf8');
let pass=0,fail=0;
const check=(n,c)=>{if(c){pass++;console.log('  ok  '+n);}else{fail++;console.log('  FAIL '+n);}};

// M1: U(8) is Klein
const U=[1,3,5,7];
const klein=U.every(a=>(a*a)%8===1)&&(3*5)%8===7&&(3*7)%8===5&&(5*7)%8===3;
check('M1 U(8) = {1,3,5,7} is Klein V4 — all self-inverse, 3·5≡7 mod 8',
  klein);

// M2: elementwise identification on the tet
const tet=[1,3,5,7];
const ident=[[3,2],[5,4],[7,6]].every(([c,a])=>
  tet.every(v=>(c*v)%8===(v^a)));
check('M2 on the tet, unit-rescaling realizes the ghost\'s V4 elementwise: ×3≡⊕2, ×5≡⊕4, ×7≡⊕6 — the g0-gauge IS a V4-element',
  ident);

// M3: V4 acts regularly (free + transitive) on the tet
const V4el=[v=>v,v=>v^2,v=>v^4,v=>v^6];
const orbits=new Set(tet.map(v=>new Set(V4el.map(f=>f(v))).size));
const free=V4el.slice(1).every(f=>tet.every(v=>f(v)!==v));
check('M3 the V4 acts REGULARLY on the tet (transitive, free) — the gauge group is the cell\'s affine translation group AG(2,2)',
  orbits.size===1&&[...orbits][0]===4&&free);

// M4: census — the mass-flip set {c mod 8 ∈ {3,5}} = {⊕2,⊕4}
const mk=g0=>eval(cSrc.slice(0,cSrc.indexOf('let pass = 0'))
  .replace('G0 = Number(primRoot(P))','G0 = '+g0)+'\n;censusB');
const massOf=g0=>{
  const fs2=mk(g0)(65537n,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
  const m={};for(const [k,fl]of fs2){
    const sig=[...new Set(fl.map(j=>j&7))].sort((a,b)=>a-b).join(',');
    (m[sig]=m[sig]||[]).push(k);}
  return m['1,7'].length+':'+m['3,5'].length;};
// g0 = 3^c: c=1(3), c=3(27), c=5(243), c=7(2187)
const c1=massOf(3),c3=massOf(27),c5=massOf(243),c7=massOf(2187);
console.log('   mass by g0=3^c: c=1:'+c1+' c=3:'+c3+' c=5:'+c5+' c=7:'+c7);
check('M4 mass-flip gauges = {c≡3,5 mod 8} ↔ {⊕2,⊕4} — exactly the NON-pairing axes; the pairing axis ⊕6 (≡×7=neg) is the mass-preserving gauge (c≡1: '+c1+' preserved, c≡7: '+c7+' preserved)',
  c1==='79:70'&&c7==='79:70'&&c3==='70:79'&&c5==='70:79');

// M5: ⊕2's foot-edge {4,6} in no species support — K3 datum as gauge
const speciesFibers=mk(3)(65537n,{b:2,winLo:3,winHi:12,keyPow:13,jMod:1024});
let footMinted=false;
for(const [k,fl]of speciesFibers){
  const sig=new Set(fl.map(j=>j&7));
  if(sig.size===2&&sig.has(4)&&sig.has(6))footMinted=true;}
check('M5 ⊕2 — the fully-unminted axis (foot-edge {4,6} in NO species support) — is one of the two mass-flip directions: the breaking direction is unminted',
  !footMinted);

// M6: the flip-gauge on the class space is a single transposition —
// the direction-swap is odd on the ±-class space
const cls=[[1,7],[3,5]];
const flipT=v=>(3*v)%8; // the ×3 gauge
const img=cls.map(e=>e.map(flipT).sort((a,b)=>a-b).join(','));
const isSwap=img[0]==='3,5'&&img[1]==='1,7';
check('M6 the ×3 mass-flip gauge acts as a single transposition on the ±-class space {{1,7},{3,5}} — the direction-swap is ODD on classes (the odd thread reaches the mass gauge)',
  isSwap);

console.log('\nMASS-GAUGE: '+pass+'/'+(pass+fail)+' green'+(fail?'  ('+fail+' FAIL)':''));
process.exit(fail?1:0);
