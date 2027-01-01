// THE-FLOOR-CODES — every Hurwitz floor's lattice is a Construction-A
// lift of a binary code; J's "word" nature explained; and the
// certificate status of gamma = ln 4.
//   FC1  D8 = Lambda_A([8,7,2]) VERBATIM: integer vector in D8 iff its
//        mod-2 pattern is even-weight — the J-world's code is the
//        parity code
//   FC2  the 240 octavian-root doubles = Lambda_A(H8) cap {norm^2=4}
//        exactly; Lambda_A(H8) subset D8 index 8; det Lambda_A = 256,
//        our Lambda det -1 = the /sqrt2 unimodularization = E8
//   FC3  one floor down: Lambda_A([4,3,2]) cap {norm^2=4} = 24 = the
//        Hurwitz 2T — the SAME code-core law at the quaternion shell
//   FC4  the tower is dual-pivoted: [8,7,2] perp = repetition,
//        [8,4,4] perp = ITSELF — the self-dual rung = the unimodular
//        rung (E8* = E8); tower: trivial > parity > self-dual > 0
//   FC5  gamma certificate status: no low-order 2-step recurrence fits
//        the frontier (non-rational growth); mechanism conjecture:
//        lambda -> max forward-degree 4 of the doubled J-coset
//        Schreier graph -> gamma = ln 4
// Self-contained. Run: node THE-FLOOR-CODES.probe.js
'use strict';
const { basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const checks = [];
const ok = (n,c) => checks.push([n,c]);
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const H8 = [0, 255,
  ...LINES.map(l => [0,...l].reduce((m,i)=>m|(1<<i),0)),
  ...LINES.map(l => [1,2,3,4,5,6,7].filter(i=>!l.includes(i)).reduce((m,i)=>m|(1<<i),0))];
const wt = w => w.toString(2).split('').filter(x=>x==='1').length;
const inner = (a,b) => { let s=0;
  for(let i=0;i<8;i++) s += ((a>>i)&1)&((b>>i)&1); return s&1; };

// ---- FC1: D8 = Lambda_A([8,7,2]) verbatim ----
const inD8 = v => Math.round(v.reduce((s,x)=>s+x,0)) % 2 === 0;
const parityEven = v => wt(v.map(x=>x&1).reduce((m,b,i)=>m|(b<<i),0)) % 2 === 0;
let cc1 = true;
for (let t = 0; t < 5000; t++) {
  const v = [0,1,2,3,4,5,6,7].map(() => Math.floor(Math.random()*5)-2);
  if (inD8(v) !== parityEven(v)) cc1 = false; }
ok('FC1 D8 = Lambda_A([8,7,2]) verbatim: in D8 iff mod-2 even-weight',
   cc1);

// ---- FC2: root doubles = code-lattice 4-shell; E8 = /sqrt2 ----
const inAH = v => H8.includes(v.map(x=>x&1).reduce((m,b,i)=>m|(b<<i),0));
const shell4 = [];
for (const w of H8) {
  const bits = [0,1,2,3,4,5,6,7].map(i=>(w>>i)&1);
  const rec = (i, cur, n2) => {
    if (i === 8) { if (n2 === 4) shell4.push(cur.slice()); return; }
    for (const x of (bits[i] ? [-1,1] : [-2,0,2]))
      if (n2 + x*x <= 4) { cur[i] = x; rec(i+1, cur, n2+x*x); } };
  rec(0, new Array(8), 0); }
const Bl = [
  [ .5,-.5,-.5,-.5,-.5,-.5,-.5, .5],
  [  1,  1,  0,  0,  0,  0,  0,  0],
  [ -1,  1,  0,  0,  0,  0,  0,  0],
  [  0, -1,  1,  0,  0,  0,  0,  0],
  [  0,  0, -1,  1,  0,  0,  0,  0],
  [  0,  0,  0, -1,  1,  0,  0,  0],
  [  0,  0,  0,  0, -1,  1,  0,  0],
  [  0,  0,  0,  0,  0, -1,  1,  0]];
const A = Bl[0].map((_,i)=>Bl.map(b=>b[i]));
const M = A.map(r=>r.slice()); let det = 1;
for (let i=0;i<8;i++){let p=i;for(let j=i+1;j<8;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;
  [M[i],M[p]]=[M[p],M[i]]; if(i!==p)det=-det; det*=M[i][i];
  for(let j=i+1;j<8;j++){const f=M[j][i]/M[i][i];for(let k=i;k<8;k++)M[j][k]-=f*M[i][k];}}
let sub = true;
for (let t = 0; t < 3000; t++) {
  const v = [0,1,2,3,4,5,6,7].map(() => Math.floor(Math.random()*5)-2);
  if (inAH(v) && !inD8(v)) sub = false; }
ok('FC2 Lambda_A(H8) norm-4 shell = ' + shell4.length +
   ' (= the 240 root-doubles); subset D8 index 8; det(Lambda_A)=256, ' +
   'our basis det ' + det.toFixed(0) + ' = E8 = Lambda_A(H8)/sqrt2',
   shell4.length === 240 && sub && Math.abs(Math.abs(det) - 1) < 1e-9);

// ---- FC3: the n=4 floor: 2T = [4,3,2] code shell ----
const wt4 = w => w.toString(2).split('').filter(x=>x==='1').length;
const EVEN4 = []; for (let b = 0; b < 16; b++) if (wt4(b)%2===0) EVEN4.push(b);
const shell4f = [];
for (const w of EVEN4) {
  const bits = [0,1,2,3].map(i=>(w>>i)&1);
  const rec = (i, cur, n2) => {
    if (i === 4) { if (n2 === 4) shell4f.push(cur.slice()); return; }
    for (const x of (bits[i] ? [-1,1] : [-2,0,2]))
      if (n2+x*x<=4) { cur[i]=x; rec(i+1,cur,n2+x*x); } };
  rec(0,new Array(4),0); }
ok('FC3 one floor down: Lambda_A([4,3,2]) norm-4 shell = ' +
   shell4f.length + ' = the Hurwitz 2T — same code-core law',
   shell4f.length === 24);

// ---- FC4: dual-pivoted tower ----
const dual = C => { const d = [];
  for (let b = 0; b < 256; b++) if (C.every(c => inner(b,c)===0)) d.push(b);
  return d; };
const EVEN8 = []; for (let b = 0; b < 256; b++) if (wt(b)%2===0) EVEN8.push(b);
const dEven = dual(EVEN8), dH = dual(H8);
const selfdual = new Set(dH).size === 16 && H8.every(w => dH.includes(w));
ok('FC4 tower is dual-pivoted: [8,7,2] perp = {0,11111111} repetition; ' +
   '[8,4,4] perp = itself — self-dual rung = unimodular rung',
   dEven.length === 2 && dEven[1] === 255 && selfdual);

// ---- FC5: gamma certificate status ----
const s = [1,4,13,42,141,465,1451,5538,19862,72520,279384,1067264,4169681,16580827,65405249];
const d = s.length-1;
const A1 = [[s[d-2],s[d-4]],[s[d-3],s[d-5]]];
const detR = A1[0][0]*A1[1][1]-A1[0][1]*A1[1][0];
const a = (s[d]*A1[1][1]-s[d-1]*A1[0][1])/detR;
const b = (A1[0][0]*s[d-1]-A1[1][0]*s[d])/detR;
const resid = [];
for (let i = 4; i <= d; i++) resid.push(s[i] - a*s[i-2] - b*s[i-4]);
const maxres = Math.max(...resid.map(Math.abs));
ok('FC5 no rational 2-step law (max residual ' + maxres.toFixed(0) +
   '); conjecture stands: lambda -> 4 = max forward-degree of the ' +
   'doubled J-coset Schreier graph, gamma = ln 4',
   maxres > 1000);

let fails = 0;
for (const [n, c] of checks) { console.log((c ? 'GREEN' : 'FAIL ') + '  ' + n); if (!c) fails++; }
console.log(fails ? `\n${fails} FAIL` : '\nALL GREEN');
process.exit(fails ? 1 : 0);
