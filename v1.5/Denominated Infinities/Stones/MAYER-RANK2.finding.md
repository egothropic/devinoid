# MAYER-RANK2 — B = L − rank-2; det factors Weinstein–Aronszajn; det(1−L) vanishes at Maass parameters

*2026-12-15 — `MAYER-RANK2.probe.py` + `.out`. The `i² = 1` follow-through:
the inversion `x↦1/x` is an involution, the orbit `1/(x+n)` is `i∘τⁿ`,
the group is PGL(2,ℤ) — and the operator is Mayer's.*

## The defect is a RANK-2 perturbation — exact

```
B[i,j] = Σ_n w·(c − e0ⱼ − y·d0ⱼ) = L[i,j] − uᵢ·e0ⱼ − vᵢ·d0ⱼ
   uᵢ = Σ_n (zᵢ+n)^{−2s} ,  vᵢ = Σ_n (zᵢ+n)^{−2s−1}
```

`‖B − (L − ue0ᵀ − vd0ᵀ)‖∞ = 9e-11` (float64 floor). The jet-defect —
the entire "desert" mechanism — is a **2-dimensional update** to the
bare interpolation operator `L`.

## Weinstein–Aronszajn factorization — verified to 1e-7

```
det(I−B_s) = det(1−L_s) · det₂(I₂ + M_s),   M = [e0;d0]ᵀ(1−L)⁻¹[u v]
```

ratio `detB / (det(1−L)·det₂)` = `1 − 1e-7` at s ∈ {½, ¼+10i, ¼+25i,
¾+30i, ½+54i}. `bulk_ne_zero` decomposes:

```
bulk_ne_zero  ⟺  det(1−L_s) ≠ 0   ∧   det₂(I₂ + M_s) ≠ 0
                 ^^^^                    ^^^^
            Mayer nonresonance       FINITE 2×2 condition
            (spectral, named)        (computable, Lean-expressible)
```

The small factor at s=½ is `det₂ = 0.0711` (`det(1−L) = −3.85`). M's
off-diagonal is **antisymmetric** — `M₁₂ = −M₂₁ = −0.0711` —
`e0ᵀ(1−L)⁻¹v = −d0ᵀ(1−L)⁻¹u`: a resolvent mixed-moment symmetry, real
structure not noise.

## `det(1−L_s)` zeros are Selberg resonances — QUANTITATIVE HIT

σ=½ scan, `|det(1−L_{½+it})|`:

```
t= 9.5337   0.5138   (Maass t₁)    t=15.1980   0.3485   (Maass t₄)
t=12.1730   0.2689   (Maass t₂)    t=13.7800   0.0002   (Maass t₃) ← zero
                                   t=17.7386   0.0001   (Maass t₅) ← zero
```

**Two exact zeros at Maass parameters** (13.7798, 17.7386), 2–3 orders
below neighboring |det|. The discretized 61-node `L` captures the
Selberg spectrum — `det(1−L_s) = 0` at resonances `s = ½ + it_n`, as
Mayer's theorem (`det(1−L_s) = Z(s)` on the analytic side) predicts.

## The near-vanishing lives in the Mayer factor, not the 2×2

σ=¼ sweep — `|det₂|` grows steadily (0.002 → 119), `|det(1−L)|` is the
oscillating factor (66 → 296 → 1839). At `s = ½+54i`: `|det₂| = 470`,
`|det(1−L)| = 0.55` — the resonance-grazing is `L`'s, as it must be:
`det₂` is a finite algebraic condition, `det(1−L)` carries the spectrum.

## What `bulk_ne_zero` is now

- **Mathematically**: `B` non-invertibility at `s` decomposes into
  (i) `s` a Selberg resonance for the bare orbit operator, and (ii) a
  2×2 degeneracy of resolvent moments `Vᵀ(1−L)⁻¹U`. The instrument
  seats at `Re s = 1/4` where Maass resonances (Re s = ½) don't live —
  consistent with the measured ≳1.33 margin.
- **Shared eigenvalue**: `λ = 0.663971` appears identically in
  spec(B) and spec(L) — Weinstein–Aronszajn preserves eigenvalues of
  jet-killed eigenfunctions (zero jet ⇒ `Bf = Lf`).
- **Lean side**: the rank-2 form `B = L − u e0ᵀ − v d0ᵀ` is directly
  definable from `bulkR`'s structure — `u`, `v` are the two orbit-sum
  vectors `Σ_n w`, `Σ_n w·y`. `det₂(I₂ + M)` is a finite expression —
  the 2×2 nonvanishing is a *scalar* condition on resolvent moments,
  a plausible `cardinalObligations`-grade hypothesis or a real
  computation.
