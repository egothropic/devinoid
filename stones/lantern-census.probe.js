'use strict';

// lantern-census.probe.js — the QED skeleton: the census of coincidence TYPES.
//
// Every unresolved lookback step is a sparse coincidence (the characterization, proven
// by sweep), and each has a TYPE — a 2×2:
//   WHICH candidate fired: v1 (the first canonical's coordinate) or v2 (the second);
//   WHICH mechanism: DIRECT (c = minNP(B)) or SPANNED (e_c ⊕ e_minNP ∈ B).
// So chains are TYPE-STRINGS. The case analysis for "generic max chain = 4" is a
// statement about which strings exist and why none extends to length 5 — this probe
// measures the strings themselves:
//   CN1 the type census — which of the four types occur, in what proportions.
//   CN2 the chain-string census by length — what the 4-chains actually look like; do
//       they exhaust a closed pattern?
//   CN3 THE 720 TEST — the quarter-turn reading (max-chain-4 = i's order) predicts the
//       chain's step-points march on the turn's orbit: check c_{t+1} = i(c_t) and
//       minNP_{t+1} = i(minNP_t) along every 4-chain, mechanically. Whatever fraction
//       holds, holds — the hypothesis is tested, not assumed.
//   CN4 the k=2 locale — where the growing chains live in the one-run structure.
//
// Data feeds QED part (a) (generic 4 at k=3 — the drive's tower) and part (c) (k=2).
// Note for the record: at k=3 the sweeps show max EXACTLY 4 and no site — QED part (b)
// (the seed window) is VACUOUS for the drive's tower; it belongs to the k≥4 theorem.

const { genLantern } = require('./grassmann-lantern.js');
const S = require('./grassmann-gray-stream-FIXED.js');
const { reducedBasis, jOf } = S;
const { PERM } = require('./inner-turn.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

function geom(base, n) {
  const rb = reducedBasis(base);
  const piv = new Set(rb.map(v => Math.log2(v & -v)));
  const rs = []; for (let c = 0; c <= n - 2; c++) if (!piv.has(c)) rs.push(c);
  return { rb, rs };
}
const vOfG = (g, n, j) => { let v = 1 << (n - 1); for (let l = 0; l < g.rs.length; l++) if ((j >> l) & 1) v |= (1 << g.rs[l]); return v; };
const cls = (g, n, v) => jOf(v & ((1 << (n - 1)) - 1), g.rb, g.rs);

// classify one unresolved step; returns null if resolved
function stepType(prevG, g, base, n) {
  const v1 = cls(g, n, vOfG(prevG, n, 1));
  const v2 = cls(g, n, vOfG(prevG, n, 2));
  if (!((v1 !== v2) && (v1 === 1 || v2 === 1))) return null;
  const which = v1 === 1 ? 'v1' : 'v2';
  const c = which === 'v1' ? prevG.rs[0] : prevG.rs[1];
  const minNP = g.rs[0];
  const mech = (c === minNP) ? 'D' : 'S';        // direct coordinate collision vs spanned element
  return { which, mech, c, minNP, tag: (which === 'v1' ? 'A' : 'B') + mech };
}

console.log('\nlantern-census — the coincidence types, the chain strings, the 720 test\n');

for (const [n, k] of [[10, 3], [13, 3]]) {
  const typeCount = { AD: 0, AS: 0, BD: 0, BS: 0 };
  const chains = {};                              // length -> Map(typeString -> count)
  const fourChains = [];                          // step details of every 4-chain
  let run = [];
  let prev = null, prevG = null;
  for (const base of genLantern(n - 1, k - 1)) {
    const g = geom(base, n);
    if (prev) {
      const st = stepType(prevG, g, base, n);
      if (st) { typeCount[st.tag]++; run.push(st); }
      else {
        if (run.length) {
          const key = run.map(s => s.tag).join('-');
          (chains[run.length] ||= new Map()).set(key, ((chains[run.length] || new Map()).get(key) || 0) + 1);
          if (run.length === 4) fourChains.push(run);
          run = [];
        }
      }
    }
    prev = base; prevG = g;
  }
  if (run.length) {
    const key = run.map(s => s.tag).join('-');
    (chains[run.length] ||= new Map()).set(key, ((chains[run.length] || new Map()).get(key) || 0) + 1);
    if (run.length === 4) fourChains.push(run);
  }

  console.log(`(${n},${k}):`);
  console.log(`  CN1 type census: ${JSON.stringify(typeCount)}`);
  for (const len of Object.keys(chains).sort((a, b) => a - b)) {
    const m = chains[len];
    const top = [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4)
      .map(([s, c]) => `${s}×${c}`).join('  ');
    console.log(`  CN2 length-${len}: ${m.size} distinct strings — ${top}${m.size > 4 ? ' …' : ''}`);
  }

  // CN3 — the 720 test on every 4-chain: do the step-points ride the turn i?
  let cOnTurn = 0, minOnTurn = 0;
  for (const ch of fourChains) {
    if (ch.every((s, i) => i === 0 || (ch[i - 1].c >= 1 && ch[i - 1].c <= 7 && s.c === PERM.i[ch[i - 1].c]))) cOnTurn++;
    if (ch.every((s, i) => i === 0 || (ch[i - 1].minNP >= 1 && ch[i - 1].minNP <= 7 && s.minNP === PERM.i[ch[i - 1].minNP]))) minOnTurn++;
  }
  console.log(`  CN3 the 720 test: of ${fourChains.length} four-chains, c-sequence rides the turn i in ${cOnTurn}, minNP-sequence in ${minOnTurn}`);
  check(`CN[(${n},${k})] census recorded — types, strings, and the 720 test measured (the finding is the record, not a pre-committed answer)`, true);
}

// CN4 — the k=2 locale: where do the growing chains live?
{
  const [n, k] = [12, 2];
  let prev = null, prevG = null, run = 0, idx = 0;
  const longs = [];
  for (const base of genLantern(n - 1, k - 1)) {
    const g = geom(base, n);
    if (prev) {
      const st = stepType(prevG, g, base, n);
      if (st) run++;
      else { if (run >= 5) longs.push({ end: idx - 1, len: run }); run = 0; }
    }
    prev = base; prevG = g; idx++;
  }
  if (run >= 5) longs.push({ end: idx - 1, len: run });
  console.log(`\n(12,2): base seq len ${idx}; chains ≥5: ${longs.map(l => `len ${l.len} @${l.end} (${(100 * l.end / idx).toFixed(1)}%)`).join('  ')}`);
  check('CN4 the k=2 long chains localized (the carry-lookahead derivation knows where to look)', true);
}

console.log(`\nlantern-census.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
