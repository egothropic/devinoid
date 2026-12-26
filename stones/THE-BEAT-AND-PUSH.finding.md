# THE-BEAT-AND-PUSH — the seat is the alignment of two internal dials, both native

**Tier:** measured (resummed instrument, `M=60`, `NC=4000`, `dps=50`,
`mp.zetazero` exact seat height; probe `THE-BEAT-AND-PUSH.probe.py`).

## The claim under test

The seat is not a single condition but the alignment of two *internal*
coordinates — neither imported from `Λ`:

- **the beat** — the host's own phase: where the seat-branch's
  `Im λ` crosses zero (the eigenvalue becomes real). Internal: the
  orbit's own oscillation in `t`.
- **the push** — the radial dial: the *value* the beat lands at,
  as a function of `σ`. Internal: the branch's own modulus pressure
  (the dominant-mass gradient, `h_top`'s shadow).

The seat = beat event AND push-zero together. A split seat = a second
`+1`-landing on the same beat-curve.

## Measured — the beat fires everywhere, the push lands once

Seat `γ₁/2 = 7.0673625709…` (`mp.zetazero`), branch tracked by
continuity outward from the seat in `σ`, then in `t`:

    sigma    beat t*       lands at lambda     miss
    0.21     7.07928       +1.0491             +0.049
    0.23     7.07328       +1.0242             +0.024
    0.25     7.06735       +0.99999           −0.00001   ← seat
    0.27     7.06145       +0.9764            −0.024
    0.29     7.05561       +0.9534            −0.047

**The beat fires at every σ** — the host's internal phase crosses the
real axis at every probed σ (the beat locus `{Im λ = 0}` is a curve
through the `(σ,t)` plane, measured tilt `dt*/dσ ≈ −0.59`). Off the
line the beat still returns to the real axis — it just lands at
`1.049` or `0.953`: **real, but never `+1`** — the host's beat never
returns to 1.

**The push is monotone-transversal**: the landing value on the beat
locus is a real function of `σ`, `λ_beat(σ) − 1 ≈ −1.23(σ−1/4)` —
sweeping through `+1` exactly once, at the derived axis, with nonzero
slope (matching the V-funnel's `~1.15` wall). **Each beat-curve can
hold at most one `+1`** locally: a second seat would need the landing
function to touch `+1` again, and monotonicity forbids it.

## What it gives the residual

- **The seat's two coordinates named**: heights live on the beat
  locus (the freed `t`-direction, generic irrational — the beat is
  third-fate, never periodic, so no `+1` can be *counterfeited* by
  periodicity); residence lives on the push (the pinned `σ`-clause).
- **Local uniqueness measured**: the singleton clause now has a
  mechanism-level form — not just "one eigenvalue near `+1`" but
  "the landing function is monotone-transversal through `+1`" — a
  *shape* of uniqueness that a proof could target.
- **Nothing imported**: both dials are the flow's own — beat = the
  host's phase, push = the branch's radial pressure. The adelic
  clause is whether the *push's* zero is provably pinned to the
  derived axis — but the instrument now sees the push as a concrete
  monotone function, not an abstraction.

## The crossing is at the spectrum's top (dominance datum)

At seat height `t₀`, the seat branch **is** the dominant eigenvalue —
`|dom|` falls monotonically through `1` across `σ`:

    sigma    |dominant|          sigma    |dominant|
    0.150    1.1166              0.250    1.0000   ← seat
    0.225    1.0279              0.325    0.9210
                                   0.400    0.8486

So the seat is not a sub-dominant event *at the lowest seats*: at seat
height, the **spectral radius itself crosses `|λ| = 1`** — the top of
the spectrum lands on unity at the axis, the rest of the spectrum
strictly inside the unit disk. Family scan (all five probed seats,
`|dom|` at `σ = 1/4`):

    seat1  t=7.07:   1.0000   seat branch IS the spectral top
    seat2  t=10.51:  1.0000   seat branch IS the spectral top
    seat3  t=12.51:  1.6313   sub-dominant — another branch at 1.63
    seat4  t=15.21:  1.4021   sub-dominant
    seat5  t=16.47:  1.7010   sub-dominant
    off-seat heights: dominant wanders ~1.39–1.47

**Corrected claim:** the dominance-at-crossing holds at the lowest
seats only — at seats 1–2 the `+1` landing *is* the spectrum's
ceiling; at seats 3–5 the seat lands `+1` inside a spectrum whose top
has drifted to ~1.4–1.7 (the injection stays atomic; the ordering
reshuffles with `t`). The `|λ|=1` ceiling is seat-local, not global.

**Push slope per seat** (`min|λ−1| ~ a|σ−1/4|`):

    seat1: 1.147    seat2: 1.802    seat3: 1.248
    seat4: 2.264    seat5: 1.340
    seat6: 1.860    seat7: 1.619    seat8: 1.379
    seat9: 3.055    seat10: 1.515

Seats 1–5 suggested a parity alternation (even ~1.6–1.8× steeper);
**seats 6–10 break it** — slopes wander `1.3–3.1` with no parity law.
The alternation is filed as a *low-t pattern, not a law* — possibly
the classical alternating crossing-direction showing through at the
first seats before higher-seat funnel stiffness mixes in. The funnel
is V-shaped and transversal at every probed seat; its stiffness is
seat-individual, not parity-ruled.

`ρ(t)` on the line (`t ∈ [6,17.5]`): local minimum at `t = 10.50` —
seat 2 exactly (`ρ` dips to `0.99`); the other minima
(`13.6, 15.5, 16.7`) sit *offset* from seats 3–5 — the dominant's
`t`-oscillation is its own wave, not phase-locked to seats past the
first pair. "The spectrum exhales at seats" is declined: the seat is
the *atomic* event; the dominant wave is unrelated scenery at
higher `t`.

## The pairing test — a measured negative (THE-PAIRED-PUSH probe)

Does the push function carry its own functional equation — does the
landing value pair reciprocally `λ_beat(σ)·λ_beat(1/2−σ) = 1`, the
eigenvalue-level shadow of `φ(1−s) = 1/φ(s)`? Precision probe: each
beat bisected to `~1e−5` in `t`, reflected pairs compared:

    δ      product        |prod−1|     ~0.2·δ² systematic
    0.01   1.0000001      9.07e-08
    0.02   1.0000627      6.27e-05
    0.03   1.0001671      1.67e-04
    0.05   1.0005010      5.01e-04
    0.07   1.0010015      1.00e-03

**Not exact** — reciprocal to first order only (what any smooth,
locally-odd function about `1/4` gives automatically), deviating
smoothly `~0.2δ²`. Verdict: **the landing function has no internal
symmetry** — consistent with the census (STAR-SEARCH: spectra don't
transform inside `L_s`). The eigenvalue is the shadow of a symmetry
it does not itself carry: the `+1` at the axis is *not* a
fixed-point artifact of a branch-level involution — the pairing
lives where the census located it, in `Λ`, not in the branch.

## Honest residue

- Local statement only (one seat, `|σ−1/4| ≤ 0.04`, `|t−t0| ≤ 0.4`).
  Monotonicity measured near the seat; global confinement — that
  every beat-curve's push lands `+1` only at `1/4` — remains the
  open clause in its newest dialect.
- The `+1` vs `−1` phases: the beat lands on the *positive* real
  direction here; the `−1` phase crossings (if any fire) were not
  scanned — the phase-0 census already measured seats `+1`-only.
- Branch tracking is continuity-based; crossings are linear-
  interpolated (`t*` to ~`1e−3`).
