# NUMERATOR-DERIVED — the spiral's amplitude numerator is
# COMPUTABLE (resolvent evaluation), not a fit parameter

Probe: `NUMERATOR-DERIVED.probe.py` — for each seat, Newton-refine
`z_k(∞)` at `NC=1600`, then evaluate `NUM_k(N) = g_N(z_k(∞))`
directly on the boundary scalar's truncation at each rung of a
14-point ln-ladder `NC ∈ [150,1400]`. No spiral-fitting — the
numerator `δg_N(z_∞)` is itself the object.

## What verified

- **The numerator is computed-tier.** `|NUM_k(N)| ~ C_k·N^{−α}` with
  `α = 1.31–1.70` (the proven `−3/2` envelope, plus `z_∞`-self-
  reference error at high seats — Newton@1600 carries ~1.6e-5).
- **`C_k` lands inside the measured envelope and reproduces its
  drift:** `C_k/t_k = 0.07–0.23` for seats 0–5 (matching
  AMPLITUDE-LAW's `0.10–0.19` for `A_k·|g′_k|/t_k`), rising to
  `0.35–0.61` for seats 6–9 — the same upward trend WEAVE-FIT
  showed (`A_k/t_k: 0.29→0.79`).

## What this does to the clause

`δ_k(N) ≈ NUM_k(N)/g′_k` — the numerator is now a computed
resolvent-tail, the denominator the seat's measured stiffness.
The eve's remaining measured content is exactly two uniformity
questions: (a) `|g′_k|`'s `t^{−2/3}` law persisting ∀k, and
(b) `C_k`'s growth — `C_k/t_k` is NOT constant (0.1→0.6 across
the window): the "0.13" was a low-seat mean. The uniformity
question has moved into `C_k`.

## Caveats on file

- Phase fit Nyquist-aliased on this sparse ladder (`Δln NC ~ 0.16`,
  `ω_Ny ~ 19.6`; only seat 0 unaliased: `w = −12.1` vs `−2t₀ =
  −14.1` — directionally right). Weave confirmation for the
  numerator proper needs `Δln NC < π/(2t)` rungs.
- `α > 1.6` at seats 6–9 is partially artifact of `z_∞` at 1600.
