# THE-F-NAME — the cofactor is the odd-cuspidal determinant

**Verdict:** `R = det(1-L)/zeta(2s)` is not anonymous. On
`Re s = 1/2` (where `zeta(2s)` has no zeros — `2s` sits on
`Re = 1`), `|det|` dips at **exactly the odd Maass cusp-form
parameters** and nowhere else in-window. The identification
resolves to:

    det(1-L_s) = zeta(2s) * D_odd(s) * (smooth archimedean prefactor)

where `D_odd`'s zeros are the odd cuspidal spectrum on `Re s=1/2`.

## Measurement (sigma=0.5, t in [8,25], dt=0.05, NC=800)

det dips:  t = 13.80, 17.75, 19.40, 21.30, 22.80, 24.10
odd Maass: r = 13.77975, 17.73856, 19.42348, 21.31580 (+ next)
           — first four match to <=0.023; 22.8/24.1 = next odd
             parameters at scan resolution
even Maass: 9.53, 12.17, 14.36, 16.14, 18.18, 20.11
           — **0 dips at any even parameter**

depth check (zero vs notch) at odd heights:
  r=13.77975: NC800 = 1.198e-6, NC2500 = 1.198e-6 (converged)
  r=17.73856: 5.048e-6 -> 5.048e-6
  r=19.42348: 1.414e-6 -> 1.414e-6
  r=21.31580: 3.034e-6 -> 3.034e-6

R = det/zeta(2s) dips at the same t (zeta(2s) smooth nonvanishing
on Re s=1/2) — the cofactor carries these zeros itself.

## What it means

The V4 sheet grading is the **parity grading of the Maass
spectrum**, now at measure-level in both directions:

    -1 sheet = zeta(2s) scattering seats (Re s = 1/4)
             + odd cuspidal zeros  (Re s = 1/2)
             + cusp/pole at s = 1/2 (u=1)
    +1 sheet = even cuspidal zeros (Re s = 1/2, EVEN-SHEET banked)
             + cusp/pole at s = 0   (u=0)

so `det(1-L^2)` = full spectral determinant =
`zeta(2s) * D_odd * D_even * (archimedean)` — the Selberg-type
factorization, internally derived: scattering x odd x even.

## F's residual structure

`F = det*zeta(2s+1)/(zeta(2s)*(2s-1))`: `|F|` decays
sub-exponentially (`log|F|/t ~ -0.2 .. -0.6`, slowing),
`arg F ~ -pi` (near real-negative) — consistent with a Hadamard
prefactor over the cuspidal product. The two-cusp factor
`(2s-1)/zeta(2s+1)` absorbs part of the archimedean dressing
(cv 0.74 -> 0.39); what remains is the cuspidal product's own
exponential/gamma dressing — `F`'s full name is
`D_odd(s) * A(s)` with `A` a decaying nonvanishing archimedean
factor.

## Teeth

- `A(s)`'s name: test `pi^{-s}*Gamma`-shaped completions —
  the archimedean dressing candidate now isolated
- dip census on Re s=1/2 to higher t (more odd params; also
  confirms absence at even params to deeper precision)
- D_odd at NC>2500 depth — does the odd-cuspidal zero SET
  complete exactly the known odd spectrum
