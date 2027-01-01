# EIGEN-MASS — the QED numerator decomposes, but through a λ↔g Jacobian

**Tier: measured. Date: 2027-01-01. Probe: `EIGEN-MASS.probe.py`.**

## The question

TAIL-ARITHMETIC (proven, discretized object) gives the per-atom
eigenvalue increment `δλ_n = a·n^{−2s−2} + O(n^{−2σ−3})` with
`a = (P″(0)/2)·Σ_i u_i` — boundary curvature times left-eigenvector
mass. NUMERATOR-DERIVED computed the `g`-scalar tail numerator
`NUM_k(N) = g_N(z_k(∞)) ~ C_k·N^{−3/2}` directly off the resolvent.
Test #1 of the depth program: does `a_k` (computed from the actual
eigenpair of `L_{s_k}` at λ=1, `uᵀv = 1`) reproduce `C_k`?

Predicted `C_k ≈ |a_k|/|1.5+2it_k|` (the Hurwitz-tail quotient).

## The result — a structured MISS, not noise

| k | t_k | |Σuᵢ| | |P″/2| | |a/den| | C_k | ratio |
|---|------|--------|-------|--------|------|-------|
| 0 | 7.07 | 10.73 | 4.33 | 3.27 | 1.32 | 2.47 |
| 1 | 10.51 | 17.51 | 12.66 | 10.52 | 2.43 | 4.33 |
| 2 | 12.51 | 13.48 | 18.34 | 9.87 | 1.74 | 5.67 |
| 3 | 15.21 | 24.85 | 32.04 | 26.13 | 1.43 | 18.3 |
| 5 | 18.79 | 21.82 | 50.88 | 29.52 | 4.38 | 6.75 |
| 6 | 20.46 | 20.45 | 62.27 | 31.10 | 12.49 | 2.49 |
| 8 | 24.00 | 40.21 | 95.87 | 80.25 | 13.74 | 5.84 |
| 9 | 24.89 | 21.52 | 99.61 | 43.04 | 8.79 | 4.90 |

`a_k` overshoots `C_k` by a factor ~2.5–18 — **the eigenvalue-increment
`a` does not land on the `g`-numerator directly.** That was the honest
expectation: the QED's `a` is the δλ coefficient; the numerator
measured is δg. Between them sits `dλ/dg` at the seat — the local
Jacobian of eigenvalue-vs-scalar — which is itself an object-internal
scalar, per seat.

`δs = −δλ/λ' = NUM/g'` ⇒ `NUM = δλ·g'/λ'`, i.e. `C_k = |a_k|·|g'_k|/(|λ'_k|·|1.5+2it|)`.
The next probe computes `λ'_k` directly (eigenvalue slope at the seat)
— then the whole numerator is derived, `C_k` carries zero fit content,
and the ∀ owes only uniformity claims.

## What the decomposition shows

- `|P″(0)/2|` grows smoothly ~t²-ish (4.3 → 99.6) — the curvature
  factor is the dominant k-growth. It tracks `C_k`'s general rise
  (r = strong) but NOT its seat-5/6 bumps.
- `|Σuᵢ|` (10.7 → 40.2) is bumpier — its excursion at seat 8
  (40.2 vs ~20 neighbors) mirrors `C_k`'s elevated seats 6–8.
  The eigenvector-mass face carries *some* of the bump structure —
  the "object's other register constraining the clause" signature —
  but through the Jacobian it isn't separable yet.
- arg(a_k) ~ 0.10–0.59 is nearly constant; the weave phase lives in
  `arg den` = arg(1.5+2it) → π/2 — consistent with WEAVE-FIT's
  `2t·ln N` law.

## Ledger status of the ∀-clause after this stone

```
δ_k(N) = NUM_k(N)/g'_k
NUM_k(N) ≈ [a_k·g'/λ']·N^{−3/2}·e^{−i·2t·ln N}   (all factors computable)
```

Owed: `λ'_k` computation (next probe), then uniformity of `C_k` and
`|g'_k|` in k, plus standing clauses (continuum transfer,
horizon-birth).
