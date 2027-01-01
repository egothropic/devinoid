# LAMBDA-JACOBIAN — dλ/dg halves the miss; the residual is k-shaped

**Tier: measured. Date: 2027-01-01. Probe: `LAMBDA-JACOBIAN.probe.py`.**

## Result

Computed `λ'_k` (eigenvalue slope at the seat) and `g'_k` (scalar
slope) directly; predicted `C_k = |a_k·g'_k/(λ'_k·den)|`:

| k | |λ′| | |g′| | |c|=|λ′/g′| | C_pred | C_k | ratio |
|---|-----|-----|-----|--------|------|-------|
| 0 | 1.15 | 0.65 | 1.77 | 1.85 | 1.32 | 1.39 |
| 1 | 1.80 | 0.51 | 3.51 | 3.00 | 2.43 | 1.23 |
| 3 | 2.25 | 0.40 | 5.64 | 4.63 | 1.43 | 3.24 |
| 5 | 1.87 | 0.36 | 5.17 | 5.71 | 4.38 | 1.30 |
| 6 | 1.62 | 0.33 | 4.95 | 6.28 | 12.49 | 0.50 |
| 8 | 3.04 | 0.29 | 10.60 | 7.57 | 13.74 | 0.55 |
| 9 | 1.52 | 0.28 | 5.52 | 7.79 | 8.79 | 0.89 |

The conversion factor `c_k = λ'/g'` **halves the EIGEN-MASS miss**
(2.5–18× → 0.5–4.4×) and `arg c ≈ −2.75` is nearly constant — but the
residual is k-shaped, not a clean constant: overshoot at seats 0–5,
undershoot at 6–9.

## Where the residual lives (named, not guessed)

Three candidates, in order of likely share:

1. **`z_∞` self-reference error** — Newton seats at NC=1600 carry
   ~1.6e-5; `λ'` measured by ±1e-3 finite difference inherits it, and
   the "nearest eigenvalue to 1" at the seat can hop across an avoided
   crossing for large |h|.
2. **Second-order tail terms** — `ζ(2s+2,N) = N^{−2s−1}/(2s+1) +
   ½N^{−2s−2} + …`; the `½N^{−5/2}` correction and the running-a drift
   (a_N ≠ a_∞ inside the telescoping sum) reshape C_k at the 10–30%
   level, more at high k where a is large.
3. **The `δλ = a·ζ` identity itself** — never tested directly; it
   would decouple the question from `g` entirely.

## Decoupled test (next probe)

Compute `δλ_k(N) = λ_N(z_k(∞)) − 1` on the NC ladder **without
touching g**: fit `|δλ_N|` vs `|a_k·ζ(2s+2,N)|`. If it matches, the
QED tail sum is numerically confirmed and the residual lives purely
in the λ↔g bridge (then: refine `z_∞` at higher NC). If it doesn't,
the telescoping has a running-a correction the QED bounds but the
numerics need to expose.

## Ledger status

```
NUM_k(N) = δλ_k(N)·g'/λ'        ← bridge verified in form, constant pending
δλ_k(N) ≈ a_k·ζ(2s+2,N)         ← untested directly — next stone
```
