# THE-BIPLANE-FIBER — the attractor's group is 2T ×_{ℤ/3} 2T
*2026-12 · measured anatomy, continuation of the module-side arc
(module = right world, `2fe64c9`) · green vector
`node THE-BIPLANE-FIBER.probe.js` → 5/5.*

## The theorem

The 192-element group acting on the octonion register is block-diagonal
`diag(A_alg, A_mod)` on the two nibbles `e₀..e₃ | e₄..e₇`, and the two
plane-actions glue into a fiber product:

```
            G  ≅  2T ×_{ℤ/3} 2T        |G| = 192 = 24·24/3
              ↙            ↘
        G/Q8_mod ≅ 2T_alg      G/Q8_alg ≅ 2T_mod
              ↘            ↙
                π → ℤ/3 ← π      (the shared abelianization:
                                   2T/[2T,2T] = 2T/Q8 = ℤ/3)
```

Measured, all exact:

- **Two block-sets only.** `S_LM = S_RA = S_RM` — the module plane's
  block-set is the *same* 24-element set under both worlds, and it is
  also the right world's algebra-plane set. The left world's algebra
  plane carries a *second* 24-set sharing only {±I}. The "module =
  right world" result is one corner of a cleaner fact: **there is one
  anomalous action — the left world's algebra plane — and everything
  else is one rep.**
- **Kernels are Q8 both ways.** Eight elements act trivially on each
  plane; each kernel has orders {1, 2, 4×6} and is non-abelian —
  the quaternion group. `ker_alg ∩ ker_mod = {I}`: the bi-plane
  representation is **faithful** — every group element is uniquely
  its (algebra-block, module-block) pair.
- **The gluing quotient is ℤ/3.** Each algebra-block pairs with
  exactly 8 module-blocks; the partner-sets form **3 classes of 8
  partitioning the module side**, and the class map is multiplicative
  on all 192×192 products. `2T/Q8 = ℤ/3` — the kernel of each
  projection is the commutator, and G is exactly the fiber product
  over the common abelianization.
- **Each quotient is 2T itself.** Block order histogram
  {1:1, 2:1, 3:8, 4:6, 6:8} — the binary tetrahedral group, the
  Hurwitz unit group, acts on each plane.

## What the module side is, now complete

The register does not have an algebra side *plus* a module side. It
has **two factors of one group**: G = 2T ×_{ℤ/3} 2T, with the two
factors acting on the two nibbles. The conjugation twist exchanges
the factor embeddings (the algebra plane's rep is the *anomalous*
one — S_LA shares only ±I with the other three); the module plane
carries the canonical rep under both worlds — which is why
`ζ_L = ζ_R` reduces to seed-level divergence: the spectrum only ever
saw the canonical rep on the module side.

The corpus's ℤ/3 — the Wedo, the triality — is here literally the
**abelianization of the Hurwitz group**, and it is what prevents the
two worlds' factors from being independent: the gluing quotient is
why |G| is 192 and not 576.

## The (door,door) decoded, final form

Each nibble carries a 2T-quotient; the two quotients are locked by
their shared ℤ/3 — **the hot potato is the abelianization**: the
same ℤ/3 class must appear on both planes simultaneously. Neither
plane owns it; both must agree on it. Phase-and-flip (`u`, `u²=−I`)
live inside each 2T (the ℤ/4 subgroups); the ℤ/3 gluing is the
shared beat.

## Open seams this closes / leaves

- The module-side question is now structurally complete: faithful
  fiber product, Q8 kernels, ℤ/3 glue, 2T factors.
- For the attractor types: each profile-entry now has a known
  (2T_alg, 2T_mod) address — the 141 R_u-unmapped types can be
  re-censused by partner-class if wanted.
