/-
THE ALPHABET'S FOOTING — the kernel face (THE-ALPHABET-FOOTING.preregistration.md, acc52f5):
the Fin-b letters are ZMod b for free (F1); the alphabet is canonically isomorphic to the powers of
any primitive b-th root — instantiated at the register's own ζ8u = e^{2πi/8} the alphabet at 8 IS μ₈
(F2); the letters are the sector indices exactly — digit b x n = k iff fract(bⁿx) ∈ Ico [k/b,(k+1)/b),
and the unit-circle point lands on the sector's arc (F3); the identification's residual is THE
DOOR GROUP — the primitive roots are the units' powers, (ZMod 8)ˣ = V₄ (F4); the quarter-turn
letters are the wave's even powers (F5); the teeth (F6).
-/
import Mathlib
import Naturalpi.PiSeries

namespace Naturalpi

open Finset Filter Topology

/-! ## F1 — THE GROUP FOR FREE: the letters are `ZMod b` -/

/-- The digit's letter read as an element of the additive cyclic group: `Fin b` is `ZMod b` at
`NeZero b`, so this is a cast-free definition. -/
noncomputable def letterZMod (b : ℕ) [NeZero b] (x : ℝ) (n : ℕ) : ZMod b :=
  digitFin b (Nat.pos_of_ne_zero (NeZero.ne b)) x n

theorem letterZMod_val (b : ℕ) [NeZero b] (x : ℝ) (n : ℕ) :
    (letterZMod b x n).val = (digit b x n).toNat := by
  change (↑((digit b x n).toNat) : ZMod b).val = _
  exact ZMod.val_natCast_of_lt
    ((Int.toNat_lt (digit_nonneg _ _ _)).mpr
      (digit_lt _ (Nat.pos_of_ne_zero (NeZero.ne b)) _ _))

theorem zmod8_card : Fintype.card (ZMod 8) = 8 := ZMod.card 8

/-! ## F2 — THE ISOMORPHISM: the alphabet is the powers of a primitive root -/

/-- The register's root as a unit: `ζ₈ = e^{2πi/8}` in `ℂˣ`. -/
noncomputable def ζ8u : ℂˣ :=
  ((Complex.isPrimitiveRoot_exp 8 (by norm_num)).isUnit (by norm_num)).unit

theorem ζ8u_primitive : IsPrimitiveRoot ζ8u 8 :=
  (Complex.isPrimitiveRoot_exp 8 (by norm_num)).isUnit_unit (by norm_num)

/-- For ANY primitive b-th root the alphabet is its powers — `zmodEquivZPowers` verbatim. -/
noncomputable def alphabetEquivRoots (b : ℕ) [NeZero b] {R : Type*} [CommRing R] {ζ : Rˣ}
    (hζ : IsPrimitiveRoot ζ b) : ZMod b ≃+ Additive (Subgroup.zpowers ζ) :=
  hζ.zmodEquivZPowers

/-- THE ISOMORPHISM: the alphabet at the register's order IS the powers of the eighth root. -/
noncomputable def alphabetEquiv8 : ZMod 8 ≃+ Additive (Subgroup.zpowers ζ8u) :=
  ζ8u_primitive.zmodEquivZPowers

/-- The powers of ζ8u are eighth roots of unity. -/
theorem zpowers_ζ8u_le : Subgroup.zpowers ζ8u ≤ rootsOfUnity 8 ℂ :=
  Subgroup.zpowers_le_of_mem ζ8u_primitive.mem_rootsOfUnity

/-! ## F3 — THE SECTOR: the letter is the sector index -/

