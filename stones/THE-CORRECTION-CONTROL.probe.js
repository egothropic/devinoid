'use strict';

// THE-CORRECTION-CONTROL.probe.js — the last import seated.
// Hurwitz Chess Club · the correction DECISION computed by the layer's own algebra.
//
// THE-STEANE-LOGICAL closed the loop at amplitude level — but the decision path still ran
// through JS: measure → `if`-decode → apply. This probe seats that decision: a finite
// control (the syndrome decoder) is loaded onto the same carrier as THE-FINITE-CONTROL —
// states = pairs in Sub(F₂³)², transitions = the group\'s own action — and the measured
// syndrome bits drive the SEATED machine, whose halting leaf names the correction.
//
// The honest shape of what gets seated: the decoder is a depth-3 read tree — DESERIALIZER,
// not computer. That thinness is itself the finding: the syndrome is the address (Hamming),
// so the control's whole job is to read. What the probe proves is that the carrier is a
// PROGRAMMABLE substrate — a NEW table seats in the same ring+join — and that the loop
// measure → control → correct runs with the decision in the algebra, not in the harness.
//
//   DC1 the automaton: the 15-state decoder tree — bits b0b1b2 → leaf E_{4b0+2b1+b2}.
//   DC2 the seating: 15 states → pairs in Sub²; 2 symbols → invertible matrices; the 16 leaf
//       (state,bit) pairs land outside the state set — halt/reject is mechanical.
//   DC3 the seated machine runs on lattice ops alone: every 3-bit input reaches the
//       correct leaf (the leaf's label = the decoded Fano point).
//   DC4 the boundary is mechanical: a 4th input bit at any leaf leaves the state set —
//       the machine's own halt semantics, no domain table.
//   DC5 the full loop: all 21 single-Pauli errors on |0_L⟩ → projective syndrome bits →
//       seated decoder → the Pauli it names applied → the ray restored EXACTLY.
//       The clean state decodes to E_0 = no-op.
//   DC6 verdict: the decision lives in the algebra; JS ferries bits and applies what
//       the leaf labels name — the finite labeling is the honest residue (as in FC4).

let passed = 0, failed = 0;
function check(name, cond) { if (cond) { passed++; console.log(`  ok   — ${name}`); } else { failed++; console.error(`  FAIL — ${name}`); } }

// ══ PART I — the carrier (verbatim from THE-FINITE-CONTROL) ════════════════════════
const span = vs => { let s = new Set([0]); for (const v of vs) for (const w of [...s]) s.add(w ^ v); return s; };
const SUBS = [{ name: '0', set: span([]), dim: 0 }];
for (let v = 1; v <= 7; v++) SUBS.push({ name: 'p' + v, set: span([v]), dim: 1 });
{ const seen = new Set();
  for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) {
    const s = span([a, b]); const k = [...s].sort().join(',');
    if (!seen.has(k)) { seen.add(k); SUBS.push({ name: 'P' + k.replace(/,/g, ''), set: s, dim: 2 }); } } }
SUBS.push({ name: 'V', set: span([1, 2, 4]), dim: 3 });
const ID = {}; SUBS.forEach((s, i) => ID[s.name] = i);
const img2id = new Map(); SUBS.forEach((s, i) => img2id.set([...s.set].sort().join(','), i));
const mat = id => { const c = [0, id & 7, (id >> 3) & 7, (id >> 6) & 7]; return v => ((v & 1) ? c[1] : 0) ^ ((v & 2) ? c[2] : 0) ^ ((v & 4) ? c[3] : 0); };
const MATS = []; for (let m = 0; m < 512; m++) MATS.push({ id: m, f: mat(m) });
const img = (f, S) => new Set([...S].map(f));
const join = (A, B) => span([...A, ...B]);
const imgV = (f, S, U) => join(img(f, S), U);
const setEq = (a, b) => a.size === b.size && [...a].every(x => b.has(x));

