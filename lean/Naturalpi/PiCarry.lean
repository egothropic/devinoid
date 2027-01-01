/-
THE SURJECTION AND THE CARRY — the kernel face (THE-CARRY.preregistration.md, c77adc6).

A string on the alphabet Fin b has a value in [0, 1] (C1); the value of a real's own string is the
real, so the strings map onto [0, 1) — not injectively (0.4999… = 0.5) and not onto 1 (C2);
THE CARRY AS THE STRINGS' ADDITION: carry b x y i = ⌊fract(bⁱx) + fract(bⁱy)⌋ ∈ {0, 1} and THE CARRY
LAW dᵢ + eᵢ + cᵢ₊₁ = digit(x+y)ᵢ + b·cᵢ, the full adder on the reals for every base and every pair
(C3); the carry's 2-cocycle identity for every base, the house's ε at the register (C4); the two
outputs, the sum's digit the mod and the carry the div (C5).
-/
import Mathlib
import Naturalpi.PiSeries

namespace Naturalpi

open Finset Filter Topology

/-- C1 — the value of a string on the alphabet `Fin b`. -/
noncomputable def value (b : ℕ) (d : ℕ → Fin b) : ℝ :=
  ∑' i : ℕ, ((d i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1)

theorem value_term_le (b : ℕ) (hb : 2 ≤ b) (d : ℕ → Fin b) (i : ℕ) :
    ((d i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1) ≤ ((b : ℝ) - 1) / (b : ℝ) * (1 / (b : ℝ)) ^ i := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega : 0 < b)
  have hd : ((d i : ℕ) : ℝ) ≤ (b : ℝ) - 1 := by
    have := (d i).isLt
    have h' : (d i : ℕ) + 1 ≤ b := this
    have h'' : ((d i : ℕ) : ℝ) + 1 ≤ b := by exact_mod_cast h'
    linarith
  calc ((d i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1) ≤ ((b : ℝ) - 1) / (b : ℝ) ^ (i + 1) := by
        gcongr
    _ = ((b : ℝ) - 1) / (b : ℝ) * (1 / (b : ℝ)) ^ i := by
        rw [one_div_pow, pow_succ]
        field_simp

theorem summable_bound (b : ℕ) (hb : 2 ≤ b) :
    Summable (fun i : ℕ => ((b : ℝ) - 1) / (b : ℝ) * (1 / (b : ℝ)) ^ i) := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega : 0 < b)
  refine (summable_geometric_of_lt_one (by positivity) ?_).mul_left _
  rw [div_lt_one hb0]; exact_mod_cast (by omega : 1 < b)

