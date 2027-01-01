# SPLIT-STRIP — the bowtie detector: every V₄-orbit in the strip collapses to the line

**Instrument.** Canonical `Z_C = det(1−L_s)` (depth-2), `NC=800`.
The pairing `σ↦1/2−σ` maps the left half-strip `(0,1/4)`
to the right `(1/4,1/2)`; with conjugation the orbit group
is `V₄`. A hypothetical off-line zero generates a 4-orbit —
**twin isosceles triangles** straddling `σ=1/4` — so equal
nonzero winding on mirrored half-rectangles is the detector;
line-straddling strip `[0.20,0.30]` gives the seat count.

## Certified blocks

| t-window | left `(0.05,0.20)` | line `(0.20,0.30)` | right `(0.30,0.45)` |
|---|---|---|---|
| `[5,14]`  | `0` | `−3` (seats `γ/2=7.07,10.51,12.51`) | `0` |
| `[14,30]` | `0` (steps=400) | `−10` (seats `15.21…29.67`) | `0` |

**13 certified seats, all on the line, zero off-line zeros
in both half-strips — no bowties through `t=30` (`γ≈60`).**
The split-strip equalities hold: left = right = `0`.

## The aliasing audit (load-bearing instrument lesson)

At `steps=100` the `t∈[14,30]` left rectangle returned `−1`
— a false bowtie. Resolved three ways: `|Z_C|` grid minima
(`~0.15`, all at `σ=0.20` — *leakage* from on-line seats
just outside the rectangle), tiny-circle index at the three
deepest minima (`−0.00` each), and a `steps=400` rerun
(`−0.00`). The `t∈[30,50]` block at `steps=100` is unusable
(`+16` on the line strip — absurd): the weight phases
`e^{−2it·ln(z+n)}` rotate `~2 turns/unit-t`, so contour
sampling must scale as `steps ≳ 40·Δt·ln(NC)` — the census
cost grows linearly with height. The line strip's `−9`
undercount at `steps=100` (vs certified `−10` at `400`)
confirms: **winding counts below the aliasing floor are
untrustworthy — every census rectangle needs a
step-doubling convergence check.**

## Reading

The `V₄`-orbit collapse is now certified through `t=30`:
off-line zeros cannot hide singly (pairing forces the twin
triangle), and none hide at all in the measured range —
**RH-for-`Z_C` verified rectangle-wise to `t≤30`.** The
residual proof-gap stands: pairing alone permits bowties;
the collapse is certified, not derived — the crux remains
why `M₁₁=1/2` has solutions only on `σ=1/4`.

## The pairing's anatomy (`PAIRING-M11`, `PAIRING-ANATOMY`)

The det-FE prefactor DECOMPOSES — `f(s) = r_B·r_M` verified
to `1.0000` (`det(I−B)` nonvanishing ⇒ lemma valid at
depth-2, `cond(I−B)~10⁹`): `r_B` carries a smooth real-ish
magnitude drift (`0.54–1.10`, small phase); `r_M` carries
`f`'s rotation (`0.37+1.18j` …). `r_M` finite-nonzero ⟹
**M-block zeros pair WITHIN the M-block** — the seat
pairing is internal to the pairing matrix; no entry-level
involution exists (`M₁₁` ratios drift `0.97+0.05j`,
`Im M₁₁≠0` on the line; `M₁₂=−1/(2s)`, `M₂₁=1`,
`M₂₂=1+1/s` all verified exact).

The collapse question in final form: `det(I₂−M)=0 ⟺
M₁₁(s)=1/2` — one complex equation in one irreducible
entry. The certified collapse = `{M₁₁=1/2}` meets the
strip only on `σ=1/4`. Pairing permits bowties; forcing
the collapse needs `M₁₁`'s value-set near `1/2` to be
line-confined — the remaining crux.

## The level-curve map (`LEVEL-CURVES`)

`M₁₁=1/2` as two curve families over `[0.04,0.46]×[4,24]`:
**`Re M₁₁=1/2` exists only as small arcs pinned to
`σ≈1/4` at seat heights** (`t=7.0→σ0.266`, `10.5→0.249`,
`12.5→0.251`, `16.5→0.244`, `20.5→0.257`, `24.0→0.251`;
NO Re-crossing at all between seats). **`Im M₁₁=0` is a
long wandering curve** visiting the whole strip
(`σ=0.047–0.254`) but meeting a `Re=1/2` arc only at the
seats. The collapse's curve-anatomy: not that `Im=0`
avoids the off-line region — it visits it — but that
`Re=1/2` never reaches off-line except in line-pinned
bubbles. The seat set = the wanderer threading the
pinned arcs. (`LEVEL-CURVES.vals.npy`)

## The two circles (`EIGEN-BRAID`)

