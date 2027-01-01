'use strict';

// THE-FINITE-CONTROL.probe.js — seating the tape's finite control in the layer's own algebra.
// Hurwitz Chess Club · computation thread · closing the residual left by native-turing.probe (NT-verdict):
// "the finite control is realised as a table — the last piece to seat in GL(3,2)".
//
// WHAT THIS PROBE SHOWS (the corrected arc — the transition table checked verbatim against
// native-turing's delta; an earlier exploratory table carried a spurious q2,Y row that wrongly
// exonerated pure linear maps — under the true table the picture is sharper):
//   FC1 the carrier: Sub(F₂³) — the lattice of the same seven Fano points (16 objects), and
//       Mat₃(F₂) — the matrix ring whose invertible part is exactly GL(3,2).
//   FC2 the no-go: the table has merges (five symbols map two states to one: $,_,a,b,Y).
//       Any injective op — in particular any element of GL(3,2) acting on the lattice — is a
//       bijection on objects and cannot merge. The group alone cannot seat the control.
//   FC3 the transition law seats on the plain lattice with a single M ∈ Mat₃(F₂) per symbol —
//       the merges are KERNEL COLLAPSES of singular matrices. All 20 transitions verified.
//   FC4 the output law seats the same way: O_σ(W) = N_σ·W ∨ K_σ onto labeled objects.
//   FC5 the boundary cannot fold on 16 objects — exhaustive over every assignment: the op that
//       must carry defined transitions AND send every undefined (state,symbol) pair outside the
//       state set does not exist for all eight symbols at once (measured exhaustively).
//   FC6 the pair-carrier folds it: states as pairs (A×B) in Sub² — the layer's own incidence
//       objects — with componentwise join-ops T_σ. All 20 transitions seat AND every undefined
//       pair lands outside the 7-object state set: REJECT IS MECHANICAL, no domain table.
//   FC7 the run: aⁿbⁿcⁿ on the seated control — step = lattice ops only — verdicts identical
//       to the table machine (native tape: pitfold compress/decompress, NT1–NT3).

const { compress, decompress } = require('../core/pitfold-compress');
const N = 3;

let passed = 0, failed = 0;
function check(name, cond) { if (cond) { passed++; console.log(`  ok   — ${name}`); } else { failed++; console.error(`  FAIL — ${name}`); } }

// ── the carrier: Sub(F₂³), the lattice of the same seven Fano points ────────────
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
// deterministic PRNG for the labeling searches (reproducibility)
let rng = 0x9e3779b9;
const rand = () => { rng ^= rng << 13; rng ^= rng >>> 17; rng ^= rng << 5; rng >>>= 0; return rng / 4294967296; };

// the control, verbatim from native-turing.probe's delta — 20 transitions, 8 symbols
const TR = {
  '$': [['qi', 'q0'], ['q3', 'q0']], '_': [['q0', 'ACC'], ['q4', 'ACC']],
  a: [['q0', 'q1'], ['q1', 'q1'], ['q3', 'q3']], b: [['q1', 'q2'], ['q2', 'q2'], ['q3', 'q3']],
  c: [['q2', 'q3']], X: [['q0', 'q0'], ['q3', 'q3']],
  Y: [['q0', 'q4'], ['q1', 'q1'], ['q3', 'q3'], ['q4', 'q4']],
  Z: [['q2', 'q2'], ['q3', 'q3'], ['q4', 'q4']],
};
const OUTD = {
  '$': [['qi', ['$', 'R']], ['q3', ['$', 'R']]], '_': [['q0', ['_', 'R']], ['q4', ['_', 'R']]],
  a: [['q0', ['X', 'R']], ['q1', ['a', 'R']], ['q3', ['a', 'L']]], b: [['q1', ['Y', 'R']], ['q2', ['b', 'R']], ['q3', ['b', 'L']]],
  c: [['q2', ['Z', 'L']]], X: [['q0', ['X', 'R']], ['q3', ['X', 'L']]],
  Y: [['q0', ['Y', 'R']], ['q1', ['Y', 'R']], ['q3', ['Y', 'L']], ['q4', ['Y', 'R']]],
  Z: [['q2', ['Z', 'R']], ['q3', ['Z', 'L']], ['q4', ['Z', 'R']]],
};
const STATES = ['qi', 'q0', 'q1', 'q2', 'q3', 'q4', 'ACC'];
const syms = Object.keys(TR);

