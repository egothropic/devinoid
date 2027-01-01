# THE-HAMMING-SYNDROME

*Where the [8,4,4] code sits inside the quadric it generates — and what
its coset structure decodes.*

## The result

The extended Hamming code is not merely the Construction-A seed of the
lattice — **its own codewords live inside the mod-2 quadric as a
totally-singular Fano plane that bridges the two families of solids.**

```
[8,4,4] code ──e_S──▶ Λ/2Λ:  16 words → 8 classes (2-to-1 by {w, w+1⁸})
                               dim 3, all singular, pairwise B=0
                             = a totally-singular FANO PLANE
                               in exactly 2 max solids — one per family
```

## Measurements (probe 5/5 green)

- **HS1 — the code is a TS subspace.** Every codeword indicator `e_S` is
  an even-sum integer vector → in D8 ⊂ Λ → has a mod-2Λ class.
  `Q(e_S) = |S|/2 mod 2 = 0` for weights 0,4,8, and
  `B(e_S, e_{S'}) = |S∩S'| mod 2 = 0` on all 256 pairs — the whole code
  is isotropic under the lifted form. (On indicator vectors, B = the
  ordinary dot product — code self-duality and quadric-isotropy are the
  same fact.)
- **HS2 — the fold.** The image is only 8 classes, uniform 2-to-1.
  Reason: `½{1⁸} ∈ Λ`, so `e_S − e_{S^c} = 2e_S − 1⁸ ∈ 2Λ` —
  complementary words are Λ-equivalent. The code's own complement
  symmetry folds it down one dimension: dim 4 → dim 3.
- **HS3 — the image is the dual Fano.** The 7 nonzero classes = the 7
  complement-pairs `{line+{0} word, complement word}` — each pair IS one
  Fano line. A 3-dim totally-singular F₂-subspace is a projective plane:
  **the code folds to a Fano plane of singular points whose 7 points are
  the 7 Fano lines** — the dual Fano, inside the quadric.
- **HS4 — the bridge.** The plane sits in exactly 2 maximal
  totally-singular solids — verified one in each family (opposite
  intersection-parity signatures). In Q⁺(7,2) every codimension-1 TS
  space does this; measured here: **the code is the unique junction of a
  pair of solids from opposite triality sides.**
- **HS5 — the syndromes.** The 16 cosets of H8 in coordinate F₂⁸:
  `{wt-0: 1, wt-1: 8, wt-2: 7}` — the code + its 8 correctable-error
  cosets + 7 detected-only weight-2 cosets: the SECDED decode table,
  verbatim.

## The reading

- **The fold is the sign-drop.** `½{1⁸} ∈ Λ` is the half-odd coset
  generator; it makes `e_S ≡ e_{S^c} = e_S + 1⁸ (mod 2Λ)`. The
  complement pairing — which THE-CLASS-16 found organizing the fibers —
  is literally the same fold: 16 lifts per class paired by S↔Sᶜ is the
  code's {w, w+1⁸} pairing propagated to the shell.
- **Code at the junction.** Points and solids are the two triality
  orbits that never merge; but the code — the seed of the whole
  edifice — sits as a *plane*, the object that canonically touches one
  solid of each family. The seed lives on the boundary between the two
  triality sides.
- **Syndrome = the mod-2 class.** The decode map "received word →
  syndrome → nearest codeword" is the substrate's own reduction: a shell
  vector's mod-2Λ class IS its syndrome-position; the 16 lifts are the
  code-coset multiplicity (16 words per code, 16 lifts per class — same
  16, different reading).

## Provenance

- `THE-HAMMING-SYNDROME.probe.js` — 5/5 GREEN.
- Builds on: THE-INHERENT-CODE (the hierarchy), THE-QUADRIC-POINTS (the
  polar space), THE-CLASS-16 (the fiber pairing), THE-TWO-LATTICES
  (`½{1⁸} ∈ Λ` — the fold vector).
- Commit: this stone.
