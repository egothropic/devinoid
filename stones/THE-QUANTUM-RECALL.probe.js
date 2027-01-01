// ================================================================
// THE-QUANTUM-RECALL — the QPU earns its cortical seat: hypothesis
// superposition + amplified recall under ambiguity.
// ---------------------------------------------------------------
// The identity-bound lesson: a forced classical snap misclassified.
// The register's answer: hold EVERY compatible prototype suspended —
// the oracle marks what the senses observed, the iterate amplifies,
// measurement collapses. Pythia's office: superposition → closure.
// Register: the fanobit sector, 16 cells = 3 axis-qubits + sign-qubit,
// exact ℚ(√2) amplitudes (THE-FANOBIT-GROVER's own ring).
//   QR1: the hypothesis superposition — |Σ⟩ over 16 cells, exact
//   QR2: the oracle marks what the senses OBSERVED — a partial read
//        selects a denomination class, not a point
//   QR3: the iterate amplifies the hypothesis class — sin² curve,
//        optimal r measured
//   QR4: ambiguous recall vs the snap — a partial read recalls the
//        hypothesis SET honestly; a full read collapses to a cell
//   QR5: custody + verdict — the QPU works the senses' problem
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

// ── the exact ring: {a,b,e} = (a + b√2)·2^{−e/2} — THE-FANOBIT-GROVER verbatim ──
const lift = (x, e) => { let a = x.a, b = x.b, d = e - x.e;
  while (d >= 2) { a *= 2; b *= 2; d -= 2; } if (d === 1) { const na = 2 * b; a = na; b = x.a; } return [a, b]; };
const add = (x, y) => { const e = Math.max(x.e, y.e); const [xa, xb] = lift(x, e), [ya, yb] = lift(y, e);
  return { a: xa + ya, b: xb + yb, e }; };
const neg = x => ({ a: -x.a, b: -x.b, e: x.e });
const norm2 = x => (x.a * x.a + 2 * x.b * x.b) / Math.pow(2, x.e);
const zero = () => ({ a: 0, b: 0, e: 0 });
const one = () => ({ a: 1, b: 0, e: 0 });
const totalNorm = A => A.reduce((s, x) => s + norm2(x), 0);
const req = (x, y) => norm2(add(x, neg(y))) === 0;

// ── the fanobit sector: 16 cells = {sign, axis-v} — the cortex's prototypes ──────
const DIM = 16;
const cell = (s, v) => v | (s < 0 ? 8 : 0);
const ofCell = i => [i < 8 ? 1 : -1, i & 7];
const par = v => { let w = 0; for (let i = 0; i < 3; i++) w += (v >> i) & 1; return (w % 2) ? -1 : 1; };

const prep = () =>                               // |Σ⟩ = |+⟩^⊗4 — every amplitude 1/4 exactly
  Array.from({ length: DIM }, () => ({ a: 1, b: 0, e: 4 }));  // 1·2^{-4/2} = 1/4
const oracle = (A, marked) => A.map((x, i) => marked.has(i) ? neg(x) : x);
const eighth = x => ({ a: x.a, b: x.b, e: x.e + 6 });          // ÷8 = three true halvings
const diffuse = A => {                          // 2|Σ⟩⟨Σ| − I = S/8 − Aᵢ (FG3's own form)
  const S = A.reduce(add, zero());
  return A.map(x => add(eighth(S), neg(x))); };

// ---- QR1: the hypothesis superposition ----
const A0 = prep();
const unif = A0.every(x => req(x, { a: 1, b: 0, e: 4 }));
check('QR1 the hypothesis superposition', unif && Math.abs(totalNorm(A0) - 1) < 1e-12,
  `|Σ⟩ over 16 fanobit cells — every candidate prototype suspended at amplitude ` +
  `1/4 exactly, norm ${totalNorm(A0).toFixed(6)}: the cortex does not snap, it HOLDS`);

// ---- QR2: the partial read marks a denomination class ----
// the stimulus: observed features = {sign=+, axis-parity odd} — FG5's own
// denomination class; the unobserved rest stays superposed
const observed = new Set(); for (let i = 0; i < DIM; i++) { const [s, v] = ofCell(i);
  if (s > 0 && par(v) < 0) observed.add(i); }      // {+,1,2,4,7} — 4 cells
const marked = new Set(observed);
check('QR2 the oracle reads a partial observation', marked.size === 4,
  `the senses delivered a PARTIAL read (sign +, axis-parity odd) — the compatible ` +
  `hypotheses are a denomination class of ${marked.size} cells {+,1,2,4,7}: ` +
  `ambiguity kept as a SET, where the snap would have picked one`);

// ---- QR3: the iterate amplifies the hypothesis class ----
const M = marked.size, N = DIM;
const theta = Math.asin(Math.sqrt(M / N));
const optimal = Math.round(Math.PI / (4 * theta) - 0.5);
let A = A0, curve = [];
for (let r = 0; r <= optimal + 2; r++) {
  curve.push(markedIdx => markedIdx);            // placeholder
  const pm = A.reduce((s, x, i) => s + (marked.has(i) ? norm2(x) : 0), 0);
  curve[curve.length - 1] = pm;
  A = diffuse(oracle(A, marked)); }
const expected = r => Math.sin((2 * r + 1) * theta) ** 2;
const curveOK = curve.every((p, r) => Math.abs(p - expected(r)) < 1e-9);
check('QR3 the iterate amplifies hypotheses', curveOK && curve[optimal] > 0.9,
  `M=${M} marked cells: marked-mass curve ${curve.map(p => p.toFixed(3)).join(' ')} = ` +
  `sin²((2r+1)θ) EXACTLY, peak ${curve[optimal].toFixed(4)} at r=${optimal} — ` +
  `the register pulls the hypothesis class out of suspension coherently`);

// ---- QR4: ambiguous recall vs the snap ----
// case A (partial read): recall = the amplified hypothesis SET — report structure
const Amax = curve.indexOf(Math.max(...curve));
const caseA = { hypothesisSet: [...marked].map(i => ofCell(i).join(',')), mass: curve[Amax] };
// case B (full read): one cell compatible → single-cell recall
const fullRead = new Set([cell(1, 5)]);          // observed {+, 5} fully
let B = prep(); const thB = Math.asin(Math.sqrt(1 / DIM));
const optB = Math.round(Math.PI / (4 * thB) - 0.5);
for (let r = 0; r < optB; r++) B = diffuse(oracle(B, fullRead));
const massB = norm2(B[cell(1, 5)]);
check('QR4 ambiguous vs certain recall', massB > 0.94 && caseA.mass > 0.9,
  `partial read → the amplified hypothesis SET {${caseA.hypothesisSet.join(' ')}} at ` +
  `mass ${caseA.mass.toFixed(3)} (the cortex reports the AMBIGUITY — 4 candidates, ` +
  `not a forced pick); full read → single cell {+,5} at mass ${massB.toFixed(4)} — ` +
  `the same organ degrades honestly: certainty when observed, structure when not`);

// ---- QR5: custody + verdict ----
const worm = createSilverDataworm();
A.forEach((x, i) => worm.step(wordOf(Math.abs(Math.round(norm2(x) * 255))), `cell:${i}`));
check('QR5 the QPU works the senses\' problem', worm.verify(worm.molt()).settles,
  `hypothesis superposition → oracle → iterate → recall, all in the corpus's exact ` +
  `ring on the senses' own ambiguity problem; the register's work digests and settles`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
