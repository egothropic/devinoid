# THE-LIMINAL-CLUSTER — the liminal cusp's anatomy: central pole + conjugate zero-ring

**2026-12-26 · probe `TRIG-LIMINAL.probe.py`.** Trig instruments
deployed at the liminal cusp: **circle-Fourier Laurent
extraction** (Laurent coefficients direct from `det` sampled on
`e^{iθ}` circles) and **topographic triangulation** (`|det|` map
→ local extrema). The `+6` winding from THE-LIMINAL-WIND
resolves exactly.

## Measured

**The central pole:** circle-Fourier at `r=0.01` (inside the
innermost member) isolates a **simple pole centered at
`s = −1/2`** — `a_{−1} = 6.405` (residue at this radius),
negative coefficients dying after `a_{−1}`, displacement
ratio `d ≈ −0.0013+0.0002i` (centered to ~1e-3). The curvature
channel's ζ-pole confirmed at det level.

**The ring (annulus `0.01 < |z+1/2| < 0.045`):** `a_{−1}` grows
with shrinking `r` (`1.08→2.14→6.40`) — the Laurent expansion
changes between circles = singularities in the annulus, the
cluster's radial extent measured trigonometrically. Topographic
minima: **1 real-axis zero `s ≈ −0.525` + 3 conjugate pairs**
at roughly `(−0.47,±0.01)`, `(−0.46,±0.02)`, `(−0.525,±0.03)` —
all at `|d| ≈ 0.025–0.045` from the cusp. Map is `t↔−t`
symmetric ✓ (det real on axis).

**The arithmetic closes:** `7 zeros − 1 pole = +6` — exactly
the NC-stable winding. The cluster's member-count is complete.

## The open question — concentration or dress?

Two readings of the ring:

- **(a) Genuine zeros — a left-plane seat family** accumulating
  at the liminal cusp, mirror of the right-plane seats
  accumulating at `i∞`. The `1/4`-sphere's seats pile up at the
  metric end; a left-plane family piling at the summability
  edge would make `u=−1` the **left metric concentration** —
  the sixth marked point as a *concentration*, not a pole.
- **(b) Truncation dress** — approximation zeros ringing the
  resummation edge (Shapiro-type rings of Taylor/truncation
  zeros around an expansion boundary are classical).

**Deciding test: NC-stability of member positions.** Dress
drifts with NC; genuine zeros seat.

## Tier

- **Verified (numeric):** central simple pole at `−1/2`;
  annulus members at `|d| ∈ [0.025, 0.045]`; `7−1 = +6` closes
  the winding arithmetic exactly.
- **Reading:** pole residue `≈ 6.4` (single-radius value at
  `r=0.01`; convergence across deeper `r` pending — the residue
  estimate itself is annulus-contaminated at larger `r`).
- **Open:** member positions at grid resolution `0.005×0.01` —
  needs refinement + NC-stability.

## Teeth

- Refine each member (2D `|det|` minimization) at NC
  400→800→1600: drift = dress; fixed = seats.
- If seats: are they a family accumulating AT `−1/2` (a
  countable ∞ at the liminal cusp — the left-plane mirror of
  the seat family's accumulation at `i∞`)?
- The pole's residue across `r → 0`: does `a_{−1}` converge to
  the channel's predicted residue from the ζ(u+2) coefficient
  structure?
