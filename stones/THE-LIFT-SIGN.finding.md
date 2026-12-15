# THE-LIFT-SIGN — finding

**Verdict: 5/5 green — GS1–GS5 · both mutants die on declared teeth**
**Preregistered:** `THE-LIFT-SIGN.preregistration.md` (commit `121f79b`)
**Probe:** `THE-LIFT-SIGN.probe.js` — `node THE-LIFT-SIGN.probe.js` (mutants: `MUTANT=M1|M2`)
**Question:** what does the associator sign become when transported to GL(3,2) along the
ASSOCIATOR-168 torsor? **Measured answer: an 8-fold cover, not the guessed Z/2 double cover.**

## Measured facts

**GS1 — the seat-sign is not a character.** `s(A)` = left-bracket sign `σ_{a,b}·σ_{a⊕b,c}` on
the column triple of `A` splits GL(3,2) **84/84** — perfectly balanced — but varies within
every nontrivial conjugacy class (orders 2: 9/12, 3: 32/24, 4: 18/24, 7: 24/24) and fails
multiplicativity `s(A)s(B)s(AB)` on **12,096 = 3/7** of pairs. So `s` is not a homomorphism,
not a class function, not readable as a 1-dimensional character or a quadratic residue.
The sign is *positional*, not spectral.

**GS2 — the lift is the structure.** For each `A ∈ GL(3,2)` the octonion-sign consistency
system `σ_{Ai,Aj} = σ_{ij}·ε_i·ε_j·ε_{i⊕j}` is solvable, with **exactly 8 solutions** —
the characters of F₂³ acting as diagonal sign flips. Every `A` lifts to an automorphism of
the signed-unit multiplication table, but only after sign correction (147 of 168 need a
nonzero `ε`). The correct statement is therefore:

```
   Aut(signed units) ↠ GL(3,2)      kernel = (Z/2)³ = Hom(F₂³, ±1)
   |Aut(signed units)| = 1344 = 8·168   — an 8-FOLD cover, not a double cover.
```

This is the group-side role the ASSOCIATOR-168 finding flagged: the sign datum is the
fiber of this cover, not a 2-cocycle and not SL(2,7). The lift group (order 1344) is the
signed-unit analogue of `G₂ = Aut(𝕆)`'s action on the Fano plane — and 1344 = 8·168 is
itself a known constant (the order of `AGL(3,2)` = `Aut` of the *extended* binary
Hamming code — the *split* sibling, i.e. precisely the group ours is proven not to be).

**GS3 — the associator IS the volume form.** On all 8³ unit triples: associator ≠ 0 ⟺
the three F₂³ directions have `det = 1` — the non-associating triples are exactly the
ordered bases, and the indicator is the determinant character of the matroid, manifestly
`GL(3,2)`-invariant (verified on all 168×512). The bracketing content lives precisely
where the three directions span the full space — the **volume seats**.

**GS4 — the seat-sign is the lift's volume sign.** `s(A)·s(I) = ε₁ε₂ε₄ε₇`, the product of
the lift's signs on the reference tetrahedron `{1,2,4,7}` (source-indexed — the bug fixed
in derivation). Invariant across all 8 lifts of each `A` (each lift flips an even number
of the four tetrahedral signs, since kernel elements are F₂³ characters and `{1,2,4,7}`
carries even weight under each). So the balanced 84/84 datum is exactly the cover's
tetrahedral parity — a lift-invariant volume sign, not a character.

**GS5 — the resolution.** The flagged question ("a 2-cocycle? a double cover? — SL(2,7)
the natural candidate") resolves: **neither**. `s` is not a cocycle (the coboundary
equation is in the *lift*, not on `GL(3,2)` itself), and the cover is 8-fold — the three
free sign generators of the Fano plane's coordinate axes — not the 2-fold SL(2,7).

## Mutants

| mutant | died on | how |
|---|---|---|
| **M1** — `s`-as-character (claims `s` is a homomorphism / class function) | GS1 | 12,096 multiplicativity violations certified |
| **M2** — trivial lift `ε ≡ 0` (claims GL(3,2) embeds as literal permutations of signed units) | GS2 | 147 of 168 matrices provably need nonzero sign correction — the cover is essential, not cosmetic |

