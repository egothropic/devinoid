/-
THE DIGIT FACE — the kernel face (THE-DIGIT-FACE.preregistration.md, 621bd40): the b-ary digit
d_{n+1} = ⌊b · fract(bⁿ x)⌋ as an object on the spine (its range, the one-step law, the expansion);
THE DIGIT COROLLARY (eventually periodic digits ⟹ a rational, by the Archimedean step);
THE DIGIT FACE OF THE RETURN LAW (rational ⟺ eventually periodic digits; π's digits in no base);
THE EXTERNAL FACE CERTIFIED from Mathlib's twenty-digit π (π quotes 16/113's base-4 necklace for
exactly ten letters and leaves at the eleventh; the necklace's period 14; the Milü bracket).
-/
import Mathlib
import Naturalpi.PiThirdFate

namespace Naturalpi

open Finset

/-- G1 — the (n+1)-th b-ary digit of x. -/
noncomputable def digit (b : ℕ) (x : ℝ) (n : ℕ) : ℤ :=
  ⌊(b : ℝ) * Int.fract ((b : ℝ) ^ n * x)⌋

theorem digit_nonneg (b : ℕ) (x : ℝ) (n : ℕ) : 0 ≤ digit b x n := by
  unfold digit
  exact Int.floor_nonneg.mpr (mul_nonneg (Nat.cast_nonneg b) (Int.fract_nonneg _))

theorem digit_lt (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ) : digit b x n < b := by
  unfold digit
  rw [Int.floor_lt]
  push_cast
  have h1 := Int.fract_lt_one ((b : ℝ) ^ n * x)
  have hb' : (0 : ℝ) < b := by exact_mod_cast hb
  calc (b : ℝ) * Int.fract ((b : ℝ) ^ n * x) < (b : ℝ) * 1 := mul_lt_mul_of_pos_left h1 hb'
    _ = b := mul_one _

theorem digit_eq_floor_sub (b : ℕ) (x : ℝ) (n : ℕ) :
    digit b x n = ⌊(b : ℝ) ^ (n + 1) * x⌋ - (b : ℤ) * ⌊(b : ℝ) ^ n * x⌋ := by
  unfold digit
  have h : (b : ℝ) * Int.fract ((b : ℝ) ^ n * x)
      = (b : ℝ) ^ (n + 1) * x - (((b : ℤ) * ⌊(b : ℝ) ^ n * x⌋ : ℤ) : ℝ) := by
    unfold Int.fract; push_cast; ring
  rw [h, Int.floor_sub_intCast]

/-- THE ONE-STEP LAW: `b · rₙ = dₙ₊₁ + rₙ₊₁`. -/
theorem one_step (b : ℕ) (x : ℝ) (n : ℕ) :
    (b : ℝ) * Int.fract ((b : ℝ) ^ n * x)
      = digit b x n + Int.fract ((b : ℝ) ^ (n + 1) * x) := by
  unfold digit
  have h := Int.floor_add_fract ((b : ℝ) * Int.fract ((b : ℝ) ^ n * x))
  have e : (b : ℝ) * ((b : ℝ) ^ n * x) = (b : ℝ) ^ (n + 1) * x := by ring
  rw [fract_mul_fract, e] at h
  linarith

theorem fract_pow_mul_fract (b : ℕ) (y : ℝ) (i : ℕ) :
    Int.fract ((b : ℝ) ^ i * Int.fract y) = Int.fract ((b : ℝ) ^ i * y) := by
  induction i with
  | zero => simp
  | succ i ih =>
      have e1 : (b : ℝ) ^ (i + 1) * Int.fract y = (b : ℝ) * ((b : ℝ) ^ i * Int.fract y) := by ring
      have e2 : (b : ℝ) ^ (i + 1) * y = (b : ℝ) * ((b : ℝ) ^ i * y) := by ring
      rw [e1, e2, ← fract_mul_fract b ((b : ℝ) ^ i * Int.fract y), ih, fract_mul_fract]

theorem state_shift (b : ℕ) (x : ℝ) (n i : ℕ) :
    Int.fract ((b : ℝ) ^ (n + i) * x) = Int.fract ((b : ℝ) ^ i * Int.fract ((b : ℝ) ^ n * x)) := by
  rw [fract_pow_mul_fract, pow_add]; congr 1; ring

/-- THE EXPANSION: a state is the finite sum of its next k digits plus the remainder's tail. -/
theorem expansion (b : ℕ) (hb : 0 < b) (x : ℝ) (n k : ℕ) :
    Int.fract ((b : ℝ) ^ n * x)
      = ∑ i ∈ range k, (digit b x (n + i) : ℝ) / (b : ℝ) ^ (i + 1)
        + Int.fract ((b : ℝ) ^ (n + k) * x) / (b : ℝ) ^ k := by
  induction k with
  | zero => simp
  | succ k ih =>
      rw [sum_range_succ, ih]
      have hb0 : (b : ℝ) ≠ 0 := by exact_mod_cast hb.ne'
      have h1 := one_step b x (n + k)
      have key : Int.fract ((b : ℝ) ^ (n + k) * x) / (b : ℝ) ^ k
          = (digit b x (n + k) : ℝ) / (b : ℝ) ^ (k + 1)
            + Int.fract ((b : ℝ) ^ (n + k + 1) * x) / (b : ℝ) ^ (k + 1) := by
        rw [← add_div, ← h1, pow_succ]
        field_simp
        try ring
      rw [show n + (k + 1) = n + k + 1 by ring, key]; ring

/-- G2 — eventually periodic digits force a return of the state (the Archimedean step). -/
theorem digits_periodic_imp_state_eq (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (n p : ℕ) (hp : 0 < p)
    (h : ∀ i, digit b x (n + p + i) = digit b x (n + i)) :
    Int.fract ((b : ℝ) ^ n * x) = Int.fract ((b : ℝ) ^ (n + p) * x) := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega : 0 < b)
  have hbp : (0 : ℝ) < (b : ℝ) ^ p := pow_pos hb0 p
  have hshift : ∀ m i, digit b x (n + (m + 1) * p + i) = digit b x (n + m * p + i) := by
    intro m i
    have := h (m * p + i)
    rw [show n + p + (m * p + i) = n + (m + 1) * p + i by ring,
      show n + (m * p + i) = n + m * p + i by ring] at this
    exact this
  -- D m := r_{n+mp} − r_{n+(m+1)p}; the gap law D m = D (m+1) / b^p
  have gap : ∀ m, Int.fract ((b : ℝ) ^ (n + m * p) * x)
        - Int.fract ((b : ℝ) ^ (n + (m + 1) * p) * x)
      = (Int.fract ((b : ℝ) ^ (n + (m + 1) * p) * x)
          - Int.fract ((b : ℝ) ^ (n + (m + 1 + 1) * p) * x)) / (b : ℝ) ^ p := by
    intro m
    have e1 := expansion b (by omega) x (n + m * p) p
    have e2 := expansion b (by omega) x (n + (m + 1) * p) p
    rw [show n + m * p + p = n + (m + 1) * p by ring] at e1
    rw [show n + (m + 1) * p + p = n + (m + 1 + 1) * p by ring] at e2
    have hs : ∑ i ∈ range p, (digit b x (n + (m + 1) * p + i) : ℝ) / (b : ℝ) ^ (i + 1)
        = ∑ i ∈ range p, (digit b x (n + m * p + i) : ℝ) / (b : ℝ) ^ (i + 1) := by
      apply Finset.sum_congr rfl; intro i _; rw [hshift m i]
    linear_combination e1 - e2 - hs
  have iter : ∀ m, Int.fract ((b : ℝ) ^ n * x) - Int.fract ((b : ℝ) ^ (n + p) * x)
      = (Int.fract ((b : ℝ) ^ (n + m * p) * x) - Int.fract ((b : ℝ) ^ (n + (m + 1) * p) * x))
        / (b : ℝ) ^ (m * p) := by
    intro m
    induction m with
    | zero => simp
    | succ m ih =>
        rw [ih, gap m, div_div]
        have e : (b : ℝ) ^ p * (b : ℝ) ^ (m * p) = (b : ℝ) ^ ((m + 1) * p) := by
          rw [← pow_add]; congr 1; ring
        rw [e]
  by_contra hne
  have hD : (0 : ℝ) < |Int.fract ((b : ℝ) ^ n * x) - Int.fract ((b : ℝ) ^ (n + p) * x)| :=
    abs_pos.mpr (sub_ne_zero.mpr hne)
  have hy : (1 / (b : ℝ)) ^ p < 1 := by
    apply pow_lt_one₀ (by positivity) _ hp.ne'
    rw [div_lt_one hb0]; exact_mod_cast (by omega : 1 < b)
  obtain ⟨m, hm⟩ := exists_pow_lt_of_lt_one hD hy
  have hlt1 : |Int.fract ((b : ℝ) ^ (n + m * p) * x)
      - Int.fract ((b : ℝ) ^ (n + (m + 1) * p) * x)| < 1 := by
    rw [abs_sub_lt_iff]
    have a1 := Int.fract_nonneg ((b : ℝ) ^ (n + m * p) * x)
    have a2 := Int.fract_lt_one ((b : ℝ) ^ (n + m * p) * x)
    have a3 := Int.fract_nonneg ((b : ℝ) ^ (n + (m + 1) * p) * x)
    have a4 := Int.fract_lt_one ((b : ℝ) ^ (n + (m + 1) * p) * x)
    constructor <;> linarith
  have hpos : (0 : ℝ) < (b : ℝ) ^ (m * p) := pow_pos hb0 _
  have hbound : |Int.fract ((b : ℝ) ^ n * x) - Int.fract ((b : ℝ) ^ (n + p) * x)|
      < 1 / (b : ℝ) ^ (m * p) := by
    rw [iter m, abs_div, abs_of_pos hpos]
    exact (div_lt_div_iff_of_pos_right hpos).mpr hlt1
  have e : ((1 / (b : ℝ)) ^ p) ^ m = 1 / (b : ℝ) ^ (m * p) := by
    rw [← pow_mul, one_div_pow, mul_comm]
  rw [e] at hm
  linarith

/-- THE DIGIT COROLLARY: eventually periodic digits certify a rational. -/
theorem digits_periodic_imp_rational (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (n p : ℕ) (hp : 0 < p)
    (h : ∀ i, digit b x (n + p + i) = digit b x (n + i)) : ∃ q : ℚ, x = q :=
  fract_pow_eq_imp_rational hb (by omega : n < n + p) (digits_periodic_imp_state_eq b hb x n p hp h)

/-- G3 — a rational's digits are eventually periodic. -/
theorem rational_imp_digits_periodic (b : ℕ) (q : ℚ) :
    ∃ n p, 0 < p ∧ ∀ i, digit b (q : ℝ) (n + p + i) = digit b (q : ℝ) (n + i) := by
  rcases rational_terminates_or_periodic b q with ⟨m, hm⟩ | ⟨n, p, hp, hlive, hper⟩
  · obtain ⟨m', _, hz⟩ := orbit_realStep_none b (q : ℝ) m hm
    have hz' : ∀ j, Int.fract ((b : ℝ) ^ (m' + j) * (q : ℝ)) = 0 := fun j => by
      rw [state_shift, hz]; simp
    refine ⟨m', 1, one_pos, fun i => ?_⟩
    unfold digit
    rw [show m' + 1 + i = m' + (1 + i) by ring, hz' (1 + i), hz' i]
  · rcases orbit_realStep_cases b (q : ℝ) n with h0 | h0
    · exact absurd h0 hlive
    rcases orbit_realStep_cases b (q : ℝ) (n + p) with h1 | h1
    · rw [h1] at hper; exact absurd hper.symm hlive
    rw [h0, h1] at hper
    have heq : Int.fract ((b : ℝ) ^ (n + p) * (q : ℝ)) = Int.fract ((b : ℝ) ^ n * (q : ℝ)) :=
      Option.some.inj hper
    refine ⟨n, p, hp, fun i => ?_⟩
    unfold digit
    rw [state_shift b (q : ℝ) (n + p) i, state_shift b (q : ℝ) n i, heq]

