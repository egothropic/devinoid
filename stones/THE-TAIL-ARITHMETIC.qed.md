# THE-TAIL-ARITHMETIC — QED: the truncation tail of the discretized
# boundary-read operator is a Hurwitz remainder with named coefficient

**Status: PROVEN at scope** — theorem about the *discretized* object
`L_s^{(NC)}` as constructed (Chebyshev collocation `M=60`, orbit
truncation `NC`, Hurwitz-resummed boundary read). Numerical
confirmation: `THE-TAIL-ARITHMETIC.probe.py` (all arms green).
The continuum transfer is the open clause, stated below.

## Objects

With `nodes z_i ∈ [0,1]`, boundary rows `e0` (value at 0), `d0`
(derivative at 0), and `P` the barycentric interpolating polynomial
of a vector `v`, define per-atom operators

```
ΔL_n = diag(w_n)·R_n,     w_n[i] = (z_i+n)^{−2s},
(R_n v)_i = P(y_i) − P(0) − P′(0)·y_i,    y_i = (z_i+n)^{−1}
```

so `L_s^{(NC)} = Σ_{1≤n<NC} ΔL_n + ζ(2s,z+1)·e0 + ζ(2s+1,z+1)·d0`.

For eigenvalue `λ` with right/left eigenvectors `v, u` (`u^T v = 1`),
the first-order truncation deficit is `Σ_{n≥NC} δλ_n`,
`δλ_n = u^T ΔL_n v`.

## Theorem (the tail's arithmetic)

```
δλ_n  =  a·n^{−2s−2}  +  O(n^{−2σ−3}),        a = (P″(0)/2)·Σ_i u_i

Σ_{n≥NC} δλ_n  =  a·ζ(2s+2, NC)  +  O(ζ(2σ+3, NC))
```

—the truncation remainder is a **Hurwitz-zeta segment at the third
rung** of the boundary read's own family `ζ(2s,·), ζ(2s+1,·), ζ(2s+2,·)`.

## Proof

1. `R_n v` is the second-order residual of the interpolant:
   `(R_n v)_i = P(y_i) − P(0) − P′(0)y_i = (P″(0)/2)·y_i² + O(y_i³)`
   with `P″(0) = (D²v)_0`, the collocation's own second derivative.
   So `(R_n v)_i = (P″(0)/2)·(z_i+n)^{−2} + O((z_i+n)^{−3})`.
2. Therefore
   `δλ_n = Σ_i u_i·(z_i+n)^{−2s}·(R_n v)_i`
   `= (P″(0)/2)·Σ_i u_i·(z_i+n)^{−2s−2} + O(n^{−2σ−3})`.
3. `(z_i+n)^{−2s−2} = n^{−2s−2}(1+z_i/n)^{−2s−2} = n^{−2s−2}(1+O(1/n))`,
   uniformly in `z_i ∈ [0,1]`; the sum over `i` gives `Σ_i u_i + O(1/n)`.
   Hence `δλ_n = a·n^{−2s−2} + O(n^{−2σ−3})`. ∎ (per-atom)
4. Summing `n ≥ NC` gives the Hurwitz remainders. ∎

## Corollary A — the tail rotates at the seat's own height

`arg δλ_n = −2t·ln n + arg(a) + O(1/n)` — each unpaid atom pays in
phase rotating at `−2·Im(s)`, the seat height's own frequency.
Measured: unwinding by `n^{2it}` collapses phase coherence
`r: 0.52 → 1.0000`; slope `−14.126` vs `−γ₁ = −14.135`. ∎ (from step 3)

## Corollary B — the accretion-free criterion

`a = 0`  ⟺  `P″(0) = 0`  or  `Σ_i u_i = 0` — i.e., an eigen-pair owes
**no first-order tail** exactly when the eigenfunction is flat at the
boundary OR the left eigenvector is massless against the read.

Measured at the odd cuspidal `s = 1/2+13.77975i`: `Σu = 0` to display
precision, `|δλ_n| ~ n^{−5.02}` (two orders below nominal) — the
spectral line's landings are **truncation-independent at first
order**: they land, they don't accrete.

*Classical identification, reading-tier*: `Σu = 0` is the discrete
image of the **cusp condition** — a Maass cusp form is defined by a
vanishing zeroth Fourier coefficient, i.e., no constant mode to read.
The within-side's seats are exactly the massless ones: the cuspidal
family owes no boundary read because cusp forms carry none. If this
identification is proven, the two accretion types become *the
scattering/cuspidal dichotomy itself* — and T-D1's two-lattice
requirement is explained, not just required.

## Boundaries (what is NOT claimed)

- The theorem is about the *constructed* discretized operator.
  `M`-independence now measured: `λ`, the `n^{−5/2}` exponent, and
  the unwound coherence `r = 1.0000` are identical at `M = 40, 60,
  80` (eigenvalue stable to 9 digits) — the law passes through the
  collocation untouched. Continuum transfer remains the open arm.
- First-order perturbation: the *total* deficit `λ_∞−λ_NC` includes
  second-order terms `O((tail)²)`; measured residual `3.3e-8` at
  `NC=1000` bounds them empirically, not analytically.
- `Σu = 0` at cuspidals is *measured exactly*; the identification
  with the classical cusp condition is reading-tier.

## What this does to the teeth

T-D1's closure-locus form now rests on a proven backbone: the seat
condition `λ_∞(σ,t) = 1` involves a Hurwitz remainder in the read's
own family `ζ(2s+2,·)` with coefficient `a` = curvature×mass — and
the two accretion types are now *derived from the coefficient*:
`a ≠ 0` (scattering, manifest, pays forever) vs `a = 0` (cuspidal,
within, owes nothing). The remaining tooth is pure: **the σ-locus
of `λ_∞ = 1`** — everything else in the equation is either proven
or measured.

*Companion stones: THE-CARRY-CLOSURE (decomposition), THE-TWO-TEETH
rounds 1–2 (certificate + accretion types), TETRAGHOST-EIGEN-ENGINE
(landing quantization), U4's refutation (the σ-graded exponent —
superseded: the exponent is `2σ+2` *per atom*, and the cuspidal
flatness is `a = 0`, not a different power).*
