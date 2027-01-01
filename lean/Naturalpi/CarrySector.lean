/-
THE CARRY'S SECTOR — the carry's sector reading beside PiCarry, where THE ALPHABET'S FOOTING's
alphabet meets THE SURJECTION AND THE CARRY's law. Registration: THE-CARRY-SECTOR.preregistration.md
(sealed before this file; every statement exact-checked by the-carry-sector.prescan.py on the
rational census — 1,441,845 carry sites — record 111111).

  CS1 THE WALL: `carry b x y i = 1 ↔ 1 ≤ fract(bⁱx) + fract(bⁱy)` — the carry bit is the two
  states' interval positions crossing the unit wall; the wall ITSELF carries.
  CS2 THE LETTERS ADD IN ZMod b: `letterZMod (x+y) i = letterZMod x i + letterZMod y i +
  carry(i+1)` — the carry law IS the alphabet's own group law, digit_add mod b.
  CS3 THE LETTER-WALL IS THE STATE-WALL: `carry = 1 ↔ b ≤ dᵢ + eᵢ + cᵢ₊₁`.
  CS4 THE DOUBLED STRING: `carry x x i = 1 ↔ 1/2 ≤ fract(bⁱx)`; for π strict — `fract(bⁱπ)
  ≠ 1/2`, an odd-integer argument under `irrational_pi`.
  CS5 DEAD STATES NEVER CARRY: `fract(bⁱy) = 0 → carry = 0` — the chain dies at the boundary.
  CS6 THE TEETH: the thirds carry forever (fract(10ⁱ/3) = 1/3, fract(2·10ⁱ/3) = 2/3); the half
  and quarter boundary letters carry.
-/
import Mathlib
import Naturalpi.PiBoundary
import Naturalpi.AlphabetFooting

namespace Naturalpi

/-- CS1: the carry is 1 exactly when the two states' positions reach the unit wall. -/
theorem carry_eq_one_iff (b : ℕ) (x y : ℝ) (i : ℕ) :
    carry b x y i = 1 ↔
      1 ≤ Int.fract ((b : ℝ) ^ i * x) + Int.fract ((b : ℝ) ^ i * y) := by
  unfold carry
  rw [Int.floor_eq_iff]
  push_cast
  constructor
  · rintro ⟨h, -⟩; exact h
  · intro h
    have h1 := Int.fract_lt_one ((b : ℝ) ^ i * x)
    have h2 := Int.fract_lt_one ((b : ℝ) ^ i * y)
    exact ⟨h, by linarith⟩

/-- CS1: the carry is 0 exactly when the two states' positions stay below the wall. -/
theorem carry_eq_zero_iff (b : ℕ) (x y : ℝ) (i : ℕ) :
    carry b x y i = 0 ↔
      Int.fract ((b : ℝ) ^ i * x) + Int.fract ((b : ℝ) ^ i * y) < 1 := by
  unfold carry
  rw [Int.floor_eq_iff]
  push_cast
  constructor
  · rintro ⟨-, h⟩; linarith
  · intro h
    have h1 := Int.fract_nonneg ((b : ℝ) ^ i * x)
    have h2 := Int.fract_nonneg ((b : ℝ) ^ i * y)
    exact ⟨by linarith, by linarith⟩

/-- CS1: the sector form — x's state sits in y's danger interval `[1 − fract(bⁱy), 1)`. -/
theorem carry_zone (b : ℕ) (x y : ℝ) (i : ℕ)
    (_hy : 0 < Int.fract ((b : ℝ) ^ i * y)) :
    carry b x y i = 1 ↔
      Int.fract ((b : ℝ) ^ i * x) ∈ Set.Ico (1 - Int.fract ((b : ℝ) ^ i * y)) 1 := by
  rw [carry_eq_one_iff, Set.mem_Ico]
  have h1 := Int.fract_lt_one ((b : ℝ) ^ i * x)
  constructor
  · intro h; exact ⟨by linarith, h1⟩
  · rintro ⟨h, -⟩; linarith

/-- CS5: a dead state never carries — the carry chain dies where the remainder is 0. -/
theorem carry_of_fract_eq_zero (b : ℕ) (x y : ℝ) (i : ℕ)
    (h : Int.fract ((b : ℝ) ^ i * y) = 0) : carry b x y i = 0 := by
  rw [carry_eq_zero_iff, h, add_zero]
  exact Int.fract_lt_one _

/-- CS2: the letter as an integer cast into the alphabet — `letterZMod` unfolds to the digit's
`toNat`; over `digit_nonneg` that is the digit's integer cast. -/
theorem letterZMod_eq_intCast (b : ℕ) [NeZero b] (x : ℝ) (n : ℕ) :
    letterZMod b x n = ((digit b x n : ℤ) : ZMod b) := by
  change (((digit b x n).toNat : ℕ) : ZMod b) = ((digit b x n : ℤ) : ZMod b)
  rw [← Int.cast_natCast, Int.toNat_of_nonneg (digit_nonneg b x n)]

