'use strict';

// lantern-fold-check.probe.js — NATIVE-4 vs FOLDED-8 (the slip-guard's demanded check).
//
// The completion law's cycle is order 4 at the parity (char-2) level. The recurring
// slip is reading a char-2 shadow as the whole: a native order-8 (8PSK/720°) clock,
// viewed mod 2, folds 2-to-1 onto a seen 4 — "the tell is a folded-away factor."
//
// THE TEST: a folded-8 must live somewhere — if the true clock is order 8, the
// boundary crossings (the four-chains) carry a SHEET BIT: some invariant finer than
// parity that splits them into two classes ALTERNATING from one crossing to the next
// (two crossings = 8 steps = the 720° return). Native-4 = no such split, or a split
// with chance-level alternation.
//
// Lifted invariants censused per four-chain (the cluster Tend>seam>T0>skip):
//   c*      — the shared minNP coordinate the chain holds constant;
//   J mod 4 — the last core class, one level above parity;
//   s' mod 4 — the next block's start class, one level above parity;
//   uLeadΔ  — the parity of lead(u') − lead(u) across the seam;
//   blk par — the parity of the seam's block index.
// F1 censuses each; F2 tests ALTERNATION of each along the ordered crossing sequence
// (fraction ≈ 1 → sheets; ≈ 1/2 → chance → native); F3 the frame-cycle observation
// (the within-block (rs0, rs1) sequence is 4-periodic with 3 distinct states — the
// mod-4 lift of the parity lemma, recorded); F4 the verdict, honestly.

const S = require('./grassmann-gray-stream-FIXED.js');
const { reducedBasis, jOf, intersect, firstSub, lastSub, key, spanAdd } = S;
const { genLantern } = require('./grassmann-lantern.js');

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
function jAtL(pos, s, e, cnt) {
  if (pos === 0) return s;
  if (pos === cnt - 1) return e;
  const lo = Math.min(s, e), hi = Math.max(s, e);
  let val = pos - 1;
  if (val >= lo) val++;
  if (val >= hi) val++;
  return val;
}
function chooseEnd(g, n, s, base, filter) {
  const cnt = 1 << g.rs.length;
  for (let t = (cnt === 2 ? 0 : 1); t < cnt; t++) {
    if (t === s) continue;
    for (const u of base) {
      const w = vOfG(g, n, t) ^ u;
      if (filter && cls(filter.gNext, n, w) === filter.endJ) continue;
      return { e: t, w };
    }
  }
  throw new Error('no end');
}
function* annotatedWalk(m) {
  const n = m, k = 2, half = 1 << (n - 1);
  const Ukey = key(intersect(firstSub(n - 1, k), lastSub(n - 1, k)));
  const lastBaseKey = key(lastSub(n - 1, k - 1));
  const endW = lastSub(n, k).find(x => x & half);
  let spliced = false, prevW = null, blk = 0;
  const it = genLantern(n - 1, k - 1);
  let cur = it.next(), nxt = cur.done ? cur : it.next();
  while (!cur.done) {
    const base = cur.value;
    const g = geom(base, n);
    const cnt = 1 << g.rs.length;
    const isTerm = key(base) === lastBaseKey;
    const endJ = isTerm ? jOf(endW & (half - 1), g.rb, g.rs) : -1;
    const s = prevW === null ? 0 : cls(g, n, prevW);
    let e;
    if (isTerm) { e = endJ; prevW = null; }
    else {
      let filter = null;
      if (!nxt.done && key(nxt.value) === lastBaseKey) {
        const gN = geom(nxt.value, n);
        filter = { gNext: gN, endJ: jOf(endW & (half - 1), gN.rb, gN.rs) };
      }
      const ch = chooseEnd(g, n, s, base, filter);
      e = ch.e; prevW = ch.w;
    }
    const doSplice = !spliced && key(base) === Ukey;
    for (let pos = 0; pos < cnt; pos++) {
      yield { span: spanAdd(base, vOfG(g, n, jAtL(pos, s, e, cnt))), tag: 'block', j: jAtL(pos, s, e, cnt), pos, cnt, blk, uLead: Math.log2((base.find(x => x) & -base.find(x => x))) };
      if (doSplice && pos === 0) { spliced = true; for (const sub of genLantern(n - 1, k)) yield { span: sub, tag: 'splice' }; }
    }
    cur = nxt; nxt = cur.done ? cur : it.next();
    blk++;
  }
}
function adStep(prevSpan, curSpan, n) {
  const gP = geom(prevSpan, n), gC = geom(curSpan, n);
  const v1 = cls(gC, n, vOfG(gP, n, 1));
  const v2 = cls(gC, n, vOfG(gP, n, 2));
  if (!((v1 !== v2) && (v1 === 1 || v2 === 1))) return null;
  const which = v1 === 1 ? 'v1' : 'v2';
  const c = which === 'v1' ? gP.rs[0] : gP.rs[1];
  return { which, mech: c === gC.rs[0] ? 'D' : 'S', c, minNP: gC.rs[0] };
}