/-- THE DIGIT FACE OF THE RETURN LAW: rational iff eventually periodic digits. -/
theorem rational_iff_digits_periodic (b : ℕ) (hb : 2 ≤ b) (x : ℝ) :
    (∃ q : ℚ, x = q) ↔ ∃ n p, 0 < p ∧ ∀ i, digit b x (n + p + i) = digit b x (n + i) := by
  constructor
  · rintro ⟨q, rfl⟩; exact rational_imp_digits_periodic b q
  · rintro ⟨n, p, hp, h⟩; exact digits_periodic_imp_rational b hb x n p hp h

/-- π's digits are eventually periodic in no base. -/
theorem pi_digits_not_periodic (b : ℕ) (hb : 2 ≤ b) :
    ¬ ∃ n p, 0 < p ∧ ∀ i, digit b Real.pi (n + p + i) = digit b Real.pi (n + i) := by
  intro h
  obtain ⟨q, hq⟩ := (rational_iff_digits_periodic b hb Real.pi).mpr h
  exact irrational_pi ⟨q, hq.symm⟩

/-! ## G4 — THE EXTERNAL FACE, certified from Mathlib's twenty-digit π -/

theorem floor4pi_0 : ⌊((4 : ℕ) : ℝ) ^ 0 * Real.pi⌋ = 3 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_0 : ⌊((4 : ℕ) : ℝ) ^ 0 * (16 / 113 : ℝ)⌋ = 0 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_1 : ⌊((4 : ℕ) : ℝ) ^ 1 * Real.pi⌋ = 12 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_1 : ⌊((4 : ℕ) : ℝ) ^ 1 * (16 / 113 : ℝ)⌋ = 0 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_2 : ⌊((4 : ℕ) : ℝ) ^ 2 * Real.pi⌋ = 50 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_2 : ⌊((4 : ℕ) : ℝ) ^ 2 * (16 / 113 : ℝ)⌋ = 2 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_3 : ⌊((4 : ℕ) : ℝ) ^ 3 * Real.pi⌋ = 201 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_3 : ⌊((4 : ℕ) : ℝ) ^ 3 * (16 / 113 : ℝ)⌋ = 9 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_4 : ⌊((4 : ℕ) : ℝ) ^ 4 * Real.pi⌋ = 804 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_4 : ⌊((4 : ℕ) : ℝ) ^ 4 * (16 / 113 : ℝ)⌋ = 36 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_5 : ⌊((4 : ℕ) : ℝ) ^ 5 * Real.pi⌋ = 3216 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_5 : ⌊((4 : ℕ) : ℝ) ^ 5 * (16 / 113 : ℝ)⌋ = 144 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_6 : ⌊((4 : ℕ) : ℝ) ^ 6 * Real.pi⌋ = 12867 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_6 : ⌊((4 : ℕ) : ℝ) ^ 6 * (16 / 113 : ℝ)⌋ = 579 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_7 : ⌊((4 : ℕ) : ℝ) ^ 7 * Real.pi⌋ = 51471 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_7 : ⌊((4 : ℕ) : ℝ) ^ 7 * (16 / 113 : ℝ)⌋ = 2319 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_8 : ⌊((4 : ℕ) : ℝ) ^ 8 * Real.pi⌋ = 205887 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_8 : ⌊((4 : ℕ) : ℝ) ^ 8 * (16 / 113 : ℝ)⌋ = 9279 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_9 : ⌊((4 : ℕ) : ℝ) ^ 9 * Real.pi⌋ = 823549 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_9 : ⌊((4 : ℕ) : ℝ) ^ 9 * (16 / 113 : ℝ)⌋ = 37117 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_10 : ⌊((4 : ℕ) : ℝ) ^ 10 * Real.pi⌋ = 3294198 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_10 : ⌊((4 : ℕ) : ℝ) ^ 10 * (16 / 113 : ℝ)⌋ = 148470 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

