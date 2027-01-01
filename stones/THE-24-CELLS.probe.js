// THE-24-CELLS.probe.js — what the 15 cosets actually are.
//
//   THE-CONTINUOUS-TWIN measured: the E8 roots are 15 cosets of the Cayley loop.
//   THE-MAGIC-FACTORY measured: the distillation code lives on 15 points of PG(3,2).
//   The hypothesis — the 15 cosets carry the F₂⁴ group law (the two fifteens
//   identified) — is here REFUTED by direct enumeration: cross-sector products
//   are not coset-determined. What the cosets ARE is deeper:
//
//   the 15 = {the loop} ∪ 7 Z/3-graded PAIRS, one pair per Fano line;
//   each line's sector closes as a 24-element group = THE 24-CELL =
//   the binary tetrahedral group 2T = the Hurwitz units of its quaternion
//   subalgebra — and the Z/3 coset law is its abelianization 2T/Q₈.
//
//     C1  refutation: coset multiplication is not globally well-defined
//     C2  the defined part: identity-loop + 7 pairs, each a cyclic Z/3
//     C3  each pair is a Fano line's sector; the 24 roots per line close
//         576/576 with census {1:1,2:1,3:8,4:6,6:8} = 2T = the 24-cell
//     C4  all seven lines: seven 24-cells inside E8 (4032/4032)
//     C5  the identification: Z/3 = 2T/Q₈; E8 = loop + seven 24-cell sectors

const { basisMul } = require('../core/pitfold-compress');
const N = 8;
const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const results = [];
const check = (name, pass, detail) => { results.push(pass); console.log(`  ${pass ? '✓' : '✗'} ${name}${detail ? '  —  ' + detail : ''}`); };
const ET = {}; for (let i = 0; i < 8; i++) { ET[i] = {}; for (let j = 0; j < 8; j++) ET[i][j] = basisMul(i, j, N); }
const oMul = (x, y) => { const r = Array(8).fill(0);
  for (let i = 0; i < 8; i++) if (x[i]) for (let j = 0; j < 8; j++) if (y[j])
    r[ET[i][j].index] += x[i] * y[j] * ET[i][j].sign; return r; };

// the 240 roots, x4 scale (units ±4, half-units ±2), tagged by family
const elems = [], fam = [];
for (let i = 0; i < 8; i++) for (const s of [1, -1]) { const v = Array(8).fill(0); v[i] = 4 * s; elems.push(v); fam.push('u'); }
LINES.forEach((L, li) => { for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
  v[0] = (m & 1) ? 2 : -2; L.forEach((a, j) => { v[a] = (m & (2 << j)) ? 2 : -2; }); elems.push(v); fam.push('L' + li); } });
LINES.forEach((L, li) => { const c4 = [1,2,3,4,5,6,7].filter(a => !L.includes(a));
  for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
    c4.forEach((a, j) => { v[a] = (m & (1 << j)) ? 2 : -2; }); elems.push(v); fam.push('C' + li); } });
const q4 = v => v.map(c => c / 4);
const inSet = new Map(); elems.forEach((v, i) => inSet.set(v.join(','), i));
const imgU = elems.slice(0, 16).filter(v => v[0] === 0);
// cosets = orbits under left translation by the 7 imaginary units
const cosetOf = new Map(); let nc = 0;
for (let i = 0; i < 240; i++) { const k = elems[i].join(','); if (cosetOf.has(k)) continue;
  const q = [i]; cosetOf.set(k, nc);
  while (q.length) { const x = q.pop();
    for (const u of imgU) { const p = q4(oMul(u, elems[x])).join(',');
      if (inSet.has(p) && !cosetOf.has(p)) { cosetOf.set(p, nc); q.push(inSet.get(p)); } } } nc++; }

console.log('══ C1 — the refutation: coset multiplication is not a group law ══');
{
  const table = {}; let ambiguous = 0;
  for (let i = 0; i < 240; i++) for (let j = 0; j < 240; j++) {
    const p = q4(oMul(elems[i], elems[j])).join(',');
    if (!inSet.has(p)) continue;
    const key = cosetOf.get(elems[i].join(',')) + ',' + cosetOf.get(elems[j].join(','));
    const ck = cosetOf.get(p);
    if (table[key] === undefined) table[key] = ck; else if (table[key] !== ck) ambiguous++;
  }
  const definedCells = Object.keys(table).length;
  console.log(`  ${nc} cosets of 16;  defined product-cells: ${definedCells}/225;  inconsistent cells (multiple target cosets): ${ambiguous}`);
  check('C1 the honest refutation: the 15 cosets do NOT form an F₂⁴ — products between different sectors scatter across cosets (thousands of inconsistent cells). The 15=15 tie to PG(3,2) is a count, not an algebra. The descent law holds: recut in the arithmetic of record before believing a count.',
    nc === 15 && ambiguous > 5000 && definedCells < 70);
  globalThis.TABLE = table;
}

