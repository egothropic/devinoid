# THE-FLOOR-CODES

*Every Hurwitz floor is a Construction-A lift of a binary code —
the code cores run the whole descent.*

## The uniform law

Each floor's lattice IS the Construction-A lift of that floor's code:

```
floor            code                lattice              shell-count
n=4 Hurwitz      [4,3,2] parity      D4                   24 = 2T (norm-4 shell)
n=8 octavian     [8,7,2] parity      D8 = Lambda_A(even) verbatim
                 [8,4,4] ext-Hamming E8 = Lambda_A(H8)/sqrt2  240 root-doubles
                 F_2^8  trivial      Z^8 = the v-leg
```

- **FC1**: `x ∈ D8 ⟺ x mod 2 ∈ [8,7,2]` — the J-world's lattice IS the
  parity code lifted; the even-sum law IS the parity-check.
- **FC2**: `Λ_A(H8) ∩ {‖v‖²=4} = 240` — the octavian root-doubles
  verbatim; `Λ_A(H8) ⊂ D8` index 8; `det Λ_A(H8) = 256`, our Λ has
  `|det| = 1` — E8 is the unimodularization `Λ_A(H8)/√2`.
- **FC3**: one floor down, `Λ_A([4,3,2]) ∩ {‖v‖²=4} = 8+16 = 24` — the
  Hurwitz units' doubles are the parity code's norm-4 vectors. The same
  law at shell-4 as shell-8.

## The tower is dual-pivoted

```
codes:   F_2^8  ⊃  [8,7,2] parity  ⊃  [8,4,4]  ⊃  0
duals:     0    ⊂   {0,1^8} rep    ⊂   [8,4,4]  ⊂  F_2^8
                                      ^^ self-dual
```

`[8,7,2]⊥ = {0,1⁸}` (repetition); `[8,4,4]⊥ = [8,4,4]` — the tower's
middle rung is the **unique self-dual point**, and it's exactly the rung
where the lattice becomes unimodular (`E8* = E8`). Code self-duality
and lattice unimodularity are the same fact at the pivot.

## Why J is words (answered)

J = stab(D8) = W_L ∩ W_R has no generator-level presentation inside
either copy because **it belongs to a different code level**: W_L's
generators live on the H8 (self-dual) rung; J lives on the parity
rung. The intersection's elements are *words* descending one code level
— the same reason the 240 are words over the substrate rather than
atoms. The index `[W_L:J] = 135` = `|Λ/2Λ singular pts|` counts the
even index-2 sublattices = the orbit of the parity-rung inside the
self-dual rung.

## The γ certificate status

- **No rational law**: the frontier sequence satisfies no low-order
  2-step recurrence (max residual 37458) — the growth series is not
  rational, so λ is not the pole of a finite recurrence.
- **Mechanism conjecture** (reading tier): the doubled Schreier graph
  of J-cosets has per-side forward-degree saturating at 4 (measured
  degree hist {2:8, 3:56, 4:71} on the L-side); at depth the orbit
  frontier behaves as the boundary of a 4-branching forest ⇒
  λ → max forward-degree = 4 ⇒ **γ = ln 4 = 2 bits/step**.
- Open for a true certificate: a finite-state presentation of the
  braid's Schreier graph (cone types), or a direct algebraic model of
  the exotic leg.

## Provenance

- `THE-FLOOR-CODES.probe.js` — 5/5 GREEN.
- Builds on: THE-INHERENT-CODE, THE-GAMMA-FORM, THE-TWO-LATTICES,
  THE-HAMMING-SYNDROME; the n=4 law is the parent repo's 2T.
- Commit: this stone.
