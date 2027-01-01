/-
THE DECIMAL CYCLE OF π — the kernel face (PI-DECIMAL-CYCLE.qed.md §4, registered 3ec8b89).

The b-ary orbit of a real: state r ∈ [0,1), step r ↦ fract (b·r), terminal at 0 — the house's
`OrbitTrichotomy` engine with α = ℝ. The return law: the orbit terminates or returns iff the real
is rational (K3–K6); π's orbit escapes in every base (K7), its remainders pairwise distinct and
never zero (K7′, K7″); the teeth (K8): 1/7 returns with period 6, 1/8 terminates, and at b = 1
every orbit returns — the hypothesis 2 ≤ b is exact.
-/
import Mathlib
import Naturalpi.OrbitTrichotomy

namespace Naturalpi

/-- K1 — the b-ary step on the real state: terminal at 0, else `fract (b·r)`. -/
noncomputable def realStep (b : ℕ) : ℝ → Option ℝ :=
  fun r => if r = 0 then none else some (Int.fract ((b : ℝ) * r))

/-- `fract (b · fract y) = fract (b · y)`: the integer part dropped at one step is dropped at
the next. -/
theorem fract_mul_fract (b : ℕ) (y : ℝ) :
    Int.fract ((b : ℝ) * Int.fract y) = Int.fract ((b : ℝ) * y) := by
  have h : (b : ℝ) * Int.fract y = (b : ℝ) * y - (((b : ℤ) * ⌊y⌋ : ℤ) : ℝ) := by
    unfold Int.fract; push_cast; ring
  rw [h, Int.fract_sub_intCast]

/-- K2 — the orbit is `none` or the remainder `fract (bⁿ·x)`. -/
theorem orbit_realStep_cases (b : ℕ) (x : ℝ) (n : ℕ) :
    orbit (realStep b) (Int.fract x) n = none ∨
      orbit (realStep b) (Int.fract x) n = some (Int.fract ((b : ℝ) ^ n * x)) := by
  induction n with
  | zero => right; simp [orbit_zero]
  | succ n ih =>
      rw [orbit_succ]
      rcases ih with h | h
      · left; rw [h]; rfl
      · rw [h]
        by_cases hz : Int.fract ((b : ℝ) ^ n * x) = 0
        · left; simp [stepO, realStep, hz]
        · right
          simp only [stepO, realStep, hz, if_false]
          rw [fract_mul_fract, pow_succ]; ring_nf

/-- A `none` on the orbit comes from an earlier zero remainder. -/
theorem orbit_realStep_none (b : ℕ) (x : ℝ) (n : ℕ)
    (h : orbit (realStep b) (Int.fract x) n = none) :
    ∃ m, m < n ∧ Int.fract ((b : ℝ) ^ m * x) = 0 := by
  induction n with
  | zero => exact absurd h (by simp [orbit_zero])
  | succ n ih =>
      rw [orbit_succ] at h
      rcases orbit_realStep_cases b x n with h0 | h0
      · obtain ⟨m, hm, hz⟩ := ih h0; exact ⟨m, by omega, hz⟩
      · rw [h0] at h
        refine ⟨n, by omega, ?_⟩
        by_contra hz
        simp [stepO, realStep, hz] at h

/-- A zero remainder certifies a rational. -/
theorem fract_pow_eq_zero_imp_rational {b : ℕ} (hb : 2 ≤ b) {x : ℝ} {m : ℕ}
    (h : Int.fract ((b : ℝ) ^ m * x) = 0) : ∃ q : ℚ, x = q := by
  have hb0 : ((b : ℝ) ^ m) ≠ 0 := pow_ne_zero _ (by exact_mod_cast (by omega : b ≠ 0))
  refine ⟨(⌊(b : ℝ) ^ m * x⌋ : ℚ) / ((b : ℚ) ^ m), ?_⟩
  unfold Int.fract at h
  push_cast
  rw [eq_div_iff hb0, mul_comm]
  linarith

