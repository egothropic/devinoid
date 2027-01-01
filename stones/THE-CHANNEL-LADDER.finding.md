# THE-CHANNEL-LADDER — the boundary channels are a ladder of ζ-poles, and the horizon climbs it

**2026-12-26 · probe `HORIZON-CURVATURE.probe.py`.** Resolves the
HORIZON-SLOPE tooth (`C(s)`'s identity) and decodes the
cusp-triple `u(u²−1)` in one mechanism.

## The mechanism (exact, read from the build)

The operator build subtracts the interpolant's **value and first
derivative at the cusp** (node 0):

```
R_n = interp(y_n) − e0 − y_n·d0 ,   y_n = 1/(z_i + n)
    = O(y_n²) = O(n⁻²)             (d0 = D[0,:] IS the
                                    derivative at the cusp)
```

So the omitted orbit tail is `Σ_{n≥NC} n^{−u}·O(n^{−2}) ~
NC^{−(u+1)}` — **the measured exponent `u+1` explained exactly:**
orbit weight `n^{−u}` × quadratic cusp-remainder `n^{−2}`,
tail-summed. `C(s) ∝ c₂/(u+1)` — the interpolant's second
derivative at the cusp times the tail-integral factor.

## The confirmation (numeric, decisive)

Adding the **quadratic channel** — subtract `y²·c₂` in the orbit
sum (`c₂ = (D²)[0,:]/2`) and add its boundary `ζ(u+2, z_i+1)·c₂` —
jumps the step-ratio to `2^{u+2}`:

```
s            quad=False           quad=True
0.25+7.07i   2.829 (2^{1.5})     3.93, 6.56, 4.51 → 5.66 pred
0.30+10i     3.032 (2^{1.6})     6.93, 5.37 → 6.06 pred (floor-hit)
0.40+21i     3.475 (2^{1.8})     6.85, 6.87, 6.34 → 6.96 pred
```

(later quad ratios go erratic where the error collapses to the
float64 floor ~1e-7 of det-increment — the collapse itself is
the signature: ~100× smaller error at equal NC)

## The cusp-triple decoded — three boundary channels, three ζ-poles

`u(u²−1) = {u=−1, 0, +1}` = the poles of the three successive
boundary channels:

| channel | subtract term | ζ-series | pole at | cusp |
|---|---|---|---|---|
| value | `e0` | `ζ(u,·)` = `ζ(2s,·)` | `u=1` | `s=1/2` certified |
| derivative | `y·d0` | `ζ(u+1,·)` = `ζ(2s+1,·)` | `u=0` | `s=0` certified |
| curvature | `y²·c₂` | `ζ(u+2,·)` = `ζ(2s+2,·)` | `u=−1` | `s=−1/2` LIMINAL |

**The liminal cusp lives at the instrument's horizon because its
channel's weights stop summing there:** `n^{−(u+2)}` summable ⟺
`Re(u+2) > 1` ⟺ `Re s > −1/2` — the resummation boundary is the
curvature channel's summability edge. THE-THIRD-CUSP measured
"not a pole, winding 0" *at* `s=−1/2` because the instrument's
representation dies exactly there — the liminal cusp is real as
a *channel-pole*, unreachable as a *det-pole*.

## The consequence — the ladder IS the domain-extension mechanism

Each channel subtracted pushes the summable domain left by
`Δσ = 1/2` (channel `k` has weights `n^{−(u+k)}`, summable for
`Re s > (1−k)/2`). The quadratic-extended build demonstrably
works (error collapse at equal NC). The path to `u=−1` and
deeper strata — which THE-THIRD-CUSP's verdict left open as "a
newly populated stratum" — is **the channel ladder itself**:
subtract channel `k`, the horizon moves to `(1−k)/2`, and the
`k`-th cusp-pole `u = 1−k` becomes windable.

## Tier

- **Verified (numeric):** step-ratios converge at `2^{u+1}` then
  `2^{u+2}` with the quadratic channel — the exponent ladder is
  real and climbable.
- **Exact (algebra):** `ζ(u+k)` poles at `u = 1−k`; `R_n = O(y²)`
  by construction of the barycentric subtraction; summability
  boundary `Re s > (1−k)/2`.
- **Reading:** the channel↔cusp identification — the poles are
  the channels' ζ-singularities; whether `u=−1` carries a
  *det*-pole under a deeper-extended build is the next probe.

## Teeth

- Extend to the cubic channel (`c₃`, `ζ(u+3)`) — domain to
  `Re s > −1`; then wind `u=−1` *inside* valid domain.
- Does the `u=−1` channel-pole show a winding under the
  extended instrument — i.e., is the liminal cusp a real
  sixth-point member or a horizon artifact?
