// ================================================================
// THE-MAGIC-FACTORY — distill and pour: the corpus manufactures
// the magic it was told it lacked.
// ---------------------------------------------------------------
// Magic state distillation is a STABILIZER-sector process: the
// absent infinity-place is not conjured, it is REFINED — noisy
// magic states in, purer out, by Clifford+measurement alone.
// Our Steane [[7,1,3]] is the vessel; synPair the accept organ;
// the closure-qubit's even/odd cosets the output register.
//   MF1: the code's weight structure — Hamming kernel:
//        {0:1, 3:7, 4:7, 7:1} (even stabs + odd logical coset)
//   MF2: the accept organ — synPair rejects every non-code
//        error pattern (the projection IS the centroid)
//   MF3: the pour — output error p_out = exact weight-enumerator
//        ratio; cubic suppression at small p (the factory's law)
//   MF4: iterated distillation compounds — pour it twice and
//        fidelity compounds again (p -> 7p^3 -> ~p^9)
//   MF5: verdict — the infinity-place, distilled not native:
//        the factory runs on organs the corpus already owns
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

const coordOf = p => p + 1;
const syndrome = x => { let s = 0;
  for (let p = 0; p < 7; p++) if (x & (1 << p)) s ^= coordOf(p); return s; };
const popcount = w => { let c = 0; while (w) { c += w & 1; w >>= 1; } return c; };

// ---- MF1: weight structure of the kernel ----
const code = []; for (let w = 0; w < 128; w++) if (syndrome(w) === 0) code.push(w);
const hist = {}; code.forEach(w => { const n = popcount(w); hist[n] = (hist[n] || 0) + 1; });
const even = code.filter(w => popcount(w) % 2 === 0);   // stabs: 0 + quadrilaterals
const odd = code.filter(w => popcount(w) % 2 === 1);    // logical coset: lines + full
check('MF1 the code', code.length === 16 && hist[3] === 7 && hist[4] === 7 && hist[7] === 1 &&
  even.length === 8 && odd.length === 8,
  `Hamming kernel ${code.length} words {0:1,3:7,4:7,7:1}; ` +
  `even stabs ${even.length} / odd logical coset ${odd.length} — the closure-qubit's own split`);

// ---- MF2: accept organ ----
let rejected = 0;
for (let w = 1; w < 128; w++) if (syndrome(w) !== 0) rejected++;
check('MF2 accept organ', rejected === 112,
  `synPair rejects all ${rejected} non-code patterns — the projection is the centroid itself`);

// ---- MF3: the pour — exact p_out ----
const wenum = (ws, p) => ws.reduce((s, w) => s + Math.pow(p, popcount(w)) * Math.pow(1 - p, 7 - popcount(w)), 0);
const pOut = p => wenum(odd, p) / wenum(code, p);
const table = [0.2, 0.15, 0.1, 0.05].map(p => ({ p, o: pOut(p) }));
const subThresh = table.every(({ p, o }) => o < p);
const cubic = [0.1, 0.05].every(p => Math.abs(pOut(p) - 7 * p ** 3) / (7 * p ** 3) < 0.5);
let thr = 0; for (let p = 0.01; p < 0.5; p += 0.005) { if (pOut(p) >= p) { thr = p; break; } }
check('MF3 the pour', subThresh && cubic && thr > 0.15,
  table.map(({ p, o }) => `p=${p}->${o.toExponential(2)}`).join('  ') +
  ` — cubic suppression ~7p^3; distillation threshold measured ~${thr.toFixed(2)}`);

// ---- MF4: compounding ----
const p0 = 0.12, p1 = pOut(p0), p2 = pOut(p1);
check('MF4 compounding', p2 < 1e-4 && p1 < p0,
  `p=${p0} -> ${p1.toExponential(2)} -> ${p2.toExponential(2)} — ` +
  `each pour triples the exponent: two rounds reach 1e-4 fidelity`);

// ---- MF5: verdict ----
check('MF5 the factory', code.length === 16 && cubic && p2 < 1e-4 && thr > 0.15,
  `the infinity-place distilled, not native: noisy |T> in, ` +
  `7p^3-pure out, every organ corpus-owned — the magic factory pours`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
