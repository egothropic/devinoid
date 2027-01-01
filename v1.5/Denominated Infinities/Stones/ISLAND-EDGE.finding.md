# ISLAND-EDGE — the island lives in the readout's precision

**Verdict: DRIFT.** The `Re M₁₁ = 1/2` isotherm edge `σ_edge(NC)` is a
continuum arc riding the tail's oscillation — not locked to substrate
cells. The substrate-atomicity bet (island `+1` = A1's position-law
descended to the spectral face) fails at island granularity.

## The test

Track the isotherm crossing `σ_edge(NC)` at three seat heights
(t = ρ₂/2, ρ₄/2, ρ₇/2) as the accretion depth refines, NC = 60→1200
(fine step 2 to 400, coarse to 1200). Discriminator:

- *cells*: edge pinned, jumps at cell turnovers, sparse increments
- *precision*: edge drifts smoothly at the horizon-law rate
  `NC^{-(1+2σ)-1} ≈ NC^{-2.5}`

## Measured (`ISLAND-EDGE.out`)

| seat | edge drift exponent | spikes >10× med | zero-inc |
|---|---|---|---|
| t = 10.51 (ρ₂/2) | `NC^{-2.27}` | 5/150 | 0 |
| t = 15.19 (ρ₄/2) | `NC^{-2.59}` | 5/150 | 0 |
| t = 20.50 (ρ₇/2) | `NC^{-2.49}` | 6/150 | 0 |

Every NC-step moves the edge (zero zero-increments in 450 samples);
increments are order-uniform and **sign-oscillating** — the edge
sweeps back and forth *through* σ = 1/4 as the tail's oscillating
mass arrives (e.g. seat 1: monotone descent NC 196→228 then reversal
— sinusoid, not staircase). The decay exponent IS the smooth-tail
horizon law to within fit noise. No plateaus, no quantization of the
edge values, no sparse-spike structure.

## What this settles

- The island `+1` (ISLAND-INDEX) was always the argument principle's
  output — analyticity, not atomicity. The edge data now confirms
  the island *object* is continuum: born of low-|det| regions, not
  of cell turnovers.
- The register's refusal is not the object's — measured. The RU's
  axiom-level discreteness does not descend into the det read at
  island granularity.
- The live remnant of the route: the needed atomicity was per-HEIGHT
  anyway (`N(T)` unit jumps = confinement + simplicity), not
  per-island. This test says the islands don't carry substrate
  structure; it does not directly test the N(T) counting law.
  But it removes the proposed *witness*: there is no visible
  cell-turnover at the level where the gut proposed to find it.

## Note on method

`σ_edge` bisected to ~1e-10 on a 90-pt σ-grid per NC; the `a`-column
via vectorized Euler–Maclaurin (err ~7e-14 vs `mp.zeta`); R-matrix
precomputed at NMAX and row-sliced (row n = position `1/(z_i+n)` —
the n-index IS the substrate position candidate; nothing about it
behaved like a cell).
