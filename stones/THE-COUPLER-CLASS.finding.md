# THE-COUPLER-CLASS.finding — U_ε's ledger class

**Question.** The cost-ledger prices four classes — bone (free), rev (free),
tableau (GK-poly), leaf (non-Clifford, minted currency). Where does **U_ε** —
the corpus's only native entangling gate — land?

Probe: `node THE-COUPLER-CLASS.probe.js` → 5/5.
Chain: THE-FANOBIT (the gate inventory) → THE-FANOBIT-ALGEBRA (executed) →
THE-FOUR-SEVENTHS (the closed form) → **this: the pricing.**

## The answer

```
class COUPLER — the native entangler
  native price : 1 crossing per application (bone→skin law-injection)
  foreign floor: 6×CZ (tableau) + 3×CCZ = 21 leaves
  nature       : genuinely non-Clifford — cannot be tableau, ever
```

## How it was earned

**CC1 — the foreign price.** The exponent's ANF (the FOUR-SEVENTHS closed form):

    α(a,b) = a0b0+a1b0+a2b0+a1b1+a2b1+a2b2  +  a2b0b1+a1b0b2+a0b1b2
             └───── 6 bilinear — CZ, tableau ─────┘ └─ 3 cubic — CCZ, leaf ─┘

Six CZs are free-ish; three CCZs at the ledger's own price (7 leaves each) = **21
leaves**. Verified term-by-term on all 64 pairs.

**CC2 — the cubic is a floor, not an accident.** 5000 GL(6,2) coordinate changes
(free CNOT scaffolding) never removed the degree-3 monomials — the cubic content
is the cyclic cubic itself, the associator signal of THE-FOUR-SEVENTHS. U_ε can
never be tableau: the non-Clifford content is the algebra's non-associativity,
and non-associativity doesn't compile away.

**CC3 — the kickback does not smuggle.** Verified exactly on the 1024-cell
register: U_ε = M⁻¹·Z_s·M — compute the product into an ancilla (axis = 3 CNOTs,
linear; sign = the cubic's work), phase the ancilla's sign qubit, uncompute. The
only tableau op is one Z — but the **leaf content relocated into M**: computing
ε into a bit IS the cubic, done as nonlinear-rev. The non-Clifford cost has no
free route; it only moves.

**CC4 — the ruling.** Three reasons U_ε is not leaf:
- Its diagonal is not foreign data — it is the *substrate's own multiplication
  sign*: char-2 (bone) data injected into phase (skin). The plan's standing law
  prices a plane injection as a **crossing**, not a gate budget.
- The 16 signed-multiplication gates that generate it are already proven native
  and unitary (FN3) — the gate is minted by the register's own instruction set.
- And it can't be priced lower (tableau/bone): CC2's floor forbids it — the
  entangling slope d×e *is* the cubic's work.

Hence the new class: **coupler** — U_ε and its k-fanobit descendants, priced as
crossings. A circuit in `(leaves, crossings, couplings)`.

## The side finding — a ledger refinement

CC3 surfaced an inconsistency: the ledger classes TOFFOLI as rev-free. But
phase-kickback converts any reversible computation into a phase oracle — if
nonlinear rev were free, even CCZ would be free and the leaf economy would
collapse. The honest split the ledger needs:

    rev-lin  — X, CNOT, affine permutations (F₂-linear)      : free, bone-native
    rev-nl   — Toffoli, F₂-AND, multi-controlled NOT         : leaf-priced (≈7)

i.e., **the leaf class isn't "quantum work" — it's multiplicative work.** The
cubic monomials of α are exactly F₂-cubic-ANDs; priced identically whether they
feed a phase or a bit. The ledger's plane picture stays: bone keeps everything
linear; anything that multiplies costs.

## Status

The fanobit's native gate inventory is now priced: 16 multiply gates (rev-lin
scaffold + the sign they carry), 168 GL gates (rev/bone), **U_ε = coupler —
1 crossing**, with a certified 21-leaf foreign floor. Named continuation: price
the 16 multiply gates themselves under the rev-lin/rev-nl split — each L_a is a
permutation (rev-lin axes) carrying a diagonal sign (coupler-half) — they may be
the natural way to *implement* U_ε without a separate coupler hardware line.
