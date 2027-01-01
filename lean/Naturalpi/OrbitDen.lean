import Mathlib
import Naturalpi.CardinalRead

open Polynomial Finset
open Filter Topology
open scoped Matrix BigOperators

namespace DevinoidCriterion

/-! # Orbit denominators `i ≠ 0` — the ζ₂₄₀ trace argument

`1/(zᵢ + n) ≠ zⱼ` for all `n ≥ 1`, `i ≠ 0`, `j` — *structurally*, no
bound on `n`. If `zⱼ(zᵢ + n) = 1` then `uⱼ(uᵢ + 4n) = 16` in
`ℚ(w)`, `w = ζ₂₄₀`, `uₖ = wᵏ + w⁻ᵏ + 2`. The equation is polynomial
in `w`, so it holds at every conjugate `wᵃ`, `a ∈ (ℤ/240)×`.
Summing the `φ(240) = 64` conjugates gives

    `2·r(k₊) + 2·r(k₋) + 256 + 512n = 1024`,

i.e. `r(k₊) + r(k₋) = 384 − 256n`, where `r(m) = Σₐ w^{am}` is a
Ramanujan-type sum. The `a ↦ a + 60` shift gives
`r(m) = w^{60m}·r(m)`, and `w^{60m} = Iᵐ ≠ 1` for `4 ∤ m` — so
`r(m) = 0` unless `4 | m`. Since `kᵢ, kⱼ` are odd, `k₊ − k₋ = 2kⱼ
≡ 2 mod 4`, so at least one of `r(k₊), r(k₋)` vanishes and
`‖r(k₊) + r(k₋)‖ ≤ 64` — but `|384 − 256n| = 128·|3 − 2n| ≥ 128`.
Contradiction. ∎ -/

section TraceArg

/-- `w = e^{2πi/240}` — the nodes live in `ℚ(w)`. -/
noncomputable def w240 : ℂ := Complex.exp (2 * Real.pi * Complex.I / 240)

theorem w240_prim : IsPrimitiveRoot w240 240 := by
  have h := Complex.isPrimitiveRoot_exp_of_coprime 1 240
    (by norm_num) (Nat.coprime_one_left 240)
  unfold w240
  convert h using 2
  push_cast
  ring

theorem w240_ne_zero : w240 ≠ 0 := Complex.exp_ne_zero _

theorem w240_pow240 : w240 ^ 240 = 1 := w240_prim.pow_eq_one

theorem w240_pow120 : w240 ^ 120 = -1 := by
  have h : w240 ^ 120 = Complex.exp (Real.pi * Complex.I) := by
    rw [w240, ← Complex.exp_nat_mul]
    congr 1
    field_simp
    ring
  rw [h, Complex.exp_pi_mul_I]

theorem w240_pow60 : w240 ^ 60 = Complex.I := by
  have h : w240 ^ 60 = Complex.exp (Real.pi / 2 * Complex.I) := by
    rw [w240, ← Complex.exp_nat_mul]
    congr 1
    field_simp
    ring
  rw [h, Complex.exp_pi_div_two_mul_I]

theorem w240_norm_one : ‖w240‖ = 1 := by
  rw [w240,
    show (2 * (Real.pi : ℂ) * Complex.I / 240) =
      ((2 * Real.pi / 240 : ℝ) : ℂ) * Complex.I from by push_cast; ring]
  exact Complex.norm_exp_ofReal_mul_I _

theorem w240_zpow_norm (k : ℤ) : ‖w240 ^ k‖ = 1 := by
  rw [norm_zpow, w240_norm_one, one_zpow]

/-- `u(k) = wᵏ + w⁻ᵏ + 2 = (1 + wᵏ)(1 + w⁻ᵏ)` — `4·zⱼ` at `k = 2j−1`. -/
noncomputable def uval (k : ℤ) : ℂ := w240 ^ k + w240 ^ (-k) + 2

/-- `w^{m + 240t} = w^m` — exponent periodicity. -/
private lemma w240_zpow240 (t : ℤ) : w240 ^ (240 * t) = 1 := by
  rw [w240_prim.zpow_eq_one_iff_dvd]
  exact dvd_mul_right _ _

private lemma w240_zpow_add240 (m t : ℤ) :
    w240 ^ (m + 240 * t) = w240 ^ m := by
  rw [zpow_add₀ w240_ne_zero, w240_zpow240, mul_one]