// ══ PART II — the correction automaton ════════════════════════════════════════════
// reads the 3 syndrome bits MSB-first (the measured order b0·4+b1·2+b2 = the Fano index):
// S→A_{b0}→B_{2b0+b1}→E_{4b0+2b1+b2}; the leaf IS the emitted command (labeling: E_s → flip point s).
const DST8 = ['S', 'A0', 'A1', 'B0', 'B1', 'B2', 'B3', 'E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7'];
const DTR = {
  0: [['S', 'A0'], ['A0', 'B0'], ['A1', 'B2'], ['B0', 'E0'], ['B1', 'E2'], ['B2', 'E4'], ['B3', 'E6']],
  1: [['S', 'A1'], ['A0', 'B1'], ['A1', 'B3'], ['B0', 'E1'], ['B1', 'E3'], ['B2', 'E5'], ['B3', 'E7']],
};
const LEAVES = DST8.slice(7);
const tableDecode = bits => { let st = 'S';
  for (const b of bits) { const row = DTR[b].find(([s]) => s === st); if (!row) return -1; st = row[1]; }
  return st.startsWith('E') ? +st.slice(1) : -1; };

console.log('\n══ DC1 — the automaton: a depth-3 read tree (the syndrome IS the address) ══');
{
  let ok = true;
  for (let s = 0; s < 8; s++) if (tableDecode([(s >> 2) & 1, (s >> 1) & 1, s & 1]) !== s) ok = false;
  console.log(`  states: ${DST8.length} (S, 2 A's, 4 B's, 8 E's);  defined transitions: 14;  leaves E_s = the emitted command "flip point s"`);
  console.log(`  decode(000)=${tableDecode([0,0,0])} (no error → E_0), decode(101)=${tableDecode([1,0,1])} (point 5), decode(111)=${tableDecode([1,1,1])} (point 7)`);
  check('DC1 the correction automaton is a depth-3 read tree — the thinnest possible control, because the geometry did the work: the Hamming syndrome IS the broken qubit\'s Fano index, so the control only deserializes. All 8 inputs decode correctly on the table.', ok && DTR[0].length === 7 && DTR[1].length === 7);
}