theorem floor4pi_11 : ⌊((4 : ℕ) : ℝ) ^ 11 * Real.pi⌋ = 13176794 := by
  rw [Int.floor_eq_iff]; constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

theorem floor4m_11 : ⌊((4 : ℕ) : ℝ) ^ 11 * (16 / 113 : ℝ)⌋ = 593883 := by
  rw [Int.floor_eq_iff]; constructor <;> norm_num

/-- π's base-4 digits quote 16/113's necklace for the first ten letters. -/
theorem pi_quotes_113 : ∀ k < 10, digit 4 Real.pi k = digit 4 (16 / 113 : ℝ) k := by
  intro k hk
  interval_cases k
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_0, floor4pi_1, floor4m_0, floor4m_1]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_1, floor4pi_2, floor4m_1, floor4m_2]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_2, floor4pi_3, floor4m_2, floor4m_3]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_3, floor4pi_4, floor4m_3, floor4m_4]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_4, floor4pi_5, floor4m_4, floor4m_5]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_5, floor4pi_6, floor4m_5, floor4m_6]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_6, floor4pi_7, floor4m_6, floor4m_7]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_7, floor4pi_8, floor4m_7, floor4m_8]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_8, floor4pi_9, floor4m_8, floor4m_9]; norm_num
  · rw [digit_eq_floor_sub, digit_eq_floor_sub]
    simp only [Nat.reduceAdd, floor4pi_9, floor4pi_10, floor4m_9, floor4m_10]; norm_num