/-- `zⱼ = u(2j−1)/4` for `j ≠ 0` (as a complex number). -/
theorem node_eq_w240 {j : Fin (cardinalM + 1)} (hj : j ≠ 0) :
    (node j : ℂ) = uval (2 * (j : ℤ) - 1) / 4 := by
  unfold node uval
  rw [if_neg hj]
  push_cast
  unfold Complex.cos
  rw [show (↑Real.pi * (↑↑j - 0.5) / ↑cardinalM * Complex.I) =
      (↑(2 * (j : ℤ) - 1)) * (2 * ↑Real.pi * Complex.I / 240) from by
      have hc : (cardinalM : ℂ) = 60 := by norm_num [cardinalM]
      push_cast
      rw [hc]
      field_simp
      ring]
  rw [Complex.exp_int_mul]
  rw [show (-(↑Real.pi * (↑↑j - 0.5) / ↑cardinalM)) * Complex.I =
      (↑(-(2 * (j : ℤ) - 1))) * (2 * ↑Real.pi * Complex.I / 240) from by
      have hc : (cardinalM : ℂ) = 60 := by norm_num [cardinalM]
      push_cast
      rw [hc]
      field_simp
      ring]
  rw [Complex.exp_int_mul]
  unfold w240
  ring

/-- The units of `ℤ/240` — `|S| = φ(240) = 64`. -/
private def S : Finset ℕ := (Finset.range 240).filter (·.Coprime 240)

private lemma mem_S {a : ℕ} (ha : a ∈ S) : a < 240 ∧ a.Coprime 240 := by
  simp only [S, mem_filter] at ha
  exact ⟨mem_range.mp ha.1, ha.2⟩

private lemma mem_S_of {a : ℕ} (h1 : a < 240) (h2 : a.Coprime 240) :
    a ∈ S := by
  simp only [S, mem_filter]
  exact ⟨mem_range.mpr h1, h2⟩

theorem card_S : S.card = 64 := by
  have h : S = (Finset.range 240).filter (Nat.Coprime 240) := by
    ext x
    simp only [S, mem_filter, Nat.coprime_comm]
  rw [h, ← Nat.totient_eq_card_coprime]
  decide

/-- `r(m) = Σ_{a∈S} w^{am}` — the Ramanujan-type trace. -/
noncomputable def rSum (k : ℤ) : ℂ := ∑ a ∈ S, w240 ^ ((a : ℤ) * k)

theorem rSum_norm_le (k : ℤ) : ‖rSum k‖ ≤ 64 := by
  show ‖∑ a ∈ S, w240 ^ ((a : ℤ) * k)‖ ≤ 64
  calc ‖∑ a ∈ S, w240 ^ ((a : ℤ) * k)‖ ≤ ∑ a ∈ S, ‖w240 ^ ((a : ℤ) * k)‖ :=
        norm_sum_le _ _
    _ = ∑ _ ∈ S, (1 : ℝ) := by
        apply Finset.sum_congr rfl
        intro a _
        exact w240_zpow_norm _
    _ = 64 := by
        rw [sum_const, card_S, nsmul_eq_mul]
        norm_num

/-- `gcd (m % 240) 240 = gcd m 240` — mod doesn't change the gcd. -/
private lemma gcd_mod240 (a : ℕ) : Nat.gcd (a % 240) 240 = Nat.gcd a 240 := by
  rw [← Nat.gcd_rec 240 a, Nat.gcd_comm]

/-- `a` coprime to 240 ⟹ `a + 60` coprime to 240. The point: `a`
coprime is odd, so `a + 60` is odd — the `2⁴`-part of `240` never
enters, and the `3, 5` parts are absorbed by `60`. -/
private lemma coprime_add60 {a : ℕ} (ha : a.Coprime 240) :
    (a + 60).Coprime 240 := by
  have h2a : ¬ 2 ∣ a := by
    intro h2
    have : 2 ∣ Nat.gcd a 240 := Nat.dvd_gcd h2 (by decide)
    rw [ha] at this
    norm_num at this
  have h2 : ¬ 2 ∣ a + 60 := by
    intro h
    apply h2a
    have h' := Nat.dvd_sub h (by decide : 2 ∣ 60)
    rwa [Nat.add_sub_cancel] at h'
  set d := Nat.gcd (a + 60) 240 with hd
  have hd1 : d ∣ a + 60 := Nat.gcd_dvd_left _ _
  have hd2 : d ∣ 240 := Nat.gcd_dvd_right _ _
  have hdodd : ¬ 2 ∣ d := fun h => h2 (dvd_trans h hd1)
  have hd16 : d.Coprime 16 := by
    rw [show (16 : ℕ) = 2 ^ 4 from rfl,
      Nat.coprime_pow_right_iff (by norm_num)]
    exact Nat.coprime_comm.mpr
      (Nat.prime_two.coprime_iff_not_dvd.mpr hdodd)
  have hd15 : d ∣ 15 := by
    have h240 : (240 : ℕ) = 16 * 15 := rfl
    exact Nat.Coprime.dvd_of_dvd_mul_left hd16 (h240 ▸ hd2)
  have hd60 : d ∣ 60 := dvd_trans hd15 (by decide)
  have hda : d ∣ a := by
    have h := Nat.dvd_sub hd1 hd60
    rwa [Nat.add_sub_cancel] at h
  have : d ∣ Nat.gcd a 240 := Nat.dvd_gcd hda hd2
  rw [ha] at this
  exact Nat.dvd_one.mp this

