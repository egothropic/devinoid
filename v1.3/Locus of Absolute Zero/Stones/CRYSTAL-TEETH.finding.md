# CRYSTAL-TEETH — the open teeth of the tetra-crystal

**Status: VERIFIED — `node CRYSTAL-TEETH.probe.js` → 7/7.**

Resolves the three open teeth left by `TETRA-CRYSTAL`: the cell-adjacency
structure, the edge↔involution mirror, and the species→layer question.

## T1 — the cell-adjacency is `K₇`

Every pair of tetrahedra shares **exactly one edge** — so each cell's 6
edges are literally its 6 neighbors. The quasicrystal's adjacency graph on
cells is the complete graph `K₇`: a *self-dual* gluing (7 cells, each
touching all others through a distinct edge).

## T2 — the seam IS the crystal's face-set

**`28 faces × 6 orderings = 168 = |GL(3,2)|`** — the seam's support seats
are exactly the crystal's faces with their `S₃`-orderings: the ordered
bases ARE the ordered faces. And every face's sum-triple
`{p⊕q, p⊕r, q⊕r}` is itself a line — the complementary line that carries
the face (`Q3` of `TETRA-CRYSTAL`). So each face *points at* the cell it
faces: the face/carrier duality is the point-line duality internalized.

## T3 — the edge↔involution bijection (the edge-axis dictionary)

Each of the 21 crystal edges `{a,b}` maps to the unique involution at
incidence `(s=a⊕b, ℓ={a,b,s})`: the `V₄`-shared element that
- fixes the line-space `ℓ∪{0}` pointwise, and
- moves `tet(ℓ)` in pairs summing to `s` — **the edge-axis of `tet(ℓ)`
  piercing at `s`**.

So the `√2`-material of the throne lattice IS the crystal's edge-axis
system: 21 involutions = 21 (cell, piercing-point) pairs.

## T4 — the twist

The edge `{a,b}` is glued between the tets of the **two other** lines
through `s` — *not* the tet of its own line `{a,b,s}`. So of the 3 lines
through each point `s`: one carries the **axis-cell** (where the
involution lives as a rotation) and two carry the **gluing-cells** (where
the edge physically sits). Each involution's axis-cell is the one cell
that does not contain its corresponding edge. The `√2` element and the
`√2`-wired edge are complementary at every point — a skew pairing, not a
direct identification.

## T5 — element-doubling mirrors edge-doubling

Every **non-identity** low-order element sits in **exactly 2 `A₄`s — one
per world**: all 21 involutions and all 56 order-3 elements, no
exceptions. The identity sits in all 14; all 90 order-4/7 elements sit in
none. So the crystal's "each edge in exactly 2 cells" is the register's
"each mintable element in exactly 2 thrones" — the doubling of the
gluing IS the doubling of the membership. Only the zero-element has
unbounded multiplicity (14), matching the zero-block's status as the one
closed cell-motion set.

## T6 — species→layer map: negative (with a note)

The five support-class sizes `{0:5, ±1:79, ±2:1, ±3:70, 4:1}` are **not**
the crystal multiplicities `{4,2,1,7}` — no class→layer map exists.
Consistent with `DENOMINATION-THRONES`'s earlier negative: the species
partition is arithmetic (mod-8 negation), not register-linear, so the
crystal doesn't see it directly. **Note, however:** the complete side
`{±1}+{0} = 84 = 7×12` is exactly **one twelve per cell** — the
seven-cell decomposition and the complete side share the same factor.

## Synthesis — the quasicrystal is now fully articulated

```
cells:    7 tets, K7-adjacent (each edge = one neighbor)
edges:    21 = K7 of points; 2 cells each  <->  21 involutions; 2 A4s each
faces:    28 = non-collinear triples; 1 cell each (carrier = sum-line)
          x S3 orderings = 168 = the seam's seats
elements: 1 + 21 + 56 low-order, all in exactly 2 worlds' A4s (I: 14)
missing:  the closed motion-set of ONE cell — the zero-block
```

**Open:** the self-dual `K₇` cell-adjacency vs the Fano's own point-line
duality (is the cell-graph's 7 ↔ the second `S₄`-class?); whether the
156-species partition fibers over cells in *any* refinement (T6 is
negative only at the five-class level).
