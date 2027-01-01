# THE-DS-GRID — the grid's cells are boundary crossings; each column is a QR-translate

**6/6 — preregistered** `THE-DS-GRID.preregistration.md` (commit `fd0ac22`).
Sister-seat analysis verified and completed by `THE-DS-GRID.probe.js`.

**Question.** THE-LIFT-SIGN resolved `ds`'s 12,096 failures as 24 of 56
cells of the `(LK\G) × (G/RK)` grid — but which cells, and why those?

## The measured answer

**DG1 — `ds` is the coloring's coboundary under the `P¹`-action.**
`ds(A,B) = χ(a)·s(B)·χ(a·B)` exactly on all `168² = 28224` pairs, where
`a = LK·A` and `a·B` is its transport under `B`'s projective action
(right multiplication on `LK\G`). So the failure set of column `B` is
exactly the **boundary-crossing set**
`F(B) = {a : χ(a·B) = −s(B)·χ(a)}` — the `P¹`-points `B`'s action carries
across the `4|4` hyperplane boundary (crossings if `s(B)=+1`,
non-crossings if `s(B)=−1`).

**DG2 — each column's crossing set is a `T`-translate.** In the canonical
affine pinning of `P¹(7)` (C₇-translation labels, origin = `C₃`-fixed
coset, `u` acting as `×4`), each non-base column fails on an affine
translate of `T = {0,1,2,4} = {0} ∪ QR` — the six non-base columns give
six **distinct** translates `T+{0,1,2,4,5,6}`.

**DG3 — the missing translate is the coloring itself.** `T+3 = {0,3,4,5}`
is exactly the affine part of `s`'s minus-half — the translate absent
from the grid is the coloring's own minus region; the base column `RK`
corresponds to `s`'s own partition.

**DG4 — the clean-column mechanism.** `s|RK` is the preserve/swap
indicator: `s(rk) = +1 ⟺ rk` preserves each half of the partition (12
preserve, 12 swap). The two sign factors in `ds` cancel identically —
that is exactly why the `RK`-coset column is clean.

**DG5 — the pairing structure (corrected form).** The two index-7
`G`-sets are **opposite-handed**: columns are a LEFT `G`-set (`G/RK`
under left multiplication), partitions a RIGHT `G`-set (points of `LK\G`
under right multiplication). Measured:

- the equivariant identification is the **stabilizer pairing**
  `m(j) =` the partition stabilized by `col_j`'s stabilizer, intertwining
  via inversion: `m(g·j) = m(j)·g⁻¹` on all `168·7` cases;
- the crossing-set map `j ↦ T+b_j` differs from it by the fixed
  involution **`σ = (0 1)(2 5)(4 6)`** on the seven translate labels
  (fixing `3` = `s`'s partition): `m(j) = σ(b_j)`;
- equivalently: **each column's crossing block lies in the partition
  stabilized by its partner column** under `σ_col = (1 6)(2 5)(3 4)`,
  the base column self-partnered.

## The full statement

The sign layer is the `S(3,4,8)` hyperplane pair on `P¹`; `ds` is its
coboundary under the projective action; the `8×7` failure grid is the
incidence matrix between the group's `P¹(7)`-action and its Fano-action —
each non-base Fano point fails on a `{0}∪QR`-translate, the missing
translate is the coloring itself, and the column↔translate pairing is a
`σ`-twist of the stabilizer identification of the two opposite-handed
index-7 `G`-sets.

## Mutants

| mutant | died on | how |
|---|---|---|
| **M1** — arbitrary crossing sets | DG2 | every non-base column is a QR-translate, not a generic 4-set |
| **M2** — arbitrary missing translate | DG3 | the missing `T+3` is exactly the coloring's minus-half |

## Honest residuals

- **`σ` — folded: it is the polarity's signature.** The involution
  `(0 1)(2 5)(4 6)` fixing the base partition was measured unexplained;
  the fold: it *cannot* be a group element — **every** `GL(3,2)`
  involution on the 7 points has cycle type `2,2,1,1,1` (verified), and
  `σ`'s type `2,2,2,1` exists in none. The pairing law `m(g·j) =
  m(j)·g⁻¹` was already anti-equivariant — inversion is the
  contragredient move (same signature as the kernel module `χ ↦ χ∘A⁻¹`,
  LIFT-SIGN PH9). The columns are a point-type index-7 `G`-set, the
  partitions line-type; any identification between them is a
  **polarity**, not a collineation — `σ` is the datum of the pairing
  precisely *because* point↔line is the direction the group cannot go.
  The remaining measured shape: `σ_col = (1 6)(2 5)(3 4)` is the
  carry-flip `F = (0 7)(1 6)(2 5)(3 4)` **minus its hub pair** — the
  three non-hub pairs verbatim (the `v ↦ 7−v` complement of the
  register, restricted off the poles). *Reading:* the asymmetry is the
  duality's price — the twist is what a polarity costs when it must be
  expressed inside the group that cannot contain it; the same
  conjugation/self-duality direction the Object-of-π carries at §13
  (the Devinoid is the Object of π — its sign layer inherits the
  duality, and `σ` is the measured signature). *Open remnant:* why the
  crossing-map twists by this particular polarity — the pairing's
  canonical choice — is placed, not derived.
- **Pinning caveat** as in LIFT-SIGN PH7: the `T`-translate statement is
  in the canonical `(t,u)` labeling; the convention-free content is the
  partition/stabilizer pairing (DG5), which needs no affine labels.
- The `G`-orbit of `T` is the full `S(3,4,8)` block family (7 affine +
  7 `∞`-blocks) — consistent, recorded.
