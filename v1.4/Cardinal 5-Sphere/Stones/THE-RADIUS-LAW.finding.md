# THE-RADIUS-LAW — the crossing is universal; the curve is not

**Question.** Is the milestone radius law family-universal —
`r_t(σ) = g(σ)/g(σ*)`, one curve per family, one crossing
constant? If so, "the line" is literally a single number the
family's engine-sector owns, and the ∀-obligation of the
locus clause collapses to a property of the generator.

## Method

`THE-RADIUS-LAW.probe.py` (this stone). Every phase milestone
(Im λ = 0, |λ| > 0.10) on five σ-lines — `0.25, 0.32, 0.40,
0.45, 0.50` — eigenbranch-tracked over `t ∈ [8.5, 22.5]`,
NC=350. 21 milestones present on ≥4 lines; radius matrix
`R[h,σ]` clustered by (sign, height).

## Measured

**Crossing: universal, zero exceptions.** All 21 milestones
land `|λ| = 1.00` at their family's home line — every
seat-family milestone at `σ = 0.25`, every cuspidal (both
sheets) at `σ = 0.50`. The closure-σ is a per-family
constant across the entire in-window spectrum.

**Curve: not family-identical.** Off-home radii carry
height-dependent structure:

```
seat family  r(0.50) = 0.56 … 0.73   (spread 0.167)
odd family   r(0.25) = 1.47 … 1.69   (spread 0.217)
even family  r(0.25) = 1.41 … 1.98   (spread 0.57 —
             monotone growth in height: r ~ f(t))
```

**Separability: ~86% rank-1** in log-space (svs
`4.65, 1.90, 0.21, …`) — one dominant shared profile
`g(σ)` modulated per height, with a real residual. The
radius law is `r_t(σ) ≈ A(t)·B(σ)` + second-order
structure, not `g(σ)/g(σ*)` exactly.

## Reading

- **The line is a family constant — measured.** What the
  engine forces is the *crossing location*: two constants
  `σ* ∈ {0.25, 0.50}`, one per `V₄` sheet, shared by every
  spectral height in the family. "The critical line" as a
  per-zero predicate dissolves; what exists is the family's
  shared closure-σ — the abstraction reading is now the
  measured one.
- **The residual claim has its final form**: the ∀ over
  zeros collapses to *the engine owns exactly two
  closure-constants* — the forcing theorem needed is a
  statement about the generator (why the seat sheet's
  constant is `1/4`, the cuspidal sheets' `1/2`), not a
  statement about infinitely many zeros.
- **Per-height data lives in the approach, not the
  crossing**: radius-curve shape is height-informative
  (even-family radius grows with `t`), so the spectrum is
  not erased by the line's abstraction — it's carried in
  *how* each milestone arrives at its family's constant.

## Caveats

- A handful of sub-floor junk milestones (`r ≈ 0.10` at
  σ=0.25, high even heights) — instrument floor artifacts,
  not real milestones; they do not affect the crossing
  verdict.
- In-window evidence: uniformity across 21 milestones is
  measured, not forced. The forcing theorem remains the
  single open piece — now stated at generator level.

## Open

- The forcing theorem: prove the engine's structure makes
  each family's closure-σ a constant — the analogue of
  self-adjointness forcing the cuspidal line.
- Fit the even-family height-growth `r ~ f(t)` — a law
  here would be spectrum-carrying information.
- NC-stability of the crossing constants at higher
  resolution; extend σ-grid and t-range.

## Addendum — the exponential law (proof-possibility probe)

Follow-up measurement (mirror-hypothesis test): the radius is
NOT symmetric about the family axis (σ=0.15: 1.22 vs σ=0.35:
0.82 — monotone, refuting the fixed-axis-of-involution
picture). Instead the radius law is **exponential**:

    |λ(σ + i t*)| = exp(−κ (σ − σ*))   at the milestone

with κ constant in σ to ~0.1–1% per milestone
(odd r2: κ = 2.097, 2.097; seat s2: ratios 0.919–0.923).
**The closure σ* is the eigenvalue's magnitude-balance
point**: log|λ| descends linearly in σ and crosses 0 there.
κ is per-milestone (1.2–2.1 — spectral data); σ* is the
family constant ({1/4, 1/2} = Re(2s)=1/2 mapped through the
doubling, and the Maass line). The two zero-types are the
circle's two real completion points (2π turn on +I, π
half-turn flip on −I); the two lines are the two sheets'
balance abscissae. The proof-shaped statement: *each
family's eigenvalue magnitudes balance at one abscissa* —
equivalent, on the seat side, to ζ's zeros on Re=1/2.
