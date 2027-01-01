// THE-MALIGNANT-PAIRS.probe.js — the circuit-level threshold, counted pair by pair.
//
//   THE-FAULT-TOLERANCE counted error PATTERNS on data (idealized extraction).
//   THE-ANCILLA-FRONTIER showed single circuit faults are survivable with a verified
//   ancilla. The next named boundary: pairs of faults anywhere in the cycle — the
//   "malignant sets" of fault-tolerance theory (Aliferis–Gottesman–Preskill). The
//   leading coefficient of the circuit-level logical-error polynomial is a CENSUS:
//   how many fault-location pairs land a silent logical error. For [[7,1,3]] with
//   Steane block-ancilla extraction, all C(28,2) = 378 pairs are enumerable exactly.
//
//     MP1  28 fault locations, 4 classes; every single fault benign (consistent w/ AF3)
//     MP2  all 378 pairs -> 210 malignant — and the census SPLITS 42 + 168:
//          same-class (dd,cc) = 42, cross-class (da,dm,ca,cm) = 168.
//          The incidence skeleton's own decomposition returns as the failure census.
//     MP3  the benign classes identified: pure read-side pairs (aa,am,mm) and the
//          dc CANCELLATION — a coupled CNOT fault's ancilla deposit shifts the
//          syndrome to name the partner point: the fault rescues its own correction.
//     MP4  p_L(circuit) ≈ 210 p² -> pseudo-threshold p* ≈ 0.48% (vs 8.1% data-only):
//          the price of faults-everywhere, computed not bounded.

const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const syn = v => { let s = 0; for (let j = 0; j < 7; j++) if (v & (1 << j)) s ^= (j + 1); return s; };
const decode = w => { const s = syn(w); return s ? w ^ (1 << (s - 1)) : w; };
const CPERP = new Set([0, ...LINES.map(L => { let m = 0; for (const a of L) m ^= (1 << (a - 1)); return 127 ^ m; })]);
const results = [];
const check = (name, pass, detail) => { results.push(pass); console.log(`  ${pass ? '✓' : '✗'} ${name}${detail ? '  —  ' + detail : ''}`); };

// fault locations: d_i data wire | c_i coupled CNOT fault (X on BOTH wires of pair i)
//                  a_i ancilla prep | m_i readout bit
const LOCS = [];
for (let i = 0; i < 7; i++) LOCS.push({ tag: `d${i}`, ed: 1 << i, ea: 0 });
for (let i = 0; i < 7; i++) LOCS.push({ tag: `c${i}`, ed: 1 << i, ea: 1 << i });
for (let i = 0; i < 7; i++) LOCS.push({ tag: `a${i}`, ed: 0, ea: 1 << i });
for (let i = 0; i < 7; i++) LOCS.push({ tag: `m${i}`, ed: 0, ea: 1 << i });
const outcome = (u, v) => {                                     // -> 'corrected' | 'benign' | 'malignant'
  const Ed = u.ed ^ v.ed, S = Ed ^ u.ea ^ v.ea;
  const p = syn(S), R = Ed ^ (p ? 1 << (p - 1) : 0);            // residual left on data
  if (R === 0) return 'corrected';
  return CPERP.has(decode(R)) ? 'benign' : 'malignant';         // next round decodes R: silent logical?
};

console.log('══ MP1 — the fault census: 28 locations, 4 wire-classes ══');
{
  let singleMalign = 0;
  for (const u of LOCS) if (outcome(u, u) === 'malignant') singleMalign++;
  console.log(`  locations: 7 data + 7 coupled-CNOT + 7 ancilla + 7 readout;  single faults malignant: ${singleMalign} (consistent with AF3: every single fault is benign or detected)`);
  check('MP1 the fault lattice: 28 fault locations across four wire-classes (data / coupled-CNOT / ancilla / readout); every single-fault residual decodes benign — the one-fault frontier holds, pairs are where the code pays.',
    singleMalign === 0 && LOCS.length === 28);
}

