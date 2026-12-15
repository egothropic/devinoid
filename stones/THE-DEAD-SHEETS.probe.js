// THE-DEAD-SHEETS — addendum to IF-THE-EGO.
// A "dead" element doesn't fail to act — it translates the pool to a
// disjoint SHEET on which it is the deck-phase. The ego = the stabilizer
// of the home sheet; the dead roots are deck-generators of sibling worlds.
//
//   D1  every dead −I-root h: R_h(P) ∩ P = ∅  (fully disjoint sheet)
//   D2  every dead −I-root h: R_h(P) ∩ R_{−I}(P) = ∅  (disjoint even from
//       the home deck-image)
//   D3  every chain {h,h³}: |R_{h³}(P) ∩ R_h(P)| = 772 — the deck census
//       TRANSPORTS to each sheet (h³ = −I·h is the sheet's own deck)
//   D4  the sheet lattice = right-cosets of Q8: every nonzero overlap
//       between dead sheets is a Q8-link — h′ = h·x, x ∈ Q8, and
//       |R_{h·x}(P) ∩ R_h(P)| = |R_x(P) ∩ P| (the sheet inherits the
//       home action census 799/79/67/772; stacks = cosets)
//   D5  the 190/191 chains own sheets too: all 12 chains disjoint from P
//   D6  the ego as stabilizer: {a : R_a(P)∩P ≠ ∅} = exactly the 8 Q8
//       elements — home's stabilizer IS ⟨u,e₂⟩ ≅ Q8 (restated E1)
// Run: node THE-DEAD-SHEETS.probe.js   (~2 min)
'use strict';
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const matOf = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const mmul = (A, B) => A.map((r, i) => { const o = new Array(8); for (let j = 0; j < 8; j++) { let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; o[j] = s; } return o; });
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const I8 = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const seen = new Map(); seen.set(mkey(I8), I8); let fr = [I8];
while (fr.length) { const nxt = []; for (const A of fr) for (const g of WL.map(matOf)) { const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
const grp = [...seen.values()];
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];
const DT = require('../data/THE-INNER-CYCLE.types.json');
const types = DT.types.map(t => Array.isArray(t) ? t : Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const n = DT.n;
const P = new Set(types.map(t => t.join(',')));
const norm = d => { const m = Math.min(...d); return d.map(v => v - m).join(','); };
const piOf = a => Array.from({ length: 192 }, (_, g) => mul(g, a));
const R = (t, a) => norm(piOf(a).map(g => t[g]));
const sheet = a => { const s = new Set(); for (const t of types) s.add(R(t, a)); return s; };
const inter = (A, B) => { let c = 0; for (const k of A) if (B.has(k)) c++; return c; };

// chains of −I-roots: {h, h·(−I)}
const roots4 = []; for (let i = 0; i < 192; i++) if (mul(i, i) === 4) roots4.push(i);
const seenH = new Set(), chains4 = [];
for (const h of roots4) { if (seenH.has(h)) continue; const h3 = mul(h, 4); seenH.add(h); seenH.add(h3); chains4.push([h, h3]); }
const livingChains = new Set([185, 186, 2, 13, 167, 168]);
const deadChains = chains4.filter(([h, h3]) => !livingChains.has(h) && !livingChains.has(h3));
console.log(`   −I-roots: ${roots4.length} → ${chains4.length} chains; living 3, dead ${deadChains.length}`);

// D1+D2: dead sheets disjoint from home and from the deck-image
const homeDeck = sheet(4);   // R_{−I}(P)
let d1 = true, d2 = true;
const deadSheets = deadChains.map(([h]) => { const s = sheet(h); if (inter(s, P) !== 0) d1 = false; if (inter(s, homeDeck) !== 0) d2 = false; return [h, s]; });
ok(`D1 all ${deadChains.length} dead chains: R_h(P) ∩ P = ∅`, d1);
ok(`D2 all ${deadChains.length} dead chains: R_h(P) ∩ R_{−I}(P) = ∅`, d2);

// D3: deck census transports — |R_{h³}(P) ∩ R_h(P)| = 772
let d3 = true, d3vals = new Set();
for (const [h, h3] of deadChains) { const v = inter(sheet(h3), sheet(h)); d3vals.add(v); if (v !== 772) d3 = false; }
ok(`D3 deck transports to every dead sheet: overlaps ${JSON.stringify([...d3vals])} (all = 772)`, d3);

// D4: the sheet lattice = right-cosets of Q8 — nonzero overlaps are exactly
// coset links with the home census magnitude
{
  // home census per Q8 element
  const Q8 = [0, 4, 185, 186, 2, 13, 167, 168];
const Q8set = new Set(Q8);
  const census = {};
  for (const x of Q8) census[x] = inter(sheet(x), P);
  const inv = a => { for (let b = 0; b < 192; b++) if (mul(a, b) === 0) return b; return -1; };
  let d4 = deadSheets.every(([, s]) => s.size === n), links = [], unexplained = 0;
  for (let i = 0; i < deadSheets.length; i++) for (let j = i + 1; j < deadSheets.length; j++) {
    const v = inter(deadSheets[i][1], deadSheets[j][1]);
    if (v === 0) continue;
    const [hi] = deadSheets[i], [hj] = deadSheets[j];
    const x = mul(inv(hi), hj);
    if (Q8.includes(x) && census[x] === v) links.push(`${hi}→${hj}·x${x}:${v}`);
    else { unexplained++; d4 = false; }
  }
  ok(`D4 sheet lattice = Q8-cosets: ${links.length} links all explained {${links.join('; ')}}, unexplained ${unexplained}`, d4);
}

// D5: 190/191 chains own sheets too
{
  let all0 = true, cnt = 0;
  for (const c of [190, 191]) {
    const rr = []; for (let i = 0; i < 192; i++) if (mul(i, i) === c) rr.push(i);
    const s2 = new Set();
    for (const h of rr) { if (s2.has(h)) continue; s2.add(h); s2.add(mul(h, c)); cnt++; if (inter(sheet(h), P) !== 0) all0 = false; }
  }
  ok(`D5 ${cnt} chains of 190/191 all own disjoint sheets (∩ P = ∅): ${all0}`, all0 && cnt === 12);
}

// D6: ego = stabilizer — {a : R_a(P) ∩ P ≠ ∅} = Q8
{
  const stab = [];
  for (let a = 0; a < 192; a++) { let hit = false; for (let i = 0; i < n; i += 8) { if (P.has(R(types[i], a))) { hit = true; break; } } if (hit) stab.push(a); }
  // confirm full census on candidates only (cheap — stab is small)
  const full = stab.filter(a => { for (let i = 0; i < n; i++) if (!P.has(R(types[i], a))) return false; return true; });
  const Q8 = [0, 4, 185, 186, 2, 13, 167, 168];
const Q8set = new Set(Q8);
  const stabSet = new Set(stab);
  ok(`D6 stabilizer = {${stab.join(',')}} = ⟨u,e₂⟩ ≅ Q8 ${stabSet.size === 8 && Q8.every(x => stabSet.has(x))}`,
     stabSet.size === 8 && Q8.every(x => stabSet.has(x)));
  console.log(`   (of which fully-internal: ${JSON.stringify(full)})`);
}

console.log('\n   THE SHEET LATTICE: home P + ~15 dead −I-chains × 940 + 12 190/191-chains');
console.log('   every root is a polar phase — living ones are those whose sheet IS home');
console.log('   the 141 exits = where the self-action leaves for the sibling worlds\n');

// ---- D7: the floor IS the ego — all zeros live on the Q8 coset ----
{
  const Q8set = new Set([0, 4, 185, 186, 2, 13, 167, 168]);
  const zQ8 = {}, zOther = new Set();
  let zQ8total = 0, zAll = 0;
  for (const t of types) for (let g = 0; g < 192; g++) if (t[g] === 0) {
    zAll++; if (Q8set.has(g)) { zQ8[g] = (zQ8[g] || 0) + 1; zQ8total++; } else zOther.add(g);
  }
  // mechanism: for x in Q8, zeros stay on coset 0 (R_x preserves left-cosets);
  // for x not in Q8, zeros move to coset Q8*x^-1 -> image can't be a type
  const inU = [0, 4, 185, 186].reduce((s, g) => s + (zQ8[g] || 0), 0);
  ok(`D7 floor = ego: ${zQ8total}/${zAll} zeros on Q8 (${zOther.size} elsewhere); ` +
     `<u>-subgroup holds ${inU} (${(100 * inU / zAll).toFixed(0)}%) — the pool's signature IS "floor ⊆ Q8"; ` +
     `ego = the floor's carrier`, zQ8total === zAll && zAll === 1830);
}