/-- CS2 — the carry law IS the alphabet's group law: the sum's letter is the letters' sum plus
the carry-in, in `ZMod b`. -/
theorem letterZMod_add (b : ℕ) [NeZero b] (x y : ℝ) (i : ℕ) :
    letterZMod b (x + y) i
      = letterZMod b x i + letterZMod b y i
          + ((carry b x y (i + 1) : ℤ) : ZMod b) := by
  have hb : 0 < b := Nat.pos_of_ne_zero (NeZero.ne b)
  rw [letterZMod_eq_intCast b (x + y) i, letterZMod_eq_intCast b x i,
    letterZMod_eq_intCast b y i, ← Int.cast_add, ← Int.cast_add,
    ZMod.intCast_eq_intCast_iff]
  have hda := digit_add b hb x y i
  rw [hda]
  exact Int.emod_emod _ _

/-- CS3: the letter-wall is the state-wall — the carry-out is 1 exactly when the letters'
sum plus the carry-in reaches the base. -/
theorem carry_letters_ge_iff (b : ℕ) (hb : 0 < b) (x y : ℝ) (i : ℕ) :
    carry b x y i = 1 ↔
      (b : ℤ) ≤ digit b x i + digit b y i + carry b x y (i + 1) := by
  rw [carry_eq_div b hb x y i]
  set s := digit b x i + digit b y i + carry b x y (i + 1) with hs
  have hbz : (0 : ℤ) < b := by exact_mod_cast hb
  have hd1 := digit_nonneg b x i
  have hd2 := digit_nonneg b y i
  have hd3 := digit_lt b hb x i
  have hd4 := digit_lt b hb y i
  have hc := carry_mem b x y (i + 1)
  have hdec := Int.mul_ediv_add_emod s (b : ℤ)
  have hnn := Int.emod_nonneg s hbz.ne'
  have hlt := Int.emod_lt_of_pos s hbz
  have hs_upper : s < 2 * (b : ℤ) := by rcases hc with h | h <;> omega
  constructor
  · intro h
    rw [h] at hdec
    omega
  · intro h
    have hq1 : 1 ≤ s / (b : ℤ) := (Int.le_ediv_iff_mul_le hbz).mpr (by linarith)
    have hq2 : s / (b : ℤ) ≤ 1 := (Int.ediv_le_iff_le_mul hbz).mpr (by linarith)
    omega

/-- CS4: the doubled string — self-addition carries exactly from the upper half. -/
theorem carry_self_one_iff (b : ℕ) (x : ℝ) (i : ℕ) :
    carry b x x i = 1 ↔ (1 : ℝ) / 2 ≤ Int.fract ((b : ℝ) ^ i * x) := by
  rw [carry_eq_one_iff]
  constructor <;> intro h <;> linarith