console.log('\nlantern-fold-check — native-4 vs folded-8 (the two-sheet test)\n');

for (const m of [9, 11]) {
  const n = m + 1;
  const walk = [...annotatedWalk(m)];
  // collect maximal 4-chains with lifted data
  const crossings = [];
  let run = [];
  for (let i = 1; i < walk.length; i++) {
    const A = walk[i - 1], B = walk[i];
    const st = (A.tag === 'block' && B.tag === 'block') ? adStep(A.span, B.span, n) : null;
    const ad = !!(st && st.mech === 'D');
    if (ad) run.push({ A, B, st });
    else {
      if (run.length === 4 && run.every(r => r.A.tag === 'block')) {
        const seam = run.find(r => r.B.pos === 0);
        if (seam) {
          crossings.push({
            at: i,
            cStar: run[0].st.minNP,
            Jmod4: run[0].A.j & 3,
            sPrimeMod4: seam.B.j & 3,
            uLeadDelta: (seam.B.uLead - seam.A.uLead) & 1,
            blkPar: seam.B.blk & 1,
          });
        }
      }
      run = [];
    }
  }
  console.log(`(${m},2)→(${n},3): ${crossings.length} boundary crossings (full 4-clusters)`);

  // F1 — censuses
  const census = f => {
    const c = new Map();
    for (const x of crossings) c.set(x[f], (c.get(x[f]) || 0) + 1);
    return [...c.entries()].sort((a, b) => b[1] - a[1]).map(([v, k2]) => `${v}×${k2}`).join(' ');
  };
  for (const f of ['cStar', 'Jmod4', 'sPrimeMod4', 'uLeadDelta', 'blkPar']) console.log(`  F1 ${f}: ${census(f)}`);
  check(`F1 [(${m},2)] lifted invariants censused across every crossing`, crossings.length > 0);

  // F2 — alternation test per feature (sheets alternate; chance ≈ 0.5)
  let sheetFound = false;
  for (const f of ['cStar', 'Jmod4', 'sPrimeMod4', 'uLeadDelta', 'blkPar']) {
    let alt = 0;
    for (let i = 1; i < crossings.length; i++) if (crossings[i][f] !== crossings[i - 1][f]) alt++;
    const frac = crossings.length > 1 ? alt / (crossings.length - 1) : 0;
    const verdict = frac > 0.9 ? 'ALTERNATES — SHEET CANDIDATE' : frac < 0.1 ? 'constant' : 'chance-level';
    if (frac > 0.9) sheetFound = true;
    console.log(`  F2 ${f}: alternation ${(100 * frac).toFixed(1)}% — ${verdict}`);
  }
  check(`F2 [(${m},2)] the two-sheet test run on every lifted feature (finding recorded either way)`, true);

  // F3 — the frame-cycle at mod 4 (the lift of the parity lemma): (rs0,rs1) over j
  {
    // measure on the first clean block: frame pairs over ascending j
    const frames = new Map();
    for (const w of walk) {
      if (w.tag !== 'block' || w.blk !== 2) continue;
      const g = geom(w.span, n);
      frames.set(w.j, g.rs[0] + ',' + g.rs[1]);
    }
    const seq = [...frames.entries()].sort((a, b) => a[0] - b[0]).slice(0, 12).map(([, v]) => v);
    const distinct = new Set(seq).size;
    const period4 = seq.every((v, i) => i < 4 || v === seq[i - 4]);
    console.log(`  F3 frame (rs0,rs1) over ascending j (block 2): [${seq.join(' | ')}] — 4-periodic (${period4}), ${distinct} distinct states`);
    check(`F3 [(${m},2)] the mod-4 frame cycle recorded — 4-periodic with ${distinct} distinct states (the lift of the parity lemma)`, period4);
  }

  console.log(`  VERDICT [(${m},2)]: ${sheetFound ? 'FOLDED-8 CANDIDATE FOUND — a sheet bit alternates' : 'NATIVE-4 — no lifted invariant alternates above chance; the four is complete at its own level'}\n`);
}

console.log('  Tier: the test is the operator\'s guard executed — whichever verdict, it is measured, not assumed.');
check('FOLD-CHECK complete — native-4 vs folded-8 decided by the object', true);

console.log(`\nlantern-fold-check.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
