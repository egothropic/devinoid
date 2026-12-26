# THE-PAIR-QUADRATIC — the seat-deviation's pair-product is a centered quadratic

**Verdict:** the seat-deviation `δ(s) = M₁₁(s)−1/2` carries a
centered-quadratic pair invariant:

```
Q(σ,t) := δ(σ,t)·δ(1/2−σ,t) = Q(t) + r(t)·(σ−1/4)²

   coefficients measured (NC-stable, 3%):
   t=3.0:  Q = +0.228−0.122j   r = −0.0235−0.0075i
   t=5.0:  Q = +0.143−0.014j   r = +0.000−0.0171i  (Re-flat)
   t=9.0:  Q = +0.069+0.001j   r = +0.0122−0.0105i
   at seat height t=γ₁/2: Q→0, Q(σ) = −c·(σ−1/4)²
                          exact Δσ² ratios 4.0 / 9.0
```

*[Tier: measured — NC-stable to 4+ digits; the quadratic
form and its consequences. Exactness in the continuum is
the open theorem.]*

## Why this form matters — and the honest revision (R2 probe)

**Evenness is tautological.** `Q(σ) = δ(σ)δ(1/2−σ)` is
definitionally symmetric under `σ↔1/2−σ` — it is *always*
an even function of `Δσ`. So "quadratic" is really
"low-curvature even function":

```
quadratic fit  maxres = 9.6e-6   (≈0.007% over the strip)
+ Δσ⁴ term     maxres = 9.2e-7   c ≈ (0.007−0.020)i —
                               comparable size to r
⟹ the truth is an even ANALYTIC function E(u), u=Δσ²,
  dominated by its first two Taylor coefficients —
  NOT a literal polynomial (cos-type curvature, k≈3.7).
```

**The mechanism content survives, restated:** δ-zeros
need `E(u)=0` at real `u = Δσ²`. Pair-symmetry is then
automatic (roots come in ±Δσ); the residual clause becomes

> **R-ROOTS:** `E(u;t) has no positive real roots u`
> except at `t` where `E(0;t) = Q(t) = 0` (the seats),
> where the root is the double `u=0`.

Which is the fixed clause restated at even-function level —
sharper, but not yet discharged: exact quadraticity would
have given it for free; general evenness needs the
root statement proved.

## r(t) structure (R12 probe — resolved)

`r(t)` is **smooth and oscillatory — no poles, no zeros**
(`|r| ≥ 0.015` over t∈[1,12.5]). `Re r` decays from −0.88
(t=1), crosses 0 at t≈4.9, then dips sharply **centered on
each seat height** (γ₁/2: −0.45; γ₂/2: −0.29; γ₃/2: −0.23)
between positive plateaus (+0.01–0.1). NC-stable (0.2%
at NC 2000→4000). **The coefficient function knows the
seats.**

## The seat-height identity (verified 4 digits, NC=4000)

At seat heights the product is pure `r·Δσ²`, and `r` is
the on-axis slope:

```
r(t_h) = −δ′(1/4, t_h)²   — measured −0.4101+0.0868j
                            vs limit  −0.41+0.086j  ✓
```

(This is Taylor's theorem on the even product — a
consistency certificate of the whole block pipeline, not
a new law.) Companion datum: at seat height `δ` is
**nearly odd** about the axis — `δ(1/4+ε)+δ(1/4−ε) ≈ 1e-3`
vs `δ ~ 1e-2` (~7% even residue, truncation-size); at
generic `t`, no oddness (checked).

## Relation to the chain

```
ker(1−L_s) ≠ {0}              ⟺  det(1−L_s) = 0
   ⟺  M₁₁(s) = 1/2            (2×2 block — THE-BOUNDARY-BLOCK)
   ⟺  δ(s) = 0
δ-pair-product quadratic       (this finding — measured)
   ⟹  δ-zeros at Q(t)=0 heights, σ = 1/4 double
        = THE-FIXED-CLAUSE, discharged at scalar level
```

The eigenvalue pair-product `λ(σ)·λ(pair σ) ≈ c(t)`
(THE-PAIR-PRODUCT) and this are the same law read at two
levels — `δ ∝ s·det(1−L)/det(1−B)` connects them
(`det(1−L)` vanishes exactly at eigenvalue +1).

## The theorem target (revised)

> **R-ROOTS:** the even function `E(u;t) := δ(σ)·δ(pair σ)`,
> `u = (σ−1/4)²`, has **no positive real roots** — its
> real-root set is `{0}` exactly at seat heights `Q(t)=0`
> (where `E ≈ −δ′(1/4)²·u`, a double zero at the axis).

Evenness itself is free; the content is the *root
structure* — equivalent to the fixed clause, now carried
by one scalar even entire function per height.

## Caveats

- The product is near-quadratic, not exactly — treat
  `Q + r·Δσ²` as the leading even approximant (~0.007%
  residual over the strip; the `Δσ⁴` coefficient is
  r-sized).
- `r(t)`, `Q(t)` not yet named — `Q(t)=0` at seats is
  the content; whether `Q` has a closed form (a real
  analytic function of `t` — the object's `Ξ`-analog) is
  the next probe.
- Low-σ weights `n^{-2σ}` decay slowly — extreme-σ
  products carry ~1e-4 truncation; all fits quoted are
  NC-checked.
