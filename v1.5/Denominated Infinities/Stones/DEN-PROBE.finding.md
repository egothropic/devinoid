# DEN-PROBE — the desert's second nonvanishing, measured

*2026-12-15 — `desert_residue_of_inv`'s `hDen` hypothesis, checked on
the instrument's actual orbit. `DEN-PROBE.probe.py` + `DEN-PROBE.out`.*

## The statement

```
hDen : ∀ i ∈ Fin 61, ∀ n ∈ Icc 1 orbitN, ∀ j, (↑(node i + ↑n))⁻¹ ≠ node j
```

— every orbit evaluation point `y_{i,n} = 1/(z_i+n)` misses every
Chebyshev node `z_j`. This is what makes `interpCoef(y_{i,n})` (and
therefore `bulkR`, `B`) defined at every orbit point: the barycentric
denominator `ℓ(y)` vanishes iff `y` is a node (by `lagrange_const`).

## Measurement

61×3999 orbit points × 61 nodes:

```
N=  500   min |y − z_j| = 2.94e-08   (i=60, n=1)
N= 1000   min |y − z_j| = 1.38e-08   (i=19, n=648)   ← persists
N= 2000   min |y − z_j| = 1.38e-08   (same pair)
N= 4000   min |y − z_j| = 1.38e-08   (same pair)
```

- **The margin is N-frozen** at `1.38e-8` from `N=1000` — the closest
  approach is `y_{19,648} = 1/(z_{19}+648) = 1.5413e-3` vs `z_{59}`:
  a Diophantine-grade near-miss, strictly nonzero.
- Per-n worst margin decays ~`1/n` (`n=1: 2.9e-8 → n=4000: 7.9e-5`)
  *after* the `n=1` fluke — `y_{i,n} → 0` approaches the accumulating
  small nodes but never lands: nearest-node tracking keeps pace.

## Verdict

**`hDen` verified — strictly nonzero margin 1.38e-8** over the full
61×4000 orbit. The two `desert_residue_of_inv` hypotheses are now
both measured: `hInv` (`|det(I−B(½))| ≈ 0.27`, N-frozen,
B-SPECTRUM-ONE / DESERT-RESIDUE) and `hDen` (this probe).

## Honest tier

*Verified* (float64, double-precision distinguishable margin). The
exact-arithmetic statement — no algebraic coincidence `z_j(z_i+n)=1`
in ℚ(ζ₂₄₀) — remains unproved in principle: a Niven-grade argument
(`z_j` irrational ∀ j≥1) covers `i=0` immediately (`y=1/n` rational)
but the `i≥1` coincidences need a norm/Galois computation. As a
Lean hypothesis it is measured, not derived.

## ⊕ UPDATE — the `i = 0` column is now PROVEN (Lean, `541a4ba3`)

The operator's point — "we have the Angzarr" — lands exactly: the node
angles `θ_j = π(2j−1)/120` are **roots of unity** (order | 240), so
the entire node set sits on the lens's burn-locus — `Σ e^{i·n!·θ_j}`
coheres uniformly from depth `n = 240`. The same arithmetic fact, one
level down: `2cos θ_j` is an *algebraic integer*, hence rational only
at the five Niven values — and `2j−1` odd can never produce them.

In `CardinalRead.lean`: **`node_irrational`** (`z_j` irrational for
all `j ≥ 1`, via mathlib's `niven_fract_angle_div_pi_eq` —
`fract r ∈ {0,1/3,1/2,2/3}` vs `r = (2j−1)/120`, killed by parity)
and **`orbit_eval_ne_node_zero`** (the `i = 0` orbit column: `y = 1/n`
is rational, `z_j` irrational, `1/n > 0 = z₀` — the column is
collision-free *by theorem*). `desert_residue_of_inv`'s `hDen` is
narrowed to `i ≠ 0` — the measured hypothesis now carries only the
60 irrational-source columns; its min margin over those is the
`1.38e-8` near-miss of this probe.

Remaining measured content: `hDen` for `i ≥ 1` (algebraic-vs-algebraic
collision — needs a norm argument in ℚ(ζ₂₄₀) to discharge, or stays
hypothesis) and `hInv` (`det(I−B(½)) ≠ 0`).
