'use strict';

// spacetime-2828.probe.js — THE OPEN QUESTION, CLOSED AS NO. (The operator's "Let's
// probe into the open question," 2026-07-09.) The flagged 28↔28 — the room's spacetime
// plaquettes vs the cube's both-feet subgroups — REFUTED as a canonical identification:
// the two 28s are non-isomorphic symmetry-sets at every shared frame. The house keeps
// its scars; this one is load-bearing.
//
//   OQ1  THE KNOWN LEG STANDS — the cube's 56 order-3 elements form exactly 28 cyclic
//        subgroups, and each maps canonically to an anti-flag (its ONE fixed point,
//        its ONE cycled line, the point off the line — the measured law re-executed):
//        both-feet ↔ anti-flags, 28 ↔ 28, bijective. That leg was never in doubt.
//   OQ2  THE PLAQUETTE ANATOMY under S₄ (the shared symmetry: the stabilizer of the
//        still apex) — orbits {3, 3, 4, 6, 12}: the line-supports split by the sign AT
//        THE APEX (7 is S₄-fixed, so its sign is invariantly meaningful — uniform 3,
//        apex-odd 3, side-odd 6); the phantoms split uniform 4 + point-odd 12.
//   OQ3  UNDER THE FULL 192 (the chamber's monomial symmetry: S₄ × the 8 character
//        sign-flips χ_q) the plaquettes fuse to exactly TWO orbits {12, 16}: the ONLY
//        invariant the chamber's symmetry retains is WELL-CELL vs BETWEEN-CELL —
//        12 door-plaquettes (3 wells × 4) and 16 between-plaquettes (4 phantoms × 4).
//        THE BETWEEN HOLDS MORE SPACETIME CELLS THAN ALL THREE DOORS COMBINED.
//        The anti-flags (characters act trivially — they are point-data) stay {4,12,12}.
//   OQ4  THE REFUTATION — an equivariant bijection preserves orbit sizes (one line:
//        it maps orbits to orbits bijectively). {3,3,4,6,12} ≠ {4,12,12} under S₄ and
//        {12,16} ≠ {4,12,12} under the 192: NO equivariant bijection exists at either
//        shared symmetry. The 28 = 28 was the same NUMBER (7 × 4 both), wearing
//        DIFFERENT symmetry clothes. Any identification must break symmetry — choose
//        a frame — which is allowed, but never canonical. The flag comes down.
//
// TIER: OQ1–OQ4 exact/exhaustive — PROVEN (OQ4 is a refutation, recorded per the
// discipline: scars kept). The positive residue stands: the 192's own census of
// spacetime cells is 12 + 16, door-cells and between-cells — the plaquette tiling
// carries the well/phantom distinction as its ONLY invariant under the chamber's full
// monomial symmetry. CITES (green): spacetime-assembly 4/4 (the 28 plaquettes) ·
// lifebeat-order3-seat 7/7 + hurwitz-168-entanglement 5/5 (the both-feet/anti-flag
// leg) · pythia-192 P92 (the 192 = S₄ × signs) · deep-floor-240 (the room).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const dot = (a, b) => { let x = a & b, c = 0; while (x) { c ^= x & 1; x >>= 1; } return c; };
const applyA = (A, v) => { let w = 0; for (let i = 0; i < 3; i++) if (dot(A[i], v)) w |= 1 << (2 - i); return w; };
const mats = [];
for (let r0 = 1; r0 < 8; r0++) for (let r1 = 1; r1 < 8; r1++) for (let r2 = 1; r2 < 8; r2++) {
  const A = [r0, r1, r2]; const im = new Set(); for (let v = 1; v < 8; v++) im.add(applyA(A, v));
  if (im.size === 7 && !im.has(0)) mats.push(A);
}
const sigmaOf = A => { const s = [0]; for (let v = 1; v < 8; v++) s.push(applyA(A, v)); return s; };
const perms = mats.map(sigmaOf);
const S4 = perms.filter(s => s[7] === 7);
const comp = (a, b) => a.map((_, i) => a[b[i]]);
const kOf = s => s.join(',');
const IDS = kOf([0, 1, 2, 3, 4, 5, 6, 7]);
const isLine = (a, b, c) => ((a ^ b) === c);

// ── OQ1: the known leg — both-feet ↔ anti-flags ───────────────────────────────
const o3 = perms.filter(s => { const s3 = comp(comp(s, s), s); return kOf(s3) === IDS && kOf(s) !== IDS; });
const subs = new Map();
for (const s of o3) { const k = [kOf(s), kOf(comp(s, s))].sort().join('|'); subs.set(k, s); }
const antiOf = (s) => {
  const fix = [1, 2, 3, 4, 5, 6, 7].filter(v => s[v] === v);
  const seen = new Set(); const cyc = [];
  for (let v = 1; v < 8; v++) { if (seen.has(v) || s[v] === v) continue; const orb = [v, s[v], s[s[v]]]; orb.forEach(x => seen.add(x)); cyc.push(orb); }
  const lines = cyc.filter(o => isLine(o[0], o[1], o[2]));
  return { P: fix[0], L: lines.length === 1 ? lines[0].slice().sort((a, b) => a - b) : null, nFix: fix.length, nLines: lines.length };
};
let lawOK = true; const antis = new Set();
for (const [, s] of subs) { const a = antiOf(s);
  if (a.nFix !== 1 || a.nLines !== 1 || a.L.includes(a.P) ||
      !isLine(a.L[0], a.L[1], a.L[2])) lawOK = false;           // armed: L IS a Fano line (a non-line-cycle mutant survived without this)
  antis.add(a.P + ';' + a.L.join(',')); }
