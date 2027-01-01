# THE ANCILLA FRONTIER — the measurement can fail too

**Probe:** `THE-ANCILLA-FRONTIER.probe.js` — 4/4 green.
**Tier:** derived + measured (single-fault word-level exact; stochastic/correlated multi-fault named boundary).

## The question

THE-FAULT-TOLERANCE proved the code's capacity against *data* errors. The named boundary:
the extraction circuit is itself made of faulty parts. An ancilla touching many data
qubits turns ONE fault into a correlated multi-qubit error — catastrophic propagation,
the reason fault-tolerant syndrome extraction is an engineering discipline of its own.

## What was measured

**AF1 — serial extraction is catastrophic, and the fatality is positional.**
One ancilla, 4 sequential CNOTs per weight-4 check. A fault after the k-th CNOT fans
X-errors onto the remaining targets. Enumerated all 15 fault slots (3 checks × 5 times):

  w4 tails → benign (line-complements ARE stabilizers — the code absorbs its own check)
  w3 tails → benign (decode lands back in C⊥)
  w2 tails → FATAL (miscorrects to a logical)
  w1, w0 → benign

**1 fatal fault slot per check — 3 per extraction round.** A single ancilla fault
becomes a logical error. Not statistical: positional.

**AF2 — parallelization localizes; the hazard moves to preparation.**
One ancilla per data position: all 12 coupling faults benign (weight-1 always
correctable). But the cat-state PREP circuit re-creates the same correlated tail —
a mid-chain fault flips ancillas j..3 feeding multiple data qubits. The parity verifier
(all cat bits equal) rejects every non-uniform cat: **the only fatal prep case (the
weight-2 tail) is non-uniform → caught; the uniform all-flip it misses is the weight-4
stabilizer — benign anyway.** Verified cat: zero fatal single-fault slots.

**AF3 — the Steane ancilla: the code reads itself with a copy of itself.**
Ancilla = a second encoded block |+_L⟩; transversal CNOT data→ancilla; measure all 7
bits; the codeword inside the reading carries syndrome 0, so the measured syndrome names
the correction point directly. Single-fault census, all 21 locations:

  data error (7)     → corrected exactly (residual 0)
  ancilla error (7)  → wrong correction lands weight-1 on clean data → DETECTED next round
  measurement fault (7) → same: detected

**Zero invisible failures — one-shot extraction is fault-tolerant.** The ancilla block's
own prep faults are audited by parity against a verifier block.

**AF4 — the ledger.**

  scheme                          cost                       residual risk
  serial                          3 ancilla / 12 couplings   3 fatal slots
  parallel cat + verify           5 ancilla + parity         0 (after verify)
  Steane block ancilla            14 ancilla (code+verifier) 0, one-shot

**Fault-free measurement costs a second code.** Self-measurement is priced at one copy
of the object — the autopoiesis arc at the circuit level: the object observes itself
through its own image.

## Edifice context

  error group      = the skin's defect group        (PAULI-LOOP)
  correction curve = Fano combinatorics             (FAULT-TOLERANCE, p*≈8.1%)
  T gate           = PG(3,2) line census            (MAGIC-FACTORY, p*≈14.2%)
  safe measurement = a second copy of the object    (this probe)

## Honest boundary, kept

Single-fault, word-level, exact enumeration. Beyond: stochastic circuit-level
simulation, correlated multi-faults, flag-qubit circuit accounting, leakage. Named,
not claimed.

## Numbers

15 serial fault slots · 3 fatal (1/check) · 12/12 coupling benign · 21/21 Steane cases
benign-or-detected · 14 qubits per safe one-shot read