/-- `digit b x n = k` iff `fract(bⁿx)` lies in the k-th of the b sectors. -/
theorem digit_eq_iff_sector (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ) (k : Fin b) :
    digit b x n = (k.val : ℤ) ↔
      Int.fract ((b : ℝ) ^ n * x) ∈ Set.Ico ((k : ℝ) / b) (((k : ℝ) + 1) / b) := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast hb
  unfold digit
  rw [Int.floor_eq_iff, Set.mem_Ico]
  constructor
  · rintro ⟨h1, h2⟩
    have h1r : (k : ℝ) ≤ b * Int.fract ((b : ℝ) ^ n * x) := by exact_mod_cast h1
    have h2r : b * Int.fract ((b : ℝ) ^ n * x) < (k : ℝ) + 1 := by exact_mod_cast h2
    constructor
    · rw [div_le_iff₀ hb0]; nlinarith [h1r]
    · rw [lt_div_iff₀ hb0]; nlinarith [h2r]
  · rintro ⟨h1, h2⟩
    have h1r : (k : ℝ) ≤ b * Int.fract ((b : ℝ) ^ n * x) := by
      have := (div_le_iff₀ hb0).mp h1; nlinarith [this]
    have h2r : b * Int.fract ((b : ℝ) ^ n * x) < (k : ℝ) + 1 := by
      have := (lt_div_iff₀ hb0).mp h2; nlinarith [this]
    constructor
    · exact_mod_cast h1r
    · exact_mod_cast h2r

/-- Exactly one sector claims each state — and it is the digit's. -/
theorem sector_unique (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ) :
    ∃! k : Fin b, Int.fract ((b : ℝ) ^ n * x) ∈
      Set.Ico ((k : ℝ) / b) (((k : ℝ) + 1) / b) := by
  refine ⟨⟨(digit b x n).toNat,
      (Int.toNat_lt (digit_nonneg _ _ _)).mpr (digit_lt _ hb _ _)⟩,
      (digit_eq_iff_sector b hb x n _).mp
        (Int.toNat_of_nonneg (digit_nonneg _ _ _)).symm, ?_⟩
  intro j hj
  have h := (digit_eq_iff_sector b hb x n j).mpr hj
  apply Fin.ext
  change j.val = (digit b x n).toNat
  have hd := congrArg Int.toNat h
  rw [Int.toNat_natCast] at hd
  exact hd.symm

