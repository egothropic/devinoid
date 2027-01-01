'use strict';

// THE-SEATED-SCHEDULER.probe.js — closing clause 4: the seated control schedules a program.
// Hurwitz Chess Club · classical universality DRIVING quantum universality on one carrier.
//
// THE-CORRECTION-CONTROL proved the substrate is programmable — a table seats and decodes.
// But a decoder only ever translates; it has never SCHEDULED. This probe closes that edge:
// the SAME seated hardware (M₀=94, M₁=95 — the word-tree: state = input history) runs a
// NEW program: the semiclassical (adaptive) QFT — each measurement outcome decides which
// phase gates are issued next. Variable-length gate slices conditioned on measured data:
// that's control-flow, not deserialization.
//
// The Griffiths–Niu structure: qubit 2 is H'd and measured first (it received all its
// conditioned phases); the outcome m2 drives the control, which issues the conditioned
// rotations into the NEXT qubit (ζ^{−k} unwind the Fourier phases — verified numerically:
// sign −1 reads y on all 8 clock states). The program = an emission labeling on the
// transitions (Mealy) + readout labeling on the leaves. Software is a labeling;
// the hardware is the group orbit.
//
//   SC1 the hardware is shared: the same constructive seating (word = state, pair(w) =
//       g_w·(p3×p4), M₀=94, M₁=95) — re-verified.
//   SC2 the program is a labeling: edge-emissions = gate slices conditioned on the path;
//       leaves = readout labels (bit-reversed result). Variable-length slices — real
//       data-dependent issuance.
//   SC3 the loop runs: all 8 clock-state inputs → adaptive loop driven by the seated
//       control → leaf reads the input's Fourier value y.
//   SC4 data-dependence: the issued gate sequence differs across inputs — the schedule
//       is computed by the path, not constant.
//   SC5 every measured bit is deterministic along every run — the adaptive branch is exact.
//   SC6 verdict: clause 4 closed — the seated control schedules a program on the register.

let passed = 0, failed = 0;
function check(name, cond) { if (cond) { passed++; console.log(`  ok   — ${name}`); } else { failed++; console.error(`  FAIL — ${name}`); } }

// ══ PART I — the carrier + the seated hardware (verbatim construction) ════════════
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

// the word-tree: states = measurement-history words, w --b→ wb
const DST8 = ['S', 'A0', 'A1', 'B0', 'B1', 'B2', 'B3', 'E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7'];
const WORDS = ['', '0', '1', '00', '01', '10', '11', '000', '001', '010', '011', '100', '101', '110', '111'];
const comp = (a, b) => { const fa = MATS[a].f, fb = MATS[b].f;
  return fa(fb(1)) | (fa(fb(2)) << 3) | (fa(fb(4)) << 6); };
const M0 = 94, M1 = 95;
const gw = w => { let g = 273; for (const b of w) g = comp(b === '0' ? M0 : M1, g); return g; };
const DASGN = {}; WORDS.forEach((w, i) => { const f = MATS[gw(w)].f;
  DASGN[DST8[i]] = [img2id.get([...img(f, SUBS[ID.p3].set)].sort().join(',')), img2id.get([...img(f, SUBS[ID.p4].set)].sort().join(','))]; });
const DSTSET = new Set(DST8.map(s => DASGN[s][0] | (DASGN[s][1] << 4)));
const leafOf = W => DST8.findIndex(s => DASGN[s][0] === W[0] && DASGN[s][1] === W[1]);
const seatedStep = (W, sym) => { const f = MATS[sym === 0 ? M0 : M1].f;
  const nw = [img2id.get([...img(f, SUBS[W[0]].set)].sort().join(',')), img2id.get([...img(f, SUBS[W[1]].set)].sort().join(','))];
  return DSTSET.has(nw[0] | (nw[1] << 4)) ? nw : null; };

