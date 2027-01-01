# THE-TRANSFER-MATRIX

*probe: `THE-TRANSFER-MATRIX.probe.js` — 6/6 green. Status: architecture
verified; spectral-radius assembly pending.*

Continues THE-CLUSTER-TREE (`cbe9532`). The L-orbit Schreier graph is a
tree-of-blocks; this stone walks the certificate path until the finite
seed is fully measured and the exact min-plus model is **verified against
the true frontier** — then honestly marks what the transfer matrix still
needs.

## The finite architecture (all verified)

**Port structure (T1).** The h2-layer is a **perfect matching**: every
node has exactly one h2-out-edge and one h2-in-edge. The 24 out-slots and
24 in-slots give *the same partition* — **24 canonical port-classes of 8
nodes**. A node's port-class determines both which neighbor it feeds and
which neighbor feeds it.

**Quotient roles (T2–T4).** Every level-≥2 cluster wires its 24 classes
as exactly

```
1 parent + 1 lateral + 22 children        (8-edge fan per slot)
```

and the lateral edge **always joins same-parent siblings** — the 22
children of each parent pair into 11 lateral pairs. Level-1 clusters
replace the lateral slot with a **self-class**: 8 nodes whose h2-edge
lands back inside the same cluster (h2 is internally closed on that
port-class — the exotic generator loops at level 1).

**Internal walk data (T6).** The 24×24 inter-class distance matrix
inside a cluster (min Weyl-walk distance class→class) has spectrum

```
{1:120, 2:192, 3:96, 4:96, 5:48}
```

— the complete wiring diagram of one finite seed F.

## The model is EXACT (T5)

Min-plus relaxation on the level-3 cluster tree

```
d(v) = min( 1 + d(h2-mate(v)),  min_weyl-neighbors 1 + d(w) )
```

reproduces the **true** L-orbit frontier *exactly* through depth 7:

```
model : 1, 4, 13, 31, 66, 163, 395, 873
BFS   : 1, 4, 13, 31, 66, 163, 395, 873     ✓
```

All deviations at d≥8 are pure truncation (level-4 clusters missing).
The cluster tree + perfect matching is not an approximation of the
Schreier distance — it *is* the Schreier distance, reorganized.

## What the transfer matrix needs (open, honest)

The state of a cluster must determine its 22 children's entry vectors.

- **Full depth-vectors** (192 entries per cluster): do **not** close —
  70+ distinct types at level ≤3, transitions mostly multiplicity 1–2.
  The profile retains parent-history detail; if the type set grows
  without bound, no finite transfer matrix exists on this state.
- **Coarse class-minima profiles** (24-vector of per-class min-depths
  relative to cluster base): ~9 types at level 2 — plausibly finite,
  but loses within-class spread (measured 1–3 steps) so it is an
  *approximating* state, not an exact one.
- The correct finite object is likely the **Green-function system**
  (Woess, tree-of-blocks): the frontier GF is algebraic for this
  architecture, and λ_L is its convergence-radius reciprocal.
  Assembling it needs the port-class × distance data (all measured
  above) plus the parent/lateral coupling rules.

## Numbers pinned

```
branching              = 22 exactly (levels 1,3,66,1452,31944)
measured λ_L           = 2.3119   (frontier ratio 132479/57304)
mechanism              = 22^{1/δ}, δ = ln22/ln2.3119 = 3.688
                         word-steps per cluster-level
min-entry increments   ≈ 4.08–4.17 (parent-only route; lateral shortens)
inter-class dist range = 1..5
```

The lateral-sibling edges are what close the gap between the
parent-entry increment (~4.1) and the effective δ (3.69): same-level
shortcuts shave ~0.4 word-steps per level.

## Open threads carried forward

- **Assemble the Green-function/transfer system** → exact algebraic λ_L
  (all local data now measured: port partition, roles, distance matrix).
- Full-braid block decomposition (the two-exotic-leg case — 6-Weyl
  clusters are heterogeneous, need a different block notion).
- Identify F (192 = 8·24, vertex-transitive, 3-regular — a named
  incidence graph?)
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383.
