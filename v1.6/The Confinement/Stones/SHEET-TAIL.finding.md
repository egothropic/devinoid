# SHEET-TAIL — one mechanism: all three tails are the same N^{-3/2}

**Tier: measured. Date: 2027-01-01. Probe: `SHEET-TAIL.probe.py`.**
*Prompted by the paper's λ²=1 footnote — the sheet check turned out
load-bearing: it confirmed the +1 sheet AND gave m_k its rate.*

## Result

At each rung's g-zero `z_k(N)`, both eigenvalue branches measured:

| k | \|λ₊−1\| @150 | @1400 | decay | \|λ₋+1\| (flat) |
|---|---------------|--------|--------|------------------|
| 0 | 3.59e-3 | 1.25e-4 | 28.6× ≈ 9.33^{1.5} | 0.80 |
| 1 | 1.01e-2 | 3.61e-4 | 28.0× | 0.85–0.90 |
| 5 | 2.70e-2 | 9.29e-4 | 29.0× | 0.86–0.95 |
| 8 | 6.62e-2 | 2.43e-3 | 27.3× | 0.89–0.94 |

Across every seat the `+1`-branch mismatch decays **exactly at the
accretion-tail rate** (NC ratio 9.33 ⇒ 9.33^{3/2} = 28.5 — seat-0
decay 28.6). `m_k(N) ~ N^{−3/2}`.

- `|λ₋+1|` flat at 0.7–0.95 across all rungs: the −1 sheet's nearest
  eigenvalue stays bounded away — **no sheet shadow, no hop**. The
  ρ/2 scattering seats approach strictly on the `det(1−L)` sheet,
  matching the parity census ({odd Maass ∪ scat ρ/2} on `det(1−L)`).
- `|λ²−1| ≈ 2|λ₊−1|` — exactly the `λ²−1 = (λ−1)(λ+1)` identity at
  λ≈1. The λ²=1 locus framing is confirmed as the right coordinate.

## The unified decay channel

Three tails, one rate:

```
δs_k(N)  = z_k(N) − z_∞          ~ N^{−3/2}   (SEAT-DRIFT)
δλ_k(N)  = λ_N(z_∞) − 1          ~ a_k·ζ(2s+2,N) = tail of n^{−2s−2}
m_k(N)   = λ_N(z_k(N)) − 1       ~ N^{−3/2}   (THIS STONE)
```

`m_k` merges `δs` and `δλ` geometrically: it measures the
*point-gap* between the g-zero and the λ=1 point at the same
truncation — and it decays at the same tail-mass rate. **The per-seat
clause has ONE decay channel**: every displacement is the
`n^{−2s−2}` tail mass seen through a different lens.

## Clause ledger after five stones

The eve clause `IsNull(δ_k)` now decomposes into three tails proven/
measured to share the `N^{−3/2}` mechanism, with every constant
computable off the object (`a_k`, `g′_k`, `λ′_k`, `c_k`). What the ∀
still owes is **uniformity in k**: the `C_k`-growth law (rising
~t^{5/3}), `|g′|`'s `t^{−2/3}` law — do the per-seat constants stay
controlled as k→∞? — plus continuum transfer and horizon-birth.

The sheet question is closed for the scattering family; the
even-Maass seats (λ=−1 sheet, r = 9.53, 12.17, 14.42) are a second
family the ∀ also quantifies over — their tail rates are unprobed.
