// ================================================================
// THE-SEMI-LINEAR-ASSOCIATOR — the rival's P is linear in one slot
// ---------------------------------------------------------------
// THE-RIVAL-CLASS showed the rival's associator is not trilinear
// (864 defects) and fails on exactly 72 frames — a structured
// support. This probe resolves the structure:
//
//   SA1: the octonion's associator is linear in ALL three slots
//        (0/2058 defects each) — the determinant, the unique
//        nonzero alternating trilinear form on F2^3
//   SA2: the rival's associator is linear in EXACTLY ONE slot —
//        the middle argument (0/2058); slots 1 and 3 carry
//        864 defects each
//   SA3: the exact factorization — P(a,b,c) = parity(b & J(a,c))
//        on all 512 triples, where J: Sym^2(F2^3) -> F2^3 is a
//        symmetric NONLINEAR map — a linear functional in b
//        evaluated at a quadratic outer map
//   SA4: the coset confinement — J(a,c) != 0 iff a,c lie in the
//        same coset of the hyperplane l(x)=x&1 (both odd, or
//        both in {2,4,6}); J(a,a)=0. Support = 18 outer pairs
//        x 4 valid b = 72 — the census explained exactly
//   SA5: the surviving symmetry — the flexible law: P(a,b,c)=
//        P(c,b,a) on 343/343 for the rival (swap13); swap12 and
//        swap23 fail (247/343); the octonion is fully symmetric
// ================================================================
const { basisMul } = require('../core/pitfold-compress');
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

const pairIdx = []; for (let i = 1; i <= 7; i++) for (let j = i + 1; j <= 7; j++) pairIdx.push([i, j]);
const build = s => { const sgn = [];
  for (let a = 0; a < 8; a++) { sgn[a] = []; for (let b = 0; b < 8; b++) sgn[a][b] = 0; }
  for (let a = 0; a < 8; a++) { sgn[0][a] = 1; sgn[a][0] = 1; }
  for (let a = 1; a < 8; a++) sgn[a][a] = -1;
  for (let b = 0; b < 21; b++) { const [i, j] = pairIdx[b];
    const v = (s >> b) & 1 ? -1 : 1; sgn[i][j] = v; sgn[j][i] = -v; }
  return sgn; };
let ts = 0; pairIdx.forEach(([i, j], b) => { if (basisMul(i, j, 8).sign === -1) ts |= (1 << b); });
const U = []; for (let i = 0; i < 8; i++) { U.push(i + 1); U.push(-(i + 1)); }
const uProd = (sgn, u, v) => { const a = Math.abs(u) - 1, b = Math.abs(v) - 1;
  return (u < 0 ? -1 : 1) * (v < 0 ? -1 : 1) * sgn[a][b] * ((a ^ b) + 1); };
const permOf = (sgn, a) => { const p = []; for (let i = 0; i < 8; i++) { p.push(uProd(sgn, a + 1, i + 1)); p.push(uProd(sgn, a + 1, -(i + 1))); } return p; };
const comp = (p, q) => U.map((_, k) => p[U.indexOf(q[k])]);
const mlt = sgn => { const gens = [1,2,3,4,5,6,7].map(a => permOf(sgn, a));
  const set = new Map(); const idp = U.slice(); set.set(idp.join(','), idp);
  let fr = gens.map(p => { set.set(p.join(','), p); return p; });
  while (fr.length) { const p = fr.pop();
    for (const g of gens) { const h = comp(p, g), k = h.join(',');
      if (!set.has(k)) { set.set(k, h); fr.push(h); } } }
  return set.size; };
const surv = [];
for (let s = 0; s < (1 << 21); s++) { const sgn = build(s); let ok = true;
  outer: for (let x = 1; x < 8 && ok; x++) for (let y = 1; y < 8; y++) {
    if (sgn[x][y] * sgn[x][x ^ y] !== -1) { ok = false; break outer; } }
  if (ok) surv.push(s); }
const riv = surv.find(s => mlt(build(s)) === 512);
const RS = build(riv), OS = build(ts);
const P = (sgn, a, b, c) => (a === 0 || b === 0 || c === 0) ? 0 :
  (uProd(sgn, uProd(sgn, a + 1, b + 1), c + 1) !== uProd(sgn, a + 1, uProd(sgn, b + 1, c + 1)) ? 1 : 0);

