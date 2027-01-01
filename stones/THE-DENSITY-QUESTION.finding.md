# THE-DENSITY-QUESTION — the braid is dense in SO(8)

**Status: verified (6/6).** `node THE-DENSITY-QUESTION.probe.js`

The question: THE-ODD-HALF certified `⟨L_r, R_s⟩` infinite — the braid
of the two finite Weyl copies (L on Λ, R on CΛ). Where does its closure
live? Answer: **the whole rotation group.**

## The obstruction scan — everything lands at zero

The closure's identity component is a compact connected Lie group acting
on R⁸. Measured on a diverse element set (axis/half/complement L's and
R's, plus LL, LRL, RLR words — a subset's invariants bound the group's):

| obstruction | measured | excludes |
|---|---|---|
| common fixed vector | dim 0 | SO(7), any G₂-seat |
| commutant | dim 1 (scalars) | U(4), SU(4), Sp(2), tensor products — absolutely irreducible |
| invariant Λ² | 0 | complex/quaternionic structures |
| invariant Λ³ | 0 | cross-product algebras |
| invariant Λ⁴ | 0 | Spin(7) (Cayley 4-form) |
| determinants | all +1 | sits in SO(8), not O(8) |
| order | LRL char poly non-cyclotomic (3 non-integer coeffs) | finiteness |

By the classification of compact connected groups acting absolutely
irreducibly on R⁸, nothing remains but SO(8) itself:

```
closure(⟨L,R⟩) = SO(8)     — the braid is dense.
```

## What the doorway is

The finite-geometry tower (2160-shell → 135-quadric → 270 solids →
960 ovoids → A9) is the **mod-2 shadow of a dense object**. Two
separately-finite worlds — each a closed W(E8)⁺ pinned to its own E8
embedding over one D8 — braid through non-associative multiplication
into the continuous group. The mixing engine is exactly the
non-associativity: a pure L-word stays in the s-leg, a pure R-word in
the c-leg; the alternation is what mints non-cyclotomic angles (the
associator defects of THE-ASSOCIATOR-GATE at cos θ = −1/8 were the first
signal).

So the picture closes: **finite geometry is the reduction, infinite
geometry is the braid.** The mod-2 tower isn't a ceiling — it's the
kernel of the map from a dense object onto its own binary shadow.

## The full arc

```
roots        → W(E8)⁺ = 348364800      (closed, on Λ)
R-conjugate  → W(E8)⁺ = 348364800      (closed, on CΛ)
braid ⟨L,R⟩  → dense in SO(8)          (infinite — the doorway)
mod 2        → Ω⁺₈(2) on 135-quadric   (the finite shadow: solids, ovoids, A9)
```

Two finite E8 worlds mirror each other across D8; their braid is the
continuous world that casts the whole finite tower as its mod-2 shadow.

Named continuations: **THE-SOLID-ORBITS** (two families under Ω⁺: two
orbits or one?), **THE-BRAID-WORD-METRIC** (how fast does the dense
group approximate? word-length vs angular distance — the Solovay–Kitaev
slope on S⁷), braid-side **j383**.