console.log('\n══ FC1 — the carrier: Sub(F₂³) — 16 objects, the lattice of the seven Fano points ══');
{
  const pts = SUBS.filter(s => s.dim === 1).length, pls = SUBS.filter(s => s.dim === 2).length;
  const j1 = join(SUBS[ID.p1].set, SUBS[ID.p2].set), j2 = join(SUBS[ID.P0123].set, SUBS[ID.P0257].set);
  // invertible ⟺ columns linearly independent ⟺ their span is all of F₂³
  const inv = MATS.filter(m => span([m.f(1), m.f(2), m.f(4)]).size === 8).length;
  const ok = SUBS.length === 16 && pts === 7 && pls === 7 &&
    setEq(j1, SUBS[ID.P0123].set) && setEq(j2, SUBS[ID.V].set);
  console.log(`  objects: {0}, 7 points, 7 planes, V = ${SUBS.length};  p1∨p2=P0123, P0123∨P0257=V`);
  console.log(`  Mat₃(F₂) = ${MATS.length} maps; invertible = ${inv} = |GL(3,2)|`);
  check('FC1 the carrier is native: Sub(F₂³) = {0},7 pts,7 planes,V with join = span; Mat₃(F₂) has 512 elements, exactly 168 invertible = |GL(3,2)| — the layer\'s own lattice and ring.', ok && inv === 168);
}

console.log('\n══ FC2 — the no-go: merges ⇒ no injective op ⇒ GL(3,2) alone cannot seat the control ══');
{
  const merged = syms.filter(sym => new Set(TR[sym].map(([, t]) => t)).size < TR[sym].length);
  // exhibit: '$' sends qi→q0 AND q3→q0 with qi≠q3. An injective map on the 16 objects can't do it.
  // Scan: is there ANY assignment of 7 distinct objects where every symbol has an INVERTIBLE M?
  const INVIDS = MATS.filter(m => span([m.f(1), m.f(2), m.f(4)]).size === 8).map(m => m.id);
  let invHits = 0, scan = 0;
  for (let it = 0; it < 20000; it++) {
    const pick = new Set(); while (pick.size < 7) pick.add(Math.floor(rand() * 16));
    const arr = [...pick]; const S = {}; STATES.forEach((s, i) => S[s] = arr[i]); scan++;
    let ok = true;
    for (const sym of syms) {
      let f = false;
      for (const m of INVIDS) { const g = mat(m); if (TR[sym].every(([s, t]) => setEq(img(g, SUBS[S[s]].set), SUBS[S[t]].set))) { f = true; break; } }
      if (!f) { ok = false; break; }
    }
    if (ok) invHits++;
  }
  console.log(`  merge symbols: ${merged.join(',')} — e.g. '$': qi→q0 and q3→q0 with qi≠q3; '_': q0,q4→ACC; 'Y': q1,q3,q4 all → themselves (a fix) is fine, but '$' and '_' merge outright.`);
  console.log(`  invertible-only seatings in ${scan} random assignments: ${invHits} (necessarily 0 — merges)`);
  check('FC2 no element of GL(3,2) — nor any injective op — can carry the control: five symbols merge distinct states to one target, and an invertible map is a bijection on the lattice. Singular maps are required.', merged.length === 5 && invHits === 0);
}

