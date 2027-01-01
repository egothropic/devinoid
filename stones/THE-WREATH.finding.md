# THE-WREATH

*probe: `THE-WREATH.probe.js` — 5/5 green. Status: the recursion is
exact and fully algebraic.*

The missing piece of THE-NUCLEUS — the wreath recursion of the
self-similar action, verified verbatim.

## The recursion

Write each element of `G` in port form `g = n·p` (`n ∈ N` the nucleus,
`p` a right-coset representative of `N\G`). Then on the orbit:

```
h₂·(n·p)·v₀  =  φ(n)·h₂·p·v₀        for every n ∈ N, p ∈ G   (8×192 ✓)
```

where `φ = h₂-conjugation` restricted to `N` — **the e₁ polar-flip
automorphism** of `Q8` (order 2: negates the e₂,e₃ axes, fixes ±1 and
the anti-diagonal e₁-line — verified automorphism).

So the h₂-edge of node `(n,p)` in cluster `C` lands at node `φ(n)` of
the *basepoint* `h₂·p·v₀` in the target cluster labeled by the right
coset `Np`:

```
 (cluster C, node n·p)  --h2-->  (cluster T_{Np}, node φ(n))
```

## What the wreath gives

- **Ports are canonical**: each of the 24 right cosets `Np` maps to
  exactly one target cluster — the port-labeling `N\G` is global, not
  local (W2).
- **Entry classes are nucleus-orbits**: the 8 entry-ports of any child
  cluster `T_{Np}` are exactly `{φ(n)·basepoint : n ∈ N}` — the
  N-orbit of its basepoint (W3).
- **Depth recursion closes**: for child `T` of `C` via coset `Np`,

```
d_T(g·bp)  =  1 + min_{m∈N} [ d_C(φ⁻¹(m)·p)  +  dist_G(m, g) ]
```

with `dist_G` the word-metric on `Cay(G)` — verified as an exact
upper bound against true Schreier depths (W5; nodes can be shallower
only via lateral-sibling routes — the one non-tree edge).

## The full picture

The L-orbit Schreier graph is now a completely finite description:

```
states      = G = 192 (the knit group {(a,b)∈2T² : a≡b mod Q8})
ports       = N\G = 24 right cosets
Weyl edges  = left-multiplication by (e₁,e₁),(e₂,e₂),(h,h)  — internal
h₂ edges    = (n,p) ↦ φ(n) in the coset-Np-labeled cluster
section     = φ ∈ Aut(Q8), the e₁ polar-flip
quotient    = 22-branching + parent + lateral-sibling per cluster
```

The frontier growth-rate `λ_L` is the spectral radius of the transfer
system on `(profile : G→ℕ)` — a min-plus dynamical system whose every
coefficient is group-theoretic. The earlier verification (tropical
Bellman reproduces the true frontier `1,4,13,31,66,163,395,873`
through depth 7) is now explained, not just observed.

## Open threads

- Iterate the profile dynamics → measure whether the state space
  closes → spectral radius → **exact algebraic λ_L**
- Lateral-pairing rule: which child-cosets pair (determined by the
  group structure — the one remaining map to algebraicize)
- Full braid: `R_{h₂}` symmetric wreath on the right side
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383.
