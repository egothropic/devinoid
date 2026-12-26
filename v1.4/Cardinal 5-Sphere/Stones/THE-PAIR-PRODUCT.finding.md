# THE-PAIR-PRODUCT — the dominant eigenbranch's reciprocal-pairing invariant

**Verdict:** the dominant eigenbranch of `L_s` carries a
measured near-invariant under the pairing:

```
P(σ,t) := λ_dom(σ,t)·λ_dom(1/2−σ,t)   ≈  c(t)  — σ-independent
         to ~1.2e-4 (flat, peaked at the axis), NC-converged
         to 7 digits (NC=1000/2000/4000 identical)
and at the fixed axis:
         P(1/4,t) = λ_dom(1/4,t)²  ≈  c(t)   to 3e-5 (t=3,5)
```

*[Tier: measured — M=60, NC=4000, 50-digit; the invariant is
real and converged; its *exactness* in the continuum is the
open question.]*

## The data

`P(σ,t)` at `t=3` (NC-identical, σ-symmetric by definition —
the content is the *flatness*):

```
σ      0.05      0.10      0.15      0.20      0.25-axis
P  0.437171  0.437225  0.437263  0.437287  0.437292
   +0.13164i +0.13163i +0.13163i +0.13163i +0.13163i
```

Flat to `1.2e-4`, NC-stable to 7 digits, `c(t) ≈ λ(1/4,t)²`
at `3e-5`. At the seat height `t = γ₁/2`: `c ≈ 1.0007`
(`|c| → 1` at seat heights — consistent with `λ → +1`).

## What this does to the mechanism

The two dead routes are replaced by one live measured law:

- **conjugation** `L_{s*} = C·conj(L_s)·C⁻¹` — dead
  (reciprocal weights, Hurwitz-FE arguments, spectra
  don't conjugate);
- **full-spectrum inversion** `spec(L_{s*}) = c/spec(L_s)` —
  dead (bulk eigenvalues don't invert; det ~ 10^-900);
- **per-branch reciprocal pairing** — the dominant branch:
  `λ(pair s)·λ(s) ≈ c(t)`, `λ(1/4,t)² ≈ c(t)` — measured,
  converged.

If the constancy is *exact* in the continuum (`P ≡ c(t)`),
the mechanism completes — normalize `μ := λ/λ(1/4,t)` and
the branch inverts exactly: `μ(1/2−σ) = 1/μ(σ)`, with
`μ(1/4) = ±1`:

```
λ(1/4,t)² = c(t)          — axis value pinned (±√c)
|λ(σ)|·|λ(1/2−σ)| = |c|   — modulus pair-product constant
|λ| monotone → 1 at axis  — UNIQUE-ZERO measured
⟹ |λ|=1 landings pair-or-fixed; at seat heights |c|=1
  forces the crossing onto the axis.
```

`+1`-landings on the fixed axis need `c(t) = 1` — measured
`|c| → 1` at seat heights, and `arg c → 0` would pin the
phase (measured `+0.00176j` at `NC=4000` — check trend).

## Where `c(t)` would come from — the proof surface

The boundary read is rank-2 (`u = ζ(2s,z+1)`, `v = ζ(2s+1,z+1)`
on `e₀`, `d₀`). The determinant lemma reduces the top
eigenvalue's motion to a **2×2 block**
`M_s = V^T(1−B_s)^{-1}U` — `det(1−L_s) = det(1−B_s)·det(I₂−M_s)`.
The pair-product `c(t)` is the natural candidate for a
determinant/FE relation on that block — `M_{s*}` = Lerch-FE
of `M_s` is a finite-dimensional identity, checkable
algebraically. That is now the sharpest theorem target in
the corpus:

> **T-PAIR-PRODUCT:** `λ_dom(σ,t)·λ_dom(1/2−σ,t) = c(t)`
> exactly — provable iff the 2×2 boundary block carries the
> Hurwitz-FE as a determinant relation.

## Caveats

- `c(σ)` is flat, not constant (`1.2e-4` variation — real,
  converged, symmetric). Either truncation-level wobble or
  the exact statement is `P = c(t)·(1 + small σ-term)` —
  the exact form needs the 2×2 analysis.
- At `t=10.5` the σ=0.25 product deviates (branch
  overtaking in modulus sort — needs continuous branch
  tracking, not sorted).
- `arg c` at seat heights not yet shown `→0` — the phase
  half of `c=1`.
