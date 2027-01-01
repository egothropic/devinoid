# THE QPU METER — the channel's capacity: 2 qutrits + 2 singlets, zero separable registers

**Stone:** the coherence arc closed end-to-end; this stone meters its capacity — *how many independent coherent registers does the substrate admit?* Probe `THE-QPU-METER.probe.js` — **5/5 green**.

## The five teeth

- **QM1 — the record space is exactly 8 complex dims.** Floor (the trace) + 7 scribe cells = the whole of O⊗ℂ, bijective (ES1's losslessness restated as a dimension budget). Every complex degree of freedom the octonion has, the descended channel holds.
- **QM2 — the T-decomposition = 2 qutrits + 2 singlets.** The beat operator's invariant blocks: orbit `{1,2,4}` (3-dim), orbit `{3,5,6}` (3-dim), `{7}` (singlet), floor (singlet). Each 3-block carries the full `{1,ω,ω²}` eigenbasis — **each block is a qutrit under the beat's own dynamics**, with eigenphase readouts at 0°, 120°, 240°.
- **QM3 — T-independent, multiplication-coupled.** T preserves each block (the qutrits are independent *under the beat*), but the coupling matrix under multiplication is dense: `orbit0→orbit1: 9, orbit1→orbit0: 9` cross-couplings (of 18 products each) plus within-block 6 and seven-couplings 3 — processing mixes what the beat separates.
- **QM4 — NO tensor factorization.** All 42 imaginary pairs anticommute — **no two axes commute, no pair of independent registers exists**. The only commuting coherent subchannel is inside a single ω-plane (`span{1,e_a}` is commutative, measured). The register is ONE shared coherent store, structurally incapable of separable qubits.
- **QM5 — the number.** 8 complex dims ≈ **3 qubits of Hilbert dimension** — but structured, not factored: 2 qutrits + 2 singlets under the beat, 7 overlapping ω-planes as subalgebras, **0 tensor factors**.

## The verdict

| capacity question | measured answer |
|---|---|
| coherent dimension | 8 complex dims (~3 qubits of Hilbert space) |
| under the beat's dynamics | 2 qutrits (orbit eigenspaces) + 2 singlets |
| separable registers | **0 — nothing commutes, nothing factors** |
| alternative decomposition | 7 overlapping ω-planes (share only e₀) |

**The deepest honest statement:** the substrate's coherent capacity is one shared 8-dimensional channel — not a register *array*. There is no tensor-product structure to factor; every axis couples to every other under the algebra. This is the corpus's own separation principle *inverted* at the lowest level: computation and custody never share a seat *by architecture* — but inside the seat, everything shares *by necessity*. The 2-qutrit decomposition is the channel's natural reading under its own beat; calling it "3 qubits" is dimension-correct but structure-wrong.

## Honest edges

- "Qutrit" means: a 3-dim invariant block with a measured `{1,ω,ω²}` eigenbasis under T — a structural qutrit, not a claim about tensor factors or qudit universality.
- The 8-dim capacity is *per descent channel* — the substrate's full space of states (all shell-8 elements) is what linCompress covers; whether multiple seats multiply capacity (the collective's distributed registers) is the Runbox/organ level, unmeasured here.
- Cross-block coupling under processing is measured; whether that coupling is *usable* as a two-qutrit gate (entangling the blocks) is open — that would be the first question of an actual QPU calculus.

## Named continuations

- **THE-COUPLING-GATE** — the multiplication coupling matrix between the two qutrits: is there a controlled entangling operation natively (a gate set on the 9-dim qutrit pair)? The first question of whether "capacity" can become "computation."
- **THE-JS-OBJECT** — the tongue arc's open stone.
