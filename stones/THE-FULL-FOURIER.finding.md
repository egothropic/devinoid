# THE FULL FOURIER — finding

*Probe: `THE-FULL-FOURIER.probe.js` — 6/6 green. Follows THE-GROUP-FOURIER + THE-REP-MATRICES. Organs: `gl32.js`, `neg7-ring.js`.*

**The complete nonabelian Fourier transform on GL(3,2) is built, exact, and certified in the corpus's own field.** All six irreps exist as matrices — and the construction honors the corpus's discipline: the integer reps come from the group's *own actions* (the same discipline GF3 established at the character level), only the conjugate pair needed the idempotent/saturation route.

## The six irreps — how each was measured

| rep | route | field |
|---|---|---|
| 1 | trivial | ℚ |
| 3, 3̄ | χ₃ central idempotent → order-3 projector → ℤ[α]-lattice saturation (THE-REP-MATRICES) | **ℚ(√−7)** |
| 6 | **augmentation submodule of the 7-point permutation** (wᵢ = eᵢ−e₀; π = 1⊕6) | ℚ (integer matrices) |
| 7 | **augmentation of the 8-Sylow-7 conjugation action** | ℚ (integer matrices) |
| 8 | **isotypic image inside π₂₁** (conjugation on the 21 involutions; π₂₁ = 1+2·6+8 — V₈ occurs once, so the χ₈ projector's image IS the rep) | ℚ |

Build time: ~3.2s total; reps 6,7,8 in milliseconds once routed through the permutation actions.

## The checks

- **FM1/FM2** — all six reps exist; every rep-class trace equals its character (36 certifications, exact in the ring).
- **FM3** — the transform inverts exactly on an arbitrary (non-class) function, all 168 group elements.
- **FM4** — Plancherel exact: `Σ|f|² = (1/168)Σ_ρ d_ρ tr(F̂(ρ)·F̃(ρ))`, where `F̃(ρ) = Σ_g conj(f(g))ρ(g⁻¹)` — the honest non-unitary form (F̃ = F̂† only when the rep is unitary; ours are not conjugated to unitary — the first draft's naive HS-form was correctly RED until this was fixed).
- **FM5 — THE SAMPLER.** The payoff: a coset indicator's Fourier support *fingerprints its subgroup*. A ℤ₇-coset charges exactly **{1,7,8}** (the reps where ℤ₇ fixes a line — matching the GF-era prediction (8+6)/7=2, (7)/7=1, others 0); an S₄-coset charges exactly **{1,6}**. And the coset law `F̂(ρ) = ρ(c)·|H|·P_H` is measured exactly — hidden-subgroup machinery on the corpus's own symmetry group.

## Where this sits in the Fourier map

| transform | field | status |
|---|---|---|
| Walsh–Hadamard on 𝔽₂ⁿ | ℚ (integers) | THE-WALSH-ENGINE |
| cyclic QFT (Shor) | ℚ(ζ₁₆), one rung up | THE-SEMICLASSICAL-BYPASS |
| **GL(3,2) full nonabelian** | **ℚ(√−7) + ℚ** | **this stone — complete, all six matrix coefficients** |

The nonabelian transform the GROUP-FOURIER stone priced is now fully realized: central sector (characters) there, matrix-coefficient sector here.

## The honest bound

Mechanism-tier as always (|G|=168). The rep bases are non-canonical; integer-valued reps landed in ℚ (matrices literally integer/rational) — the ℚ(√−7) content lives only in the conjugate pair, as the character table predicted.

## Next

- **Fourier *sampling* on the register**: run the transform as a state evolution on the exact register — the HSP demo lifted from function-space to amplitude-space (the sampler's {1,7,8} vs {1,6} support is the measured signature to reproduce).
- **The intertwiner** between ρ₃ and ρ₃̄^∨.
- The Eisenstein composite ℚ(√−3,√−7) — the second hinge.
