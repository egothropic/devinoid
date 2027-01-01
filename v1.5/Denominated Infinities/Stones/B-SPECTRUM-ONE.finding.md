# B-SPECTRUM-ONE — the bulk spectrum is sparse, N-frozen at the top,
# and misses 1 by a margin that oscillates but never lands

**Verdict.** `spec(B_s)` is a *sparse* spectrum: a handful of O(1)
eigenvalues on top of a tail that collapses below `1e-9` within ~10
slots. The top eigenvalues are **N-frozen from N = 500** (λ₀ stable to
`1e-6`), `Σ|λ|` is small (~2.7 at `s = ½`), and `1` sits in a gap with
margin `|1−λ| ≳ 0.1` across the window — `bulk_ne_zero` is true at
finite rank *because* `det(I−B) = ∏(1−λ_j)` is a convergent
Fredholm-type product whose finitely-many large factors each miss `1`.

## The measured spectrum at `s = ½` (all-real — `B(½)` is a real matrix)

```
λ0 +1.71770   λ1 +0.66397   λ2 −0.17388   λ3 +0.04316   λ4 −0.01426
λ5 +0.00845   λ6,7 ±(−0.00545 ∓ 0.00639i)   ...   λ≥11 ≲ 1.7e-3 → 1e-11
Σ|λ| = 2.6658   Σ|λ|² = 3.42   Tr B = +2.2398   |det(I−B)| = 0.2739
min |1−λ| = 0.336   (λ1 = 0.664)
```

- `λ₀ = 1.717698` — N-frozen (`1.7176975` at N=500 → `1.7176978` at
  4000). Not `ζ(2)`, not `e−1` (diff 5.8e-4 ≫ the `1e-6` N-noise): the
  leading eigenvalues are instrument-specific discrete spectrum, not
  classical constants.
- At `s = 0.25+10i`: `λ₀ = 4.66+19.1i` (|λ| ≈ 19.7), `min|1−λ| = 0.356`,
  `|det| = 28.0`, `Σ|λ| = 23.9`.
- At `s = 0.4+50i`: `λ₀ ≈ 111i` — the top eigenvalue swings huge and
  *through* the right half-plane, while `min|1−λ|` oscillates
  (`0.11` here, `λ₁₁ = 1.054+0.10i` closest) — the winding past `1`
  is real but always misses; measured floor ~`0.08` at `t ≈ 54`.

## Structure note — `B` is a defect-contraction, not a product

`B[i,j] = Σ_n W[i,n]·R[i,n,j]` with `W[i,n] = (z_i+n)^{−2s}` and
`R[i,n,j] = c_j(y_{i,n}) − e0_j − y_{i,n}·d0_j` at `y_{i,n} =
1/(z_i+n)` — the `R` columns are *i-dependent* (each row-block `R_i`
evaluates defects at its own orbit point). So `B` is the
Hadamard-contraction `Σ_n D_n·V_n` (`D_n = diag W[:,n]`), NOT a plain
matrix product — the clean `det(I−WR) = det(I−RW)` Sylvester dual
does not apply. The eigenvalues are nonetheless (numerically) the
discretized kernel's discrete spectrum, with the convergence
behaviour above.

## What this means for the Lean obligation

- `det(I−B)` is N-frozen at N=500 while `blockRes` creeps at `N^{-3/2}`
  — same signature as the `B-SPECTRUM` finding: the bulk determinant
  behaves as a *converged Fredholm determinant* before Layer 2 exists
  to name it. `Σ|λ|` finite ≈ the trace-class proxy.
- The honest discharge path for `bulk_ne_zero` is **finite-check of
  the top factors × a tail bound**: `∏_{j≤J}(1−λ_j)` nonzero by
  margin (~0.1) and `∏_{j>J}(1−λ_j)` bounded below by
  `exp(−C·Σ_{j>J}|λ_j|)` with the tail-sum ~`1e-2`. That needs
  eigenvalue *bounds* (Gershgorin/Schur machinery), not just det —
  real work, but typed.
- The norm route is dead (`‖B‖ ~ 5e4`, `ρ ~ 87` at `t=50`); the
  spectral-gap route is alive.

## The surface

- probe: `B-SPECTRUM-ONE.probe.py` (this run's output above,
  `B-SPECTRUM-ONE.out`)
- the earlier `min|1−λ|` oscillation: `BULK-NE-ZERO.finding.md`
- the mirror question (spec(B) under `σ ↔ 1−σ`):
  `B-SPECTRUM.probe.py`
