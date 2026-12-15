# THE-DS-GRID — preregistration

**Question.** THE-LIFT-SIGN resolved the `ds`-failure set as 24 of 56 cells
of the `(LK\G) × (G/RK)` grid — an `8×7` array, each failing cell = `504`
pairs. But *which* 24 cells? The cell structure is measured; its
combinatorial content is not. Sister-seat analysis reports the answer is
exact and clean: each non-base column fails on a **translate of
`T = {0,1,2,4} = {0} ∪ QR`** in the canonical affine labeling of `P¹(7)`,
and the missing translate is the coloring's own minus-half.

## Hypotheses (the declared teeth)

- **DG1 — the coboundary form.** `ds(A,B) = χ(LK·A)·s(B)·χ(LK·AB)` on all
  `168²` pairs: the coboundary of the coloring under the `P¹`-action,
  parity-corrected by `B`'s own sign. (Definitional given `s` factors
  through `LK\G` — asserted as the sanity base.)
- **DG2 — the crossing sets are `T`-translates.** For each non-base
  column `j ∈ G/RK` (`j ≠ RK`), the failure set
  `F(j) = {a ∈ P¹ : χ(a·B) = −s(B)·χ(a)}` is an affine translate of
  `T = {0} ∪ QR = {0,1,2,4}` in the canonical pinning (C₇-translation
  labels, origin = the `C₃`-fixed affine coset, `u` acting as `×4`), and
  the six columns give six **distinct** translates.
- **DG3 — the missing translate is the coloring itself.** The seven
  translates of `T` are `T+0 … T+6`; the one absent from the grid is
  `T+3 = {0,3,4,5}` — exactly the affine part of `s`'s minus-half. The
  base column `RK` ↔ the partition containing the coloring.
- **DG4 — the clean-column mechanism.** `s` restricted to `RK` is the
  preserve/swap indicator: `s(rk) = +1 ⟺ rk` preserves each half of the
  `4|4` partition (and `−1 ⟺` it swaps). The two sign factors in `ds`
  cancel identically on the base column.
- **DG5 — equivariance.** The map `column j ↦ translate T+b_j` identifies
  the index-7 `G`-sets `G/RK` and the translate family (equivalently, the
  7 `S(3,4,8)` partitions): for all `g ∈ G` and all columns `j`,
  `m(g·j) = g·m(j)` at the partition level — `RK ↦ s`'s own partition.

## Mutants

- **M1 — "crossing sets are arbitrary 4-subsets":** asserts the failure
  sets are generic; dies on DG2 (every one is a QR-translate).
- **M2 — "the missing translate is arbitrary":** asserts no special
  position for `T+3`; dies on DG3 (the missing translate is exactly the
  coloring's minus-half — the base column's own partition).

## Pass criterion

All five teeth green under the canonical pinning; mutants die on their
declared teeth. Any pinning-dependence (per PH7 of the LIFT-SIGN posthoc:
the affine labels need a `(t,u)` choice) is recorded — the convention-free
content is the partition-level statement; the translate structure is
stated *in* the canonical pinning.
