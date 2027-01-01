# THE SEMICLASSICAL BYPASS — the seated unwind, metered (and the second defect the ring caught)

**Status: green — `node THE-SEMICLASSICAL-BYPASS.probe.js` → 5/5.**

Third stone of `THE-QPU-OPTIMIZATION.build-plan.md`. THE-SEATED-SCHEDULER proved
the Griffiths–Niu adaptive loop runs on the corpus's own control carrier; this
stone **meters** it — run on `voltage-ring.js`, the shared ring's first live
consumer.

## The measured ledger (B1–B2)

Semiclassical inverse-QFT of all 8 clock states `|φ_y⟩ = 2^{-3/2}Σ_x ζ^{xy}|x⟩`,
every input reading its own y deterministically:

| input y | H | 1-qubit unwinds | measurements | controlled-2q |
|---|---|---|---|---|
| 0,4 | 3 | 0 | 3 | **0** |
| 2,6 | 3 | 1 | 3 | **0** |
| 1,3,5,7 | 3 | 2 | 3 | **0** |

vs the standard circuit (SL3): {H:3, controlled-phase:3, swap:1}.

**The 2-qubit class is eliminated entirely** — and the single-qubit spend is
*data-conditioned*: y=0 pays nothing, y=7 pays the full unwind. Control-flow
pricing, not a gate count.

## The relocated wall (B3)

Depth-n semiclassical Fourier needs **only single-qubit ζ_{2ⁿ} rotations** —
never a controlled pair. The priced object for depth 4 is **one cyclotomic
rung**: [ℚ(ζ₁₆):ℚ(ζ₈)] = 2 — the wall moved from the controlled-gate *ladder*
to the single-qubit *alphabet*. The accumulator (`acc4 = m3+2m2+4m1`) is free
classical arithmetic on the bone — per the coherence and carrier rulings, the
control plane costs nothing.

## Truncation economics (B4)

Dropping the least-significant unwind (the π/4 term) costs **exactly cos²(π/8)
= 0.8536** correct-bit probability on affected inputs; unaffected inputs stay
exact (mean 0.9268). The approximate-QFT truncation trade is real, and its
price is measured to the integer — the register can *buy* effective depth at a
known, metered fidelity.

## ⚠ THE SECOND DEFECT — the corpus's `norm2` was not a Born measure

Caught while metering B4: the inlined `norm2 = (a²+2b²)·2^{−e}` computes a
positive-definite *zero-test* — correct there. But the inlined copies also used
it as a **Born probability**, where it is wrong on mixed elements:
`(a+b√2)² = a²+2b² + 2ab√2` — the cross-term is silently dropped. (The observed
symptom: an amplitude of true modulus² 0.8536 reporting 0.5.)

**Blast radius, audited:** every sealed quantitative claim stands —
- Grover/fanobit probes: amplitudes pure-sector (a-only or b-only) → norm2 exact;
- the emit/distillation line: used its *own* arithmetic path (real coefficient
  arrays + BigInt (A+B√2)/Z pairs) → never touched this norm;
- SEATED-SCHEDULER/SHOR-PERIOD: deterministic marginals + norm-only comparisons
  → the defect can't distort a 0-or-1 read.

It fires only in a measurement class no sealed probe performed: **marginal
probabilities over post-Hadamard mixed amplitudes** — exactly what the bypass
needed. The organ now exports `born2(z) = val(z·z̄)` — |z|² exact in the ring,
then evaluated; `norm2` remains for zero-tests, documented. The sealed copies
stay sealed (both defects now documented: `lift`'s stale-`a` for odd gaps ≥3,
and `norm2`'s missing cross-term — THE-SHARED-RING.finding carries the addendum).

## What this stone claims

The ζ₁₆ wall priced at depth 3 is real — but the semiclassical path shows the
wall prices **alphabet precision on single qubits**, not gate ladders. Combined
with the Walsh line (the object's own group: free at every depth) the Fourier
map is now fully metered: *abelian free · cyclic adaptively-priced (one rung,
single-qubit) · nonabelian the ℚ(√−7) extension*. And consolidation keeps paying:
two latent defects in the inlined ring caught and documented in two stones.
