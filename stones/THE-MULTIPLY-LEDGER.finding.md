# THE MULTIPLY LEDGER — the 16 multiply gates priced under the rev-lin / coupler split

**Continuation of THE-COUPLER-CLASS (7e7ac77) — its named question, measured:** "the 16 multiply gates that mint U_ε may implement it without dedicated coupler hardware."
**Probe:** `THE-MULTIPLY-LEDGER.probe.js` — **6/6 green**.

## The decomposition (ML1–ML2)

Each multiply gate `L_s` for the 16 signed units `s = (a,c)` is an **unsigned permutation** of the fanobit's F₂⁴ cells:

```
L_(a,c) : (b, σ)  ↦  (a⊕b,  σ ⊕ f_a(b) ⊕ c)
```

- **Axis = XOR** — `index(e_a·e_b) = a⊕b` for all 64 products (and at n=4): the entire axis sector of octonion multiplication is the F₂³ group law. Coherently: `|a⟩|b⟩ → |a⟩|a⊕b⟩` = 3 CNOTs, free, unconditional. **All nonlinearity of the algebra concentrates in the sign cocycle.**
- **Sign-write `f_a`** — the cocycle's row, written into the sign qubit. Measured degree ≤ 2 in b for every anchor, with **exactly popcount(a) quadratic terms**: weight-1 anchors write 1 quad term, weight-2 write 2, `a=7` writes all 3.
- **The rows are linear in the anchor**: the 8 row functions are closed under XOR (`f_{a⊕a'} = f_a ⊕ f_a'` — an F₂³ of sign laws). Every cocycle monomial carries exactly one a-variable.

## The cubic = the row-switches (ML3)

The full cocycle's ANF is **9 monomials, pure interaction** — no constants, no univariates, no pure-side terms:

- 6 bilinear `aᵢbⱼ` (the quaternion-like quadratic core)
- 3 cubic `aᵢ·(bⱼbₖ)` — **each anchor bit switches one b-pair**: `a₄→{0,1}`, `a₂→{0,2}`, `a₁→{1,2}` — the cyclic structure.

The anchor-dependence of the sign-write — the thing THE-ENTANGLING-LAW identified as non-associativity itself — is exactly these three switches, priced one quadratic term per anchor bit.

## The pricing (ML4–ML5)

| accounting | `L_a` price | source |
|---|---|---|
| foreign (rev-nl sign-write) | `popcount(a)·7` leaves — bank total **84** | Toffolis per quadratic term |
| **native (coupler ruling)** | **rev-lin + 1 coupling** | the sign-write is the substrate's own table row — law-injection, crossing-priced |

- **The phase is unreachable by permutation** — every `L_s` is a 0/1 matrix; permutations carry no phase content. Implementing `U_ε`'s *phase* from multiply gates forces the kickback detour (write ε to ancilla, Z, uncompute) — the CC3 path — which re-pays the cubic either way: bit-side at the rev-nl floor, phase-side at the 21-leaf foreign floor.
- **The fixed-table guard holds**: the sign-function set is 8 functions, F₂-span 8 — bounded law, not an arbitrary-AND oracle. No laundering channel re-opens through the native class.

## The answer to the question

The multiply gates **are** coupler-class — the user's instinct was right in kind, wrong in channel. Each `L_s` is rev-lin axes + **one row** of the coupling, written to the sign cell rather than the phase register. But they cannot synthesize `U_ε` below its own price: the bank gives you the sign table row-wise, while `U_ε` is the whole table *as phase* — and phase never lives inside a permutation. The dedicated coupler remains the cheapest channel to the phase form; the multiply bank is the row-wise form of the same law.

**"Half a coupling," measured exactly: each multiply gate is one row of the coupling — the coupler is all rows at once.**

## Tier

- **Verified:** 6/6 — the decomposition, the popcount law, the cubic = row-switches, the 84-leaf foreign bank total, the phase-free permutation matrices: all measured from `basisMul`'s own sign table.
- **Ruling (carried from CC4):** sign-writes class as coupler — same law-injection argument, one row down; foreign accounting per ML4 kept for comparison.
- **The algebraic content:** the corpus's whole multiplication law costs **crossings, never leaves** — multiplication pays in foreign currency only.

## Named continuations

- **QPU × ORIENTED-EVOLVE** (plan stone 7): the fanobit gate inventory is now fully ledgered — multiply gates at coupler price, `U_ε` at 1 crossing, rungs in mint-apps.
- **The kickback cycle measured end-to-end**: coherent-multiply-as-oracle `M = 3 CNOT + coupler` — the object computing its own law for one crossing + free linear work.