/-- `(a + 60) % 240` stays coprime to 240. -/
private lemma coprime_mod60 {a : ℕ} (ha : a.Coprime 240) :
    ((a + 60) % 240).Coprime 240 := by
  show Nat.gcd ((a + 60) % 240) 240 = 1
  rw [gcd_mod240]
  exact coprime_add60 ha

/-- `(a + 180) % 240` stays coprime to 240. -/
private lemma coprime_mod180 {a : ℕ} (ha : a.Coprime 240) :
    ((a + 180) % 240).Coprime 240 := by
  show Nat.gcd ((a + 180) % 240) 240 = 1
  rw [gcd_mod240]
  have := coprime_add60 (coprime_add60 (coprime_add60 ha))
  rwa [show a + 60 + 60 + 60 = a + 180 from by omega] at this

/-- `w^{(a+60)%240·k} = w^{60k}·w^{ak}` — the shift relation. -/
private lemma w240_sigma_pow (a : ℕ) (k : ℤ) :
    w240 ^ ((((a + 60) % 240 : ℕ) : ℤ) * k) =
      w240 ^ (60 * k) * w240 ^ ((a : ℤ) * k) := by
  have hσ : (((a + 60) % 240 : ℕ) : ℤ) =
      (a + 60 : ℤ) - 240 * (((a + 60) / 240 : ℕ) : ℤ) := by
    have h' : (a + 60) % 240 + 240 * ((a + 60) / 240) = a + 60 :=
      Nat.mod_add_div _ _
    omega
  rw [hσ]
  rw [show ((a + 60 : ℤ) - 240 * (((a + 60) / 240 : ℕ) : ℤ)) * k =
      (a : ℤ) * k + 60 * k + 240 * (-(((a + 60) / 240 : ℕ) : ℤ) * k)
      from by ring]
  rw [w240_zpow_add240, ← zpow_add₀ w240_ne_zero]
  congr 1
  ring

/-- The `a ↦ a + 60` 4-cycle: `r(m) = w^{60m}·r(m)`. -/
private lemma rSum_shift60 (k : ℤ) :
    rSum k = w240 ^ (60 * k) * rSum k := by
  unfold rSum
  rw [mul_sum]
  have hsum : ∑ a ∈ S, w240 ^ ((((a + 60) % 240 : ℕ) : ℤ) * k) =
      ∑ b ∈ S, w240 ^ ((b : ℤ) * k) := by
    apply Finset.sum_nbij' (fun a => (a + 60) % 240)
      (fun b => (b + 180) % 240)
    · intro a ha
      have ⟨hlt, hcop⟩ := mem_S ha
      exact mem_S_of (Nat.mod_lt _ (by norm_num)) (coprime_mod60 hcop)
    · intro b hb
      have ⟨hlt, hcop⟩ := mem_S hb
      exact mem_S_of (Nat.mod_lt _ (by norm_num)) (coprime_mod180 hcop)
    · intro a ha
      have ⟨hlt, _⟩ := mem_S ha
      by_cases h180 : a < 180
      · rw [Nat.mod_eq_of_lt (by omega : a + 60 < 240)]
        rw [show a + 60 + 180 = a + 240 from by omega,
          Nat.add_mod_right, Nat.mod_eq_of_lt hlt]
      · push_neg at h180
        have e1 : (a + 60) % 240 = a - 180 := by
          rw [Nat.mod_eq_sub_mod (by omega : 240 ≤ a + 60),
            Nat.mod_eq_of_lt (by omega : a + 60 - 240 < 240)]
          omega
        rw [e1, show a - 180 + 180 = a from by omega,
          Nat.mod_eq_of_lt hlt]
    · intro b hb
      have ⟨hlt, _⟩ := mem_S hb
      by_cases h60 : b < 60
      · rw [Nat.mod_eq_of_lt (by omega : b + 180 < 240)]
        rw [show b + 180 + 60 = b + 240 from by omega,
          Nat.add_mod_right, Nat.mod_eq_of_lt hlt]
      · push_neg at h60
        have e1 : (b + 180) % 240 = b - 60 := by
          rw [Nat.mod_eq_sub_mod (by omega : 240 ≤ b + 180),
            Nat.mod_eq_of_lt (by omega : b + 180 - 240 < 240)]
          omega
        rw [e1, show b - 60 + 60 = b from by omega,
          Nat.mod_eq_of_lt hlt]
    · intro a _
      rfl
  rw [← hsum]
  apply Finset.sum_congr rfl
  intro a _
  rw [w240_sigma_pow]

/-- `w^{60k} ≠ 1` unless `4 | k`. -/
private lemma w240_pow60_ne_one {k : ℤ} (hk : ¬ (4 : ℤ) ∣ k) :
    w240 ^ (60 * k) ≠ 1 := by
  intro h
  rw [w240_prim.zpow_eq_one_iff_dvd] at h
  omega

