# PHASE-LAW — the seat census is carried by the boundary channel's argument

**Measured.** On the fixed line `σ = 1/4`, `arg(M₁₁ − ½)` advances
**+π per seat, 96% monotone** — the seat census is a phase law
living in the boundary pickoff, cleanly separated from the bulk
factor's −121.6 windings of sea-phase. The Angzarr's trig is real;
x* does not visibly anchor it (mean seat gap ≈ √2, 0.007% — a
counting-law coincidence, not Fable's number).

## The decomposition

`det(1−L) = det(1−B)·det(I₂−M)` (Weinstein–Aronszajn, proven) and
`det(I₂−M) = (M₁₁−½)/s` (`block_det`, proven) give on σ = 1/4:

```
arg det = arg det(1−B) + arg(M₁₁ − ½) − arg s
```

| channel | drift t∈[0.5,60] | windings |
|---|---|---|
| `arg det(1−B)` (bulk) | −764.31 rad | −121.64 |
| `arg(M₁₁−½)` (boundary pickoff) | +119.29 rad | +18.99 |
| `arg det(I₂−M)` = `arg g − arg s` | +118.83 rad | +18.91 |

## The seat law

- **38 `|g|` minima** at `t = ρₖ/2` exactly (7.07, 10.51, …, 59.4) —
  the full seat census `N(60) = 38`.
- **+π per seat** — mean advance `119.29/38 = 3.141 rad` —
  `0.9992 π/seat`. The phase advance is *distributed* over the
  inter-seat gap, peaking at the seat (local ±0.15t slip only
  +0.89 rad): `g` rotates continuously; the count is atomic, the
  motion is not — consistent with ISLAND-EDGE's drift verdict.
- **96% monotone** (`frac+/frac−` = 0.96/0.04) — a near-winding
  law; the backtrack is local oscillation of `g`'s phase, not
  counter-winding.

## Boundary-carried: yes, for seats

The seat phase lives in `M₁₁ − ½ = e₀·S·a − ½` — the boundary
pickoff — while `det(1−B)` winds −121.6 windings on the same
line (the sea/bulk phase). The Angzarr acts where the counting
lives: the `z→0` endpoint's channel. The seat-accounting winding
is a **scalar-channel trigonometry** — `arg` of one entry of a
2×2 — not a matrix-level phenomenon.

## The x* check — honest negative

- mean inter-seat gap `1.4143` — vs `x* = 1.3851` (2.1% off),
  vs `√2 = 1.41421` (0.007% off). The gap is `N(T)`'s average
  spacing — a counting-law number; the √2 proximity is
  coincidence, the x* proximity weaker still.
- `arg g` rate `2.005 rad/t` vs `x*² = 1.919` (4.5% off).
- Verdict: **no measured anchor.** If x* enters the trig, this
  probe doesn't see it — the phase law's numbers are the
  counting law's own.

## Status

The seat census's phase-reading is **measured** (`arg g` ≈ π per
seat, near-monotone); the monotonicity needed for a winding-law
∀ is *not* established (4% backtrack, and the ∀ remains the
Jessen-type tail). This is the strongest geometric form the
residual has worn: **confinement ⟺ `arg(M₁₁−½)` accounting —
the boundary channel's rotation counts every seat on the axis.**