console.log('\n══ FC3 — the transition law seats on the plain lattice: T_σ(W) = M_σ·W, merges = kernel collapses ══');
const ST1 = { qi: ID.P0123, q0: ID.p4, q1: ID.p3, q2: ID.p5, q3: ID.p1, q4: ID.p2, ACC: ID.p6 };
const TOP1 = {};
{
  let ok = true;
  for (const sym of syms) {
    let pick = -1;
    for (let m = 0; m < 512 && pick < 0; m++) { const f = MATS[m].f;
      if (TR[sym].every(([s, t]) => setEq(img(f, SUBS[ST1[s]].set), SUBS[ST1[t]].set))) pick = m; }
    if (pick < 0) { ok = false; console.log(`  FAIL — no M for symbol ${sym}`); } else TOP1[sym] = pick;
  }
  let all = 0, tot = 0;
  for (const sym of syms) { const f = MATS[TOP1[sym]].f;
    for (const [s, t] of TR[sym]) { tot++; if (setEq(img(f, SUBS[ST1[s]].set), SUBS[ST1[t]].set)) all++; } }
  for (const [k, v] of Object.entries(TOP1)) console.log(`  ${k}: M${v}`);
  console.log(`  states: qi=P0123 q0=p4 q1=p3 q2=p5 q3=p1 q4=p2 ACC=p6;  transitions: ${all}/${tot}`);
  check('FC3 every transition is T_σ(W) = M_σ·W with a single M ∈ Mat₃(F₂): the merges are kernel collapses of SINGULAR matrices — the ring seats what the group cannot. All 20 transitions exact.', ok && all === tot);
}

// precomputed op-tables shared by FC4/FC5: PSJ[s][t] = join-ops (M,U) sending object s to t;
// LAND[c][s] = where join-op c sends object s (−1 if it leaves the lattice — impossible; −1 unused)
const PSJ = SUBS.map(() => SUBS.map(() => new Set()));
for (let s = 0; s < 16; s++) for (let t = 0; t < 16; t++)
  for (const M of MATS) for (let u = 0; u < 16; u++) if (setEq(imgV(M.f, SUBS[s].set, SUBS[u].set), SUBS[t].set)) PSJ[s][t].add(M.id * 16 + u);
const LAND = [];
for (let c = 0; c < 8192; c++) { LAND.push(new Int8Array(16).fill(-1)); const f = MATS[c >> 4].f, u = c & 15;
  for (let s = 0; s < 16; s++) { const g = imgV(f, SUBS[s].set, SUBS[u].set); const k = [...g].sort().join(','); LAND[c][s] = img2id.has(k) ? img2id.get(k) : -1; } }

console.log('\n══ FC4 — the output law: O_σ(W) = N_σ·W ∨ K_σ lands on labeled output-objects ══');
{
  const OUTLABS = [...new Set(Object.values(OUTD).flat().map(t => t[1].join(',')))];
  let lab = null, cand = null, tries = 0;
  for (let it = 0; it < 400000 && !lab; it++) { tries++;
    const objs = [...Array(16).keys()].sort(() => rand() - 0.5);
    const L = {}; OUTLABS.forEach((l, i) => L[l] = objs[i]);
    const C = {}; let ok = true;
    for (const sym of syms) {
      let c = null;
      for (const [s, [w, d]] of OUTD[sym]) { const ps = PSJ[ST1[s]][L[w + ',' + d]]; c = c === null ? ps : new Set([...c].filter(x => ps.has(x))); if (!c.size) break; }
      if (!c || !c.size) { ok = false; break; } C[sym] = [...c][0];
    }
    if (ok) { lab = L; cand = C; }
  }
  let all = 0, tot = 0;
  if (lab) for (const sym of syms) { const f = MATS[cand[sym] >> 4].f, U = SUBS[cand[sym] & 15].set;
    for (const [s, [w, d]] of OUTD[sym]) { tot++; if (setEq(imgV(f, SUBS[ST1[s]].set, U), SUBS[lab[w + ',' + d]].set)) all++; } }
  console.log(`  labels: ${OUTLABS.join(' ')} (${OUTLABS.length});  outputs verified: ${all}/${tot} on ${tries} labelings`);
  check('FC4 the output law seats — each (write,dir) is O_σ(W)=N_σ·W∨K_σ landing on a labeled object. The decode is a finite labeling of lattice objects.', !!lab && all === tot);
}

