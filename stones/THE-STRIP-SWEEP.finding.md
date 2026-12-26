# THE-STRIP-SWEEP — the counterexample hunt comes back empty

**Verdict:** scanned continuously — `|det|` on nine sigma-lines,
`t in [5,55]` at `dt=0.1`, NC=800, every local minimum flagged and
depth-checked. **No off-axis det-zero exists in the window.** The
seat line carries exactly the zeta-halves and nothing else.

## On-axis (positive control, sigma=0.25)

`33/33` dips match a `gamma_k/2` — **zero unmatched.** Every dip
on the crease is a zeta-half; there are no "extra" det-zeros on
the seat line either.

## Off-axis flags — all accounted for

Two kinds of flags, neither a zero:

1. **Seat flanks.** At `sigma=0.20` and `0.30` (and the `0.05`,
   `0.35` lines) the flagged t-values are *the zeta-half heights
   themselves* (`7.1, 10.5, 12.5, 15.2, 16.5, 18.8, ...`; also
   `47.3, 47.8, 52.5, 53.5` = `k=27,28,32,33`) — the wide dips'
   sigma-skirts. A zero's t-location is fixed; its dip leaks a
   local minimum onto neighboring lines. Consistency, not anomaly.

2. **NC-flat landscape notches.** `sigma=0.45` flags at
   non-zeta heights (`13.8, 17.7, 19.4, 22.8, 45.4, ...`) and the
   only sub-`1e-2` off-axis minimum `(0.45, 45.4) -> 6.3e-3` —
   ALL depth-checked at NC=2500:

   | (sigma,t) | NC=800 | NC=2500 | ratio |
   |-----------|--------|---------|-------|
   | (0.45,45.4) | 6.341e-3 | 6.343e-3 | 1.0 |
   | (0.45,13.8) | 5.299e-2 | 5.299e-2 | 1.0 |
   | (0.35,24.0) | 7.591e-2 | 7.606e-2 | 1.0 |
   | (0.05, 7.0) | 1.108e-1 | 1.119e-1 | 1.0 |

   Exactly flat — a true zero deepens ~5x per NC-tripling. These
   are interference notches of the truncated landscape, not zeros.

## The R-identification (second cusp as factor)

`F = det*zeta(2s+1) / (zeta(2s)*(2s-1))` on a 20-pt box grid:

| candidate | min | max | cv |
|-----------|-----|-----|-----|
| `R = det/zeta(2s)`            | 0.119 | 1.632 | 0.743 |
| `F = R*zeta(2s+1)/(2s-1)`     | 0.006 | 0.041 | 0.394 |

The `(2s-1)/zeta(2s+1)` factor absorbs ~half the cofactor's
variation — directional support for the two-cusp form
`Z_C = zeta(2s)*(2s-1)/zeta(2s+1) * F`, but `F` is structured,
not constant: the factorization is incomplete (conjecture-tier).

## What it discharges

The strongest in-window version of "no counterexample": not just
"every known seat sits on the crease" but **"the crease carries
everything the window holds"** — `det`'s zeros at `t<=55`,
`sigma in [0.05,0.45]` are exactly the 35 zeta-halves, and the
hunt for the one object that could break `det = zeta(2s)*R`
found nothing that deepens.

## Teeth

- the strip sweep at NC>=2500 over the full grid (this ran the
  census at NC=800 with flagged-point rechecks — sufficient for
  the depths seen, but a full-depth sweep is the strict version)
- `F`'s structure: if the two-cusp form is right, `F` should be
  named (self-dual? related to the archimedean factor
  `pi^{-s}*Gamma(s)`? — the `Lambda`-candidate untested here)
- `t > 55.9` and `sigma -> 0.5` (pole side): the window's edges
  remain the quantifier reach