theorem summable_value (b : ℕ) (hb : 2 ≤ b) (d : ℕ → Fin b) :
    Summable (fun i : ℕ => ((d i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1)) :=
  Summable.of_nonneg_of_le (fun i => by positivity) (value_term_le b hb d) (summable_bound b hb)

theorem value_nonneg (b : ℕ) (d : ℕ → Fin b) : 0 ≤ value b d :=
  tsum_nonneg (fun i => by positivity)

/-- The value of every string is at most 1 (the all-(b−1) string sums to exactly 1). -/
theorem value_le_one (b : ℕ) (hb : 2 ≤ b) (d : ℕ → Fin b) : value b d ≤ 1 := by
  have hb0 : (0 : ℝ) < b := by exact_mod_cast (by omega : 0 < b)
  have hb1 : (b : ℝ) - 1 ≠ 0 := by
    have : (2 : ℝ) ≤ b := by exact_mod_cast hb
    linarith
  have h1 : (1 / (b : ℝ)) < 1 := by rw [div_lt_one hb0]; exact_mod_cast (by omega : 1 < b)
  unfold value
  calc ∑' i : ℕ, ((d i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1)
      ≤ ∑' i : ℕ, ((b : ℝ) - 1) / (b : ℝ) * (1 / (b : ℝ)) ^ i :=
        Summable.tsum_le_tsum (value_term_le b hb d) (summable_value b hb d) (summable_bound b hb)
    _ = ((b : ℝ) - 1) / (b : ℝ) * (1 - 1 / (b : ℝ))⁻¹ := by
        rw [tsum_mul_left, tsum_geometric_of_lt_one (by positivity) h1]
    _ = 1 := by field_simp

/-- C2 — THE SURJECTION: the value of a real's own string is the real, on [0, 1). -/
theorem value_digitFin (b : ℕ) (hb : 2 ≤ b) (x : ℝ) (h0 : 0 ≤ x) (h1 : x < 1) :
    value b (digitFin b (by omega) x) = x := by
  unfold value
  have h := hasSum_digits b hb x 0
  simp only [zero_add, pow_zero, one_mul] at h
  rw [Int.fract_eq_self.mpr ⟨h0, h1⟩] at h
  have e : (fun i : ℕ => ((digitFin b (by omega) x i : ℕ) : ℝ) / (b : ℝ) ^ (i + 1))
      = fun i => (digit b x i : ℝ) / (b : ℝ) ^ (i + 1) := by
    funext i
    have hv : ((digitFin b (by omega) x i : ℕ) : ℝ) = (digit b x i : ℝ) := by
      rw [← digitFin_val b (by omega) x i]; push_cast; rfl
    rw [hv]
  rw [e]
  exact h.tsum_eq

theorem value_surjOn (b : ℕ) (hb : 2 ≤ b) :
    Set.SurjOn (value b) Set.univ (Set.Ico (0 : ℝ) 1) := by
  intro x hx
  exact ⟨digitFin b (by omega) x, Set.mem_univ _, value_digitFin b hb x hx.1 hx.2⟩

/-- 1 is not the value of its own string: its digits are all zero. -/
theorem one_not_own_value : value 10 (digitFin 10 (by norm_num) (1 : ℝ)) = 0 := by
  unfold value
  have hz : ∀ i, ((digitFin 10 (by norm_num) (1 : ℝ) i : ℕ) : ℝ) = 0 := by
    intro i
    have hd : digit 10 (1 : ℝ) i = 0 := by
      unfold digit
      rw [mul_one, ← Nat.cast_pow, Int.fract_natCast, mul_zero, Int.floor_zero]
    rw [← Int.cast_natCast, digitFin_val, hd, Int.cast_zero]
  have e : (fun i : ℕ => ((digitFin 10 (by norm_num) (1 : ℝ) i : ℕ) : ℝ) / ((10 : ℕ) : ℝ) ^ (i + 1))
      = fun _ => 0 := by
    funext i; rw [hz i]; simp
  rw [e]; exact tsum_zero

/-- the strings (4, 9, 9, …) and (5, 0, 0, …). -/
def strFour : ℕ → Fin 10 := fun i => if i = 0 then 4 else 9
def strFive : ℕ → Fin 10 := fun i => if i = 0 then 5 else 0

theorem value_strFive : value 10 strFive = 5 / 10 := by
  unfold value
  have h : HasSum (fun i : ℕ => ((strFive i : ℕ) : ℝ) / ((10 : ℕ) : ℝ) ^ (i + 1)) (5 / 10) := by
    convert hasSum_ite_eq (0 : ℕ) ((5 : ℝ) / 10) using 1
    funext i
    by_cases hi : i = 0 <;> simp [strFive, hi]
  exact h.tsum_eq

theorem value_strFour : value 10 strFour = 5 / 10 := by
  unfold value
  set f : ℕ → ℝ := fun i => ((strFour i : ℕ) : ℝ) / ((10 : ℕ) : ℝ) ^ (i + 1) with hf
  have hg := (hasSum_geometric_of_lt_one (by norm_num : (0 : ℝ) ≤ 1 / 10)
    (by norm_num : (1 / 10 : ℝ) < 1)).mul_left (9 / 100)
  have e : (fun n : ℕ => f (n + 1)) = fun n => 9 / 100 * (1 / 10) ^ n := by
    funext n
    simp only [hf, strFour, Nat.succ_ne_zero, if_false]
    rw [show ((9 : Fin 10) : ℕ) = 9 from rfl]
    push_cast
    rw [pow_succ, pow_succ, one_div_pow]
    field_simp
    ring
  have v : (5 / 10 : ℝ) - ∑ i ∈ range 1, f i = 9 / 100 * (1 - 1 / 10)⁻¹ := by
    simp only [hf, strFour]
    norm_num
  have htail : HasSum (fun n : ℕ => f (n + 1)) ((5 / 10 : ℝ) - ∑ i ∈ range 1, f i) := by
    rw [e, v]; exact hg
  exact ((hasSum_nat_add_iff' 1).mp htail).tsum_eq

/-- The value is not injective: two strings, one value. -/
theorem value_not_injective : value 10 strFour = value 10 strFive ∧ strFour ≠ strFive := by
  refine ⟨by rw [value_strFour, value_strFive], fun h => ?_⟩
  have := congrFun h 0
  simp [strFour, strFive] at this

theorem not_injective_value : ¬ Function.Injective (value 10) := fun h =>
  value_not_injective.2 (h value_not_injective.1)

/-- C3 — THE CARRY: the floor of the two states' sum. -/
noncomputable def carry (b : ℕ) (x y : ℝ) (i : ℕ) : ℤ :=
  ⌊Int.fract ((b : ℝ) ^ i * x) + Int.fract ((b : ℝ) ^ i * y)⌋

theorem carry_mem (b : ℕ) (x y : ℝ) (i : ℕ) : carry b x y i = 0 ∨ carry b x y i = 1 := by
  unfold carry
  have a1 := Int.fract_nonneg ((b : ℝ) ^ i * x)
  have a2 := Int.fract_lt_one ((b : ℝ) ^ i * x)
  have a3 := Int.fract_nonneg ((b : ℝ) ^ i * y)
  have a4 := Int.fract_lt_one ((b : ℝ) ^ i * y)
  have h0 : (0 : ℤ) ≤ ⌊Int.fract ((b : ℝ) ^ i * x) + Int.fract ((b : ℝ) ^ i * y)⌋ :=
    Int.floor_nonneg.mpr (by linarith)
  have h2 : ⌊Int.fract ((b : ℝ) ^ i * x) + Int.fract ((b : ℝ) ^ i * y)⌋ < 2 := by
    rw [Int.floor_lt]; push_cast; linarith
  omega

/-- The sum's state is the two states' sum less the carry. -/
theorem fract_sum_eq (b : ℕ) (x y : ℝ) (i : ℕ) :
    Int.fract ((b : ℝ) ^ i * (x + y))
      = Int.fract ((b : ℝ) ^ i * x) + Int.fract ((b : ℝ) ^ i * y) - carry b x y i := by
  unfold carry
  have e : (b : ℝ) ^ i * (x + y)
      = (Int.fract ((b : ℝ) ^ i * x) + Int.fract ((b : ℝ) ^ i * y))
        + ((⌊(b : ℝ) ^ i * x⌋ + ⌊(b : ℝ) ^ i * y⌋ : ℤ) : ℝ) := by
    unfold Int.fract; push_cast; ring
  rw [e, Int.fract_add_intCast]
  exact (Int.self_sub_floor _).symm

/-- THE CARRY LAW — the full adder on the reals, for every base and every pair. -/
theorem carry_law (b : ℕ) (x y : ℝ) (i : ℕ) :
    digit b x i + digit b y i + carry b x y (i + 1)
      = digit b (x + y) i + (b : ℤ) * carry b x y i := by
  have hs := fract_sum_eq b x y i
  have h1 := one_step b x i
  have h2 := one_step b y i
  have key : digit b (x + y) i
      = digit b x i + digit b y i + carry b x y (i + 1) - (b : ℤ) * carry b x y i := by
    change ⌊(b : ℝ) * Int.fract ((b : ℝ) ^ i * (x + y))⌋ = _
    rw [hs]
    have e : (b : ℝ) * (Int.fract ((b : ℝ) ^ i * x) + Int.fract ((b : ℝ) ^ i * y)
        - (carry b x y i : ℝ))
        = ((digit b x i + digit b y i : ℤ) : ℝ)
          + (Int.fract ((b : ℝ) ^ (i + 1) * x) + Int.fract ((b : ℝ) ^ (i + 1) * y))
          - (((b : ℤ) * carry b x y i : ℤ) : ℝ) := by
      push_cast
      linear_combination h1 + h2
    rw [e, Int.floor_sub_intCast, Int.floor_intCast_add]
    rfl
  rw [key]; ring

theorem carry_zero (b : ℕ) (x y : ℝ) : carry b x y 0 = ⌊Int.fract x + Int.fract y⌋ := by
  simp [carry]

/-- At the register the coefficient is 2 — the badge, A4's flip(−1). -/
theorem carry_law_two (x y : ℝ) (i : ℕ) :
    digit 2 x i + digit 2 y i + carry 2 x y (i + 1) = digit 2 (x + y) i + 2 * carry 2 x y i := by
  simpa using carry_law 2 x y i

/-- C4 — THE COCYCLE: the division by the base splits across a remainder. -/
theorem div_add_mod_div (B : ℕ) (hB : 0 < B) (n m : ℕ) :
    (n + m) / B = n / B + (n % B + m) / B := by
  have h := Nat.div_add_mod n B
  calc (n + m) / B = ((n % B + m) + B * (n / B)) / B := by
        congr 1; linarith [h]
    _ = (n % B + m) / B + n / B := Nat.add_mul_div_left _ _ hB
    _ = n / B + (n % B + m) / B := add_comm _ _

/-- The carry's 2-cocycle identity, for every base. -/
theorem carry_cocycle (B : ℕ) (hB : 0 < B) (a b d : ℕ) :
    (a + b) / B + ((a + b) % B + d) / B = (b + d) / B + (a + (b + d) % B) / B := by
  have h1 := div_add_mod_div B hB (a + b) d
  have h2 := div_add_mod_div B hB (b + d) a
  rw [← h1, add_comm a ((b + d) % B), ← h2]
  congr 1
  omega

/-- The house's ε at the register: the binary carry is the product. -/
theorem epsilon_table : ∀ a b : Fin 2, ((a : ℕ) + b) / 2 = (a : ℕ) * b := by decide

/-- C5 — THE TWO OUTPUTS: the sum's digit is the mod, the carry is the div. -/
theorem digit_add_and_carry (b : ℕ) (hb : 0 < b) (x y : ℝ) (i : ℕ) :
    (digit b x i + digit b y i + carry b x y (i + 1)) / (b : ℤ) = carry b x y i ∧
    (digit b x i + digit b y i + carry b x y (i + 1)) % (b : ℤ) = digit b (x + y) i := by
  rw [Int.ediv_emod_unique (by exact_mod_cast hb)]
  exact ⟨(carry_law b x y i).symm, digit_nonneg b (x + y) i, digit_lt b hb (x + y) i⟩

theorem digit_add (b : ℕ) (hb : 0 < b) (x y : ℝ) (i : ℕ) :
    digit b (x + y) i = (digit b x i + digit b y i + carry b x y (i + 1)) % (b : ℤ) :=
  (digit_add_and_carry b hb x y i).2.symm

theorem carry_eq_div (b : ℕ) (hb : 0 < b) (x y : ℝ) (i : ℕ) :
    carry b x y i = (digit b x i + digit b y i + carry b x y (i + 1)) / (b : ℤ) :=
  (digit_add_and_carry b hb x y i).1.symm

end Naturalpi
