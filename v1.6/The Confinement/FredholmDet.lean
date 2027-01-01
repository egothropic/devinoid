import Mathlib

/-!
FREDHOLM DET — layer 1 of the operator extension.

The continuum side of the criterion needs `det₁ T = det(I − T)` for
trace-class `T`, which mathlib does not have. This file builds the
finite-rank base of that theory — the part the corpus's factorization
`det(I−L) = det(I−B)·det(I₂−M)` actually instantiates:

  * `det_one_sub_eq_det_restrict` — compression: `det(1−K)` equals the
    determinant of `1−K` restricted to `range K`. On the quotient
    `V ⧸ range K`, `1−K` is the identity — every eigenvalue off the
    range is `1`. This is the 61×61 → 2×2 collapse: for rank-2 `K`,
    the Fredholm determinant is a genuine 2×2 determinant.
  * `weinstein_aronszajn` — `det(I−B−K) = det(I−B)·det(I−S·K)` for
    `S` a right inverse of `I−B`. Combined with compression,
    `det(I−L) = det(I−B)·det((I−S·K)|range(SK))` — the corpus's
    `det(I−B)·det(I₂−M)`: the block `M` IS `S·K` compressed to its
    range (the resolvent entries `eᵢ·(I−B)⁻¹a` are its matrix
    elements).

Proven (no sorry).
-/

namespace DevinoidCriterion

open Matrix Filter Topology

variable {V : Type*} [AddCommGroup V] [Module ℂ V]

/-- **Compression** — the determinant of `1 − K` equals the
determinant of its restriction to `range K`: `1 − K` acts as the
identity on the quotient, so the `det_eq_det_mul_det` factorization
reads `det = det(restrict) · det(id) = det(restrict) · 1`. This is
the finite-rank collapse behind the corpus's block: a rank-`r`
perturbation's Fredholm determinant is an `r×r` determinant. -/
theorem det_one_sub_eq_det_restrict [Module.Finite ℂ V]
    (K : V →ₗ[ℂ] V) :
    (1 - K).det =
      ((1 - K).restrict (p := LinearMap.range K) (q := LinearMap.range K)
        (fun x hx ↦ by
          have hxK : K x ∈ LinearMap.range K := ⟨x, rfl⟩
          simpa using Submodule.sub_mem _ hx hxK)).det := by
  have hK : LinearMap.range K ≤
      (LinearMap.range K).comap (1 - K) := by
    intro x hx
    rw [Submodule.mem_comap]
    have hxK : K x ∈ LinearMap.range K := ⟨x, rfl⟩
    have : (1 - K) x = x - K x := by simp
    rw [this]
    exact Submodule.sub_mem _ hx hxK
  have hQ : (LinearMap.range K).mapQ (LinearMap.range K) (1 - K) hK =
      LinearMap.id := by
    ext x
    rw [Submodule.mapQ_mkQ, LinearMap.comp_apply, LinearMap.comp_apply,
      LinearMap.id_apply, show (1 - K) x = x - K x from by simp,
      Submodule.mkQ_apply, Submodule.mkQ_apply, Submodule.Quotient.eq]
    have hsub : x - K x - x = -K x := by
      rw [sub_right_comm, sub_self, zero_sub]
    rw [hsub]
    exact Submodule.neg_mem _ ⟨x, rfl⟩
  rw [LinearMap.det_eq_det_mul_det (W := LinearMap.range K) (1 - K) hK,
    hQ, LinearMap.det_id, mul_one]

/-- **Weinstein–Aronszajn, finite-rank form** —
`det(I − B − K) = det(I − B) · det(I − S·K)` whenever `S` is a right
inverse of `I − B`. Pure endomorphism-ring algebra:
`I−B−K = (I−B)·(I − S·K)` since `(I−B)·S = I`; then `det_comp`.
Instantiated with `S = (I−B)⁻¹` this is the corpus's
`det(I−L) = det(I−B)·det(I₂−M)`. -/
theorem weinstein_aronszajn (B K S : V →ₗ[ℂ] V)
    (hSB : (1 - B) * S = 1) :
    (1 - B - K).det = (1 - B).det * (1 - S * K).det := by
  have hfac : (1 - B) * (1 - S * K) = 1 - B - K := by
    rw [mul_sub, mul_one, ← mul_assoc, hSB, one_mul]
  rw [← hfac]
  exact LinearMap.det_comp _ _

/-- **The corpus's factorization, finite-rank.** For `L = B + K` with
`S` a right inverse of `I−B`:
`det(I−L) = det(I−B)·det((I−S·K)|range(SK))` — the second factor is a
determinant on `range (S·K)`, of rank ≤ rank K. For the corpus's
rank-2 boundary channel this is literally `det(I₂−M)`. -/
theorem det_factorization {V : Type*} [AddCommGroup V] [Module ℂ V]
    [Module.Finite ℂ V] (B K S : V →ₗ[ℂ] V)
    (hSB : (1 - B) * S = 1) :
    (1 - (B + K)).det =
      (1 - B).det *
        ((1 - S * K).restrict (p := LinearMap.range (S * K))
          (q := LinearMap.range (S * K))
          (fun x hx ↦ by
            have hxSK : (S * K) x ∈ LinearMap.range (S * K) := ⟨x, rfl⟩
            simpa using Submodule.sub_mem _ hx hxSK)).det := by
  have h : 1 - (B + K) = 1 - B - K := sub_add_eq_sub_sub _ _ _
  rw [h, weinstein_aronszajn B K S hSB]
  congr 1
  exact det_one_sub_eq_det_restrict (S * K)

end DevinoidCriterion