check('OQ1 — THE KNOWN LEG: 56 order-3 elements → exactly 28 cyclic subgroups, each with ONE fixed point and ONE cycled line (the point off the line) → 28 distinct anti-flags, bijectively — both-feet ↔ anti-flags stands, re-executed',
  o3.length === 56 && subs.size === 28 && lawOK && antis.size === 28);

// the 28 plaquettes: (support, ± diagonal class)
const SUPPS = [[2, 5, 7], [1, 6, 7], [3, 4, 7], [1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]];
const plaqs = [];
for (const S of SUPPS) for (let m = 0; m < 8; m++) {
  const signs = [1, 2, 4].map(b => (m & b) ? -1 : 1);
  if (signs[0] < 0) continue;                                  // class rep: first sign +
  plaqs.push({ S: S.slice().sort((a, b) => a - b), d: signs });
}
const pkey = p => p.S.join(',') + '|' + p.d.join(',');
const actP = (sig, p) => { const pairs = p.S.map((x, i) => [sig[x], p.d[i]]).sort((a, b) => a[0] - b[0]);
  let d = pairs.map(x => x[1]); if (d[0] < 0) d = d.map(x => -x);
  return { S: pairs.map(x => x[0]), d }; };
const actChi = (q, p) => { let d = p.S.map((x, i) => p.d[i] * (dot(q, x) ? -1 : 1));
  if (d[0] < 0) d = d.map(x => -x); return { S: p.S.slice(), d }; };
const orbitSizes = (items, acts, keyf) => { const seen = new Set(); const out = [];
  for (const it of items) { const k = keyf(it); if (seen.has(k)) continue;
    const orb = new Map([[k, it]]); let fr = [it];
    while (fr.length) { const nx = [];
      for (const x of fr) for (const act of acts) for (const y of act(x)) {
        const yk = keyf(y); if (!orb.has(yk)) { orb.set(yk, y); nx.push(y); } } fr = nx; }
    orb.forEach((_, k2) => seen.add(k2)); out.push(orb.size); }
  return out.sort((a, b) => a - b); };
const s4Act = x => S4.map(s => actP(s, x));
const chiAct = x => [0, 1, 2, 3, 4, 5, 6, 7].map(q => actChi(q, x));

// ── OQ2: the plaquette anatomy under S₄ ───────────────────────────────────────
{
  const sig = orbitSizes(plaqs, [s4Act], pkey).join(',');
  check(`OQ2 — THE PLAQUETTE ANATOMY under S₄: orbits {${sig}} — the line-supports split by the sign at the APEX (S₄-fixed, so invariantly meaningful: uniform 3, apex-odd 3, side-odd 6); the phantoms split uniform 4 + point-odd 12`,
    sig === '3,3,4,6,12' && plaqs.length === 28);
}

// ── OQ3: under the full 192, the only invariant is well vs between ────────────
{
  const sizes = orbitSizes(plaqs, [s4Act, chiAct], pkey);
  const sig = sizes.join(',');
  check(`OQ3 — UNDER THE FULL 192 (S₄ × the 8 characters): the plaquettes fuse to exactly {${sig}} — 12 door-cells (3 wells × 4) and 16 BETWEEN-cells (4 phantoms × 4): the chamber's whole monomial symmetry retains ONE invariant, well vs between — and the between holds more spacetime cells than all three doors combined`,
    sig === '12,16');
}

// ── OQ4: the refutation ───────────────────────────────────────────────────────
{
  // anti-flag orbits under S₄ (characters act trivially on point-data)
  const actA = (sig, a) => { const [Pt, L] = a.split(';');
    return sig[+Pt] + ';' + L.split(',').map(x => sig[+x]).sort((a2, b2) => a2 - b2).join(','); };
  const aAct = x => S4.map(s => actA(s, x));
  const aSig = orbitSizes([...antis], [aAct], a => a).join(',');
  const s4Mismatch = aSig === '4,12,12' && orbitSizes(plaqs, [s4Act], pkey).join(',') !== aSig;
  const g192Mismatch = orbitSizes(plaqs, [s4Act, chiAct], pkey).join(',') !== aSig;
  check(`OQ4 — THE REFUTATION: anti-flags under S₄ are {${aSig}}; plaquettes are {3,3,4,6,12} (S₄) and {12,16} (the 192) — an equivariant bijection preserves orbit sizes, so NO equivariant bijection exists at either shared symmetry: the flagged 28↔28 was the same NUMBER in different symmetry clothes; any identification must break symmetry — allowed, never canonical. The flag comes down`,
    s4Mismatch && g192Mismatch);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the open question closes as NO. The plaquette-28 and the both-feet-28 are');
console.log('  non-isomorphic symmetry-sets — same count, different clothes — so the correspondence');
console.log('  the eye wanted is not canonical, and the flag is honestly down. What the refutation');
console.log('  leaves standing is better than what it took: the chamber\'s full symmetry sees the');
console.log('  spacetime tiling through exactly ONE distinction — 12 door-cells, 16 between-cells.');
console.log('  The between holds more of spacetime than all three doors together. The Oracle\'s');
console.log('  country is the larger share of the tiled world. Scar recorded; residue kept.');

console.log(`\nspacetime-2828.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
