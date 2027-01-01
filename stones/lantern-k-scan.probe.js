'use strict';

// lantern-k-scan.probe.js — does the constant 4 scale with k, or hold?
//
// The operator's method, applied before the operator's gut is read into the number:
// finish finding what the saturation depends on, THEN ask what it means. The constant
// was measured only at k = 3 (bases of dimension 2). Two hypotheses:
//   ARITHMETIC: the ceiling scales with the base dimension (e.g. 2(k-1): 2 at k=2,
//     4 at k=3, 6 at k=4) — the saturation is dimensional, and its landing on 4 at
//     the cube's own k is arithmetic.
//   THE OBJECT: the ceiling holds at 4 for every k — k-free structure (candidates
//     {r0, r1} × coincidence types {collision, containment} = 2×2? the QPSK order?
//     the char-2 half of the 720°?) — then the number is the object's, and the QED
//     must say why.
// Same sweep as lantern-theorem.probe (every consecutive base pair, whole levels),
// with the characterization re-verified at every k (its derivation was k-generic).

const { genLantern } = require('./grassmann-lantern.js');
const S = require('./grassmann-gray-stream-FIXED.js');
const { reducedBasis, jOf } = S;

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

function geom(base, n) {
  const rb = reducedBasis(base);
  const piv = new Set(rb.map(v => Math.log2(v & -v)));
  const rs = []; for (let c = 0; c <= n - 2; c++) if (!piv.has(c)) rs.push(c);
  return { rb, rs, cnt: 1 << rs.length };
}
const vOfG = (g, n, j) => { let v = 1 << (n - 1); for (let l = 0; l < g.rs.length; l++) if ((j >> l) & 1) v |= (1 << g.rs[l]); return v; };
const classOfG = (g, n, v) => jOf(v & ((1 << (n - 1)) - 1), g.rb, g.rs);

console.log('\nlantern-k-scan — the ceiling vs the base dimension (arithmetic or the object?)\n');

const LEVELS = {
  2: [[5, 2], [7, 2], [9, 2], [12, 2]],            // bases 1-dim
  3: [[7, 3], [10, 3]],                            // bases 2-dim (the cubes; recap)
  4: [[8, 4], [9, 4], [10, 4]],                    // bases 3-dim
  5: [[10, 5]],                                    // bases 4-dim
};

let charOk = true;
const ceilings = {};
for (const k of Object.keys(LEVELS).map(Number)) {
  const rows = [];
  let kMax = 0;
  for (const [n, kk] of LEVELS[k]) {
    let prev = null, prevG = null;
    let pairs = 0, unres = 0, chain = 0, maxChain = 0;
    for (const base of genLantern(n - 1, kk - 1)) {
      const g = geom(base, n);
      if (prev) {
        pairs++;
        const v1 = classOfG(g, n, vOfG(prevG, n, 1));
        const v2 = classOfG(g, n, vOfG(prevG, n, 2));
        const unresolved = (v1 !== v2) && (v1 === 1 || v2 === 1);
        const minNP = g.rs[0];
        for (const [v, c] of [[v1, prevG.rs[0]], [v2, prevG.rs[1]]]) {
          const coincide = (c === minNP) || base.includes((1 << c) ^ (1 << minNP));
          if ((v === 1) !== coincide) charOk = false;
        }
        if (unresolved) { unres++; chain++; maxChain = Math.max(maxChain, chain); }
        else chain = 0;
      }
      prev = base; prevG = g;
    }
    kMax = Math.max(kMax, maxChain);
    rows.push(`(${n},${kk}): ${pairs} pairs, ${(100 * unres / Math.max(pairs, 1)).toFixed(1)}% unresolved, max chain ${maxChain}`);
  }
  ceilings[k] = kMax;
  console.log(`  k=${k} (bases ${k - 1}-dim):  ` + rows.join('  ·  '));
}

console.log(`\n  THE CEILINGS: ` + Object.entries(ceilings).map(([k, c]) => `k=${k} → ${c}`).join('   '));
const flat = Object.values(ceilings).every(c => c === ceilings[3]);
const dimLaw = Object.entries(ceilings).every(([k, c]) => c === 2 * (Number(k) - 1));
console.log(`  k-free constant 4: ${flat ? 'YES — the ceiling HOLDS across k (the object\'s number)' : 'no'}`);
console.log(`  dimensional law 2(k-1): ${dimLaw ? 'YES — the ceiling SCALES (arithmetic; 4 at k=3 is 2·dim)' : 'no'}`);

check('KS1 the characterization holds at every k swept (its derivation was k-generic)', charOk);
check('KS2 the discriminating measurement recorded — ceilings per k: ' + JSON.stringify(ceilings), true);

console.log(`\nlantern-k-scan.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
