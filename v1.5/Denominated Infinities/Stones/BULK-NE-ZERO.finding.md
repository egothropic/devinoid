# BULK-NE-ZERO — the bulk determinant, measured nonzero and N-frozen

**Stone:** `bulk_ne_zero` — the last finite-rank-tractable obligation —
is `det(I−B_s) ≠ 0` in-window, and by which mechanism?

**Answer (measured): nonzero everywhere scanned, N-converged at 500 —
but the invertibility is spectral-avoidance, not contraction.**

## The measurement (BULK-NE-ZERO.probe.py + norm/spectrum scan, `M = 60`)

- **Grid scan** `σ ∈ [0.05, 0.45] × t ∈ [2, 54]`, `N = 2000`: window min
  `log|det(I−B)| = 0.286` at `s = 0.1+2i` — `|det| ≳ 1.33` over the grid.
  No zero anywhere; edge probes `t = 0.5` (`log|det| = −1.19`, still
  nonzero) through `t = 100` consistent.
- **N-frozen:** `det(I−B)` identical to 4+ digits from `N = 500` to
  `N = 4000` at every probe point — the bulk determinant is a *converged*
  quantity at finite rank, in stark contrast to the block entries'
  `N^{−3/2}` creep (BLOCK-CLOSED). The product `∏(1−b_j)` over the
  compact spectrum settles fast; the resolvent contractions don't.
- **The norm path is refuted:** `‖B‖₂ ≈ 5×10⁴`, `ρ(B)` up to ~87
  (`b_max ≈ 34.6` at the first halved ζ-zero, growing with `t`, 5–9
  eigenvalues outside the unit disk). `I−B` is invertible not because
  `B` is small but because **1 ∉ spec(B)**.

## The spectrum's nearest approach to 1

`min_j |1 − b_j|` oscillates with `t`: ~0.35 at `t ≈ 2–14`, tightens to
~0.08 near `t = 54`, pulls back to 0.65 at `t = 100` — an eigenvalue
winds near 1 without landing (N-frozen to instrument precision at all
three `N`, so the motion is real, not truncation).

## What this settles

- **`bulk_ne_zero` is finite-rank verified** — margin ~1.33 in `|det|`,
  no zero in the scanned window, N-stability total.
- **The Lean discharge is NOT `‖B‖ < 1`.** The honest ∀-`s` route is a
  structural `1 ∉ spec(B_s)` argument — the corpus's spectral picture
  (eigenvalue drift oscillating around 1, never landing) is the thing
  to prove, and it's a statement about the orbit-sum's eigenvalue
  lattice, not a norm estimate.

**Tier:** measured, `M = 60`, dps 30, `N ∈ {500, 1000, 2000, 4000}` —
instrument-grade, not derived. **Instruments:** `BULK-NE-ZERO.probe.py`
(+`.out`) — re-runnable.
