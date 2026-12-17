// THE-QUATERNION-SEAT.probe.js — the ego's stabilizer tower is the
// quaternion group's subgroup lattice; the apex seat is Q8-fixed;
// the door trio is the k-chamber.
// Usage: node stones/THE-QUATERNION-SEAT.probe.js
const fs = require('fs');
const { cdMul, basis } = require('../../../../../core/pitfold-compress.js');

const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const mmul = (A, B) => A.map((r, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => cols[j][i])); };

const gens = WL.map(matOf);
const seenG = new Map(); seenG.set(mkey(I), I); let fr = [I];
while (fr.length) { const nxt = []; for (const A of fr) for (const g of gens) {
  const B = mmul(g, A), k = mkey(B); if (!seenG.has(k)) { seenG.set(k, B); nxt.push(B); } } fr = nxt; }
const grp = [...seenG.values()];
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];

const D = JSON.parse(fs.readFileSync(require('path').join(__dirname,'../../../../../data/THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const keyOf = t => t.join(',');
const tIdx = new Map(types.map((t, i) => [keyOf(t), i]));
const n = types.length;
const Ract = (t, a) => { let m = 1e9; const d = new Array(192);
  for (let g = 0; g < 192; g++) { const v = t[mul(g, a)]; d[g] = v; if (v < m) m = v; }
  for (let g = 0; g < 192; g++) d[g] -= m; return d; };
const imNI = types.map(t => tIdx.get(keyOf(Ract(t, 4))) ?? -1);
const isEgo = i => imNI[i] === i;

// stabilizers on every pool state
const stabOf = i => { const s = [];
  const ki = keyOf(types[i]);
  for (let a = 0; a < 192; a++) if (keyOf(Ract(types[i], a)) === ki) s.push(a);
  return s; };
const orbSize = i => { const s = new Set();
  for (let a = 0; a < 192; a++) s.add(keyOf(Ract(types[i], a)));
  return s.size; };

let pass = 0, fail = 0;
const check = (name, cond, detail) => {
  if (cond) { pass++; console.log(`PASS ${name} — ${detail}`); }
  else { fail++; console.log(`FAIL ${name} — ${detail}`); } };

// ---- QS1: the five stabilizer sets on the ego ----
const byStab = new Map();
const egoStabs = new Map();
for (let i = 0; i < n; i++) if (isEgo(i)) {
  const s = stabOf(i); egoStabs.set(i, s);
  const k = s.join(',');
  if (!byStab.has(k)) byStab.set(k, []); byStab.get(k).push(i); }
const want = new Map([
  ['0,4', 40], ['0,2,4,13', 4], ['0,4,167,168', 2],
  ['0,4,185,186', 1], ['0,2,4,13,167,168,185,186', 1]]);
const qs1 = byStab.size === 5 &&
  [...want.entries()].every(([k, c]) => (byStab.get(k) || []).length === c);
check('QS1 five stabilizer sets, census 40+4+2+1+1=48',
  qs1, `distinct sets=${byStab.size} ` +
  [...byStab.entries()].map(([k, v]) => `{${k}}×${v.length}`).join(' '));
check('QS1b state 68 stab = {0,4,185,186}, state 118 stab = the 8',
  (egoStabs.get(68) || []).join(',') === '0,4,185,186' &&
  (egoStabs.get(118) || []).join(',') === '0,2,4,13,167,168,185,186',
  `stab(68)={${(egoStabs.get(68) || []).join(',')}} stab(118)={${(egoStabs.get(118) || []).join(',')}}`);

// ---- QS2: the apex stabilizer is Q8 (i=g2, j=g167, k=g186) ----
const [gi, gj, gk, mI] = [2, 167, 186, 4];
const q8law =
  mul(gi, gi) === mI && mul(gj, gj) === mI && mul(gk, gk) === mI &&
  mul(gi, gj) === gk && mul(gj, gk) === gi && mul(gk, gi) === gj &&
  mul(gj, gi) === 185 && mul(gk, gj) === 13 && mul(gi, gk) === 168;
check('QS2 stab(118) obeys the Q8 law (i=g2,j=g167,k=g186)',
  q8law, `i²=j²=k²=${mul(gi, gi)} ij=${mul(gi, gj)} jk=${mul(gj, gk)} ki=${mul(gk, gi)}`);
// nonabelian + order-8 check
const S8 = [0, 2, 4, 13, 167, 168, 185, 186];
const closed8 = S8.every(a => S8.every(b => S8.includes(mul(a, b))));
const nonab = S8.some(a => S8.some(b => mul(a, b) !== mul(b, a)));
check('QS2b the 8 are a closed nonabelian subgroup', closed8 && nonab,
  `closed=${closed8} nonabelian=${nonab}`);

// ---- QS3: the three stab-4 chambers are ⟨i⟩, ⟨j⟩, ⟨k⟩ of the Q8 ----
const gen4 = a => { const o = [0]; let x = a; while (x !== 0) { o.push(x); x = mul(x, a); } return o.sort((p, q) => p - q).join(','); };
check('QS3 chambers are ⟨i⟩,⟨j⟩,⟨k⟩',
  gen4(2) === '0,2,4,13' && gen4(167) === '0,4,167,168' && gen4(185) === '0,4,185,186',
  `⟨g2⟩={${gen4(2)}} ⟨g167⟩={${gen4(167)}} ⟨g185⟩={${gen4(185)}}`);
const union = new Set([...'0,2,4,13'.split(','), ...'0,4,167,168'.split(','), ...'0,4,185,186'.split(',')].map(Number));
check('QS3b the three chambers union to stab(118)',
  union.size === 8 && S8.every(x => union.has(x)), `union size=${union.size}`);

// ---- QS4: the door trio is the k-chamber; #68 its unique pool fixed point ----
const trioFixed = [];
for (let i = 0; i < n; i++) {
  const s = stabOf(i);
  if ([4, 185, 186].every(a => s.includes(a))) trioFixed.push(i); }
check('QS4 ⟨k⟩ = {0,4,185,186} fixes exactly states {68,118}; only one (68) has stab exactly ⟨k⟩',
  trioFixed.length === 2 && trioFixed.includes(68) && trioFixed.includes(118),
  `states fixed by door trio: [${trioFixed.join(',')}]`);

// ---- QS5: apex uniqueness + sink-pole profile ----
const stab8states = [];
for (let i = 0; i < n; i++) if (stabOf(i).length === 8) stab8states.push(i);
check('QS5 state 118 is the unique stab-8 state in all 940',
  stab8states.length === 1 && stab8states[0] === 118,
  `stab-8 states: [${stab8states.join(',')}]`);
const trans = D.trans;
const radj = new Map(); for (let i = 0; i < n; i++) radj.set(i, []);
for (const [a, b, d] of trans) radj.get(b).push(a);
const inK = { src: 0, pair: 0, ego: 0 };
radj.get(118).forEach(a => { const k = imNI[a] < 0 ? 'src' : imNI[a] === a ? 'ego' : 'pair'; inK[k]++; });
check('QS5b apex is fed by all three sectors (sink-pole)',
  inK.src > 0 && inK.pair > 0 && inK.ego > 0,
  `in-degree=${radj.get(118).length} feeders=${JSON.stringify(inK)}`);

// ---- QS6: orbit-stabilizer exact on all 940 ----
let osOk = true, freeNonEgo = 0, nonEgo = 0;
const egoByOrbit = { 24: 0, 48: 0, 96: 0 };
for (let i = 0; i < n; i++) {
  const os = orbSize(i), ss = isEgo(i) ? egoStabs.get(i).length : stabOf(i).length;
  if (os * ss !== 192) osOk = false;
  if (!isEgo(i)) { nonEgo++; if (os === 192) freeNonEgo++; }
  else egoByOrbit[os]++; }
check('QS6 orbit·|stab| = 192 on every state; non-ego free = 892',
  osOk && freeNonEgo === 892 && nonEgo === 892,
  `exact=${osOk} free-non-ego=${freeNonEgo}/892 ego-orbit census=${JSON.stringify(egoByOrbit)}`);

console.log(`\n${pass} passed · ${fail} failed`);
process.exit(fail ? 1 : 0);
