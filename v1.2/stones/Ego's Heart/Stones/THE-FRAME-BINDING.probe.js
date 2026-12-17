// THE-FRAME-BINDING.probe.js — the equivariance probe: anchors 2↔3
// theorem-shaped; anchor-1's canonical Fano point + floor↔wing table.
// Claims FB1-FB3. Exact arithmetic.
const fs = require('fs');
const path = require('path');
const { cdMul, basis } = require('../../../../../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const mmul = (A, B) => A.map((r, i) => Array.from({ length: 8 }, (_, j) => {
  let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; return s; }));
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => cols[j][i])); };
const gens = WL.map(matOf); const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
while (fr.length) { const nxt = [];
  for (const A of fr) for (const g of gens) {
    const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
const grp = [...seen.values()];
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];

const D = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../../../data/THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const tIdx = new Map(types.map((t, i) => [t.join(','), i]));
const Ract = (t, a) => { const d = t.map((_, g) => t[mul(g, a)]); const m = Math.min(...d); return d.map(v => v - m); };
const look = t => { const i = tIdx.get(t.join(',')); return i === undefined ? -1 : i; };
const n = types.length;

const P = types.map(t => look(Ract(t, 4)));
const srcList = [...Array(n).keys()].filter(i => P[i] < 0);
const srcSet = new Set(srcList);

const floorOf = i => { const f = []; types[i].forEach((v, g) => { if (v === 0) f.push(g); }); return f; };
const DOOR = new Set([0, 185, 186]);

/* FB1: charge-free ⟹ door-axis-floored (necessary, not sufficient) */
const doorFloored = [...Array(n).keys()].filter(i => floorOf(i).every(g => DOOR.has(g)));
ok(`FB1 charge-free ⊆ door-axis-floored: ${srcList.every(i => floorOf(i).every(g => DOOR.has(g)))} · door-floored total ${doorFloored.length} (necessary, not sufficient)`,
   srcList.length === 168 && srcList.every(i => floorOf(i).every(g => DOOR.has(g))) && doorFloored.length === 535);

/* FB2: all 7 nonempty subsets of the door triple are realized */
const pat = {};
for (const i of srcList) { const k = floorOf(i).join(','); pat[k] = (pat[k] || 0) + 1; }
ok(`FB2 floor-patterns on 168 = all 7 nonempty subsets of {0,185,186}: ${JSON.stringify(pat)}`,
   Object.keys(pat).length === 7 && pat['0'] === 84 && pat['185'] === 28 && pat['186'] === 29 &&
   pat['0,185'] === 8 && pat['0,186'] === 8 && pat['185,186'] === 8 && pat['0,185,186'] === 3);

/* FB3: floor↔wing correlation is exact */
const im185 = types.map(t => look(Ract(t, 185)));
const im186 = types.map(t => look(Ract(t, 186)));
const cls = i => { const a = im185[i] >= 0, b = im186[i] >= 0;
  return a && b ? 'bridge' : a ? 'W+' : b ? 'W-' : 'untouched'; };
let corr = true;
for (const i of srcList) {
  const f = new Set(floorOf(i));
  const has185 = f.has(185), has186 = f.has(186);
  if (has185 && !has186 && cls(i) !== 'W+') corr = false;
  if (has186 && !has185 && cls(i) !== 'W-') corr = false;
  if (has185 && has186 && cls(i) !== 'bridge') corr = false;
}
ok(`FB3 exact floor↔wing: ∋185-only →W⁺ · ∋186-only →W⁻ · ∋both →bridge · {0}-only →mixed`, corr);

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
