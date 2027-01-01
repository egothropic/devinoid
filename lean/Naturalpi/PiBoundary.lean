/-
THE BOUNDARY LETTER — the kernel face (THE-BOUNDARY-LETTER.preregistration.md, ba236ba):
the letters on sector boundaries are exactly the dead states — fract(bⁿx) = k/b iff
fract(b^{n+1}x) = 0 iff b^{n+1}·x is an integer (B1); the string dies after a boundary
letter, both directions (B2); every interior boundary letter pays a second address — the
all-(b−1) tail HasSum's to 1 at every base, the alternate string (the prefix, the letter
k−1, the all-(b−1) tail) has the same value — PiCarry's value_not_injective generalized
to every base and every boundary (B3); the boundary letters are exactly the b-adic
rationals (B4); an interior vertex sits in TWO closed sectors and the dead state in ONE
(B5); the teeth — π's string never dies (B6).
-/
import Mathlib
import Naturalpi.PiCarry

namespace Naturalpi

open Finset Filter Topology

/-! ## B1 — THE BOUNDARY IS THE DEAD STATE -/

/-- A boundary letter: the remainder lands exactly on a sector vertex `k/b`. -/
def IsBoundaryAt (b : ℕ) (x : ℝ) (n : ℕ) : Prop :=
  ∃ k : Fin b, Int.fract ((b : ℝ) ^ n * x) = (k : ℝ) / b

