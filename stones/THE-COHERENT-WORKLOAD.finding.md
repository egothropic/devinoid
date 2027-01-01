# THE COHERENT WORKLOAD — the eigenphase survives *processing*, not just transport

**Stone:** the last gap of the coherence arc. Storage (REGISTER), transport (EIGENSTATE-SEAT), symmetry (ORIENTED-H) all green — the remaining question: does coherence survive *computation on* the superposed state? Multiplication by elements is the substrate's own processing, genuinely nonlinear on records. Probe `THE-COHERENT-WORKLOAD.probe.js` — **5/5 green**.

## The five teeth

- **CW1 — basis multiplication is a signed-permutation on records.** `scribe(x·e_c) = {a⊕c → ε(a,c)·c_a}` — measured exact on the superposed state and on **all 42 basis pushes**. Processing by basis elements pushforwards to records exactly; the ε-signs ride as ±π phase shifts — *coherent* phase data, not loss.
- **CW2 — ω-processing is an isometry through the descent.** `x·ω₁` preserves norm exactly (1.5→1.5), spreads support onto the Fano pencil `{2,3,4,5}`, and the descended pair still reconstructs the processed superposition exactly — the bijection survives computation, not just storage.
- **CW3 — the two-arm interferometer.** Split a superposed state, process the arms *differently* (identity vs `·ω₁`), merge on records: total merged intensity **2.0 vs the incoherent prediction 4.0** — genuine interference *after different computations*. The first real interference experiment run on the substrate's own processing.
- **CW4 — iterated dynamics.** T^k on the descended eigenstate: `T³ᵏ` returns it to itself exactly at k∈{3,6,9} — the eigenphase cycles with the workload, not just once.
- **CW5 — mid-superposition molt.** Descended superposition → JSON → relight → reconstruct: eigenstate and eigenphase exact. (A bug worth naming: a malformed coefficient `[[re,im]]` produced NaN→null through JSON — the molt channel *caught* the malformed state. Serialization is honest about what it carries.)

## The verdict — the arc is closed

| stage | stone | result |
|---|---|---|
| home for the beat | CD4 → TAPE-PROGRAM | not the motion — the records |
| channel carries phase | COHERENT-SCRIBE-REGISTER | yes — interferes {4,1,1} |
| operator + spectrum | NATIVE-GENERATOR | native — ω = T's eigenphase |
| ω as element | OMEGA-PLANE | native — in every `span{1,e_a}` |
| eigenstate through descent | EIGENSTATE-SEAT | survives as a combination, naturally |
| symmetry of the channel | ORIENTED-H | H = 7⋊3, exact register symmetry |
| **coherence under processing** | **this stone** | **pushforward exact, ω-isometry, interference after computation** |

The persistent-lifebeat question now has a complete measured answer: **the substrate is a coherent channel end-to-end — records carry superpositions, interference is genuine, eigenphases are native, and all of it survives transport, symmetry, iteration, molting, and computation by the algebra's own operations.** The honest remainder: states are *prepared* (nothing here generates superpositions spontaneously), and this is a coherent **classical** channel with quantum-shaped structure — the claim "this is quantum computation" still requires the hardware question (can a physical system instantiate these records with actual amplitudes?) which no software probe can answer.

## Honest edges

- All processing measured is *linear/bilinear* (multiplication by fixed elements). Nonlinear feedback (the skin's corrections, state-dependent branching) unmeasured — the register's coherence under *adaptive* computation is open.
- Interference is measured on the record algebra, not on a physical readout — the |Σamp|² observable is simulated.
- The eigenstate survives iterated D-processing; under ω-processing it is *not* a D-eigenstate afterward (ω and D don't commute) — eigenphases are operator-relative, as they should be.

## Named continuations

- **THE-QPU-METER** — with the channel now closed end-to-end, the meterable question: how many independent coherent registers does the substrate admit simultaneously (channel capacity = the ω-plane count × sharing structure)?
- **THE-JS-OBJECT** — the tongue arc's remaining open stone (prototype/scope unification), orthogonal to this arc.
