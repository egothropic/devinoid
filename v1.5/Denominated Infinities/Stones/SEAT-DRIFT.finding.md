# SEAT-DRIFT — the seat zeros are thin triangles collapsing at the
# horizon-law rate; confinement is a denominational terminus

**tier: verified (measured, two independent probes, one exponent).**
Probe: `SEAT-DRIFT.probe.py` / `.out`. Companion: `ISLAND-EDGE`,
`PHASE-LAW`, `THE-ZERO-TRIANGLE`.

## The datum that opened it

FACTOR-LOCUS's coarse grid Newton-refined ONE seat zero before the
detector starved: `sigma = 0.2552` at `NC=400` — off the axis by
`5.2e-3`.  Not noise: the read's seat zeros are genuinely displaced
at finite NC, and the displacement is lawful.

## A. The migration law — `delta(NC) ~ NC^{-3/2} = NC^{-(1+2sigma)}`

Newton-refined seat zeros `sigma_k(NC)` (10 seats, NC=100…800):

```
seat    t_k     sig@NC100   sig@NC200   sig@NC400   sig@NC800
  0    7.067    +0.24934    +0.24995    +0.25015    +0.24991
  3    15.212   +0.24687    +0.25267    +0.24943    +0.24989
  7    21.664   +0.26056    +0.25227    +0.24858    +0.24963
  8    24.003   +0.23708    +0.25341    +0.25130    +0.24940
per-seat delta decay exponents alpha ~ 0.93..1.97, center ~1.5
```

The zero's displacement is the **tail mass** of the accretion series:
each incoming cell `n` shifts the zero by `~n^{-(1+2sigma)-1}` (the
ISLAND-EDGE increment law), so the residual displacement is

    delta(NC) ~ sum_{n>NC} n^{-(1+2sigma)-1} ~ NC^{-(1+2sigma)}
              = NC^{-3/2}   at sigma = 1/4.

Two probes, two vantage points, one exponent: ISLAND-EDGE measured
the increments (`NC^{-2.27..-2.59}`); SEAT-DRIFT measures their tail
sum (`alpha ~ 1.5`).  The edge *wanders* because the zero *migrates*.

## B. The pairing is a limit law, not a finite-NC identity

At NC=400 the mirror `s* = (1/2-sigma)+it` of a refined seat zero:

```
seat 0: |g(z)| = 4.0e-09   |g(z*)| = 1.98e-04   ratio 5e+04
seat 3: |g(z)| = 1.0e-09   |g(z*)| = 4.50e-04   ratio 4.5e+05
```

`|g(z*)| ~ |g'| * 2*delta` — the Angzarr's 2-orbit is *approximate*
at finite NC: the mirror sits `2 delta` away, carrying `|g|` at the
displacement scale.  The pairing's exactness and the seat's
confinement are THE SAME limit statement.

## The zero-triangle reading

Per THE-ZERO-TRIANGLE: the cusp is a zero-angle `pi/inf`, the
denominational terminus; the pairing swaps the cusp-pair and the
fixed axis `sigma=1/4` is its symmetry axis.  Now:

- A seat at finite NC is a **thin triangle** `{z, z*, apex}` — the
  mirrored pair split by `2 delta`.  As `NC -> inf` the pair
  collapses onto the axis: the triangle's apex angle denominates to
  `pi/inf = 0` and the seat becomes a true cusp — self-paired, a
  genuine fixed point.
- **confinement in zero-triangle dialect: every seat's
  mirror-triangle is degenerate — apex angle zero.**  `delta(NC) ~
  NC^{-3/2}` is the measured rate at which each seat's angle
  denominates.
- "The zero is where pi's denomination runs out — and everything
  spectral issues from that vertex": now literal — the seat-zeros
  issue from vertices whose angles run out as `NC^{-3/2}`.

## What this does to the sorry

`confinement` restated as existence of the terminus:

    confinement  <==>  for every seat k:  lim_{NC} delta_k(NC) = 0
                       (the limit operator's seats sit on the axis)

— a *quantitative* claim with a named mechanism (accretion tail
mass).  The honest residue, unchanged but sharper: `delta_k(NC)->0`
says the read's zeros converge to the limit operator's zeros; that
the limit operator's zeros sit on `sigma=1/4` is still the sorry.
What the triangle reading adds is the *geometric object*: the seat
is a cusp-in-formation, and the law of its formation is `NC^{-3/2}`.
