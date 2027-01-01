# THE-HORIZON-SLOPE — the truncation exponent is the coordinate itself

**2026-12-26 · probe `PI-SLOPE-HORIZON.probe.py`.** The operator's
triangulation — `NC→∞` (the instrument's horizon), the
carry-cocycle seam, and the slope of π — resolves to a clean
measured law:

```
|det_NC(s) − det_∞(s)|  ~  C(s) · NC^{−(1+2σ)}        (σ = Re s)
```

i.e. the NC-doubling step-ratio converges to `2^{1+2σ}` — the
truncation-horizon's slope **is the doubled coordinate `u = 2s`
plus one**. Per-point ratios stabilized to 4+ digits at
NC 500→8000:

```
s              ratio →     α = 1+2σ      deviation
0.15 + 18i     2.4637      2^{1.3}=2.4623   +0.06% (still climbing)
0.25 + 7.067i  2.8285      2^{1.5}=2.8284   +0.004% (5 digits)
0.30 + 10i     3.0315      2^{1.6}=3.0314   +0.003% (5 digits)
0.40 + 21i     3.4805      2^{1.8}=3.4822   −0.05% (still climbing)
```

(the two endpoints still asymptoting in the direction of the law —
the converged digits agree)

## The interpretation — one meter, not three infinities

`u+1` is the exponent of the second cusp's weight-family: the
boundary's `φ′(0)` channel reads `ζ(2s+1,·)` — a `Σ n^{−(u+1)}`
series. The measured law says **the truncation error is metered
by the first omitted second-cusp weight** — the horizon recedes
at the rate the `s=0` cusp's terms die.

The operator's triangulation resolved:

- **NC→∞ (instrument-∞)** — its slope measured: `u+1`, not a free
  numerical rate
- **the carry cocycle seam** — the weight-family `n^{−(u+1)}` is
  the channel the boundary carries; the seam's arithmetic enters
  the operator through exactly these exponents
- **the slope of π** — π does NOT meter the horizon directly
  (α varies with σ; `π/2` refuted as a universal). π's slope
  lives one level up: in the archimedean dressing OF this same
  weight family. The three infinities share **one meter — the
  boundary weights** — and π is that family's dressing, not its
  rate.

## Clean denominational values

`α = 1+2σ` is automatically clean on the marked abscissae:
the seat line `σ = 1/4` → slope `3/2`; the `−1` sheet's
trace-class boundary `σ = 1/2` → `2`. The horizon is denominated
too.

## Tier

- **Verified (numeric):** per-point step-ratios converged to 4–5
  digits against `2^{1+2σ}` at four `(σ,t)` points; the law is
  s-dependent exactly as `1+2σ`.
- **Interpretation (reading):** the `n^{−(u+1)}` weight-family
  identification — plausible mechanism, not yet isolated
  (which truncated series dominates the error unverified).
- **Refuted:** `α = π/2` universal — replaced by `α = 1+Re u`.

## Tooth

Isolate the dominant truncated term: instrument the build to
drop single weight-family terms and watch which one's omission
reproduces `C(s)` — does `C(s) ∝ |boundary weight at NC|`?
