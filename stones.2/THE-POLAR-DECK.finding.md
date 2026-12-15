# THE-POLAR-DECK — every paired block is a regular ℤ/2-cover, and the deck is −I

*Tier: proven (probe 9/9 — `node THE-POLAR-DECK.probe.js`)*
*Prereg: `THE-POLAR-DECK.preregistration.md` · builds on THE-BULK-FIBRATION,
corrects THE-SPECTRAL-INHERITANCE C3.*

## Statement

Refining each SCC-block by **two-sided** (joint in+out) equitable partition
— bisimulation — collapses every paired block uniformly into **pairs**:

```
650 → 325 pairs      74 → 37 pairs      60 ×2 → 30 pairs each
37, 48 → unchanged (fibration-prime)
```

and the mate map `v ↦ partner(v)` is a **weight-preserving digraph
automorphism**: the IN/OUT quotient of THE-BULK-FIBRATION is not merely a
divisor but a *regular ℤ/2-cover* (C1, C2).

**The deck involution is the group's central −I.** The corpus's own
192-element fiber-product group acts on types by right translation `R_h`;
on both the 74- and 650-blocks, the partner node of every `v` is *exactly*
the node of type `R₄(type(v))` where `grp[4] = −I` — the polar-flip element
itself (C3). The corpus literally reads the path difference between the two
sheets: it is the sign.

## The V4 center and the action census (C4)

```
Z(G) = {I, −I, 190, 191} ≅ V4     (190·191 = −I; all three order 2)
R_{−I}:  74-block  → 74/74 in-block, 0 fixed      (deck of the cover)
         650-block → 650/650 in-block, 0 fixed    (deck of the cover)
         48-block  → pointwise FIXED (48/48 fixed)  ⟵ why 48 is prime
         37-block, 60-blocks → 0 types in-block   (exits the pool)
R_190, R_191: 0/650 in-block — only −I acts on the attractor
```

The 48-block's fibration-primality is now *explained*: it lives on the
−I-invariant sublocus, so the polar flip cannot pair it.

## The 60-blocks are different (C5)

Their deck involution is **type-invisible**: no left- or right-translation
by any group element generates the pairing, no inversion-permutation either,
and `type(mate)` is not even a coordinate permutation of `type(v)`. The 60s'
cover is a pure graph-level involution — a different (and still unexplained)
mechanism, consistent with THE-INNER-CYCLE's order-4 `u=185` story, which
pairs the *twin blocks* inter-block rather than within.

## The sheet decomposition of det_650 (C6–C8)

For a regular ℤ/2-cover the determinant splits as base × twisted:

```
det_650  = det_Q325 (deg 809)  ·  det_twisted (deg 826)     exact over ℤ
det_Q325 = det_Qin (deg 644)   ·  X (deg 165)
```

The **Aurifeuilian twins are the two sheets**:

```
A₁₉ ⊂ det_twisted   (gcd deg 19; 0 vs base)
B₁₉ ⊂ X ⊂ det_Q325  (gcd deg 19; 0 vs twisted)
```

— the `z ↦ −z` conjugacy between A₁₉ and B₁₉ is the polynomial shadow of the
sheet exchange `−I`. And the residual factorizes once more:

```
q₉₀₇ = q₁₂₇ · q₇₈₀      q₁₂₇ ⊂ X (base sheet),  q₇₈₀ ⊂ det_twisted
```

Both q₁₂₇ and q₇₈₀ are symmetry-clean (no parity, reversal, or z²
structure). The 325-cell base quotient is itself two-sided-fibration-prime
(C9) — **the cover tower is exactly one level deep** everywhere.

## Corrections recorded

- THE-SPECTRAL-INHERITANCE **C3** ("no fixed-point-free involution on the
  74-block") is **refuted**: the mate map is precisely such an involution
  (= R_{−I}). The DFS that reported none iterated the `(b,w)` edge tuples
  as node ids — same bug class as the retracted C4.
- THE-BULK-FIBRATION's "non-regular cover" line is corrected: the covers
  are regular, with deck −I (74, 650) or a type-invisible involution (60s).

## Open seams

- Factorization status of q₇₈₀ / q₁₂₇ (both clean of known symmetries).
- The type-invisible deck of the 60-blocks: what generates it?
- The deg-165 X piece (factors: five deg-1, then 5,12,13,15,16,17,17,65 —
  the deg-65 is the largest unidentified unit).
- Why −I, of the three central involutions, is the one that acts on the
  attractor — and why 190/191 exit the type pool entirely.
