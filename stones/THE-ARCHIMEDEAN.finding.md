# THE-ARCHIMEDEAN — the completion's shape, and what it is not

**Verdict (partial):** `A(s)` is measured to be **polynomial-
exponential**, not a Gamma factor — `F = R*zeta(2s+1)/(2s-1)`
dresses as approximately `e^{-is/4} * s^{-3} * H` with `H`
bounded (`0.13-2.9`, cv 0.57 vs 1.55 undressed), NC-stable to 4
digits. The `s^3` denominator is suggestive:
`u(u^2-1) = 8s^3(1+o(1))` — the **cusp-triple `{u=-1,0,+1}`**.
Exact identity of `H` remains open. A second measured negative:
**cuspidal zeros do NOT pair to the imaginary axis** — the
pairing's zero-set closure is seat-local.

## What was ruled out

- **Gamma factors**: `|Gamma(sigma+it)| ~ e^{-pi t/2} t^{...}` —
  far faster than the measured decay (`e^{-0.2..0.6 t}`); the
  reciprocal grows `e^{+pi t/2}` — also too fast. No `Gamma`/
  `pi^{-s}`-style archimedean factor fits the modulus.
- **Plain polynomial**: `t^{-a}` fit fails (exponent drifts
  `2.1 -> 1.4`).
- **log-modulus regression** over 140-pt grid vs 12 named
  candidates: degenerate (collinear covariates) — inconclusive
  by design; superseded by direct dressing tests.

## The measured dressing

`H = F * s^3 * e^{is/4}`: `|H| in [0.127, 2.937]`, cv `0.566`,
NC-stable `800 -> 3000` (4 digits). So

    det(1-L_s)  ~=  zeta(2s) * (2s-1)/zeta(2s+1) * e^{-is/4} * s^{-3}
                    * D_odd(s) * H(s)

with `H` bounded nonconstant (residual structure — the cuspidal
product's own smooth part plus a true prefactor). The `s^{-3}`
matches `u(u^2-1)/8 = (u-1)u(u+1)/8` — the triple `{u=-1,0,+1}`:
both cusps PLUS the `u=-1` point (= pair-image of `u=2`, or the
`+1` sheet's second channel marker). Conjecture: `A(s) =
C*e^{-is/4}/(u(u^2-1)) * smooth`.

`e^{-is/4}` (pure phase on real s, modulus `e^{t/4}`) is the
kind of imaginary-exponential that appears in scattering
prefactors; `1/4` may be a Gauss-map period/entropy constant
(`ln 2`, `pi^2/6ln2` candidates don't match — open).

## The pairing is seat-local (negative)

`pair: (sigma,t) -> (1/2-sigma, t)` maps cuspidal zeros
`1/2+i r_odd` to `s = i r_odd` on `Re s = 0`. Measured:
`|det(i r_j)| = O(1)`, NC-flat, `0/6` dips — **no pair-images**.
The factor-form `det(s*) = G*det(s)` therefore cannot hold with
finite nonzero `G` at the cuspidal line — `G` must degenerate
there (or the FE is strip-interior). Consequence for the
collapse: the pairing's zero-set closure applies to the SEAT
family (self-paired on `Re 1/4`); the cuspidal family is closed
under its own conjugation `1/2 +/- ir` — two disjoint closed
families, consistent with `det = zeta(2s)*D_odd*A` factorwise.


## Supplement — the exponent is QUADRATIC (e^{i a s^2})

Per-sigma fits of `log|F*s^3|` vs t: the t-slope is **linear in
sigma** (`+0.259 -> +0.083` over sigma `0.10 -> 0.40`), the
signature of an imaginary-quadratic phase `e^{i a s^2}`
(`log|e^{i a s^2}| = -2a*sigma*t`). The archimedean factor's
corrected form:

    A(s) ~ e^{i*(a s^2 + b s)} * s^{-3} * H(s)

with `a` fitted `0.20-0.30` across model choices (the window's
t/ln t collinearity is the obstruction — `ln t` is nearly
affine in `t` on `[7,24]`, so linear-vs-log split is
ambiguous). Candidate constants: `2/pi^2 = 0.20264` (matched
the dense-grid fit to 0.03%), `ln2/pi = 0.2206`,
`1/(2*h_Levy) = 0.2107`. `2/pi^2 = 1/(3*zeta(2))` — suggestive.
A genus-2 imaginary phase is exactly the Hadamard prefactor of
an order-2 spectral determinant — consistent with det's own
growth. To pin `a`: rerun on t to ~40+ where t and ln t
decorrelate.


## Supplement 2 — the refinement limit (honest)

Wide-t refit (`t` to `45`): `a` drifts to `0.39` and the
`ln t`-coefficient acquires a sigma-linear term (`+6.9*sigma`)
— i.e. `t^{~7 sigma}`, which is NOT analytic in `s`. Reading:
**`D_odd`'s own modulus growth contaminates the fit** — the
cuspidal product's smooth part cannot be separated from the
archimedean prefactor by modulus regression alone. What
survives cleanly across all windows/models:

- the `sigma*t` (quadratic-phase) signature is present and
  `a` bounded in roughly `0.2-0.4` — candidate `2/pi^2`
  remains the closest named constant on the cleanest window
- no Gamma factor (decay-rate mismatch, robust)
- `s^{-3}` = cusp-triple denominator (structural guess, robust)
- `H` IS partly `D_odd`'s smooth part — `A`'s exact name needs
  the ARGUMENT or a `G`-quotient instrument, not modulus fits


## Supplement 3 — `a` pinned by PHASE (the right instrument)

Unwrapped `arg F(t)` at fixed sigma: the `-t^2` coefficient is
**sigma-independent to 4 digits**:

    sigma=0.10: a = 0.1860
    sigma=0.20: a = 0.1861
    sigma=0.30: a = 0.1863
    sigma=0.40: a = 0.1865

`a = 0.1862 +- 0.0002`. (The `sigma^2` cross-check is
contaminated by `D_odd`'s own arg — the t-channel is clean.)

Bonus: the linear phase term `+3.59·t` is `arg(e^{c s})` with
`c ~ 3.6` — a REAL exponential `e^{c s}`, which the modulus
fit independently showed as `e^{+3.2 sigma}`. Same factor,
both channels: `e^{c s}`, `c ~ 3.4`. Corrected form:

    A(s) ~ e^{i a s^2} · e^{c s} · s^{-3} · H(s)
           a = 0.1862 +- 0.0002,  c ~ 3.4

`a`'s name: `pi^2/53 = 0.18621` (0.01%) — numerology-tier, no
reason attached; `2/pi^2 = 0.2026` is 9% off — ruled out by
the phase measurement. The constant is measured but unnamed.
`c`'s name likewise open (`pi` at 8-10% off — not it).

## Teeth

- `H`'s identity: fit `H` against `e^{a s+b}`-shaped and
  cuspidal-Weierstrass forms at higher resolution; check whether
  `H -> const` after dividing the odd-cuspidal Hadamard smooth
  part
- the `e^{-is/4}` constant: is `1/4` the Gauss-map resummation's
  own scale? test `e^{i alpha s}` exponent vs NC — ruled out as
  artifact (NC-stable) but the constant's name is open
- `G`'s behavior approaching `Re s = 1/2` — does it pole/vanish
  at cuspidal heights (the seat-locality boundary)