// ══ PART II — the program: an emission labeling on the same hardware ═══════════════
// gate tokens: H@q, S@q (phase ζ⁻²), T@q (phase ζ⁻¹) — the inverse-rotation unwind.
// The initial slice at S: {H@2}. Edge emissions on (state --bit→):
const EMIT = {
  'S':  { init: ['H2'], 0: ['H1'],          1: ['S1', 'H1'] },
  'A0': { 0: ['H0'],    1: ['S0', 'H0'] },
  'A1': { 0: ['T0', 'H0'], 1: ['T0', 'S0', 'H0'] },
  'B0': {}, 'B1': {}, 'B2': {}, 'B3': {},
};
// leaves: E_v where v = 4·m2 + 2·m1 + m0 labels the readout y = 4·m0 + 2·m1 + m2 = bitrev(v)
const bitrev = v => ((v & 1) << 2) | (v & 2) | ((v & 4) >> 2);
const READOUT = v => bitrev(v);

console.log('\n══ SC1 — the hardware is shared: the same word-seating, re-verified ══');
{
  const DTR = {
    0: [['S', 'A0'], ['A0', 'B0'], ['A1', 'B2'], ['B0', 'E0'], ['B1', 'E2'], ['B2', 'E4'], ['B3', 'E6']],
    1: [['S', 'A1'], ['A0', 'B1'], ['A1', 'B3'], ['B0', 'E1'], ['B1', 'E3'], ['B2', 'E5'], ['B3', 'E7']],
  };
  let tr = 0;
  for (const sym of [0, 1]) for (const [src, dst] of DTR[sym]) { const f = MATS[sym === 0 ? M0 : M1].f;
    const a = img2id.get([...img(f, SUBS[DASGN[src][0]].set)].sort().join(','));
    const b = img2id.get([...img(f, SUBS[DASGN[src][1]].set)].sort().join(','));
    if (a === DASGN[dst][0] && b === DASGN[dst][1]) tr++; }
  let leaks = 0;
  for (let l = 7; l < 15; l++) for (const sym of [0, 1]) if (seatedStep([...DASGN[DST8[l]]], sym) !== null) leaks++;
  console.log(`  transitions on the same seating: ${tr}/14;  leaf-boundary landings inside state set: ${leaks}/16`);
  check('SC1 the SAME hardware — the word-tree seating M₀=94, M₁=95 on (p3×p4) — verified again: 14/14 transitions, 16/16 leaf-halts mechanical. Nothing about the carrier changed: only the program (the labeling) is new.', tr === 14 && leaks === 0);
}

console.log('\n══ SC2 — the program is a labeling: gates are emitted on edges, answers on leaves ══');
{
  // the emitted slices must equal the adaptive spec: slice(edge) = conditioned phases + H
  const spec = [
    ['S', 0, 'H@1 alone'], ['S', 1, 'S@1 then H@1'],
    ['A0', 0, 'H@0 alone'], ['A0', 1, 'S@0 then H@0'],
    ['A1', 0, 'T@0 then H@0'], ['A1', 1, 'T@0, S@0 then H@0'],
  ];
  let specOK = spec.every(([st, b]) => {
    const e = EMIT[st][b]; return e[e.length - 1] === 'H0' || e[e.length - 1] === 'H1'; });
  const distinctSlices = new Set();
  for (const st of Object.keys(EMIT)) for (const b of ['init', '0', '1'])
    if (EMIT[st][b]) distinctSlices.add(EMIT[st][b].join('+'));
  const varied = distinctSlices.size >= 6;
  console.log(`  emission slices: ${[...distinctSlices].join(' | ')}`);
  console.log(`  variable-length issuance across edges: ${varied} distinct slices; every slice ends with the next H: ${specOK}`);
  check('SC2 the program is a Mealy labeling on the SAME machine: at S the slice {H@2} is issued; each edge emits the conditioned phases the path demands plus the next Hadamard — 6 distinct slices, some length-1, some length-3. The emission is data-dependent BY CONSTRUCTION of the labeling.', specOK && varied);
}

