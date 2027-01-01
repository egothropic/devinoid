# THE-NUCLEUS

*probe: `THE-NUCLEUS.probe.js` — 5/5 green. Status: the port map is
algebraic — the L-orbit is a self-similar structure.*

Completes the algebraicization begun in THE-192-GROUP. The
port-classes — the last non-group-theoretic datum — are cosets of a
**return subgroup**, and that subgroup is h₂-invariant: a *nucleus*.

## The return subgroup

```
N = G ∩ h₂⁻¹ G h₂  =  Q8        (order 8: {1:1, 2:1, 4:6})
```

— the elements of the cluster group whose h₂-conjugate stays inside G.
**Element-for-element** equal to the geometric identity port-class
measured in the orbit. Its pairs: six diagonal `(q,q)` on
`{±1,±e₂,±e₃}` plus two anti-diagonal `(±e₁,∓e₁)` — closed under the
knit product because `(e₂,e₂)·(e₃,e₃) = (e₂e₃, e₃e₂) = (e₁,−e₁)`.

## The port-classes are cosets

The 24 port-classes of a cluster are **exactly the 24 right cosets**
`N\G` — verified as partition equality, not just cardinality. So the
port map is:

```
node g·v₀  --h₂-->  lands in the cluster labeled by right-coset N g
```

i.e. target-cluster(h₂g) ⟷ N g ∈ N\G. `[G:N] = 24` is why every
cluster has 24 target-slots.

## h₂ on N is the binary-i door itself

`h₂ N h₂⁻¹ = N` — N is **h₂-stable**, the *nucleus* of the self-similar
action (the conjugation chain `G ⊃ N ⊇ N ∩ h₂⁻¹Nh₂ ⊇ …` stabilizes at
level 1). And the induced automorphism is an order-2 **polar flip**:

```
h₂-conjugation on N:  ±e₂ ↔ ∓e₂,  ±e3 ↔ ∓e3,
                      fixes ±1 and the anti-diagonal (±e₁,∓e₁)
```

— the π-rotation about the e₁-axis on the quaternion group: fixes one
axis, negates the other two. Exactly the corpus's binary-i / door
pattern `i² = −1`: the exotic generator crosses the two worlds by a
**flip**, and what it preserves is the door-group.

## The architecture, fully algebraic now

```
L-orbit Schreier graph
  = tree of Cay(G) blocks, G = {(a,b)∈2T² : a⁻¹b∈Q8}, |G|=192, knit product
  wired by h₂ through N-cosets, N = G ∩ h₂⁻¹Gh₂ = Q8 (h₂-stable)
  quotient slots = N\G = 24: 1 parent + 1 lateral-sibling + 22 children
  internal walk = right-mult by (e₁,e₁),(e₂,e₂),(h,h) on Cay(G)
  distance matrix = word-metric on G's table (all finite data)
```

This is the **wreath-recursion / return-group** structure of
self-similar group theory (Grigorchuk-type): the exotic generator's
conjugation preserves the nucleus, and the orbit graph is a
tree-of-blocks with port map `N\G`. The transfer matrix can now be
written entirely inside `⟨G, h₂⟩`'s combinatorics.

## Open threads

- The wreath recursion in full: for each generator s, the map
  `(port, g) → s·(port, g)` on `N\G × G` — the last step before the
  spectral-radius computation
- `λ_L` from the algebraic transfer matrix (all inputs now
  group-theoretic)
- Full-braid: second exotic leg `R_{h₂}` — symmetric return subgroup?
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383.