/-- A returning remainder certifies a rational: `fract (bᵐx) = fract (bⁿx)`, `m < n`. -/
theorem fract_pow_eq_imp_rational {b : ℕ} (hb : 2 ≤ b) {x : ℝ} {m n : ℕ} (hmn : m < n)
    (h : Int.fract ((b : ℝ) ^ m * x) = Int.fract ((b : ℝ) ^ n * x)) : ∃ q : ℚ, x = q := by
  have hlt : b ^ m < b ^ n := Nat.pow_lt_pow_right (by omega) hmn
  have hne : ((b : ℝ) ^ n - (b : ℝ) ^ m) ≠ 0 := by
    have : ((b : ℝ) ^ m) < (b : ℝ) ^ n := by exact_mod_cast hlt
    linarith
  refine ⟨((⌊(b : ℝ) ^ n * x⌋ - ⌊(b : ℝ) ^ m * x⌋ : ℤ) : ℚ) / ((b : ℚ) ^ n - (b : ℚ) ^ m), ?_⟩
  unfold Int.fract at h
  push_cast
  rw [eq_div_iff hne]
  linear_combination (-1 : ℝ) * h

/-- K3 — a terminating orbit is a rational's. -/
theorem terminates_imp_rational {b : ℕ} (hb : 2 ≤ b) {x : ℝ}
    (h : Terminates (realStep b) (Int.fract x)) : ∃ q : ℚ, x = q := by
  obtain ⟨n, hn⟩ := h
  obtain ⟨m, _, hz⟩ := orbit_realStep_none b x n hn
  exact fract_pow_eq_zero_imp_rational hb hz

/-- K4 — a returning orbit is a rational's. -/
theorem periodic_imp_rational {b : ℕ} (hb : 2 ≤ b) {x : ℝ}
    (h : EventuallyPeriodic (realStep b) (Int.fract x)) : ∃ q : ℚ, x = q := by
  obtain ⟨n, p, hp, hlive, hper⟩ := h
  rcases orbit_realStep_cases b x n with h0 | h0
  · exact absurd h0 hlive
  rcases orbit_realStep_cases b x (n + p) with h1 | h1
  · rw [h1] at hper; exact absurd hper.symm hlive
  rw [h0, h1] at hper
  exact fract_pow_eq_imp_rational hb (by omega : n < n + p) (Option.some.inj hper).symm

/-- The remainder of a rational, scaled by its denominator, is an integer in `[0, den)`. -/
theorem fract_rat_scaled (b : ℕ) (q : ℚ) (n : ℕ) :
    ∃ k : ℤ, 0 ≤ k ∧ k < q.den ∧
      (k : ℝ) = (q.den : ℝ) * Int.fract ((b : ℝ) ^ n * (q : ℝ)) := by
  refine ⟨(b : ℤ) ^ n * q.num - (q.den : ℤ) * ⌊(b : ℝ) ^ n * (q : ℝ)⌋, ?_, ?_, ?_⟩
  · have h0 := Int.fract_nonneg ((b : ℝ) ^ n * (q : ℝ))
    have hd : (0 : ℝ) < q.den := by exact_mod_cast q.den_pos
    have : (0 : ℝ) ≤ (q.den : ℝ) * Int.fract ((b : ℝ) ^ n * (q : ℝ)) := mul_nonneg hd.le h0
    have e : ((((b : ℤ) ^ n * q.num - (q.den : ℤ) * ⌊(b : ℝ) ^ n * (q : ℝ)⌋ : ℤ)) : ℝ)
        = (q.den : ℝ) * Int.fract ((b : ℝ) ^ n * (q : ℝ)) := by
      unfold Int.fract; push_cast; rw [Rat.cast_def]; field_simp
      try ring
    exact_mod_cast (e ▸ this)
  · have h1 := Int.fract_lt_one ((b : ℝ) ^ n * (q : ℝ))
    have hd : (0 : ℝ) < q.den := by exact_mod_cast q.den_pos
    have : (q.den : ℝ) * Int.fract ((b : ℝ) ^ n * (q : ℝ)) < q.den := by
      have := mul_lt_mul_of_pos_left h1 hd; simpa using this
    have e : ((((b : ℤ) ^ n * q.num - (q.den : ℤ) * ⌊(b : ℝ) ^ n * (q : ℝ)⌋ : ℤ)) : ℝ)
        = (q.den : ℝ) * Int.fract ((b : ℝ) ^ n * (q : ℝ)) := by
      unfold Int.fract; push_cast; rw [Rat.cast_def]; field_simp
      try ring
    exact_mod_cast (e ▸ this)
  · unfold Int.fract; push_cast; rw [Rat.cast_def]; field_simp
    try ring

