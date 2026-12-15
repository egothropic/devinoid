# THE-GRID-BLOCK — the super-block is a 12×12×16 grid

**Tier: verified (cell census exact on all 5 complete blocks; grid
stability verified)** · extends `THE-SUPER-BLOCK`

## The grid

A complete super-block contains, exactly:

```
12 L-clusters (192 nodes each)  ×  12 R-clusters (192 nodes each)
144 cells = (L-cluster ∩ R-cluster) — every cell exactly 16 nodes
2304 = 12 × 12 × 16    — the 16-core is G_L ∩ G_R
```

Each node carries a double address `(row, column, core-element)`:

- **L-Weyl edges move within the row** — verified: all 144
  `(i,j)→(i,j')` transitions of each of the 3 L-gens preserve the row
  index (they move columns inside the fixed L-cluster = Cay(G_L))
- **R-Weyl edges move within the column** — verified: all 3 R-gens
  preserve the column index (move rows inside the fixed R-cluster =
  Cay(G_R))

The super-block's 6-Weyl Cayley graph is a **grid product**: an
L-cluster per row (Cay(G_L)), an R-cluster per column (Cay(G_R)),
cells glued on the shared 16-core.

## The quotient is a near-tree

Depth census on all five complete blocks (minD = 2,2,3,3,3):

```
exotic targets per block:  below: 1–4   same-level: 1–3
                           above: ~160–255 per direction
```

A ~490-forward-branching near-tree with a thin back/lateral shell —
qualitatively the L-side architecture (parent + lateral + children)
at 20× the density.

## The messy datum: exotic fibers are non-uniform

The port fibers on a super-block are **not** cosets:

```
return-fiber |{h∈H : L_{h2}·h·p ∈ H·L_{h2}·p}| = 96
   order sig {1:1, 2:7, 3:8, 4:24, 6:8, 12:48} — NOT a subgroup
   other fibers: 96, 192, … heterogeneous, not translates
```

So the exotic port map on super-blocks is a heterogeneous level-set
structure — the clean "cosets of a nucleus" from the single-side
wreaths does NOT lift to the double wreath. (Each *row* still carries
the L-side's clean 24-coset structure internally — the heterogeneity
is in which rows' ports land in the same target super-block.)

## Mechanism estimate

```
λ_braid ~ B^(1/δ):   490^(1/4.5) ≈ 3.96  — matches measured 3.91–3.96
```

frontier ratios through d10: `3.76, 3.84, 3.96, 3.91` — oscillating
at 4. The near-tree quotient gives the mechanism (each super-block
level adds ~490 forward blocks; the mean word-length per block-level
δ ≈ 4.5: one exotic hop + ~3.5 intra-block repositioning steps).

## What remains for the certificate

- Profile dynamics on the 2304-block: the DIST table is 5.3M entries
  and each level spawns ~500 children — the raw type attractor is
  likely far bigger than the L-side's 940. May need a coarsened type
  (e.g., profile modulo the grid's automorphisms — the row/column
  symmetry could lump 2304 → much less).
- The heterogeneous fibers mean the transfer matrix needs the actual
  fiber list per port — measurable but heavy.
- If λ_braid lands exactly on 4: hunt a structural reason (e.g., the
  near-tree's branching × cost balance giving an integer); if it
  converges to e.g. 3.998…, the certificate is an attractor the same
  way λ_L's was.
