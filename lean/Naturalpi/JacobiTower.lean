/-
JacobiTower — the eigenvalue-tower theorem, formalized in stages.

Setting: `F` a finite field, multiplicative characters into `ℂ`,
`χ` of order `2^s`.  The tower law states

    J(χ^{2^{s-1}-1}, χ^{2^{s-1}-1}) = χ(4)² * J(χ, χ)

The eigen-automorphism σ_{2^{s-1}-1} acts on character VALUES
(σ_t χ = χ^t), so the statement needs no Galois automorphism at all —
it is an identity between two explicit Jacobi sums.

The general machinery (S₃ symmetry, doubling, quadratic-character uniqueness,
the twist and descent identities) has been upstreamed to Mathlib:
`Mathlib/NumberTheory/JacobiSum/FunctionalEquations.lean`
(mathlib4 PR #46653, branch `jacobi-functional-equations`).

  S1: assembly        [superseded — Mathlib API used directly]
  S2: doubling        [upstream: `jacobiSum_self_eq` / `apply_four_mul_jacobiSum_self`]
  S3: tower law       [upstream: `jacobiSum_pow_pred`; project alias `tower_law`]
  S4: descent         [upstream: `jacobiSum_descent`; project alias `descent`,
                       with the primitive additive character discharged for ℂ]
  (deferred: Stickelberger ideal criterion; the {a,0,2} charge constant)

`star_apply`/`star_J` (conjugation descends to the inverse pair) are kept here,
banked for a possible second upstream PR (they need `Analysis.Complex`).
-/
import Mathlib
import Mathlib.NumberTheory.JacobiSum.FunctionalEquations

open Finset AddChar MulChar

namespace JacobiTower

variable {F : Type*} [Field F] [Fintype F]
variable {R : Type*} [Field R]

/-- The quadratic character ε on `F` as an `R`-valued character —
upstream `quadChar F R` (PR #46653); the `eps` name kept for readability. -/
noncomputable abbrev eps (F : Type*) [Field F] [Fintype F] [DecidableEq F] :
    MulChar F R := quadChar F R

/-- `star (χ a) = χ⁻¹ a`: nonzero character values are roots of unity,
so `conj z = z⁻¹`; at `0` both sides vanish. -/
theorem star_apply [DecidableEq F] {χ : MulChar F ℂ} (a : F) :
    star (χ a) = χ⁻¹ a := by
  by_cases ha : a = 0
  · rw [ha, MulChar.inv_apply_eq_inv', MulChar.map_zero, star_zero, inv_zero]
  · have hu := isUnit_iff_ne_zero.mpr ha
    have hru : χ a ^ Fintype.card Fˣ = 1 := by
      rw [← hu.unit_spec, ← pow_apply_coe, χ.pow_card_eq_one,
        MulChar.one_apply_coe]
    have hn : ‖χ a‖ = 1 :=
      Complex.norm_eq_one_of_pow_eq_one hru
        (Nat.pos_iff_ne_zero.mp Fintype.card_pos)
    rw [MulChar.inv_apply_eq_inv', Complex.inv_eq_conj hn, Complex.star_def]

/-- Conjugation descends to the conjugate character pair. -/
theorem star_J [DecidableEq F] {A B : MulChar F ℂ} :
    star (jacobiSum A B) = jacobiSum A⁻¹ B⁻¹ := by
  unfold jacobiSum
  rw [star_sum]
  refine sum_congr rfl fun x _ => ?_
  rw [star_mul, star_apply, star_apply, mul_comm]

/-- **Tower law** — project alias for upstream `jacobiSum_pow_pred`.
For `χ` of order `2^s`, `s ≥ 2`, over `ℂ`:
`J(χ^{2^{s-1}-1}, χ^{2^{s-1}-1}) = χ(4)²·J(χ,χ)`.
Equivalent eigen-form: `σ_{2^{s-1}-1}(J) = χ(2)⁴·J` since `χ(4)² = χ(2)⁴`. -/
theorem tower_law [DecidableEq F] {s : ℕ} (hs : 2 ≤ s) {χ : MulChar F ℂ}
    (hχ : orderOf χ = 2 ^ s) :
    jacobiSum (χ ^ (2 ^ (s - 1) - 1)) (χ ^ (2 ^ (s - 1) - 1))
      = χ 4 ^ 2 * jacobiSum χ χ :=
  jacobiSum_pow_pred hs hχ

/-- **The descent identity** — project alias for upstream `jacobiSum_descent`,
with the primitive additive character discharged via `AddChar.card_eq`
(on a field, nontrivial ⇒ primitive).
`J(εA,εB)·(AB)(4)·J(A,B)·J(AB,AB) = ε(−1)·q·J(A²,B²)`.
Instantiated at `A = χ̄ᵃ, B = χ̄ᵇ` with `ε(−1) = 1`, this is the measured
σ₁₅ law `σ₁₅J(χᵃ,χᵇ)/J(χᵃ,χᵇ) = χ(4)^{a+b}·J(χ^{a+b},χ^{a+b})/J(χ^{2a},χ^{2b})`
after `J·J̄ = q` cross-multiplication. -/
theorem descent [DecidableEq F] (h2 : (2 : F) ≠ 0)
    {A B : MulChar F ℂ}
    (hA : A ≠ 1) (hB : B ≠ 1) (hAB : A * B ≠ 1)
    (hA2 : A ^ 2 ≠ 1) (hB2 : B ^ 2 ≠ 1) (hAB2 : (A * B) ^ 2 ≠ 1)
    (hεA : eps F * A ≠ 1) (hεB : eps F * B ≠ 1) :
    jacobiSum (eps F * A) (eps F * B) * ((A * B) 4) * jacobiSum A B *
        jacobiSum (A * B) (A * B)
      = eps F (-1) * Fintype.card F * jacobiSum (A ^ 2) (B ^ 2) := by
  classical
  obtain ⟨ψ, hψ1⟩ : ∃ ψ : AddChar F ℂ, ψ ≠ 1 :=
    Fintype.exists_ne_of_one_lt_card
      (by rw [AddChar.card_eq]; exact Fintype.one_lt_card) (1 : AddChar F ℂ)
  exact jacobiSum_descent h2 (Nat.cast_ne_zero.mpr Fintype.card_ne_zero)
    (by have : ringChar ℂ = 0 := ringChar.eq_zero
        omega)
    hA hB hAB hA2 hB2 hAB2 hεA hεB (AddChar.IsPrimitive.of_ne_one hψ1)

end JacobiTower
