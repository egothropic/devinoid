# THE FANOBIT-ALGEBRA — the register runs its own law

**Status: PROVEN + MEASURED (7/7 green — `THE-FANOBIT-ALGEBRA.probe.js`).**
Cut at the operator's seat: *"we are not using the Fano-bit space really"* — the gap named,
then closed. THE-FANOBIT proved the unit is a 4-qubit object and *enumerated* its gates;
this probe *executes* them — coupled registers, law-as-gates, associator-as-signal,
cocycle-as-oracle, and a closed compute→read loop.

## The gap, restated

Until now the fanobit was a **well-typed container**: its Hilbert space and denominations
were exercised (Grover's 16-cell sector, mark-predicates on denominations), but its *law* —
ε, multiplication, non-associativity — stayed classical metadata. The GK boundary finding
said it plainly: "what is state is quantum; what is law is classical." This probe moves the
law onto the register.

## What was measured

**FA1 — the registers.** Two fanobits = 256 cells — **the Fawkes board's exact bit count**
(64 × 4). The game's state space is the smallest multi-fanobit space. Three fanobits = 4096
cells = the oracle register.

**FA2 — U_ε executed for real** *(the operator's first pointer: full block structure,
superposition basis, measured entanglement)*:

- Global: `rank(ε 8×8) = 8` (Bareiss over ℤ) → U_ε on the uniform ray produces
  **Schmidt rank 8 — maximal coupling on the axis sector**. The sign qubits are spectators:
  ε reads axes only — a denomination fact made structural.
- The full census: all **3136 ordered 2×2 ε-blocks** run across the 2-term superposition
  basis. Concurrence measured exactly: `C = |det ε-block|/2 ∈ {0,1}` — **quantized**: a ±1
  diagonal cannot partially entangle.
- **1792 Bell-maximal (C=1) / 1344 separable (C=0) — exactly 4/7 entangle maximally.** The
  cocycle's entangling power is a rational constant of the multiplication table.

**FA3 — the law executed.** `L_{e_a}` runs coherently on a superposition ray (exact
signed-permutation action); `L_1∘L_2` vs `L_2∘L_1` differ on all 16 amplitudes —
noncommutativity measured as differing output *states*, not a table note.

**FA4 — the associator as signal.** `a(bc)` vs `(ab)c` — the two gate orderings produce rays
differing by sign exactly on the non-associating cells; the difference ray is supported on
exactly the disagreeing set (8 cells for the (e₁,e₂) pair, 4 of 6 imaginary c's).
**The law's non-associating structure is carried as a quantum state — a signal, not a defect.**

**FA5 — the law read in frequency.** ε run as a phase oracle + Hadamard: the ε-row Walsh
spectra give the Deutsch–Jozsa dichotomy **on the multiplication table itself** — row 0 is
the unique constant row (DC 8); every imaginary row is balanced (DC 0). One query class
certifies the multiplicative identity.

**FA6 — the sharp stone** *(the operator's sharpest claim)*:

**`|a⟩|b⟩|0⟩ → |a⟩|b⟩|a·b⟩`** — coherent octonion multiplication as oracle on the
4096-cell register, realized as `L_{a·b}` applied to register 3. Verified a permutation
(reversible), injective on the 64-cell superposed input block; the product lands with
**ε writing the output's sign qubit** — the cocycle as the computed sign, not a phase.

**Then the loop closes** *(the second pointer: parity extracts a computed bit)*: the joint
observable `P₁P₂P₃` reads `par(v₁)par(v₂)par(v₃)` — and since `v₃ = v₁⊕v₂`,
`par(v₃) = par(v₁)par(v₂)`, giving **⟨P₁P₂P₃⟩ = +1 on every populated cell** — a
deterministic three-body witness certifying the computation. On the basis run
|e₁⟩|e₂⟩|0⟩ → output `+e₃`, the measured bit `P(axis 3) = +1 = par(1)·par(2)` — a computed
bit extracted by the corpus's own observable. **compute→read closed.**

## What changed

```
before:  register HOLDS fanobit states; law = classical metadata
after:   register RUNS the law — ε entangles (measurably, quantized),
         multiplication computes (as oracle), the associator signals
         (as a ray), and the parity observable READS the result
```

The fanobit is no longer denominations on a register. It is what the corpus said it was:
the quantum cell whose algebra is native to the machine.

## Named continuations

- **The 4/7 law**: which structural property of the Fano multiplication table sets the
  Bell-maximal density at exactly 4/7? A closed-form question — the ε-block determinant
  count factors through the lines.
- **k-fanobit algorithms**: Grover on the 256-cell two-fanobit space (the board as search
  space — 16 oracle queries vs 128 classical); the oracle as subroutine.
- **The ε entangler in the compiler**: BONE/SKIN's cost-ledger now has a measured native
  entangler to price — 2-fanobit U_ε at gate-cost of a diagonal, C quantized.
