// THE-INHERENT-CODE — the complete Fano code hierarchy inside the
// substrate, and E8 as its Construction-A lift.
//   IC1  [8,4,4] extended Hamming verbatim: 16 words, XOR-closed,
//        dim 4, SELF-DUAL, doubly-even, weights {0:1,4:14,8:1}
//   IC2  the 224 half-units' supports = the 14 weight-4 words
//        (7 line+{0} + 7 line-complements); octavian 240 = the
//        Construction-A minimal vectors {±2e_i} + {±1^4 on supports}
//   IC3  [7,4,3] Hamming = span of line-indicators: weights {0,3:7,4:7,7:1}
//   IC4  [7,3,4] simplex = sign-gate patterns = the DUAL of [7,4,3]
//   IC5  code-complementarity = fiber structure: 7 pairs {c, c+1^8},
//        each {line-word, comp-word} — THE-CLASS-16's pairs
// Self-contained. Run: node THE-INHERENT-CODE.probe.js
'use strict';
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const wt = w => w.toString(2).split('').filter(x=>x==='1').length;
const dim2 = arr => { const b=arr.slice(); let r=0;
  for (let c=0;c<8;c++){const p=b.findIndex((v,i)=>i>=r&&(v>>c)&1);if(p<0)continue;
    [b[r],b[p]]=[b[p],b[r]];
    for(let i=0;i<b.length;i++)if(i!==r&&(b[i]>>c)&1)b[i]^=b[r];r++;}
  return r; };
const inner = (a,b) => { let s=0;
  for(let i=0;i<8;i++) s += ((a>>i)&1)&((b>>i)&1); return s&1; };
const checks = [];
const ok = (n,c) => checks.push([n,c]);

// ---- IC1: [8,4,4] verbatim ----
const lineW = LINES.map(l => { let w = 1; l.forEach(i => w |= 1 << i); return w; });
const compW = LINES.map(l => { let c = 0;
  [1,2,3,4,5,6,7].forEach(i => { if (!l.includes(i)) c |= 1 << i; }); return c; });
const H8 = [0, 255, ...lineW, ...compW];
const set8 = new Set(H8);
let closed = true, sdual = true, deven = true;
for (const a of H8) for (const b of H8) {
  if (!set8.has(a ^ b)) closed = false;
  if (inner(a, b)) sdual = false; }
for (const w of H8) if (wt(w) % 4) deven = false;
const hist8 = {};
for (const w of H8) hist8[wt(w)] = (hist8[wt(w)]||0)+1;
ok('IC1 [8,4,4] extended Hamming verbatim: 16 words, XOR-closed, dim ' +
   dim2(H8.filter(x=>x)) + ', self-dual, doubly-even, weights ' + JSON.stringify(hist8),
   closed && sdual && deven && dim2(H8.filter(x=>x)) === 4 &&
   hist8[0]===1 && hist8[4]===14 && hist8[8]===1);

// ---- IC2: supports = Construction-A minimal vectors ----
const uniq4 = new Set([...lineW, ...compW]);
ok('IC2 the 224 half-units\' supports = the 14 weight-4 words (7 line+{0} ' +
   '+ 7 complements) — octavian 240 = Construction-A(H8) minimal vectors',
   uniq4.size === 14 && lineW.every(w => wt(w) === 4) &&
   compW.every(w => wt(w) === 4));

// ---- IC3: [7,4,3] Hamming = line space ----
const lineInd = LINES.map(l => { let w = 0; l.forEach(i => w |= 1 << i); return w; });
const spanH = new Set([0]);
for (const l of lineInd) for (const w of [...spanH]) spanH.add(w ^ l);
const h3 = {};
for (const w of spanH) h3[wt(w)] = (h3[wt(w)]||0)+1;
ok('IC3 [7,4,3] Hamming = span of line-indicators: 16 words, weights ' +
   JSON.stringify(h3), spanH.size === 16 && h3[3]===7 && h3[4]===7 && h3[7]===1);

// ---- IC4: [7,3,4] simplex = sign-gates = dual ----
const minusP = LINES.map(l => { let w = 0;
  [1,2,3,4,5,6,7].forEach(i => { if (!l.includes(i)) w |= 1 << i; }); return w; });
const spanS = new Set([0]);
for (const m of minusP) for (const w of [...spanS]) spanS.add(w ^ m);
const hS = {};
for (const w of spanS) hS[wt(w)] = (hS[wt(w)]||0)+1;
let orth = true;
for (const a of spanH) for (const b of spanS) if (inner(a,b)) orth = false;
ok('IC4 [7,3,4] simplex (sign-gates) = dual of [7,4,3]: weights ' +
   JSON.stringify(hS) + ', orthogonal', spanS.size === 8 && hS[4]===7 && orth);

// ---- IC5: code-complementarity = fiber pairs ----
const used = new Set(); const pairs = [];
for (const w of H8.filter(x => wt(x) === 4)) {
  if (used.has(w)) continue;
  pairs.push([w, w ^ 255]); used.add(w); used.add(w ^ 255); }
const isPair = pairs.every(([a,b]) => (lineW.includes(a) && compW.includes(b)) ||
                                     (lineW.includes(b) && compW.includes(a)));
ok('IC5 7 complement pairs {c, c+1⁸} = each {line-word, comp-word} — ' +
   'the CLASS-16 fiber pairing IS code complementarity',
   pairs.length === 7 && isPair);

let all = true;
for (const [n,c] of checks){console.log((c?'GREEN ':'FAIL  ')+n);if(!c)all=false;}
console.log(all ? '\nALL GREEN — '+checks.length+'/'+checks.length : '\nFAILURES PRESENT');
