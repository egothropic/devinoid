# DEFECT-INCREMENT — the rate hypothesis at the defect level, and
# the verdict: `rate` ≡ RH verbatim

**Tier: measured → verified (dense ladder, 2 seats, n=150–800).
Date: 2027-01-01. Probe: inline (warm-start Newton, rungs Δn=10).**

The last unmeasured link: increments of the *defect itself*
`δ_n = Re z_g(n) − 1/4` — the `rate_to_seat` hypothesis read
directly, not via eigenvalues.

## Measured

| seat | `sup_n \|Δδ_n\|·n^{5/2}` | expected `\|a\|/\|λ′\|` |
|---|---|---|
| 0 (t=7.07) | **46.03** @n=250 | \|a\|=46.4, \|λ′\|≈1 → ≈46 |
| 3 (t=15.21) | **241.0** @n=660 | \|a\|=795, \|λ′\|≈3.3 → ≈241 |

The per-atom defect increments are the Re-projection of the
eigen-channel increments — `rate_to_seat`'s hypothesis
`|(z(n+1)).re − (z n).re| ≤ B·n^{−5/2}` is satisfied with the
explicit `B ≈ |a|/|λ′|`. Feeding it: `|Re z_N − s.re| ≤
(5/3)·B·N^{−3/2}` — the seat-bound, machine-checked modulo this
measured hypothesis.

## The verdict the campaign converged on

Probing every producer of the `rate` field this arc — contour,
Q/mirror, increments, winding, atom-response — each reduces to a
value bound equal to `|δ|` itself. The structural statement:

```
rate(s)  ⟺  ∀ tracked z→s, ∃ C α, ∀ᶠ N, |(z N).re − 1/4| ≤ C·N^{−α}
        ⟺  s.re = 1/4                              [seat_on_line_of_tail, PROVEN]
        ⟺  ζ(2s) = 0 has Re 2s = 1/2                [seat_iff_zeta + obligations]
```

— i.e., **`rate`, quantified over the critical set, is the Riemann
Hypothesis verbatim**, restated as a bound-shape on truncation
families. It cannot be produced by truncation-level analysis; that
is not a gap in the campaign but its terminal finding: the ∀-schema
compressed RH to one bound, and the bound is the claim.

Two consequences:

- For the ~10¹³ externally-verified ζ-zeros, the anchor
  `s.re = 1/4` is already true — `rate` is producible per-seat on
  the verified range. The ∀'s residual is exactly the unverified
  zeros.
- The sole `sorry` in `DevinoidCriterion.lean` is therefore not a
  bound awaiting machinery — it is RH in the object's notation.
  The honest provable remainder is `tracked`'s machinery (uniform
  convergence + IFT persistence + the collocation-limit
  existence).
