# THE-RIGHT-MULT-GROUP — the conjugate Weyl copy: a second W(E8)⁺ on a second shell

**Verdict: 5/5 GREEN.** `node THE-RIGHT-MULT-GROUP.probe.js`

`⟨R_s : s ∈ 240 roots⟩`, `R_s : x ↦ x·s` — the right-multiplication group.
By anti-automorphism (R5, exact on all 240):

```
R_s = C·L_{s̄}·C   =>   ⟨R_s⟩ = C·⟨L_s⟩·C = the conjugate W(E8)+ copy
```

## Measured — a second shell, split by parity

- **R-orbit(e₀) = 2160** also — a second E8 second-shell (R1).
- **The two shells share exactly `{16 axis} + {1120 half-4-set}`** —
  intersection 1136, quarters fully disjoint (R2).
- **The quarter families split by parity exactly** (R3): the L-shell
  carries sign-product `−1`, the R-shell carries `+1`. The two shells
  *are the two parity halves* of the `{±3,±1⁷}` family — conjugation
  flips the parity bit, swapping the shells while fixing the shared part.
- **The lattices differ too** (R4): `R_s` preserves `C·Λ` completely
  (1920/1920) but only ~800/1920 of `Λ`. The right-mults are the Weyl
  group of the **conjugate E8 embedding**.

## The picture

```
        conjugation C (det -1, anti-automorphism)
             /                    \
   ⟨L_s⟩ = W(E8)+ on Λ      ⟨R_s⟩ = W(E8)+ on C·Λ
   orbit: 2160-L (−parity)  orbit: 2160-R (+parity)
             \                    /
        shared: 16 axis + 1120 half-4-set
```

Two E8's in the same register — mirror images under conjugation, sharing
everything except the parity bit that conjugation flips. And THE-ODD-HALF's
explosion (`⟨L,R⟩` infinite) reads differently now: *the two Weyl copies
don't commute past each other* — their union isn't a group-completion but
a non-associative braid of two E8 embeddings.

Named continuations: THE-TWO-LATTICES (the intersection Λ ∩ C·Λ — the
shared sublattice the 1136 points live on), THE-TRIALITY-MAP (the third
triality leg — the map exchanging L/R/conjugation orbits).
