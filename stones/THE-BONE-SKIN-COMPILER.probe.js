// ================================================================
// THE-BONE-SKIN-COMPILER.probe.js — the cost-class map, applied to a
// worked circuit (QPU plan §6)
// ---------------------------------------------------------------
// The classes (cite-walk P1/P8, split per THE-COUPLER-CLASS CC3):
// bone incidence FREE · rev-lin affine-F₂ FREE · rev-nl nonlinear
// LEAF-PRICED (the leaf class is multiplicative work — kickback
// can't launder it) · tableau GK-poly · leaf PRICED in the factory's
// currency · coupler crossing-priced. The compiler's move is pushing
// work down the bone; the crossing between planes is a Hadamard —
// or a coupler — not a gate budget.
//   BC1  the class map on a gate inventory (post-CC3: rev split
//        lin/nl, coupler column)
//   BC2  the Grover iterate, two readings: oracle calls vs the
//        gate-compiled leaf bill — the meter prices what the query
//        model hides
//   BC3  the distillation round [[15,1,3]]: 15 leaves in -> 1 out,
//        the factory's own ledger row
//   BC4  the bone-push: classical work hoisted out of the skin layer —
//        linear free, multiplicative still pays (the CC3 law)
//   BC5  the crossing audit: H counted as crossings, not spend
//   BC6  the collapse guard: kickback can't launder leaves —
//        H·TOFFOLI·H prices the same multiplicative bill as CCZ
// ================================================================
const L = require('./cost-ledger.js');
const { BONE, REV, REV_NL, TAB, LEAF, COUPLER } = L;