// ---- SA1 & SA2: per-slot linearity ----
const slotDef = (sgn, slot) => { let d = 0, t = 0;
  for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) {
    if (x === y || x === 0 || y === 0) continue;
    for (let u = 1; u < 8; u++) for (let v = 1; v < 8; v++) { t++;
      let A, B, C;
      if (slot === 0) { A = P(sgn, x^y, u, v); B = P(sgn, x, u, v); C = P(sgn, y, u, v); }
      if (slot === 1) { A = P(sgn, u, x^y, v); B = P(sgn, u, x, v); C = P(sgn, u, y, v); }
      if (slot === 2) { A = P(sgn, u, v, x^y); B = P(sgn, u, v, x); C = P(sgn, u, v, y); }
      if (A !== (B ^ C)) d++; } }
  return [d, t]; };
const oD = [0,1,2].map(s => slotDef(OS, s)), rD = [0,1,2].map(s => slotDef(RS, s));
check('SA1 octonion fully trilinear', oD.every(([d]) => d === 0),
  `octonion slot defects: ${oD.map(x=>x[0]).join(',')} / ${oD[0][1]}`);
check('SA2 rival linear in slot 2 only',
  rD[0][0] === 864 && rD[1][0] === 0 && rD[2][0] === 864,
  `rival slot defects: ${rD.map(x=>x[0]).join(',')} / ${rD[0][1]} — one linear slot`);

// ---- SA3: the exact factorization ----
const par = x => { let p = 0; while (x) { p ^= x & 1; x >>= 1; } return p; };
const J = {};
for (let a = 0; a < 8; a++) for (let c = 0; c < 8; c++) {
  let j = 0; for (let k = 0; k < 3; k++) if (P(RS, a, 1 << k, c)) j |= (1 << k);
  J[a + ',' + c] = j; }
let recon = 0;
for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) for (let c = 0; c < 8; c++)
  if (P(RS, a, b, c) === par(b & J[a + ',' + c])) recon++;
let symJ = true, linJok = 0, tJ = 0;
for (let a = 0; a < 8; a++) for (let c = 0; c < 8; c++) if (J[a+','+c] !== J[c+','+a]) symJ = false;
for (let a1 = 0; a1 < 8; a1++) for (let a2 = 0; a2 < 8; a2++) for (let c = 0; c < 8; c++) {
  tJ++; if (J[(a1^a2)+','+c] === (J[a1+','+c] ^ J[a2+','+c])) linJok++; }
check('SA3 factorization', recon === 512 && symJ && linJok < tJ,
  `P = parity(b & J(a,c)) on ${recon}/512; J symmetric, nonlinear (${linJok}/${tJ})`);

// ---- SA4: coset confinement + the count law ----
const L = [0, 2, 4, 6];                          // ker(l), l(x) = x&1
const sameCoset = (a, c) => (a & 1) === (c & 1);
let confined = true, diagZero = true, nz = 0;
for (let a = 1; a < 8; a++) for (let c = 1; c < 8; c++) {
  if (J[a+','+c] !== 0) { nz++;
    if (!sameCoset(a, c) || a === c) confined = false; }
  if (a === c && J[a+','+c] !== 0) diagZero = false; }
let fails = 0;
for (let a = 1; a < 8; a++) for (let b = 1; b < 8; b++) for (let c = 1; c < 8; c++)
  fails += P(RS, a, b, c);
check('SA4 coset confinement', confined && diagZero && nz === 18 && fails === 72,
  `J != 0 on exactly ${nz} outer pairs (same-coset off-diagonal only); ` +
  `support 18 x 4 = ${fails} failures — the census explained`);

// ---- SA5: surviving symmetry ----
const symOf = sgn => { let s12=0,s23=0,s13=0,tn=0;
  for (let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++){tn++;
    if(P(sgn,a,b,c)===P(sgn,b,a,c))s12++;
    if(P(sgn,a,b,c)===P(sgn,a,c,b))s23++;
    if(P(sgn,a,b,c)===P(sgn,c,b,a))s13++;}
  return [s12,s23,s13,tn]; };
const sO = symOf(OS), sR = symOf(RS);
check('SA5 flexible survives',
  sO[0]===343 && sO[1]===343 && sO[2]===343 &&
  sR[0]===247 && sR[1]===247 && sR[2]===343,
  `octonion fully symmetric (${sO.slice(0,3)}); rival keeps only swap13 ` +
  `(${sR.slice(0,3)}) — the flexible identity`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
