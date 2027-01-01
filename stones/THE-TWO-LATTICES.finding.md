# THE-TWO-LATTICES — Λ ∩ C·Λ = D8, the two classical E8 extensions

**Status: verified (5/5).** `node THE-TWO-LATTICES.probe.js`

Named thread after THE-RIGHT-MULT-GROUP (the conjugate Weyl copy on the
+parity shell): what *is* the shared sublattice under the 1136 common
shell points?

## The answer

```
Λ ∩ C·Λ  =  D8   (index 2 in each E8)
Λ        =  D8 ⊔ (h  + D8)      h  = (+½,−½⁶,+½)
C·Λ      =  D8 ⊔ (h̄ + D8)      h̄ = (−½,+½⁶,−½)  = conjugate of h
```

The two conjugate E8 lattices are verbatim the **two classical E8
extensions of D8** — the unique index-2 sublattice they share, completed
by the two conjugate half-odd cosets. Conjugation acts on the lattice
exactly by swapping which half-odd extension is taken.

## Measurements

- **S1** — `(CΛ)⁻¹Λ` has denominators {1,2}; the integer-solution
  condition mod 2 is a single bit: **coefficient of h even**. All
  intersection vectors are integer-coord, even-sum — the D8 law. So the
  intersection is index 2 in each, and is *literally* D8.
- **S2** — `h ∈ Λ\CΛ`, `h̄ ∈ CΛ\Λ`: the coset reps are conjugates.
- **S3** — the shared 1136 (`16 axis + 1120 half-4-set`) all land
  `2v ∈ Λ ∩ CΛ`, and `2·shared = {±2e_i} + {±1⁴}` — **the D8 second
  shell verbatim** (norm²-4, even-sum). 16 + 1120 = 1136.
- **S4** — the quarter families split along the cosets: all 1024
  L-quarter doubles ∈ Λ\CΛ; all 1024 R-quarter doubles ∈ CΛ\Λ. The
  parity bit from THE-RIGHT-MULT-GROUP *is* the choice of E8 extension.
- **S5** — 2000 sampled Λ elements: every one integer-even-sum XOR
  half-odd, never mixed — `Λ = D8 ⊔ (h+D8)` as a set law.

## What this does to the picture

- The "mirror twins" of THE-RIGHT-MULT-GROUP are now named: **two E8's
  over one D8**, differing only in which half-odd coset completes the
  root lattice. Their shared shell is the D8 second shell; each adds its
  own 1024 half-odd vectors to reach 2160.
- The mod-2 story (THE-2160-CODE) sharpens: `Λ/2Λ` and `CΛ/2CΛ` are
  *the same F₂⁸ quadratic space on the D8 part* — the two lattices differ
  only in the sign of the half-odd direction, which mod 2 is invisible.
  Both Weyl copies act on the same 135-quadric.
- Triality's shadow: D8's two half-odd extensions are the two chiral
  spinor weights (8_s, 8_c). The L/R multiplication groups realizing the
  two E8's on the two spinor cosets is the D8-triality structure surfacing
  inside the substrate.

## The ledger

```
shell-1  240   roots           = E8₁ (alphabet, both copies)
shell-2  2160  L-orbit = D8₂ ⊔ h-coset-vectors
               R-orbit = D8₂ ⊔ h̄-coset-vectors
               shared  = D8 second shell (1136) verbatim
Λ ∩ CΛ         = D8, index 2, h-coefficient even
```

Next named: **THE-TRIALITY-MAP** (the third leg — is there an S₃
exchanging L/R/C orbit worlds? the D8 picture says vector/spinor± are
the three cosets over D8: D8 itself, h+D8, h̄+D8, and the fourth coset
1-form… the 4-element quotient (Z2)²?), **THE-QUADRIC-POINTS**
(what the 135 classes are as D8/E8 objects).