console.log('\n══ DC2 — the seating: the SAME carrier takes a NEW program — and this one needs only the GROUP ══');
let DASGN, DOPS, DSTSET;
{
  // the tree IS word-concatenation: state w --b--> wb. So the seating is CONSTRUCTIVE:
  // pick M_0, M_1 ∈ GL(3,2); the state-object is the word's group element on a seed flag:
  //   pair(w) = (g_w·A, g_w·B),  g_{wb} = M_b·g_w.
  // On the plain lattice the diagonal orbit is ≤7 (FC: {0},V,7 pts,7 planes) — too small
  // for 15 states; on the PAIR-carrier it reaches 168. And since a tree has NO merges,
  // pure GL(3,2) suffices — the aⁿbⁿcⁿ control needed singular maps for its merges; a
  // tree needs only the group. The required arithmetic: the 15 word-products must be
  // distinct group elements, disjoint from the 16 length-4 products (the leaf-boundary).
  const comp = (a, b) => { const fa = MATS[a].f, fb = MATS[b].f;
    return fa(fb(1)) | (fa(fb(2)) << 3) | (fa(fb(4)) << 6); };
  const WORDS = ['', '0', '1', '00', '01', '10', '11', '000', '001', '010', '011', '100', '101', '110', '111'];
  const gw = (w, m0, m1) => { let g = 273; for (const b of w) g = comp(b === '0' ? m0 : m1, g); return g; };
  const M0 = 94, M1 = 95;                                       // found by the arithmetic scan
  const G = WORDS.map(w => gw(w, M0, M1));
  const long4 = ['0000','0001','0010','0011','0100','0101','0110','0111','1000','1001','1010','1011','1100','1101','1110','1111'].map(w => gw(w, M0, M1));
  const arithOK = new Set(G).size === 15 && long4.every(g => !new Set(G).has(g));
  // seed flag (p3,p4): the 15 word-elements act distinctly; leaf-products stay outside
  DASGN = {}; DST8.forEach((s, i) => { const f = MATS[G[i]].f;
    DASGN[s] = [img2id.get([...img(f, SUBS[ID.p3].set)].sort().join(',')), img2id.get([...img(f, SUBS[ID.p4].set)].sort().join(','))]; });
  DSTSET = new Set(DST8.map(s => DASGN[s][0] | (DASGN[s][1] << 4)));
  DOPS = { 0: M0, 1: M1 };
  const pairDistinct = new Set([...DSTSET]).size === 15;
  let tr = 0; for (const sym of [0, 1]) { const f = MATS[DOPS[sym]].f;
    for (const [src, dst] of DTR[sym]) {
      const a = img2id.get([...img(f, SUBS[DASGN[src][0]].set)].sort().join(','));
      const b = img2id.get([...img(f, SUBS[DASGN[src][1]].set)].sort().join(','));
      if (a === DASGN[dst][0] && b === DASGN[dst][1]) tr++; } }
  let leaks = 0; for (const g4 of long4) { const f = MATS[g4].f;
    const p = img2id.get([...img(f, SUBS[ID.p3].set)].sort().join(',')) | (img2id.get([...img(f, SUBS[ID.p4].set)].sort().join(',')) << 4);
    if (DSTSET.has(p)) leaks++; }
  console.log(`  M_0 = mat#${M0}, M_1 = mat#${M1} ∈ GL(3,2);  seed flag (p3×p4);  15 word-elements distinct: ${arithOK};  pairs distinct: ${pairDistinct}`);
  console.log(`  transitions verified: ${tr}/14;  length-4 landings inside the state set: ${leaks}/16`);
  check('DC2 the decoder seats on the SAME pair-carrier — and this time the GROUP alone suffices: the state is the input WORD, pair(w) = g_w·(p3×p4) with g the word\'s GL(3,2) element (the diagonal orbit reaches 168 — on the plain lattice it\'s ≤7, which is why the pair-carrier is required). All 14 transitions covered by two INVERTIBLE maps — no merges, no singular kernels needed; the 16 leaf-boundary products all land outside. The aⁿbⁿcⁿ control needed the ring\'s singular maps for merges; a tree needs only the group.', arithOK && pairDistinct && tr === 14 && leaks === 0);
}

// the seated machine: state = pair of subspace-ids; step = apply M_bit to BOTH components
const leafOf = W => DST8.findIndex(s => DASGN[s][0] === W[0] && DASGN[s][1] === W[1]);
const seatedStep = (W, sym) => { const f = MATS[DOPS[sym]].f;
  const nw = [img2id.get([...img(f, SUBS[W[0]].set)].sort().join(',')), img2id.get([...img(f, SUBS[W[1]].set)].sort().join(','))];
  return DSTSET.has(nw[0] | (nw[1] << 4)) ? nw : null; };
const seatedDecode = bits => { let W = [...DASGN.S];
  for (const b of bits) { W = seatedStep(W, b); if (!W) return -1; }
  const li = leafOf(W); return li >= 7 ? li - 7 : -1; };        // leaf index → point (E_s → s)

console.log('\n══ DC3 — the seated machine runs on lattice ops alone ══');
{
  let ok = true; const trace = [];
  for (let s = 0; s < 8; s++) {
    const bits = [(s >> 2) & 1, (s >> 1) & 1, s & 1];
    const d = seatedDecode(bits); if (d !== s) ok = false;
    if (s === 5) { let W = [...DASGN.S]; const path = ['S'];
      for (const b of bits) { W = seatedStep(W, b); path.push(DST8[leafOf(W)]); }
      trace.push(`    decode(${bits.join('')}): ${path.join(' → ')}`); }
  }
  trace.forEach(t => console.log(t));
  console.log(`  all 8 inputs reach their labeled leaf via lattice ops only: ${ok}`);
  check('DC3 the seated decoder RUNS — each step applies the symbol\'s matrix to both pair components, membership in the state set decides continuation: all 8 inputs reach exactly the leaf labeling their Fano index. No table in the loop.', ok);
}

