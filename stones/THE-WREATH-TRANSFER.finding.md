# THE-WREATH-TRANSFER

*verified — 4/4 green (`node THE-WREATH-TRANSFER.probe.js`; ~2 min)*

The transfer system is **assembled and exact**. Every input is finite group
data — no octonion coordinates are consulted after setup:

```
G (192)      mul/inv/word-length tables, gens = the 3 Weyl mats
N = Q8       nucleus = G ∩ h₂⁻¹Gh₂
ports        = 24 right cosets N\G
φ            = h₂-conjugation on N = the e₁ polar flip
n₀ = (1,−1)  module door, central: lateral σ = right-mult by n₀
wiring       = root 2T → 3 level-1 clusters via its Q8-cosets
```

## The recursion

For a cluster `T` (child of `P` via parent's class-`c`, lateral sibling `S`):

```
d_T(g) = min( min_{m∈N} [1 + d_P(φ⁻¹(m)·p_c) + dist_G(m,g)],
              min_{n∈N} [1 + d_S(φ⁻¹(n·q₁·g'⁻¹)·q₁) + dist_G(n·q₁,g)] )

  g' = h₂·q₁·h₂·p_{σ(c)}·p_c⁻¹·h₂⁻¹ ∈ G   — verified coset-1 for all pairs
```

The lateral pair solves a coupled min-plus fixpoint (~10 iterations). Two
structural checks fell out green: **every lateral sandwich γ lies in coset
1 uniformly** (the in/out partition is the same slot), and the **level-1
self-loop lands on γ = n₀ itself** — the module door is the self-entry.

## The frontier, extended

```
model:  1, 4, 13, 31, 66, 163, 395, 873, 2011, 4768, 10942, 24777,
        57304, 132479, 302162, 690017, 1586839, 3635889, 8294664, 18968794
true:   1, 4, 13, 31, 66, 163, 395, 873                     (verbatim ✓)
```

Ratios at the tail: `2.300, 2.291, 2.281, 2.287` — consistent with the
measured λ_L ≈ 2.31 and narrowing it.

## The type dynamics

Distinct depth-profiles per level: `60, 565, 1966, 4149, 6841, 9745,
12756, 15749, 18763, 21772` — the increments stabilize at **~3000/level**:
the transfer system is infinite-state but the state space grows only
*linearly* in tree-level. So λ_L is not the spectral radius of a finite
matrix — but the frontier is computable exactly to arbitrary depth, and a
finite-memory truncation (profiles modulo min-normalization, or the
equilibrium depth-distribution) is the remaining reduction.

## Open

- λ_L as an exact algebraic number — the linear type-growth suggests the
  frontier generating function may still be algebraic via the self-similar
  cone structure, or a finite equilibrium profile may exist.
- Right-side (`R_{h₂}`) wreath → full braid growth.
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383.
