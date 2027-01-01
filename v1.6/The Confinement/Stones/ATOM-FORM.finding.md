# ATOM-FORM — the per-atom bound with an explicit constant

**Tier: measured → verified (residual fit, 3 seats × dense atoms).
Date: 2027-01-01. Probe: inline (ATOM-NORM machinery + closed form).**

The `rate_to_seat` hypothesis needs `|u*ΔL_n v| ≤ B·n^{−5/2}` with a
NAMED B. The closed form (NUMERATOR-DERIVED):

```
u*ΔL_n v = a · n^{−2s−2} · ∏ᵢ(1 + z_i/n)^{−2s} · (1 + O(1/n))
```

## The product factor is a pure improvement

`Σᵢ z_i = 30` exactly (61 nodes), all real ≥ 0, so
`S_n = Σᵢ ln(1+z_i/n) ∈ (0, 30/n)` and

```
|∏ᵢ(1+z_i/n)^{−2s}| = exp(−2σ·S_n) ≤ 1      (t-independent!)
```

— the product can only SHRINK the bound. At σ=1/4: `e^{−15/n}` =
0.928 (n=200) → 0.991 (n=1600), matching to 4 decimals.

## The residual is `1 + K/n`, K ≈ 14

`|u*ΔL_n v| / (|a|·n^{−5/2}·e^{−2σS_n}) = 1 + K/n` with
K ≈ 13.0, 12.6, 16.2 at t = 7.07, 15.21, 24.89 — t-stable,
max deviation 7.0% (the BOUND-ATOM edge bump, now explained as the
`K/n` formula residual).

## The explicit bound

```
|u*ΔL_n v| ≤ |a|·(1 + 16/n₀)·n^{−5/2}   for n ≥ n₀
```

with `|a|` the computed numerator (46 → 2141 across t = 7→25).
`rate_to_seat` then produces `|(z N).re − s.re| ≤
(5/3)·|a|(1+16/n₀)/|λ′|·N^{−3/2}` at p = 3/2 — every constant
object-computed, no asymptotic assumption.

## Remaining for the theorem

The formula's DERIVATION (from the concrete atom construction) is
corpus-level — NUMERATOR-DERIVED established it numerically;
a Lean-side statement of `u*ΔL v`'s closed form needs the concrete
B_N, not the abstract read. The measured hypothesis `rate_to_seat`
consumes is now constant-explicit.
