# BLOCK-CLOSED — the resolvent block's entries are limit-exact

**Stone:** the Lean contract's `block_closed` field — are the three
scalar identifications `e0ᵀSb = −1/(2s)`, `d0ᵀSa = 1`,
`d0ᵀSb = 1+1/s` **finite-rank algebraic** (provable at `M = 60`,
`uniform_kernel`-style) or **continuum-level**?

**Answer (measured): continuum-level — convergent, never landed.**

## The measurement (BLOCK-CLOSED.probe.py, `M = 60`, dps = 50)

`Mm = [[e0ᵀSa, e0ᵀSb],[d0ᵀSa, d0ᵀSb]]`, `S = (I−B)⁻¹`, built on the
THE-CARDINAL-ZETA pipeline (`N` = orbit truncation). At `s = 0.25+14.135i`:

    N    e0ᵀSb→−1/(2s)    d0ᵀSa→1       d0ᵀSb→1+1/s
    200    1.79e−4         1.10e−4        2.49e−5
    500    4.53e−5         1.13e−5        2.56e−6
    1000   1.60e−5         2.02e−6        4.48e−7
    2000   5.66e−6         3.51e−7        7.51e−8
    4000   2.00e−6         5.86e−8        2.15e−8

Power-law decay, no plateau at noise: **`e0ᵀSb → −1/(2s)` at ~N⁻³ᐟ²**
(2.8× per doubling, three doublings), **`d0ᵀSa → 1` and `d0ᵀSb → 1+1/s`
at ~N⁻²**. Uniform over six in-window `s` values (σ ∈ [0.10, 0.40],
t ∈ [5, 30]).

## What this settles

- **No finite-rank `(B, K, a)` satisfies `DevinoidObligations`** — the
  block entries are exact only at the continuum. The Lean contract names
  the infinite-dimensional object; the 61-node family is its approximant
  *sequence*, with `blockRes = VᵀSU` converging to `block` in `N`.
- **The block entries are the corpus's first rate-tagged quantities** —
  the honest finite-rank statement is `‖blockRes − block‖ ≤ C·N^{−3/2}`,
  not `blockRes = block`. A *rate* hypothesis is provable from tail
  estimates where the equality hypothesis is false.
- **(0,0) entry excepted:** `e0ᵀSa = M₁₁` is definitional, proven at any
  rank (Lean `cardinal_blockRes_00`) — it doesn't converge, it *is*.

## The contract, re-typed

| field | type after probe |
|---|---|
| `bulk_ne_zero` | finite-rank tractable |
| `block_closed` | **continuum** (or rate-restated finite-rank) |
| `spectral_zeros` | continuum (provably not finite-rank) |
| `desert` | continuum |
| `confinement` | the mathematics itself (sole `sorry`) |

**Tier:** measured at `M = 60`, dps 50; the `N⁻³ᐟ²` / `N⁻²` exponents are
instrument-stated, not derived. **Instrument:** `BLOCK-CLOSED.probe.py`
(+`.out`), re-runnable.

## UPDATE — `block_closed` is now a THEOREM at the limit read (Lean green)

The refactor landed: the contract's `blockRes = block` field is no
longer hypothesized — it is *derived* at the continuum from the measured
rate. The instrument's `∞`-object is now a named Lean object.

**`Naturalpi/DevinoidCriterion.lean`** — the family machinery:

| declaration | content |
|---|---|
| `DevinoidFamily` | `B : ℕ → ℂ → Matrix`, `a`/`b : ℕ → ℂ → vec`, `e0`/`d0` fixed, `Blim`/`alim`/`blim` — the `N`-indexed data |
| `.read N` / `.readLim` | the truncated read / the continuum read |
| `resolvent_tendsto` | `B_N → B∞` & `IsUnit(1−B∞)` ⟹ `S_N → S∞` — via `continuousAt_matrix_inv` (`A⁻¹ = det⁻¹ʳ · adj`, both polynomial) + `NormedRing.inverse_continuousAt` at `det ≠ 0` |
| `U_tendsto` | `a_N`, `b_N` converge ⟹ `U_N → U∞` (entrywise `fin_cases` on `Fin 2`) |
| `blockRes_tendsto` | `blockRes_N → blockRes∞` — matrix products are entrywise finite sums |
| **`block_closed_of_rate`** | **`blockRes∞ = block∞`** — squeeze `‖(blockRes_N − block∞) ij‖ ≤ C·N^{-3/2}` (entrywise — the matrix `Norm` instance is scoped) + limit uniqueness |

**`Naturalpi/CardinalRead.lean`** — the instrument as family:

| declaration | content |
|---|---|
| `cardinalBN` | `∑_{n=1}^{N} (z_i+n)^{-2s}·bulkR_{i,n,j}` — `cardinalB = cardinalBN orbitN` |
| `cardinalBlim` | the full orbit `tsum` |
| `cardinalFamily` | `a`/`b` = the Hurwitz columns at all `N` (already continuum objects); `B`/`Blim` as above |
| `cardinalB_tendsto` | `B_N → B∞` — `Icc 1 N` reindexed to `range N` via `sum_nbij'` (`n ↦ n−1` / `k ↦ k+1`) + `HasSum.tendsto_sum_nat`; **Summable** is the measured hypothesis |
| **`cardinalObligationsF`** | `DevinoidObligations cardinalFamily.readLim` — inputs: `hsum`, `hbulk`, **`hrate`** (the measured `N^{-3/2}`), `hzero`, `hdesert`. `block_closed` is PROVEN inside from `blockRes_tendsto` + `block_closed_of_rate` |

The obligation count is unchanged in spirit but re-founded: what was a
false finite-rank equality (`block_closed`) is now a *true* measured
rate (`hrate`) plus a theorem. `hDen` stays discharged via OrbitDen's
`orbit_den_all` — which is exactly what `cardinalBN`'s well-definedness
at every `n ≥ 1` needs.

Build: `lake build` green, 8727 jobs, zero `sorry` added.
