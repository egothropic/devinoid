# RATIONAL-TREE — e0ᵀSã as a sum over the CF-tree of ℚ∩(0,1] (formal, divergent in-strip); f_ρ ≈ S·1⃗; E' real-analytic

*2026-12-15 — continuation of E-PRIME. The resolvent's orbit-tree reading.*

## The tree-sum (formal)

`(Lg)(z) = Σ_n (z+n)^{-2s} g(1/(z+n))` iterates into walks on the
**continued-fraction tree**: depth-k words `(n₁,…,n_k)` land at
`1/(n₁ + 1/(n₂ + …))` — convergents — reaching **every rational in
(0,1]** in CF-depth order, weighted by the orbit cocycle
`∏ (z_j + n_j)^{-2s}`. Verified: `e0ᵀL²ã` = explicit word-sum
(Δ = 3.8e-2, interpolation level).

```
e0ᵀSã = Σ_{k≥0} Σ_{words of length k} W_word · ã(endpoint)
```

⟹ `tr M' = 1` — the ζ(2s)=0 condition — is *formally* a weighted sum
over the rational tree (both jet channels: `Σ W·(ζ(2s,·+1)−1)` and
`Σ W'·(ζ(2s+1,·+1)−z)`).

**But it diverges in-strip**: at `s = 0.25+5i` the terms grow to 1e12
by k=14 — `ρ(L) > 1` there (λ_max ~ O(10) at these σ). The literal
Neumann/tree sum is valid for `Re s > 1` (where spec(L) contracts and
ζ is zero-free anyway); inside the strip it is a *formal* object
requiring resummation — the resolvent exists (1 ∉ spec L) while the
geometric series fails. The tree is the combinatorial shadow of the
meromorphic continuation.

## The ζ-eigenfunction ≈ resolvent·uniform

`f_ρ = S(t₂ f(0) + t₂' f'(0))` and `t₂ ≈ α·1⃗` (1⃗-dominated) ⟹

```
f_ρ ≈ c·S·1⃗    residual 5.4e-3   (vs 0.95 for c·1⃗ alone)
```

S·1⃗ = Σ_k L^k 1⃗ = 1⃗ + u + Lu + … — the "quasi-invariant density":
uniform seeded, iterated through the orbit. At a ζ-zero the transfer
operator's fixed point is its own resolvent-density — the same shape
as the Gauss density at the entropy seat (where S·1⃗ becomes the true
invariant measure), transplanted to `s = ρ/2`.

## E' properties

- **Real-analytic**: `E'(s̄) = conj E'(s)` exactly — real structure
  constants (real nodes, real cw/d0).
- `|E'|` grows `1e-4 → 0.86` for `σ: −0.1 → 0.7`, arg ~ +0.8 rad below
  σ=0.4, flipping sign across Re s=½ — consistent with
  `E' = E/det(1−L)` acquiring *poles* at the Maass resonances.
  Zero-free in-strip (E-PRIME §B): E' contributes no zeros, only the
  inverse-Selberg pole structure.

## Updated mechanism ledger for `spectral_zeros`

| link | status |
|---|---|
| `det = det(1−L)·det₂` | exact (W-A) |
| `tr M' = 2 + jet·S·(a−ker)` | exact (from `L1⃗=u`, `Lz⃗=v`) |
| `det M' ≈ 0` (rank-1) | measured 1e-6 |
| `ζ(2s)=0 ⟺ tr M'=1` | measured, mechanism = tail-on-ker feedback |
| `f_ρ = S·1⃗` | measured 5e-3 (structural: tail 1⃗-dominated) |
| `e0ᵀSã` = CF-tree sum | formal; divergent in-strip, valid Re s>1 |
| `E'` | real-analytic, zero-free, Selberg-pole growth |
