# THE-192-GROUP

*probe: `THE-192-GROUP.probe.js` — 6/6 green. Status: F identified.*

Resolves the open question from THE-TRANSFER-MATRIX: the 192-node
vertex-transitive cluster F is the **Cayley graph of an order-192 group**,
and the group is "(door, door) braided by the shared Z3".

## The group

```
G = { (a,b) in 2T x 2T : a^{-1} b in Q8 }          (192 elements)

multiplication (the knit product):
  (a,b) . (c,d) = (a c, d b)       — second component reverses
generators: (e1,e1), (e2,e2), (h0123,h0123)
```

Every element of `⟨L_e1, L_e2, L_h0123⟩` is block-diagonal on the
Cayley–Dickson split `𝕆 = ℍ ⊕ ℍ·e₄`: `(L_a | ℍ) ⊕ (R_b | ℍe₄)` — a
**left** quaternionic unit on the algebra world and a **right** unit on
the module world. Left products compose forward, right products
compose backward, so matrix multiplication becomes the *knit* product
on pairs — which is exactly why the octonion `L`-maps don't close into
2T but into this index-3 subgroup of 2T×2T.

- `|G| = 192`, order-signature `{1:1, 2:3, 3:32, 4:60, 6:96}`, center `Z4`
- **Sylow-2 = Q8 × Q8** (verified: unique order-64 subgroup, 3
  involutions, 60 order-4, splits as two elementwise-commuting
  quaternion groups) — the two worlds' door-groups, verbatim
- Quotient `G/(Q8×Q8) = Z3` — the tetrahedral tint of `h0123`
- `G` = index-3 subgroup of `2T × 2T`: the pairs locked to the
  *same* `Q8`-coset of `2T/Q8 ≅ Z3`

## F identified

The action of `G` on a generic point is **free** (orbit = 192 points,
group = 192 elements) ⇒ every deep cluster of the L-orbit tree is
**literally** `Cay(G, {(e1,e1),(e2,e2),(h,h)})`. The cluster tree is
a tree of copies of *one named group's* Cayley graph.

## The port-classes (partial)

The identity's port-class `H` is a **knit-Q8**: six diagonal elements
`(q,q)` plus the e1-line flipped anti-diagonal `(±e1, ∓e1)` — closed
under knit since `(e2,e2)·(e3,e3) = (e2e3, e3e2) = (e1,−e1)`. Its
`a`-set and `b`-set each exhaust Q8 — every port-class is a
"Q8-transversal". But the 24-class partition is *not* the left or
right coset partition of any measured subgroup — the classes are
cut by the exotic `h₂` geometry, not by a subgroup. The exact
algebraic description of the port-classes in `G` is the remaining
piece for a purely group-theoretic transfer matrix.

## Why this matters for the certificate

The transfer-matrix machinery now lives inside **one finite group**:
the Weyl-walk inside F = right-multiplication by the three generators
on `Cay(G)`; the inter-class distance matrix = word-metric data on G's
Cayley table; the h₂-fans connect clusters through port-classes that
are subsets of G. The whole L-orbit Schreier graph becomes: *the free
semigroup on h₂-words × Cay(G)*, with the port map the only
non-group-theoretic datum.

## Open threads

- Algebraic description of the port-classes in G (they are
  Q8-transversals; are they `H`-double-cosets under a second subgroup?
  or the level sets of a `G → 24` "direction" function?)
- Assemble the transfer matrix / Green function on `G`'s data →
  exact algebraic `λ_L`
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383.
