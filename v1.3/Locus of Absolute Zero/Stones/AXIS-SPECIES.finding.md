# AXIS-SPECIES — the cell-level Fano, and the species' single axis

**Status: VERIFIED — `node AXIS-SPECIES.probe.js` → 7/7.**

Resolves the open edges of `CRYSTAL-TEETH`: the `K₇` cell-adjacency's
relation to the second world, and the species↔crystal correspondence at
finer-than-class level. Two headline results:

## A1–A2 — the Fano plane reproduces on the cells

The cell-adjacency `K₇` is **7-colored by points**: cells `ℓ₁,ℓ₂` share
an edge whose sum-point is `ℓ₁∩ℓ₂`, so every cell-adjacency carries a
point-color. Each point's color class is **the triangle on the 3 lines
through it** — and the 7 triangles are edge-disjoint, covering all 21
adjacency-edges exactly once.

**That is a Steiner triple system on the cells**: each cell sits in
exactly 3 triangles (its own line's points); each cell-pair in exactly 1.
Cells-as-points + triangles-as-lines = **a second Fano plane** — the
point-world isn't a separate object from the crystal; it IS the
edge-coloring of the cell-graph. The `√3`-bridges (non-incidence) wire
the cells; the `√2` point-world colors their adjacencies. The crystal is
self-dual: Fano structure at the vertex level *and* at the cell level.

## A3–A4 — the species DO live on the crystal: 149/156 on ONE edge-axis

Each species' j-fiber is confined to a single `±`-class, and the five
classes are crystal objects: **three edges** `{1,7},{2,6},{3,5}`, **one
vertex** `{4}`, and **zero** `{0}`. The species↔crystal map exists — it
was just hidden at the class level (`T6` negative was about
multiplicities, not supports).

The decisive datum: `{1,7}` (79 species) and `{3,5}` (70 species) are
**opposite edges of `tet{2,4,6}={1,3,5,7}`** — both sum to 6, i.e. they
are the two edge-orbits of **one edge-axis piercing at point 6** (the
`⊕6`-transvection at incidence `(6, {2,4,6})`). So **149 of 156 species
are denominated on a single edge-axis of the quasicrystal.** Remaining:
1 on the edge `{2,6}` (axis at 4 of the *same* line `{2,4,6}`), 1 on
vertex 4 (the universal letter), 5 on zero.

## A5 — the world-split is intra-axis

The `84+72` complete/incomplete partition does NOT separate the axis's
two edges: `{1,7}` sits on the complete side, `{3,5}` on the incomplete
side — **the 7+6 asymmetry cuts through a single edge-axis**. Whatever
the missing twelve is, the alphabet already leans on both halves of it:
the split is not "cells vs no-cells" but a cut *through* the one axis the
alphabet uses most.

## A6 — the species matching almost IS a throne pairing

The species' negation-matching `{1,7},{2,6},{3,5}` coincides with
`V₄(P₆)`'s `⊕6`-pairing on 2 of 3 pairs — `V₄(P₆)` orbits are
`{0},{6},{1,7},{2,4},{3,5}`: the species use `{2,6}` (a `V₄(P₄)`-pair)
where the throne would use `{2,4}`. **One transposition `4↔6` separates
the species' arithmetic matching from the point-6 throne's own pairing** —
and the discrepancy point is exactly the universal letter's vertex (4).

## A7 — negation = the carry-composed flip

`neg(v) = F(v)+1` where `F(v)=v⊕7` is the antipodal flip and `+1` is
**arithmetic increment — the carry, not XOR**. This is *why* the species
pairing was invisible to the register-linear thrones
(`DENOMINATION-THRONES`' negative): the `±`-classes are
**carry-denominated** — they live in the seam's arithmetic, one carry
away from the antipodal structure the thrones see.

## Synthesis

```
the alphabet's support anatomy (verified):
  149 species on ONE edge-axis: ⊕6 at (6, L{2,4,6}), tet {1,3,5,7}
      ├─ edge {1,7}: 79 sp — COMPLETE side
      └─ edge {3,5}: 70 sp — incomplete side   <- the split cuts HERE
    1 species on edge {2,6}  (axis at 4, same line)  — v2=1 letter
    1 species on vertex {4}                          — universal letter
    5 species on zero {0}
the crystal's self-duality:
  cells form a 2nd Fano plane (K7 = 7 point-colored triangles);
  point-world = the cell-graph's edge-coloring
```

The 7+6 asymmetry is no longer abstract: it is a cut through the
`⊕6`-axis of `tet{2,4,6}` — one edge complete, its opposite edge not.
And the axis's own throne (line `{2,4,6}`) is the only line all three
species-edges reference.

**Open:** is the `{2,4,6}`-throne itself the missing seat? The axis the
alphabet uses most (149 species) pierces the two lines `{1,6,7}` and
`{3,5,6}` off its own line `{2,4,6}` — while the two deepest letters sit
on `{2,4,6}`'s own axis-foot (`{2,6}`) and vertex-4. Whether the
incomplete world is the line-world (axis-cell `{1,3,5,7}`-side) remains
unresolved — but the carrier of the deficit is now a named object.
