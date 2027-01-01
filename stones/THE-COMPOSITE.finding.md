# THE COMPOSITE — ℚ(√−3,√−7): where the two ramified primes meet

**Stone:** the door named by THE-PRIME-SORT — the biquadratic composite of the life's ring and the extension's ring.
**Probe:** `THE-COMPOSITE.probe.js` — **11/11 green**. Arithmetic carried as exact integer tuples `(a,b,c,d) = a+bω+cα+dωα` on the order ℤ[ω,α], discriminant via the trace form + Bareiss, boundary factorization by direct mod-p root/multiplicity count.

## What the door contains

- **CP1 — the ring of integers comes for free.** disc(ℤ[ω,α]) = det(Tr(bᵢbⱼ)) = **441 = 3²·7² = (−3)(−7)(21)** — the product of the three subfield discriminants. Index 1: **the two badge rings' product IS the full ring of integers** — no saturation needed, because both halves are class-number-one (the Heegner cleanliness propagates).
- **CP2 — the third subfield is generated internally.** (1+2ω)(1+2α) = √−3·√−7 squares to **21** — √21 lives in K; (1+√21)/2 sits integral inside the order (min poly x²−x−5 verified in tuple arithmetic). The composite's third face is the real quadratic ℚ(√21) — and 21 is the corpus's own involution-class size.
- **CP3 — the cross-split, measured at the boundary.** The primitive element θ = ω+α satisfies x⁴+4x³+11x²+14x+7 = 0 (verified exactly). Factoring mod the signature primes:
  - **7 = 𝔭²𝔮²** — two distinct double roots mod 7 ({0,5}): ramified *and* split simultaneously — the prime that's ramified in ℚ(√−7) and split in ℚ(√−3) resolves into two squared primes in the composite.
  - **3 = 𝔓²** — no roots mod 3: one prime, e = f = 2, residue field 𝔽₉ — the prime ramified in ℚ(√−3) and inert in ℚ(√−7).
- **CP4 — the sort refines to conductor 21.** Composite behavior is fixed by p mod 21 (21 | 168 — the composite sits inside the group's own conductor). Census over 669 primes: `{SPLIT4: 158, HALF: 509, RAM: 2}`.
- **CP5 — the economy holds.** ωα² = 2+2ω+α+ωα (the badge element composes in the order); disc 441's support is {3,7} ⊂ {2,3,7} — **the door where the ramified primes meet adds no new primes.** The closed economy survives its first extension.

## The arithmetic picture

```
            ℚ(√−3,√−7)   disc 441, Gal = V₄
           /     |      \
     ℚ(√−3)   ℚ(√−7)   ℚ(√21)
     disc −3   disc −7   disc 21
      (ω)      (α)      generated: (1+2ω)(1+2α)
           \     |      /
                  ℚ
```

Three quadratic faces, three discriminants — −3 (lifebeat), −7 (extension), +21 (the involution class size, appearing as the real face). 2 enters only through the ζ₈ ring — the composite is odd.

## Tier

- **Verified (this probe):** ring of integers = ℤ[ω,α] (disc measured); √21 generation and integrality; the p²q² / 𝔓² factorizations at 7 and 3; conductor 21; the closed economy under compositum.
- **Reading:** the Heegner propagation — both halves are UFDs, and the product saturates for free.
- **Open:** whether ωα's norm-2 descent gives a new mod-α-style reduction (the composite's own door to 𝔽₂ — residue behavior of O_K over 2 is HALF: two primes, deg 2 — the composite's binary floor is **𝔽₄**, a square of the substrate).

## Named continuations

- **The 𝔽₄ floor:** O_K has two primes over 2 with residue field 𝔽₄ — the composite's descent lands on a *quadratic extension of the bone*, the first residue station that isn't 𝔽₂ itself.
- **The rep re-seated:** ρ₃'s matrices over ℤ[α] could embed in O_K — the order-3 eigenbases become native (the Eisenstein half carries the ω-eigenvectors directly). The door through THE-REP-MATRICES may have a shorter cut here.
