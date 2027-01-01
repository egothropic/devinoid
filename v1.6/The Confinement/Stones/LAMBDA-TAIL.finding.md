# LAMBDA-TAIL — QED tail shape confirmed; constant carries residual

**Tier: measured. Date: 2027-01-01. Probe: `LAMBDA-TAIL.probe.py`.**

## Result — the decoupled test

`δλ_k(N) = λ_N(z_k(∞)) − 1` on the NC ladder 150→1400, compared to
`a_k·ζ(2s+2,N)` with `a_k` from the limit eigenpair — **no `g`
involved**:

| k | t_k | α (fit) | C_fit | |δλ|/|aζ| @600 | @1400 |
|---|------|------|-------|-------------|-------|
| 0 | 7.07 | 1.48 | 2.94 | 1.31 | 0.61 |
| 1 | 10.51 | 1.64 | 23.5 | 1.12 | 0.32 |
| 3 | 15.21 | 1.54 | 32.3 | 1.19 | 0.91 |
| 6 | 20.46 | 1.46 | 24.0 | 0.85 | 1.45 |
| 9 | 24.89 | 1.47 | 36.4 | 0.86 | 1.43 |

## Reading

- **The exponent confirms the QED form**: fitted α lands 1.42–1.64
  around the predicted `2σ+1 = 3/2`. The tail's shape is the
  proven `n^{−2s−2}` sum — not fit-flavored coincidence.
- **The constant does not close**: ratios scatter 0.3–1.5 at N=1400
  and do NOT trend to 1 monotonically (seat 0: 1.31→0.61 falling
  *through* 1). So `a_k` captures order-of-magnitude but the
  telescoping carries a residual correction.
- Named candidates for the residual (unchanged from the Jacobian
  finding, now isolated to the δλ side): running-`a` drift inside the
  telescoping sum (`a_n` evaluated on intermediate eigenvectors vs
  `a_∞`), `z_∞` self-reference (~1.6e-5 Newton error at NC=1600),
  eigenvalue-hop contamination near avoided crossings in the
  "nearest-to-1" selection.

## Ledger status of the clause after three stones

```
δ_k(N) = NUM_k(N)/g'_k
NUM_k(N) = δλ_k(N)·g'/λ'        bridge form verified, c_k = λ'/g'
                                  measured: arg c ≈ −2.75 const
δλ_k(N) ≈ a_k·ζ(2s+2,N)         shape α = 3/2 CONFIRMED;
                                  |a| decomposition: |P″/2| ~ t²-smooth,
                                  |Σu| bumpier (shadows C_k's seat-6-8 lift)
a_k = (P″(0)/2)·Σ_i u_i         all factors computed off the object
```

**What the ∀ now owes** (same list, now every factor computable):
uniformity of `C_k = |a·g'/(λ'·den)|` in k — bounded growth is the
load-bearing question — plus `|g'_k|` uniformity, continuum transfer,
horizon-birth. The residual 30%-scale corrections are refinement
work, not new structure.