/-- `r(m) = 0` for `4 ∤ m` — the `a ↦ a+60` cycle multiplies the sum
by `w^{60m} = I^m ≠ 1`. -/
private lemma rSum_eq_zero {k : ℤ} (hk : ¬ (4 : ℤ) ∣ k) :
    rSum k = 0 := by
  have h := rSum_shift60 k
  have hne := w240_pow60_ne_one hk
  have hzero : rSum k * (w240 ^ (60 * k) - 1) = 0 := by
    rw [mul_sub, mul_one, mul_comm (rSum k) _, ← h, sub_self]
  rcases mul_eq_zero.mp hzero with h1 | h2
  · exact h1
  · exact absurd (sub_eq_zero.mp h2) hne

/-- `w^{a·(−k)} = w^{(240−a)·k}` for `a ≤ 240`. -/
private lemma w240_neg_shift_pow {a : ℕ} (ha : a ≤ 240) (k : ℤ) :
    w240 ^ ((a : ℤ) * (-k)) = w240 ^ (((240 - a : ℕ) : ℤ) * k) := by
  rw [mul_neg, Nat.cast_sub ha]
  push_cast
  rw [show (240 - (a : ℤ)) * k = -(a : ℤ) * k + 240 * k from by ring,
    w240_zpow_add240, neg_mul]

/-- `a ↦ 240 − a` preserves coprimality to 240 for `0 < a < 240`. -/
private lemma coprime_neg {a : ℕ} (hpos : 0 < a) (hlt : a < 240)
    (ha : a.Coprime 240) : (240 - a).Coprime 240 := by
  show Nat.gcd (240 - a) 240 = 1
  have hd : Nat.gcd (240 - a) 240 ∣ Nat.gcd a 240 := by
    apply Nat.dvd_gcd
    · have h1 := Nat.gcd_dvd_left (240 - a) 240
      have h2 := Nat.gcd_dvd_right (240 - a) 240
      have h3 : Nat.gcd (240 - a) 240 ∣ 240 - (240 - a) :=
        Nat.dvd_sub h2 h1
      rwa [Nat.sub_sub_self (le_of_lt hlt)] at h3
    · exact Nat.gcd_dvd_right _ _
  rw [ha] at hd
  exact Nat.dvd_one.mp hd

/-- `r(−k) = r(k)` — the `a ↦ −a` involution. -/
private lemma rSum_neg (k : ℤ) : rSum (-k) = rSum k := by
  show ∑ a ∈ S, w240 ^ ((a : ℤ) * (-k)) = ∑ b ∈ S, w240 ^ ((b : ℤ) * k)
  apply Finset.sum_nbij' (fun a => 240 - a) (fun a => 240 - a)
  · intro a ha
    have ⟨hlt, hcop⟩ := mem_S ha
    have hpos : 0 < a := by
      rcases Nat.eq_zero_or_pos a with h | h
      · subst h
        have : Nat.gcd 0 240 = 1 := hcop
        rw [Nat.gcd_zero_left] at this
        norm_num at this
      · exact h
    exact mem_S_of (Nat.sub_lt (by norm_num) hpos)
      (coprime_neg hpos hlt hcop)
  · intro a ha
    have ⟨hlt, hcop⟩ := mem_S ha
    have hpos : 0 < a := by
      rcases Nat.eq_zero_or_pos a with h | h
      · subst h
        have : Nat.gcd 0 240 = 1 := hcop
        rw [Nat.gcd_zero_left] at this
        norm_num at this
      · exact h
    exact mem_S_of (Nat.sub_lt (by norm_num) hpos)
      (coprime_neg hpos hlt hcop)
  · intro a ha
    have ⟨hlt, _⟩ := mem_S ha
    exact Nat.sub_sub_self (le_of_lt hlt)
  · intro a ha
    have ⟨hlt, _⟩ := mem_S ha
    exact Nat.sub_sub_self (le_of_lt hlt)
  · intro a ha
    have ⟨hlt, _⟩ := mem_S ha
    exact w240_neg_shift_pow (le_of_lt hlt) k

/-- `uₖ` at the conjugate `wᶜ`. -/
private noncomputable def uc (c : ℕ) (k : ℤ) : ℂ :=
  w240 ^ ((c : ℤ) * k) + w240 ^ (-((c : ℤ) * k)) + 2

/-- `uc` in `(wᶜ)`-power form — for the `(x+1)²` factorization. -/
private lemma uc_pow (c : ℕ) (k : ℕ) :
    uc c (k : ℤ) = (w240 ^ c) ^ k + ((w240 ^ c) ^ k)⁻¹ + 2 := by
  simp only [uc, zpow_neg, ← Nat.cast_mul, zpow_natCast, pow_mul]

