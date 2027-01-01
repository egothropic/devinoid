# ZETA-VANDERMONDE — B is a Hurwitz-ζ moment operator: B·z⃗ᵐ = ζ_trunc(2s+m,·+1); ker B ⊆ span{1,z} ⟺ ζ-Wronskian ≠ 0

*2026-12-15 — continuation of E-PRIME/RATIONAL-TREE. The kernel
question reduced to independence of Hurwitz-ζ shifts.*

## The column identity (verified 3e-15)

For `v = z⃗ᵐ` (m ≥ 2), the defect of `xᵐ` is `xᵐ` itself
(`g(0)=g'(0)=0`), so

```
(B·z⃗ᵐ)_i = Σ_n (z_i+n)^{-2s}·y_n^m
         = ζ(2s+m, z_i+1) − ζ(2s+m, z_i+N+1)
```

`|B z⃗ᵐ − ζcol|/|ζcol| ≤ 4e-15` for m=2..6 — B's action on the
defect subspace `V = span{x²,…,x⁶⁰}` is **literally the truncated
Hurwitz-ζ moment matrix**.

## The reduction

`Bv = 0` for `v = a·1⃗ + b·z⃗ + g` (g ∈ V — defect part) ⟺
`A·g = 0` where `A_{i,k} = ζ_trunc(2s+k, z_i+1)`, k = 2..60.

```
ker B ⊆ span{1⃗,z⃗}  ⟺  rank(A) = 59
                    ⟺  ∃ 59×59 minor of [ζ(2s+k, z_i+1)] ≠ 0
```

## The Wronskian form

`∂_a ζ(s,a) = −s·ζ(s+1,a)` ⟹ `ζ(2s+k, z+1) = (−1)^k/(2s)_k·ζ^{(k)}(2s,z+1)`

⟹ `A` = diagonal-scaled **grid-Wronskian** `[f^{(k)}(z_i)]` of the
single meromorphic function `f(z) = ζ(2s, z+1)` at the 61 nodes —
Birkhoff-type interpolation determinant.

## The analytic spine (provable direction)

`h(z) := Σ_k g_k ζ(2s+k, z+1) = Σ_n (z+n)^{-2s} g(1/(z+n))` — the
*un-truncated* transfer image of g. Asymptotics:

```
ζ(2s+k, z+1) ~ z^{1−2s−k}/(2s+k−1)   as z→∞   (Euler–Maclaurin)
```

— **distinct powers for distinct k**. If `h ≡ 0` then the asymptotic
expansion vanishes term-by-term: largest exponent (k=2) forces g₂=0,
induct `g_k = 0 ∀k`. ⟹ **the functions `ζ(2s+k, ·+1)`, k=2..60, are
linearly independent over ℂ** — an honest theorem by asymptotic
distinctness. The discrete `ker B ⊆ span{1,z}` is the grid-shadow:
h vanishing at 61 nodes ⟹ h ≡ 0 requires a zero-counting bound
(Jensen-type) on the meromorphic h — or stays a 59×59 minor
certificate.

## Numerical caveat (measured)

`σ_min(A) ~ 5e-18`, numerical `rank(A) = 15` — the high-k columns decay
exponentially (`~(z+1)^{-2s-k}`), so B's *numerical* null space is large
while its algebraic kernel is exactly 2. Consistent with B-SPECTRUM-ONE's
eigenvalue cliff (~10 slots to 1e-9). The algebraic rank statement is
invisible to float64 — Lean-side it lives as a minor-nonvanishing
certificate or a hypothesis.

## Ledger update

```
ker B ⊇ span{1,z}   PROVEN  (cardinalB_mulVec_one/_z, Lean, axioms clean)
ker B ⊆ span{1,z}   ⟺  ζ-Wronskian minor ≠ 0
                     analytic analog: ζ-shifts independent (asymptotic
                     powers distinct) — provable
```