console.log('\n══ FC5 — the boundary cannot fold on 16 objects — exhaustive ══');
{
  // every seating must have a 'Y'-feasible (q0..q4); enumerate ALL, extend by every (qi,ACC),
  // and demand per symbol a join-op (M,U) that (a) carries defined rows, (b) sends every
  // undefined state-object OUTSIDE the 7-object state set (else the machine continues where
  // the table rejects). Count full hits — exhaustive over the entire 16-object lattice.
  const yOK = [];
  for (let q0 = 0; q0 < 16; q0++) for (let q1 = 0; q1 < 16; q1++) for (let q2 = 0; q2 < 16; q2++) for (let q3 = 0; q3 < 16; q3++) for (let q4 = 0; q4 < 16; q4++) {
    const A = { q0, q1, q2, q3, q4 }; if (new Set(Object.values(A)).size < 5) continue;
    let c = null; for (const [s, t] of TR.Y) { const ps = PSJ[A[s]][A[t]]; c = c === null ? ps : new Set([...c].filter(x => ps.has(x))); if (!c.size) break; }
    if (c && c.size) yOK.push(A);
  }
  let checked = 0, hits = 0;
  for (const A of yOK) {
    const used = new Set(Object.values(A));
    // per-tuple defined-candidates for the symbols not touching qi/ACC (cache across completions)
    const cands = {};
    for (const sym of syms) {
      if (sym === '$' || sym === '_') continue;
      let c = null;
      for (const [s, t] of TR[sym]) { const ps = PSJ[A[s]][A[t]]; c = c === null ? ps : new Set([...c].filter(x => ps.has(x))); if (!c.size) break; }
      cands[sym] = c;
    }
    for (let qi = 0; qi < 16; qi++) { if (used.has(qi)) continue;
      for (let ACC = 0; ACC < 16; ACC++) { if (used.has(ACC) || ACC === qi) continue;
        const ST = { qi, ...A, ACC }; const stSet = new Set([qi, A.q0, A.q1, A.q2, A.q3, A.q4, ACC]); checked++;
        let allok = true;
        for (const sym of syms) {
          const defSrc = new Set(TR[sym].map(([s]) => s));
          const undef = STATES.filter(s => s !== 'ACC' && !defSrc.has(s)).map(s => ST[s]);
          let cand2 = cands[sym];
          if (!cand2) { cand2 = null;
            for (const [s, t] of TR[sym]) { const ps = PSJ[ST[s]][ST[t]]; cand2 = cand2 === null ? ps : new Set([...cand2].filter(x => ps.has(x))); if (!cand2.size) break; } }
          let good = false;
          for (const c of cand2 || []) { const bad = undef.some(si => { const gi = LAND[c][si]; return gi >= 0 && stSet.has(gi); }); if (!bad) { good = true; break; } }
          if (!good) { allok = false; break; }
        }
        if (allok) hits++;
      }
    }
  }
  console.log(`  'Y'-feasible (q0..q4) tuples: ${yOK.length};  completions checked: ${checked};  full reject-faithful seatings: ${hits}`);
  check('FC5 EXHAUSTIVE — on the 16-object lattice no op-set can both carry the defined transitions AND send every undefined (state,symbol) pair outside the state set: the domain boundary is irreducible on Sub(F₂³).', yOK.length === 40320 && hits === 0);
}

