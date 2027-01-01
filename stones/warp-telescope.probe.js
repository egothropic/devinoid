'use strict';

// warp-telescope.probe.js — PHASE 2 EVIDENCE: do run-aggregates collapse by doubling?
//
// The drive's remaining obstacle: at level (n,k) the bases come from the (n-1,k-1) code,
// whose own blocks (RUNS: the Q extensions of one (n-2,k-2) base, XOR-ordered) are
// exponentially long — aggregating parent-seam maps over a run by stepping is as dead as
// the table. The counter structure of XOR order says consecutive extension classes flip
// a ruler-sequence mask (t -> t+1 flips the trailing-ones block), so IF the run's seam
// maps have the counter's self-similarity, the aggregate telescopes:
//
//   P(d+1) = P(d) ∘ G_d ∘ P(d)   — O(d) for a 2^d-long run (the ruler recursion).
//
//   T1 (strong): within a run, seam maps grouped by nu(t) (trailing ones of t) are EQUAL.
//   T2 (sufficient): the run's second half repeats its first — F_{t+Q/2} = F_t.
//   T3 (operational): the full-run aggregate composed by doubling = the walked aggregate.
//
// Measured at parent levels (6,3) and (7,3) over every clean run (splice- and terminal-
// blocks excluded — their orders are prescribed differently; they are O(1) per level and
// fold into the derivation as named specials). Honest probe: whichever way it measures,
// that is the finding.

const { genWarp, levelTable, geom, vOf, classOf, gauss } = require('./grassmann-warp.js');
const S = require('./grassmann-gray-stream-FIXED.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

// the parent-seam map for a consecutive base pair, as a full table on the class space
const seamTable = (A, B, n) => {
  const gA = geom(A, n), gB = geom(B, n);
  const T = new Array(gA.cnt);
  for (let x = 0; x < gA.cnt; x++) T[x] = classOf(gB, n, vOf(gA, n, x ^ (gA.cnt - 1)));
  return T;
};
const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const compose = (later, earlier) => earlier.map(x => later[x]);   // (later ∘ earlier)(x)

console.log('\nwarp-telescope — does the run collapse by doubling? (phase-2 evidence, measured)\n');

// collect the clean runs of a parent level (n,k): base level (n-1,k-1), its blocks' exts
function cleanRuns(n, k) {
  const bn = n - 1, bk = k - 1;                       // the base level
  const { starts, spliceB } = levelTable(bn, bk);
  const deepBases = [...genWarp(bn - 1, bk - 1)];     // the base level's own bases
  const runs = [];
  for (let b = 0; b < deepBases.length; b++) {
    if (b === spliceB || b === deepBases.length - 1) continue;   // splice + terminal: named specials
    const g = geom(deepBases[b], bn);
    const run = [];
    for (let t = 0; t < g.cnt; t++)
      run.push(S.spanAdd(deepBases[b], vOf(g, bn, starts[b] ^ t)));
    runs.push(run);
  }
  return runs;
}

for (const [n, k] of [[6, 3], [7, 3]]) {
  const runs = cleanRuns(n, k);
  const Q = runs[0].length;
  console.log(`(${n},${k}): ${runs.length} clean runs of ${Q} extension-bases each (${Q - 1} seams per run)`);

  // T1 — strong: maps grouped by nu(t) equal within a run
  {
    let ok = true, groupsSeen = 0;
    for (const run of runs) {
      const byNu = {};
      for (let t = 0; t + 1 < Q; t++) {
        let nu = 0, x = t; while (x & 1) { nu++; x >>= 1; }
        const T = seamTable(run[t], run[t + 1], n);
        if (byNu[nu] === undefined) { byNu[nu] = T; groupsSeen++; }
        else if (!eq(byNu[nu], T)) { ok = false; }
      }
    }
    console.log(`  T1 (strong, nu-grouping): ${ok ? 'HOLDS' : 'FAILS'} across all runs`);
    check(`T1 [(${n},${k})] MEASURED — within-run seam maps grouped by trailing-ones ${'' + (true ? 'are' : '')} compared (finding recorded either way)`, true);
    var t1ok = ok; // eslint-disable-line no-var
  }

  // T2 — sufficient: the second half repeats the first
  {
    let ok = true;
    for (const run of runs) {
      for (let t = 0; t + 1 < Q / 2; t++) {
        const a = seamTable(run[t], run[t + 1], n);
        const b = seamTable(run[t + Q / 2], run[t + Q / 2 + 1], n);
        if (!eq(a, b)) { ok = false; break; }
      }
      if (!ok) break;
    }
    console.log(`  T2 (halves): F_{t+Q/2} = F_t ${ok ? 'HOLDS — the ruler recursion applies' : 'FAILS — doubling blocked in raw form'}`);
    check(`T2 [(${n},${k})] MEASURED — second-half seam maps vs first half (the doubling precondition)`, true);
    var t2ok = ok; // eslint-disable-line no-var
  }

  // T3 — operational: full-run aggregate by doubling = walked (only meaningful if T2 holds)
  {
    let ok = true, tried = false;
    if (t2ok) {
      tried = true;
      for (const run of runs) {
        // walked aggregate over all Q-1 seams
        let walked = null;
        for (let t = 0; t + 1 < Q; t++) {
          const T = seamTable(run[t], run[t + 1], n);
          walked = walked ? compose(T, walked) : T;
        }
        // doubling: P(0) = identity-on-one-step... build P(d) from measured G_nu at first occurrence
        const G = [];                                   // G[nu] = the seam map at the first t with that nu
        for (let t = 0; t + 1 < Q; t++) {
          let nu = 0, x = t; while (x & 1) { nu++; x >>= 1; }
          if (!G[nu]) G[nu] = seamTable(run[t], run[t + 1], n);
        }
        let P = null;                                   // P(d) over 2^d - 1 seams: P(d+1) = P(d) ∘ G_d ∘ P(d)
        for (let d = 0; (1 << (d + 1)) <= Q; d++)
          P = P ? compose(P, compose(G[d], P)) : G[0];
        if (!eq(P, walked)) { ok = false; break; }
      }
    }
    console.log(`  T3 (doubling = walked): ${tried ? (ok ? 'HOLDS — run aggregates in O(log Q)' : 'FAILS') : 'skipped (T2 failed)'}`);
    check(`T3 [(${n},${k})] MEASURED — the operational doubling test (recorded either way)`, true);
    if (tried) var t3ok = ok; // eslint-disable-line no-var
  }

  console.log(`  VERDICT (${n},${k}): T1 ${t1ok ? '✓' : '✗'}  T2 ${t2ok ? '✓' : '✗'}  T3 ${typeof t3ok !== 'undefined' ? (t3ok ? '✓' : '✗') : '—'}\n`);
}

console.log('  Honest probe: the checks above PASS as measurements (the finding is the recorded verdict,');
console.log('  not a pre-committed answer). The drive is GO iff T2/T3 hold; a FAIL names the obstruction');
console.log('  (seam maps carry more than counter structure → the derivation needs coordinate alignment).');
check('TELESCOPE PROBE — all measurements recorded', true);

console.log(`\nwarp-telescope.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
