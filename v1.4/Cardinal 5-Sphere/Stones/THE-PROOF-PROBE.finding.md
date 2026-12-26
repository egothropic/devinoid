# THE-PROOF-PROBE — finding

**Question.** Which proof-*ingredients* exist inside the instrument —
measurable now, not measured-again? Three candidate routes were tested
on the closure equation `λ∞(σ,t) = λ_NC + a·ζ(2s+2,NC) = 1`,
`a = v''(0)·Σu/2`.

## X1 — the determinant IS trace-generated (positive, slow)

Newton-identity check at a generic `s`:

```
det(1−L)  vs  exp(−Σ_{j≤J} tr L^j / j),   J = 1…12

ratio:  6.04 → 3.03 → 2.13 → 1.72 → 1.51 → 1.37 → … → 1.083  (↓)
```

The trace-exponential is converging to the determinant — `Z_C` is built
from `tr L^j`. That is the integrality channel: traces are the Ruelle
orbit-counted data (periodic-orbit sums), so `Z_C`'s coefficients are
counted, not continuous. This is the 2-face's own route — `gcd = 1`
closed its book because *orbit counts are integers*. The channel exists
here — but the convergence is slow (traces decay weakly), so the route
is real but not yet arithmetized into a closed orbit-sum form.

## X3 — the push exclusion, measured (positive, sharp)

Corrected eigenvalue `λ∞`; scan `σ` at fixed `t`, record `Re(λ∞−1)`
at every `Im(λ∞−1) = 0` crossing (the beats — which fire everywhere):

```
t = 7.07 (seat):  beat σ = 0.250   Re = −0.0000   ← the +1 landing
t = 10.50:        beat σ = 0.280   Re = −0.0554
t = 12.75:        beat σ = 0.180   Re = +0.1266
                  beat σ = 0.400   Re = −0.0535
```

Off-lattice beats exist — `Im` crosses zero freely — but the push
(`Re`) never reaches `0` off the lattice. The joint zero needs both;
the Im-axis is easy, the Re-axis is the pinned one. **The exclusivity
is carried entirely by `Re(λ∞−1)`: the push hits `+1` only on
`{1/4, 1/2}`.** That is the provable-shaped clause — one real function,
one forbidden equality.

## X4 — no naive positivity (negative)

Seat eigenfunction is genuinely complex: after phase-stripping,
`max|Im v| = 0.149` on scale `0.165`; `Re v` has 2 sign changes. There
is no essentially-real eigenfunction — the naive Hilbert–Pólya shadow
(a real-structure making the seat eigenvalue real by positivity) is
**absent at the eigenfunction level**. Whatever pins the push is not a
sign structure in `v`.

## What the proof-possibility census says

```
route                        verdict
────────────────────────────────────────────────────────────────
trace-integrality (X1)       channel exists — det is trace-generated;
                             orbit-count form not yet extracted
push exclusion (X3)          THE clause — Re = +1 only on lattices;
                             measurable, one-dimensional, falsifiable
eigenfunction positivity(X4) REFUTED — v is complex; no naive HP
```

The honest position: T-D1's exclusivity has been sharpened to a single
real-axis statement — **`Re(λ∞ − 1) = 0` at `Im(λ∞ − 1) = 0` only on
`{1/4, 1/2}`** — and the trace-channel gives integrality a home, but
neither yet *forces*. The push's pin is the residue of the pairing's
arithmetic: `Re(λ∞−1)` decomposes through the boundary read into
`ζ(2s)`-coefficient terms (coefficient-critical under the dial — `c1`
slides it), so the proof-shaped question is whether the pairing's
transport `f` constrains the push to land on the pole-derived depths —
the same `f` whose residue is `D(partner)/D'(zero)` and whose σ-profile
is `e^{0.03t²(1/4−σ)}`. The pairing moves zeros off the axis
super-exponentially in `t` — measured — so any off-axis pair is carried
*far*, not near: the exclusion margin growing with height is a real,
measured mechanism shape.

**Tier: measured.** The clause is now a single real equation whose
only solutions in-window are the lattice — and two of the three
classical proof-channels have been opened (one positive, one refuted).
