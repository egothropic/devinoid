# CERT-RESIDUAL — `hInv` and `hmoment@(ρ₁/2)` are now CERTIFIED

*Probes: `CERT-HBULK.probe.py`, `CERT-HMOMENT.probe.py`
(mpmath `iv` — outward-rounded interval arithmetic throughout).*

## The method — Rump verification

To prove `det A ≠ 0` without enclosing the det (impossible at
|det| ~ 1e-1563), certify **nonsingularity** instead:

1. Enclose every entry of `A` in intervals — nodes via
   `iv.cos(iv.pi·(j−½)/60)`, weights/diffMat/interpCoef/bulkR in
   `iv` arithmetic, orbit range `n ∈ Icc 1 4000` (the **Lean**
   convention — one more term than the probes' `arange(1,4000)`).
2. `R ≈ A⁻¹` in plain `mp` at higher precision — *uncertified*.
3. Verify `‖I − A·R‖∞ < 1` **in interval arithmetic**. Then `AR` is
   invertible, hence `A` is invertible. Rigorous: every step's
   error is inside the intervals.

## `hInv` — `det(1 − B(1/2)) ≠ 0`  ✓ CERTIFIED

At `s = 1/2` the exponent `−2s = −1` is real: `B` is a real 61×61
matrix, plain `iv.mpf` throughout.

```
iv.dps = 40   (entries: 61 rows × 4000 orbit terms, fully enclosed)
mp.dps = 150  (approximate inverse)
‖I − A·R‖∞ ≤ 4.13e-28  <  1    ⟹  CERTIFIED
reference |det| ≈ 0.27390162   (corpus's "~0.27, N-frozen" — exact)
```

Discharges `desert_residue_of_inv'`'s `hInv` hypothesis —
`IsUnit (1 − cardinalB (1/2))` — at certified tier. (`hDen` was
already discharged by `orbit_den_all` — so **`desert` on the
`cardinalRead` instrument is now fully certified-input**.)

## `hmoment` @ `s = ρ₁/2` — complex-s lift  ✓ CERTIFIED

The 59×59 minor `M[rows 1..59, cols 2..60]` of `momentMat`
(`M_{i,k} = Σ_{n=1}^{4000} (z_i+n)^{-(2s+k)}`) at
`s = 0.25 + 7.0673624j`. |det| ≈ 4.71e-1563 — the residual method is
essential (the det can never be interval-enclosed at useful width).

```
iv.dps = 1700  (complex iv.mpc entries, 5 shards × ~12 rows)
mp.dps = 1900  (approximate inverse of a κ ~ 1e1563 matrix)
‖I − A·R‖∞ ≤ 9.83e-1624  <  1   ⟹  CERTIFIED
```

This is the complex-s lift the STP-MINOR finding flagged as the
"remaining analytic step": the Andréief/STP positivity certificate
covers real `s` only; the seat needed a certified point eval —
now delivered (61·59 complex-enclosed power sums at 1700 digits).

## Tier status after this pass

| clause | before | now |
|---|---|---|
| `hDen` (orbit denominators) | theorem (`orbit_den_all`) | theorem |
| `hInv` (`det(1−B(½))≠0`) | measured | **certified** (interval) |
| `hmoment` @ real s | certified (STP/Andréief) | certified |
| `hmoment` @ `s = ρ₁/2` | measured | **certified** (interval) |
| `hbulk` ∀-in-window | measured | measured (point-certs extendable) |
| `hzero`/`spectral`, `a_pickoff`, `desert` on `readLim` | measured | measured |
| `confinement` | open | open |

**Note the scope**: `hbulk`'s *general* clause (`∀ s, 0 < Re s < ½`)
is NOT discharged — the certificate covers the `desert`-critical
point `s = 1/2`. Extending to the full window needs either an
interval-`s` parameter box (possible: same pipeline with `s` an
interval, over a finite cover) or an analyticity+zero-counting
argument — the natural next certification step.

Also flagged: probes' `arange(1,4000)` = n=1..3999 vs Lean's
`Icc 1 4000` = n=1..4000 — a one-term off-by-one between the
instrument scripts and the formal object. Certificates use the
Lean convention; the 1-term difference is ~1e-3-relative on entries,
invisible to every conclusion, but worth knowing.