## Honest residuals

- **The extension is NONSPLIT** *(post-hoc measurement, exhaustive —*
  *`THE-LIFT-SIGN.posthoc.js` PH1):* over all 336 `(2,3,7)`-generating
  pairs of `GL(3,2)` and all `8×8 = 64` lift assignments per pair, zero
  satisfy the lifted relations `ā² = b̄³ = (āb̄)⁷ = [ā,b̄]⁴ = 1` — no
  homomorphic section exists (composition law cross-validated against
  literal signed-unit maps). Finer: `(āb̄)⁷ = 1` is automatic (every lift
  of an order-7 base stays order 7 — the census has no order-14), and
  **5,376** of the 21,504 assignments satisfy the bare `(2,3,7)` relations
  — the commutator relation `[ā,b̄]⁴` is the **sole obstruction tooth**
  (`[a,b]` has order 4 in the base for all 336 pairs).
- **Order census (post-hoc, all 1344 elements):**
  `{1:1, 2:91, 3:224, 4:84, 6:224, 7:384, 8:336}` vs `AGL(3,2)`'s
  `{1:1, 2:91, 3:224, 4:420, 6:224, 7:384}`. The separator is not
  involutions (91 in both) but the order-4 stratum: in the nonsplit cover
  *every* lift of an order-4 base element doubles to order 8 (all 336) —
  the obstruction lives exactly there; `AGL(3,2)` has zero order-8
  elements. Internal signature of nonsplitness, one number.
- **Identification (measured + cited; corrected by THE-G2-FLAG):**
  `Aut(signed units)` is a nonsplit
  extension of `F₂³` by `GL(3,2)`; by Dempwolff (1972) there is a *unique*
  nonsplit `2³·GL(3,2)` — hence ours **is** that group: the Dempwolff
  extension, realized as the `2³·L₃(2)` maximal of `G₂(3)` — **not** of
  `G₂(2)`, whose subgroup lattice contains no `1344`-subgroup at all
  (exhaustive `E₈`-normalizer scan, THE-G2-FLAG GF3). Its split sibling
  `AGL(3,2)` is `Aut(S(3,4,8))` — the symmetry group of the very design
  `s` is (GF6). The kernel `Hom(F₂³,±1)` is the **contragredient** module —
  measured conjugation action `χ ↦ χ∘A⁻¹` on the lift group (PH9; `V* ≇ V`:
  `SL(3,2)` preserves no nondegenerate form, `O(3,2) ≅ S₃`) — reading as
  the extension's kernel through the ±-lift.
- **The `12096` failure set — RESOLVED structurally** *(post-hoc, exhaustive):*
  `s` itself factors through the 8-point homogeneous space `LK\G` — `s` is
  constant on the cosets `LK·g` (the **right** cosets; verified: it varies
  within `g·LK`, `g·RK`, and `RK·g` — PH5) where
  `LK = {A : ds(A,·) ≡ +1}` = **`C₇⋊C₃`** (the
  QR-affine Borel / Singer-normalizer profile `{1:1, 3:14, 7:6}` — a point
  stabilizer in the 8-point action `P¹(7)`), and `s|_LK ≡ +1`. The right
  kernel `{B : ds(·,B) ≡ +1}` = **`S₄`** (profile `{1:1, 2:9, 3:8, 4:6}`).
  `ds` is constant on all `56` cells of `(LK\G) × (G/RK)` and fails on
  exactly **24 cells** — the `3/7` is a cell count, not a density
  (24·504 = 12096). The plus-set is a `4|4` coloring of the 8 points:
  `{fixed point} ∪ {3 of the 7-orbit}` — `LK`'s orbit structure on `LK\G`
  is `{1,7}` (double coset, 147 elements). `ds` factors through no pair
  invariant (`AB`, `A⁻¹B`, `AB⁻¹` all inconsistent) — it is genuinely the
  coboundary grid `χ(A)χ(B)χ(AB)` of the point-coloring. Reading: `s` is a
  homomorphism exactly on the "field part" (the Singer normalizer) and
  the failure pattern is the coloring's boundary across the octahedral
  cosets — `12096 = |G₂(2)|` was upgraded to a **domestic flag**
  (IN-HOUSE-CITE-WALK.g2-flag) and then **closed negatively**
  (THE-G2-FLAG, 7/7, same day): `G₂(2)` contains no `1344`-subgroup
  (exhaustive `E₈` scan — the index-9 parabolic does not exist) and no
  `L₂(8)` (no order-9 elements — the `24`-coset reading dies); the
  count `12096 = 24·(21·24)` is the grid's own arithmetic — the two
  kernels — not the octonion automorphism group's order. Residual:
  `Aut(S(3,4,8)) = AGL(3,2)` measured in-house as the *split* sibling
  of the extension — the flag's `1344` was the design's own symmetry.
