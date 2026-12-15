# THE-POLAR-DECK — preregistration

**Question.** THE-BULK-FIBRATION found every paired SCC-block of the
940-type attractor is a graph fibration whose quotient det divides the
block det. Here we preregister the regular-cover layer discovered by
*two-sided* (joint in+out, i.e. bisimulation) refinement, and the identity
of its deck transformation.

## Claims (probe = `THE-POLAR-DECK.probe.js`, all over ℤ or mod p)

- **C1** Two-sided coarsest-equitable refinement yields **all-pairs**
  partitions: 650→325 cells, 74→37 cells, each 60→30 cells — every cell
  exactly 2 nodes.
- **C2** The mate map (v ↦ its cell-partner) is a **weight-preserving
  digraph automorphism** on each paired block — a *regular* ℤ/2-cover
  (corrects the "non-regular" verdicts of THE-SPECTRAL-INHERITANCE C3 /
  THE-BULK-FIBRATION, which used the buggy tuple-iterating edge table).
- **C3** On the 74- and 650-blocks the deck involution is **exactly the
  right-translation R₄** where `grp[4] = −I`: the partner node of v is the
  node whose type is `R_{−I}(type(v))`, for all 74 and all 650 nodes.
- **C4** `Z(G) = {0, 4, 190, 191} ≅ V4` with `190·191 = 4` (−I is the
  product of the other two central involutions). `R_{−I}` acts on 74 and
  650 in-block with **zero** fixed points; it is **pointwise-fixed** on the
  48-block (every 48-type equals its R₄-image — explaining the 48's
  fibration-primality) and maps **0** types in-block on the 37- and both
  60-blocks; `R₁₉₀`, `R₁₉₁` map 0/650.
- **C5** The 60-blocks' deck is **type-invisible**: no left- or
  right-translation by any of the 192 group elements, and no
  inversion-permutation, generates the pairing; `type(mate)` is not even a
  coordinate permutation of `type(v)` there.
- **C6** `det_650 = det_Q325 · det_tw` exactly over ℤ, with
  deg(det_Q325) = 809, deg(det_tw) = 826; and `det_Q325 = det_Qin · X`
  with deg(X) = 165.
- **C7** `q₉₀₇ = q₁₂₇ · q₇₈₀` where `gcd(q₉₀₇, det_Q325)` has deg 127
  (lives in X ⊂ base sheet) and `gcd(q₉₀₇, det_tw)` has deg 780.
- **C8** **The Aurifeuilian twins are the two cover sheets**: A₁₉ |
  det_twisted and A₁₉ ∤ X; B₁₉ | X and B₁₉ ∤ det_twisted.
- **C9** The cover tower is one level deep: the 325-cell base quotient is
  two-sided-fibration-prime (325 singleton cells under joint refinement).

**Falsification.** Any claim fails ⇒ finding records which. The probe is
self-contained: group/type checks in JS via `pitfold-compress.js`;
determinant identities via BigInt exact division and mod-p gcds on the
committed CRT coefficient files in `crt650/`.
