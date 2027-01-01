# THE MALIGNANT PAIRS — the circuit-level threshold, counted pair by pair

**Probe:** `THE-MALIGNANT-PAIRS.probe.js` — 4/4 green.
**Tier:** derived + measured (leading-order malignant census exact; full exRec with gate-by-gate Pauli types named boundary).

## The question

FT2's polynomial assumed idealized extraction; AF showed single circuit faults are
survivable. The true circuit-level threshold lives at the NEXT order: pairs of faults
anywhere in the extract+correct cycle whose joint residual lands a SILENT logical —
the "malignant sets" of Aliferis–Gottesman–Preskill. The leading coefficient of the
circuit polynomial is a census, and for [[7,1,3]] with Steane block-ancilla all
C(28,2) = 378 pairs are enumerable exactly.

## The fault lattice (MP1)

28 locations, four wire-classes: 7 data wires (d) · 7 coupled CNOT faults (c — deposits
X on BOTH wires of its pair, the worst case) · 7 ancilla-preparation wires (a) ·
7 readout bits (m). Single faults: zero malignant (consistent with AF3's 21/21).

## The malignant census is the corpus's own 210 (MP2)

All 378 pairs enumerated. Residual after decode → silent logical iff decode(R) ∉ C⊥.

  corrected-to-zero: 21 · benign: 147 · MALIGNANT: 210

  by class:   dd 21 · cc 21 · da 42 · dm 42 · ca 42 · cm 42
  the split:  same-class (dd+cc) = 42, cross-class = 168

**The 42 + 168 decomposition of the incidence skeleton — the edifice's own triple
census — returns as the count of ways two faults can silently kill.** dd and cc are
fully malignant (all 21 pairs); each mixed class loses exactly its 7 same-position
pairs (the ancilla fault matching the data error gives the right syndrome — rescued).

## The benign classes and the dc cancellation (MP3)

- **aa, am, mm** — pure read-side pairs can only misreport, never corrupt.
- **cd** — every data×coupled-CNOT pair is benign: the CNOT fault's ancilla-side deposit
  shifts the syndrome to name the partner point, redirecting the correction onto the
  true second error. The wire coupling partially immunizes the read.

## The threshold ladder (MP4)

  layer                      A      p*        source
  data-only patterns         147    ≈ 8.1%    FT2 (idealized extraction)
  circuit-level pairs        210    ≈ 0.48%   this probe (faults everywhere)
  T distillation             35     ≈ 14.2%   MD4 (the magic factory)

**The circuit-level pseudo-threshold p* = 1/210 ≈ 4.8×10⁻³** — about 17× tighter than
the data-only estimate. Fault tolerance costs roughly an order of magnitude of noise
budget, and the cost is now a counted object.

## Honest boundary, kept

Leading-order census (pairs at order p²) under a stated fault model — worst-case
coupled CNOT faults, verified ancilla, X-side analysis (Z is symmetric). Beyond:
full exRec rectangles with gate-by-gate Pauli fault types, higher-order terms, and the
concatenated circuit recursion. Named, not claimed.

## Numbers

28 locations · 4 wire-classes · 378 pairs · 210 malignant = 42 + 168 · benign classes
{aa,am,mm,cd} · A = 210 · p* ≈ 4.76×10⁻³