const checks = [];
const check = (name, ok, detail) => { checks.push(ok);
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

console.log('══ BC1 — the class map: every gate sorted into its currency ══');
{
  const t = [
    ['join', BONE], ['xor', BONE], ['parity', BONE], ['syndrome', BONE], ['MEAS', BONE],
    ['X', REV], ['SWAP', REV],
    ['TOFFOLI', REV_NL], ['FREDKIN', REV_NL], ['CNX', REV_NL],
    ['H', TAB], ['S', TAB], ['CNOT', TAB], ['CZ', TAB], ['Z', TAB],
    ['T', LEAF], ['CCZ', LEAF], ['MCZ', LEAF], ['RUNG', LEAF], ['predicate', LEAF],
    ['U_EPS', COUPLER],
  ];
  const bad = t.filter(([op, want]) => L.gateClass({ op }) !== want);
  check('BC1 20/20 gates classified — bone & rev-lin free, rev-nl priced, tableau GK-poly, leaf priced, coupler crossing-priced',
    bad.length === 0, bad.length ? `misclassified: ${bad.map(b => b[0])}` : 'the map is the plan\'s — post-CC3');
}

console.log('\n══ BC2 — the Grover iterate at N=8: two honest readings ══');
{
  // Grover, gate-compiled: init H⊗3, then per iterate
  //   oracle   = X(q1) CCZ X(q1)        (phase-flip on |101>)
  //   diffusion= H⊗3 X⊗3 CCZ X⊗3 H⊗3    (2|s><s|-I)
  const marked = 5;
  const oracle = [
    ...[0, 1, 2].filter(q => !(marked >> q & 1)).map(() => ({ op: 'X' })),
    { op: 'CCZ' },
    ...[0, 1, 2].filter(q => !(marked >> q & 1)).map(() => ({ op: 'X' })),
  ];
  const diffusion = [
    { op: 'H' }, { op: 'H' }, { op: 'H' },
    { op: 'X' }, { op: 'X' }, { op: 'X' },
    { op: 'CCZ' },
    { op: 'X' }, { op: 'X' }, { op: 'X' },
    { op: 'H' }, { op: 'H' }, { op: 'H' },
  ];
  const iterates = 2;                       // ⌈π√8/4⌉ = 2 — THE-GROVER-SEARCH's measured optimum
  const circuit = [
    { op: 'H' }, { op: 'H' }, { op: 'H' },
    ...Array(iterates).fill([...oracle, ...diffusion]).flat(),
  ];
  const ledger = L.compile(circuit);
  const calls = iterates;                    // the query model's count
  console.log(`  ledger: ${JSON.stringify(ledger.totals)} — leaves ${ledger.leaves}, crossings ${ledger.crossings}`);
  console.log(`  query model: ${calls} oracle calls — gate-compiled: ${ledger.leaves} leaves ` +
    `(2 CCZ × 7 T × ${iterates} iterates) + ${ledger.crossings} crossings`);
  check('BC2 Grover\'s √N advantage bills ~14 leaves/iterate in the gate model — the query count hides the leaf column',
    ledger.leaves === 28 && calls === 2 && ledger.crossings === 15,
    `28 leaves (2 iterates) vs '2 oracle calls' — the advantage is real and so is the bill`);
}

console.log('\n══ BC3 — the distillation round: the factory\'s own ledger row ══');
{
  // [[15,1,3]] Reed–Muller on PG(3,2) (magic-distillation-stone):
  //   encode |0> -> logical (stabilizer circuit ~ 10 Z-stab + 4 X-stab CNOT ladder)
  //   transversal T-bar = T^⊗15 = the 15 leaf inputs
  //   syndrome extract + decode (classical) -> 1 leaf out, eps -> 35*eps^3
  const encode = [
    ...Array(4).fill({ op: 'H' }),                       // X-stab layer: the plane crossing
    ...Array(60).fill({ op: 'CNOT' }),                   // the RM stabilizer ladder (~60)
  ];
  const distill = [
    ...encode,
    ...Array(15).fill({ op: 'T' }),                      // the transversal: 15 leaves spent
    ...Array(14).fill({ op: 'CNOT' }),                   // syndrome extraction
    { op: 'syndrome' }, { op: 'parity' }, { op: 'MEAS' },// classical decode on the bone
  ];
  const ledger = L.compile(distill);
  const leavesIn = 15, leavesOut = 1;
  console.log(`  ledger: ${JSON.stringify(ledger.totals)} — ${leavesIn} leaves in -> ${leavesOut} out; crossings ${ledger.crossings}`);
  check('BC3 the factory row: 15 leaves in, 1 out, at ~64 tableau ops + 3 bone ops — the exchange rate and the class split',
    ledger.leaves === 15 && ledger.totals.tableau >= 60 && ledger.totals.bone >= 3,
    `error suppressed eps->35 eps^3 in exchange for the 15:1 leaf rate — the protocol's own arithmetic all bone/tableau`);
}

console.log('\n══ BC4 — the bone-push: hoisting classical work out of the skin layer ══');
{
  // a worked circuit: quantum core + a classical parity subcomputation
  // written inside the skin layer (CNOT ladder + Z-readout) — the
  // compiler hoists what never touches superposition.
  const naive = [
    { op: 'H' }, { op: 'H' },                                  // crossings
    { op: 'T' },                                               // the irreducible leaf
    { op: 'CNOT', classical: true }, { op: 'CNOT', classical: true },
    { op: 'CNOT', classical: true },                           // parity ladder, classical data
    { op: 'Z', classical: true },                              // readout on classical line
  ];
  const { before, after, hoisted } = L.pushDown(naive);
  console.log(`  before: ${JSON.stringify(before.totals)} — after: ${JSON.stringify(after.totals)} (${hoisted} ops hoisted)`);
  check('BC4 the compiler\'s move: 4 skin-classified ops hoist to bone — leaf spend unchanged, only the crossings remain in tableau',
    before.totals.tableau === 6 && after.totals.tableau === 2 && after.totals.bone === 4 &&
    before.leaves === after.leaves && after.leaves === 1,
    `the leaf column is invariant (1 leaf) — the push moves bookkeeping, never currency; what stays in tableau is the two genuine crossings`);
}

console.log('\n══ BC5 — the crossing audit: a Hadamard is a crossing, not a gate budget ══');
{
  const circuit = [
    { op: 'H' }, { op: 'T' }, { op: 'H' },              // cross in, spend, cross out
    { op: 'CNOT' }, { op: 'H' }, { op: 'TOFFOLI' },
  ];
  const ledger = L.compile(circuit);
  check('BC5 crossings tracked in their own column — the plane boundary is crossed by H; the Toffoli now pays its multiplicative bill in rev-nl',
    ledger.crossings === 3 && ledger.leaves === 8 && ledger.totals.tableau === 4 && ledger.totals['rev-nl'] === 1,
    `3 crossings · 8 leaves (1 T + 7 TOFFOLI) · ${ledger.totals.tableau} tableau ops — the bone/skin boundary is a Hadamard, not a budget`);
}

console.log('\n══ BC6 — the collapse guard: kickback cannot launder leaves ══');
{
  // THE-COUPLER-CLASS's CC3: if nonlinear reversible work were free,
  // H·TOFFOLI·H would synthesize CCZ at zero leaves and the leaf
  // economy collapses. The honest split prices the AND on either plane.
  const kickback = L.compile([{ op: 'H' }, { op: 'TOFFOLI' }, { op: 'H' }]);
  const direct = L.compile([{ op: 'CCZ' }]);
  // and the bone-side version: a classical Toffoli hoisted down still pays
  const { before, after } = L.pushDown([{ op: 'TOFFOLI', classical: true }]);
  check('BC6 the multiplicative law: H·TOFFOLI·H prices the same 7 leaves as CCZ — and a hoisted classical F₂-AND still pays on the bone',
    kickback.leaves === direct.leaves && kickback.leaves === 7 &&
    before.leaves === 7 && after.leaves === 7,
    `kickback ${kickback.leaves} leaves = direct CCZ ${direct.leaves} — the leaf class is multiplicative work, plane-blind; U_ε's own price: coupler, 1 crossing (foreign floor 21)`);
}

console.log('\n══ BC7 — the coupler column: U_ε priced as a crossing, not a leaf ══');
{
  const circuit = [
    { op: 'H' }, { op: 'U_EPS' }, { op: 'U_EPS' }, { op: 'H' }, { op: 'T' },
  ];
  const ledger = L.compile(circuit);
  check('BC7 couplings price as crossings (bone→skin sign-injection), never as leaves — the (leaves, crossings, couplings) triple',
    ledger.couplings === 2 && ledger.crossings === 4 && ledger.leaves === 1,
    `2 couplings · 4 crossings · 1 leaf — the substrate's own sign costs a crossing; foreign synthesis would pay 21 leaves`);
}

console.log(`\nVECTOR ${checks.filter(Boolean).length}/${checks.length} ${checks.every(Boolean) ? '— GREEN' : ''}`);
process.exit(checks.every(Boolean) ? 0 : 1);
