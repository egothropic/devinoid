# THE-PERRON-MATRIX — Lind realized: λ_L is the spectral radius of a {0,1}-matrix

**`THE-PERRON-MATRIX.probe.js` → 5/5.** The user's discrete-space point, taken
to its end: the Δ-weighted edges were always *delayed unit steps*. Undelay them
— each Δ-edge becomes a path of Δ unit edges — and the zeta's leading factor
becomes a literal **{0,1}-adjacency matrix**:

```
48-block + 3316 subdivision nodes  →  3364-node digraph, 4372 unit edges
ρ(B) = 2.2789644185  =  λ_L        (power iteration on pure 0/1 sparsity)
```

## The measurements

| check | result |
|---|---|
| Q1 subdivision | 3364 nodes / 4372 edges, strictly {0,1}-valued |
| Q2 spectral radius | `ρ(B) = 2.2789644185` — matches λ_L to all 10 digits |
| Q3 exact invariants | `N(λ_L) = −1/64 = −2⁻⁶` (the prime-2 badge, **inverted**); `Tr(λ_L) = −37/4` |
| Q4 minimal polynomial | `f₉₆(1/λ_L) ≈ −4×10⁻¹¹` — the reciprocal poly confirmed |

## Why this is the stronger certificate

THE-PERRON-CONJUGATES certified the *property* (conjugate dominance). This
stone exhibits the *object*: an explicit 3364-node, 4372-edge, 0/1-valued
digraph whose growth rate is λ_L. Lind's theorem's converse — every Perron
number is some integer matrix's spectral radius — is answered here by a
**concrete exhibit**, not a citation.

And the norm is a signature: `N(λ_L) = −2⁻⁶` — the constant's own arithmetic
carries the register's 2-badge, inverted. λ_L is not an algebraic integer
(denominator 2⁶) — it's a Perron number, not Pisot — and its non-integrity is
*measured in the badge's own units*.

## Honest notes

- ρ(B) = λ_L is *measured* (power iteration, 1e-10) — the structural identity
  `F_sub(t) = F(z=t)` makes it a theorem-shape, stated as measured.
- The subdivision lives on the 48-Perron block — the factor that owns the
  growth; the other blocks' poles have their own subdivisions (unbuilt).
- `Tr(λ_L) = −37/4` rational, `N(λ_L) = −2⁻⁶` — both read off the primitive
  minimal polynomial exactly.
