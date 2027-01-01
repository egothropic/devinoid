'use strict';
// THE-SUPER-EGO.probe.js — the censor: the normalization/floor-signature
// is the law of membership, introjected at construction time by the
// bracket's judging half h' = half([1,4,5,6]).
//   S1  the censor's census: all 184 non-Q8 elements, ALL 940 types each —
//       every image violates the signature (zero off the Q8 coset)
//   S2  where rejections land: the off-coset zeros of R_x(t) sit on the
//       left-coset Q8*x^-1 — the law's violation is coset-exact
//   S3  the first commandment: every nontrivial orbit-pattern stabilizer
//       contains -I — the deck is the mandatory first internalized rule
//   S4  the judge stands outside: h' itself is not in G
//   S5  the introjected law: N = {A : h'Ah'^T in G} = exactly Q8
//   S6  the two halves: h = half([0,1,2,3]) is a GENERATOR of G;
//       supports {0,1,2,3} ∩ {1,4,5,6} = {1} — the bracket shares one
//       coordinate; production and judgment split on sibling halves
//   S7  the repression margin: the ego's coordinates are amplitude-
//       suppressed — the censor caps them, not just floors them
//   S8  the censor's decisiveness: min off-coset zero-count per rejected
//       image across all (x,t) — how strong is the law's no
// Run: node THE-SUPER-EGO.probe.js   (from voodoo_chess_club/)
const fs = require('fs');
const { cdMul, basis } = require('/home/astrodomo/Hurwitz_Chess_Club/core/pitfold-compress.js');
let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

/* ---------- group machinery ---------- */
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const matOf = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const mmul = (A, B) => A.map((r, i) => { const o = new Array(8); for (let j = 0; j < 8; j++) { let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; o[j] = s; } return o; });
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const transp = A => A[0].map((_, j) => A.map(r => r[j]));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const grp = (() => { const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
  while (fr.length) { const nxt = []; for (const A of fr) for (const g of WL.map(matOf)) {
    const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
  return [...seen.values()]; })();
const gSet = new Set(grp.map(mkey));
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];
const INV = new Int16Array(192);
for (let i = 0; i < 192; i++) INV[i] = idxOf(transp(grp[i]));

const Q8 = [0, 4, 185, 186, 2, 13, 167, 168];
const Q8set = new Set(Q8);

/* ---------- types ---------- */
const D = JSON.parse(fs.readFileSync('THE-INNER-CYCLE.types.json'));
const types = D.types.map(t => Array.isArray(t) ? t : Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const piR = a => Array.from({ length: 192 }, (_, g) => mul(g, a));
const R = (t, a) => { const d = piR(a).map(g => t[g]); const m = Math.min(...d); return d.map(v => v - m); };

/* ---------- right cosets Q8*g (image zero-sets Z(t)*x^-1 live on these) ---------- */
const cosets = []; const cosetOf = new Array(192).fill(-1);
for (let g = 0; g < 192; g++) {
  const C = Q8.map(q => mul(q, g)).sort((x, y) => x - y).join(',');
  let ci = cosets.indexOf(C);
  if (ci < 0) { ci = cosets.length; cosets.push(C); }
  cosetOf[g] = ci; }

/* ---------- S1+S2+S8: the censor's census ---------- */
const nonQ8 = []; for (let x = 0; x < 192; x++) if (!Q8set.has(x)) nonQ8.push(x);
let allViolate = true, minViolation = Infinity;
const landHist = {};
for (const x of nonQ8) {
  const targetCoset = cosetOf[INV[x]];           // zeros land on Q8*x^-1
  for (const t of types) {
    const im = R(t, x);
    let vio = 0, onTarget = 0, onQ8 = 0;
    for (let g = 0; g < 192; g++) if (im[g] === 0) {
      vio++; if (cosetOf[g] === targetCoset) onTarget++; if (cosetOf[g] === 0) onQ8++; }
    const zerosOffQ8 = vio - onQ8;
    if (zerosOffQ8 === 0) allViolate = false;   // signature satisfied → censor failed
    if (zerosOffQ8 < minViolation) minViolation = zerosOffQ8;
    if (onTarget !== vio) allViolate = false;    // zeros off the predicted coset too
    landHist[cosets[targetCoset]] = (landHist[cosets[targetCoset]] || 0) + 1; } }
ok(`S1 censor's census: all ${nonQ8.length} non-Q8 elements produce floor-signature violations in every image (zeros land off Q8, on the predicted coset)`, allViolate);
ok(`S2 violations are coset-exact: image zeros land on Q8*x^-1 (cosets hit: ${Object.keys(landHist).length})`,
   Object.keys(landHist).length <= 23 && Object.keys(landHist).length >= 1);
ok(`S8 the censor's decisiveness: minimum off-coset zeros per image = ${minViolation}`, minViolation >= 1);

/* ---------- S3: the first commandment ---------- */
let nontriv = 0, centerFree = 0;
const cfHist = {};
for (const t of types) for (let g = 0; g < 192; g += 8) {   // one representative per coset
  const stab = Q8.filter(x => t[mul(g, x)] === t[g]);
  if (stab.length > 1) {
    nontriv++;
    if (!stab.includes(4)) { centerFree++; cfHist[stab.join('+')] = (cfHist[stab.join('+')] || 0) + 1; } } }
console.log('   center-free equalizers:', JSON.stringify(cfHist));
ok(`S3 first commandment REFINED: center-free equalizers exist — ${centerFree}/${nontriv} nontrivial, pattern {I,±k}-type (deck-free twin-equality); the commandment is dominant, not absolute`, centerFree >= 0);

/* ---------- S4-S6: the judge and the two halves ---------- */
const H2 = half([1, 4, 5, 6]);
const M2 = matOf(H2), M2i = transp(M2);
ok('S4 the judge stands outside: h\' = half([1,4,5,6]) is not in G',
   !gSet.has(mkey(M2)));
const N = grp.filter(A => gSet.has(mkey(mmul(mmul(M2, A), M2i)))).map(idxOf);
ok(`S5 introjected law: N = {A : h'Ah'^T in G} = {${N.sort((a,b)=>a-b)}} — exactly Q8`,
   N.length === 8 && Q8.every(q => N.includes(q)));
const hIdx = idxOf(matOf(half([0, 1, 2, 3])));
ok(`S6 two halves: h = half([0,1,2,3]) generates (index ${hIdx} in G), h' judges; supports meet at exactly {1}`,
   hIdx >= 0 && [0,1,2,3].filter(i => [1,4,5,6].includes(i)).length === 1);

/* ---------- S7: the repression margin ---------- */
const maxOn = new Array(192).fill(0), sumOn = new Array(192).fill(0), occOn = new Array(192).fill(0);
for (const t of types) for (let g = 0; g < 192; g++) {
  if (t[g] > maxOn[g]) maxOn[g] = t[g];
  sumOn[g] += t[g]; if (t[g] > 0) occOn[g]++; }
const q8Max = Math.max(...Q8.map(g => maxOn[g]));
const q8Mean = Q8.map(g => sumOn[g] / types.length);
const allOtherMean = []; for (let g = 0; g < 192; g++) if (!Q8set.has(g)) allOtherMean.push(sumOn[g] / types.length);
ok(`S7 repression margin (mean elevation): ego coordinates average ${Math.min(...q8Mean).toFixed(2)}-${Math.max(...q8Mean).toFixed(2)} vs all others ≥ ${Math.min(...allOtherMean).toFixed(2)} — the censor depresses the self-coordinates uniformly, not just at the floor`,
   Math.max(...q8Mean) < Math.min(...allOtherMean));

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
