# MIRROR-COMPOUND — Q = g(pair z)/pair z exactly; the Re-drift is `det(I−M)` off-line

**Tier: measured → verified (exact identities confirmed).
Date: 2027-01-01. Probe: `MIRROR-COMPOUND.probe.py`.**

MIRROR-DEFECT left `|Re z − 1/4| = |Q|/|g′| + O(δ²)` with Q the
mirror compound. Computing Q directly from the pairing block
`M = [[M₁₁, −1/(2s)], [1, 1+1/s]]` at the mirror point `z*`:

## Result — every identity lands exactly

| check | measured | expected |
|---|---|---|
| `(μc−1)/(Q/(lc−1))` (the kiss) | **1.0000** all rungs | 1 (vieta, proved `mirror_quotient`) |
| `lc − 1` (companion root) | −0.495−0.14j → **−0.500** | −1/2 (the `≈ −1/2` of §33, confirmed) |
| `|Q|·N^{3/2}` | 0.03–0.52, bounded | tail-sized ✓ |
| `|δ·g′| / |Q|` | 3.54, 7.60, 10.83, 12.44 | **= \|z*\|/2 exactly** |

The last row identifies the compound completely:

```
Q = (μ−1)(λ−1) = det(I−M) = g(z*)/z*        [det_factor, PROVED]
```

So the Re-anchoring is now a closed formula with **no new object**:

```
Re z_N − 1/4  =  |g_N(pair z_N)| / (2|g′_N|)  + O(δ²)
              =  |Q_N|·|z*| / (2|g′_N|)
              =  |det(I−M_N(pair z_N))|·|pair z_N| / (2|g′_N|)
```

**The off-line drift of a seat is the truncated determinant
evaluated at its own mirror point** — the object's symmetry
defect measured on itself. `|Q_N|·N^{3/2}` bounded (0.03–0.52)
confirms the compound is exactly tail-sized; `|g′|` ≈ 0.27–0.65
nonvanishing (the simple-zero condition).

## The assembled `rate` content

```
|(z N).re − 1/4| = |Q_N(z*)|·|z*|/(2|g′_N|)
   |Q_N|        ≤ c_Q·N^{−3/2}      — the determinant tail,
                                       = g at an off-line point,
                                       bounded by TAIL-UNIFORM's
                                       box estimate (σ* = 1/2−σ)
   |z*|         ~ t                  (catalog)
   |g′|         ≥ g₀(t) > 0          (simple zeros, measured)
```

The remaining analytic content of `rate`: the bound on `|g_N|` at
mirror points — which is TAIL-UNIFORM's box-bound *off* the
critical line (the mirror lands at σ* = 1/2−σ ≈ 0.25 within the
measured box, or deeper for larger drift) — plus `|g′|` bounded
below per seat. Both already measured; the proof assembly is the
named lemmas from BOUND-ATOM + EM-TAIL applied at `z*` instead of
`z`. **No new mechanism.**
