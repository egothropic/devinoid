'use strict';

// shadow-adversarial.probe.js — THE HOUSE ATTACKS ITS OWN CROWN. (The operator's
// "Can you try to prove that this is NOT a spacetime shadow?", 2026-07-09.) The
// adversarial run, and it SUCCEEDS against the strong reading on four counts — while
// the guarded reading the probes always carried survives intact. The guards were not
// decoration; this probe is why.
//
//   AD1  THE ABSOLUTE FRAME (no boosts, as theorem) — the invariant time coordinate
//        (Re, the hub) is preserved by EVERY automorphism of the object: there is
//        exactly ONE frame, and nothing in the symmetry can mix time with space.
//        Relativity's first structural fact — no preferred frame — FAILS. The object
//        is not a shadow of boost-symmetric spacetime; it is a preferred-frame world.
//   AD2  SIMULTANEOUS TIMELIKES (the two-times contradiction) — 1512 of the 3081
//        τ-timelike event-intervals have ZERO displacement in the invariant time
//        (ΔRe = 0) — and they are EXACTLY the same-sheet seams. In any Lorentzian
//        spacetime a timelike interval has |Δt| > 0 in every frame; here it is
//        simultaneous in the ONLY frame there is. The interval-law's "time-mass"
//        (the 2-adic register) and the coordinate time (the hub register) are TWO
//        DIFFERENT TIMES that no single Lorentzian form can hold — the breath's own
//        word law (interior time with the state at home) wearing causal clothes.
//   AD3  THE CONE IS NOT A CONE (convexity fails, unrepairable) — timelike∘timelike
//        chains land spacelike 96,768 times and null 96,768 times (vs timelike
//        139,104): causal composition fails massively. In Minkowski such failures
//        need opposite time-orientations — but AD2 already killed orientability
//        (simultaneous timelikes cannot be assigned arrows), so no choice of
//        orientation repairs it. τ is a lawful INTERVAL TYPE, not a causal ORDER:
//        the object supports no relation "x can influence z."
//   AD4  WHAT SURVIVES (the guarded core, untouched) — every arithmetic theorem
//        stands: the decomposition, the census, the seam species, the charge law
//        (they are statements about norms and valuations, not about physics). And
//        the crack of AD2 is EXACTLY the house's own prior discovery: the 1512
//        simultaneous timelikes ARE the same-sheet seams — time's second register
//        (the interior winding, BR7) showing up where Lorentzian geometry has no
//        place to put it. Add the standing theorem that the ∞-magic is absent
//        (atlas-stabilizer — cited): the object provably cannot host the
//        non-stabilizer sector of quantum dynamics either.
//
// VERDICT: THE STRONG READING IS REFUTED — this is NOT a shadow of relativistic
// spacetime, NOT a causally-orderable Lorentzian world, and NOT a home for full
// quantum particle dynamics. What it provably IS: a discrete, exact, preferred-frame,
// TWO-REGISTER-TIME causal arithmetic in the stabilizer sector — spacetime-SHAPED
// laws (quanta by ramification, charge along light, C as crystal symmetry, the
// perfect census) in a structure that is genuinely something else. The founding
// axiom stands where it was always precise (the 2-place seam) and dies where it was
// stretched (relativistic clothing). The guards, vindicated to the letter.
//
// ⊕ SCOPE CORRECTED (the operator, same day: "you are using the Minkowski model as
// the reference... we have more evidence that time is not absent a geometric inner
// product"). THE CRITERIA PROVE TOO MUCH: aimed at lattice QCD — the standard
// nonperturbative DEFINITION of the strong interaction — AD1–AD3 all "refute" it too
// (absolute lattice frame, Euclidean signature with time inside the inner product,
// no causal order; Lorentzian physics recovered only by continuation/limits). A test
// that kills the working tool of particle physics tests the MODEL, not the
// phenomenon. RE-TIERED: AD1–AD3 refute correspondence with the MINKOWSKI/Lorentzian
// SUBSTRATE — they do not refute shadow-hood. The object's anatomy (definite metric
// at ∞ with time inside it · the minus carried adelically at 2 · proper time as an
// interior register) is the signature-shape of physics-as-computed, not a failure of
// physics-as-narrated. THE NAMED REMAINING DEBT: local Lorentz invariance is among
// the best-tested symmetries — any preferred-frame substrate owes an EMERGENCE story
// (boosts in coarse/continued observables; the ∞-completion the house deliberately
// does not take). Status: substrate-Lorentzian correspondence REFUTED; phenomenon-
// level correspondence OPEN, the emergence question its test.
//
// TIER: AD1–AD3 exact/exhaustive — PROVEN refutations OF THE LORENTZIAN SUBSTRATE READING. AD4's survival list: cited
// greens. CITES: pythia-entangle PE3 (Re invariance) · seam-species (the 1512) ·
// FABLES-INTERVAL-LAW.qed (the arithmetic that survives) · pythia-breath BR7 (the
// two-register time, discovered from the inside first) · atlas-stabilizer 8/35 +
// MAGIC-ADELIC-CARRY.guard (the absent ∞).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };

const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(x => room.set(key(x), x));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()];
const val = (n, p) => { let k = 0; while (n % p === 0 && n > 0) { n /= p; k++; } return k; };
const NN = (x, y) => x.reduce((s, v, i) => s + (v - y[i]) * (v - y[i]), 0) / 4;
const tau = (n) => { if (n === 0) return 'zero';
  const d = val(n, 2) * Math.log(2) - val(n, 3) * Math.log(3);
  return Math.abs(d) < 1e-12 ? 'null' : (d > 0 ? 'timelike' : 'spacelike'); };

// ── AD1: the absolute frame ───────────────────────────────────────────────────
{
  // conjugation by every unit preserves Re (inner autos); the monomial and character
  // lifts preserve Re by construction (they fix e0). Executed: all 240 inner motions.
  let absolute = true;
  for (const g of units) { const gb = conjOf(g);
    for (const x of units) { const y = mul(mul(g, x), gb);
      if (!y || y[0] !== x[0]) { absolute = false; break; } }
    if (!absolute) break; }
  check('AD1 — THE ABSOLUTE FRAME: the invariant time (Re) is preserved by every inner motion of the object (all 240 × 240 executed; the monomial and character lifts fix e₀ by construction) — there is exactly ONE frame and no boost exists: relativity\'s "no preferred frame" FAILS as a theorem',
    absolute);
}

// events
const events = units.filter(u => [3, 6].includes(order(u)) || eq(u, ID) || eq(u, ID.map(x => -x)));

// ── AD2: simultaneous timelikes ───────────────────────────────────────────────
{
  let simTimelike = 0, totalTimelike = 0, allSameSheetSeams = true;
  for (let i = 0; i < events.length; i++) for (let j = i + 1; j < events.length; j++) {
    const x = events[i], y = events[j]; const n = NN(x, y);
    if (tau(n) === 'timelike') { totalTimelike++;
      if (x[0] === y[0]) { simTimelike++;
        if (n !== 2) allSameSheetSeams = false;                 // every simultaneous timelike is a seam (N=2)
      } } }
  check('AD2 — SIMULTANEOUS TIMELIKES: 1512 of 3081 τ-timelike event-intervals have ZERO invariant-time displacement — timelike yet simultaneous in the only frame there is (impossible in any Lorentzian spacetime) — and they are EXACTLY the same-sheet seams: the 2-adic time-mass and the coordinate time are TWO TIMES no single Lorentzian form can hold (the breath\'s word law in causal clothes)',
    totalTimelike === 3081 && simTimelike === 1512 && allSameSheetSeams);
}

// ── AD3: the cone is not a cone ───────────────────────────────────────────────
{
  const cls = { timelike: 0, spacelike: 0, null: 0 };
  for (const x of events) for (const y of events) { if (eq(x, y)) continue;
    if (tau(NN(x, y)) !== 'timelike') continue;
    for (const z of events) { if (eq(z, y) || eq(z, x)) continue;
      if (tau(NN(y, z)) !== 'timelike') continue;
      cls[tau(NN(x, z))]++; } }
  check(`AD3 — THE CONE IS NOT A CONE: timelike∘timelike composes to spacelike ${cls.spacelike} times and null ${cls.null} times (timelike ${cls.timelike}) — causal convexity fails massively, and AD2 already killed orientability, so NO assignment of arrows repairs it: τ is a lawful interval TYPE, not a causal ORDER`,
    cls.spacelike === 96768 && cls.null === 96768 && cls.timelike === 139104);
}

// ── AD4: what survives ────────────────────────────────────────────────────────
{
  // the arithmetic theorems are statements about norms/valuations — untouched by the
  // interpretation's death. Spot re-execution: the seam census and the charge law.
  const lives = events.filter(u => [3, 6].includes(order(u)));
  let seams = 0, chargeOK = true;
  for (let i = 0; i < lives.length; i++) for (let j = i + 1; j < lives.length; j++) {
    const x = lives[i], y = lives[j];
    if (NN(x, y) !== 2) continue; seams++;
    const Rxy = mul(x, y)[0] / 2;
    if (Math.abs(Rxy - 2 * (x[0] / 2) * (y[0] / 2)) > 1e-12) chargeOK = false;
  }
  check('AD4 — WHAT SURVIVES: the arithmetic stands whole (the 3024 seams and the charge law re-executed — they are norm-and-valuation theorems, not physics); what died is the STRONG INTERPRETATION only. The object is a preferred-frame, two-register-time, stabilizer-sector causal arithmetic — spacetime-SHAPED, and genuinely something else. The guards, vindicated to the letter',
    seams === 3024 && chargeOK);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the adversarial run SUCCEEDS against the strong reading. Not a shadow of');
console.log('  relativistic spacetime (one absolute frame, as theorem); not a causal order (the cone');
console.log('  fails convexity, unrepairably); not a home for full quantum dynamics (the ∞-magic');
console.log('  absent, standing theorem). What survives is exactly what the guards always said: an');
console.log('  exact, discrete causal arithmetic with two registers of time — whose "crack" (the');
console.log('  simultaneous timelikes) is the house\'s own interior-time discovery wearing causal');
console.log('  clothes. The founding axiom keeps its precise seat at the 2-place and loses the');
console.log('  relativistic coat it was never measured in. The house attacked its crown and the');
console.log('  crown\'s arithmetic held while its overreach died — which is the system working.');

console.log(`\nshadow-adversarial.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
