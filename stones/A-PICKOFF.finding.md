# A-PICKOFF — `d0ᵀSa = 1` is the Fredholm-det residual, and nothing smaller

*(Probe: `A-PICKOFF.probe.py`, N=4000, M=60, dps=60 — five window
points plus the seat `s = ρ/2 = 0.25 + 7.067j`.)*

## The measurement — confirmed, fast

`d0ᵀSa` at the seat across N = 500 → 4000:

```
4.284e-6 → 6.69e-7 → 8.30e-8 → 1.97e-8        (≈ N^{-3}-ish → 1)
```

`d0ᵀSA₂` (= `d0ᵀSa − d0ᵀSf₁` = `d0ᵀSa − 1` via the proven `Sf₁ = h`)
tracks the same tail → 0. Real seats s = 0.3, 0.4 agree (~1e-4 at
N=4000). **The clause is numerically solid.**

## The structure — exactly the det-residual

With the b-pickoffs measured (not assumed closed):

```
s·det(I₂ − blockRes) − (M11 − ½)
   = (d0Sa − 1)/2  −  s(1−M11)·ε₁  −  s·ε₀·d0Sa

ε₀ := e0ᵀSb + 1/(2s),   ε₁ := d0ᵀSb − 1 − 1/s   (b-pickoff residuals)
```

**Verified at full instrument precision**: at s = 0.3,
`resid − s(1−M11)ε₁ − sε₀·d0Sa = −7.563e-05` vs `(d0Sa−1)/2 =
−7.563e-05`; at the seat `1.617e-08` vs `1.617e-08`. So the a-pickoff
is **the correction term of the FACTOR-ATTRIB factorization**, with
the b-residuals as contamination — the tight equivalence
`cont_blockRes_det_iff` in Lean made numerical.

## What doesn't work — three dead routes, documented

1. **Neumann series**: `S ≠ Σ Bᵏ` — `ρ(B) > 1` badly (growth ratios
   1.42 at s=0.3, 11.0 at the seat, 33 at 0.4+14j; the rogue
   eigenvalue λ ≈ 1.419 + 2.00i). The resolvent is the analytic
   continuation of the Neumann series, not the series — there is no
   "Σ_k of Hurwitz moments" decomposition of `d0Sa`.

2. **Spectral decomposition**: `d0Sa = Σ_j c_j·(d0v_j)/(1−λ_j)`
   is *diffuse* — hundreds of near-zero-eigenvalue contributions of
   order ±30 cancelling to ~1. No eigenvalue owns the pickoff; the
   rogue λ contributes ~1.66 of ~61 terms summing to 1. A collective
   identity.

3. **Telescoping preimage**: `A₂` is NOT in the `(1−T)`-image of any
   finite rational family. The full ansatz was checked: `f_a(y) =
   (1+ay)^{-2s}` produces `(1−T)f_a = f_a + A₁ − A_{a+1} − 2sa·b` —
   the A-columns only ever appear as *differences* `A₁−A_{a+1}` (a
   finite partial sum of orbit weights), never `A₂` alone; the
   dilated family `p_c(y) = (y+c)^{-2s}` produces fractional columns
   `c^{-2s}ζ(2s, x+1+1/c)` with the same obstruction. The A₁-term
   `α^{-2s}A₁` can only be killed at `α = ∞` — i.e., the preimage
   would need singular boundary data (`Σ_j (1+jy)^{-2s}` has
   `f(0) = ∞`), which the defect-subtraction domain forbids.
   Structurally consistent: `A₂`'s preimage exists but is NOT
   expressible by orbit telescoping.

## One clean datum

`d0·a = a′(0) = −2s·ζ_R(2s+1)` — verified exactly (`t₀` matches
mpmath to dps=60): the Hurwitz column's slope at the boundary node
is the RIEMANN value `ζ(2s+1)` (parameter a=1 collapses
`ζ_H(u,1) = ζ_R(u)`). The pickoff `d0Sa = 1` therefore reads
`d0(T·Sa) = 1 + 2s·ζ_R(2s+1)` — the "1" is not a ζ-value.

## Where this leaves the clause

`a_pickoff` stays a named obligation — it is `det(1−L)`-level
content, not entry-level:

- at the **discrete** read it inherits the ~1e-46 collocation floor
  (DISCRETE-CONTINUUM-GAP) plus the N-tail shown here;
- at the **continuum** read it is ⟺
  `s·det(1−L) = (M11−½)·det(1−T)` — and mathlib has no Fredholm-det
  theory to even state that without more scaffolding;
- the measured frontier is N^{-3}-convergent to the claimed value —
  no anomaly anywhere in the window, seat included.

**Sharpest possible honest statement, now formalized**: the
obligations contract's block content is *one scalar identity about
the Fredholm determinant*, with everything else — convergence,
rates, telescoping pickoffs, ζ-column identifications — proven.