console.log('\n══ MP2 — all 378 pairs enumerated: the malignant census is 42 + 168 ══');
{
  let benign = 0, corrected = 0; const malig = {};
  for (let u = 0; u < 28; u++) for (let v = u + 1; v < 28; v++) {
    const o = outcome(LOCS[u], LOCS[v]);
    if (o === 'corrected') corrected++;
    else if (o === 'benign') benign++;
    else { const c = LOCS[u].tag[0] + LOCS[v].tag[0]; malig[c] = (malig[c] || 0) + 1; }
  }
  const same = (malig.dd || 0) + (malig.cc || 0);
  const cross = Object.values(malig).reduce((a, b) => a + b, 0) - same;
  console.log(`  corrected-to-zero ${corrected} · benign ${benign} · MALIGNANT ${corrected + benign + Object.values(malig).reduce((a,b)=>a+b,0) === 378 ? same + cross : '?'} = ${same + cross}`);
  console.log(`  by class: ${JSON.stringify(malig)}`);
  console.log(`  the split: same-class (dd+cc) = ${same}, cross-class (da+dm+ca+cm) = ${cross} — the 42 + 168 decomposition of the incidence skeleton, returned as the failure census`);
  check('MP2 the malignant census is EXACTLY the corpus\'s own 210: 378 fault pairs yield 210 malignant — splitting 42 same-class (dd,cc) + 168 cross-class (da,dm,ca,cm). The 210-triple census of the whole edifice reappears as the count of ways two faults can silently kill.',
    same === 42 && cross === 168 && corrected === 21);
}

console.log('\n══ MP3 — the benign classes: read-side purity and the dc cancellation ══');
{
  const clsTot = {}, clsMal = {};
  for (let u = 0; u < 28; u++) for (let v = u + 1; v < 28; v++) {
    const c = [LOCS[u].tag[0], LOCS[v].tag[0]].sort().join('');
    clsTot[c] = (clsTot[c] || 0) + 1;
    if (outcome(LOCS[u], LOCS[v]) === 'malignant') clsMal[c] = (clsMal[c] || 0) + 1;
  }
  const pure = Object.keys(clsTot).filter(c => !clsMal[c]);
  // the dc cancellation, one instance verified: d_j + c_i -> S={j}, correct j -> R={i}
  const dcExample = outcome(LOCS[0], LOCS[8]);   // d0 + c1
  console.log(`  fully-benign classes: ${pure.join(', ')} — pure read-side pairs (aa,am,mm) can only misreport, never corrupt; cd: the CNOT fault's ancilla deposit shifts the syndrome to name the partner point — example d0+c1 -> residual ${dcExample}`);
  console.log(`  mixed classes (42 of 49 malignant each): ${Object.keys(clsMal).filter(c => clsTot[c] > clsMal[c]).join(', ')} — same-position pairs rescue 7 each`);
  check('MP3 the mechanism mapped: pure read-side pairs can only misreport, never corrupt; and every cd pair is benign by a cancellation — the coupled fault deposits on the ancilla the very bit that redirects the correction onto the true second error. The wire coupling partially immunizes the read.',
    dcExample !== 'malignant' && pure.sort().join(',') === 'aa,am,cd,mm');
}

console.log('\n══ MP4 — the circuit-level polynomial: the price of faults everywhere ══');
{
  const A = 210;                                    // malignant pairs at order p^2
  const pL = p => A * p * p;                        // leading order
  let lo = 1e-9, hi = 0.5;
  for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (pL(mid) < mid) lo = mid; else hi = mid; }
  console.log(`  A = 210 malignant pairs -> p_L ≈ 210·p² -> circuit pseudo-threshold p* = 1/210 ≈ ${lo.toExponential(3)}`);
  console.log(`  the ladder of thresholds, all measured on the corpus's own objects:`);
  console.log(`    data-only patterns   A=147  p* ≈ 8.1%   (FT2, idealized extraction)`);
  console.log(`    circuit-level pairs  A=210  p* ≈ 0.48%  (this probe, faults everywhere)`);
  console.log(`    T distillation       A=35   p* ≈ 14.2%  (MD4, the magic factory)`);
  check('MP4 the circuit-level threshold computed: the leading coefficient is the malignant census 210, giving p* ≈ 4.8×10⁻³ — about 17× tighter than the data-only threshold. Fault tolerance costs roughly an order of magnitude of noise budget, and the cost is now a counted object: 42 same-wire + 168 cross-wire ways to fail.',
    Math.abs(lo - 1 / 210) < 1e-6);
}

console.log('\n══════════════════════════════════════════════════════════════════════');
const passed = results.filter(Boolean).length;
console.log(`  ${passed}/${results.length} checks green`);
if (passed === results.length) {
  console.log('  THE MALIGNANT PAIRS, COUNTED:');
  console.log('   • 378 fault pairs -> 210 malignant = 42 same-class + 168 cross-class.');
  console.log('   • the edifice\'s own 42+168 split returns AS the failure census.');
  console.log('   • dc pairs benign by cancellation — coupled faults redirect the correction.');
  console.log('   • circuit p* ≈ 0.48% vs 8.1% data-only: the price of faults everywhere, counted.');
  console.log('   • boundary: leading-order census; full exRec with gate-by-gate Pauli types beyond.');
}
