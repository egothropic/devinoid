# THE-EQUILIBRIUM

*verified — 7/7 green (`node THE-EQUILIBRIUM.probe.js`; ~3 min)*

The equilibrium reduction lands: the transfer system is **finite-state**,
and λ_L is **algebraic**.

## The factorization

Cluster profiles factor as `(normalized type, offset)`: a child of parent
`P` via slot `c` has raw profile `off_P + childprof(π_P, c)` — the offset
factors out uniformly (min-plus homogeneity). So the full infinite
dynamics lives on **normalized types × offset increments Δ**.

## The finite attractor

The type dynamics is Markov on normalized profiles. The forward closure
from the level-1 seeds (with the type pool enriched through level 8)
**terminates exactly**:

```
closure: 903 + 11 + 9 + 7 + 5 + 2 + 1 + 2 + 0 = 940 types, 0 open children
```

Every normalized depth-profile that ever occurs lives in a fixed set of
**940 types**. The "70+ types and growing" observation was the transient —
the attractor is finite.

## The determinantal certificate

Each type `t` has 22 children with increments `Δ(t,c) ∈ {2,3,4,5,6}`. The
frontier generating function is

```
F(z) = ⟨H(z), (I − M(z))⁻¹ c₀⟩,     M_{t,t′}(z) = Σ_{c: child=t′} z^{Δ(t,c)}
```

a finite linear system with polynomial entries (Woess-type). The radius
of convergence is `z*` solving `ρ(M(z*)) = 1` — equivalently
`det(I − M(z*)) = 0`, a **finite-degree polynomial equation in z**.
Therefore `z*`, and hence λ_L, is an algebraic number:

```
z* = 0.438796   →   λ_L = 1/z* = 2.278964    (ρ check = 1.0000)
```

Consistent with the measured frontier tail ratios (2.28–2.30) and refining
the shallow-BFS estimate 2.3119 — the earlier figure was transient.

## The certificate picture

```
states        = 940 normalized profile-types
transitions   = type t -> 22 children, increments Δ ∈ {2..6}
frontier GF   = F(z) rational in {I−M(z)} inverse -> algebraic
λ_L           = 1/z*, z* = smallest positive root of det(I−M(z)) = 0
```

The braid's L-side growth rate is now an **exact algebraic object**:
computable to arbitrary precision by Newton iteration on a finite
determinantal equation, its minimal polynomial in principle extractable
from the 940×940 symbolic determinant.

## Open

- Extract the minimal polynomial of z* (symbolic det of 940×940 monomial
  matrix — degree bound large but the PF root is isolated; a sparsity or
  symmetry reduction may collapse it).
- Right-side (`R_{h₂}`) wreath → full braid λ.
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383.