/-- `x·uₖ(x) = (x+1)²` at `x = wᶜ`. -/
private lemma pow_mul_uc (c k : ℕ) :
    (w240 ^ c) ^ k * uc c (k : ℤ) = ((w240 ^ c) ^ k + 1) ^ 2 := by
  rw [uc_pow]
  have hx : (w240 ^ c) ^ k ≠ 0 :=
    pow_ne_zero _ (pow_ne_zero _ w240_ne_zero)
  rw [mul_add, mul_add, mul_inv_cancel₀ hx]
  ring

/-- The `9`-term expansion of `uₖ·uₗ` at a conjugate. -/
private lemma uc_mul' (c : ℕ) (k l : ℤ) :
    uc c k * uc c l =
      w240 ^ ((c:ℤ) * (k + l)) + w240 ^ ((c:ℤ) * (k - l))
        + w240 ^ ((c:ℤ) * (l - k)) + w240 ^ ((c:ℤ) * (-(k + l)))
        + 2 * w240 ^ ((c:ℤ) * k) + 2 * w240 ^ (-((c:ℤ) * k))
        + 2 * w240 ^ ((c:ℤ) * l) + 2 * w240 ^ (-((c:ℤ) * l)) + 4 := by
  unfold uc
  have key : ∀ x y : ℤ, w240 ^ x * w240 ^ y = w240 ^ (x + y) :=
    fun x y => (zpow_add₀ w240_ne_zero x y).symm
  simp only [mul_add, add_mul]
  rw [key, key, key, key]
  ring_nf

/-- `Σ_{c∈S} w^{c·(e+f)} = r(e+f)` — name the summand. -/
private lemma rSum_def' (e : ℤ) :
    (∑ c ∈ S, w240 ^ ((c : ℤ) * e)) = rSum e := rfl

/-- The trace polynomial:
`F = (Xᵃ+1)²(Xᵇ+1)² + 4m·Xᵃ(Xᵇ+1)² − 16·X^{a+b}`, encoding
`X^{a+b}·(uₐuᵇ + 4m·uᵇ − 16)` — since `Xᵏ·uₖ = (Xᵏ+1)²`. -/
private noncomputable def tracePoly (a b : ℕ) (m : ℤ) : ℚ[X] :=
  (X ^ a + 1) ^ 2 * (X ^ b + 1) ^ 2
    + C (4 * (m : ℚ)) * X ^ a * (X ^ b + 1) ^ 2 - C 16 * X ^ (a + b)

/-- `F(wᶜ) = (wᶜ)^{a+b}·G_c` — the polynomial encodes the
conjugated equation. -/
private lemma tracePoly_eval (a b : ℕ) (m : ℤ) (c : ℕ) :
    aeval (w240 ^ c) (tracePoly a b m) =
      (w240 ^ c) ^ (a + b) *
        (uc c (a : ℤ) * uc c (b : ℤ) + 4 * (m : ℂ) * uc c (b : ℤ) - 16) := by
  unfold tracePoly
  simp only [map_add, map_sub, map_mul, map_pow, map_one, aeval_X,
    aeval_C]
  rw [pow_add, ← pow_mul_uc c a, ← pow_mul_uc c b]
  push_cast
  norm_num
  ring

/-- `G(w) = 0` transported to every conjugate `wᶜ`, `c ∈ S`. -/
private lemma tracePoly_conj_zero {a b : ℕ} {m : ℤ}
    (hF : aeval w240 (tracePoly a b m) = 0) {c : ℕ} (hc : c ∈ S) :
    aeval (w240 ^ c) (tracePoly a b m) = 0 := by
  have hdvd : minpoly ℚ w240 ∣ tracePoly a b m := minpoly.dvd ℚ w240 hF
  rw [← cyclotomic_eq_minpoly_rat w240_prim (by norm_num)] at hdvd
  obtain ⟨Q, hQ⟩ := hdvd
  have hprim : IsPrimitiveRoot (w240 ^ c) 240 :=
    w240_prim.pow_of_coprime c (mem_S hc).2
  have hmin : minpoly ℚ (w240 ^ c) = cyclotomic 240 ℚ :=
    (cyclotomic_eq_minpoly_rat hprim (by norm_num)).symm
  have hcyc : aeval (w240 ^ c) (cyclotomic 240 ℚ) = 0 := by
    rw [← hmin]
    exact minpoly.aeval _ _
  rw [hQ, map_mul, hcyc, zero_mul]

/-- `uₖ` summed over the units: `Σ_c uₖᶜ = r(k) + r(−k) + 128`. -/
private lemma sum_uc (k : ℤ) :
    ∑ c ∈ S, uc c k = rSum k + rSum (-k) + 128 := by
  show ∑ c ∈ S, (w240 ^ ((c:ℤ)*k) + w240 ^ (-((c:ℤ)*k)) + 2) =
    rSum k + rSum (-k) + 128
  rw [Finset.sum_add_distrib, Finset.sum_add_distrib]
  have h3 : (∑ _c ∈ S, (2 : ℂ)) = 128 := by
    rw [sum_const, card_S, nsmul_eq_mul]
    norm_num
  rw [h3]
  have hneg : ∀ x : ℕ,
      w240 ^ (-((x:ℤ) * k)) = w240 ^ ((x:ℤ) * (-k)) := by
    intro x
    congr 1
    ring
  rw [Finset.sum_congr rfl (fun x _ => hneg x)]
  rfl

