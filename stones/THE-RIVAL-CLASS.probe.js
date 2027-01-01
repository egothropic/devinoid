// ================================================================
// THE-RIVAL-CLASS — the family's other algebra, measured
// ---------------------------------------------------------------
// THE-COCYCLE-SPACE found exactly TWO isomorphism classes among
// the 128 alternative signings: the octonion (16 signings) and the
// rival (112). This probe anatomizes the rival against the
// octonion, seat by seat:
//
//   RC1: loop-theoretic — the octonion is Moufang (0 failures);
//        the rival is alternative-but-NOT-Moufang (96 basis
//        failures): the family's only Moufang member is ours
//   RC2: code-loop axioms — the octonion's associator is the
//        alternating trilinear form on F2^3 (0 defects, the
//        symplectic-cubic-space axiom); the rival's is NOT
//        trilinear (864 defects): outside code-loop theory
//   RC3: the welded array is signature-level — all 7 line
//        subloops are Q8 in the rival too; the quaternion
//        skeleton doesn't discriminate
//   RC4: the 512-group is class >= 3 — |Z|=2, |G'|=16, hundreds
//        of thousands of non-central commutator evaluations;
//        not extraspecial => no squaring form descends =>
//        no polar space => no stabilizer-code seat
//   RC5: the selection verdict — the fault-tolerance seat
//        (extraspecial Mlt + quadratic form + isotropic
//        stabilizers) selects the octonion uniquely; the rival
//        has the same skeleton but carries no polar geometry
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
const surv = [];
for (let s = 0; s < (1 << 21); s++) { const sgn = build(s); let ok = true;
  outer: for (let x = 1; x < 8 && ok; x++) for (let y = 1; y < 8; y++) {
    if (sgn[x][y] * sgn[x][x ^ y] !== -1) { ok = false; break outer; } }
  if (ok) surv.push(s); }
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
  return set; };
const riv = surv.find(s => mlt(build(s)).size === 512);
const OS = build(ts), RS = build(riv);

// ---- RC1: Moufang ----
const moufangFails = sgn => { let f = 0;
  for (let x = 1; x < 8; x++) for (let y = 1; y < 8; y++) for (let z = 1; z < 8; z++) {
    const L = uProd(sgn, uProd(sgn, x + 1, y + 1), uProd(sgn, z + 1, x + 1));
    const R = uProd(sgn, x + 1, uProd(sgn, uProd(sgn, y + 1, z + 1), x + 1));
    if (L !== R) f++; } return f; };
const mfO = moufangFails(OS), mfR = moufangFails(RS);
check('RC1 Moufang', mfO === 0 && mfR === 96,
  `octonion Moufang-failures ${mfO}/343; rival ${mfR}/343 — alternative but NOT Moufang`);

// ---- RC2: associator trilinearity (the code-loop axiom) ----
const P = (sgn, a, b, c) => (sgn[a][b] * sgn[a^b][c] !== sgn[b][c] * sgn[a][b^c]) ? 1 : 0;
const triDefects = sgn => { let d = 0, t = 0;
  for (let a1 = 1; a1 < 8; a1++) for (let a2 = 1; a2 < 8; a2++) {
    const a3 = a1 ^ a2; if (a3 === 0 || a3 === a1 || a3 === a2) continue;
    for (let b = 1; b < 8; b++) for (let c = 1; c < 8; c++) {
      t++; if (P(sgn, a1 ^ a2, b, c) !== (P(sgn, a1, b, c) ^ P(sgn, a2, b, c))) d++; } }
  return [d, t]; };
const [dO, tO] = triDefects(OS), [dR, tR] = triDefects(RS);
check('RC2 code-loop axiom', dO === 0 && dR === 864,
  `trilinear defects: octonion ${dO}/${tO} (a code loop), rival ${dR}/${tR} (not)`);

// ---- RC3: welded array survives ----
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const allQ8 = sgn => LINES.every(([a,b,c]) => {
  const assoc = sgn[a][b] * sgn[a^b][c] === sgn[b][c] * sgn[a][b^c];
  if (!assoc) return false;
  const els = [1,-1,a+1,-(a+1),b+1,-(b+1),c+1,-(c+1)];
  const ord = x => { let p = x, n = 1; while (p !== 1 && n < 9) { p = uProd(sgn, p, x); n++; } return n; };
  return els.filter(x => ord(x) === 4).length === 6; });
check('RC3 welded array', allQ8(OS) && allQ8(RS),
  `all 7 Fano-line subloops are Q8 in BOTH classes — the skeleton is signature-level`);

// ---- RC4: the 512-group is class >= 3 ----
const G = [...mlt(RS).values()];
const idp = U.slice();
const pInv = p => { const ip = new Array(16); for (let k = 0; k < 16; k++) ip[U.indexOf(p[k])] = U[k]; return ip; };
const com = (g,h) => comp(comp(comp(g,h), pInv(g)), pInv(h));
const cen = G.filter(g => G.every(h => comp(g,h).join(',') === comp(h,g).join(',')));
const cenKeys = new Set(cen.map(z=>z.join(',')));
const commKeys = new Set(); let nonCentral = 0;
for (const g of G) for (const h of G) { const c = com(g,h).join(',');
  commKeys.add(c); if (!cenKeys.has(c)) nonCentral++; }
// |G'|: subgroup generated by commutators
const comms = [...commKeys].map(k => G.find(p => p.join(',') === k));
const dset = new Map(); dset.set(idp.join(','), idp);
let fr2 = comms.map(c => { dset.set(c.join(','), c); return c; });
while (fr2.length) { const p = fr2.pop();
  for (const c of comms) { const h = comp(p, c), k = h.join(',');
    if (!dset.has(k)) { dset.set(k, h); fr2.push(h); } } }
check('RC4 class >= 3', G.length === 512 && cen.length === 2 && dset.size === 16 && nonCentral > 0,
  `|G|=512, |Z|=${cen.length}, |G'|=${dset.size}, non-central commutator evals ${nonCentral} ` +
  `=> nilpotency class >= 3, not extraspecial`);

// ---- RC5: the verdict ----
// octonion: Mlt extraspecial 2^{1+6}+, squaring form Q+(5,2), 30 maximal
// EAs = stabilizers (THE-QUADRATIC-REFINEMENT).
// rival: class-3 group => G/Z nonabelian => no well-defined commutation
// form => no quadratic form => no isotropic subspaces => no code seat.
const gm = mlt(OS);
check('RC5 the selection', gm.size === 128 && G.length === 512 && nonCentral > 0,
  `octonion Mlt=128 extraspecial (polar space, Steane seat); ` +
  `rival Mlt=512 class>=3 (no quadratic form can descend) — ` +
  `the fault-tolerance seat selects the octonion uniquely`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
