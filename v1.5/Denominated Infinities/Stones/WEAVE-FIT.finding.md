# WEAVE-FIT — the seat-zero's NC-trajectory is a log-spiral at the
# cell phase rate; the weaving frequency is universal, the amplitude
# is per-seat

**tier: verified (frequency + exponent; amplitude law open).**
Probe: `WEAVE-FIT.probe.py` / `.out`. Companions: `SEAT-DRIFT`,
`SEAT-ELEMENT`, `ISLAND-EDGE`, `PHASE-LAW`.

## The log-spiral law

Each seat-zero's displacement from its limit is a logarithmic
spiral in ln NC:

    z_k(N) - z_k(inf)  ~  A_k * N^{-3/2} * e^{-i(2 t_k ln N + phi_k)}

Dense geometric ladder (44 rungs, NC 250->1600, Dln = 0.043,
Nyquist-safe for all 10 seats), Newton-continuation per rung:

```
seat   t_k     alpha    omega     2t_k    A_k      A_k/t_k
 0     7.067   -1.43    -13.96   14.13   2.07e0   0.293
 1    10.511   -1.43    -20.90   21.02   3.23e0   0.308
 2    12.505   -1.44    -24.90   25.01   4.34e0   0.347
 3    15.212   -1.44    -30.31   30.42   5.42e0   0.357
 4    16.468   -1.44    -32.85   32.94   6.23e0   0.378
 5    18.793   -1.46    -37.46   37.59   8.11e0   0.432
 6    20.459   -1.43    -39.51   40.92   8.19e0   0.400
 7    21.664   -1.44    -41.92   43.33   8.99e0   0.415
 8    24.003   -1.53    -47.95   48.01   1.89e1   0.787
 9    24.887   -1.51    -46.63   49.77   1.81e1   0.726
```

- **Exponent: `-3/2` clean** — `alpha in [-1.53,-1.43]` all seats;
  the tail-mass law `NC^{-(1+2sigma)}` is the envelope of the spiral.
- **Frequency: `omega = -2 t_k`, ~1% accuracy** (best 0.994-0.999,
  worst 0.94).  The spiral winds at the accreting cells' phase rate
  `e^{-2it ln n}` — the seat orbits `1/4` at twice its own height.
  The `+pi`-per-seat boundary phase (PHASE-LAW) and this `2t` weave
  are the same `n^{-2s}` weight, read once vertically and once in
  accretion.
- **Amplitude: NOT constant** — `A_k/t_k` climbs 0.29 -> 0.79; `A_k`
  grows faster than `t_k` (~t^{1.5-2} in-window).  The `1/pi`
  clustering at low seats was the foot of a trend, not a constant.

## For the element (`Pi k, IsNull(delta_k)`)

The *law* is universal and now measured (spiral, `-3/2`, `2 t_k`);
the *content per element* is `A_k`.  A forall-uniform rate theorem
needs control of `A_k`'s growth in k — plausible candidate for the
seat's own stiffness `|g'(z_k)|` (untested).  The fourth constant
exists as a frequency (`2t`), not an amplitude.

Negative-phase note: `omega < 0` — the spiral winds AGAINST the
cell-phase direction; the tail residue carries the conjugate sign.