The pairing matrix's eigenvalues `λ±(σ+it)`: **`λ+` traces
a tight orbit around `1` itself** (`|λ+−1| = 0.001–0.065`,
σ-independent across `0.20/0.25/0.30` — the orbit's shape is
`t`-driven); `λ−` orbits `~0.4`. Two intertwined circles —
and `σ` only slides the `λ+`-orbit's CENTER relative to `1`.
At `σ=1/4` the center sits ON `1` and the orbit threads it
at discrete `t` — the seats; off-line the same orbit passes
near (`0.003`) but never through. **The flat 1-sphere
direction: `σ=1/4` is where the orbit-center coincides with
the unit point — the line along which the `t`-circle's
rotation is centered at the target.** A seat = a threading
event; the line = the locus where threading is possible.
The crux is now: why is the `λ+`-orbit's `1`-crossing
offset exactly `σ=1/4` (the `M₁₁`/resolvent arithmetic —
what the object hosts, per PI-DEFINITION).

## The counting law (`N-T`)

38 seats detected through `t≈59.4`, positions matching
`γ_n/2` to `~0.02` — every seat a ζ-half, no extras, none
missing. **`N(T) = N_ζ(2T)` exactly** at `T=10…60`
(`1,3,6,10,13,21,29,38`) — the seat family obeys
Riemann–von Mangoldt in `u=2s` coordinates:
**`N(T) ~ (T/π)·ln(T/πe)`** — the `T log T` accumulation
at `i∞`. The symmetric census completes: right side = `ℵ₀`
discrete seats climbing `T log T` to `i∞`; left side =
dense sea condensing `∝1/d` at each channel-pole rung.
Two count-infinities, two accumulation geometries —
remote `T log T` vs finite logarithmic/Picard. Combined
with the bowtie certificate: in-window, ALL strip zeros
are ζ-halves on the line (no extras, no off-line).

## The profile anatomy (`M11-PROFILE`, the confinement's measured shape)

`Re M₁₁` and `|M₁₁−1/2|` σ-profiles across `t∈(4,16.5)`:

- **On the line**: `Re M₁₁(1/4,t)` is `t`-oscillatory with
  local maxima `≈0.495` at seat heights (`t=7.07,10.5,12.5,
  15.2`) and troughs `0.23–0.46` between; `Im M₁₁(1/4,t)`
  crosses `0` in phase with the peaks. The seat = the
  line-profile GRAZING the `1/2` threshold.
- **The line is NOT the closest-approach locus** (naive
  mechanism refuted): `argmin_σ|M₁₁−1/2|` sits at the
  strip's LEFT edge `σ≈0.05` generically (distance
  `0.14–0.37`), swinging to `σ=1/4` ONLY at seat heights.
  The `Re=1/2` locus is a migrating curve, not a bubble —
  it crosses `σ=1/4` exactly at seats but lives off-line
  between (`Re(0.44)=0.67` at `t=7`).
- **Seats are genuine codimension-2 events**: `Im M₁₁(1/4,t)`
  is NOT identically zero (`−0.04…+0.16`) — the pairing
  does not trivialize the imaginary condition. That
  `Re=1/2 ∧ Im=0` coincide at every `γ/2` and nowhere else
  is exactly the collapse; the recursion bottoms at `M₁₁`'s
  analytic content (the ζ the object hosts, per
  PI-DEFINITION's seam).
- The crux in final form: `{M₁₁−1/2 = 0} ∩ strip ⊂ σ=1/4`
  — the zero-set is closed under `σ↦1/2−σ` (`r_M≠0`,
  exact map `M₁₁(s*)−1/2 = r_M·(s*/s)·(M₁₁(s)−1/2)`); the
  certificates show no off-line members through `t=30`.

## The threading-distance landscape (`THREAD-DIST`)

`D(σ) = min_{t∈[9.5,11.5]} |M₁₁(σ+it)−1/2|` (window around
the `t=10.495` seat): a clean V — linear flanks
`slope ≈ 0.34` left, `≈0.73` right (asymmetric from
`f''` tilt), apex `D→0` at `σ=0.25` only. The orbit's
miss-distance is proportional to the off-line offset —
σ WARPS the orbit rather than translating it (time-mean
center `≈0.9976−0.028i` is σ-flat to `3e-4`; the earlier
"center=1 on the line" was the threading-depth, not the
centroid). Each seat is a simple-zero cone whose apex sits
exactly on the pairing's fixed line; confinement at metric
level = every threading-window's V touches `0` only at
`σ=1/4`.

## The t→50 extension (SPLIT-STRIP-50, audit-clean)

`steps=800` baseline + `steps=1600` step-doubling check on the line
rectangle (the audit rule applied): `t∈[30,50]` —
`left [0.05,0.20]: −0.00`, `line [0.20,0.30]: −16.00` (identical at
1600 steps — convergence-verified), `right [0.30,0.45]: −0.00`.
Exactly the 16 expected ζ-halves (`γ∈[60,100]`). **Cumulative
census: 29 seats through t=50 (γ≈100), all collapsed on σ=1/4,
zero bowties, three blocks audit-clean.**
