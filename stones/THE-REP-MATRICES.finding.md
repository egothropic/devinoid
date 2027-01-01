# THE REP MATRICES — finding

*Probe: `THE-REP-MATRICES.probe.js` — 8/8 green. Built on organs `gl32.js` (NEW — shared group machinery) + `neg7-ring.js`. Follows THE-GROUP-FOURIER through the door the √7 badge opened.*

**The complex 3-dim rep of GL(3,2) is built — from inside the group algebra, with no import — and its mod-α reduction lands element-wise on the corpus's own binary matrices.** The binary atlas is literally the shadow of the rep at the prime over 2; this stone walks the door in both directions.

## What was measured

**RM1** — 336 (2,3,7) Hurwitz triples (x² = y³ = (xy)⁷ = 1) live in the enumerated group.

**RM2** — the χ₃ central idempotent e = (3/168)Σχ₃(g⁻¹)g — coefficients already in `neg7-ring` — projects the regular rep onto a **9-dim isotypic component** = M₃(ℚ(√−7)) = V₃ ⊕ V₃ ⊕ V₃.

**RM3** — an order-3 projector p₃ = (1+s+s²)/3 (s ∈ 3A) cuts a **minimal left ideal** — the rep space, dim 3. (Rank-1 because χ₃(3A) = 0 forces eigenvalues {1,ω,ω²}.)

**RM4** — char polys per class, exact:

| class | char poly | eigenvalues |
|---|---|---|
| 1A | (x−1)³ | {1,1,1} |
| 2A | (x+1)²(x−1) | {−1,−1,1} |
| 3A | x³−1 | {1,ω,ω²} |
| 4A | (x−1)(x²+1) | {1,i,−i} |
| **7A** | **x³−αx²+ᾱx−1** | **ζ₇^1, ζ₇^2, ζ₇⁴ = QR(7) — the doubling cube** |
| 7B | x³−ᾱx²+αx−1 | ζ₇^3, ζ₇^5, ζ₇⁶ |

The 7-class matrix's eigenvalues are the corpus's own doubling-cube exponents — certified inside `neg7-ring` without ζ₇ ever appearing.

**RM5** — tr(ρ(g)) = χ₃(g) on every class — this IS the 3-dim irrep.

**RM6 — THE DOOR.** After lattice saturation (below), all 168×9 entries are integral in ℤ[α]. Reduction mod α (the prime over 2 — residue field **𝔽₂**) gives a map ρ₃ mod α : G → GL(3,2) measured as a **homomorphism, equal to the contragredient (transpose-inverse) rep composed with conjugation by element 307**: ρ₃ reduces to the *dual* — so the conjugate pair splits the door: ρ₃̄ mod α ≅ V, ρ₃ mod α ≅ V*. **The corpus's binary matrices are the shadow; the lift lands on them element-wise.**

**RM7** — the pair is genuinely complex: χ₃(7A) = α ≠ ᾱ = χ₃(7B); the two 7-classes the GROUP-FOURIER stone found are exactly where the pair separates.

## The machinery that had to be invented

- **Lattice saturation over ℤ[α]** — the idempotent basis has denominators (powers of 2 — the only bad prime). The ℤ[α]-module R·{g·u} is G-invariant by construction; basis refinement by Euclidean rounding terminates because det-norms descend through integers. *Two findings inside the finding:* the field's integers are ℤ[α] **not** ℤ[√−7] (the latter is an index-2 sublattice — an element (a+b√−7)/2 is integral iff a ≡ b mod 2), and naive nearest-point rounding to the wrong lattice leaves norm-1 "fractional" parts that cycle forever.
- **Exact linear algebra over `neg7-ring`** — Gaussian elimination, 3×3 determinant, Cramer solve via conjugate-division (x/y = x·ȳ/N(y)) — all in BigInt.

## The door, restated

```
rho_3 : GL(3,2) -> GL(3, Z[alpha])        [this stone, built in-house]
        |
        |  mod alpha   (alpha.abar = 2 — the split prime)
        v
binary GL(3,2) on F_2^3                  [the corpus's substrate]
        = the CONTRAGREDIENT of the natural rep, up to inner automorphism
```

The corpus's own vocabulary: **mod-α reduction IS the char-2 residue descent** — the binary-i register (where −1 = the anti-diagonal J and i its order-4 root) is literally the rep ring read at the prime over 2. The path was found through the binary-i matrix itself.

## The honest bound

Same as GROUP-FOURIER: |G| = 168, mechanism-tier. The ρ₃ basis is non-canonical (any equivalent integral basis passes); the measured automorphism class (dual∘inner) is basis-dependent in the inner factor, canonical in the dual factor.

## Next

- **Fourier sampling**: with ρ₃, ρ₃̄ in hand, the full nonabelian transform F(g) = ⊕_ρ √d_ρ ρ(g) — needs the same construction for 6, 7, 8 (all integer-valued characters → over ℚ(√−7) directly).
- **The intertwiner**: conjugate ρ₃̄ to ρ₃·(contragredient) — the matrix realizing the duality lives in the ring.
- The Eisenstein composite ℚ(√−3,√−7): order-3 eigenbases (ω) seated jointly — the second hinge, still unopened.
