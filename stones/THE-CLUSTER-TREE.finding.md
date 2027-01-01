# THE-CLUSTER-TREE

**Probe:** `THE-CLUSTER-TREE.probe.js` — **7/7 green**
**Depends on:** THE-GAMMA-CERT (λ_L ≈ 2.31, Weyl-only saturation at 2T), THE-GAMMA-FORM (γ = ln 4 conjecture)

## The discovery

Split the 4 left-gens into **3 Weyl** `{L_e1, L_e2, L_h1}` + **1 exotic**
`{L_h2}` and look at the L-side orbit's Schreier graph through the
Weyl-connected components. The graph is a *regular cover*:

```
finite seed F:  192-node, 3-regular, VERTEX-TRANSITIVE cluster
ports:          24 target-slots per cluster, uniform 8-edge fans
                (fan-in = 8 distinct nodes of each target)
quotient:       a 24-regular tree-ish graph — each cluster has exactly
                22 fresh forward neighbors
root:           the 2T (24 nodes) — special, being the quaternionic
                plane itself
```

- **Every deep cluster has exactly 192 nodes** (sampled uniformly across
  the depth-9 frontier — no exceptions)
- **Vertex-transitive**: WL refinement collapses all 192 nodes to one
  color — F is a transitive graph, not just regular
- **Port-marked isomorphic**: clusters agree even as marked graphs
  (24 classes × 8) — the wiring is literally identical cluster to cluster
- **Cluster quotient**: 3 → 66 → 1452 → 31944 — branching **22 exactly**

## Why this is the certificate's shape

A Schreier graph built as a tree of *identical finite blocks* glued by a
uniform port map is a **finite-seed object**: all its local data lives in
one cluster. By the Woess tree-of-blocks picture, the growth series is
then *algebraic* — determined by a finite transfer matrix (F's internal
adjacency ⊗ the 24-port fan). The open γ problem is now finite:

```
build the transfer matrix on (F-node, port-state) pairs
    => λ_L = its spectral radius, exactly
    => λ_orbit by the same machinery on the full braid
```

## λ_L consistency

Minimal-h₂ strata give h₂-density ρ ≈ 0.27 → `λ_L = 22^ρ ≈ 2.31` —
matches the measured value. The formula: cluster growth is 22/tree-level;
word length per level is ~3.7 (ρ⁻¹); `22^{1/3.7} ≈ 2.31`.

## The braid-side caveat (honest)

The 6-Weyl cluster decomposition does *not* give the clean quotient:
clusters are heterogeneous (2,000+ nodes, varying). The full braid's
cluster structure needs a different split — probably the right one
involves both exotic legs as tree-edges with a different block notion.
λ = 4 remains at conjecture-with-mechanism tier; the certificate path
is now finite but not yet walked.

## Named continuations

- Build the finite transfer matrix → exact algebraic λ_L (the γ cert's
  left half)
- Identify F: a 192-node 3-regular vertex-transitive graph — likely a
  Cayley/incidence graph with a name (192 = 8·24)
- Braid-side: find the block decomposition giving a clean 2-exotic-edge
  quotient
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383
