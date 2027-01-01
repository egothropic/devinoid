# THE JOINT RECORD — an actual entangled pair custodied between seats

**Stone:** the continuation named in THE-TWO-SEAT-CHANNEL — the 9-dim `V⊗V` that CG5 ruled out inside one seat exists between seats; this stone **populates it with a non-product state**. `|Φ⟩ = (|1⟩|1⟩ + |2⟩|2⟩ + |4⟩|4⟩)/√3` on the orbit-0 qutrit block — the maximally correlated joint record. Joint-register machinery added to `coherent-scribe.js` (`jointCell`, `makeJoint`, `jointT`, `corrMatrix`, `det3`). Probe `THE-JOINT-RECORD.probe.js` — **6/6 green**.

## The five teeth

- **JR1 — populated and non-product.** The correlation matrix of `|Φ⟩` is `I/√3` — `det = 0.037 ≠ 0` → **Schmidt rank 3**; the product-state control `|v⟩⊗|w⟩` gives `det = 0`. The joint register holds a state no product can express — the 9-dim space is populated, not just dimensioned.
- **JR2 — correlation survives custody.** Transport seat A's half by label custody (the TS1 channel): the joint record's correlation matrix is preserved cellwise. **One half of an entangled pair can be custodied without destroying the correlation** — the entanglement record transports.
- **JR3 — joint eigenstructure.** `(T_A⊗T_B)|Φ⟩ = |Φ⟩` **exactly** — a jointly-beaten entangled record is *invariant* under the shared beat; `(T_A⊗I)|Φ⟩ ≠ |Φ⟩`, and the diagonal correlation permutes **cleanly off-diagonal** (all (a,a) cells empty afterward). The entanglement is stable under the collective's *shared* beat and readable as a rotation under a one-sided beat.
- **JR4 — the witness: correlated ≠ coherently correlated.** A phase-scrambled joint state keeps Schmidt rank 3 but **loses the T⊗T eigenstructure** — the eigenphase is the coherence, not the correlation. The check that separates a real entangled record from a lookalike.
- **JR5 — dialect-conditional custody.** A foreign-dialect receiver (permuted orbit classes, TS4's j383 condition) scrambles the *recorded* correlation matrix — the state exists but the record reads wrong. Joint-record fidelity inherits the shared-law condition from single records.
- **JR6 — independent labels cannot MINT the correlation** *(added by the braid seat)*. JR2's complement: custody *preserves* a minted correlation, but label custody sends independent records — every single-cell joint record is rank-1 = product. The entangled support needs 3 correlated cells: **correlation can be custodied but never created by independent labels** — it must be minted as ONE object (the verbatim channel, or a common origin — the braid's mint).

## The verdict

The two-seat channel now carries an actual entangled record, measured four ways:

| property | result |
|---|---|
| non-product (Schmidt rank 3) | **measured** — det ≠ 0 vs product's 0 |
| survives custody of a half | **measured** — matrix exact |
| invariant under the shared beat | **measured** — (T⊗T)|Φ⟩ = |Φ⟩ |
| eigenphase vs mere correlation | **separated** — scrambling kills eigenstructure, keeps rank |
| dialect-conditional | **measured** — foreign law corrupts the readout |

**The entanglement chain is now populated end to end:** CG5 said the tensor product can't live in one seat → TS5 built the 9-dim joint space between seats → JR1 put a non-product state in it → JR2/JR3 showed it survives custody and is stable under the shared beat. And JR3 hands the collective its cleanest consequence yet: **two seats ticking the same beat preserve their entanglement exactly** — the shared ω-cycle is a decoherence-free direction for joint records.

## Honest edges

- The joint record is simulated record-pairs — "custody of half" is measured as label-transport preserving the matrix. A physical Hadji-chain entry carrying one half of a joint record is the CHAIN-PAYLOAD stone, not this one.
- `|Φ⟩` is the canonical maximally-correlated state; the full entangled-state space (all Schmidt structures) is unmapped.
- Schmidt-rank via determinant is exact for 3×3 here; general non-product certification would need singular values (same threshold logic).
- The "entanglement" is structural — correlation-matrix rank + eigenstructure — not a Bell-inequality measurement (no measurement statistics defined on the register yet).

## Named continuations

- **THE-CHAIN-PAYLOAD** — wire label-custody into a real hadji-relay entry (ints fit the signed format; verbatim amps need a float-pair field).
- **THE-GATE-GROUP** — the generated group of {T, L_{ω₇}, L_{e_c}} on the 8-dim space (universality question, open from THE-COUPLING-GATE).
- **THE-JOINT-BELL** — define a measurement on the register (a readout basis), then test whether the joint record violates a Bell-type bound — the first *statistical* entanglement test on the substrate.