/-- The boundary at `n` is the dead state at `n + 1`. -/
theorem boundary_iff_fract_zero (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ) :
    IsBoundaryAt b x n ↔ Int.fract ((b : ℝ) ^ (n + 1) * x) = 0 := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast hb
  have hbne : (b : ℝ) ≠ 0 := hb0.ne'
  rw [Int.fract_eq_zero_iff]
  simp only [Set.mem_range]
  constructor
  · rintro ⟨k, hk⟩
    refine ⟨b * ⌊(b : ℝ) ^ n * x⌋ + k.val, ?_⟩
    have h1 : (b : ℝ) * Int.fract ((b : ℝ) ^ n * x)
        = (b : ℝ) * ((b : ℝ) ^ n * x) - (b : ℝ) * ⌊(b : ℝ) ^ n * x⌋ := by
      rw [← Int.self_sub_floor, mul_sub]
    have h2 : (b : ℝ) * ((k : ℝ) / b) = (k : ℝ) := by field_simp
    rw [hk, h2] at h1
    have h3 : (b : ℝ) * ((b : ℝ) ^ n * x) = (b : ℝ) ^ (n + 1) * x := by
      rw [pow_succ']
      ring
    rw [← h3]
    push_cast
    linarith [h1]
  · rintro ⟨m, hm⟩
    have h1 : (b : ℝ) * Int.fract ((b : ℝ) ^ n * x)
        = (m : ℝ) - (b : ℝ) * ⌊(b : ℝ) ^ n * x⌋ := by
      have hmul : (b : ℝ) * ((b : ℝ) ^ n * x) = (b : ℝ) ^ (n + 1) * x := by
        rw [pow_succ']
        ring
      rw [← Int.self_sub_floor, mul_sub, hmul, hm]
    set j : ℤ := m - b * ⌊(b : ℝ) ^ n * x⌋ with hj
    have hjeq : (j : ℝ) = (b : ℝ) * Int.fract ((b : ℝ) ^ n * x) := by
      rw [hj]
      push_cast
      linarith [h1]
    have hj0 : 0 ≤ j := by
      have hnn : (0 : ℝ) ≤ (b : ℝ) * Int.fract ((b : ℝ) ^ n * x) :=
        mul_nonneg hb0.le (Int.fract_nonneg _)
      have hle : (0 : ℝ) ≤ (j : ℝ) := by rw [hjeq]; exact hnn
      exact_mod_cast hle
    have hjlt : j < b := by
      have hlt : (b : ℝ) * Int.fract ((b : ℝ) ^ n * x) < b := by
        simpa using
          mul_lt_mul_of_pos_left (Int.fract_lt_one ((b : ℝ) ^ n * x)) hb0
      have hlt' : (j : ℝ) < b := by rw [hjeq]; exact hlt
      exact_mod_cast hlt'
    refine ⟨⟨j.toNat, by omega⟩, ?_⟩
    have hjn : ((j.toNat : ℕ) : ℝ) = (j : ℝ) := by
      exact_mod_cast Int.toNat_of_nonneg hj0
    rw [hjn]
    exact (eq_div_iff hbne).mpr (by rw [mul_comm]; exact hjeq.symm)

/-- The boundary at `n` is an integer `b^{n+1}` multiple of `x`. -/
theorem boundary_iff_int (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ) :
    IsBoundaryAt b x n ↔ ∃ m : ℤ, (b : ℝ) ^ (n + 1) * x = m := by
  rw [boundary_iff_fract_zero b hb x n, Int.fract_eq_zero_iff]
  simp only [Set.mem_range]
  exact exists_congr fun m => eq_comm

/-! ## B2 — THE STRING DIES -/

/-- After a boundary letter every digit is zero. -/
theorem boundary_imp_tail_zero (b : ℕ) (hb : 0 < b) (x : ℝ) (n : ℕ)
    (hbd : IsBoundaryAt b x n) : ∀ i : ℕ, digit b x (n + 1 + i) = 0 := by
  intro i
  have h0 : Int.fract ((b : ℝ) ^ (n + 1 + i) * x) = 0 := by
    rw [Int.fract_eq_zero_iff]
    simp only [Set.mem_range]
    have hm := (boundary_iff_int b hb x n).mp hbd
    obtain ⟨m, hm⟩ := hm
    refine ⟨(b : ℤ) ^ i * m, ?_⟩
    rw [show (b : ℝ) ^ (n + 1 + i) * x = (b : ℝ) ^ i * ((b : ℝ) ^ (n + 1) * x) by
      rw [pow_add]; ring]
    rw [hm]
    push_cast
    ring
  unfold digit
  rw [h0, mul_zero, Int.floor_zero]

/-- A tail of zero digits is a dead state — the converse, by the series. -/
theorem tail_zero_imp_boundary (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (n : ℕ)
    (h : ∀ i : ℕ, digit b x (n + 1 + i) = 0) : IsBoundaryAt b x n := by
  rw [boundary_iff_fract_zero b (by omega) x n]
  have hs := hasSum_digits b hb x (n + 1)
  have hz : (fun i : ℕ => (digit b x (n + 1 + i) : ℝ) / (b : ℝ) ^ (i + 1)) = fun _ => 0 := by
    funext i
    rw [h i]
    simp
  rw [hz] at hs
  exact hs.unique hasSum_zero

/-- The letter on a boundary is the last nonzero letter — both directions. -/
theorem boundary_iff_tail_zero (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (n : ℕ) :
    IsBoundaryAt b x n ↔ ∀ i : ℕ, digit b x (n + 1 + i) = 0 :=
  ⟨boundary_imp_tail_zero b (by omega) x n, tail_zero_imp_boundary b hb x n⟩

/-! ## B3 — THE SECOND ADDRESS -/

/-- The all-(b−1) tail sums to 1 at every base: 0.999… = 1. -/
theorem hasSum_max_tail (b : ℕ) (hb : 2 ≤ b) :
    HasSum (fun i : ℕ => ((b : ℝ) - 1) / (b : ℝ) ^ (i + 1)) 1 := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega)
  have hbne : (b : ℝ) ≠ 0 := hb0.ne'
  have hb1 : (b : ℝ) - 1 ≠ 0 := by
    have : (2 : ℝ) ≤ b := by exact_mod_cast hb
    linarith
  have h1 : (1 / (b : ℝ)) < 1 := by
    rw [div_lt_one hb0]
    exact_mod_cast (by omega : 1 < b)
  have e : (fun i : ℕ => ((b : ℝ) - 1) / (b : ℝ) ^ (i + 1))
      = fun i => ((b : ℝ) - 1) / b * (1 / (b : ℝ)) ^ i := by
    funext i
    rw [pow_succ, one_div_pow]
    field_simp
  rw [e]
  have hgeo := (hasSum_geometric_of_lt_one (by positivity : (0 : ℝ) ≤ 1 / b) h1).mul_left
    ((b - 1 : ℝ) / b)
  have hsum : ((b : ℝ) - 1) / b * ((1 : ℝ) - 1 / (b : ℝ))⁻¹ = 1 := by
    have heq : (1 : ℝ) - 1 / b = ((b : ℝ) - 1) / b := by field_simp
    rw [heq, mul_inv_cancel₀ (div_ne_zero hb1 hbne)]
  rwa [hsum] at hgeo

/-- The shifted all-(b−1) tail sums to `1/b`. -/
theorem hasSum_shifted_tail (b : ℕ) (hb : 2 ≤ b) :
    HasSum (fun i : ℕ => ((b : ℝ) - 1) / (b : ℝ) ^ (i + 2)) (1 / b) := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega)
  have hbne : (b : ℝ) ≠ 0 := hb0.ne'
  have e : (fun i : ℕ => ((b : ℝ) - 1) / (b : ℝ) ^ (i + 2))
      = fun i => (1 / (b : ℝ)) * (((b : ℝ) - 1) / (b : ℝ) ^ (i + 1)) := by
    funext i
    rw [pow_succ, pow_succ]
    field_simp
  rw [e]
  simpa using (hasSum_max_tail b hb).mul_left (1 / (b : ℝ))

/-- The tsum form of the shifted tail. -/
theorem shifted_tail_tsum (b : ℕ) (hb : 2 ≤ b) :
    ∑' i : ℕ, ((b : ℝ) - 1) / (b : ℝ) ^ (i + 2) = 1 / b :=
  (hasSum_shifted_tail b hb).tsum_eq

/-- The boundary state's second address: `k/b` is `(k−1)/b` plus the all-(b−1) tail.
(Real-arithmetic, so it holds at `k = 0` too; the `0 < k` hypothesis is needed by the
STRING — the letter `k − 1` must exist.) -/
theorem boundary_state_alt (b : ℕ) (hb : 2 ≤ b) (k : Fin b) :
    (k : ℝ) / b = ((k : ℝ) - 1) / b + ∑' i : ℕ, ((b : ℝ) - 1) / (b : ℝ) ^ (i + 2) := by
  rw [shifted_tail_tsum b hb]
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega)
  have hbne : (b : ℝ) ≠ 0 := hb0.ne'
  field_simp
  ring

/-- The alternate string: the same prefix, the letter `k−1` (wrapped mod b — the theorem
below requires `0 < digit`), then the all-(b−1) tail. -/
noncomputable def altString (b : ℕ) (x : ℝ) (n : ℕ) (hb : 0 < b) : ℕ → Fin b :=
  fun i => if i < n then digitFin b hb x i
    else if i = n then ⟨((digit b x n).toNat - 1) % b, Nat.mod_lt _ hb⟩
    else ⟨b - 1, Nat.sub_lt hb Nat.one_pos⟩

theorem altString_of_lt (b : ℕ) (x : ℝ) (n : ℕ) (hb : 0 < b) (i : ℕ) (hi : i < n) :
    altString b x n hb i = digitFin b hb x i :=
  if_pos hi

theorem altString_of_eq (b : ℕ) (x : ℝ) (n : ℕ) (hb : 0 < b) (i : ℕ) (hi : i = n) :
    altString b x n hb i = ⟨((digit b x n).toNat - 1) % b, Nat.mod_lt _ hb⟩ := by
  unfold altString
  rw [if_neg (by omega : ¬ i < n), if_pos hi]

theorem altString_of_gt (b : ℕ) (x : ℝ) (n : ℕ) (hb : 0 < b) (i : ℕ) (hi : n < i) :
    altString b x n hb i = ⟨b - 1, Nat.sub_lt hb Nat.one_pos⟩ := by
  unfold altString
  rw [if_neg (by omega : ¬ i < n), if_neg (by omega : ¬ i = n)]

/-- THE SECOND ADDRESS — `value_not_injective` generalized: at every base and every
boundary letter with `0 < digit`, the alternate string has the same value. -/
theorem value_altString (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (n : ℕ)
    (hbd : IsBoundaryAt b x n) (hk : 0 < digit b x n) :
    value b (altString b x n (by omega)) = value b (digitFin b (by omega) x) := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega)
  have hbne : (b : ℝ) ≠ 0 := hb0.ne'
  obtain ⟨k, hkfrac⟩ := hbd
  have hdk : digit b x n = (k.val : ℤ) := by
    unfold digit
    rw [hkfrac]
    have h2 : (b : ℝ) * (((k.val : ℕ) : ℝ) / b) = ((k.val : ℕ) : ℝ) := by field_simp
    rw [h2]
    exact Int.floor_natCast _
  have hk0 : 0 < k.val := by
    rw [hdk] at hk
    exact_mod_cast hk
  have hkm1 : ((digit b x n).toNat - 1) % b = k.val - 1 := by
    have hd : (digit b x n).toNat = k.val := by
      have := digit_nonneg b x n
      omega
    rw [hd, Nat.mod_eq_of_lt (by have := k.isLt; omega)]
  -- the strings and their summability
  have hsf : Summable (fun i : ℕ =>
    ((altString b x n (by omega) i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1)) :=
    summable_value b hb _
  have hsg : Summable (fun i : ℕ =>
    ((digitFin b (by omega) x i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1)) :=
    summable_value b hb _
  unfold value
  rw [← hsf.sum_add_tsum_nat_add n, ← hsg.sum_add_tsum_nat_add n]
  have hpre : ∀ i ∈ range n,
      ((altString b x n (by omega) i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1)
      = ((digitFin b (by omega) x i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1) := by
    intro i hi
    rw [Finset.mem_range] at hi
    rw [altString_of_lt b x n _ i hi]
  rw [Finset.sum_congr rfl hpre]
  -- f's tail = (1/bⁿ)·(k/b)
  have hft : (∑' j : ℕ,
      ((altString b x n (by omega) (j + n) : ℕ) : ℝ) / (b : ℝ) ^ (j + n + 1))
      = (1 / (b : ℝ) ^ n) * ((k : ℝ) / b) := by
    have hG : HasSum (fun j : ℕ =>
        ((altString b x n (by omega) (j + n) : ℕ) : ℝ) / (b : ℝ) ^ (j + 1))
        ((k : ℝ) / b) := by
      have htail : HasSum (fun j : ℕ =>
          ((altString b x n (by omega) ((j + 1) + n) : ℕ) : ℝ) / (b : ℝ) ^ ((j + 1) + 1))
          (1 / (b : ℝ)) := by
        have e : (fun j : ℕ =>
            ((altString b x n (by omega) ((j + 1) + n) : ℕ) : ℝ) / (b : ℝ) ^ ((j + 1) + 1))
            = fun j => ((b : ℝ) - 1) / (b : ℝ) ^ (j + 2) := by
          funext j
          rw [altString_of_gt b x n _ ((j + 1) + n) (by omega)]
          change ((b - 1 : ℕ) : ℝ) / (b : ℝ) ^ (j + 2) = _
          rw [Nat.cast_sub (by omega : 1 ≤ b)]
          simp
        rw [e]
        exact hasSum_shifted_tail b hb
      have h := (hasSum_nat_add_iff (f := fun j : ℕ =>
          ((altString b x n (by omega) (j + n) : ℕ) : ℝ) / (b : ℝ) ^ (j + 1)) 1).mp htail
      rw [Finset.sum_range_one] at h
      have hG0 : ((altString b x n (by omega) (0 + n) : ℕ) : ℝ) / (b : ℝ) ^ (0 + 1)
          = ((k : ℝ) - 1) / b := by
        rw [altString_of_eq b x n _ (0 + n) (by omega)]
        change ((((digit b x n).toNat - 1) % b : ℕ) : ℝ) / (b : ℝ) ^ (0 + 1) = _
        rw [hkm1, pow_one]
        rw [Nat.cast_sub (by omega : 1 ≤ k.val)]
        simp
      rw [hG0] at h
      have hv' : (1 : ℝ) / b + ((k : ℝ) - 1) / b = (k : ℝ) / b := by ring
      rw [hv'] at h
      exact h
    have e : (fun j : ℕ =>
        ((altString b x n (by omega) (j + n) : ℕ) : ℝ) / (b : ℝ) ^ (j + n + 1))
        = fun j => (1 / (b : ℝ) ^ n) *
          (((altString b x n (by omega) (j + n) : ℕ) : ℝ) / (b : ℝ) ^ (j + 1)) := by
      funext j
      rw [show j + n + 1 = n + (j + 1) by omega, pow_add]
      field_simp
    rw [e, tsum_mul_left, hG.tsum_eq]
  -- g's tail = (1/bⁿ)·fract(bⁿx) = (1/bⁿ)·(k/b)
  have hgt : (∑' j : ℕ,
      ((digitFin b (by omega) x (j + n) : ℕ) : ℝ) / (b : ℝ) ^ (j + n + 1))
      = (1 / (b : ℝ) ^ n) * ((k : ℝ) / b) := by
    have e : (fun j : ℕ =>
        ((digitFin b (by omega) x (j + n) : ℕ) : ℝ) / (b : ℝ) ^ (j + n + 1))
        = fun j => (1 / (b : ℝ) ^ n) *
          ((digit b x (j + n) : ℝ) / (b : ℝ) ^ (j + 1)) := by
      funext j
      have hv : ((digitFin b (by omega) x (j + n) : ℕ) : ℝ) = (digit b x (j + n) : ℝ) := by
        norm_cast
        exact digitFin_val b (by omega) x (j + n)
      rw [hv, show j + n + 1 = n + (j + 1) by omega, pow_add]
      field_simp
    have hswap : (fun j : ℕ => (digit b x (j + n) : ℝ) / (b : ℝ) ^ (j + 1))
        = fun j => (digit b x (n + j) : ℝ) / (b : ℝ) ^ (j + 1) :=
      funext fun j => by rw [Nat.add_comm j n]
    rw [e, tsum_mul_left, hswap, (hasSum_digits b hb x n).tsum_eq, hkfrac]
  rw [hft, hgt]

/-! ## B4 — THE b-ADIC RATIONALS -/

/-- The expansion terminates iff the fractional part is a b-adic rational. -/
theorem exists_boundary_iff (b : ℕ) (hb : 0 < b) (x : ℝ) :
    (∃ n : ℕ, IsBoundaryAt b x n) ↔
      ∃ j : ℕ, ∃ m : ℤ, Int.fract x = (m : ℝ) / (b : ℝ) ^ j := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast hb
  constructor
  · rintro ⟨n, hbd⟩
    rw [boundary_iff_int b hb x n] at hbd
    obtain ⟨m, hm⟩ := hbd
    have hbne : ((b : ℝ) ^ (n + 1)) ≠ 0 := pow_ne_zero _ hb0.ne'
    refine ⟨n + 1, m - ⌊x⌋ * (b : ℤ) ^ (n + 1), ?_⟩
    have hx : x = (m : ℝ) / (b : ℝ) ^ (n + 1) := by
      rw [eq_div_iff hbne, mul_comm]
      exact hm
    rw [← Int.self_sub_floor, hx]
    push_cast
    field_simp
  · rintro ⟨j, m, hm⟩
    refine ⟨j, ?_⟩
    rw [boundary_iff_int b hb x j]
    refine ⟨(b : ℤ) ^ (j + 1) * ⌊x⌋ + b * m, ?_⟩
    have hbj : ((b : ℝ) ^ j) ≠ 0 := pow_ne_zero _ hb0.ne'
    have h1 : (b : ℝ) ^ (j + 1) * Int.fract x = (b : ℝ) * m := by
      rw [hm, pow_succ]
      field_simp
    have h2 : (b : ℝ) ^ (j + 1) * x
        = (b : ℝ) ^ (j + 1) * ⌊x⌋ + (b : ℝ) ^ (j + 1) * Int.fract x := by
      rw [← Int.self_sub_floor, mul_sub]
      ring
    rw [h1] at h2
    push_cast
    exact h2

/-! ## B5 — THE SECTOR COUNT -/

/-- An interior vertex `k/b` (`0 < k`) sits in exactly ONE half-open sector — its own —
and exactly TWO closed ones. -/
theorem boundary_ico_one_icc_two (b : ℕ) (hb : 0 < b) (k : Fin b) (hk : 0 < (k : ℕ)) :
    ((k : ℝ) / b) ∈ Set.Ico ((k : ℝ) / b) (((k : ℝ) + 1) / b)
      ∧ ((k : ℝ) / b) ∉ Set.Ico (((k : ℝ) - 1) / b) ((k : ℝ) / b)
      ∧ ((k : ℝ) / b) ∈ Set.Icc (((k : ℝ) - 1) / b) ((k : ℝ) / b)
      ∧ ((k : ℝ) / b) ∈ Set.Icc ((k : ℝ) / b) (((k : ℝ) + 1) / b) := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast hb
  have hk1 : (1 : ℝ) ≤ (k : ℝ) := by exact_mod_cast hk
  refine ⟨⟨le_refl _, ?_⟩, ?_, ?_, ?_⟩
  · exact (div_lt_div_iff_of_pos_right hb0).mpr (by linarith)
  · rw [Set.mem_Ico]
    push Not
    intro _
    exact le_refl _
  · rw [Set.mem_Icc]
    exact ⟨(div_le_div_iff_of_pos_right hb0).mpr (by linarith), le_refl _⟩
  · rw [Set.mem_Icc]
    exact ⟨le_refl _, (div_le_div_iff_of_pos_right hb0).mpr (by linarith)⟩

/-! ## B6 — THE TEETH -/

/-- The decimal for a half: the letter 5, then the string dies. -/
theorem digit_ten_half : digit 10 (1 / 2 : ℝ) 0 = 5 := by
  unfold digit
  rw [pow_zero, one_mul, Int.fract_eq_self.mpr ⟨by norm_num, by norm_num⟩]
  norm_num

theorem boundary_ten_half : IsBoundaryAt 10 (1 / 2 : ℝ) 0 :=
  ⟨⟨5, by norm_num⟩, by
    rw [pow_zero, one_mul, Int.fract_eq_self.mpr ⟨by norm_num, by norm_num⟩]
    norm_num⟩

theorem half_tail_zero (i : ℕ) : digit 10 (1 / 2 : ℝ) (1 + i) = 0 :=
  boundary_imp_tail_zero 10 (by norm_num) (1 / 2 : ℝ) 0 boundary_ten_half i

/-- A dyadic boundary: `1/2` is the vertex `1/2` at base 2. -/
theorem boundary_two_half : IsBoundaryAt 2 (1 / 2 : ℝ) 0 :=
  ⟨⟨1, by norm_num⟩, by
    rw [pow_zero, one_mul, Int.fract_eq_self.mpr ⟨by norm_num, by norm_num⟩]
    norm_num⟩

/-- PiCarry's `(4, 9, 9, …)` is exactly the half's alternate string at base 10. -/
theorem altString_half : altString 10 (1 / 2 : ℝ) 0 (by norm_num) = strFour := by
  funext i
  by_cases hi : i = 0
  · subst hi
    rw [altString_of_eq 10 (1 / 2 : ℝ) 0 _ 0 rfl, digit_ten_half, strFour, if_pos rfl]
    rfl
  · rw [altString_of_gt 10 (1 / 2 : ℝ) 0 _ i (by omega)]
    rw [strFour, if_neg hi]
    rfl

/-- And the general theorem recovers `value 10 strFour = 1/2`. -/
theorem value_strFour' : value 10 strFour = 1 / 2 := by
  rw [← altString_half]
  rw [value_altString 10 (by norm_num) (1 / 2 : ℝ) 0 boundary_ten_half (by
    rw [digit_ten_half]; norm_num)]
  exact value_digitFin 10 (by norm_num) (1 / 2 : ℝ) (by norm_num) (by norm_num)

/-- π's string never dies: no boundary letter at any base (a boundary would make
`b^{n+1}·π` an integer). -/
theorem pi_no_boundary (b : ℕ) (hb : 0 < b) (n : ℕ) : ¬ IsBoundaryAt b Real.pi n := by
  intro hbd
  rw [boundary_iff_int b hb Real.pi n] at hbd
  obtain ⟨m, hm⟩ := hbd
  have hbne : ((b : ℝ) ^ (n + 1)) ≠ 0 := pow_ne_zero _ (by exact_mod_cast hb.ne')
  apply irrational_pi
  refine ⟨m / (b : ℚ) ^ (n + 1), ?_⟩
  have hpi : Real.pi = (m : ℝ) / (b : ℝ) ^ (n + 1) := by
    rw [eq_div_iff hbne, mul_comm]
    exact hm
  push_cast
  exact hpi.symm

end Naturalpi
