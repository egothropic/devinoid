import Naturalpi.TailBound

/-!
CONTINUUM BLOCK — the telescoping layer: two of the three `hpick`
pickoffs are THEOREMS of the continuum transfer operator.

The continuum bulk (KISSING-SINGULARITY §1, THE-CARDINAL-ZETA):

  (T_s φ)(x) = Σ_{n≥1} (x+n)^{-2s}·[φ(1/(x+n)) − φ(0) − φ'(0)/(x+n)]

The telescoping family (PICKOFF-REDUCTION / PICKOFF-CLOSURE findings):
`f₁(y) = (1+y)^{-2s}` satisfies `w_n·f₁(y_n) = w_{n+1}` — a
fractional index shift — and `g₁(y) = (1+y)^{-(2s+1)}` satisfies
`w_n·g₁(y_n) = w_{n+1} − v_{n+1}`. The defect-subtracted sums then
collapse WITHOUT any Hurwitz continuation:

  T f₁ = −f₁ + 2s·b        (the telescope w_{n+1} − w_n → −w₁ = −f₁)
  T g₁ = g₁ − f₁ + 2s·b

⟹ (1−T)(f₁ − g₁) = f₁, and `h := f₁ − g₁` has `h(0) = 0`,
`h'(0) = −2s + (2s+1) = 1` — exactly the boundary data closing both
b-pickoffs for any left-resolvent `S` of `1−T`:

  Sb = (2h − f₁)/(2s)   ⟹   e0ᵀSb = −1/(2s),   d0ᵀSb = 1 + 1/s.

No analytic continuation is needed anywhere in this file: the defect
subtraction makes every `tsum` converge for `0 < σ`, and the `b`
column's series converges outright (`2σ + 1 > 1`).

The pickoffs proven here are CONTINUUM-level (see
DISCRETE-CONTINUUM-GAP.finding.md): on the discrete `Blim` they carry
a collocation residual ~1e-46.

DOMAIN NOTE: the read lives on `Ici (0:ℝ) → ℂ`. The telescoping
identity `h − Th = f₁` holds for `x ≥ 0` but FAILS for `x < −1`
(negative-base `cpow` phases don't cancel), so the resolvent axiom
`S ∘ (1−T) = id` can only be honest on the half-line — the paper's
domain anyway (`x ∈ [0,1]`). `d0` is an abstract boundary functional
with spec hypotheses on the telescoping functions (instantiated by
`deriv · 0` on differentiable inputs — `hasDerivAt_contF1` and friends
prove those values hold).
-/

namespace DevinoidCriterion

open Complex Filter Topology

section ContinuumObjects

variable (s : ℂ)

/-- **The orbit weight** `w_n(x) = (x+n+1)^{-2s}` — `n : ℕ` indexes the
corpus's `n+1 ∈ {1,2,…}`; the base is `ofReal` of a positive real. -/
noncomputable def contW (x : ℝ) (n : ℕ) : ℂ :=
  ((x + (n : ℝ) + 1 : ℝ) : ℂ) ^ (-2 * s)

/-- **The orbit point** `y_n(x) = 1/(x+n+1) ∈ (0,1]`. -/
noncomputable def contY (x : ℝ) (n : ℕ) : ℝ := (x + (n : ℝ) + 1)⁻¹

/-- **The `v`-weight** `v_n(x) = (x+n+1)^{-(2s+1)}` — the `b`-column
summand. -/
noncomputable def contV (x : ℝ) (n : ℕ) : ℂ :=
  ((x + (n : ℝ) + 1 : ℝ) : ℂ) ^ (-(2 * s + 1))

/-- **The continuum bulk operator** — the defect-subtracted orbit sum
`(Tφ)(x) = Σ' w_n·[φ(y_n) − φ(0) − y_n·φ'(0)]`. -/
noncomputable def continuumT (φ : ℝ → ℂ) (x : ℝ) : ℂ :=
  ∑' n : ℕ, contW s x n * (φ (contY x n) - φ 0 - (contY x n : ℂ) * deriv φ 0)

/-- **The derivative channel** `b(x) = Σ' v_n` — convergent for `σ > 0`
(exponent `2σ+1 > 1`). -/
noncomputable def contB (x : ℝ) : ℂ := ∑' n : ℕ, contV s x n

/-- **`f₁(y) = (1+y)^{-2s}`** — the first telescoping function. -/
noncomputable def contF1 : ℝ → ℂ := fun y ↦ ((1 + y : ℝ) : ℂ) ^ (-2 * s)

/-- **`g₁(y) = (1+y)^{-(2s+1)}`** — the second telescoping function. -/
noncomputable def contG1 : ℝ → ℂ := fun y ↦ ((1 + y : ℝ) : ℂ) ^ (-(2 * s + 1))

/-- **`h = f₁ − g₁`** — the resolvent preimage `(1−T)⁻¹f₁`. -/
noncomputable def contH : ℝ → ℂ := contF1 s - contG1 s

end ContinuumObjects

section Estimates

variable {s : ℂ}

private theorem contX_pos {x : ℝ} (hx : 0 ≤ x) (n : ℕ) : 0 < x + (n : ℝ) + 1 :=
  add_pos_of_nonneg_of_pos (add_nonneg hx (Nat.cast_nonneg _)) one_pos

/-- `ofReal`-base `cpow` through `exp·log` — the engine for the
telescoping algebra. -/
private theorem ofReal_cpow_eq_exp {t : ℝ} (ht : 0 < t) (c : ℂ) :
    ((t : ℂ) ^ c) = Complex.exp (c * (Real.log t : ℂ)) := by
  rw [Complex.cpow_def_of_ne_zero (ofReal_ne_zero.mpr ht.ne'),
    ← Complex.ofReal_log (le_of_lt ht)]
  congr 1
  ring

private theorem contW_norm (x : ℝ) (hx : 0 ≤ x) (n : ℕ) :
    ‖contW s x n‖ = (x + (n : ℝ) + 1) ^ (-(2 * s.re)) := by
  rw [contW, Complex.norm_cpow_eq_rpow_re_of_pos (contX_pos hx n)]
  congr 1
  simp [neg_mul]

private theorem contV_norm (x : ℝ) (hx : 0 ≤ x) (n : ℕ) :
    ‖contV s x n‖ = (x + (n : ℝ) + 1) ^ (-(2 * s.re + 1)) := by
  rw [contV, Complex.norm_cpow_eq_rpow_re_of_pos (contX_pos hx n)]
  congr 1
  simp

private theorem rpow_bound_summable (hσ : 0 < s.re) :
    Summable fun n : ℕ ↦ ((n : ℝ) + 1) ^ (-(2 * s.re + 1)) := by
  have h : Summable fun n : ℕ ↦ ((n + 1 : ℕ) : ℝ) ^ (-(2 * s.re + 1)) :=
    (summable_nat_add_iff 1).mpr (Real.summable_nat_rpow.mpr (by linarith))
  exact h.congr fun n ↦ by simp

/-- The b-column summand is summable for `σ > 0`. -/
private theorem contV_summable (hσ : 0 < s.re) (x : ℝ) (hx : 0 ≤ x) :
    Summable fun n : ℕ ↦ contV s x n := by
  apply Summable.of_norm_bounded (rpow_bound_summable hσ)
  intro n
  rw [contV_norm x hx n]
  exact Real.rpow_le_rpow_of_nonpos (by positivity : (0:ℝ) < (n:ℝ) + 1)
    (by linarith) (by linarith)

private theorem contW_tendsto_zero (hσ : 0 < s.re) (x : ℝ) (hx : 0 ≤ x) :
    Tendsto (fun n : ℕ ↦ contW s x n) atTop (𝓝 0) := by
  rw [tendsto_zero_iff_norm_tendsto_zero]
  have hnorm : ∀ n : ℕ, ‖contW s x n‖ = (x + (n : ℝ) + 1) ^ (-(2 * s.re)) :=
    contW_norm x hx
  simp_rw [hnorm]
  have htop : Tendsto (fun n : ℕ ↦ (x + (n : ℝ) + 1)) atTop atTop :=
    tendsto_atTop_mono (fun n ↦ by
      have hn : (0:ℝ) ≤ (n:ℝ) := Nat.cast_nonneg n
      linarith) tendsto_natCast_atTop_atTop
  exact (tendsto_rpow_neg_atTop (by linarith)).comp htop

/-- `w_{n+1} = w_n · u_n^{-2s}` where `u_n = (x+n+2)/(x+n+1)`. -/
private theorem contW_succ (x : ℝ) (hx : 0 ≤ x) (n : ℕ) :
    contW s x (n + 1) =
      contW s x n * (((((x + (n : ℝ) + 1) + 1) / (x + (n : ℝ) + 1) : ℝ) : ℂ)
        ^ (-2 * s)) := by
  have hpos : 0 < x + (n : ℝ) + 1 := contX_pos hx n
  have hu : x + ((n : ℝ) + 1) + 1 =
      (x + (n : ℝ) + 1) * ((x + (n : ℝ) + 1 + 1) / (x + (n : ℝ) + 1)) := by
    field_simp
    ring
  unfold contW
  rw [show (↑(n + 1) : ℝ) = (n : ℝ) + 1 by push_cast; ring, hu, ofReal_mul,
    Complex.mul_cpow_ofReal_nonneg (le_of_lt hpos)
      (div_nonneg (by linarith) (le_of_lt hpos))]

/-- The telescoping summand is summable: `‖w_{n+1} − w_n‖ ≤
2‖2s‖·(n+1)^{-(2σ+1)}` eventually, since `w_{n+1} − w_n =
w_n·(u_n^{-2s} − 1)` with `u_n = 1 + 1/(x+n+1)` and `‖e^z − 1‖ ≤ 2‖z‖`. -/
private theorem contWdiff_summable (hσ : 0 < s.re) (x : ℝ) (hx : 0 ≤ x) :
    Summable fun n : ℕ ↦ contW s x (n + 1) - contW s x n := by
  apply Summable.of_norm_bounded_eventually_nat
    ((rpow_bound_summable hσ).mul_left (2 * ‖2 * s‖))
  rw [eventually_atTop]
  refine ⟨⌈‖2 * s‖⌉₊, fun n hn ↦ ?_⟩
  have ha : 0 < x + (n : ℝ) + 1 := contX_pos hx n
  have hane : (x + (n : ℝ) + 1) ≠ 0 := ne_of_gt ha
  set u := (x + (n : ℝ) + 1 + 1) / (x + (n : ℝ) + 1) with hu_def
  have hu1 : (1:ℝ) < u := by
    rw [hu_def]
    exact (one_lt_div ha).mpr (by linarith)
  have hu_pos : 0 < u := lt_trans one_pos hu1
  have hsucc : contW s x (n + 1) = contW s x n * (u : ℂ) ^ (-2 * s) := by
    rw [hu_def]
    exact contW_succ x hx n
  rw [hsucc, show contW s x n * (u : ℂ) ^ (-2 * s) - contW s x n =
      contW s x n * ((u : ℂ) ^ (-2 * s) - 1) by ring, norm_mul]
  have hlogu_pos : 0 < Real.log u := Real.log_pos hu1
  have hlogu : Real.log u ≤ u - 1 := Real.log_le_sub_one_of_pos hu_pos
  have hu_sub : u - 1 = (x + (n : ℝ) + 1)⁻¹ := by
    rw [hu_def]
    field_simp
    ring
  have hlog_le : Real.log u ≤ (x + (n : ℝ) + 1)⁻¹ :=
    le_trans hlogu (le_of_eq hu_sub)
  have hn1 : ‖2 * s‖ ≤ (n : ℝ) + 1 := by
    have h1 : ‖2 * s‖ ≤ (⌈‖2 * s‖⌉₊ : ℝ) := Nat.le_ceil _
    have h2' : (⌈‖2 * s‖⌉₊ : ℝ) ≤ (n : ℝ) := by exact_mod_cast hn
    linarith
  have hnu : ‖(Real.log u : ℂ)‖ = Real.log u := by
    have hnorm' := RCLike.norm_ofReal (K := ℂ) (Real.log u)
    rw [abs_of_nonneg (le_of_lt hlogu_pos)] at hnorm'
    exact hnorm'
  have hns : ‖-2 * s‖ = ‖2 * s‖ := by
    rw [show (-2 : ℂ) * s = -(2 * s) by ring, norm_neg]
  have hz : ‖-2 * s * (Real.log u : ℂ)‖ ≤ 1 := by
    rw [norm_mul, hnu, hns]
    calc ‖2 * s‖ * Real.log u ≤ ‖2 * s‖ * (x + (n : ℝ) + 1)⁻¹ :=
          mul_le_mul_of_nonneg_left hlog_le (norm_nonneg _)
      _ = ‖2 * s‖ / (x + (n : ℝ) + 1) := by rw [div_eq_mul_inv]
      _ ≤ ‖2 * s‖ / ((n : ℝ) + 1) :=
          div_le_div_of_nonneg_left (norm_nonneg _) (by positivity)
            (by have hn' : (0:ℝ) ≤ (n:ℝ) := Nat.cast_nonneg n; linarith)
      _ ≤ 1 := by
          rw [div_le_one (by positivity : (0:ℝ) < (n:ℝ) + 1)]
          exact hn1
  have hU : ‖(u : ℂ) ^ (-2 * s) - 1‖ ≤ 2 * ‖2 * s‖ * (x + (n : ℝ) + 1)⁻¹ := by
    rw [ofReal_cpow_eq_exp hu_pos,
      show 2 * ‖2 * s‖ * (x + (n : ℝ) + 1)⁻¹ =
        2 * (‖2 * s‖ * (x + (n : ℝ) + 1)⁻¹) from mul_assoc _ _ _]
    have he := Complex.norm_exp_sub_one_le hz
    rw [norm_mul, hnu, hns] at he
    exact le_trans he (mul_le_mul_of_nonneg_left (a := (2:ℝ))
      (mul_le_mul_of_nonneg_left hlog_le (norm_nonneg (2 * s))) two_pos.le)
  rw [contW_norm x hx n]
  refine le_trans (mul_le_mul_of_nonneg_left hU
    (Real.rpow_nonneg (le_of_lt ha) _)) ?_
  rw [← Real.rpow_neg_one (x + (n : ℝ) + 1),
    show (x + (n : ℝ) + 1) ^ (-(2 * s.re)) *
        (2 * ‖2 * s‖ * (x + (n : ℝ) + 1) ^ ((-1 : ℝ))) =
      2 * ‖2 * s‖ * ((x + (n : ℝ) + 1) ^ (-(2 * s.re)) *
        (x + (n : ℝ) + 1) ^ ((-1 : ℝ))) by ring,
    ← Real.rpow_add ha,
    show (-(2 * s.re)) + (-1 : ℝ) = -(2 * s.re + 1) by ring]
  exact mul_le_mul_of_nonneg_left
    (Real.rpow_le_rpow_of_nonpos (by positivity)
      (by have hn' : (0:ℝ) ≤ (n:ℝ) := Nat.cast_nonneg n; linarith)
      (by linarith)) (by positivity)

/-- **The telescope** — `Σ'_{n≥0} (w_{n+1} − w_n) = −w_0`: partial sums
are `w_N − w_0 → −w_0`. -/
private theorem contW_telescope (hσ : 0 < s.re) (x : ℝ) (hx : 0 ≤ x) :
    ∑' n : ℕ, (contW s x (n + 1) - contW s x n) = -contW s x 0 := by
  have hsum := contWdiff_summable hσ x hx
  have hlim : Tendsto (fun N : ℕ ↦ contW s x N - contW s x 0) atTop
      (𝓝 (0 - contW s x 0)) :=
    (contW_tendsto_zero hσ x hx).sub tendsto_const_nhds
  have hpart : Tendsto (fun N : ℕ ↦ ∑ n ∈ Finset.range N,
      (contW s x (n + 1) - contW s x n)) atTop (𝓝 (-contW s x 0)) := by
    simp_rw [Finset.sum_range_sub (fun n ↦ contW s x n)]
    simpa using hlim
  exact tendsto_nhds_unique hsum.hasSum.tendsto_sum_nat hpart

end Estimates

section BoundaryData

variable {s : ℂ}

private theorem contF1_zero : contF1 s 0 = 1 := by
  simp [contF1]

private theorem contG1_zero : contG1 s 0 = 1 := by
  simp [contG1]

private theorem hasDerivAt_contF1 (hs0 : s ≠ 0) :
    HasDerivAt (contF1 s) (-2 * s) 0 := by
  have hr : -2 * s ≠ 0 := mul_ne_zero (neg_ne_zero.mpr two_ne_zero) hs0
  have hinner : HasDerivAt (fun y : ℝ ↦ 1 + y) 1 0 :=
    (hasDerivAt_const_add_iff (f := fun x : ℝ ↦ x) (f' := (1:ℝ))
      (x := (0:ℝ)) (1 : ℝ)).mpr (hasDerivAt_id' 0)
  have h := (hasDerivAt_ofReal_cpow_const (x := (1 : ℝ) + 0)
      (by norm_num : (1 : ℝ) + 0 ≠ 0) hr).scomp 0 hinner
  refine h.congr_of_eventuallyEq ?_ |>.congr_deriv ?_
  · filter_upwards with y
    rfl
  · simp

private theorem hasDerivAt_contG1 (h2s1 : 2 * s + 1 ≠ 0) :
    HasDerivAt (contG1 s) (-(2 * s + 1)) 0 := by
  have hr : -(2 * s + 1) ≠ 0 := neg_ne_zero.mpr h2s1
  have hinner : HasDerivAt (fun y : ℝ ↦ 1 + y) 1 0 :=
    (hasDerivAt_const_add_iff (f := fun x : ℝ ↦ x) (f' := (1:ℝ))
      (x := (0:ℝ)) (1 : ℝ)).mpr (hasDerivAt_id' 0)
  have h := (hasDerivAt_ofReal_cpow_const (x := (1 : ℝ) + 0)
      (by norm_num : (1 : ℝ) + 0 ≠ 0) hr).scomp 0 hinner
  refine h.congr_of_eventuallyEq ?_ |>.congr_deriv ?_
  · filter_upwards with y
    rfl
  · simp

private theorem hasDerivAt_contH (hs0 : s ≠ 0) (h2s1 : 2 * s + 1 ≠ 0) :
    HasDerivAt (contH s) 1 0 := by
  have h := (hasDerivAt_contF1 hs0).sub (hasDerivAt_contG1 h2s1)
  have hv : -2 * s - -(2 * s + 1) = 1 := by ring
  rwa [hv] at h

private theorem deriv_contF1 (hs0 : s ≠ 0) : deriv (contF1 s) 0 = -2 * s :=
  (hasDerivAt_contF1 hs0).deriv

private theorem deriv_contG1 (h2s1 : 2 * s + 1 ≠ 0) :
    deriv (contG1 s) 0 = -(2 * s + 1) :=
  (hasDerivAt_contG1 h2s1).deriv

private theorem deriv_contH (hs0 : s ≠ 0) (h2s1 : 2 * s + 1 ≠ 0) :
    deriv (contH s) 0 = 1 :=
  (hasDerivAt_contH hs0 h2s1).deriv

end BoundaryData

section Telescoping

variable {s : ℂ}

/-- `1 + y_n = (x+n+2)/(x+n+1)` — the orbit point plus one. -/
private theorem one_add_contY {x : ℝ} (hx : 0 ≤ x) (n : ℕ) :
    1 + contY x n = (x + (n : ℝ) + 1 + 1) / (x + (n : ℝ) + 1) := by
  have h := contX_pos hx n
  unfold contY
  field_simp

/-- **`w_n·y_n = v_n`** — the `x·w` factorization feeding the `d0`
channel. -/
private theorem contW_mul_contY {x : ℝ} (hx : 0 ≤ x) (n : ℕ) :
    contW s x n * (contY x n : ℂ) = contV s x n := by
  have ha := contX_pos hx n
  have hane : ((x + (n : ℝ) + 1 : ℝ) : ℂ) ≠ 0 :=
    ofReal_ne_zero.mpr (ne_of_gt ha)
  unfold contW contV contY
  rw [ofReal_inv, ← cpow_neg_one, ← cpow_add _ _ hane,
    show (-2 * s) + (-1 : ℂ) = -(2 * s + 1) by ring]

/-- **`w_n·f₁(y_n) = w_{n+1}`** — the fractional shift: `(1+y_n) =
(x+n+2)/(x+n+1)`, so the `(x+n+1)^{-2s}` weight cancels the ratio's
denominator and `exp·log` algebra closes it. -/
private theorem contW_mul_f1 (x : ℝ) (hx : 0 ≤ x) (n : ℕ) :
    contW s x n * contF1 s (contY x n) = contW s x (n + 1) := by
  set a := x + (n : ℝ) + 1 with ha_def
  have ha : 0 < a := contX_pos hx n
  have ha1 : (0:ℝ) < a + 1 := by linarith
  have h1y : (1:ℝ) + contY x n = (a + 1) / a := by
    have h := one_add_contY hx n
    rw [← ha_def] at h
    exact h
  have hlog : Real.log (1 + contY x n) = Real.log (a + 1) - Real.log a := by
    rw [h1y, Real.log_div (ne_of_gt ha1) (ne_of_gt ha)]
  have hmain : contW s x n * contF1 s (contY x n) =
      Complex.exp (-2 * s * (Real.log (a + 1) : ℂ)) := by
    unfold contW contF1
    rw [ofReal_cpow_eq_exp ha (-2 * s),
      ofReal_cpow_eq_exp (by rw [h1y]; exact div_pos ha1 ha) (-2 * s),
      ← Complex.exp_add]
    congr 1
    rw [hlog]
    push_cast
    ring
  have hw1 : contW s x (n + 1) =
      Complex.exp (-2 * s * (Real.log (a + 1) : ℂ)) := by
    have hs2 : x + ((n : ℝ) + 1) + 1 = a + 1 := by rw [ha_def]; ring
    unfold contW
    rw [show (↑(n + 1) : ℝ) = (n : ℝ) + 1 by push_cast; ring, hs2,
      ofReal_cpow_eq_exp ha1]
  rw [hmain, hw1]

/-- **`w_n·g₁(y_n) = w_{n+1} − v_{n+1}`** — same shift with exponent
`−(2s+1)`: the leftover factor `x+n+1` splits `(a+1)^{-(2s+1)}·a` into
`(a+1)^{-2s} − (a+1)^{-(2s+1)}`. -/
private theorem contW_mul_g1 (x : ℝ) (hx : 0 ≤ x) (n : ℕ) :
    contW s x n * contG1 s (contY x n) =
      contW s x (n + 1) - contV s x (n + 1) := by
  set a := x + (n : ℝ) + 1 with ha_def
  have ha : 0 < a := contX_pos hx n
  have ha1 : (0:ℝ) < a + 1 := by linarith
  have h1y : (1:ℝ) + contY x n = (a + 1) / a := by
    have h := one_add_contY hx n
    rw [← ha_def] at h
    exact h
  have hlog : Real.log (1 + contY x n) = Real.log (a + 1) - Real.log a := by
    rw [h1y, Real.log_div (ne_of_gt ha1) (ne_of_gt ha)]
  have hval : contW s x n * contG1 s (contY x n) =
      (a : ℂ) * ((a + 1 : ℝ) : ℂ) ^ (-(2 * s + 1)) := by
    unfold contW contG1
    rw [ofReal_cpow_eq_exp ha (-2 * s),
      ofReal_cpow_eq_exp (by rw [h1y]; exact div_pos ha1 ha) (-(2 * s + 1)),
      ← Complex.exp_add]
    have hexp : -2 * s * (Real.log a : ℂ) +
        -(2 * s + 1) * (Real.log (1 + contY x n) : ℂ) =
        (Real.log a : ℂ) + -(2 * s + 1) * (Real.log (a + 1) : ℂ) := by
      rw [hlog]
      push_cast
      ring
    rw [hexp, Complex.exp_add, ← ofReal_cpow_eq_exp ha1 (-(2 * s + 1)),
      ← Complex.ofReal_exp, Real.exp_log ha]
  have hw1 : contW s x (n + 1) = ((a + 1 : ℝ) : ℂ) ^ (-2 * s) := by
    have hs2 : x + ((n : ℝ) + 1) + 1 = a + 1 := by rw [ha_def]; ring
    unfold contW
    rw [show (↑(n + 1) : ℝ) = (n : ℝ) + 1 by push_cast; ring, hs2]
  have hv1 : contV s x (n + 1) = ((a + 1 : ℝ) : ℂ) ^ (-(2 * s + 1)) := by
    have hs2 : x + ((n : ℝ) + 1) + 1 = a + 1 := by rw [ha_def]; ring
    unfold contV
    rw [show (↑(n + 1) : ℝ) = (n : ℝ) + 1 by push_cast; ring, hs2]
  have hane : ((a + 1 : ℝ) : ℂ) ≠ 0 := ofReal_ne_zero.mpr (ne_of_gt ha1)
  have hmul : ((a + 1 : ℝ) : ℂ) * ((a + 1 : ℝ) : ℂ) ^ (-(2 * s + 1)) =
      ((a + 1 : ℝ) : ℂ) ^ (-2 * s) := by
    nth_rewrite 1 [← cpow_one ((a + 1 : ℝ) : ℂ)]
    rw [← cpow_add _ _ hane, show (1 : ℂ) + -(2 * s + 1) = -2 * s by ring]
  have hac : (a : ℂ) * ((a + 1 : ℝ) : ℂ) ^ (-(2 * s + 1)) =
      ((a + 1 : ℝ) : ℂ) ^ (-2 * s) - ((a + 1 : ℝ) : ℂ) ^ (-(2 * s + 1)) := by
    have ha_cast : (a : ℂ) = ((a + 1 : ℝ) : ℂ) - 1 := by simp
    rw [ha_cast, sub_mul, hmul, one_mul]
  rw [hval, hac, hw1, hv1]

end Telescoping

section Summands

variable {s : ℂ}

/-- **The f₁-summand collapses**: `w_n·[f₁(y_n) − 1 − y_n·(−2s)]
= (w_{n+1} − w_n) + 2s·v_n`. -/
private theorem summand_f1 (hs0 : s ≠ 0) (x : ℝ) (hx : 0 ≤ x) (n : ℕ) :
    contW s x n * (contF1 s (contY x n) - contF1 s 0 -
        (contY x n : ℂ) * deriv (contF1 s) 0) =
      (contW s x (n + 1) - contW s x n) + 2 * s * contV s x n := by
  have key := contW_mul_f1 (s := s) x hx n
  have hvy := contW_mul_contY (s := s) hx n
  rw [contF1_zero, deriv_contF1 hs0]
  calc contW s x n * (contF1 s (contY x n) - 1 - (contY x n : ℂ) * (-2 * s))
      = contW s x n * contF1 s (contY x n) - contW s x n -
        (contW s x n * (contY x n : ℂ)) * (-2 * s) := by ring
    _ = (contW s x (n + 1) - contW s x n) + 2 * s * contV s x n := by
        rw [key, hvy]; ring

private theorem summand_f1_summable (hσ : 0 < s.re) (hs0 : s ≠ 0)
    (x : ℝ) (hx : 0 ≤ x) :
    Summable fun n : ℕ ↦ contW s x n * (contF1 s (contY x n) - contF1 s 0 -
        (contY x n : ℂ) * deriv (contF1 s) 0) := by
  rw [show (fun n : ℕ ↦ contW s x n * (contF1 s (contY x n) - contF1 s 0 -
        (contY x n : ℂ) * deriv (contF1 s) 0)) =
      fun n : ℕ ↦ (contW s x (n + 1) - contW s x n) + 2 * s * contV s x n
      from funext (summand_f1 hs0 x hx)]
  exact (contWdiff_summable hσ x hx).add ((contV_summable hσ x hx).mul_left _)

/-- **The g₁-summand collapses**: `w_n·[g₁(y_n) − 1 − y_n·(−(2s+1))]
= (w_{n+1} − w_n) − v_{n+1} + (2s+1)·v_n`. -/
private theorem summand_g1 (h2s1 : 2 * s + 1 ≠ 0) (x : ℝ) (hx : 0 ≤ x)
    (n : ℕ) :
    contW s x n * (contG1 s (contY x n) - contG1 s 0 -
        (contY x n : ℂ) * deriv (contG1 s) 0) =
      (contW s x (n + 1) - contW s x n) - contV s x (n + 1) +
        (2 * s + 1) * contV s x n := by
  have key := contW_mul_g1 (s := s) x hx n
  have hvy := contW_mul_contY (s := s) hx n
  rw [contG1_zero, deriv_contG1 h2s1]
  calc contW s x n * (contG1 s (contY x n) - 1 -
        (contY x n : ℂ) * (-(2 * s + 1)))
      = contW s x n * contG1 s (contY x n) - contW s x n -
        (contW s x n * (contY x n : ℂ)) * (-(2 * s + 1)) := by ring
    _ = (contW s x (n + 1) - contW s x n) - contV s x (n + 1) +
        (2 * s + 1) * contV s x n := by
        rw [key, hvy]; ring

private theorem contV_succ_summable (hσ : 0 < s.re) (x : ℝ) (hx : 0 ≤ x) :
    Summable fun n : ℕ ↦ contV s x (n + 1) :=
  (summable_nat_add_iff 1).mpr (contV_summable hσ x hx)

private theorem summand_g1_summable (hσ : 0 < s.re) (h2s1 : 2 * s + 1 ≠ 0)
    (x : ℝ) (hx : 0 ≤ x) :
    Summable fun n : ℕ ↦ contW s x n * (contG1 s (contY x n) - contG1 s 0 -
        (contY x n : ℂ) * deriv (contG1 s) 0) := by
  rw [show (fun n : ℕ ↦ contW s x n * (contG1 s (contY x n) - contG1 s 0 -
        (contY x n : ℂ) * deriv (contG1 s) 0)) =
      fun n : ℕ ↦ (contW s x (n + 1) - contW s x n) - contV s x (n + 1) +
        (2 * s + 1) * contV s x n
      from funext (summand_g1 h2s1 x hx)]
  exact ((contWdiff_summable hσ x hx).sub (contV_succ_summable hσ x hx)).add
    ((contV_summable hσ x hx).mul_left _)

/-- **`T f₁ = −f₁ + 2s·b`** — the first telescoping theorem. -/
theorem continuumT_f1 (hσ : 0 < s.re) (hs0 : s ≠ 0) {x : ℝ} (hx : 0 ≤ x) :
    continuumT s (contF1 s) x = -contF1 s x + 2 * s * contB s x := by
  unfold continuumT contB
  rw [show (fun n : ℕ ↦ contW s x n * (contF1 s (contY x n) - contF1 s 0 -
        (contY x n : ℂ) * deriv (contF1 s) 0)) =
      fun n : ℕ ↦ (contW s x (n + 1) - contW s x n) + 2 * s * contV s x n
      from funext (summand_f1 hs0 x hx)]
  rw [(contWdiff_summable hσ x hx).tsum_add
      ((contV_summable hσ x hx).mul_left _),
    tsum_mul_left, contW_telescope hσ x hx]
  have hw0 : contW s x 0 = contF1 s x := by
    have h0 : x + ((0 : ℕ) : ℝ) + 1 = 1 + x := by push_cast; ring
    unfold contW contF1
    rw [h0]
  rw [hw0]

/-- **`T g₁ = g₁ − f₁ + 2s·b`** — the second telescoping theorem. -/
theorem continuumT_g1 (hσ : 0 < s.re) (h2s1 : 2 * s + 1 ≠ 0) {x : ℝ}
    (hx : 0 ≤ x) :
    continuumT s (contG1 s) x = contG1 s x - contF1 s x + 2 * s * contB s x := by
  unfold continuumT contB
  rw [show (fun n : ℕ ↦ contW s x n * (contG1 s (contY x n) - contG1 s 0 -
        (contY x n : ℂ) * deriv (contG1 s) 0)) =
      fun n : ℕ ↦ (contW s x (n + 1) - contW s x n) - contV s x (n + 1) +
        (2 * s + 1) * contV s x n
      from funext (summand_g1 h2s1 x hx)]
  rw [((contWdiff_summable hσ x hx).sub (contV_succ_summable hσ x hx)).tsum_add
      ((contV_summable hσ x hx).mul_left _),
    (contWdiff_summable hσ x hx).tsum_sub (contV_succ_summable hσ x hx),
    tsum_mul_left, contW_telescope hσ x hx]
  have h0' : (∑' n : ℕ, contV s x (n + 1)) + contV s x 0 =
      ∑' n : ℕ, contV s x n := by
    rw [add_comm]
    exact ((contV_summable hσ x hx).tsum_eq_zero_add).symm
  rw [eq_sub_of_add_eq h0']
  have hw0 : contW s x 0 = contF1 s x := by
    have h00 : x + ((0 : ℕ) : ℝ) + 1 = 1 + x := by push_cast; ring
    unfold contW contF1
    rw [h00]
  have hv0 : contV s x 0 = contG1 s x := by
    have h00 : x + ((0 : ℕ) : ℝ) + 1 = 1 + x := by push_cast; ring
    unfold contV contG1
    rw [h00]
  rw [hw0, hv0]
  ring

/-- **`(1−T)h = f₁`** — the resolvent preimage: `h = f₁ − g₁` satisfies
`h − Th = f₁` pointwise on `x ≥ 0`, with `h(0) = 0`, `h'(0) = 1`. -/
theorem contH_resolvent (hσ : 0 < s.re) (hs0 : s ≠ 0) (h2s1 : 2 * s + 1 ≠ 0)
    {x : ℝ} (hx : 0 ≤ x) :
    contH s x - continuumT s (contH s) x = contF1 s x := by
  have hdiff : continuumT s (contH s) x =
      continuumT s (contF1 s) x - continuumT s (contG1 s) x := by
    unfold continuumT
    rw [← (summand_f1_summable hσ hs0 x hx).tsum_sub
      (summand_g1_summable hσ h2s1 x hx)]
    apply tsum_congr
    intro n
    have hd : deriv (contF1 s - contG1 s) 0 =
        deriv (contF1 s) 0 - deriv (contG1 s) 0 :=
      deriv_fun_sub (hasDerivAt_contF1 hs0).differentiableAt
        (hasDerivAt_contG1 h2s1).differentiableAt
    simp only [contH, Pi.sub_apply]
    rw [hd]
    ring
  rw [hdiff, continuumT_f1 hσ hs0 hx, continuumT_g1 hσ h2s1 hx]
  simp only [contH, Pi.sub_apply]
  ring

end Summands

section HurwitzBridge

variable {s : ℂ}

/-- The b-summand in `1/(n+a)^u` form (mathlib's `hasSum_hurwitzZeta`
shape): `contV s x n = 1/(n + (x+1))^(2s+1)`. -/
private theorem contV_eq_inv_cpow (x : ℝ) (_hx : 0 ≤ x) (n : ℕ) :
    contV s x n =
      1 / ((n : ℂ) + ((x + 1 : ℝ) : ℂ)) ^ (2 * s + 1) := by
  rw [contV, cpow_neg, one_div]
  congr 1
  congr 1
  push_cast
  ring

/-- **The Hurwitz bridge** — the b-column `contB s x = ∑' v_n` is the
shifted Hurwitz zeta `ζ(2s+1, x+1)`: for `0 < x ≤ 1`,
`contB s x = hurwitzZeta x (2s+1) − x^{-(2s+1)}`. This is the paper
§1's "`ζ(2s+1, z+1)` asserted at paper level, not yet in Lean" —
discharged, inside the convergence window `σ > 0`. -/
theorem contB_eq_hurwitzZeta (hσ : 0 < s.re) {x : ℝ} (hx0 : 0 < x)
    (hx1 : x ≤ 1) :
    contB s x =
      HurwitzZeta.hurwitzZeta (x : UnitAddCircle) (2 * s + 1) -
        ((x : ℂ) ^ (-(2 * s + 1))) := by
  have hx : 0 ≤ x := le_of_lt hx0
  have hu : 1 < (2 * s + 1 : ℂ).re := by
    have hre : (2 * s + 1 : ℂ).re = 2 * s.re + 1 := by simp
    rw [hre]; linarith
  have hsum := HurwitzZeta.hasSum_hurwitzZeta_of_one_lt_re
    (Set.mem_Icc.mpr ⟨hx, hx1⟩) hu
  have hsum' : Summable
      (fun n : ℕ ↦ 1 / ((n : ℂ) + (x : ℂ)) ^ (2 * s + 1)) := hsum.summable
  have htsum : (∑' n : ℕ, 1 / ((n : ℂ) + (x : ℂ)) ^ (2 * s + 1)) =
      ((x : ℂ) ^ (-(2 * s + 1))) + contB s x := by
    rw [hsum'.tsum_eq_zero_add]
    congr 1
    · simp only [Nat.cast_zero, zero_add, cpow_neg, one_div]
    · rw [contB]
      apply tsum_congr
      intro n
      rw [contV_eq_inv_cpow x hx n]
      have hbase : ((n + 1 : ℕ) : ℂ) + (x : ℂ) =
          (n : ℂ) + ((x + 1 : ℝ) : ℂ) := by
        push_cast
        ring
      rw [hbase]
  rw [← hsum.tsum_eq, htsum]
  ring

end HurwitzBridge

section Read

/-- **The domain half-line** — the telescoping identities hold for
`x ≥ 0` (they fail for `x < −1` on `cpow`-phase grounds), so the read
lives on `Ici (0:ℝ) → ℂ`. -/
abbrev ContDom : Type := Set.Ici (0:ℝ)

private theorem contY_nonneg {x : ℝ} (hx : 0 ≤ x) (n : ℕ) : 0 ≤ contY x n :=
  inv_nonneg.mpr (le_of_lt (contX_pos hx n))

/-- The bulk operator on the domain: same defect-subtracted orbit sum,
with the boundary derivative supplied as a scalar `dφ` (the read's `d0`
functional). -/
noncomputable def continuumTd (s : ℂ) (φ : ContDom → ℂ) (dφ : ℂ)
    (x : ContDom) : ℂ :=
  ∑' n : ℕ, contW s x.1 n * (φ ⟨contY x.1 n, contY_nonneg x.2 n⟩ -
    φ ⟨0, Set.self_mem_Ici⟩ - (contY x.1 n : ℂ) * dφ)

/-- Domain-restricted telescoping functions. -/
noncomputable def contF1d (s : ℂ) : ContDom → ℂ := fun x ↦ contF1 s x.1
noncomputable def contG1d (s : ℂ) : ContDom → ℂ := fun x ↦ contG1 s x.1
noncomputable def contHd (s : ℂ) : ContDom → ℂ := fun x ↦ contH s x.1
noncomputable def contBd (s : ℂ) : ContDom → ℂ := fun x ↦ contB s x.1

/-- **The continuum read** — the dual-contract object: a left resolvent
`S` of `1−T` on `ContDom → ℂ`, an abstract `a`-channel (the Hurwitz
column — det-level), and boundary functionals `e0` (eval at 0) / `d0`
(deriv at 0) with specs on the telescoping functions. -/
structure ContinuumRead (s : ℂ) : Type where
  a : ContDom → ℂ
  S : (ContDom → ℂ) →ₗ[ℂ] (ContDom → ℂ)
  e0 : (ContDom → ℂ) →ₗ[ℂ] ℂ
  d0 : (ContDom → ℂ) →ₗ[ℂ] ℂ
  resolvent : ∀ φ : ContDom → ℂ,
    S (fun x ↦ φ x - continuumTd s φ (d0 φ) x) = φ
  e0_spec : ∀ φ : ContDom → ℂ, e0 φ = φ ⟨0, Set.self_mem_Ici⟩
  d0_f1 : d0 (contF1d s) = -2 * s
  d0_g1 : d0 (contG1d s) = -(2 * s + 1)
  d0_h : d0 (contHd s) = 1

variable {s : ℂ} (R : ContinuumRead s)

/-- `S f₁ = h` — the resolvent applied to the telescoping identity
`(1−T)h = f₁`. -/
theorem contSf1_eq_h (hσ : 0 < s.re) (hs0 : s ≠ 0) (h2s1 : 2 * s + 1 ≠ 0) :
    R.S (contF1d s) = contHd s := by
  have hres := R.resolvent (contHd s)
  rw [R.d0_h] at hres
  have hpt : ∀ x : ContDom,
      contHd s x - continuumTd s (contHd s) 1 x = contF1d s x := by
    intro x
    have hb : continuumTd s (contHd s) 1 x = continuumT s (contH s) x.1 := by
      unfold continuumTd continuumT contHd
      apply tsum_congr
      intro n
      rw [deriv_contH hs0 h2s1]
    rw [contHd, contF1d, hb]
    exact contH_resolvent hσ hs0 h2s1 x.2
  have hfun : (fun x : ContDom ↦ contHd s x -
      continuumTd s (contHd s) 1 x) = contF1d s := funext hpt
  rw [hfun] at hres
  exact hres

/-- `S(T f₁) = h − f₁`: since `T f₁ = f₁ − (f₁ − Tf₁)` and `S` undoes
`1−T`. -/
private theorem contSTf1 (hσ : 0 < s.re) (hs0 : s ≠ 0) (h2s1 : 2 * s + 1 ≠ 0) :
    R.S (fun x : ContDom ↦ continuumTd s (contF1d s) (R.d0 (contF1d s)) x) =
      contHd s - contF1d s := by
  have hfun : (fun x : ContDom ↦ continuumTd s (contF1d s)
      (R.d0 (contF1d s)) x) =
      contF1d s - (fun x : ContDom ↦ contF1d s x -
        continuumTd s (contF1d s) (R.d0 (contF1d s)) x) := by
    funext x
    simp only [Pi.sub_apply]
    ring
  rw [hfun, map_sub, R.resolvent, contSf1_eq_h R hσ hs0 h2s1]

/-- **The resolvent of the b-channel in closed form** —
`Sb = (2h − f₁)/(2s)`: from `2s·b = f₁ + Tf₁` and `S(Tf₁) = h − f₁`. -/
theorem contSb_eq (hσ : 0 < s.re) (hs0 : s ≠ 0) (h2s1 : 2 * s + 1 ≠ 0) :
    R.S (contBd s) =
      fun x : ContDom ↦ (2 * contHd s x - contF1d s x) / (2 * s) := by
  have hT : ∀ x : ContDom,
      continuumTd s (contF1d s) (R.d0 (contF1d s)) x =
        continuumT s (contF1 s) x.1 := by
    intro x
    rw [R.d0_f1]
    unfold continuumTd continuumT contF1d
    apply tsum_congr
    intro n
    rw [deriv_contF1 hs0]
  have hb : contBd s = fun x : ContDom ↦
      (contF1d s x +
        continuumTd s (contF1d s) (R.d0 (contF1d s)) x) / (2 * s) := by
    funext x
    have hf := continuumT_f1 hσ hs0 x.2
    rw [contBd, contF1d, hT x, hf]
    field_simp
    ring
  rw [hb]
  have hfn : (fun x : ContDom ↦ (contF1d s x +
        continuumTd s (contF1d s) (R.d0 (contF1d s)) x) / (2 * s)) =
      (2 * s)⁻¹ • (contF1d s + fun x : ContDom ↦
        continuumTd s (contF1d s) (R.d0 (contF1d s)) x) := by
    funext x
    simp [Pi.smul_apply, Pi.add_apply, smul_eq_mul, div_eq_mul_inv, mul_comm]
  rw [hfn, map_smul, map_add, contSf1_eq_h R hσ hs0 h2s1,
    contSTf1 R hσ hs0 h2s1]
  funext x
  simp [Pi.smul_apply, Pi.sub_apply, Pi.add_apply, smul_eq_mul]
  field_simp
  ring

/-- **`e0ᵀSb = −1/(2s)`** — the first b-pickoff, a theorem of the
continuum read. -/
theorem cont_e0Sb (hσ : 0 < s.re) (hs0 : s ≠ 0) (h2s1 : 2 * s + 1 ≠ 0) :
    R.e0 (R.S (contBd s)) = -(2 * s)⁻¹ := by
  have h1 : contHd s ⟨0, Set.self_mem_Ici⟩ = 0 := by
    simp [contHd, contH, contF1, contG1]
  have h2 : contF1d s ⟨0, Set.self_mem_Ici⟩ = 1 := by
    simp [contF1d, contF1]
  rw [contSb_eq R hσ hs0 h2s1, R.e0_spec]
  change (2 * contHd s ⟨0, Set.self_mem_Ici⟩ - contF1d s ⟨0, Set.self_mem_Ici⟩) / (2 * s) =
    -(2 * s)⁻¹
  rw [h1, h2]
  have hs' : (2 : ℂ) * s ≠ 0 := mul_ne_zero two_ne_zero hs0
  field_simp
  ring

/-- **`d0ᵀSb = 1 + 1/s`** — the second b-pickoff, a theorem of the
continuum read. -/
theorem cont_d0Sb (hσ : 0 < s.re) (hs0 : s ≠ 0) (h2s1 : 2 * s + 1 ≠ 0) :
    R.d0 (R.S (contBd s)) = 1 + s⁻¹ := by
  rw [contSb_eq R hσ hs0 h2s1]
  have hfn : (fun x : ContDom ↦ (2 * contHd s x - contF1d s x) / (2 * s)) =
      (2 * s)⁻¹ • ((2 : ℂ) • contHd s - contF1d s) := by
    funext x
    simp [Pi.smul_apply, Pi.sub_apply, smul_eq_mul, div_eq_mul_inv, mul_comm]
  rw [hfn, map_smul, map_sub, map_smul, R.d0_h, R.d0_f1]
  simp only [smul_eq_mul]
  have hs' : (2 : ℂ) * s ≠ 0 := mul_ne_zero two_ne_zero hs0
  field_simp
  ring

/-- **The continuum blockRes** — the four boundary contractions. -/
noncomputable def ContinuumRead.blockRes (R : ContinuumRead s) :
    Matrix (Fin 2) (Fin 2) ℂ :=
  !![R.e0 (R.S R.a), R.e0 (R.S (contBd s));
     R.d0 (R.S R.a), R.d0 (R.S (contBd s))]

/-- The continuum `M₁₁` — `e0ᵀSa` at the continuum read. -/
noncomputable def ContinuumRead.M11 (R : ContinuumRead s) : ℂ :=
  R.e0 (R.S R.a)

/-- The continuum closed block — mirrors `DevinoidRead.block`:
`M = !![M₁₁, −1/(2s); 1, 1+1/s]`. -/
noncomputable def ContinuumRead.block (R : ContinuumRead s) :
    Matrix (Fin 2) (Fin 2) ℂ :=
  !![R.M11, -(2 * s)⁻¹; 1, 1 + s⁻¹]

/-- **Continuum `block_closed` IS the a-pickoff** — `blockRes = block`
entrywise reduces to `d0ᵀSa = 1` once the two b-pickoffs are theorems. -/
theorem cont_blockRes_eq_block (hσ : 0 < s.re) (hs0 : s ≠ 0)
    (h2s1 : 2 * s + 1 ≠ 0) :
    R.blockRes = R.block ↔ R.d0 (R.S R.a) = 1 := by
  have hb0 := cont_e0Sb R hσ hs0 h2s1
  have hb1 := cont_d0Sb R hσ hs0 h2s1
  constructor
  · intro h
    have h10 := congrFun (congrFun h 1) 0
    simp only [ContinuumRead.blockRes, ContinuumRead.block,
      Matrix.of_apply, Matrix.cons_val_one, Matrix.cons_val_zero,
      Matrix.cons_val_fin_one, Fin.isValue] at h10
    exact h10
  · intro h
    ext i j
    fin_cases i <;> fin_cases j <;>
      simp [ContinuumRead.blockRes, ContinuumRead.block,
        ContinuumRead.M11, hb0, hb1, h]

/-- **`det(I₂ − blockRes) = (M₁₁ − 1/2)/s ⟺ d0ᵀSa = 1`** — "one entry
carries all": with the b-pickoffs closed, the compressed determinant
equality is equivalent to the a-pickoff — the FACTOR-ATTRIB identity
`s·det(1−L) = (M11−1/2)·det(1−B)` in block form. -/
theorem cont_blockRes_det_iff (hσ : 0 < s.re) (hs0 : s ≠ 0)
    (h2s1 : 2 * s + 1 ≠ 0) :
    (1 - R.blockRes).det = (R.e0 (R.S R.a) - 1 / 2) / s ↔
      R.d0 (R.S R.a) = 1 := by
  have hb0 := cont_e0Sb R hσ hs0 h2s1
  have hb1 := cont_d0Sb R hσ hs0 h2s1
  have hsub : (1 : Matrix (Fin 2) (Fin 2) ℂ) - R.blockRes =
      !![1 - R.e0 (R.S R.a), -(R.e0 (R.S (contBd s)));
         -(R.d0 (R.S R.a)), 1 - R.d0 (R.S (contBd s))] := by
    ext i j
    fin_cases i <;> fin_cases j <;>
      simp [ContinuumRead.blockRes]
  rw [hsub, Matrix.det_fin_two]
  simp only [Fin.isValue, Matrix.of_apply, Matrix.cons_val', Matrix.cons_val_zero,
    Matrix.cons_val_fin_one, Matrix.cons_val_one, mul_neg, neg_mul, neg_neg, one_div]
  constructor
  · intro h
    rw [hb0, hb1] at h
    field_simp at h ⊢
    linear_combination h
  · intro h
    rw [hb0, hb1, h]
    field_simp
    ring

/-- Window side-conditions: `0 < s.re` gives `s ≠ 0`. -/
private theorem ne_zero_of_re_pos {s : ℂ} (hσ : 0 < s.re) : s ≠ 0 := by
  intro h; rw [h] at hσ; simp at hσ

/-- Window side-conditions: `0 < s.re` gives `2s + 1 ≠ 0`. -/
private theorem two_mul_add_one_ne_zero {s : ℂ} (hσ : 0 < s.re) :
    (2 : ℂ) * s + 1 ≠ 0 := by
  intro h
  have hre : (2 * s + 1 : ℂ).re = 2 * s.re + 1 := by simp
  rw [h] at hre; simp at hre; linarith

/-- **The continuum family** — one read per `s`, the continuum
counterpart of `DevinoidFamily`. -/
structure ContinuumFamily where
  read : (s : ℂ) → ContinuumRead s

/-- **The continuum obligations** — the dual contract, mirroring
`DevinoidObligations` clause-by-clause:

- `bulk_ne_zero` is **baked in**: a `ContinuumRead` carries its
  resolvent field — `S` inverts `1−T` on every `φ` — so the bulk
  clause is a field of the read, not a named hypothesis.
- `block_closed` shrinks to the **a-pickoff alone**: the two
  b-entries are theorems (`cont_e0Sb`, `cont_d0Sb`), so the entrywise
  block equality is discharged by `cont_blockRes_eq_block` from the
  single det-level clause `d0ᵀSa = 1`.
- `spectral_zeros` appears in seat form: `M11 = ½ ⟺ ζ(2s) = 0` —
  the compressed (post-`block_compression`) statement, the honest
  continuum content of the discrete det-identity.
- `desert` is the §6 residue on the family-level `M11`. -/
structure ContinuumObligations (F : ContinuumFamily) where
  a_pickoff : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
    (F.read s).d0 ((F.read s).S (F.read s).a) = 1
  spectral : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
    ((F.read s).M11 = 1 / 2 ↔ riemannZeta (2 * s) = 0)
  desert : Tendsto (fun s ↦ (s - 1 / 2) * (F.read s).M11)
    (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 / 2 : ℂ))

/-- **Continuum `block_closed` — discharged.** The obligations'
a-pickoff plus the two telescoping theorems give the entrywise
closed block: `blockRes = block` at every `s` in the window. -/
theorem cont_block_closed (F : ContinuumFamily)
    (O : ContinuumObligations F) {s : ℂ}
    (hσ : 0 < s.re) (h1 : s.re < 1 / 2) :
    (F.read s).blockRes = (F.read s).block :=
  (cont_blockRes_eq_block (F.read s) hσ (ne_zero_of_re_pos hσ)
    (two_mul_add_one_ne_zero hσ)).mpr (O.a_pickoff s hσ h1)

/-- **The continuum seat bridge** — `M₁₁ = ½ ⟺ ζ(2s) = 0` is
`spectral` verbatim; stated as a theorem for symmetry with the
discrete `DevinoidRead.seat_iff_zeta`. -/
theorem cont_seat_iff_zeta (F : ContinuumFamily)
    (O : ContinuumObligations F) {s : ℂ}
    (hσ : 0 < s.re) (h1 : s.re < 1 / 2) :
    (F.read s).M11 = 1 / 2 ↔ riemannZeta (2 * s) = 0 :=
  O.spectral s hσ h1

end Read

end DevinoidCriterion
