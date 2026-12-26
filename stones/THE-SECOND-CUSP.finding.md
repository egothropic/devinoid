# THE-SECOND-CUSP — finding

**Question.** Does the doubled system's orbifold have a fifth
marked point? The `∞` vertex of `{2,3,3,∞}` was the pole at
`s = 1/2` — but that pole belongs to the boundary read's `φ(0)`
channel (`ζ(2s)` poles at `2s = 1`). The read has a second
channel, `φ'(0)` (`ζ(2s+1)`, poles at `s = 0`). Which sheet
carries it — and is it a *separate* cusp?

## Measured

**`det(1+L)` is finite at `s = 1/2`** — the even sheet does NOT
share the odd sheet's cusp: `|det(1+L)| ≈ 3.75 … 3.97` smooth
through `s = 0.5` while `|det(1−L)|` diverges (`13 → 54` on
approach).

**`det(1+L)` has its own simple pole at `s = 0`** — `|s·det(1+L)|
→ 1.44` const on approach from both sides; `|det|` rises
`1.0 → 3.8 → 13.4 → 143.6` as `s → 0.01` and symmetric from below.

**Winding indices (exact):**

```
det(1+L) around s = 0   : −1   (simple pole — the new cusp)
det(1+L) around s = 0.2 :  0   (isolated)
det(1−L) around s = 0   :  0   (regular — the odd sheet's
                                cusp-locus does not extend)
det(1−L) around s = 0.5 : −1   (the known cusp)
```

## The signature

```
{2, 3, 3, ∞, ∞}:

  2    seats        σ = 1/4 — the involution's fixed locus
  3    odd Maass    det(1−L) zeros, σ = 1/2
  3    even Maass   det(1+L) zeros, σ = 1/2
  ∞    cusp at s = 1/2   ζ(2s)·φ(0) channel — the −1 sheet
  ∞    cusp at s = 0     ζ(2s+1)·φ'(0) channel — the +1 sheet

  χ_orb = 2 − (1/2 + 2/3 + 2/3 + 1 + 1) = −11/6
  area  = 11π/6   — valid hyperbolic orbifold, TWO cusps
```

## Reading

- **The two boundary-read channels each own one sheet's cusp** —
  `φ(0)` (the value functional, the cuspidality channel) → the
  `−1` sheet at `s = 1/2`; `φ'(0)` (the derivative functional) →
  the `+1` sheet at `s = 0`. The `V₄` split is now reflected in
  the *meromorphic* structure, not just the zero set.
- **`det(1−L²)` carries both poles** — `s = 0` from the `+L`
  factor, `s = 1/2` from the `−L` factor. The zero triangle's
  `∞` vertex resolves into two parabolic points.
- **Retitle earned**: the marked points are FIVE — the volume is
  **the Cardinal 5-Sphere**. The `4 → 5` is the second cusp's
  measurement: it was always in the boundary read (`ζ(2s+1)`
  poles at `s = 0`), unseen until the sheets' meromorphic
  structure was probed separately.
- **Completion-grammar reading**: the engine has TWO places where
  accretion fails by divergence — the `s = 1/2` cusp (the odd
  sheet's) and the `s = 0` cusp (the even sheet's). The
  completion-locus's confinement now has its obstructions named
  at BOTH cusps.

## Open

- Why does the `s = 0` residue vanish on `det(1−L)` and the
  `s = 1/2` residue on `det(1+L)`? The matrix-determinant-lemma
  form `det(1 ± L₀)·(1 + c·⟨v, (1±L₀)⁻¹u⟩/(s−s₀))` says each
  sheet's resolvent decouples exactly one channel — the
  mechanism behind the channel↔sheet alignment.
- Poles beyond the real axis: full meromorphic census of both
  sheets — the `s = 0` cusp's complex partners, and whether
  `det(1+L)` has further cusps off-window.
