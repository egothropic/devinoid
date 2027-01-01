# THE FAULT TOLERANCE — the code's own error curve, measured exactly

**Probe:** `THE-FAULT-TOLERANCE.probe.js` — 5/5 green.
**Tier:** derived + measured (error-correction theory exact; circuit-level FT named boundary).

## The question

Fault tolerance is a number: the logical error rate p_L(p) — the probability a random
noise pattern defeats the decoder — as a function of the physical rate p. For [[7,1,3]]
the whole pattern space is enumerable (4^7 = 16384 Pauli patterns), so the polynomial is
EXACT, not a bound. Its fixed point is the pseudo-threshold; its iterates are the
concatenation recursion.

## The complete error table (FT1)

Every pattern's fate, classified by decoding it and asking where the residual lands
(residual ∈ C always; benign iff in C⊥ — acts as stabilizer — else a logical coset):

  weight:     0    1    2    3     4     5     6     7
  fatal:      0    0  147  693  2226  3822  3675  1725

- weight-1 fatal = 0 — all 21 single errors corrected (the d=3 promise, exhaustive)
- benign total = 4096 = exactly 1/4 of all patterns — the four logical cosets
  {I, X̄, Z̄, Ȳ̄} equally likely at full mixing: a deep consistency check on the decode

## The polynomial and the threshold (FT2, FT5)

  p_L(p) = Σ_w N_w · (p/3)^w · (1−p)^{7−w}      (depolarizing: p/3 per non-I Pauli)
         ≈ 16.3·p² for small p                  (leading coefficient N₂/9 = 147/9)

  p_L(0.01) = 1.58×10⁻³   → 6.3× suppression
  pseudo-threshold:  p* = 0.0811   (p_L = p crossover — break-even of the whole scheme)

The recursion p ↦ p_L(p) — concatenated Steane, level k's blocks are level-(k−1) encodings:
  0.01 → 1.6e-3 → 4.0e-5 → 2.7e-8 → 1.2e-14 → 2.2e-27 → 8.1e-53

**The threshold theorem in miniature: the threshold IS the repelling fixed point of the
code's own polynomial, and every level multiplies a quadratic suppression.**

## The two structural FT properties (FT3, FT4)

- **Faulty correction never hides**: a mis-syndrome applies the wrong correction —
  residual = a weight-2 word, ALWAYS with nonzero syndrome (42/42): the next cycle sees
  every misread. Faults degrade to detectable errors, never invisible logical ones.
- **Transversal propagation is cell-local**: a bad physical CNOT deposits any 2-qubit
  error on its pair — weight ≤1 per block, always correctable (112/112); good gates
  propagate errors position-to-position along the diagonal pairing (X_c→X_cX_t,
  Z_t→Z_cZ_t) — a fault cannot hop cells.

## Edifice context

The arc now reads: the code's stabilizers are the bone's own kernel (C⊥ = line-complements);
its error group is the skin's own defect group (Pauli-Loop); its decoder is the seated
control (Correction-Control); and its fault tolerance — the number the whole scheme is
judged by — is a polynomial whose coefficients are Fano combinatorics (147 weight-2
fatal patterns = 189 − 42 cross-type pairs).

**Honest boundary, kept:** this is error-correction THEORY measured exactly — the logical
failure rate, fault detectability, and transversal locality. Full circuit-level fault
tolerance (faulty ancilla extraction, flag qubits, cat-state verification, measurement
overhead) is the named frontier beyond — the code's FT capacity is proven; its FT
engineering is not yet simulated.

## Numbers

16384 patterns · 4096 benign = 2^12 = 1/4 · fatal census [0,0,147,693,2226,3822,3675,1725]
· leading coeff 147/9 ≈ 16.3 · p* ≈ 0.0811 · recursion floor 8.1e-53 at level 6