/-- K5 — a rational's orbit terminates or returns (the pigeonhole on `q.den` remainders). -/
theorem rational_terminates_or_periodic (b : ℕ) (q : ℚ) :
    Terminates (realStep b) (Int.fract (q : ℝ)) ∨
      EventuallyPeriodic (realStep b) (Int.fract (q : ℝ)) := by
  rcases orbit_trichotomy (realStep b) (Int.fract (q : ℝ)) with
    ⟨hT, _, _⟩ | ⟨_, hP, _⟩ | ⟨hT, _, hE⟩
  · exact Or.inl hT
  · exact Or.inr hP
  · exfalso
    choose k hk0 hkd hk using fract_rat_scaled b q
    let f : ℕ → Fin q.den := fun n => ⟨(k n).toNat, by have := hk0 n; have := hkd n; omega⟩
    obtain ⟨m, n, hmn, hf⟩ := Finite.exists_ne_map_eq_of_infinite f
    have hkeq : k m = k n := by
      have := congrArg Fin.val hf
      simp only [f] at this
      have h0m := hk0 m; have h0n := hk0 n
      omega
    have hd : (q.den : ℝ) ≠ 0 := by exact_mod_cast q.den_pos.ne'
    have hfr : Int.fract ((b : ℝ) ^ m * (q : ℝ)) = Int.fract ((b : ℝ) ^ n * (q : ℝ)) := by
      have := hk m; have := hk n
      have hkr : (k m : ℝ) = k n := by exact_mod_cast hkeq
      apply mul_left_cancel₀ hd; linarith
    have hnone : ∀ j, orbit (realStep b) (Int.fract (q : ℝ)) j ≠ none := fun j hj => hT ⟨j, hj⟩
    rcases orbit_realStep_cases b (q : ℝ) m with hm | hm
    · exact hnone m hm
    rcases orbit_realStep_cases b (q : ℝ) n with hn | hn
    · exact hnone n hn
    exact hmn (hE (by rw [hm, hn, hfr]))

/-- K6 — THE RETURN LAW: the orbit terminates or returns iff the real is rational. -/
theorem return_iff_rational {b : ℕ} (hb : 2 ≤ b) (x : ℝ) :
    (Terminates (realStep b) (Int.fract x) ∨ EventuallyPeriodic (realStep b) (Int.fract x)) ↔
      ∃ q : ℚ, x = q := by
  constructor
  · rintro (h | h)
    · exact terminates_imp_rational hb h
    · exact periodic_imp_rational hb h
  · rintro ⟨q, rfl⟩
    exact rational_terminates_or_periodic b q

/-- K7 — THE THEOREM: π's b-ary orbit escapes, for every base b ≥ 2. -/
theorem pi_escapes (b : ℕ) (hb : 2 ≤ b) : Escapes (realStep b) (Int.fract Real.pi) := by
  rcases orbit_trichotomy (realStep b) (Int.fract Real.pi) with
    ⟨hT, _, _⟩ | ⟨_, hP, _⟩ | ⟨_, _, hE⟩
  · obtain ⟨q, hq⟩ := terminates_imp_rational hb hT
    exact absurd ⟨q, hq.symm⟩ irrational_pi
  · obtain ⟨q, hq⟩ := periodic_imp_rational hb hP
    exact absurd ⟨q, hq.symm⟩ irrational_pi
  · exact hE

/-- K7′ — the remainders of π are pairwise distinct. -/
theorem pi_fract_injective (b : ℕ) (hb : 2 ≤ b) :
    Function.Injective (fun n : ℕ => Int.fract ((b : ℝ) ^ n * Real.pi)) := by
  intro m n h
  by_contra hmn
  rcases lt_or_gt_of_ne hmn with hlt | hlt
  · obtain ⟨q, hq⟩ := fract_pow_eq_imp_rational hb hlt h
    exact irrational_pi ⟨q, hq.symm⟩
  · obtain ⟨q, hq⟩ := fract_pow_eq_imp_rational hb hlt h.symm
    exact irrational_pi ⟨q, hq.symm⟩

