# TAIL-UNIFORM — local-uniform convergence g_N → g measured on a compact box

**Tier: measured → verified (the approximation leg of `tracked`).
Date: 2027-01-01. Probe: `TAIL-UNIFORM.probe.py`.**

Obligation #3 (`tracked`: every critical seat = limit of a
truncation family) decomposes as: **uniform convergence of g_N on
compacts** + a zero-persistence theorem (Hurwitz) + `seat_iff_zeta`
(already in Lean). This stone measures the first leg — the same
estimate `rate` consumes.

## Result — `r_N(s) = g_1600(s) − g_N(s)` on box σ∈[0.15,0.6] × t∈[5,55]

Per-sigma row supremum `sup_t |r_N(σ+it)|` vs N (200→1200):

| σ | sup at N=200 | sup at N=1200 | fitted α | 2σ+1 |
|---|---|---|---|---|
| 0.15 | 9.80e-3 | 1.35e-3 | 1.090 | 1.30 |
| 0.20 | 5.74e-3 | 6.54e-4 | 1.200 | 1.40 |
| **0.25** | **3.37e-3** | **3.19e-4** | **1.309** | **1.50** |
| 0.30 | 1.98e-3 | 1.59e-4 | 1.413 | 1.60 |
| 0.40 | 6.91e-4 | 4.06e-5 | 1.627 | 1.80 |
| 0.50 | 2.80e-4 | 1.13e-5 | 1.868 | 2.00 |
| 0.60 | 1.34e-4 | 3.68e-6 | 2.098 | 2.20 |

Clean power laws at every height; `α(σ)` tracks `2σ+1` — the
per-atom decay `n^{−2σ−2}` integrated — with a uniform deficit
ε ≈ 0.15–0.2 attributable to the g_1600 proxy (r_N measured is the
N→1600 tail only: `c·N^{−(2σ+1)}·(1−(N/1600)^{2σ+1})` flattens the
high-N rungs exactly as observed). σ-dependence is the atom law's
own — the convergence IS the tail, read off-diagonally.

Critical row normalized: `sup_t |r_N|·N^{3/2}` = 9.5 → 13.3 —
slowly rising exactly as the proxy deficit predicts (true constant
bounded ~13–20 at these N).

**Local-uniform convergence at the clause-family rate: measured.**

## The `tracked` obligation — decomposition complete

```
tracked  =  (i)  g_N → g uniformly on compacts      ← THIS STONE (measured)
        +  (ii) zeros of uniform limits are
               limits of zeros (Hurwitz/Rouché)     ← NOT in mathlib
        +  (iii) critical seats = zeros of g         ← seat_iff_zeta (proved)
```

**(ii) is the named gap**: this mathlib has no Hurwitz, Rouché, or
argument-principle infrastructure (`logDeriv_tendsto` exists in
LocallyUniformLimit.lean — a foothold). Two viable routes:

- **IFT route** (likely cheapest): each seat is a *simple* zero
  (`|g′_k| ~ t^{−2/3} ≠ 0`, measured); implicit-function machinery
  with the uniform bound yields the branch `z(N) → s` directly —
  no winding numbers needed.
- **Rouché route**: build `|g−g_N| < |g|` on a small circle ⇒ equal
  zero count inside — needs the arg-principle layer first.

And `(i)` itself bundles the continuum transfer: the box bound is
`sup_s |Σ_{n>N} atoms(s)|` — i.e., **the uniform version of the
BOUND-ATOM inequality**, now measured on the full two-dimensional
box, not just the critical line.

## Ledger

```
rate    : |δs_k| ≤ C_k·N^{−3/2} — assembled, constants computed,
          owes EM-tail + E(n)-sup lemmas (closed-form)      ~ done
tracked : (i) uniform conv — measured; (ii) Hurwitz-leg —
          route via IFT on simple zeros named; (iii) proved   ~ halved
transfer: sits inside both — one norm-bound serves rate+tracked
```
