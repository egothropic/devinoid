/-
THE TWO HALVES — the lattice intersection (TWO-HALVES SP3, e207013):
{odd/2} ∩ {1/d} = {1/2}. R4's species values and the slope's values share
exactly one number — the collision met at the only value they can share.
-/
import Mathlib

open Set

theorem two_halves_meet_once :
    {q : ℚ | ∃ c : ℤ, Odd c ∧ q = (c : ℚ) / 2} ∩
      {q : ℚ | ∃ d : ℕ, 0 < d ∧ q = 1 / (d : ℚ)} = {(1 : ℚ) / 2} := by
  ext q
  simp only [Set.mem_inter_iff, Set.mem_setOf_eq, Set.mem_singleton_iff]
  constructor
  · rintro ⟨⟨c, hodd, rfl⟩, ⟨d, hd, hcd⟩⟩
    have hd0 : (d : ℚ) ≠ 0 := Nat.cast_ne_zero.mpr hd.ne'
    have key : (c : ℚ) * d = 2 := by
      field_simp at hcd
      linarith
    have keyz : c * (d : ℤ) = 2 := by exact_mod_cast key
    have hdpos : (0 : ℤ) < (d : ℤ) := by exact_mod_cast hd
    have hcpos : 0 < c := by nlinarith
    have hc2 : c ≤ 2 := by nlinarith
    interval_cases c
    · -- c = 1 forces d = 2
      norm_num
    · -- c = 2 is not odd
      exact absurd hodd (by simp [Int.odd_iff])
  · rintro rfl
    exact ⟨⟨1, ⟨0, by ring⟩, by norm_num⟩, ⟨2, by norm_num, by norm_num⟩⟩