console.log('\n══ C2 — the defined part: the loop + seven Z/3-graded pairs ══');
{
  const table = globalThis.TABLE;
  let identOK = true, pairs = 0;
  for (let j = 0; j < 15; j++) { if (table['0,' + j] !== j || table[j + ',0'] !== j) identOK = false; }
  const used = new Set([0]);
  for (let a = 1; a < 15; a++) { if (used.has(a)) continue;
    // find partner b with A·A -> B (and A != B)
    for (let b = 1; b < 15; b++) { if (b === a || used.has(b)) continue;
      if (table[a + ',' + a] === b && table[b + ',' + b] === a && table[a + ',' + b] === 0 && table[b + ',' + a] === 0) {
        pairs++; used.add(a); used.add(b); break; } } }
  console.log(`  coset 0 (the loop) is the coset-identity on all defined cells: ${identOK}`);
  console.log(`  Z/3 pairs found: ${pairs} — each {0, A, B} with A·A→B, A·B→0, B·B→A — the cyclic grading {1,ω,ω²}`);
  check('C2 the coset algebra is the loop plus seven Z/3-graded pairs: coset 0 acts as identity everywhere defined, and the 14 remaining cosets pair up — each pair closing with coset 0 under the cyclic law of third roots of unity.',
    identOK && pairs === 7);
}

console.log('\n══ C3 — each pair is a Fano line\'s sector; each line hides a 24-cell ══');
{
  // per-coset family census
  const comp = {}; for (const v of elems) { const c = cosetOf.get(v.join(',')), f = fam[elems.indexOf(v)];
    comp[c] = comp[c] || {}; comp[c][f] = (comp[c][f] || 0) + 1; }
  let pairFams = 0; for (let c = 1; c < 15; c += 2) { const keys = Object.keys(comp[c]);
    if (keys.length === 2 && keys.every(k => k.endsWith(String(Math.floor((c - 1) / 2))))) pairFams++; }
  // the 24 roots of line {1,2,3}: 8 units + 16 line-roots — closure & census
  const L = LINES[0], H = [];
  for (const a of [0, ...L]) for (const s of [1, -1]) { const v = Array(8).fill(0); v[a] = 2 * s; H.push(v); }
  for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
    v[0] = (m & 1) ? 1 : -1; L.forEach((a, j) => { v[a] = (m & (2 << j)) ? 1 : -1; }); H.push(v); }
  const Hset = new Set(H.map(v => v.join(',')));
  const ord = v => { let x = v.slice(); for (let k = 1; k <= 6; k++) { if (x.every((c, i) => c === (i === 0 ? 2 : 0))) return k; x = oMul(x, v).map(c => c / 2); } return 0; };
  const census = {}; for (const v of H) census[ord(v)] = (census[ord(v)] || 0) + 1;
  let closed = 0; for (const u of H) for (const v of H) if (Hset.has(oMul(u, v).map(c => c / 2).join(','))) closed++;
  console.log(`  per-coset family census: each pair = one line's 8+8 line-roots & 8+8 complement-roots (${pairFams}/7 pairs verified)`);
  console.log(`  line{1,2,3}'s 24: closed ${closed}/576;  order census ${JSON.stringify(census)} — the binary tetrahedral group`);
  check('C3 each Fano line\'s sector contains the Hurwitz units of its quaternion subalgebra: 8 units + 16 half-units = 24 roots, closed under multiplication on all 576 products, with census {1,2,3:8,4:6,6:8} — the 24-cell, the binary tetrahedral group 2T, sitting inside E8 on a Fano line.',
    closed === 576 && census[3] === 8 && census[4] === 6 && census[6] === 8 && pairFams === 7);
}