/-- THE ARC: the unit-circle point `exp(2πi·fract(bⁿx))` lands on the sector's arc — a turn-angle
`θ ∈ [2πk/b, 2π(k+1)/b)` gives the same point; the winding integer is forced to 0 by `fract < 1`. -/
theorem digit_eq_iff_arc (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ) (k : Fin b) :
    digit b x n = (k.val : ℤ) ↔
      ∃ θ ∈ Set.Ico (2 * Real.pi * (k : ℝ) / b) (2 * Real.pi * ((k : ℝ) + 1) / b),
        Complex.exp (θ * Complex.I) =
          Complex.exp (2 * Real.pi * Complex.I * Int.fract ((b : ℝ) ^ n * x)) := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast hb
  have h2pi : (0 : ℝ) < 2 * Real.pi := by positivity
  have hf0 : 0 ≤ Int.fract ((b : ℝ) ^ n * x) := Int.fract_nonneg _
  have hf1 : Int.fract ((b : ℝ) ^ n * x) < 1 := Int.fract_lt_one _
  constructor
  · intro h
    have hsec := (digit_eq_iff_sector b hb x n k).mp h
    rw [Set.mem_Ico] at hsec
    refine ⟨2 * Real.pi * Int.fract ((b : ℝ) ^ n * x), ⟨?_, ?_⟩, ?_⟩
    · rw [div_le_iff₀ hb0]
      have := (div_le_iff₀ hb0).mp hsec.1
      nlinarith [this, Real.pi_pos]
    · rw [lt_div_iff₀ hb0]
      have := (lt_div_iff₀ hb0).mp hsec.2
      nlinarith [this, Real.pi_pos]
    · congr 1
      push_cast
      ring
  · rintro ⟨θ, hθ, hexp⟩
    rw [Set.mem_Ico] at hθ
    obtain ⟨m, hm⟩ := (Complex.exp_eq_exp_iff_exists_int).mp hexp
    -- the winding: θ = 2πf + 2πm, from the imaginary parts
    have him : θ = 2 * Real.pi * Int.fract ((b : ℝ) ^ n * x) + (m : ℝ) * (2 * Real.pi) := by
      have h := congrArg Complex.im hm
      simp only [Complex.mul_im, Complex.add_im, Complex.mul_re, Complex.I_re, Complex.I_im,
        Complex.ofReal_re, Complex.ofReal_im, Complex.intCast_re, Complex.intCast_im] at h
      norm_num at h
      nlinarith [h]
    have hdiv : θ / (2 * Real.pi) = Int.fract ((b : ℝ) ^ n * x) + (m : ℝ) := by
      have h2pi' : (2 : ℝ) * Real.pi ≠ 0 := by positivity
      have e : θ = 2 * Real.pi * (Int.fract ((b : ℝ) ^ n * x) + (m : ℝ)) := by nlinarith [him]
      rw [e, mul_comm (2 * Real.pi), mul_div_assoc, div_self h2pi', mul_one]
    -- θ/(2π) lies in the sector
    have hθ' : (k : ℝ) / b ≤ θ / (2 * Real.pi) ∧ θ / (2 * Real.pi) < ((k : ℝ) + 1) / b := by
      have hbn : (b : ℝ) ≠ 0 := hb0.ne'
      have hnn : (2 : ℝ) * Real.pi ≠ 0 := h2pi.ne'
      have e1 : (k : ℝ) / b = 2 * Real.pi * (k : ℝ) / b / (2 * Real.pi) := by
        field_simp
      have e2 : ((k : ℝ) + 1) / b = 2 * Real.pi * ((k : ℝ) + 1) / b / (2 * Real.pi) := by
        field_simp
      rw [e1, e2]
      constructor
      · exact div_le_div_of_nonneg_right hθ.1 (by positivity)
      · exact div_lt_div_of_pos_right hθ.2 (by positivity)
    -- the winding integer is forced to 0: f + m ∈ [k/b, (k+1)/b) with f ∈ [0,1)
    have hmz : m = 0 := by
      have hkb : (0 : ℝ) ≤ (k : ℝ) / b := by positivity
      have hk1 : ((k : ℝ) + 1) / b ≤ 1 := by
        rw [div_le_one hb0]; exact_mod_cast (Nat.succ_le_of_lt k.isLt)
      have hlo : (k : ℝ) / b ≤ Int.fract ((b : ℝ) ^ n * x) + (m : ℝ) := hdiv ▸ hθ'.1
      have hhi : Int.fract ((b : ℝ) ^ n * x) + (m : ℝ) < ((k : ℝ) + 1) / b := hdiv ▸ hθ'.2
      have g1 : -1 < (m : ℝ) := by nlinarith [hlo, hkb, hf1]
      have g2 : (m : ℝ) < 1 := by nlinarith [hhi, hk1, hf0]
      have m1 : -1 < m := by exact_mod_cast g1
      have m2 : m < 1 := by exact_mod_cast g2
      omega
    rw [hmz] at hdiv
    simp only [Int.cast_zero, add_zero] at hdiv
    exact (digit_eq_iff_sector b hb x n k).mpr (hdiv ▸ ⟨hθ'.1, hθ'.2⟩)

/-! ## F4 — THE TORSOR: the identification's residual is the door group -/

theorem zmod8_units_card : Fintype.card (ZMod 8)ˣ = 4 := by
  rw [ZMod.card_units_eq_totient]; decide

/-- V₄: every unit of ZMod 8 is self-inverse — the door group. -/
theorem zmod8_units_v4 : ∀ u : (ZMod 8)ˣ, u * u = 1 := by decide

/-- The primitive roots are exactly the four units' powers: `{ζ8u, ζ8u³, ζ8u⁵, ζ8u⁷}` — the four
identifications of the alphabet with μ₈, a V₄ torsor. -/
theorem primitive_iff_four_powers (ξ : ℂˣ) :
    IsPrimitiveRoot ξ 8 ↔ ξ ∈ ({ζ8u ^ 1, ζ8u ^ 3, ζ8u ^ 5, ζ8u ^ 7} : Finset ℂˣ) := by
  rw [ζ8u_primitive.isPrimitiveRoot_iff']
  constructor
  · rintro ⟨i, hi8, hic, rfl⟩
    interval_cases i <;> first
      | (exact absurd hic (by decide))
      | (simp [Finset.mem_insert, Finset.mem_singleton])
  · intro hξ
    simp only [Finset.mem_insert, Finset.mem_singleton] at hξ
    rcases hξ with rfl | rfl | rfl | rfl
    · exact ⟨1, by norm_num, by decide, rfl⟩
    · exact ⟨3, by norm_num, by decide, rfl⟩
    · exact ⟨5, by norm_num, by decide, rfl⟩
    · exact ⟨7, by norm_num, by decide, rfl⟩

/-- Four identifications total: the primitive 8th roots number φ(8) = 4. -/
theorem card_primitiveRoots_8 : (primitiveRoots 8 ℂ).card = 4 := by
  rw [(Complex.isPrimitiveRoot_exp 8 (by norm_num)).card_primitiveRoots]; decide

/-! ## F5 — THE SUB-ALPHABET: the quarter-turn letters are the wave's even powers -/

/-- ζ₄ = i as a unit. -/
noncomputable def ζ4u : ℂˣ :=
  ((Complex.isPrimitiveRoot_exp 4 (by norm_num)).isUnit (by norm_num)).unit

theorem ζ4u_primitive : IsPrimitiveRoot ζ4u 4 :=
  (Complex.isPrimitiveRoot_exp 4 (by norm_num)).isUnit_unit (by norm_num)

/-- ζ8u² = ζ4u: the square of the eighth root is the fourth root. -/
theorem ζ8u_sq : ζ8u ^ 2 = ζ4u := by
  apply Units.ext
  change (Complex.exp (2 * Real.pi * Complex.I / 8) : ℂ) ^ 2 =
    Complex.exp (2 * Real.pi * Complex.I / 4)
  rw [pow_two, ← Complex.exp_add]
  congr 1
  ring

/-- The alphabet at the quarter's order is the powers of the fourth root. -/
noncomputable def alphabetEquiv4 : ZMod 4 ≃+ Additive (Subgroup.zpowers ζ4u) :=
  ζ4u_primitive.zmodEquivZPowers

/-- The quarter-turn letters sit inside the wave: the even powers of ζ8u. -/
theorem zpowers_ζ4_le_ζ8 : Subgroup.zpowers ζ4u ≤ Subgroup.zpowers ζ8u := by
  apply Subgroup.zpowers_le_of_mem
  rw [← ζ8u_sq]
  exact Subgroup.zpow_mem_zpowers ζ8u 2

/-! ## F6 — THE TEETH -/

/-- At the quarter's order the residual is ZMod 2 — the fold's own torsor. -/
theorem zmod4_units_card : Fintype.card (ZMod 4)ˣ = 2 := by
  rw [ZMod.card_units_eq_totient]; decide

/-- The trivial alphabet. -/
theorem zmod1_units_card : Fintype.card (ZMod 1)ˣ = 1 := by
  rw [ZMod.card_units_eq_totient]; decide

/-- The sectors' own letters: `3/8` sits in the second quarter; `5/8` in the sixth eighth. -/
theorem three_eighths_sector : digit 4 (3 / 8 : ℝ) 0 = 1 := by
  unfold digit
  rw [pow_zero, one_mul, Int.fract_eq_self.mpr ⟨by norm_num, by norm_num⟩, Int.floor_eq_iff]
  norm_num

theorem five_eighths_sector : digit 8 (5 / 8 : ℝ) 0 = 5 := by
  unfold digit
  rw [pow_zero, one_mul, Int.fract_eq_self.mpr ⟨by norm_num, by norm_num⟩, Int.floor_eq_iff]
  norm_num

end Naturalpi