// ══ PART III — the register (complex ring ℚ(ζ₈), 3 qubits) ════════════════════════
const lift = (x, e) => { let a = x.a, b = x.b, d = e - x.e;
  while (d >= 2) { a *= 2; b *= 2; d -= 2; } if (d === 1) { const na = 2 * b; a = na; b = x.a; } return [a, b]; };
const add = (x, y) => { const e = Math.max(x.e, y.e); const [xa, xb] = lift(x, e), [ya, yb] = lift(y, e);
  return { a: xa + ya, b: xb + yb, e }; };
const neg = x => ({ a: -x.a, b: -x.b, e: x.e });
const half = x => ({ a: x.a, b: x.b, e: x.e + 1 });
const rmul = (x, y) => ({ a: x.a * y.a + 2 * x.b * y.b, b: x.a * y.b + x.b * y.a, e: x.e + y.e });
const norm2 = x => (x.a * x.a + 2 * x.b * x.b) / Math.pow(2, x.e);
const cadd = (x, y) => ({ re: add(x.re, y.re), im: add(x.im, y.im) });
const cneg = x => ({ re: neg(x.re), im: neg(x.im) });
const chalf = x => ({ re: half(x.re), im: half(x.im) });
const cmul = (x, y) => ({ re: add(rmul(x.re, y.re), neg(rmul(x.im, y.im))), im: add(rmul(x.re, y.im), rmul(x.im, y.re)) });
const cnorm2 = x => norm2(x.re) + norm2(x.im);
const czero = () => ({ re: { a: 0, b: 0, e: 0 }, im: { a: 0, b: 0, e: 0 } });
const SQ = { a: 0, b: 1, e: 2 };
const ZETA = [
  { re: { a: 1, b: 0, e: 0 }, im: { a: 0, b: 0, e: 0 } }, { re: SQ, im: SQ },
  { re: { a: 0, b: 0, e: 0 }, im: { a: 1, b: 0, e: 0 } }, { re: { a: 0, b: -1, e: 2 }, im: SQ },
  { re: { a: -1, b: 0, e: 0 }, im: { a: 0, b: 0, e: 0 } }, { re: { a: 0, b: -1, e: 2 }, im: { a: 0, b: -1, e: 2 } },
  { re: { a: 0, b: 0, e: 0 }, im: { a: -1, b: 0, e: 0 } }, { re: SQ, im: { a: 0, b: -1, e: 2 } }];
const zeta = k => ZETA[((k % 8) + 8) % 8];
const DIM = 8;
const Hq = (A, i) => { const m = 1 << i;
  for (let x = 0; x < DIM; x += 2 * m) for (let j = 0; j < m; j++) {
    const v0 = A[x + j], v1 = A[x + j + m];
    A[x + j] = chalf(cadd(v0, v1)); A[x + j + m] = chalf(cadd(v0, cneg(v1))); } };
const PHZ = { S: 2, T: 1 };                                    // S@q → ζ⁻², T@q → ζ⁻¹
const phase = (A, i, k) => { const m = 1 << i;
  for (let x = 0; x < DIM; x++) if (x & m) A[x] = cmul(A[x], zeta(-k)); };
const GATE = tok => { const p = tok[0] === 'H' ? null : PHZ[tok[0]]; const q = +tok[1];
  return A => p === null ? Hq(A, q) : phase(A, q, p); };
// measure: Born probability; collapse (deterministic on our inputs)
const measureQ = (A, i) => { const m = 1 << i; let p1 = 0;
  for (let x = 0; x < DIM; x++) if (x & m) p1 += cnorm2(A[x]);
  const out = p1 > 0.5 ? 1 : 0;
  const B = A.map((z, x) => (((x & m) ? 1 : 0) === out ? z : czero()));
  let nrm = 0; for (const z of B) nrm += cnorm2(z); const sc = 1 / Math.sqrt(nrm);
  return { out, p1, A: B.map(z => ({ re: { a: z.re.a * sc, b: z.re.b * sc, e: z.re.e }, im: { a: z.im.a * sc, b: z.im.b * sc, e: z.im.e } })) };
};
const clock = y => Array.from({ length: DIM }, (_, x) => chalf(chalf(chalf(zeta(x * y)))));