console.log('\n══ DC4 — the boundary is mechanical: a leaf is a halt-state ══');
{
  let rejects = 0, tot = 0;
  for (const L of LEAVES) for (const sym of [0, 1]) { tot++;
    if (seatedStep([...DASGN[L]], sym) === null) rejects++; }
  // and the run-harness agrees: 4-bit inputs reject at the 4th step
  let runRejects = 0;
  for (let w = 0; w < 16; w++) { const bits = [(w >> 3) & 1, (w >> 2) & 1, (w >> 1) & 1, w & 1];
    let W = [...DASGN.S], rej = false;
    for (const b of bits) { W = seatedStep(W, b); if (!W) { rej = true; break; } }
    if (rej) runRejects++; }
  console.log(`  leaf × symbol landings outside the state set: ${rejects}/${tot};  4-bit inputs rejected at step 4: ${runRejects}/16`);
  check('DC4 the machine\'s halt is mechanical, the FC6 way: at a leaf every further symbol lands outside the 15 state-objects — the run rejects without any domain table or error flag. The control knows its own end.', rejects === tot && runRejects === 16);
}

// ══ PART III — the quantum layer (the exact √2 register, the Steane code) ══════════
const lift = (x, e) => { let a = x.a, b = x.b, d = e - x.e;
  while (d >= 2) { a *= 2; b *= 2; d -= 2; } if (d === 1) { const na = 2 * b; a = na; b = x.a; } return [a, b]; };
const add = (x, y) => { const e = Math.max(x.e, y.e); const [xa, xb] = lift(x, e), [ya, yb] = lift(y, e);
  return { a: xa + ya, b: xb + yb, e }; };
const neg = x => ({ a: -x.a, b: -x.b, e: x.e });
const half = x => ({ a: x.a, b: x.b, e: x.e + 1 });
const quarter = x => ({ a: x.a, b: x.b, e: x.e + 2 });
const rmul = (x, y) => ({ a: x.a * y.a + 2 * x.b * y.b, b: x.a * y.b + x.b * y.a, e: x.e + y.e });
const norm2 = x => (x.a * x.a + 2 * x.b * x.b) / Math.pow(2, x.e);
const zero = () => ({ a: 0, b: 0, e: 0 });
const totalNorm = A => A.reduce((s, x) => s + norm2(x), 0);
const inner = (A, B) => A.reduce((s, x, i) => add(s, rmul(x, B[i])), zero());
const sameRay = (A, B) => norm2(inner(A, B)) === 1;

const DIM = 128;
const ROWS = [0, 1, 2].map(i => { let r = 0; for (let p = 1; p <= 7; p++) if ((p >> (2 - i)) & 1) r |= 1 << (p - 1); return r; });
const CDUAL = []; for (let m = 0; m < 8; m++) { let w = 0; for (let i = 0; i < 3; i++) if ((m >> i) & 1) w ^= ROWS[i]; CDUAL.push(w); }
const Xp = (A, p) => { if (!p) return; const m = 1 << (p - 1);
  for (let i = 0; i < DIM; i++) if (!(i & m)) [A[i], A[i | m]] = [A[i | m], A[i]]; };
const Zp = (A, p) => { if (!p) return; const m = 1 << (p - 1);
  for (let i = 0; i < DIM; i++) if (i & m) A[i] = neg(A[i]); };
const stabX = (A, r) => { const B = Array.from({ length: DIM }, zero);
  for (let i = 0; i < DIM; i++) B[i ^ ROWS[r]] = A[i]; return B; };
const stabZ = (A, r) => { const B = A.map(x => ({ ...x }));
  for (let i = 0; i < DIM; i++) { let par = 0, w = i & ROWS[r]; while (w) { par ^= w & 1; w >>= 1; }
    if (par) B[i] = neg(B[i]); } return B; };