/-- The full conjugate sum: `Σ_c G_c = 0` forces
`r(k₊) + r(k₋) = 384 − 256n`. -/
private lemma trace_eq {a b : ℕ} (m : ℤ)
    (haodd : ¬ (2 : ℤ) ∣ (a : ℤ)) (hbodd : ¬ (2 : ℤ) ∣ (b : ℤ))
    (hG : ∀ c ∈ S, uc c (a : ℤ) * uc c (b : ℤ) +
      4 * (m : ℂ) * uc c (b : ℤ) - 16 = 0) :
    rSum ((a : ℤ) + b) + rSum ((a : ℤ) - b) = 384 - 256 * (m : ℂ) := by
  have ha4 : ¬ (4 : ℤ) ∣ (a : ℤ) :=
    fun h => haodd (dvd_trans (by norm_num) h)
  have hb4 : ¬ (4 : ℤ) ∣ (b : ℤ) :=
    fun h => hbodd (dvd_trans (by norm_num) h)
  have hsum : ∑ c ∈ S, (uc c (a : ℤ) * uc c (b : ℤ) +
      4 * (m : ℂ) * uc c (b : ℤ) - 16) = 0 :=
    Finset.sum_eq_zero (fun c hc => hG c hc)
  have hA : ∑ c ∈ S, (uc c (a : ℤ) * uc c (b : ℤ)) =
      2 * rSum ((a:ℤ) + b) + 2 * rSum ((a:ℤ) - b) + 256 := by
    rw [Finset.sum_congr rfl (fun c _ => uc_mul' c (a:ℤ) (b:ℤ))]
    repeat rw [Finset.sum_add_distrib]
    simp only [← Finset.mul_sum, ← mul_neg]
    simp only [rSum_def']
    rw [Finset.sum_const, card_S, nsmul_eq_mul]
    have hb_minus : rSum ((b:ℤ) - a) = rSum ((a:ℤ) - b) := by
      rw [show (b:ℤ) - a = -((a:ℤ) - b) from by ring, rSum_neg]
    have hneg_ab : rSum (-((a:ℤ) + b)) = rSum ((a:ℤ) + b) := rSum_neg _
    have hnega : rSum (-(a:ℤ)) = rSum (a:ℤ) := rSum_neg _
    have hnegb : rSum (-(b:ℤ)) = rSum (b:ℤ) := rSum_neg _
    have hza : rSum (a:ℤ) = 0 := rSum_eq_zero ha4
    have hzb : rSum (b:ℤ) = 0 := rSum_eq_zero hb4
    rw [hb_minus, hneg_ab, hnega, hnegb, hza, hzb]
    ring
  have hB : ∑ c ∈ S, (4 * (m : ℂ) * uc c (b : ℤ)) =
      4 * (m : ℂ) * 128 := by
    rw [← Finset.mul_sum, sum_uc, rSum_neg, rSum_eq_zero hb4]
    ring
  have hC : ∑ _c ∈ S, (16 : ℂ) = 1024 := by
    rw [sum_const, card_S, nsmul_eq_mul]
    norm_num
  rw [Finset.sum_sub_distrib, Finset.sum_add_distrib, hA, hB, hC]
    at hsum
  linear_combination hsum / 2

/-- The parity kill: `r(k₊) + r(k₋) = 384 − 256m` is impossible —
one `r` vanishes (`k₊ − k₋ = 2b ≡ 2 mod 4`), the survivor is
bounded by `64`, but `|384 − 256m| = 128·|3−2m| ≥ 128`. -/
private lemma orbit_eq_impossible {a b : ℕ} (ha : 1 ≤ a) (hb : 1 ≤ b)
    (haodd : ¬ (2 : ℤ) ∣ (a : ℤ)) (hbodd : ¬ (2 : ℤ) ∣ (b : ℤ))
    (m : ℤ)
    (hG : ∀ c ∈ S, uc c (a : ℤ) * uc c (b : ℤ) +
      4 * (m : ℂ) * uc c (b : ℤ) - 16 = 0) : False := by
  have htr := trace_eq m haodd hbodd hG
  have hbound : ‖rSum ((a:ℤ) + b) + rSum ((a:ℤ) - b)‖ ≤ 64 := by
    by_cases h4 : (4 : ℤ) ∣ ((a:ℤ) + b)
    · have hd4 : ¬ (4 : ℤ) ∣ ((a:ℤ) - b) := by
        intro hdvd
        have hd : (4:ℤ) ∣ ((a:ℤ) + b) - ((a:ℤ) - b) :=
          dvd_sub h4 hdvd
        have h2b : ((a:ℤ) + b) - ((a:ℤ) - b) = 2 * (b:ℤ) := by ring
        rw [h2b] at hd
        -- 4 | 2b ⟹ 2 | b
        have h2dvd : (2:ℤ) ∣ (b:ℤ) := by
          rcases hd with ⟨q, hq⟩
          use q
          omega
        exact hbodd h2dvd
      rw [rSum_eq_zero hd4, add_zero]
      exact rSum_norm_le _
    · rw [rSum_eq_zero h4, zero_add]
      exact rSum_norm_le _
  rw [htr] at hbound
  have hbig : (128 : ℝ) ≤ |(384:ℝ) - 256 * (m : ℝ)| := by
    have hf : (384 : ℝ) - 256 * (m : ℝ) = 128 * (3 - 2 * (m : ℝ)) := by
      push_cast; ring
    rw [hf, abs_mul, abs_of_pos (by norm_num : (0:ℝ) < 128)]
    have hodd : (3 - 2 * m : ℤ) ≠ 0 := by omega
    have hge : (1:ℝ) ≤ |(3 - 2 * (m:ℝ) : ℝ)| := by
      have hi : (1:ℤ) ≤ |3 - 2 * m| := by
        have hp : 0 < |3 - 2 * m| := abs_pos.mpr hodd
        omega
      exact_mod_cast hi
    simpa using mul_le_mul_of_nonneg_left hge
      (by norm_num : (0:ℝ) ≤ 128)
  have hnorm : ‖(384:ℂ) - 256 * (m : ℂ)‖ =
      |(384:ℝ) - 256 * (m:ℝ)| := by
    have he : ((384:ℂ) - 256 * (m : ℂ)) =
        (((384 - 256 * (m : ℝ)) : ℝ) : ℂ) := by
      push_cast
      ring
    rw [he, Complex.norm_real, Real.norm_eq_abs]
  rw [hnorm] at hbound
  linarith

/-- **Orbit denominators for `i ≠ 0`**: the orbit point `1/(zᵢ+n)`
never lands on a node `zⱼ` — for all `n ≥ 1`, structurally. -/
theorem orbit_eval_ne_node {i : Fin (cardinalM + 1)} (hi : i ≠ 0)
    {n : ℕ} (hn : 1 ≤ n) (j : Fin (cardinalM + 1)) :
    (((node i : ℝ) + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ) := by
  intro h
  by_cases hj : j = 0
  · subst hj
    have h0 : (node (0 : Fin (cardinalM + 1)) : ℂ) = 0 := by
      unfold node
      simp
    rw [h0, inv_eq_zero] at h
    have hpos : (0:ℝ) < node i + (n:ℝ) :=
      add_pos_of_nonneg_of_pos (node_nonneg i) (by exact_mod_cast hn)
    have : node i + (n:ℝ) = 0 := by exact_mod_cast h
    linarith
  · have hi1 : (1:ℕ) ≤ (i : ℕ) :=
      Nat.one_le_iff_ne_zero.mpr (fun h' => hi (Fin.ext h'))
    have hj1 : (1:ℕ) ≤ (j : ℕ) :=
      Nat.one_le_iff_ne_zero.mpr (fun h' => hj (Fin.ext h'))
    push_cast at h
    have hmul : (node j : ℂ) * ((node i : ℂ) + (n : ℂ)) = 1 := by
      rw [← h]
      apply inv_mul_cancel₀
      have hpos : (0:ℝ) < node i + (n:ℝ) :=
        add_pos_of_nonneg_of_pos (node_nonneg i) (by exact_mod_cast hn)
      have hne : (((node i + (n:ℝ)) : ℝ) : ℂ) ≠ 0 := by
        exact_mod_cast (ne_of_gt hpos)
      convert hne using 2
      push_cast
      ring
    have hui := node_eq_w240 hi
    have huj := node_eq_w240 hj
    rw [hui, huj] at hmul
    -- kᵢ = 2i−1, kⱼ = 2j−1 as naturals (≥ 1)
    set ki := 2 * (i : ℕ) - 1 with hki
    set kj := 2 * (j : ℕ) - 1 with hkj
    have hkiZ : ((ki : ℕ) : ℤ) = 2 * (i : ℤ) - 1 := by
      rw [hki]; omega
    have hkjZ : ((kj : ℕ) : ℤ) = 2 * (j : ℤ) - 1 := by
      rw [hkj]; omega
    have h1a : (1:ℕ) ≤ ki := by rw [hki]; omega
    have h1b : (1:ℕ) ≤ kj := by rw [hkj]; omega
    have hodda : ¬ (2 : ℤ) ∣ ((ki : ℕ) : ℤ) := by rw [hkiZ]; omega
    have hoddb : ¬ (2 : ℤ) ∣ ((kj : ℕ) : ℤ) := by rw [hkjZ]; omega
    -- G₁ = 0
    have hG1 : uc 1 ((ki : ℕ) : ℤ) * uc 1 ((kj : ℕ) : ℤ) +
        4 * ((n : ℤ) : ℂ) * uc 1 ((kj : ℕ) : ℤ) - 16 = 0 := by
      have huci : uc 1 ((ki : ℕ) : ℤ) = uval (2 * (i : ℤ) - 1) := by
        rw [hkiZ]; simp [uc, uval]
      have hucj : uc 1 ((kj : ℕ) : ℤ) = uval (2 * (j : ℤ) - 1) := by
        rw [hkjZ]; simp [uc, uval]
      rw [huci, hucj]
      push_cast
      linear_combination 16 * hmul
    -- F(w) = 0
    have hF : aeval w240 (tracePoly ki kj (n : ℤ)) = 0 := by
      rw [← pow_one w240, tracePoly_eval ki kj (n : ℤ) 1]
      simp only [pow_one]
      rw [hG1, mul_zero]
    -- G_c = 0 at every conjugate
    have hG : ∀ c ∈ S, uc c ((ki : ℕ) : ℤ) * uc c ((kj : ℕ) : ℤ) +
        4 * ((n : ℤ) : ℂ) * uc c ((kj : ℕ) : ℤ) - 16 = 0 := by
      intro c hc
      have hFc := tracePoly_conj_zero hF hc
      rw [tracePoly_eval] at hFc
      rcases mul_eq_zero.mp hFc with h1 | h2
      · exact absurd h1
          (pow_ne_zero _ (pow_ne_zero _ w240_ne_zero))
      · exact h2
    exact orbit_eq_impossible h1a h1b hodda hoddb (n : ℤ) hG

end TraceArg

/-- **`hDen`, fully discharged** — every orbit denominator is nonzero,
all `i`, all `n ∈ [1, orbitN]` (in fact all `n ≥ 1`): `i = 0` by Niven
(`orbit_eval_ne_node_zero`), `i ≠ 0` by the Galois trace argument
(`orbit_eval_ne_node`). -/
theorem orbit_den_all (i : Fin (cardinalM + 1)) (n : ℕ)
    (hn : n ∈ Finset.Icc 1 orbitN) (j : Fin (cardinalM + 1)) :
    ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ) := by
  by_cases hi : i = 0
  · subst hi
    exact orbit_eval_ne_node_zero (Finset.mem_Icc.mp hn).1 j
  · exact orbit_eval_ne_node hi (Finset.mem_Icc.mp hn).1 j

/-- **`ker B ⊆ span{1⃗, z⃗}` with `hDen` discharged** — the only
remaining hypothesis is the measured ζ-moment nonvanishing `hmoment`
(the Andréief+STP certificate for real `s`; `|det₅₉| = 4.71e-1563`
certified at `s = ρ₁/2`). -/
theorem cardinalB_ker_le_span' (s : ℂ)
    (hmoment : ∀ g : Fin (cardinalM + 1) → ℂ,
      g 0 = 0 → g 1 = 0 → momentMat s *ᵥ g = 0 → g = 0)
    {v : Fin (cardinalM + 1) → ℂ} (hv : cardinalB s *ᵥ v = 0) :
    ∃ a b : ℂ, ∀ j, v j = a + b * (node j : ℂ) :=
  cardinalB_ker_le_span s
    (fun i _ n hn j => orbit_den_all i n hn j) hmoment hv

/-- **The desert with `hDen` discharged** — only the measured `hInv`
(`det(I−B(½)) ≠ 0`) remains. -/
theorem desert_residue_of_inv'
    (hInv : IsUnit (1 - cardinalB (1 / 2))) :
    Tendsto (fun s : ℂ => (s - 1 / 2) * cardinalRead.M11 s)
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 / 2)) :=
  desert_residue_of_inv hInv (fun i _ n hn j => orbit_den_all i n hn j)

/-- **The contract, `hDen` discharged.** The measured inputs are now
exactly: `hInv` (`det(I−B(½)) ≠ 0`), `hbulk` (top-factor det finite
check × tail bound), `hblock` (`blockRes = block`, limit level), and
`hzero` (`spectral_zeros`, continuum). Every orbit denominator is
structurally nonzero by `orbit_den_all`. -/
noncomputable def cardinalObligations'
    (hInv : IsUnit (1 - cardinalB (1 / 2)))
    (hbulk : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      (1 - cardinalRead.B s).det ≠ 0)
    (hblock : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      cardinalRead.blockRes s = cardinalRead.block s)
    (hzero : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      ((1 - cardinalRead.L s).det = 0 ↔ riemannZeta (2 * s) = 0)) :
    DevinoidObligations cardinalRead where
  bulk_ne_zero := hbulk
  block_closed := hblock
  spectral_zeros := hzero
  desert := desert_residue_of_inv' hInv

end DevinoidCriterion
