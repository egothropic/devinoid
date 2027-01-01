/-
THE SERIES FORM AND THE DIGITS TO Fin b — the kernel face
(THE-SERIES-FORM.preregistration.md, 99c902c).

The b-ary expansion as a convergent series: the digits from index n sum to the state fract(bⁿ x),
the remainders exactly its tails (S1, S2); two states with the same digit tails are equal — the
second route to the digit corollary (S3); the shift law (S4); the digits as a string ℕ → Fin b with
the return law and π's clause on the alphabet (S5); the teeth (S6): the series needs 2 ≤ b, 1/7's
string has period six, 16/113's base-4 string is 1/113's shifted by two letters.
-/
import Mathlib
import Naturalpi.PiDigits

namespace Naturalpi

open Finset Filter Topology

/-- S1 — the tail is nonnegative. -/
theorem tail_nonneg (b : ℕ) (x : ℝ) (n k : ℕ) :
    0 ≤ Int.fract ((b : ℝ) ^ (n + k) * x) / (b : ℝ) ^ k :=
  div_nonneg (Int.fract_nonneg _) (pow_nonneg (Nat.cast_nonneg b) k)

/-- S1 — the tail is at most `(1/b)^k`. -/
theorem tail_le (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (n k : ℕ) :
    Int.fract ((b : ℝ) ^ (n + k) * x) / (b : ℝ) ^ k ≤ (1 / (b : ℝ)) ^ k := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega : 0 < b)
  rw [one_div_pow, div_le_div_iff_of_pos_right (pow_pos hb0 k)]
  exact (Int.fract_lt_one _).le

/-- S2 — THE SERIES FORM: the digits from index n sum to the state `fract (bⁿ x)`. -/
theorem hasSum_digits (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (n : ℕ) :
    HasSum (fun i : ℕ => (digit b x (n + i) : ℝ) / (b : ℝ) ^ (i + 1))
      (Int.fract ((b : ℝ) ^ n * x)) := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega : 0 < b)
  have hnn : ∀ i, 0 ≤ (digit b x (n + i) : ℝ) / (b : ℝ) ^ (i + 1) := fun i =>
    div_nonneg (by exact_mod_cast digit_nonneg b x (n + i)) (pow_nonneg hb0.le _)
  rw [hasSum_iff_tendsto_nat_of_nonneg hnn]
  have hpart : ∀ k, ∑ i ∈ range k, (digit b x (n + i) : ℝ) / (b : ℝ) ^ (i + 1)
      = Int.fract ((b : ℝ) ^ n * x) - Int.fract ((b : ℝ) ^ (n + k) * x) / (b : ℝ) ^ k := by
    intro k
    have := expansion b (by omega) x n k
    linarith
  simp_rw [hpart]
  have htail : Tendsto (fun k : ℕ => Int.fract ((b : ℝ) ^ (n + k) * x) / (b : ℝ) ^ k)
      atTop (𝓝 0) := by
    refine squeeze_zero (fun k => tail_nonneg b x n k) (fun k => tail_le b hb x n k) ?_
    apply tendsto_pow_atTop_nhds_zero_of_lt_one (by positivity)
    rw [div_lt_one hb0]
    exact_mod_cast (by omega : 1 < b)
  simpa using tendsto_const_nhds.sub htail

/-- A real is its floor plus the series of its digits. -/
theorem eq_floor_add_tsum (b : ℕ) (hb : 2 ≤ b) (x : ℝ) :
    x = ⌊x⌋ + ∑' i : ℕ, (digit b x i : ℝ) / (b : ℝ) ^ (i + 1) := by
  have h := (hasSum_digits b hb x 0).tsum_eq
  simp only [zero_add, pow_zero, one_mul] at h
  rw [h, Int.floor_add_fract]

/-- S3 — THE UNIQUENESS: two states with the same digit tails are equal. -/
theorem fract_eq_of_digits_eq (b : ℕ) (hb : 2 ≤ b) (x y : ℝ) (n m : ℕ)
    (h : ∀ i, digit b x (n + i) = digit b y (m + i)) :
    Int.fract ((b : ℝ) ^ n * x) = Int.fract ((b : ℝ) ^ m * y) := by
  have h1 := hasSum_digits b hb x n
  have h2 := hasSum_digits b hb y m
  have e : (fun i : ℕ => (digit b x (n + i) : ℝ) / (b : ℝ) ^ (i + 1))
      = fun i => (digit b y (m + i) : ℝ) / (b : ℝ) ^ (i + 1) := by
    funext i; rw [h i]
  rw [e] at h1
  exact h1.unique h2

/-- THE DIGIT COROLLARY's state equality by the series — the second route (THE DIGIT FACE's G2 was
the Archimedean route). -/
theorem digits_periodic_imp_state_eq' (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (n p : ℕ)
    (h : ∀ i, digit b x (n + p + i) = digit b x (n + i)) :
    Int.fract ((b : ℝ) ^ n * x) = Int.fract ((b : ℝ) ^ (n + p) * x) :=
  fract_eq_of_digits_eq b hb x x n (n + p) (fun i => (h i).symm)

/-- S4 — THE SHIFT LAW. -/
theorem digit_pow_mul (b : ℕ) (x : ℝ) (s n : ℕ) :
    digit b ((b : ℝ) ^ s * x) n = digit b x (n + s) := by
  unfold digit
  rw [show (b : ℝ) ^ n * ((b : ℝ) ^ s * x) = (b : ℝ) ^ (n + s) * x by ring]