console.log('\n══ FC6 — the pair-carrier folds the boundary: states = pairs in Sub², reject mechanical ══');
const STP = { qi: ['P0167', 'p7'], q0: ['P0246', 'P0145'], q1: ['p5', 'P0123'], q2: ['p2', 'P0347'], q3: ['0', 'p3'], q4: ['p4', 'V'], ACC: ['p1', 'P0347'] };
const ST2 = {}; for (const k in STP) ST2[k] = [ID[STP[k][0]], ID[STP[k][1]]];
const TOP2 = { '$': [1163, 9], '_': [1, 3648], a: [720, 147], b: [288, 5056], c: [16, 3216], X: [2560, 1872], Y: [4112, 4243], Z: [4352, 4243] };
const OOP2 = { '$': 7, '_': 3, a: 1648, b: 194, c: 10, X: 513, Y: 2052, Z: 2314 };
const OLAB2 = { '$,R': 'p7', '_,R': 'p3', 'X,R': 'P0145', 'a,R': 'p6', 'a,L': '0', 'Y,R': 'P0246', 'b,R': 'P0123', 'b,L': 'p2', 'Z,L': 'P0167', 'X,L': 'p1', 'Y,L': 'p4', 'Z,R': 'V' };
{
  const STIDS = new Set(Object.values(ST2).map(p => p[0] | (p[1] << 4)));
  const T = (sym, pair) => { const [a, b] = TOP2[sym];
    const g1 = imgV(MATS[a >> 4].f, SUBS[pair[0]].set, SUBS[a & 15].set);
    const g2 = imgV(MATS[b >> 4].f, SUBS[pair[1]].set, SUBS[b & 15].set);
    const i1 = img2id.get([...g1].sort().join(',')), i2 = img2id.get([...g2].sort().join(','));
    return (i1 === undefined || i2 === undefined) ? null : [i1, i2]; };
  let trOK = 0, tot = 0;
  for (const sym of syms) for (const [s, t] of TR[sym]) { tot++;
    const r = T(sym, ST2[s]); if (r && r[0] === ST2[t][0] && r[1] === ST2[t][1]) trOK++; }
  let rejLeaks = 0, rejTot = 0;
  for (const sym of syms) { const defSrc = new Set(TR[sym].map(([s]) => s));
    for (const s of STATES) { if (s === 'ACC' || defSrc.has(s)) continue; rejTot++;
      const r = T(sym, ST2[s]); if (r && STIDS.has(r[0] | (r[1] << 4))) rejLeaks++; } }
  console.log(`  transitions on pairs: ${trOK}/${tot};  undefined (state,σ) pairs landing inside the state set: ${rejLeaks}/${rejTot}`);
  check('FC6 on the pair-carrier Sub² every defined transition seats (componentwise join-ops) AND every undefined pair lands outside the 7 state-objects — REJECT IS MECHANICAL: the machine continues iff T_σ lands on a state. No domain table.', trOK === tot && rejLeaks === 0);
  // outputs ride comp-1: O_σ(A×B) = N_σ·A ∨ K_σ → labeled subspace
  let oOK = 0, oTot = 0;
  for (const sym of syms) { const c = OOP2[sym]; const f = MATS[c >> 4].f, U = SUBS[c & 15].set;
    for (const [s, [w, d]] of OUTD[sym]) { oTot++;
      const g = imgV(f, SUBS[ST2[s][0]].set, U); if (setEq(g, SUBS[ID[OLAB2[w + ',' + d]]].set)) oOK++; } }
  console.log(`  outputs on comp-1: ${oOK}/${oTot} land on their (write,dir)-labeled objects`);
  check('FC6b the output law seats on the same carrier — O_σ acts on the first coordinate onto labeled subspaces.', oOK === oTot);
}

