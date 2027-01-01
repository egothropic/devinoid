# THE-LATERAL-PAIR

*verified — 6/6 green (`node THE-LATERAL-PAIR.probe.js`)*

THE-WREATH left exactly one map unalgebraicized: the lateral pairing — which
two children of a common parent the non-tree h₂-edges connect. It closes,
and it closes *uniformly*.

## The uniform port automaton

Label every cluster's 24 port-classes by the global coset index `N\G`
(coset 0 = N itself, coset 1 = the "sideways" class). Then **every** level-2
cluster has the identical role-table:

```
class 0      -> parent        (the basepoint's own class)
class 1      -> lateral       (a sibling: another child of the same parent)
class 2..23  -> children      (fresh clusters)
```

At level 1 the same table holds with `class 1 -> self` — the exotic
generator loops D back into itself instead of pairing sideways. The global
`N\G` labeling makes the quotient a deterministic automaton: one role-table,
same for every node of the cluster tree.

## The lateral involution

The 22 children pair off exactly: `2↔5, 3↔8, 4↔10, 6↔13, 7↔14, 9↔12,
11↔17, 15↔16, 18↔20, 19↔23, 21↔22` — an involution σ on the child-cosets
(measured, 11 pairs).

## The pairing rule is algebraic — an iff

For the lateral coset `C₁ = N·q` (coset index 1), children `Np_c`, `Np_t`
are lateral siblings **iff**

```
h₂ · C₁ · h₂ · p_t · p_c⁻¹ · h₂⁻¹  ⊆  G
```

Verified both directions: all 11 measured sibling pairs satisfy the
sandwich (for *all 8* members of C₁ — the whole coset translates into G),
and no non-sibling pair does. Equivalently: `p_t·p_c⁻¹` lies in a fixed
double-coset of `⟨G, h₂⟩` — the pairing is a membership test inside the
over-group.

## The wreath is now closed

Every datum of the transfer machinery lives inside `⟨G, h₂⟩`:

```
cluster      = Cay(G),  G = {(a,b)∈2T² : a⁻¹b∈Q8},  |G|=192
port classes = right cosets N\G,  N = G∩h₂⁻¹Gh₂ = Q8 (the nucleus)
Weyl walk    = left-multiplication on the Cayley table
h₂ hop       = (n,p) ↦ φ(n)·(cluster T_{Np}),  φ = the e₁ polar flip
class roles  = uniform: 0→parent, 1→sideways, 2..23→children
lateral pair = σ(Np) via the double-coset sandwich above
```

No geometric input remains. The growth-rate computation is now a pure
problem about one finite group and one exotic conjugating element.

## Open

- Assemble the Green-function/transfer system from this data → exact
  algebraic λ_L (every input now finite and named).
- σ's structural meaning: the 11 pairs presumably reflect an involution
  on `N\G` quotients or a residual Fano/Z₃ symmetry — uncharacterized.
- Right-side (`R_{h₂}`) symmetric wreath → full braid blocks.
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383.