- **The coloring identified — a Fano/hyperplane datum** *(post-hoc,
  exhaustive — PH6/PH7; corrected after adversarial review):* the
  convention-free stabilizers (right action on `LK\G`; an earlier
  left-action figure was ill-defined): `stab(+4 set) = A₄` (order 12,
  `{1:1, 2:3, 3:8}`); `stab(4|4 partition) = S₄` (order 24, 12 elements
  swap halves) — and the partition stabilizer is **`RK` itself** (verified
  set equality). The `G`-orbit is **14 four-sets in 7 complementary
  pairs**, with every 3-subset in exactly one block — the block data of
  `S(3,4,8)`, i.e. the affine-plane pairs `{ker f, f⁻¹(1)}` of `AG(3,2)`
  for the 7 nonzero `f ∈ (F₂³)*`. So `s` is a **linear hyperplane
  coloring** — a Fano-plane datum (7 partitions ↔ 7 dual points ↔
  7 lines) — and `|LK ∩ RK| = 3`, `LK·RK = G` (one double coset — `s` is
  not a double-coset indicator). The grid thus sits on
  **(P¹(7)) × (7 Fano points)** — the product of the group's two
  defining permutation actions, kernels the respective stabilizers (`LK`
  the `P¹`-point, `RK` the Fano point); the kernel row and column are
  trivially clean and each of the 6 non-base columns fails on exactly 4 of
  8 rows — `ds` is the incidence defect between the line and the plane.
  *Pinning caveat:* an affine labeling of `LK\G` needs a `(t,u)` choice —
  the plus-affine triple takes **14 distinct values** across pinnings
  (`{1,2,6}, {0,4,6}, {1,3,4}, {2,4,5}, {3,5,6}, {0,1,5}, {0,2,3}, …`
  including `{1,2,4}` = QR itself under a canonical-origin pinning); the
  invariant content is the **affine type** — every pinning's plus-set is
  affine-equivalent to QR — so the projective-Legendre reading is
  *pinning-dependent*, not refuted; the convention-free identification is
  the `S(3,4,8)`/dual-functional datum.
- **The unsigned symmetries (post-hoc, PH8):** the `21` matrices admitting
  the *zero* sign correction `ε ≡ 0` are exactly `LK` — the Singer
  normalizer is the subgroup of genuine unsigned signed-unit
  automorphisms; this explains `s|_LK ≡ +1`.
- **s(I) = +1** — confirmed by the zero-failure identity row
  (`ds(I,B) = s(I)·s(B)·s(B) = s(I) = +1` ∀B); consistent with `I ∈ LK`
  and `s|_LK ≡ +1`. The volume-sign identity `s(A)·s(I) = ε₁ε₂ε₄ε₇`
  thus reads `s(A) = ε₁ε₂ε₄ε₇` — the seat-sign *is* the tetrahedral
  product, not merely proportional to it.
- ~~**The joined calculus is still unbuilt**~~ — **RESOLVED** by
  `THE-SIGNED-S` (5/5): `K̃` exact, `S̃` signed by the seat's volume form.
