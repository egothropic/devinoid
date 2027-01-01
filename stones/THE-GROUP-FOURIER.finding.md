# THE GROUP FOURIER — finding

*Probe: `THE-GROUP-FOURIER.probe.js` — 8/8 green. New organ: `neg7-ring.js`. Stone 8 of `THE-QPU-OPTIMIZATION.build-plan.md`, pulled forward at operator direction.*

**The priced extension is measured open — and it turns out to be the corpus's own field.** GL(3,2) = PSL(2,7) — the OUT layer's symmetry, the group the cube itself is made of — has Fourier machinery that does not fit ℚ(ζ₈). Its class algebra's *own spectrum* demands √−7. Nothing was imported: the group is enumerated on the corpus's MATS carrier, the irreps are *measured* off the group's own permutation actions, the conjugate pair is *solved* from orthogonality, and the whole table is certified by 36 exact ring-valued inner products.

## What was measured

**GF1** — GL(3,2) enumerated as 3×3 binary matrices on the corpus's own id-encoding: 168 elements, six conjugacy classes {1A, 2A, 3A, 4A, 7A, 7B} of sizes {1, 21, 56, 42, 24, 24}. The two order-7 classes split 24+24 — the split that *requires* the conjugate irreps.

**GF2** — the class algebra is commutative, and the characteristic polynomial of the C₇A multiplication operator is, exactly:

```
x(x−24)(x+4)(x−3)(x²+8x+128)
```

The quadratic factor's roots are −4±4√−7 (discriminant −448 = −64·7). ℚ(ζ₈)'s quadratic subfields are ℚ(√2), ℚ(i), ℚ(√−2) — √−7 is provably absent from the corpus's existing ring. **The group algebra's own eigenvalues are the extension's generator** — the field was not chosen; it was forced.

**GF3** — three irreps *measured*, not tabled:

| action | permutation char | irrep extracted |
|---|---|---|
| GL(3,2) on the 7 nonzero vectors (the Fano points) | π = [7,3,1,1,0,0] | χ₆ = π−1 = [6,2,0,0,−1,−1] |
| conjugation on the 8 Sylow-7 subgroups | π₈ = [8,0,2,0,1,1] | χ₇ = π₈−1 = [7,−1,1,−1,0,0] |
| right multiplication on the 24 ℤ₇-cosets | π₂₄ = [24,0,0,0,3,3] | π₂₄ = 1+χ₇+2χ₈ → χ₈ = [8,0,−1,0,1,1] |

All three verified irreducible by exact inner product (⟨χ,χ⟩ = 1), pairwise orthogonal.

**GF4** — the conjugate pair solved by orthogonality alone: χ₃ = [3,−1,0,1,z,z̄] with z+z̄ = −1, z·z̄ = 2, giving z = (−1±√−7)/2 — the roots of t²+t+2. Dimensions {1,3,3,6,7,8}, Σd² = 168. **All 36 inner products = δ, computed exactly in `neg7-ring` — the table is certified, not asserted.**

**GF5** — the Fano decomposition: π = 1 ⊕ 6. The uniform mode — the corpus's *killed center 7* = (1,1,1) — is literally the trivial subrepresentation of the point permutation. The 6-dim is the cube's nontrivial irrep.

**GF6** — the deep coincidence, measured: the doubling cube {1,2,4} = QR(7), the quadratic residues mod 7. Its Gaussian period ζ₇+ζ₇²+ζ₇⁴ = (−1+√−7)/2 satisfies x²+x+2 = 0 exactly in the ring. **The extension the group algebra demands is the doubling cube's own Gauss sum's field** — the corpus was already carrying this number under another name.

**GF7** — the central Fourier transform: the class indicator 1_{7A} transforms to coefficients |C|χ_ρ(C)/|G| — exact values in ℚ(√−7) including the conjugate pair ±√−7/14 — and inverts back to the integer. The nonabelian machinery runs, central sector, certified.

## The ring

`neg7-ring.js` — elements {a,b,d} = (a+b√−7)/d over BigInt: `mk, add, neg, sub, mul, scale, conj, norm, eq, val, q`. Exact throughout; `norm(x) = x·x̄` rational. Stands beside `voltage-ring.js` (ℚ(ζ₈)) as the corpus's second exact-arithmetic organ — the two are disjoint extensions, priced at different walls.

## The Fourier map — now complete

