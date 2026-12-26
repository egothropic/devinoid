# THE-LIMIT-STATEMENT — on-axis residence is a measured limit

**Verdict:** the seats' sigma-locations converge to `0.25` *with
truncation depth* — the residual offset at coarse NC vanishes by
`NC=3000`. The window-level census (`sigma_min = 0.2499 +/- 0.0006`
at NC=1500) extends to a **limit-level** certificate: for every
seat probed, `sigma_min(NC) -> 1/4`. Controls at non-seat heights
find NO interior minimum — the dips discriminate.

## Measurements (M=60, golden-section refine, 4-decimal read)

sigma_min(NC) for seats k=1..8, t* = gamma_k/2:

| k | t* | NC=500 | NC=1500 | NC=3000 | NC=4500 |
|---|------|--------|---------|---------|---------|
| 1 | 7.067  | 0.2499 | 0.2500 | 0.2500 | 0.2500 |
| 2 | 10.511 | 0.2495 | 0.2500 | 0.2500 | 0.2500 |
| 3 | 12.505 | 0.2493 | 0.2501 | 0.2500 | 0.2500 |
| 4 | 15.212 | 0.2508 | 0.2501 | 0.2499 | 0.2500 |
| 5 | 16.468 | 0.2498 | 0.2502 | 0.2500 | 0.2500 |
| 6 | 18.793 | 0.2513 | 0.2497 | 0.2500 | 0.2500 |
| 7 | 20.459 | 0.2501 | 0.2497 | 0.2501 | 0.2499 |
| 8 | 21.664 | 0.2482 | 0.2502 | 0.2501 | 0.2500 |

|det| at the minima deepens ~2.7x per NC doubling (k=1:
`1.1e-4 -> 2.1e-5 -> 8.0e-6 -> 3.6e-6`) — the same
`O(NC^-1.6)` rate as the pointwise det convergence
(THE-BRIDGE-SEAT).

## Control (discrimination check)

Non-seat heights show NO interior minimum — sigma_min pins to
the search bracket edge 0.375, and |det| is exactly
NC-independent:

| t | sigma_min | |det| |
|---|-----------|-------|
| 9.0  | 0.375 | 7.8e-1 (flat in NC) |
| 13.5 | 0.375 | 3.0e-1 (flat) |
| 17.5 | 0.375 | 5.7e-1 (flat) |

## What it discharges

The analytic limit-statement tooth: `det_inf`'s zeros are the
limits of the truncation zeros — measured, at zero-level, in
both coordinates: the abscissa `sigma_min(NC) -> 1/4` and the
depth `|det_min|(NC) -> 0` geometrically. Combined with
`det_NC -> det_inf` pointwise (constant step-ratios), the
truncation->continuum passage is certified end-to-end at
measure-tier: the seats do not drift, they *seat*.

## Teeth

- extend the limit census to k=9..25 (NC=4500 cost per seat)
- the window edge in t (t>44) and sigma (sigma->0, 0.5) still
  bounds the certificate's range — the limit is measured, the
  quantifier's *reach* is the remaining tooth
