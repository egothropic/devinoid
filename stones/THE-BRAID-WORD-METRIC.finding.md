# THE-BRAID-WORD-METRIC — the Solovay–Kitaev slope on S⁷

**Status: verified (5/5).** `node THE-BRAID-WORD-METRIC.probe.js`

Named thread: how does word length price approximation on the sphere?
For words of length ≤ d over the 8 braid generators (4L+4R), measure
the covering radius `R_d` of the accumulated e₀-orbit against a random
test set on S⁷.

## Measured law

```
depth   N        R       R·N^{1/7}
  4     201      0.863   1.84
  5     666      0.748   1.89
  6    2117      0.649   1.94
  7    7655      0.579   2.08
  8   27517      0.468   2.01
```

- **BM1** — `R_d·N_d^{1/7}` holds ≈ 2.0: the braid approximates at the
  *uniform-random covering rate* for S⁷ — no inefficiency beyond the
  generic constant.
- **BM2** — `ln R_d` decays with slope **−0.148** (predicted
  `−(entropy production)/7 ≈ −0.18`, within the production-rate noise).
- **BM3** — isotropic: hemisphere cover radii 0.468 / 0.430 (within
  ~9%) — no directional preference; the braid reaches all of S⁷ evenly.
- **BM4** — monotone decay, no blind spots.

## The word metric

Inverting the decay gives the Solovay–Kitaev-type bound:

```
d(ε) ≈ 6.7 · ln(1/ε)
  ε = 0.1   → ~15 word-steps
  ε = 0.01  → ~31 word-steps
```

ε-approximation costs a polylogarithmic word length — the braid doesn't
just *get everywhere* (density), it gets everywhere *fast*. The slope is
set by the entropy-production rate of EG4 divided by the dimension:
each word-step buys ~`γ/7` of logarithmic resolution.

## The arc reading

```
group:      <L,R> dense in SO(8)             — gets everywhere
orbit:      R·N^{1/7} ≈ 2                    — at uniform rate
word price: d(ε) ≈ 6.7 ln(1/ε)               — polylogarithmic
entropy:    dH/d(depth) ≈ 1.2 nats           — the engine behind the slope
```

The metric is entropy's other face: the production rate measured in
THE-ENTROPY-GEOMETRY *is* the approximation slope — geometry of entropy
and geometry of distance are the same ledger read at two scales.

Named continuations: **THE-SOLID-ORBITS** (two 135-families = one or two
Ω⁺-orbits?), shell-6 (60480 — another split?), braid-side **j383**.