/-- K7″ — the remainders of π are never zero. -/
theorem pi_fract_ne_zero (b : ℕ) (hb : 2 ≤ b) (n : ℕ) :
    Int.fract ((b : ℝ) ^ n * Real.pi) ≠ 0 := by
  intro h
  obtain ⟨q, hq⟩ := fract_pow_eq_zero_imp_rational hb h
  exact irrational_pi ⟨q, hq.symm⟩

/-! ## K8 — the teeth -/

/-- 1/7 returns in base 10 with period 6: `10⁶/7 = 142857 + 1/7`. -/
theorem one_seventh_returns : EventuallyPeriodic (realStep 10) (Int.fract (1 / 7 : ℝ)) := by
  have hz : ∀ m, m < 6 → Int.fract ((10 : ℝ) ^ m * (1 / 7 : ℝ)) ≠ 0 := by
    intro m hm h
    rw [Int.fract_eq_iff] at h
    obtain ⟨_, _, z, hzz⟩ := h
    have : ((10 : ℤ) ^ m : ℝ) = 7 * z := by push_cast; linarith
    have : (10 : ℤ) ^ m = 7 * z := by exact_mod_cast this
    interval_cases m <;> omega
  have h0 : orbit (realStep 10) (Int.fract (1 / 7 : ℝ)) 0 ≠ none := by simp [orbit_zero]
  have h6 : orbit (realStep 10) (Int.fract (1 / 7 : ℝ)) (0 + 6)
      = orbit (realStep 10) (Int.fract (1 / 7 : ℝ)) 0 := by
    rcases orbit_realStep_cases 10 (1 / 7 : ℝ) 6 with h | h
    · obtain ⟨m, hm, hzz⟩ := orbit_realStep_none 10 (1 / 7 : ℝ) 6 h
      exact absurd hzz (hz m hm)
    · rw [zero_add, h, orbit_zero]
      congr 1
      rw [Int.fract_eq_fract]
      exact ⟨142857, by norm_num⟩
  exact ⟨0, 6, by norm_num, h0, h6⟩

/-- 1/8 terminates in base 10: the remainder is 0 after three steps, the orbit `none` at the
fourth. -/
theorem one_eighth_terminates : Terminates (realStep 10) (Int.fract (1 / 8 : ℝ)) := by
  have hz : ∀ m, m < 3 → Int.fract ((10 : ℝ) ^ m * (1 / 8 : ℝ)) ≠ 0 := by
    intro m hm h
    rw [Int.fract_eq_iff] at h
    obtain ⟨_, _, z, hzz⟩ := h
    have : ((10 : ℤ) ^ m : ℝ) = 8 * z := by push_cast; linarith
    have : (10 : ℤ) ^ m = 8 * z := by exact_mod_cast this
    interval_cases m <;> omega
  refine ⟨4, ?_⟩
  rcases orbit_realStep_cases 10 (1 / 8 : ℝ) 3 with h | h
  · obtain ⟨m, hm, hzz⟩ := orbit_realStep_none 10 (1 / 8 : ℝ) 3 h
    exact absurd hzz (hz m hm)
  · rw [orbit_succ, h]
    have h3 : Int.fract (((10 : ℕ) : ℝ) ^ 3 * (1 / 8 : ℝ)) = 0 := by
      rw [Int.fract_eq_iff]; refine ⟨le_rfl, by norm_num, 125, ?_⟩; push_cast; norm_num
    change realStep 10 (Int.fract (((10 : ℕ) : ℝ) ^ 3 * (1 / 8 : ℝ))) = none
    unfold realStep
    simp only [h3]
    simp

/-- At b = 1 every orbit terminates or returns: the hypothesis `2 ≤ b` of K6/K7 is exact. -/
theorem realStep_one_trivial (x : ℝ) :
    Terminates (realStep 1) (Int.fract x) ∨ EventuallyPeriodic (realStep 1) (Int.fract x) := by
  rcases orbit_realStep_cases 1 x 1 with h | h
  · exact Or.inl ⟨1, h⟩
  · right
    refine ⟨0, 1, by norm_num, by simp [orbit_zero], ?_⟩
    rw [zero_add, h, orbit_zero]; simp

end Naturalpi