console.log('\n══ C4 — seven 24-cells, one per line ══');
{
  let allClosed = 0, allOrd = true;
  for (const L of LINES) {
    const H = [];
    for (const a of [0, ...L]) for (const s of [1, -1]) { const v = Array(8).fill(0); v[a] = 2 * s; H.push(v); }
    for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
      v[0] = (m & 1) ? 1 : -1; L.forEach((a, j) => { v[a] = (m & (2 << j)) ? 1 : -1; }); H.push(v); }
    const Hset = new Set(H.map(v => v.join(',')));
    let c = 0; for (const u of H) for (const v of H) if (Hset.has(oMul(u, v).map(x => x / 2).join(','))) c++;
    allClosed += c;
  }
  console.log(`  all 7 lines: closures ${allClosed}/4032`);
  check('C4 all seven Fano lines each carry a closed 24-element unit group inside the E8 shell — seven 24-cells sharing the loop\'s units. The E8 root system is assembled from seven quaternionic unit-groups, one per quaternionic direction.',
    allClosed === 4032);
}

console.log('\n══ C5 — the identification: the Z/3 is 2T\'s own abelianization ══');
{
  // inside line{1,2,3}'s 24: the Q8 = its 8 units; the Z/3 = Re-split {−1/2, units, +1/2}
  const L = LINES[0], H = [];
  for (const a of [0, ...L]) for (const s of [1, -1]) { const v = Array(8).fill(0); v[a] = 2 * s; H.push(v); }
  for (let m = 0; m < 16; m++) { const v = Array(8).fill(0);
    v[0] = (m & 1) ? 1 : -1; L.forEach((a, j) => { v[a] = (m & (2 << j)) ? 1 : -1; }); H.push(v); }
  const q8 = H.filter(v => v.some(c => Math.abs(c) === 2));            // the 8 units = Q8
  const ord = v => { let x = v.slice(); for (let k = 1; k <= 6; k++) { if (x.every((c, i) => c === (i === 0 ? 2 : 0))) return k; x = oMul(x, v).map(c => c / 2); } return 0; };
  const key2 = v => v.join(',');
  const q8set = new Set(q8.map(key2));
  const omega = H.find(v => ord(v) === 3);                             // an order-3 element
  const wQ8 = new Set(q8.map(q => oMul(omega, q).map(c => c / 2).join(',')));
  const w2Q8 = new Set(q8.map(q => oMul(oMul(omega, omega).map(c => c / 2), q).map(c => c / 2).join(',')));
  const grades = v => q8set.has(key2(v)) ? 0 : (wQ8.has(key2(v)) ? 1 : (w2Q8.has(key2(v)) ? 2 : -1));
  let graded = 0, ungraded = 0;
  for (const u of H) for (const v of H) {
    const p = oMul(u, v).map(c => c / 2), g = grades(p);
    if (g === -1) { ungraded++; continue; }
    if (g === (grades(u) + grades(v)) % 3) graded++;
  }
  console.log(`  Q₈ cosets: |Q₈|=8, |ωQ₈|=${wQ8.size}, |ω²Q₈|=${w2Q8.size} — partition of the 24: ${q8set.size + wQ8.size + w2Q8.size}`);
  console.log(`  2T/Q₈ ≅ Z/3: ${graded}/576 products respect the Q₈-coset grading (${ungraded} ungraded)`);
  console.log(`  the E8 decomposition: 240 = 16 (the loop) + 7 sectors × 32 — seven 24-cells interleaved through the loop's units`);
  check('C5 the Z/3 coset law is the binary tetrahedral group\'s own abelianization: within each 24-cell the eight units form the normal Q₈ and the half-units split into its two other cosets ωQ₈, ω²Q₈ — all 576 products respect the Z/3 homomorphism. The E8 shell = the Cayley loop + seven interleaved 24-cells; the "15" is 1 + 7×2, never an F₂⁴.',
    graded === 576 && ungraded === 0 && q8.length === 8);
}

console.log('\n══════════════════════════════════════════════════════════════════════');
const passed = results.filter(Boolean).length;
console.log(`  ${passed}/${results.length} checks green`);
if (passed === results.length) {
  console.log('  THE REFRACTION:');
  console.log('   • 15 = F₂⁴ REFUTED: coset products are not globally defined.');
  console.log('   • the truth is finer: loop + 7 Z/3-graded pairs = 1 + 7×2.');
  console.log('   • each Fano line carries a 24-cell (2T) in the E8 shell — the Hurwitz units of its ℍ.');
  console.log('   • the coset Z/3 IS the 24-cell\'s abelianization 2T/Q₈ — measured, not analogized.');
  console.log('   • E8 = the Cayley loop interleaved with seven 24-cells.');
}
