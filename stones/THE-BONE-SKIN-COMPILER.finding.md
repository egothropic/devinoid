# THE BONE/SKIN COMPILER — the ledger makes the leaf column visible

**Stone 6 of THE-QPU-OPTIMIZATION.build-plan — cut.** New organ `cost-ledger.js`: the corpus's native cost-class map made a compiler pass — a circuit goes in, a ledger comes out.
**Probe:** `THE-BONE-SKIN-COMPILER.probe.js` — **7/7 green** (5/5 at first cut; +BC6/BC7 after the CC3 ledger repair).

## The cost map (the plan's classes, made executable — rev split per THE-COUPLER-CLASS's CC3)

| class | what lives there | price |
|---|---|---|
| **bone** | incidence work on the char-2 shadow — Sub(F₂³) joins, XOR bookkeeping, syndrome/parity maps, Z-readout | free |
| **rev-lin** | affine F₂-linear reversible — X, NOT, SWAP | free |
| **rev-nl** | *nonlinear* reversible — TOFFOLI, FREDKIN, CⁿNOT, F₂-AND | **leaf-priced** — Toffoli = H·CCZ·H → 7 |
| **tableau** | stabilizer ops — H, S, CNOT, CZ, Z | GK-polynomial |
| **leaf** | non-Clifford — T, CCZ/MCZ multi-controlled phases, rung rotations, predicates of undeclared degree | **priced in leaves** — T=1, CCZ=7 (T-count), MCZ≈2·controls+3, ROT≈5 apps (the DUAL-DECODER's measured compile price) |
| **coupler** | U_ε-class — the substrate's own multiplication sign injected bone→skin | **1 crossing per application** (foreign floor 21 leaves) |
| **crossings** | every H, and every coupler application — the boundary between planes | counted in its own column, not a gate budget |

> **The CC3 repair (carried into the organ):** the first cut classed Toffoli as rev-free — but kickback converts any reversible AND into a phase oracle, so free nonlinear-rev would make CCZ free and collapse the leaf economy. The honest split prices *multiplication*, on either plane: **the leaf class was never "quantum work" — it is multiplicative work.** A classical Toffoli hoisted to the bone still pays 7.

## The measured ledgers

- **BC2 — Grover at N=8, two honest readings.** Query model: 2 oracle calls → √N advantage (THE-GROVER-SEARCH's exact measurement). Gate-compiled: **28 leaves** — each iterate's oracle and diffusion are CCZ-class phases, 7 leaves each. The advantage is real and so is the bill: *the query count hides the leaf column*, and the compiler's first job is to print both.
- **BC3 — the distillation round's own row.** [[15,1,3]] Reed–Muller on PG(3,2): 15 leaves in → 1 out, the protocol's own arithmetic entirely bone+tableau (~64 stabilizer ops + 3 bone ops + 4 crossings) — *error suppression is bought with leaf rate (15:1), not with priced work*: the protocol spends currency at the transversal and nowhere else.
- **BC4 — the bone-push works.** 4 ops written inside the skin layer (a classical parity ladder + readout) hoist to bone; leaf column invariant at 1 — *the push moves bookkeeping, never currency*; what stays in tableau is only the genuine crossings.
- **BC5 — the boundary audit.** The plane crossing is a Hadamard — tracked in its own column; the audit circuit's Toffoli now pays its multiplicative bill (8 leaves = 1 T + 7 TOFFOLI).
- **BC6 — the collapse guard.** Kickback cannot launder leaves: `H·TOFFOLI·H` prices the same 7 as a direct CCZ, and a hoisted classical F₂-AND still pays on the bone. The laundering channel is closed in the organ, not just the argument.
- **BC7 — the coupler column.** U_ε applications price as crossings (bone→skin sign-injection), never leaves — circuits now report the `(leaves, crossings, couplings)` triple.

## The meaning

The compiler is the corpus's economics made operational: every circuit now reports which currency it actually spends. Two readings already paid for themselves — Grover's advantage doesn't escape the leaf bill (it *hides* it), and distillation's price is concentrated exactly where the factory mints (the transversal, nowhere else). The optimization move the plan named — *push work down the bone* — is now a measurable before/after: hoisting never touches the leaf column, it only clears the tableau of work that was never quantum — and post-CC3, hoisted *multiplication* keeps paying even on the bone (the push moves linear bookkeeping, not F₂-products).

## Tier

- **Verified:** 7/7 — all ledgers computed from the organ's own classification; leaf prices per the stated conventions; the rev split and coupler column per THE-COUPLER-CLASS's ruling.
- **Honest edge:** leaf pricing is a *convention table* (T-count of CCZ=7 no-ancilla, MCZ≈2r+3, ROT≈5 apps) — real fault-tolerant counts vary with ancilla strategy; the *classes* are the corpus's, the *numbers* are the standard estimates, said so.
- **Reading tier:** "the crossing is a Hadamard" is the corpus's plane-crossing model — measured here as convention, consistent with C5's duality reading.

## Named continuations

- **QPU × ORIENTED-EVOLVE** (plan stone 7 — the head-to-head): same instance on both engines, metered — now *with the meter built*.
- **Ledger wiring** — `cost-ledger.js` columns are now available to every organ; the resource-ledger's factory rates and this compile map share the leaf currency.