/-- CS4: π's doubled carry is decided at every index — `fract(bⁱπ) = 1/2` would put
`2bⁱπ` an odd integer, making π rational. -/
theorem carry_pi_self (b : ℕ) (hb : 0 < b) (i : ℕ) :
    carry b Real.pi Real.pi i = 1 ↔
      (1 : ℝ) / 2 < Int.fract ((b : ℝ) ^ i * Real.pi) := by
  rw [carry_self_one_iff]
  have hne : Int.fract ((b : ℝ) ^ i * Real.pi) ≠ 1 / 2 := by
    intro hf
    have hfr := Int.self_sub_floor ((b : ℝ) ^ i * Real.pi)
    have h2 : 2 * (b : ℝ) ^ i * Real.pi
        = 2 * (⌊(b : ℝ) ^ i * Real.pi⌋ : ℝ) + 1 := by linarith [hfr, hf]
    have hb0 : (0 : ℝ) < b := by exact_mod_cast hb
    have hb2 : (2 : ℝ) * (b : ℝ) ^ i ≠ 0 :=
      mul_ne_zero two_ne_zero (pow_ne_zero _ hb0.ne')
    refine irrational_pi ⟨(2 * ⌊(b : ℝ) ^ i * Real.pi⌋ + 1) / (2 * (b : ℤ) ^ i), ?_⟩
    push_cast
    rw [div_eq_iff hb2]
    linarith [h2]
  constructor
  · intro h
    rcases lt_or_eq_of_le h with h | h
    · exact h
    · exact absurd h.symm hne
  · intro h; exact h.le

/-- CS6 helper: `10ⁱ ≡ 1 [MOD 3]` — the thirds' fractions are fixed. -/
private theorem ten_pow_mod (i : ℕ) : (10 : ℕ) ^ i % 3 = 1 := by
  have h : (10 : ℕ) ^ i ≡ (1 : ℕ) ^ i [MOD 3] :=
    Nat.ModEq.pow i (by decide : (10 : ℕ) ≡ 1 [MOD 3])
  rw [Nat.one_pow] at h
  change (10 : ℕ) ^ i % 3 = 1 % 3 at h
  omega

/-- CS6: the fractional part of `10ⁱ/3` is `1/3`. -/
theorem fract_third (i : ℕ) : Int.fract ((10 : ℝ) ^ i / 3) = 1 / 3 := by
  rw [Int.fract_eq_iff]
  refine ⟨by norm_num, by norm_num, ?_⟩
  have hd : (10 : ℕ) ^ i = 3 * ((10 : ℕ) ^ i / 3) + 1 := by
    have h := Nat.div_add_mod ((10 : ℕ) ^ i) 3
    have hm := ten_pow_mod i
    omega
  have hd' : (10 : ℝ) ^ i = 3 * (((10 : ℕ) ^ i / 3 : ℕ) : ℝ) + 1 := by exact_mod_cast hd
  refine ⟨((10 : ℕ) ^ i / 3 : ℕ), ?_⟩
  push_cast
  change (10 : ℝ) ^ i / 3 - 1 / 3 = (((10 : ℕ) ^ i / 3 : ℕ) : ℝ)
  rw [← sub_div, div_eq_iff (by norm_num : (3 : ℝ) ≠ 0)]
  linarith [hd']

/-- CS6: the fractional part of `2·10ⁱ/3` is `2/3`. -/
theorem fract_two_third (i : ℕ) : Int.fract (2 * (10 : ℝ) ^ i / 3) = 2 / 3 := by
  rw [Int.fract_eq_iff]
  refine ⟨by norm_num, by norm_num, ?_⟩
  have hm2 : (2 * (10 : ℕ) ^ i) % 3 = 2 := by have := ten_pow_mod i; omega
  have hd : 2 * (10 : ℕ) ^ i = 3 * (2 * (10 : ℕ) ^ i / 3) + 2 := by
    have h := Nat.div_add_mod (2 * (10 : ℕ) ^ i) 3
    omega
  have hd' : 2 * (10 : ℝ) ^ i = 3 * ((2 * (10 : ℕ) ^ i / 3 : ℕ) : ℝ) + 2 := by
    exact_mod_cast hd
  refine ⟨(2 * (10 : ℕ) ^ i / 3 : ℕ), ?_⟩
  push_cast
  change 2 * (10 : ℝ) ^ i / 3 - 2 / 3 = ((2 * (10 : ℕ) ^ i / 3 : ℕ) : ℝ)
  rw [← sub_div, div_eq_iff (by norm_num : (3 : ℝ) ≠ 0)]
  linarith [hd']

/-- CS6: the thirds carry forever — `1/3 + 2/3` reaches the wall at every index. -/
theorem carry_thirds (i : ℕ) : carry 10 (1 / 3 : ℝ) (2 / 3 : ℝ) i = 1 := by
  rw [carry_eq_one_iff, Nat.cast_ofNat]
  have h1 : (10 : ℝ) ^ i * (1 / 3 : ℝ) = (10 : ℝ) ^ i / 3 := by ring
  have h2 : (10 : ℝ) ^ i * (2 / 3 : ℝ) = 2 * (10 : ℝ) ^ i / 3 := by ring
  rw [h1, h2, fract_third, fract_two_third]
  norm_num

/-- CS6: the boundary's own tooth — `5 + 5` crosses the wall at index 0. -/
theorem carry_half : carry 10 (1 / 2 : ℝ) (1 / 2 : ℝ) 0 = 1 := by
  rw [carry_eq_one_iff]
  have h : Int.fract ((1 : ℝ) / 2) = 1 / 2 :=
    Int.fract_eq_self.mpr ⟨by norm_num, by norm_num⟩
  rw [pow_zero, one_mul, h]
  norm_num

/-- CS5: the chain dies at the boundary — after the half's letter, no carries. -/
theorem carry_half_dead (i : ℕ) : carry 10 (1 / 2 : ℝ) (1 / 2 : ℝ) (i + 1) = 0 := by
  apply carry_of_fract_eq_zero
  rw [Int.fract_eq_zero_iff]
  refine ⟨5 * (10 : ℤ) ^ i, ?_⟩
  push_cast
  rw [pow_succ]
  ring

/-- CS6: the complementary boundary letters carry — `1/4 + 3/4` reaches the wall. -/
theorem carry_quarter : carry 10 (1 / 4 : ℝ) (3 / 4 : ℝ) 0 = 1 := by
  rw [carry_eq_one_iff]
  have h1 : Int.fract ((1 : ℝ) / 4) = 1 / 4 :=
    Int.fract_eq_self.mpr ⟨by norm_num, by norm_num⟩
  have h2 : Int.fract ((3 : ℝ) / 4) = 3 / 4 :=
    Int.fract_eq_self.mpr ⟨by norm_num, by norm_num⟩
  rw [pow_zero, one_mul, one_mul, h1, h2]
  norm_num

end Naturalpi
