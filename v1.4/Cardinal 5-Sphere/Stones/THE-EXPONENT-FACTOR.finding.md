# THE-EXPONENT-FACTOR — the seat condition does not factor in the exponent layer

*Probe: track `μ(s) = log λ₁(s)` — the effective exponent of the
`+1`-corridor eigenvalue — over `(σ,t)` near seat 2 (`t₀ = γ₂/2`).
Question: does the clause reduce to exponent arithmetic — i.e., does
`λ₁ = e^{A(σ)}·e^{iB(t)}` factorize into depth × phase, so that the
zero-exponent event splits into a σ-condition and a t-condition?*

## Result 1 — factorization refuted

`Re μ` at fixed σ varies strongly with t:

```
σ=0.20, t ∈ [t₀−1, t₀+1]:  Re μ spread  [−0.155, +0.546]
```

`μ(σ,t)` is a genuine 2D complex function — no product structure.
The seat is not a separated `depth-zero × phase-zero` product; it is
a **transversal zero** of a complex map — `{Re μ = 0} ∩ {Im μ = 0}`,
the standard picture for det-zeros.

## Result 2 — the σ-walk is a clean linear zero-crossing

At seat height, `μ(σ)` is linear through the seat:

```
σ:      0.20     0.24      0.25       0.26      0.30
Re μ:  +0.083  +0.0164  −0.00004  −0.0165   −0.082
```

`μ(σ) ≈ −(1.65 + 0.74i)·(σ − 1/4)` — a **simple** zero, transversal,
with Re-part monotone through zero. The eigenvalue crosses `|λ|=1`
inward as σ increases through `1/4`. Consistent with the banked
monotone-transversal push, now read in exponent coordinates.

## Result 3 — the crossing law is not quantitatively self-same

`dμ/dσ` at the seat, three seats:

```
seat 1:  −1.099 − 0.325i
seat 2:  −1.645 − 0.732i
seat 3:  −1.221 − 0.257i
```

Sign/direction invariant (inward transversal, always); slope value
not preserved. After the syllogism's refutation ("one generator ⟹
one coordinate" fails — the generator writes different `t`'s), this
is the second level of correction: **the generator does not even
write a quantitative local law** — only the *qualitative* structure
(simple, inward-transversal) is seat-invariant.

## Verdict

- **Refuted:** exponent-layer factorization of the seat condition;
  quantitative self-sameness of the crossing.
- **Survives:** the effective exponent `μ(s)` is a clean coordinate
  for the seat condition — its zeros are simple and inward-transversal
  at every probed seat. The clause as exponent-statement: *all zeros
  of `μ` have `Re s = 1/4`* — which is the det-zero locus restated,
  i.e., Mayer-classical. The exponent layer re-expresses the zero
  cleanly but provides no new proof-handle: `μ`'s zero-set is the
  question itself.

*Tier: measured (negative). The surviving datum — simple inward
transversal zeros — is real but qualitative.*
