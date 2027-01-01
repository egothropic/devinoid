# DESERT-LIM — the desert residue ported to the limit read

**Stone:** `hdesert` — the §6 residue `(s−½)·M11(s) → ½` — was a
hypothesis consumed by the obligations on `cardinalRead` (N=4000).
On `readLim` the same theorem now *derives* from an invertibility
input of the same species as `hInv`.

## What was built (`TailBound.lean`, `section BlimDesert`, commit `d1c5d41c`)

Mirroring `CardinalRead.desert_residue_of_inv` lemma-for-lemma on
`Blim` (orbit tail already to ∞, still the 61×61 collocated object):

| lemma | content |
|---|---|
| `bulkR_unif_bound` | uniform quadratic defect bound (private `bulkR_bound2` re-homed) |
| `cardinalBlim_mulVec_one` | `Blim·1 = 0` — the constant vector is the kernel, exactly |
| `one_sub_Blim_mulVec_one` | `(1−Blim)·1 = 1` |
| `resolvent_one_lim` | `(1−Blim)⁻¹·1 = 1` given `IsUnit (1−Blim s)` |
| `cardinalBlim_continuousOn/At` | entrywise continuity on `0 < σ` via `continuousOn_tsum` with `O(n^{−5/2})` dominator at `σ ≥ 1/4` |
| `desert_residue_of_inv_lim` | `(s−½)·M11(s) → ½` from `IsUnit (1−Blim(½))` + denom nonvanishing |

`cardinalObligationsI` now takes `hInvlim : IsUnit (1 − Blim(1/2))`
in place of `hdesert : Tendsto …` and discharges
`desert := desert_residue_of_inv_lim hInvlim hdenI`.

## Update — `hden` discharged on BOTH reads (commit `e0d98281`)

The denominator clauses were already theorems all along:

- **`cardinalRead`**: `orbit_den_all` (OrbitDen) proves every orbit
  denominator nonzero for `n ∈ Icc 1 orbitN` — `i=0` by Niven
  (`orbit_eval_ne_node_zero`), `i≠0` by the Galois trace argument
  (`orbit_eval_ne_node`). `cardinalObligations'` already consumes it;
  `desert := desert_residue_of_inv' hInv` needs **only `hInv`** —
  which CERT-RESIDUAL certified (`‖I−AR‖ ≤ 4.13e-28`).
- **`readLim`**: new `blim_den_all` (TailBound) — same lemmas hold at
  unbounded `n ≥ 1`, exactly what `Blim` needs. `cardinalObligationsJ`
  takes only `hbulk, hpick, hzero, hInvlim` — `hdesert` and `hdenI`
  both gone.

**Status: `desert` is discharged on certified input on BOTH reads** —
`cardinalRead` fully (`hInv` certified), `readLim` pending the
tail-corrected `hInvlim` certificate (the same Rump recipe plus the
`cardinalB_tail`/`bulkR_unif_bound` summable-tail enclosure — the
machinery all exists, the cert itself not yet run).

## Why this matters

The desert clause's measured content collapses to **the same object
as `hInv`/`bulk_ne_zero` at `s = ½`**: invertibility of `1 − Blim(½)`.
That is:

- already interval-certified for the discrete `cardinalB(½)`
  (CERT-RESIDUAL, `‖I−AR‖ ≤ 4.13e-28`); the `Blim` version is the
  same certificate with a summable-tail correction (`bulkR_unif_bound`
  gives the `O(n^{−2})` tail enclosure the interval sum needs);
- a *checkable* hypothesis, not a limit claim — the residue value `½`
  is then a **theorem**, not a measurement.

Remaining measured fields of `DevinoidObligations` on `readLim`:
`hbulk` (∀-window, certified at points), `spectral` (the `det₂ᴮ = ζ·E_B`
factorization — see EB-DERIV), and on the continuum twin only
`a_pickoff` (det-level).

**Tier:** proven-modulo-`IsUnit` (the residue derivation itself);
certification of `IsUnit (1−Blim(½))` is the tail-corrected
CERT-RESIDUAL recipe — documented, not yet run.