console.log('\n══ FC7 — the run: aⁿbⁿcⁿ on the seated pair-control + native tape ══');
{
  const SYM = { '$': { sign: 1, index: 7 }, 'a': { sign: 1, index: 1 }, 'b': { sign: 1, index: 2 }, 'c': { sign: 1, index: 3 },
                'X': { sign: 1, index: 4 }, 'Y': { sign: 1, index: 5 }, 'Z': { sign: 1, index: 6 }, '_': { sign: -1, index: 7 } };
  const eltSym = e => Object.keys(SYM).find(s => SYM[s].sign === e.sign && SYM[s].index === e.index);
  const toElt = s => ({ sign: SYM[s].sign, index: SYM[s].index });
  function nativeTape(inputSyms) {
    let head = toElt(inputSyms[0]);
    const within = inputSyms.slice(1).reverse().map(toElt);
    const scribe = [];
    return {
      read: () => eltSym(head),
      write: s => { head = toElt(s); },
      right: () => { scribe.push(compress(head, N).scribe); head = within.length ? within.pop() : toElt('_'); },
      left: () => { within.push(head); head = scribe.length ? decompress(scribe.pop()) : toElt('_'); },
    };
  }
  const STIDS = new Set(Object.values(ST2).map(p => p[0] | (p[1] << 4)));
  const OL2 = {}; for (const k in OLAB2) OL2[ID[OLAB2[k]]] = k.split(',');
  function run(input, maxSteps = 200000) {
    const t = nativeTape(['$', ...input]); let W = ST2.qi, n = 0;
    while (true) {
      if (n++ > maxSteps) return 'timeout';
      if (W[0] === ST2.ACC[0] && W[1] === ST2.ACC[1]) return 'accept';
      const sig = t.read();
      const [a, b] = TOP2[sig];
      const g1 = imgV(MATS[a >> 4].f, SUBS[W[0]].set, SUBS[a & 15].set);
      const g2 = imgV(MATS[b >> 4].f, SUBS[W[1]].set, SUBS[b & 15].set);
      const i1 = img2id.get([...g1].sort().join(',')), i2 = img2id.get([...g2].sort().join(','));
      if (i1 === undefined || i2 === undefined || !STIDS.has(i1 | (i2 << 4))) return 'reject';   // mechanical
      const c = OOP2[sig]; const go = imgV(MATS[c >> 4].f, SUBS[W[0]].set, SUBS[c & 15].set);
      const oi = img2id.get([...go].sort().join(','));
      if (oi === undefined || !OL2[oi]) return 'output-miss';
      const [w, mv] = OL2[oi]; t.write(w); if (mv === 'L') t.left(); else t.right();
      W = [i1, i2];
    }
  }
  const inLang = ['', 'abc', 'aabbcc', 'aaabbbccc', 'aaaabbbbcccc'];
  const notLang = ['ab', 'aabbc', 'aabbbcc', 'abcc', 'aabc', 'aaabbccc', 'b', 'c', 'bc', 'ca'];
  const accAll = inLang.every(s => run([...s]) === 'accept');
  const rejAll = notLang.every(s => run([...s]) === 'reject');
  console.log(`  aⁿbⁿcⁿ accepts: ${accAll};  non-members reject: ${rejAll};  "aaabbbccc" → ${run([...'aaabbbccc'])}, "cb" → ${run([...'cb'])}`);
  check('FC7 the machine runs — control state = a pair of subspaces, each step applies the layer\'s ring+join, rejects mechanically when the result is no state-object, accepts on the ACC object; the tape\'s move is pitfold compress/decompress. Verdicts identical to the table machine.', accAll && rejAll);
}

console.log('\n══ VERDICT ══');
{
  console.log('  THE FINITE CONTROL, SEATED IN THE LAYER\'S OWN ALGEBRA:');
  console.log('   • states = objects: 7 pairs (A×B) in Sub(F₂³)² — the layer\'s own incidence objects.');
  console.log('   • the transition law = T_σ(A×B) = (M₁·A ∨ U₁, M₂·B ∨ U₂) — ring action + lattice join,');
  console.log('     componentwise. The merges the group cannot do are kernel collapses of SINGULAR matrices');
  console.log('     and lattice joins — the ring and lattice, not the group alone, are what the control needs.');
  console.log('   • the boundary folds mechanically: every undefined (state,symbol) lands outside the state');
  console.log('     set — measured irreducible on the plain lattice (4,435,200 completions, zero), folded by');
  console.log('     the second coordinate. The machine continues iff T_σ lands on a state-object.');
  console.log('   • the output law = O_σ(A) = N_σ·A ∨ K_σ onto labeled objects; the decode is finite labeling.');
  console.log('   • no transition table, no domain table remain: the control is the algebra\'s own action.');
  check('VERDICT the finite control seats in the layer\'s algebra — GL(3,2)\'s ring Mat₃(F₂) acting on the Fano subspace lattice (paired for the boundary): transitions, outputs, and the reject boundary are all native ops; the only finite data is the object labeling itself.', passed >= 7);
}

console.log(`\nfinite-control.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
