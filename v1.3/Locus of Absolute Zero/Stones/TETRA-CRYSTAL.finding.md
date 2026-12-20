# TETRA-CRYSTAL — the tetra-bit quasicrystal

**Status: VERIFIED — `node TETRA-CRYSTAL.probe.js` → 7/7.**

The user's conjecture: the seven line-tetrahedra of `GHOST-TETRAHEDRON` assemble
into a crystal-like combinatorial object. They do — **the complete graph `K₇`
decomposes into 7 tetrahedra, edge-doubled, with a Steiner-type face covering.**
It is the finite "quasicrystal" of the Fano plane: 7 tetrahedra glued along
shared edges, every edge belonging to exactly 2 of them.

## The decomposition (all verified)

Each Fano line `ℓ` carries the 4-arc `tet(ℓ) = {points off ℓ}` — its
`AG(2,2)`-tetrahedron, an affine 2-flat (the non-trivial coset of the line's
2-space). The seven tets tile `K₇`:

| Layer | Count | Structure |
|---|---|---|
| **Vertices** | 7 points | each point is a vertex of **exactly 4 tets** — its 4 non-incident lines. The 28 vertex-incidences **are the `Z₃`-bridge (non-incidence) edges** of `THRONE-WIRING`. |
| **Edges** | 21 pairs = all of `K₇` | each edge shared by **exactly 2** tetrahedra — a closed edge-doubled gluing (`21×2 = 42 = 7×6` edge-incidences). |
| **Faces** | 28 non-collinear triples | each is a face of **exactly 1** tet (the tet over its complementary line `{p⊕q, p⊕r, q⊕r}`); the 7 *collinear* triples (the lines) are never faces. Steiner-type: `28 = 7×4`. |
| **Tetrahedra** | 7 | one per line; each = an `F₂²` affine module — a 2-bit crystal cell. |

So the "tetra-bit" is literal: **each cell is a 2-bit affine space** — 4 vertices
parameterized by 2 free bits (`V₄` = the translation group). And the gluing is
the quasicrystal: not a periodic lattice but a **closed 7-fold complex** —
`V=7, E=21, F=28, T=7`, `χ = 7` — where the Fano incidence plays the role of
adjacency and every combinatorial element belongs to a rigid multiplicity
(4, 2, 1) measured in `√3`-units.

## The palindrome kernel — `J` as string-reversal

The sharpest new datum. Read the register's points as 3-bit strings:

- **`J`'s fixed set `{0,2,5,7}` = `0` + the magic line = exactly the palindromic
  strings** (`000, 010, 101, 111`).
- **The magic-line tetrahedron `{1,3,4,6}` = the non-palindromic strings** —
  which `J` swaps as reversal-pairs `(1,4), (3,6)`.

**`J` is literally bit-reversal on the 3-bit register**: palindromes are its
fixed words (the line's subspace), non-palindromes its moved pairs (the
tetrahedron's edge-pairs). The line/tetrahedron split for the magic line IS
the palindrome/non-palindrome split of the 3-bit strings.

## Synthesis

The quasicrystal closes the arc: the cold world's ghost-module isn't abstract —
it's a concrete closed complex of 7 affine 2-bit cells whose
- **vertices** carry the `√3`-bridges (non-incidence),
- **edges** carry the doubled `√2`-wiring (each edge in 2 tets; edge-axes of both),
- **faces** carry the non-degenerate triples — the "three independent signals"
  the corpus calls `∂ε`-seats — each assigned to a unique cell by its
  complementary line.

And the missing twelve = the closed motion-set of **one cell** of the
quasicrystal: `1` non-motion + `3` edge-axes + `8` vertex-rotations. The
alphabet can mint the open cosets (the crystal's movement) but not the
self-closing rotation-set of any single cell — the absolute zero, in the shadow.

**Open:** whether the species' support classes map onto the crystal's
multiplicity layers (vertex/edge/face/cell); whether the doubled edge-gluing
(`2` tets per edge) mirrors the 2-fold `V₄`-sharing of the incidence wiring.
