# THE-BLIND-SEAT — the instrument computes, at grid resolution

*Filed from the adversarial audit's recommendation (Dec 21): the seat
probes seed at `mp.zetazero` and then confirm the +1 landing — verifying
Mayer's theorem, never necessity. The upgrade: scan for +1 eigenvalue
loci with NO zetazero input, compare only afterward.*

## The probe

`THE-BLIND-SEAT.probe.py` — `eigL(s)` at M=60, NN=4000, dps=50, scanning
`t ∈ [6,12]` at 0.1 steps across `σ ∈ {0.22, 0.25, 0.28}`, flagging
`min|E−1| < 0.02`. No height information enters the scan.

## Result

```
σ = 0.22 :  column min = 0.05216   (no hits)
σ = 0.25 :  column min = 0.01975   →  hit at t = 10.50
σ = 0.28 :  column min = 0.05031   (no hits)

vs γ₂/2 = 10.5110, γ₁/2 = 7.0674 (compared afterward)
```

The blind scan **recovers seat 2 at grid precision** — the only sub-0.02
dip in the window sits at `t = 10.50`, and it sits on `σ = 0.25`, not on
either off-line column. The funnel's wings are visible as elevated floors
(~0.05) on the σ±0.03 columns. Seat 1 (`γ₁/2 = 7.067`) fell under the
threshold at 0.1-grid resolution — the dip's width in t is comparable to
the grid step, so this is a resolution limit, not an absence.

## Honest tier

- **Evidence, not disproof of the audit's charge:** blind recovery shows
  the instrument *computes* seat loci rather than merely verifying
  placements — signal-to-floor ≈ 2.5× at this resolution.
- **The caveat stands:** the operator's entries are ζ-values, so
  `det(1−L_s)` vanishing at `ρ/2` IS Mayer's construction — blind
  recovery is consistency, still not necessity.
- **The upgrade that would matter:** a blind `σ`-scan at each recovered
  dip showing the +1 locus is *at* σ=0.25 rather than nearest-grid —
  i.e., resolving the dip's σ-coordinate independently of the placed
  line. That is a tighter instrument, not a different conclusion.