/-- … and leaves at the eleventh. -/
theorem pi_leaves_113 : digit 4 Real.pi 10 ≠ digit 4 (16 / 113 : ℝ) 10 := by
  rw [digit_eq_floor_sub, digit_eq_floor_sub]
  simp only [Nat.reduceAdd, floor4pi_10, floor4pi_11, floor4m_10, floor4m_11]; norm_num

/-- The necklace of 16/113 has period 14 in base 4: `4¹⁴ · 16/113 − 16/113 = 38008560`. -/
theorem mother_period_14 : ∀ i, digit 4 (16 / 113 : ℝ) (14 + i) = digit 4 (16 / 113 : ℝ) i := by
  intro i
  unfold digit
  rw [state_shift 4 (16 / 113 : ℝ) 14 i]
  have h : Int.fract (((4 : ℕ) : ℝ) ^ 14 * (16 / 113 : ℝ)) = Int.fract (16 / 113 : ℝ) := by
    rw [Int.fract_eq_fract]; exact ⟨38008560, by norm_num⟩
  rw [h, fract_pow_mul_fract]

/-- THE MILÜ BRACKET: `4⁻¹¹ < |π − 355/113| < 4⁻¹⁰`. -/
theorem milu_bracket :
    ((4 : ℝ)⁻¹) ^ 11 < |Real.pi - 355 / 113| ∧ |Real.pi - 355 / 113| < ((4 : ℝ)⁻¹) ^ 10 := by
  have hlt : Real.pi < 355 / 113 := by linarith [Real.pi_lt_d20]
  rw [abs_sub_comm, abs_of_pos (by linarith : (0 : ℝ) < 355 / 113 - Real.pi)]
  constructor <;> (norm_num; linarith [Real.pi_gt_d20, Real.pi_lt_d20])

end Naturalpi
