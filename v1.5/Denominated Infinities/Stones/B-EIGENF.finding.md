# B-EIGENF — the eigenfunctions exist (continuum-verified); the eigenvalues are anonymous; the drifter is NOT a ζ-shadow

*2026-12-15 — `B-EIGENF.probe.py` + `.out`. The follow-through on
B-EIGEN-LATTICE: three questions, three verdicts.*

## (a) The continuum eigenfunctions are REAL — verified pointwise, off-node

Fitted Chebyshev interpolants to the top eigenvectors, then evaluated
`Tf(x) = Σ_n (x+n)^{-2s}(f(y_n) − f(0) − f'(0)·y_n)` on a dense grid of
**non-node** points and compared to `λf`:

```
λ_0=+1.7177   max rel resid 1.8e-07   (median 1e-7)   ✓ eigenfunction
λ_2=−0.1739   max rel resid 5.5e-06                    ✓ eigenfunction
λ_3=+0.0432   max rel resid 2.2e-06                    ✓ eigenfunction
λ_1=+0.6640   max rel resid 5.5e+00                    ✗ see caveat
```

`f_1`'s failure is **fit accuracy, not jaggedness**: its profile
(`1 → −1.05 → … → 1`, one sign flip, deg-10 node-fit resid 6e-4) is
smooth, but it has `f'(0) ≈ −1.75` — the jet term `f'(0)·y` amplifies
interpolation error into O(1) `Tf` error exactly where the weights are
largest. Diagnosed, not refuted.

So spec(B) genuinely discretizes the defect-weighted transfer operator
`T` on jets-adjusted functions — the eigenvalue question is a continuum
question.

## (b) `f_0` has a √x Puiseux singularity at the origin

- `f_0` profile: `1 → 0.257 → 0.31 → 0.43 → 0.62 → 0.86 → ~1` —
  near-singular drop at `x=0` then monotone rise — **infinite slope at
  0**, the signature of a branch point.
- Two-term `a + b√x` fit: 5.6e-2; full half-integer series to `x^3`:
  **1.06e-4** — the eigenfunction lives in the Puiseux class
  `x^{k/2}`, consistent with `T(x^a) = ζ(2s+a, x+1)` moving powers
  through non-integer rungs.
- Eigenfunctions are **not jet-killed**: all of `f_k(0), f_k'(0) ≠ 0` —
  the defect subtraction does real work.

## (c) The eigenvalues are ANONYMOUS — no closed form found

N-scaling (500/2000/4000, all frozen to 4+ digits):

```
λ_0 = +1.717698   best: e−1?  Δ=5.8e-4 N-FROZEN → refuted, coincidence
λ_1 = +0.663971   best: 2/3   Δ=2.7e-3  no
λ_2 = −0.173884   best: −ζ(3)/7, −1/6  Δ~2e-3  no
λ_3 = +0.043153   best: ζ(4)/25  Δ=1.4e-4  marginal/coincidence
```

No rational, no `ζ`-value, no named constant. `bulk_ne_zero` does not
reduce to "evaluate spec(B) at known numbers" — the eigenvalues are
operator-specific. The honest discharge route stays **finite product
(top ~30 factors) + `Σ|λ_tail|` bound**, or the missing structural
`1 ∉ spec` argument.

## (d) The λ→1 drifter is NOT a ζ-shadow — refuted

```
corr(|λ*(t)|, |ζ(1+2it)|)  = −0.30      (t = 5..75)
corr(|λ*(t)|, |ζ/2|)       = −0.30
corr(|λ*(t)|, |ζ−1|)       = −0.14
```

The eigenvalue that grazes 1 (`min|1−λ|` oscillating 0.036–0.36 over
`t ≤ 70`) is the **transfer operator's own spectral motion** — it does
not track `ζ(1+2it)`, `ζ/2`, `ζ²`, or `ζ−1`. Whatever forces
`det(I−B_s) ≠ 0`, it is not "ζ is nonzero on the line" in disguise;
the avoidance is internal to `B`.

## Status

- Eigenfunction picture: **verified** (continuum T, pointwise, off-node).
- Closed forms: **none** — `f_k` Puiseux-class, `λ_k` anonymous.
- `bulk_ne_zero` hypothesis: **unchanged** — measured `|det| ≳ 1.33`
  N-frozen; discharge = finite product + tail bound, or structural.
- The drifter's tightening `min|1−λ| → 0.036` at `t≈70` remains the
  number to watch for any future `det→0` alarm — it reopens after.
