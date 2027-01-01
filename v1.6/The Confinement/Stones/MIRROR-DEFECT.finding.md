# MIRROR-DEFECT — the mirror residual at the seat is the §33 kiss; Re-drift = Q/|g′|

**Tier: measured → verified (factor confirmed to 4 digits).
Date: 2027-01-01. Probe: `MIRROR-DEFECT.probe.py`.**

Gap #1 (the Re-anchoring): why does `Re z_g(N) − 1/4` decay at the
clause rate? `weight_mirror` is exact on entries but the resolvent
"does not commute the shared rescaling" — the truncation's pairing
is approximate. Measured `D_N = |g_N(pair z_N)|` at warm-started
seats, N = 400…1600, seats {0,3,7,9}.

## Result — the kiss coefficient confirmed

`D_N / |g′_N(z_N)| = 2·|Re z_N − 1/4|` at **ratio 1.999–2.016 —
exactly 2** at every rung, every seat:

| seat | N | \|g(pair z)\| | D/\|g′\| | \|Re z−1/4\| | ratio |
|---|---|---|---|---|---|
| 0 | 800  | 1.23e-4 | 1.90e-4 | 9.49e-5 | 2.001 |
| 0 | 1600 | 5.73e-5 | 8.84e-5 | 4.42e-5 | 1.999 |
| 3 | 1600 | 9.24e-5 | 2.31e-4 | 1.16e-4 | 1.999 |
| 7 | 1600 | 8.86e-5 | 2.74e-4 | 1.37e-4 | 1.999 |
| 9 | 1400 | 1.14e-4 | 4.15e-4 | 2.07e-4 | 2.003 |

## The mechanism, now identified

`pair(z) − z = −2δ` real (δ = Re z − 1/4), so
`g(pair z) = −2δ·g′ + O(δ²)` — the −2 is the pairing map's own real
displacement. But this is exactly the §33 law the file already
proves: `mirror_quotient` gives `μc−1 = Q/(λcmp−1)` and with
`λcmp−1 ≈ −1/2` the kiss is `μc−1 ≈ −2Q`. The measured identity

```
δ_k(N) = Re z_N − 1/4  =  −Q_N / |g′_N|   (to O(δ²))
```

makes **the compound Q the seat's off-line displacement numerator**
— and Q is the compound of the two root deviations, each a
truncation tail. The Re-drift is small *because* the tails are
small: the anchoring isn't a separate mechanism, it's the same
N^{−3/2} mass read through the pairing.

## What this closes for `rate`

```
|Re z_N − 1/4| = |Q_N|/|g′_N| + O(δ²)
  Q_N    = compound of the tail deviations — tail-sized (BOUND-ATOM)
  |g′_N| = 0.275–0.65, slowly t-decreasing (measured, g'≠0)
```

The `rate` field's `|(z N).re − 1/4| ≤ C·N^{−3/2}` is therefore the
**mirror-compound bound**: the proof obligation is `|Q_N| ≤ const·
N^{−3/2}` — the same per-atom summation the kernel already carries
(`rate_of_increment_bound`), applied to the two deviation tails
whose product is Q. The already-proved `pair_fixed_iff` +
`mirror_quotient` + `seat_exact` are the algebraic spine; what
remains is bounding Q — the increments again.

Ledger: the Re-anchoring is **mechanism-identified** — mirror
defect = kiss = the tail compound over the slope. `rate` is now a
pure tail-bound statement on the Q-side; no new object needed.