/-- S5 — the digit as a letter of the alphabet `Fin b`. -/
noncomputable def digitFin (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ) : Fin b :=
  ⟨(digit b x n).toNat, by
    have h0 := digit_nonneg b x n
    have h1 := digit_lt b hb x n
    omega⟩

theorem digitFin_val (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ) :
    ((digitFin b hb x n : ℕ) : ℤ) = digit b x n := by
  simp only [digitFin]
  exact Int.toNat_of_nonneg (digit_nonneg b x n)

/-- Periodicity of the string on the alphabet is periodicity of the integer digits. -/
theorem digitFin_periodic_iff (b : ℕ) (hb : 0 < b) (x : ℝ) (n p : ℕ) :
    (∀ i, digitFin b hb x (n + p + i) = digitFin b hb x (n + i)) ↔
      ∀ i, digit b x (n + p + i) = digit b x (n + i) := by
  constructor
  · intro h i
    rw [← digitFin_val b hb x (n + p + i), ← digitFin_val b hb x (n + i), h i]
  · intro h i
    apply Fin.ext
    have := congrArg Int.toNat (h i)
    simpa [digitFin] using this

/-- THE RETURN LAW on the alphabet: rational iff the string is eventually periodic. -/
theorem rational_iff_digitFin_periodic (b : ℕ) (hb : 2 ≤ b) (x : ℝ) :
    (∃ q : ℚ, x = q) ↔
      ∃ n p, 0 < p ∧
        ∀ i, digitFin b (by omega) x (n + p + i) = digitFin b (by omega) x (n + i) := by
  rw [rational_iff_digits_periodic b hb x]
  constructor
  · rintro ⟨n, p, hp, h⟩
    exact ⟨n, p, hp, (digitFin_periodic_iff b (by omega) x n p).mpr h⟩
  · rintro ⟨n, p, hp, h⟩
    exact ⟨n, p, hp, (digitFin_periodic_iff b (by omega) x n p).mp h⟩

/-- π's string on any alphabet is eventually periodic in no base. -/
theorem pi_digitFin_not_periodic (b : ℕ) (hb : 2 ≤ b) :
    ¬ ∃ n p, 0 < p ∧ ∀ i,
      digitFin b (by omega) Real.pi (n + p + i) = digitFin b (by omega) Real.pi (n + i) := by
  intro h
  obtain ⟨q, hq⟩ := (rational_iff_digitFin_periodic b hb Real.pi).mpr h
  exact irrational_pi ⟨q, hq.symm⟩

/-- The string determines the state. -/
theorem fract_eq_of_digitFin_eq (b : ℕ) (hb : 2 ≤ b) (x y : ℝ) (n m : ℕ)
    (h : ∀ i, digitFin b (by omega) x (n + i) = digitFin b (by omega) y (m + i)) :
    Int.fract ((b : ℝ) ^ n * x) = Int.fract ((b : ℝ) ^ m * y) := by
  apply fract_eq_of_digits_eq b hb x y n m
  intro i
  rw [← digitFin_val b (by omega) x (n + i), ← digitFin_val b (by omega) y (m + i), h i]

/-! ## S6 — the teeth -/

/-- At b = 1 every digit is 0 and the "series" sums to 0, not to `fract (1/2)`: `2 ≤ b` is exact. -/
theorem series_needs_two :
    ¬ HasSum (fun i : ℕ => (digit 1 (1 / 2 : ℝ) i : ℝ) / ((1 : ℕ) : ℝ) ^ (i + 1))
      (Int.fract (1 / 2 : ℝ)) := by
  have hz : ∀ i, digit 1 (1 / 2 : ℝ) i = 0 := by
    intro i; unfold digit; simp
  intro h
  have h0 : HasSum (fun i : ℕ => (digit 1 (1 / 2 : ℝ) i : ℝ) / ((1 : ℕ) : ℝ) ^ (i + 1)) 0 := by
    have e : (fun i : ℕ => (digit 1 (1 / 2 : ℝ) i : ℝ) / ((1 : ℕ) : ℝ) ^ (i + 1)) = fun _ => 0 := by
      funext i; rw [hz i]; simp
    rw [e]; exact hasSum_zero
  have e : Int.fract (1 / 2 : ℝ) = 1 / 2 := by
    rw [Int.fract_eq_iff]; exact ⟨by norm_num, by norm_num, 0, by norm_num⟩
  have := h.unique h0
  rw [e] at this
  norm_num at this

/-- 1/7's string in base 10 has period six: `10⁶/7 − 1/7 = 142857`. -/
theorem one_seventh_digitFin_period_six :
    ∀ i, digitFin 10 (by norm_num) (1 / 7 : ℝ) (6 + i)
      = digitFin 10 (by norm_num) (1 / 7 : ℝ) i := by
  intro i
  apply Fin.ext
  simp only [digitFin]
  congr 1
  unfold digit
  have h : Int.fract (((10 : ℕ) : ℝ) ^ 6 * (1 / 7 : ℝ)) = Int.fract (1 / 7 : ℝ) := by
    rw [Int.fract_eq_fract]; exact ⟨142857, by norm_num⟩
  rw [state_shift 10 (1 / 7 : ℝ) 6 i, h, fract_pow_mul_fract]

/-- 16/113's base-4 string is 1/113's shifted by two letters: `16 = 4²`. -/
theorem sixteen_over_113_is_shifted :
    ∀ n, digit 4 (16 / 113 : ℝ) n = digit 4 (1 / 113 : ℝ) (n + 2) := by
  intro n
  have e : (16 / 113 : ℝ) = ((4 : ℕ) : ℝ) ^ 2 * (1 / 113 : ℝ) := by norm_num
  rw [e, digit_pow_mul]

end Naturalpi