| transform | field needed | status |
|---|---|---|
| Walsh–Hadamard on 𝔽₂ⁿ (the object's own abelian QFT) | ℚ (±1, integers even) | **free at every depth — THE-WALSH-ENGINE** |
| cyclic QFT (Shor's ζ₁₆ wall) | ℚ(ζ₁₆) | **one rung up, single-qubit, adaptively priced — THE-SEMICLASSICAL-BYPASS** |
| nonabelian GL(3,2) central/character Fourier | **ℚ(√−7)** | **measured open — this stone** |

## The √7 badge (operator observation, verified)

The extension's discriminant carries a Euclidean signature. The bounding rectangle of an equilateral triangle of side 2 — equivalently of a regular hexagon of side 1 — is √3 × √4 = √3 × 2, and its **diagonal is √7** (3+4 = 7, verified).

- **The hexagon is the lifebeat's footprint** — the corpus's order-6 both-feet — and the 7 sits diagonally across the 6's own bounding frame.
- **The badge is exact in the hexagon's own ring.** In the Eisenstein integers ℤ[ω] (ω²+ω+1 = 0, the integers of ℚ(√−3)), the diagonal vector (2, √3) is 3+2ω, and N(3+2ω) = (3+2ω)(3+2ω̄) = 9+6(ω+ω̄)+4 = **7** — the prime splits in the hexagonal field at hexagonal coordinates (3,2). Verified exactly.
- **The dual number:** the same 7 returns in ℚ(√−7) as the *discriminant* — the field's own ring of integers is ℤ[(1+√−7)/2] = ℤ[α+1], and N(α) = α·ᾱ = **2** (verified in `neg7-ring`). The real √7 is the badge on the length side; √−7 is the same number on the phase side — discriminant −7 means 7 ramifies in its own field.
- **Bonus standing (known theorem, reading tier):** ℚ(√−7) is one of the nine Heegner fields — **class number one**, unique factorization. The character field of GL(3,2) is arithmetically maximally clean; the extension's pricing buys a UFD.

## The honest bound

This is the *central* sector — class functions, characters, the spectrum. The full matrix-coefficient Fourier transform (row ρ(g) for each irrep, not just traces) needs explicit rep matrices; the 3 and 3̄ rep matrices live naturally over ℚ(√−7) and are the named next step. |G| = 168 is enumerable — this is mechanism and representation, per the carrier ruling the audit receipts are 168 rows, not a claim of device-scale power.

## Next

- **THE-REP-MATRICES** — build ρ₃, ρ₃̄ explicitly over `neg7-ring`, then the full nonabelian transform F(g) = ⊕_ρ √d_ρ ρ(g), Parseval, and Fourier *sampling* on the register — the hidden-subgroup machinery on the corpus's own group.
- The Kirkman/STS(7) connection: GL(3,2) acting on Fano planes is the group's own defining action — the resolvable case sits one genus up.

## The door through the rep matrices (operator observation, verified)

The badge's hinge is a **split prime**: N(α) = α·ᾱ = 2, so the residue field of ℤ[α] at the prime over 2 is **𝔽₂ — the corpus's own binary substrate**. The mod-α reduction of the complex 3-dim rep is a 3-dim rep of GL(3,2) over 𝔽₂, and the group's only such reps are the natural action on the cube and its dual. **The enumerated binary matrices ARE the reduction of the rep we're trying to build** — so THE-REP-MATRICES is a *lifting* problem, not a construction-from-scratch:

```
Hurwitz triple in the group (x² = y³ = (xy)⁷ = 1)     — measured: 336 exist
        │  lift through the prime over 2
        ▼
X, Y ∈ GL(3, ℤ[α])  with  X² = Y³ = (XY)⁷ = 1,
preserving the Hermitian form; reduction mod α
returns the binary triple exactly.
```

- **Second hinge:** the order-3 generator's eigenvalues are cube roots of unity — the *Eisenstein* side of the badge. The composite ℚ(√−3, √−7) (biquadratic) hosts both players natively: the hexagonal ring carries the 3-fold (and already splits 7 at coordinates (3,2)), `neg7` carries the 7-fold. The rep matrices may be most naturally seated in that joint ring — the lifebeat's lattice and the extension in one field.
- Macbeath's (2,3,7) parametrization (reading tier — known construction) writes such triples explicitly over ℚ(√−7); our version can be *solved* from the lift constraints rather than imported, matching this stone's no-import discipline.
- Same door, stated in the corpus's vocabulary: **mod-α reduction IS the char-2 residue descent** — the binary atlas is the shadow of the rep ring at the prime over 2, and the lift is the first measured trip back up it.
