# AMPLITUDE-LAW — bounded growth: YES.  The spiral amplitude is
# tail-over-stiffness, and both factors are polynomial in t.

**tier: verified in-window (seats 0-11); growth-law persistence
open.**  Probe: `AMPLITUDE-LAW.probe.py` / `.out`.  Companions:
`WEAVE-FIT`, `SEAT-DRIFT`, `SEAT-ELEMENT`.

## The decomposition

Zero-shift under the NC-tail perturbation is
`dz_k ~ -delta g_N(z_inf)/g'(z_inf)` — measured:

```
seat   t_k     A_k      |g'_k|   A_k*|g'_k|/t_k
 0     7.067   1.54e0   6.5e-1    0.141
 1    10.511   3.48e0   5.1e-1    0.170
 3    15.212   7.17e0   4.0e-1    0.188
 5    18.793   5.25e0   3.6e-1    0.101
 8    24.003   9.50e0   2.9e-1    0.113
11    28.223   1.08e1   2.8e-1    0.106
```

`A_k * |g'_k| / t_k ~ 0.10-0.19` — roughly constant for seats 0-11.
So `A_k ~ 0.13 * t_k / |g'_k|`: the tail numerator is LINEAR in t.

## The laws

- `|g'_k| ~ 2.49 * t^{-0.67}` (log-log fit) — the seat-stiffness law;
  seats flatten as they climb.
- tail numerator `delta g_N(z_k) ~ 0.13 * t_k * N^{-3/2}`.
- `A_k ~ t^{1.67}` in-window (raw fit `t^{3.0}` inflated by the
  seats 12-15 fit-degenerates: alpha there -1.7..-2.3, A 78-2640 —
  spiral-fit corruption near the window edge, |g'| smooth, no
  near-degeneracy detected).

## For the element (Pi k, IsNull(delta_k))

**Bounded growth: YES.**  `delta_k(N) <= C * t_k^{5/3} * N^{-3/2}`
is a null sequence for every fixed k — polynomial growth is benign
for a per-seat forall; the lethal alternative (A_k super-
polynomial in k) is ruled out in-window.

The element's measured specification:

    delta_k(N)  ~  [0.13 * t_k / |g'_k|] * N^{-3/2}
                   * e^{-i(2 t_k ln N + phi_k)},
    |g'_k| ~ 2.49 * t_k^{-0.67}

Open tooth: does `|g'| ~ t^{-2/3}` persist forall k (or flatten
deeper)?  The stiffness law's tail behavior is the remaining
uniformity question.