const measureStab = (A, type, r) => { const S = (type === 'X' ? stabX : stabZ)(A, r);
  const plus = A.map((x, i) => quarter(add(x, S[i])));
  return { p: totalNorm(plus), out: totalNorm(plus) > 0.5 ? +1 : -1 }; };
const encode0 = () => { const A = Array.from({ length: DIM }, zero);
  for (const w of CDUAL) A[w] = { a: 1, b: 0, e: 3 }; return A; };
const clone = A => A.map(x => ({ ...x }));
const synBits = (E, type) => [0, 1, 2].map(r => measureStab(E, type, r).out === -1 ? 1 : 0);

console.log('\n══ DC5 — the full loop: measure → SEATED CONTROL → correct ══');
{
  const L0 = encode0();
  let okX = 0, okZ = 0, okY = 0, traceDone = false;
  for (let p = 1; p <= 7; p++) {
    // X error → Z-syndrome → the seated decoder names the point → X there
    let E = clone(L0); Xp(E, p);
    let s = seatedDecode(synBits(E, 'Z'));
    if (s === 5 && !traceDone) { traceDone = true;
      console.log(`  trace X@5: syndrome bits 101 → S→A1→B2→E5 → leaf labels "flip point 5" → corrected ray = original: ${(Xp(E, s), sameRay(E, L0))}`); }
    else { Xp(E, s); }
    if (s === p && sameRay(E, L0)) okX++;
    // Z error → X-syndrome
    E = clone(L0); Zp(E, p);
    s = seatedDecode(synBits(E, 'X'));
    Zp(E, s); if (s === p && sameRay(E, L0)) okZ++;
    // Y error = XZ on the ray → both channels
    E = clone(L0); Xp(E, p); Zp(E, p);
    const sx = seatedDecode(synBits(E, 'Z')), sz = seatedDecode(synBits(E, 'X'));
    Zp(E, sz); Xp(E, sx); if (sx === p && sz === p && sameRay(E, L0)) okY++;
  }
  // the clean state: syndrome 000 → E_0 → no-op
  const clean = clone(L0); const s0 = seatedDecode(synBits(clean, 'Z'));
  const cleanOK = s0 === 0 && sameRay(clean, L0);
  console.log(`  X-channel: ${okX}/7 via seated decode;  Z-channel: ${okZ}/7;  Y-channel: ${okY}/7;  clean state → E_0 (no-op): ${cleanOK}`);
  check('DC5 the decision is computed IN THE ALGEBRA: each measured syndrome drives the seated decoder — state = a pair of subspaces, steps = the group\'s action — and its halting leaf names the correction. All 21 single-Pauli errors restored to the ray EXACTLY; the clean state decodes to E_0 = no-op. JS only ferries bits and applies the flip the leaf labels name.', okX === 7 && okZ === 7 && okY === 7 && cleanOK);
}

console.log('\n══ VERDICT ══');
{
  console.log('  THE LAST IMPORT, SEATED:');
  console.log('   • the carrier is PROGRAMMABLE — a NEW table (the 15-state decoder) seats in the');
  console.log('     same carrier that seated the aⁿbⁿcⁿ control — a tree needs only the group');
  console.log('   • the loop measure → control → correct has its decision in the algebra: syndrome');
  console.log('     bits drive the group\'s steps; the halting leaf names the flip; the state set folds');
  console.log('     both the decode boundary (leaves halt) and the validity check mechanically.');
  console.log('   • the honest thinness: the control is a deserializer — Hamming made the syndrome');
  console.log('     BE the address. What remains imported: ferrying bits, applying the named Pauli,');
  console.log('     and the leaf labeling — the finite decode, same tier as FC4.');
  check('VERDICT the correction decision is computed by the seated control: the syndrome bits drive group steps on the pair-carrier to a halting leaf whose label names the correction — 21/21 errors decoded and restored exactly. The programmable substrate runs a second program, and the loop\'s branching lives in the algebra.', passed >= 5);
}

console.log(`\ncorrection-control.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
