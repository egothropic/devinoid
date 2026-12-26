# THE-STRIP-CENSUS — finding

**Question.** The forcing chain's residual: one zero per
landing branch. Reformulated at det level (single-valued, no
branch tracking): count `det(1−L_s)` zeros by argument
principle in boxes the pairing can't cheat — a symmetric box
makes every off-line zero cost 2, every line zero cost 1.

## Measured

**Branch level (sheet-slip caution).** Nearest-eigenvalue
tracking around the seat-1 box winds `1−λ* = +1` (S1) — the
branch carries exactly one zero in its holomorphy disk. But
wider boxes wind `0` and the monodromy fails to return even on
the narrow loop: nearest-tracking slips sheets — the
eigenvalue family is a multi-sheeted algebraic object and
branch-level winding beyond the first disk is unreliable.

**Det level (unambiguous).** `det(1−L_s)` needs no tracking:

```
seat-1 narrow [0.20,0.30]x[6.3,7.9]:   wind = +1
seat-1 wide   [0.10,0.40]x[6.3,7.9]:   wind = +1
seat-1 tall   [0.20,0.30]x[5.77,8.37]: wind = +1
STRIP BOX     [0.05,0.45]x[5.0,23.0]:  wind = +8
                                          (8 seats in range)
```

**`det(1−L²) = det(1−L)·det(1+L)`** winds the same `+1` / `+8`
*in the tested boxes* — because the `−1` sheet's zeros live at
`σ ≈ 0.5`, outside `σ ≤ 0.45`. CORRECTED by THE-EVEN-SHEET:
`det(1+L)` is populated — its zeros are the **even** Maass
parameters (`r = 9.5337, 12.1730, 14.3585, 16.1381, …`,
NC-stable), winding `+10` on `σ∈[0.40,0.60]×[8.5,22.8]`.

## The double-zero system

The zero set is involution-paired (`zeros(s*) = zeros(s)`).
In a symmetric box each pair costs 2 unless fused. The counts
read: **every pair is fused — `s₀ = s₀*` on the fixed locus.**
The 8 seats are 8 degenerate pairs; no unfused pair exists in
`σ ∈ [0.05,0.45], t ∈ [5,23]`.

## Status of the clause

```
before:  exclusion = bounds ("beats never reach +1", margin
         60–400×) — a comparison, not a count
now:     exclusion = an exact integer census: the box's total
         det-zero count equals its on-line zero count —
         line-confinement CERTIFIED in-window (NC=500; the box
         σ ≤ 0.45 stays clear of the 2s=1 pole at s = 1/2)
```

The residual is no longer "is the locus confined" — in-window
it is measured-confined by an integer — but **extension**: the
box is finite; the clause's open part is the outside, where
only the exclusion margin (growing ~e^{0.03t²}) stands guard.

[Tier: measured — argument-principle integer counts at the
determinant level; sheet structure identified as the branch-
level caveat.]
