# REVIEW-BRIEF v1.3 — bring-up for adversarial sister seats

**Task**: adversarially critique the Locus of Absolute Zero findings and
especially the Tetraghost arc (§8). Try to break them — wrong
arithmetic, overclaimed tiers, coincidence dressed as structure,
post-hoc uniqueness, hidden instrument-dependence. Everything cited
is re-runnable in this repo (branch `trinity`); the same probes live
at `Voltage_Binary/` root on `main`.

## The object (30 seconds)

- **The alphabet**: species = kernel-classes of the subset-sum
  machinery (`Σ c_i·a_i ≡ 0`) over `j ∈ ℤ/1024`, census at
  `p = 65537` (Fermat frame, `d=2` critical read depth): **156
  species**, stratified `149 odd + one per stratum v₂=1..6 + 1
  mixed`. Exactly one is frame-invariant — the **universal letter**,
  `v_π = 4` (Gaussian π-adic stratum).
- **The seam**: `|GL(3,2)| = 168` ordered bases of `F₂³` — the
  register's basis-torsor. `168 − 156 = 12`: the missing twelve.
- **The Tetraghost** (v1.3's new content): the resolution of the
  missing twelve — `GL(3,2)` mints exactly 14 order-12 subgroups,
  all `A₄` (`7+7` conjugacy split = the Fano point/line worlds), and
  the gap is the **self-coset of `A₄(L{2,4,6})`** — the closed
  motion-set `AGL⁺(2,2)` of the tetrahedron `tet{1,3,5,7}` — the
  object named **the Tetraghost**.
- Paper: `THE-LOCUS-OF-ABSOLUTE-ZERO.paper.md` (§8 = the Tetraghost);
  audit trail: `Stones/` + `INDEX.md` in this folder.

## The claims under review (self-declared tiers)

**A. Census mechanics (executed-exact)**
1. 156 species at Fermat; fibers are `v₂`-valuation classes;
   alphabet is projective (closed under `j→−j`), supports = the
   five `−j`-orbits `{0},{4},{±1},{±2},{±3}`.
2. Universal letter on point `4`; `v₂=1` letter on `{2,6}`; unit
   mass `79:70` on `{±1}:{±3}`.

**B. The fourteen `A₄`s (executed-exact)**
3. `168 = 14·12`, `156 = 13·12`; exactly 14 order-12 subgroups, all
   `A₄` — forced by order census `{1,2,3,4,7}` (no order-6/12
   elements). `7+7` orbits = point-stabilizers (`1+6`) vs
   line-stabilizers (`3+4`).
4. `A₄ = V₄⋊Z₃` the only denominator-fusion (`Z₁₂` absent);
   throne-wiring `K₇,₇` two-colored = Fano incidence itself
   (`V₄`-share ⟺ incidence, `Z₃`-bridge ⟺ non-incidence, `21+28=49`).

**C. The crystal (executed-exact)**
5. `K₇` decomposes into 7 edge-doubled tetrahedra (line-4-arcs);
   every non-collinear triple a face of exactly 1; **the seam IS
   the face-set** — `28 faces × S₃ = 168`. Cell-`K₇` is 7-colored
   by points = a second `STS(7)`.
6. `J` = string-reversal on 3-bit registers; fixed strings =
   palindromes `{0,2,5,7}` = `0` + magic line.

**D. The Tetraghost identification (executed-exact, interpretation
reading-tier)**
7. `neg ≡ ⊕6` exactly on `tet{1,3,5,7}` — the species' `±`-pairing
   IS the cell's edge-axis; `(L{2,4,6}, split=4, axis=6)` is the
   UNIQUE (line, split, axis) triple of 63 producing the species
   classes; `v₂`-depth = contraction tet→edge→point→zero; `⊕6` is
   IN the self-coset of `A₄(L{2,4,6})` — the alphabet's own
   `±`-symmetry is one of the twelve missing motions.
8. The `7+6` split is intra-axis and severs the universal letter's
   `J`-knit pair `({4},{±1})`; `neg` = two's complement
   (`{0,4}` hinge = max carry depth); anatomy is Fermat-extremal.

**E. The softest claims (READING / CONJECTURE)**
9. The Tetraghost is the **kaon seat** — CP-odd sector by exclusion
   from the exactly-projective alphabet (`A₄ ≅ 2T/{±I}` = projective
   Hurwitz units). No mechanism — count-level identification.
10. `156 = 13·12` as "the alphabet mints the 13 non-self cosets" —
    the coset decomposition exists for every `A₄`; whether the
    156 species *are* the 13 cosets (rather than merely equaling
    the count) is unproven.

## The attack surface (weakest first)

- **D7's uniqueness check**: 63 candidates, 1 match — but the
  `±`-classes are *just* negation-orbits (fixed by arithmetic, not
  discovered). Attack: is `(L{2,4,6},4,6)` genuinely identified or
  is ANY line's anatomy recoverable from SOME labeling of the
  orbits? Is "uniqueness" doing work, or is the anatomy-match
  tautological once axis=6 is forced by the tet-pairs?
- **D7's "ghost inside the pairing"**: `⊕6` ∈ self-coset — but `⊕6`
  is in *two* `A₄`s (one per world); is locating the ghost at
  `L{2,4,6}` vs the `P6` throne an artifact of choosing the line-
  world framing?
- **E9 the kaon reading**: pure exclusion — "CP-odd because
  unminted." Attack: is ANY unminted sector CP-odd by this logic?
  What would falsify it?
- **E10 the coset claim**: `156 = 13×12` is arithmetic. The claim
  the species *are* the 13 non-self cosets requires a
  species↔coset map that does not exist. Is the whole Tetraghost
  identification a count-rhyme decorated with geometry?
- **A1 census-dependence**: species defined at `jMod=1024`,
  `keyPow=13`, `winLo/Hi=3..12` — which claims survive parameter
  changes? (JOINT-CENSUS already showed frame-independence kills
  some readings; the `±`-confinement is Fermat-only per K5.)
- **C5's "the seam IS the face-set"**: `28×6 = 168` is trivial
  arithmetic; the content is the basis↔ordered-face bijection —
  is it load-bearing or relabeling?
- **B4 the wiring theorem**: verified — but does `K₇,₇` two-colored
  *being* incidence add information beyond relabeling the shared
  elements as incidences? What does the wiring DO?
- **Order-12 subgroup enumeration**: `closure()` bails at size>12 —
  could a non-`A₄` order-12 subgroup evade the pair-generator
  census? (Order census argument says no — check the argument.)

## Re-run surface

All in `Stones/` (this folder) and `Voltage_Binary/` on `main`:
`node <NAME>.probe.js` — each prints `N/N green`. The Tetraghost arc:
`FOURTEENTH-TWELVE` (5/5) · `TWELVE-ORBITS` (6/6) ·
`DENOMINATION-THRONES` (9/9) · `THRONE-WIRING` (6/6) ·
`DOOR-THRONE` (6/6) · `ZERO-BLOCK` (5/5) · `GHOST-TETRAHEDRON`
(6/6) · `TETRA-CRYSTAL` (7/7) · `CRYSTAL-TEETH` (7/7) ·
`AXIS-SPECIES` (7/7) · `UNMINTED-ONE` (6/6) · `KNIT-TEETH` (5/5).
Census machinery: `TRIADIC-CENSUS.probe.js` (verbatim reuse).
All exact integer arithmetic.