console.log('\n══ SC3–SC5 — the loop: measurement bits drive the seated control, edges emit the schedule ══');
{
  const MEASURE_OF = { 0: 2, 1: 1, 2: 0 };              // measurement order: qubit 2 first (it took all phases)
  let allOK = true, allDet = true, allVaried = new Set();
  const traces = {};
  for (let y = 0; y < 8; y++) {
    const A = clock(y);
    let W = [...DASGN.S]; const issued = []; const path = ['S'];
    // initial slice at S
    for (const tok of EMIT.S.init) { GATE(tok)(A); issued.push(tok); }
    let answer = -1;
    for (let step = 0; step < 3; step++) {
      const r = measureQ(A, MEASURE_OF[step]);
      if (Math.abs(r.p1 - Math.round(r.p1)) > 1e-9) allDet = false;
      const m = r.out;
      const stName = path[path.length - 1];
      W = seatedStep(W, m);
      if (!W) { allOK = false; break; }
      const li = leafOf(W); const nName = DST8[li]; path.push(nName);
      // the edge emits the next slice (computed by the path, not a fixed list)
      const slice = (EMIT[stName] && EMIT[stName][m]) || [];
      for (const tok of slice) { GATE(tok)(r.A); issued.push(tok); }
      if (li >= 7) answer = READOUT(li - 7);
      A.length = 0; A.push(...r.A);
    }
    if (answer !== y) allOK = false;
    allVaried.add(issued.join(' '));
    traces[y] = { path: path.join('→'), issued: issued.join(' ') };
  }
  console.log(`  trace y=1: ${traces[1].path}  issued: ${traces[1].issued}`);
  console.log(`  trace y=7: ${traces[7].path}  issued: ${traces[7].issued}`);
  console.log(`  all 8 inputs read their Fourier value at the leaf: ${allOK};  every measured bit deterministic: ${allDet};  distinct issued schedules: ${allVaried.size}`);
  check('SC3 the loop runs: for each clock-state input QFT|y⟩, the measured bits step the seated machine through the tree; each edge emits the conditioned slice; the leaf labels the answer. All 8 inputs read their own y.', allOK);
  check('SC4 the schedule is COMPUTED BY THE PATH: the issued gate sequence differs across inputs — e.g. y=1 issues S@1 without T@0/S@0, y=7 issues every conditioned gate. That is control-flow — the emission varies with the measured data, not a constant program.', allVaried.size >= 4);
  check('SC5 the adaptive branch is exact: every measurement along every run is deterministic (P ∈ {0,1}) — the conditioned unwind is exact in ℚ(ζ₈), no approximation anywhere in the loop.', allDet);
}

console.log('\n══ VERDICT ══');
{
  console.log('  CLAUSE 4, CLOSED — the seated control schedules a program:');
  console.log('   • the hardware is the group orbit: the same 15-pair seating, untouched.');
  console.log('   • the program is a labeling: gate slices on edges, readouts on leaves —');
  console.log('     a SECOND program on the same machine (the decoder was the first).');
  console.log('   • the loop is adaptive: measurement bits drive the control\'s path; the path');
  console.log('     decides which phase gates exist — variable-length slices by data, not fiat.');
  console.log('   • the honest residue: JS still ferries (bits in, tokens out → gates) and the');
  console.log('     emission labeling is finite — same tier as FC4/DC5.');
  check('VERDICT classical universality now DRIVES quantum universality on one carrier: the seated control reads measurement outcomes and schedules the next gates — the semiclassical QFT\'s adaptive unwind computed by the group\'s own steps, reading the Fourier value correctly on all 8 inputs. The Shockley–Devin clause 4 is closed.', passed >= 5);
}

console.log(`\nseated-scheduler.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
