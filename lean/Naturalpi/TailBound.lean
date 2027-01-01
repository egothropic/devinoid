/-
TAIL BOUND — `hsum` is a theorem: the orbit-defect series is summable.

`bulkR i n j = D_j(1/(z_i+n))` where `D_j(y) = c_j(y) − e0_j − y·d0_j`
is the barycentric defect. Write `G(y) := y·S(y)` for `S` the
barycentric denominator — the `k = 0` summand is `cw_0` exactly, so `G`
extends CONTINUOUSLY to `0` with `G(0) = cw_0 ≠ 0`. For `y ≠ 0` the
barycentric coefficient is `c_j = y·w_j/G`:

* `j ≠ 0`: `c_j(y) = y·w_j(y)/G(y)` — `O(y)` since `w_j/G` is continuous
* `j = 0`: `c_0 = cw_0/G` — `c_0 − 1 = −y·T/G` — `O(y)` as well

⟹ `‖D_j(y)‖ ≤ M·‖y‖` eventually in `𝓝[≠] 0` — the FIRST-order bound
(only `c_j = O(y)` is needed; the true order-2 vanishing is the
`N^{-3/2}` structure behind `hrate`). Pulling back along
`y_n = (z_i+n+1)⁻¹` gives `‖bulkR i (n+1) j‖ ≤ M/(z_i+n+1)` and the
summand is `O(n^{-(2σ+1)})` — summable exactly on the open left edge
`σ > 0` of the window.
-/

import Naturalpi.CardinalRead
import Naturalpi.OrbitDen

namespace DevinoidCriterion

open Filter Topology

/-- `G(y) := y·S(y)` extended continuously to `0`: the `k = 0` term of
`y·S` is `y·cw_0/y = cw_0`; every `k ≠ 0` term is `cw_k·y/(y−z_k)`,
vanishing at `0`. -/
private noncomputable def tailG (y : ℂ) : ℂ :=
  (cw 0 : ℂ) + ∑ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
    (cw k : ℂ) * y / (y - node k)

/-- `tailG = y·S` for `y ≠ 0` — the `k = 0` term contributes `cw_0`. -/
private lemma tailG_eq (y : ℂ) (hy : y ≠ 0) :
    tailG y = y * ∑ j, (cw j : ℂ) / (y - node j) := by
  unfold tailG
  rw [← Finset.add_sum_erase _ _ (Finset.mem_univ (0 : Fin (cardinalM + 1)))]
  rw [mul_add, Finset.mul_sum]
  congr 1
  · have hz0 : (node (0 : Fin (cardinalM + 1)) : ℂ) = 0 := by
      have h : node (0 : Fin (cardinalM + 1)) = 0 := by simp [node]
      rw [h]; simp
    rw [hz0, sub_zero]
    field_simp [hy]
  · apply Finset.sum_congr rfl
    intro k _
    rw [← mul_div_assoc, mul_comm y]

/-- `G` is continuous at `0` — each `cw_k·y/(y−z_k)` is continuous there
since `z_k ≠ 0` for `k ≠ 0`. -/
private lemma tailG_continuousAt : ContinuousAt tailG 0 := by
  have hsum : ContinuousAt (fun y : ℂ ↦
      ∑ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
        (cw k : ℂ) * y / (y - node k)) 0 := by
    show Tendsto _ (𝓝 0) (𝓝 _)
    apply tendsto_finsetSum
    intro k hk
    rw [Finset.mem_erase] at hk
    apply Tendsto.div
    · exact continuousAt_const.mul continuousAt_id
    · exact continuousAt_id.sub continuousAt_const
    · have hz : (0 : ℝ) < node k := node_pos_of_ne_zero hk.1
      have h2 : ((0 : ℂ) - (node k : ℂ)) ≠ 0 := by
        rw [zero_sub]
        exact neg_ne_zero.mpr (Complex.ofReal_ne_zero.mpr (ne_of_gt hz))
      exact h2
  unfold tailG
  exact continuousAt_const.add hsum

/-- `G(0) = cw_0` — every `k ≠ 0` summand is `0/(−z_k) = 0`. -/
private lemma tailG_zero : tailG 0 = (cw 0 : ℂ) := by
  unfold tailG
  simp

/-- `G ≠ 0` on a neighborhood of `0`. -/
private lemma tailG_ne_nhds : ∀ᶠ y in 𝓝 (0 : ℂ), tailG y ≠ 0 := by
  have h := tailG_continuousAt.eventually
    (isOpen_compl_singleton.mem_nhds (by
      rw [Set.mem_compl_singleton_iff, tailG_zero]
      exact cw_ne_zero 0))
  filter_upwards [h] with y hy
  exact Set.mem_compl_singleton_iff.mp hy

/-- `T(y) = Σ_{k≠0} cw_k/(y−z_k)` — continuous at `0`. -/
private noncomputable def tailT (y : ℂ) : ℂ :=
  ∑ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
    (cw k : ℂ) / (y - node k)

private lemma tailT_continuousAt : ContinuousAt tailT 0 := by
  show Tendsto tailT (𝓝 0) (𝓝 (tailT 0))
  unfold tailT
  apply tendsto_finsetSum
  intro k hk
  rw [Finset.mem_erase] at hk
  apply Tendsto.div
  · exact continuousAt_const.tendsto
  · exact continuousAt_id.sub continuousAt_const
  · have hz : (0 : ℝ) < node k := node_pos_of_ne_zero hk.1
    have h2 : ((0 : ℂ) - (node k : ℂ)) ≠ 0 := by
      rw [zero_sub]
      exact neg_ne_zero.mpr (Complex.ofReal_ne_zero.mpr (ne_of_gt hz))
    exact h2

/-- `cw_0 − G = −y·T` — the `j = 0` defect's numerator. -/
private lemma cw0_sub_tailG (y : ℂ) :
    (cw 0 : ℂ) - tailG y = -y * tailT y := by
  unfold tailG tailT
  have hneg : (cw 0 : ℂ) - ((cw 0 : ℂ) +
      ∑ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
        (cw k : ℂ) * y / (y - node k)) =
      -(∑ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
        (cw k : ℂ) * y / (y - node k)) := by ring
  rw [hneg, Finset.mul_sum, ← Finset.sum_neg_distrib]
  apply Finset.sum_congr rfl
  intro k _
  ring

/-- A continuous-at-`0` function is locally bounded. -/
private lemma continuousAt_norm_bound {f : ℂ → ℂ}
    (hf : ContinuousAt f 0) :
    ∀ᶠ y in 𝓝 (0 : ℂ), ‖f y‖ ≤ ‖f 0‖ + 1 := by
  have h := hf.eventually (Metric.ball_mem_nhds (f 0) one_pos)
  filter_upwards [h] with y hy
  have hd : dist (f y) (f 0) < 1 := Metric.mem_ball.mp hy
  rw [dist_eq_norm] at hd
  calc ‖f y‖ = ‖f 0 + (f y - f 0)‖ := by rw [add_sub_cancel]
    _ ≤ ‖f 0‖ + ‖f y - f 0‖ := norm_add_le _ _
    _ ≤ ‖f 0‖ + 1 := by linarith

/-- `c_j = y·w_j/G` for `y ≠ 0` with `G(y) ≠ 0`, where
`w_j = cw_j/(y−z_j)` is the barycentric numerator. -/
private lemma interpCoef_eq (y : ℂ) (hy : y ≠ 0) (hG : tailG y ≠ 0)
    (j : Fin (cardinalM + 1)) :
    interpCoef y j = y * ((cw j : ℂ) / (y - node j)) / tailG y := by
  unfold interpCoef
  have hS : (∑ k, (cw k : ℂ) / (y - node k)) ≠ 0 := by
    intro hs
    have h := tailG_eq y hy
    rw [hs, mul_zero] at h
    exact hG h
  rw [tailG_eq y hy]
  field_simp [hy, hS]

/-- `w_j/G` is continuous at `0` for `j ≠ 0`. -/
private lemma w_div_G_continuousAt {j : Fin (cardinalM + 1)} (hj : j ≠ 0) :
    ContinuousAt
      (fun y ↦ ((cw j : ℂ) / (y - node j)) / tailG y) 0 := by
  apply ContinuousAt.div _ tailG_continuousAt (by
    rw [tailG_zero]; exact cw_ne_zero 0)
  apply ContinuousAt.div continuousAt_const
    (continuousAt_id.sub continuousAt_const)
  have hz : (0 : ℝ) < node j := node_pos_of_ne_zero hj
  have h2 : ((0 : ℂ) - (node j : ℂ)) ≠ 0 := by
    rw [zero_sub]
    exact neg_ne_zero.mpr (Complex.ofReal_ne_zero.mpr (ne_of_gt hz))
  exact h2

/-- **The defect is `O(y)` near `0`, `y ≠ 0`** — the first-order bound
that makes the orbit tail summable. -/
private theorem tailD_bound (j : Fin (cardinalM + 1)) :
    ∃ M : ℝ, 0 ≤ M ∧ ∀ᶠ y in 𝓝[≠] (0 : ℂ),
      ‖interpCoef y j - cardinalE0 j - y * cardinalD0 j‖ ≤ M * ‖y‖ := by
  have hG' : ∀ᶠ y in 𝓝[≠] (0 : ℂ), tailG y ≠ 0 :=
    tailG_ne_nhds.filter_mono nhdsWithin_le_nhds
  by_cases hj : j = 0
  · -- j = 0:  c_0 = cw_0/G,  D_0 = −y·(T/G + d0_0)
    subst hj
    refine ⟨‖tailT 0 / tailG 0 + cardinalD0 0‖ + 1,
      add_nonneg (norm_nonneg _) zero_le_one, ?_⟩
    have hcont := continuousAt_norm_bound
      (f := fun y ↦ tailT y / tailG y + cardinalD0 0)
      ((tailT_continuousAt.div tailG_continuousAt (by
        rw [tailG_zero]; exact cw_ne_zero 0)).add continuousAt_const)
    filter_upwards [hG', self_mem_nhdsWithin,
      hcont.filter_mono nhdsWithin_le_nhds] with y hyG hy0 hMy
    have hy0' : y ≠ 0 := hy0
    have hc0 : interpCoef y 0 = (cw 0 : ℂ) / tailG y := by
      rw [interpCoef_eq y hy0' hyG]
      have hz0 : (node (0 : Fin (cardinalM + 1)) : ℂ) = 0 := by
        have h : node (0 : Fin (cardinalM + 1)) = 0 := by simp [node]
        rw [h]; simp
      rw [hz0, sub_zero]
      field_simp [hy0', hyG]
    have hE0 : cardinalE0 0 = (1 : ℂ) := by
      simp [cardinalE0]
    rw [hc0, hE0]
    have hD : (cw 0 : ℂ) / tailG y - 1 - y * cardinalD0 0 =
        -y * (tailT y / tailG y + cardinalD0 0) := by
      have hsub : (cw 0 : ℂ) / tailG y - 1 =
          ((cw 0 : ℂ) - tailG y) / tailG y := by
        rw [sub_div, div_self hyG]
      rw [hsub, cw0_sub_tailG]
      ring
    rw [hD, norm_mul, norm_neg]
    conv_rhs => rw [mul_comm]
    exact mul_le_mul_of_nonneg_left hMy (norm_nonneg _)
  · -- j ≠ 0:  e0_j = 0,  D_j = y·(w_j/G − d0_j)
    refine ⟨‖(cw j : ℂ) / (0 - node j) / tailG 0 - cardinalD0 j‖ + 1,
      add_nonneg (norm_nonneg _) zero_le_one, ?_⟩
    have hcont := continuousAt_norm_bound
      (f := fun y ↦ ((cw j : ℂ) / (y - node j)) / tailG y -
        cardinalD0 j)
      ((w_div_G_continuousAt hj).sub continuousAt_const)
    filter_upwards [hG', self_mem_nhdsWithin,
      hcont.filter_mono nhdsWithin_le_nhds] with y hyG hy0 hMy
    have hy0' : y ≠ 0 := hy0
    rw [interpCoef_eq y hy0' hyG]
    have hE0 : cardinalE0 j = (0 : ℂ) := by
      simp [cardinalE0, hj]
    rw [hE0, sub_zero, mul_div_assoc, ← mul_sub, norm_mul]
    conv_rhs => rw [mul_comm]
    exact mul_le_mul_of_nonneg_left hMy (norm_nonneg _)

/-- `y_n = (z_i + n + 1)⁻¹ → 0` through nonzero points. -/
private lemma orbit_y_tendsto (i : Fin (cardinalM + 1)) :
    Tendsto (fun n : ℕ ↦ (((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ)⁻¹))
      atTop (𝓝[≠] 0) := by
  have hx : Tendsto (fun n : ℕ ↦ node i + ((n : ℝ) + 1)) atTop atTop := by
    refine tendsto_atTop_mono ?_
      (tendsto_natCast_atTop_atTop (R := ℝ))
    intro n
    have hz := node_nonneg i
    linarith
  have h0 : Tendsto (fun n : ℕ ↦ (((node i + ((n : ℝ) + 1)) : ℝ) : ℂ)⁻¹)
      atTop (𝓝 0) := by
    have h3 := tendsto_inv_atTop_zero.comp hx
    have h4 := (Complex.continuous_ofReal.tendsto (0 : ℝ)).comp h3
    simp only [Function.comp_def, Complex.ofReal_inv,
      Complex.ofReal_zero] at h4
    exact h4
  apply tendsto_nhdsWithin_iff.mpr
  refine ⟨h0, ?_⟩
  apply Eventually.of_forall
  intro n
  simp only [Set.mem_compl_singleton_iff]
  have hx0 : (0 : ℝ) < node i + ((n : ℝ) + 1) := by
    have := node_nonneg i
    positivity
  exact inv_ne_zero (Complex.ofReal_ne_zero.mpr (ne_of_gt hx0))

/-- `‖y_n‖ ≤ 1/(n+1)` — the orbit point's modulus. -/
private lemma orbit_y_norm_le (i : Fin (cardinalM + 1)) (n : ℕ) :
    ‖(((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ)⁻¹)‖ ≤ ((n : ℝ) + 1)⁻¹ := by
  rw [norm_inv]
  have hx0 : (0 : ℝ) < node i + ((n : ℝ) + 1) := by
    have := node_nonneg i
    positivity
  have hnorm : ‖((node i + ((n : ℝ) + 1) : ℝ) : ℂ)‖ =
      node i + ((n : ℝ) + 1) := by
    rw [Complex.norm_real, Real.norm_eq_abs, abs_of_pos hx0]
  rw [hnorm]
  exact inv_anti₀ (by positivity : (0 : ℝ) < (n : ℝ) + 1)
    (by have := node_nonneg i; linarith)

/-- **The tail bound**: `‖bulkR i (n+1) j‖ ≤ M/(n+1)` eventually — the
defect's first-order vanishing pulled back along the orbit. -/
private theorem bulkR_bound (i j : Fin (cardinalM + 1)) :
    ∃ M : ℝ, 0 ≤ M ∧ ∀ᶠ n : ℕ in atTop,
      ‖bulkR i (n + 1) j‖ ≤ M * ((n : ℝ) + 1)⁻¹ := by
  obtain ⟨M, hM0, hM⟩ := tailD_bound j
  refine ⟨M, hM0, ?_⟩
  have h := (orbit_y_tendsto i).eventually hM
  filter_upwards [h] with n hn
  have hdef : bulkR i (n + 1) j =
      interpCoef (((node i + ((n + 1 : ℕ) : ℝ) : ℝ) : ℂ)⁻¹) j -
      cardinalE0 j -
      (((node i + ((n + 1 : ℕ) : ℝ) : ℝ) : ℂ)⁻¹) * cardinalD0 j := rfl
  rw [Nat.cast_add, Nat.cast_one] at hdef
  rw [hdef]
  exact hn.trans (mul_le_mul_of_nonneg_left (orbit_y_norm_le i n) hM0)

/-- **`hsum` is a theorem** — the orbit-defect series is summable on the
whole open window `0 < Re s`. The summand is
`(z_i+n+1)^{-2s}·bulkR = O(n^{-(2σ+1)})`. -/
theorem cardinalB_summable (s : ℂ) (hσ : 0 < s.re)
    (i j : Fin (cardinalM + 1)) :
    Summable fun n : ℕ ↦
      ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
        bulkR i (n + 1) j := by
  obtain ⟨M, hM0, hM⟩ := bulkR_bound i j
  have hexp : -(2 * s.re + 1) < -1 := by linarith
  have hsum : Summable fun n : ℕ ↦
      M * ((n : ℝ) + 1) ^ (-(2 * s.re + 1)) := by
    have h1 : Summable fun n : ℕ ↦ ((n : ℝ) + 1) ^ (-(2 * s.re + 1)) := by
      have h2 := (summable_nat_add_iff
        (f := fun n : ℕ ↦ (n : ℝ) ^ (-(2 * s.re + 1))) 1).mpr
        (Real.summable_nat_rpow.mpr hexp)
      simp only [Nat.cast_add, Nat.cast_one] at h2
      exact h2
    exact h1.mul_left M
  apply hsum.of_norm_bounded_eventually_nat
  filter_upwards [hM] with n hn
  have hx0 : (0 : ℝ) < node i + ((n : ℝ) + 1) := by
    have := node_nonneg i
    positivity
  have hxge : (n : ℝ) + 1 ≤ node i + ((n : ℝ) + 1) := by
    have := node_nonneg i
    linarith
  have hw : ‖(((node i + ((n : ℝ) + 1) : ℝ) : ℂ) ^ (-2 * s))‖ =
      (node i + ((n : ℝ) + 1)) ^ (-2 * s.re) := by
    rw [Complex.norm_cpow_eq_rpow_re_of_pos hx0]
    congr 1
    simp [neg_mul, Complex.mul_re, Complex.neg_re]
  rw [norm_mul, hw]
  calc (node i + ((n : ℝ) + 1)) ^ (-2 * s.re) * ‖bulkR i (n + 1) j‖
      ≤ (node i + ((n : ℝ) + 1)) ^ (-2 * s.re) * (M * ((n : ℝ) + 1)⁻¹) :=
        mul_le_mul_of_nonneg_left hn (Real.rpow_nonneg (le_of_lt hx0) _)
    _ = M * ((node i + ((n : ℝ) + 1)) ^ (-2 * s.re) * ((n : ℝ) + 1)⁻¹) := by
        ring
    _ ≤ M * (((n : ℝ) + 1) ^ (-2 * s.re) * ((n : ℝ) + 1)⁻¹) := by
        apply mul_le_mul_of_nonneg_left _ hM0
        apply mul_le_mul_of_nonneg_right _
          (inv_nonneg.mpr (by positivity))
        exact Real.rpow_le_rpow_of_nonpos (by positivity) hxge
          (by linarith)
    _ = M * ((n : ℝ) + 1) ^ (-(2 * s.re + 1)) := by
        congr 1
        have h1 : (0 : ℝ) < (n : ℝ) + 1 := by positivity
        rw [← Real.rpow_neg_one, ← Real.rpow_add h1]
        congr 1
        ring


/-- `q_k(y) = cw_k/(z_k·(y−z_k))` — the quotient in
`w_k(y) − w_k(0) = y·q_k(y)`. -/
private noncomputable def tailQ (k : Fin (cardinalM + 1)) (y : ℂ) : ℂ :=
  (cw k : ℂ) / ((node k : ℂ) * (y - node k))

/-- `y − z_k ≠ 0` eventually near `0` for `k ≠ 0` — `z_k > 0`. -/
private lemma y_sub_node_ne (k : Fin (cardinalM + 1)) (hk : k ≠ 0) :
    ∀ᶠ y in 𝓝 (0 : ℂ), y - (node k : ℂ) ≠ 0 := by
  have hz : (0 : ℝ) < node k := node_pos_of_ne_zero hk
  have h2 : ((0 : ℂ) - (node k : ℂ)) ≠ 0 := by
    rw [zero_sub]
    exact neg_ne_zero.mpr (Complex.ofReal_ne_zero.mpr (ne_of_gt hz))
  have hcont : ContinuousAt (fun y : ℂ ↦ y - (node k : ℂ)) 0 :=
    continuousAt_id.sub continuousAt_const
  have h := hcont.eventually
    (isOpen_compl_singleton.mem_nhds
      (Set.mem_compl_singleton_iff.mpr h2))
  filter_upwards [h] with y hy
  exact Set.mem_compl_singleton_iff.mp hy

/-- `q_k` is continuous at `0` — the denominator `z_k·(0−z_k) = −z_k²`
is nonzero. -/
private lemma tailQ_continuousAt (k : Fin (cardinalM + 1)) (hk : k ≠ 0) :
    ContinuousAt (tailQ k) 0 := by
  have hz : (0 : ℝ) < node k := node_pos_of_ne_zero hk
  show Tendsto (tailQ k) (𝓝 0) (𝓝 (tailQ k 0))
  unfold tailQ
  apply Tendsto.div continuousAt_const.tendsto _
    (mul_ne_zero (Complex.ofReal_ne_zero.mpr (ne_of_gt hz)) ?_)
  · exact (continuousAt_const.mul
      (continuousAt_id.sub continuousAt_const)).tendsto
  · rw [zero_sub]
    exact neg_ne_zero.mpr (Complex.ofReal_ne_zero.mpr (ne_of_gt hz))

/-- `w_k(y) − w_k(0) = y·q_k(y)` — the first-order defect of the
barycentric numerator, exact (rational identity). -/
private lemma w_sub_w0 (y : ℂ) (k : Fin (cardinalM + 1)) (hk : k ≠ 0)
    (hyk : y - (node k : ℂ) ≠ 0) :
    (cw k : ℂ) / (y - node k) - (cw k : ℂ) / (0 - node k) =
      y * tailQ k y := by
  have hz : (0 : ℝ) < node k := node_pos_of_ne_zero hk
  have hz0 : ((0 : ℂ) - (node k : ℂ)) ≠ 0 := by
    rw [zero_sub]
    exact neg_ne_zero.mpr (Complex.ofReal_ne_zero.mpr (ne_of_gt hz))
  have hzk : (node k : ℂ) ≠ 0 :=
    Complex.ofReal_ne_zero.mpr (ne_of_gt hz)
  unfold tailQ
  field_simp [hyk, hz0, hzk]
  ring

/-- `G = cw_0 + y·T` — definitional rearrangement. -/
private lemma tailG_eq_cw0_add (y : ℂ) :
    tailG y = (cw 0 : ℂ) + y * tailT y := by
  unfold tailG tailT
  rw [Finset.mul_sum]
  congr 1
  apply Finset.sum_congr rfl
  intro k _
  ring

/-- `U(y) = Σ_{k≠0} cw_k/(z_k·(y−z_k)) = Σ q_k` — continuous at `0`. -/
private noncomputable def tailU (y : ℂ) : ℂ :=
  ∑ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)), tailQ k y

private lemma tailU_continuousAt : ContinuousAt tailU 0 := by
  show Tendsto tailU (𝓝 0) (𝓝 (tailU 0))
  unfold tailU
  apply tendsto_finsetSum
  intro k hk
  rw [Finset.mem_erase] at hk
  exact (tailQ_continuousAt k hk.1).tendsto

/-- `T(y) − T(0) = y·U(y)` — the first-order defect of `T`. -/
private lemma tailT_sub (y : ℂ)
    (hyk : ∀ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
      y - (node k : ℂ) ≠ 0) :
    tailT y - tailT 0 = y * tailU y := by
  unfold tailT tailU
  rw [← Finset.sum_sub_distrib, Finset.mul_sum]
  apply Finset.sum_congr rfl
  intro k hk
  exact w_sub_w0 y k (Finset.mem_erase.mp hk).1 (hyk k hk)

/-- `W_j(y) − W_j(0) = y·R_j(y)` — the first-order defect of
`W_j = w_j/G`, exact, with `R_j` continuous at `0`. -/
private lemma W_sub_W0 (y : ℂ) (j : Fin (cardinalM + 1)) (hj : j ≠ 0)
    (hG : tailG y ≠ 0) (hyj : y - (node j : ℂ) ≠ 0) :
    ((cw j : ℂ) / (y - node j)) / tailG y -
        ((cw j : ℂ) / (0 - node j)) / (cw 0 : ℂ) =
      y * (tailQ j y * (cw 0 : ℂ) -
        ((cw j : ℂ) / (0 - node j)) * tailT y) /
        (tailG y * (cw 0 : ℂ)) := by
  have hcw0 : (cw 0 : ℂ) ≠ 0 := cw_ne_zero 0
  have hw : (cw j : ℂ) / (y - node j) =
      y * tailQ j y + (cw j : ℂ) / (0 - node j) :=
    sub_eq_iff_eq_add.mp (w_sub_w0 y j hj hyj)
  have hGeq : tailG y = (cw 0 : ℂ) + y * tailT y := tailG_eq_cw0_add y
  have key : ((cw j : ℂ) / (y - node j)) * (cw 0 : ℂ) -
      tailG y * ((cw j : ℂ) / (0 - node j)) =
      y * (tailQ j y * (cw 0 : ℂ) -
        ((cw j : ℂ) / (0 - node j)) * tailT y) := by
    rw [hw, hGeq]; ring
  rw [div_sub_div _ _ hG hcw0, key]

/-- `T(y)/G(y) − T(0)/cw_0 = y·(U·cw_0 − T(0)·T)/(G·cw_0)` —
the first-order defect of `T/G`. -/
private lemma TG_sub_T0 (y : ℂ) (hG : tailG y ≠ 0)
    (hyk : ∀ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
      y - (node k : ℂ) ≠ 0) :
    tailT y / tailG y - tailT 0 / (cw 0 : ℂ) =
      y * (tailU y * (cw 0 : ℂ) - tailT 0 * tailT y) /
        (tailG y * (cw 0 : ℂ)) := by
  have hcw0 : (cw 0 : ℂ) ≠ 0 := cw_ne_zero 0
  have hT := tailT_sub y hyk
  have hGeq : tailG y = (cw 0 : ℂ) + y * tailT y := tailG_eq_cw0_add y
  have key : tailT y * (cw 0 : ℂ) - tailG y * tailT 0 =
      y * (tailU y * (cw 0 : ℂ) - tailT 0 * tailT y) := by
    rw [hGeq]
    linear_combination (cw 0 : ℂ) * hT
  rw [div_sub_div _ _ hG hcw0, key]

/-- `d0_j = w_j(0)/cw_0` for `j ≠ 0` — the differentiation matrix's
off-diagonal row-0 entries ARE `W_j(0)`. -/
private lemma d0_eq_W0 {j : Fin (cardinalM + 1)} (hj : j ≠ 0) :
    cardinalD0 j = ((cw j : ℂ) / (0 - node j)) / (cw 0 : ℂ) := by
  unfold cardinalD0 diffMat
  rw [Matrix.of_apply,
    if_neg (show (0 : Fin (cardinalM + 1)) ≠ j from fun h ↦ hj h.symm)]
  have hz0 : node (0 : Fin (cardinalM + 1)) = 0 := by simp [node]
  rw [hz0]
  push_cast
  rw [div_div, div_div, mul_comm ((0 : ℂ) - ↑(node j)) (↑(cw 0))]

/-- `d0_0 = −T(0)/cw_0` — the diagonal entry. -/
private lemma d0_eq_neg_T0 :
    cardinalD0 0 = -(tailT 0) / (cw 0 : ℂ) := by
  unfold cardinalD0 diffMat tailT
  rw [Matrix.of_apply, if_pos rfl]
  have hz0 : node (0 : Fin (cardinalM + 1)) = 0 := by simp [node]
  rw [hz0, neg_div]
  apply neg_inj.mpr
  rw [Finset.sum_div]
  apply Finset.sum_congr rfl
  intro k _
  push_cast
  rw [div_div, div_div, mul_comm ((0 : ℂ) - ↑(node k)) (↑(cw 0))]

/-- **The defect vanishes to SECOND order at `0`** —
`‖D_j(y)‖ ≤ M·‖y‖²` eventually: `D_j = y·(W_j − W_j(0)) = y²·R_j` with
`R_j` continuous. This is the mechanism behind the measured
`N^{-3/2}` rate: `bulkR` is `O(1/n²)`, the summand `O(n^{-(2σ+2)})`,
and the tail `O(N^{-(2σ+1)})` — which IS `N^{-3/2}` exactly at the
seat `σ = 1/4`. -/
private theorem tailD_bound2 (j : Fin (cardinalM + 1)) :
    ∃ M : ℝ, 0 ≤ M ∧ ∀ᶠ y in 𝓝[≠] (0 : ℂ),
      ‖interpCoef y j - cardinalE0 j - y * cardinalD0 j‖ ≤
        M * (‖y‖ * ‖y‖) := by
  have hG' : ∀ᶠ y in 𝓝[≠] (0 : ℂ), tailG y ≠ 0 :=
    tailG_ne_nhds.filter_mono nhdsWithin_le_nhds
  have hyk : ∀ᶠ y in 𝓝 (0 : ℂ),
      ∀ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
        y - (node k : ℂ) ≠ 0 := by
    apply (eventually_all_finset _).mpr
    intro k hk
    rw [Finset.mem_erase] at hk
    exact y_sub_node_ne k hk.1
  have hyk' : ∀ᶠ y in 𝓝[≠] (0 : ℂ),
      ∀ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
        y - (node k : ℂ) ≠ 0 :=
    hyk.filter_mono nhdsWithin_le_nhds
  by_cases hj : j = 0
  · subst hj
    have hR : ContinuousAt (fun y ↦
        (tailU y * (cw 0 : ℂ) - tailT 0 * tailT y) /
        (tailG y * (cw 0 : ℂ))) 0 :=
      ((tailU_continuousAt.mul continuousAt_const).sub
        (continuousAt_const.mul tailT_continuousAt)).div
        (tailG_continuousAt.mul continuousAt_const)
        (mul_ne_zero (by rw [tailG_zero]; exact cw_ne_zero 0)
          (cw_ne_zero 0))
    have hM := continuousAt_norm_bound (f := fun y ↦
      (tailU y * (cw 0 : ℂ) - tailT 0 * tailT y) /
        (tailG y * (cw 0 : ℂ))) hR
    refine ⟨‖(tailU 0 * (cw 0 : ℂ) - tailT 0 * tailT 0) /
        (tailG 0 * (cw 0 : ℂ))‖ + 1,
      add_nonneg (norm_nonneg _) zero_le_one, ?_⟩
    filter_upwards [hG', self_mem_nhdsWithin,
      hM.filter_mono nhdsWithin_le_nhds, hyk'] with y hyG hy0 hMy hyky
    have hy0' : y ≠ 0 := hy0
    have hc0 : interpCoef y 0 = (cw 0 : ℂ) / tailG y := by
      rw [interpCoef_eq y hy0' hyG]
      have hz0 : (node (0 : Fin (cardinalM + 1)) : ℂ) = 0 := by
        have h : node (0 : Fin (cardinalM + 1)) = 0 := by simp [node]
        rw [h]; simp
      rw [hz0, sub_zero]
      field_simp [hy0', hyG]
    have hE0 : cardinalE0 0 = (1 : ℂ) := by simp [cardinalE0]
    rw [hc0, hE0]
    have hD : (cw 0 : ℂ) / tailG y - 1 - y * cardinalD0 0 =
        -y * y * ((tailU y * (cw 0 : ℂ) - tailT 0 * tailT y) /
          (tailG y * (cw 0 : ℂ))) := by
      have h1 : (cw 0 : ℂ) / tailG y - 1 =
          -(y * tailT y) / tailG y := by
        have hsub : (cw 0 : ℂ) / tailG y - 1 =
            ((cw 0 : ℂ) - tailG y) / tailG y := by
          rw [sub_div, div_self hyG]
        rw [hsub, cw0_sub_tailG, neg_mul]
      have h2 : -(y * tailT y) / tailG y - y * (-tailT 0 / (cw 0 : ℂ)) =
          -y * (tailT y / tailG y - tailT 0 / (cw 0 : ℂ)) := by ring
      rw [d0_eq_neg_T0, h1, h2, TG_sub_T0 y hyG hyky]
      ring
    rw [hD, norm_mul, norm_mul, norm_neg]
    calc ‖y‖ * ‖y‖ * ‖(tailU y * ↑(cw 0) - tailT 0 * tailT y) /
            (tailG y * ↑(cw 0))‖
        = ‖(tailU y * ↑(cw 0) - tailT 0 * tailT y) /
            (tailG y * ↑(cw 0))‖ * (‖y‖ * ‖y‖) := by ring
      _ ≤ _ * (‖y‖ * ‖y‖) := mul_le_mul_of_nonneg_right hMy
          (mul_nonneg (norm_nonneg _) (norm_nonneg _))
  · have hR : ContinuousAt (fun y ↦
        (tailQ j y * (cw 0 : ℂ) - ((cw j : ℂ) / (0 - node j)) * tailT y) /
        (tailG y * (cw 0 : ℂ))) 0 :=
      (((tailQ_continuousAt j hj).mul continuousAt_const).sub
        (continuousAt_const.mul tailT_continuousAt)).div
        (tailG_continuousAt.mul continuousAt_const)
        (mul_ne_zero (by rw [tailG_zero]; exact cw_ne_zero 0)
          (cw_ne_zero 0))
    have hM := continuousAt_norm_bound (f := fun y ↦
      (tailQ j y * (cw 0 : ℂ) - ((cw j : ℂ) / (0 - node j)) * tailT y) /
        (tailG y * (cw 0 : ℂ))) hR
    refine ⟨‖(tailQ j 0 * (cw 0 : ℂ) - ((cw j : ℂ) / (0 - node j)) *
        tailT 0) / (tailG 0 * (cw 0 : ℂ))‖ + 1,
      add_nonneg (norm_nonneg _) zero_le_one, ?_⟩
    filter_upwards [hG', self_mem_nhdsWithin,
      hM.filter_mono nhdsWithin_le_nhds, hyk'] with y hyG hy0 hMy hyky
    have hy0' : y ≠ 0 := hy0
    rw [interpCoef_eq y hy0' hyG]
    have hE0 : cardinalE0 j = (0 : ℂ) := by simp [cardinalE0, hj]
    rw [hE0, sub_zero]
    have hW : y * ((cw j : ℂ) / (y - node j)) / tailG y -
        y * cardinalD0 j =
        y * (((cw j : ℂ) / (y - node j)) / tailG y -
          ((cw j : ℂ) / (0 - node j)) / (cw 0 : ℂ)) := by
      rw [d0_eq_W0 hj, mul_div_assoc, ← mul_sub]
    rw [hW, W_sub_W0 y j hj hyG
      (hyky j (Finset.mem_erase.mpr ⟨hj, Finset.mem_univ _⟩))]
    rw [norm_mul, mul_div_assoc, norm_mul]
    calc ‖y‖ * (‖y‖ * ‖(tailQ j y * ↑(cw 0) - (↑(cw j) / (0 - ↑(node j)))
            * tailT y) / (tailG y * ↑(cw 0))‖)
        = ‖(tailQ j y * ↑(cw 0) - (↑(cw j) / (0 - ↑(node j))) *
            tailT y) / (tailG y * ↑(cw 0))‖ * (‖y‖ * ‖y‖) := by ring
      _ ≤ _ * (‖y‖ * ‖y‖) := mul_le_mul_of_nonneg_right hMy
          (mul_nonneg (norm_nonneg _) (norm_nonneg _))

/-- **`bulkR` is `O(1/n²)`** — the second-order defect pulled back
along the orbit. This is the mechanism of the measured `N^{-3/2}`:
the tail `Σ_{n>N} n^{-(2σ+2)}` is `O(N^{-(2σ+1)})`. -/
private theorem bulkR_bound2 (i j : Fin (cardinalM + 1)) :
    ∃ M : ℝ, 0 ≤ M ∧ ∀ᶠ n : ℕ in atTop,
      ‖bulkR i (n + 1) j‖ ≤ M * (((n : ℝ) + 1)⁻¹ * ((n : ℝ) + 1)⁻¹) := by
  obtain ⟨M, hM0, hM⟩ := tailD_bound2 j
  refine ⟨M, hM0, ?_⟩
  have h := (orbit_y_tendsto i).eventually hM
  filter_upwards [h] with n hn
  have hdef : bulkR i (n + 1) j =
      interpCoef (((node i + ((n + 1 : ℕ) : ℝ) : ℝ) : ℂ)⁻¹) j -
      cardinalE0 j -
      (((node i + ((n + 1 : ℕ) : ℝ) : ℝ) : ℂ)⁻¹) * cardinalD0 j := rfl
  rw [Nat.cast_add, Nat.cast_one] at hdef
  rw [hdef]
  have hyn := orbit_y_norm_le i n
  calc ‖interpCoef (↑(node i + (↑n + 1)))⁻¹ j - cardinalE0 j -
        (↑(node i + (↑n + 1)))⁻¹ * cardinalD0 j‖
      ≤ M * (‖((↑(node i + (↑n + 1)) : ℂ)⁻¹)‖ *
          ‖((↑(node i + (↑n + 1)) : ℂ)⁻¹)‖) := hn
    _ ≤ M * (((n : ℝ) + 1)⁻¹ * ((n : ℝ) + 1)⁻¹) :=
        mul_le_mul_of_nonneg_left
          (mul_le_mul hyn hyn (norm_nonneg _)
            (inv_nonneg.mpr (add_nonneg (Nat.cast_nonneg _) zero_le_one)))
          hM0

/-- `B_N` reindexed to `range` — `Icc 1 N` ↔ `range N` via `n ↦ n−1`. -/
private lemma cardinalBN_eq_range (N : ℕ) (s : ℂ)
    (i j : Fin (cardinalM + 1)) :
    (cardinalBN N s) i j = ∑ k ∈ Finset.range N,
      ((node i + ((k : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) * bulkR i (k + 1) j := by
  simp only [cardinalBN, Matrix.of_apply]
  apply Finset.sum_nbij' (fun n => n - 1) (fun k => k + 1)
  · intro n hn
    rw [Finset.mem_Icc] at hn
    exact Finset.mem_range.mpr
      (lt_of_lt_of_le (Nat.sub_lt hn.1 (by norm_num)) hn.2)
  · intro k hk
    rw [Finset.mem_range] at hk
    exact Finset.mem_Icc.mpr ⟨by omega, by omega⟩
  · intro n hn
    rw [Finset.mem_Icc] at hn
    exact Nat.sub_add_cancel hn.1
  · intro k _
    exact Nat.add_sub_cancel k 1
  · intro n hn
    rw [Finset.mem_Icc] at hn
    have h1 : n - 1 + 1 = n := Nat.sub_add_cancel hn.1
    have h2 : ((n - 1 : ℕ) : ℝ) + 1 = (n : ℝ) := by
      rw [Nat.cast_sub hn.1, Nat.cast_one]
      simp
    rw [h2, h1]

/-- **Telescoping inequality** — `(a+1)^{-q-1} ≤ a^{-q} − (a+1)^{-q}`
for `a ≥ 1`, `q ≥ 1`. Elementary: `(1+1/a)^q ≥ 1+1/a` (exponent
monotonicity on `x ≥ 1`) ⟹ `(a+1)^q − a^q ≥ a^q/a`. -/
private lemma rpow_telescope {a q : ℝ} (ha : 1 ≤ a) (hq : 1 ≤ q) :
    (a + 1) ^ (-(q + 1)) ≤ a ^ (-q) - (a + 1) ^ (-q) := by
  have ha0 : (0 : ℝ) < a := by positivity
  have ha1 : (0 : ℝ) < a + 1 := by positivity
  have hbase : (1 : ℝ) ≤ 1 + a⁻¹ := by
    have := inv_nonneg.mpr ha0.le; linarith
  have hbern : (1 + a⁻¹) ≤ (1 + a⁻¹) ^ q := by
    have h := Real.rpow_le_rpow_of_exponent_le hbase hq
    rwa [Real.rpow_one] at h
  have hdiv : (a + 1) / a = 1 + a⁻¹ := by field_simp
  rw [← hdiv] at hbern
  have hsplit : (a + 1) ^ q = a ^ q * ((a + 1) / a) ^ q := by
    rw [← Real.mul_rpow ha0.le (div_nonneg ha1.le ha0.le)]
    congr 1; field_simp
  have hkey : a ^ q / a ≤ (a + 1) ^ q - a ^ q := by
    have h := mul_le_mul_of_nonneg_left hbern
      (Real.rpow_nonneg ha0.le q)
    have h2 : a ^ q * (1 + a⁻¹) = a ^ q + a^ q / a := by ring
    rw [← hsplit, hdiv, h2] at h
    linarith
  have hA : (0:ℝ) < a ^ q := Real.rpow_pos_of_pos ha0 q
  have hB : (0:ℝ) < (a + 1) ^ q := Real.rpow_pos_of_pos ha1 q
  rw [Real.rpow_neg ha1.le, Real.rpow_neg ha0.le, Real.rpow_neg ha1.le,
    Real.rpow_add ha1, Real.rpow_one,
    inv_sub_inv (ne_of_gt hA) (ne_of_gt hB)]
  rw [← one_div, div_le_div_iff₀ (by positivity) (by positivity)]
  have hstep : a ^ q ≤ ((a + 1) ^ q - a ^ q) * (a + 1) := by
    calc a ^ q = (a ^ q / a) * a := by field_simp [ha0.ne']
      _ ≤ ((a + 1) ^ q - a ^ q) * a :=
          mul_le_mul_of_nonneg_right hkey ha0.le
      _ ≤ ((a + 1) ^ q - a ^ q) * (a + 1) :=
          mul_le_mul_of_nonneg_left (by linarith) (sub_nonneg.mpr
            (Real.rpow_le_rpow ha0.le (le_add_of_nonneg_right zero_le_one)
              (by linarith)))
  calc 1 * (a ^ q * (a + 1) ^ q) = a ^ q * (a + 1) ^ q := by ring
    _ ≤ ((a + 1) ^ q - a ^ q) * (a + 1) * ((a + 1) ^ q) :=
        mul_le_mul_of_nonneg_right hstep hB.le
    _ = ((a + 1) ^ q - a ^ q) * (((a + 1) ^ q) * (a + 1)) := by ring

/-- The telescope `a_n − a_{n+1}` with `a_n = (n+N)^{-q}` sums to
`N^{-q}` — `a` is summable (`q > 1`) and `∑'(a−a') = a_0`. -/
private lemma tsum_rpow_telescope {N : ℕ} {q : ℝ} (hq : 1 < q) :
    ∑' n : ℕ, (((n : ℝ) + (N : ℝ)) ^ (-q) -
      ((n : ℝ) + (N : ℝ) + 1) ^ (-q)) = (N : ℝ) ^ (-q) := by
  have hq1 : -q < -1 := by linarith
  have hA : Summable fun n : ℕ ↦ ((n : ℝ) + (N : ℝ)) ^ (-q) := by
    have h2 := (summable_nat_add_iff
      (f := fun n : ℕ ↦ (n : ℝ) ^ (-q)) N).mpr
      (Real.summable_nat_rpow.mpr hq1)
    refine h2.congr fun n ↦ ?_
    simp only [Nat.cast_add]
  have hA' : Summable fun n : ℕ ↦ ((n : ℝ) + (N : ℝ) + 1) ^ (-q) := by
    have h2 := (summable_nat_add_iff
      (f := fun n : ℕ ↦ (n : ℝ) ^ (-q)) (N + 1)).mpr
      (Real.summable_nat_rpow.mpr hq1)
    refine h2.congr fun n ↦ ?_
    rw [show ((n + (N + 1) : ℕ) : ℝ) = (n : ℝ) + (N : ℝ) + 1 by
      push_cast; ring]
  have hb : (∑' n : ℕ, ((n : ℝ) + (N : ℝ) + 1) ^ (-q)) =
      (∑' n : ℕ, ((n : ℝ) + (N : ℝ)) ^ (-q)) - (N : ℝ) ^ (-q) := by
    have hsplit := hA.sum_add_tsum_nat_add 1
    rw [Finset.sum_range_one] at hsplit
    simp only [Nat.cast_zero, zero_add] at hsplit
    have h2 : (∑' n : ℕ, ((n : ℝ) + (N : ℝ) + 1) ^ (-q)) =
        ∑' n : ℕ, (((n + 1 : ℕ) : ℝ) + (N : ℝ)) ^ (-q) :=
      tsum_congr fun n ↦ by
        rw [show (((n + 1 : ℕ) : ℝ) + (N : ℝ)) =
            (n : ℝ) + (N : ℝ) + 1 by push_cast; ring]
    rw [h2]
    linarith
  rw [(hA.hasSum.sub hA'.hasSum).tsum_eq, hb]
  ring

/-- **The B-tail at rate `N^{-(2σ+1)}`** — the honest `hrate` content:
`‖(B∞ − B_N) i j‖ ≤ M·N^{-(2σ+1)}` eventually. At the seat `σ = 1/4`
this IS the measured `N^{-3/2}` — the order-2 defect (`bulkR_bound2`)
makes each tail term `O(n^{-(2σ+2)})` and the telescoping bound
(`rpow_telescope`) sums them. -/
theorem cardinalB_tail (s : ℂ) (hσ : 0 < s.re)
    (i j : Fin (cardinalM + 1)) :
    ∃ C : ℝ, ∀ᶠ N : ℕ in atTop,
      ‖(cardinalBlim s - cardinalBN N s) i j‖ ≤
        C * (N : ℝ) ^ (-(2 * s.re + 1)) := by
  obtain ⟨M, hM0, hM⟩ := bulkR_bound2 i j
  obtain ⟨m0, hm0⟩ := eventually_atTop.mp hM
  refine ⟨M, ?_⟩
  have hq : (1:ℝ) ≤ 2 * s.re + 1 := by linarith
  have hsumm := cardinalB_summable s hσ i j
  filter_upwards [eventually_ge_atTop m0, eventually_ge_atTop 1]
    with N hN0 hN1
  -- tail decomposition:  B∞ ij − B_N ij = ∑'_{n} term(n+N)
  have hsplit := hsumm.sum_add_tsum_nat_add N
  have hdiff : (cardinalBlim s - cardinalBN N s) i j =
      ∑' n : ℕ, ((node i + (((n + N : ℕ) : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
        bulkR i (n + N + 1) j := by
    rw [Matrix.sub_apply]
    simp only [cardinalBlim, Matrix.of_apply]
    rw [← hsplit, cardinalBN_eq_range, add_sub_cancel_left]
  rw [hdiff]
  -- telescoping majorant
  set q := 2 * s.re + 1 with hqdef
  have hq1 : -q < -1 := by linarith
  have hA : Summable fun n : ℕ ↦ ((n : ℝ) + (N : ℝ)) ^ (-q) := by
    have h2 := (summable_nat_add_iff
      (f := fun n : ℕ ↦ (n : ℝ) ^ (-q)) N).mpr
      (Real.summable_nat_rpow.mpr hq1)
    refine h2.congr fun n ↦ ?_
    simp only [Nat.cast_add]
  have hA' : Summable fun n : ℕ ↦ ((n : ℝ) + (N : ℝ) + 1) ^ (-q) := by
    have h2 := (summable_nat_add_iff
      (f := fun n : ℕ ↦ (n : ℝ) ^ (-q)) (N + 1)).mpr
      (Real.summable_nat_rpow.mpr hq1)
    refine h2.congr fun n ↦ ?_
    rw [show ((n + (N + 1) : ℕ) : ℝ) = (n : ℝ) + (N : ℝ) + 1 by
      push_cast; ring]
  have htel : Summable fun n : ℕ ↦
      ((n : ℝ) + (N : ℝ)) ^ (-q) - ((n : ℝ) + (N : ℝ) + 1) ^ (-q) :=
    hA.sub hA'
  -- per-term bound ‖term(n+N)‖ ≤ M·(a_n − a_{n+1})
  have hterm : ∀ n : ℕ, ‖((node i + (((n + N : ℕ) : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^
        (-2 * s) * bulkR i (n + N + 1) j‖ ≤
      M * (((n : ℝ) + (N : ℝ)) ^ (-q) -
        ((n : ℝ) + (N : ℝ) + 1) ^ (-q)) := by
    intro n
    rw [Nat.cast_add]
    -- goal: ↑(node i + (↑n+↑N+1)) — real-add then cast
    have ha1 : (1:ℝ) ≤ (n : ℝ) + (N : ℝ) := by
      have hN1' : (1:ℝ) ≤ (N : ℝ) := Nat.one_le_cast.mpr hN1
      have hn0' : (0:ℝ) ≤ (n : ℝ) := Nat.cast_nonneg n
      linarith
    have hap : (0:ℝ) < (n : ℝ) + (N : ℝ) + 1 := by linarith
    have hx0 : (0 : ℝ) < node i + ((n : ℝ) + (N : ℝ) + 1) := by
      have := node_nonneg i; linarith
    have hxge : (n : ℝ) + (N : ℝ) + 1 ≤ node i + ((n : ℝ) + (N : ℝ) + 1) := by
      have := node_nonneg i; linarith
    have hbnd := hm0 (n + N) (le_trans hN0 (Nat.le_add_left N n))
    rw [Nat.cast_add] at hbnd
    have hw : ‖((node i + ((n : ℝ) + (N : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s)‖ =
        (node i + ((n : ℝ) + (N : ℝ) + 1)) ^ (-2 * s).re :=
      Complex.norm_cpow_eq_rpow_re_of_pos hx0 _
    rw [norm_mul, hw]
    have hre : (-2 * s).re = -2 * s.re := by simp
    rw [hre]
    calc (node i + ((n : ℝ) + (N : ℝ) + 1)) ^ (-2 * s.re) *
          ‖bulkR i (n + N + 1) j‖
        ≤ (node i + ((n : ℝ) + (N : ℝ) + 1)) ^ (-2 * s.re) *
            (M * (((n : ℝ) + (N : ℝ) + 1)⁻¹ * ((n : ℝ) + (N : ℝ) + 1)⁻¹)) :=
          mul_le_mul_of_nonneg_left hbnd (Real.rpow_nonneg (le_of_lt hx0) _)
      _ ≤ ((n : ℝ) + (N : ℝ) + 1) ^ (-2 * s.re) *
            (M * (((n : ℝ) + (N : ℝ) + 1)⁻¹ * ((n : ℝ) + (N : ℝ) + 1)⁻¹)) :=
          mul_le_mul_of_nonneg_right
            (Real.rpow_le_rpow_of_nonpos (z := -2 * s.re) hap hxge (by linarith))
            (mul_nonneg hM0 (mul_nonneg (inv_nonneg.mpr hap.le)
              (inv_nonneg.mpr hap.le)))
      _ = M * (((n : ℝ) + (N : ℝ) + 1) ^ (-2 * s.re) *
            (((n : ℝ) + (N : ℝ) + 1)⁻¹ * ((n : ℝ) + (N : ℝ) + 1)⁻¹)) := by ring
      _ = M * (((n : ℝ) + (N : ℝ) + 1) ^ (-(q + 1))) := by
          congr 1
          have e1 : ((n : ℝ) + (N : ℝ) + 1) ^ (-1 : ℝ) =
              ((n : ℝ) + (N : ℝ) + 1)⁻¹ := Real.rpow_neg_one _
          rw [← e1, ← Real.rpow_add hap, ← Real.rpow_add hap]
          congr 1
          rw [hqdef]
          ring
      _ ≤ M * (((n : ℝ) + (N : ℝ)) ^ (-q) -
            ((n : ℝ) + (N : ℝ) + 1) ^ (-q)) :=
          mul_le_mul_of_nonneg_left
            (rpow_telescope (q := q) ha1 (by linarith)) hM0
  -- norm-summability of the shifted tail
  have hsumnorm : Summable fun n : ℕ ↦
      ‖((node i + (((n + N : ℕ) : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
        bulkR i (n + N + 1) j‖ :=
    Summable.of_nonneg_of_le (fun _ ↦ norm_nonneg _) hterm
      (htel.mul_left M)
  calc ‖∑' n : ℕ, ((node i + (((n + N : ℕ) : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^
          (-2 * s) * bulkR i (n + N + 1) j‖
      ≤ ∑' n : ℕ, ‖((node i + (((n + N : ℕ) : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^
          (-2 * s) * bulkR i (n + N + 1) j‖ :=
        norm_tsum_le_tsum_norm hsumnorm
    _ ≤ ∑' n : ℕ, M * (((n : ℝ) + (N : ℝ)) ^ (-q) -
          ((n : ℝ) + (N : ℝ) + 1) ^ (-q)) :=
        Summable.tsum_le_tsum hterm hsumnorm (htel.mul_left M)
    _ = M * (N : ℝ) ^ (-q) := by
        rw [tsum_mul_left,
          tsum_rpow_telescope (show (1:ℝ) < q by linarith)]

/-- Right-multiplying a bounded-rate matrix family by a constant matrix
preserves the rate (with the bound as the new constant). -/
private lemma rate_mul_const_right {d e f : ℕ}
    (X : ℕ → Matrix (Fin d) (Fin e) ℂ) (Xlim : Matrix (Fin d) (Fin e) ℂ)
    (Y : Matrix (Fin e) (Fin f) ℂ) {q : ℝ} (C : Fin d → Fin e → ℝ)
    (h : ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖(X N - Xlim) i j‖ ≤ C i j * (N : ℝ) ^ (-q)) :
    ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖((X N - Xlim) * Y) i j‖ ≤
        (∑ k, C i k * ‖Y k j‖) * (N : ℝ) ^ (-q) := by
  filter_upwards [h] with N hN i j
  rw [Matrix.mul_apply]
  calc ‖∑ k, (X N - Xlim) i k * Y k j‖
      ≤ ∑ k, ‖(X N - Xlim) i k * Y k j‖ := norm_sum_le _ _
    _ ≤ ∑ k, (C i k * (N : ℝ) ^ (-q)) * ‖Y k j‖ := by
        refine Finset.sum_le_sum fun k _ ↦ ?_
        rw [norm_mul]
        exact mul_le_mul (hN i k) le_rfl (norm_nonneg _)
          (le_trans (norm_nonneg _) (hN i k))
    _ = (∑ k, C i k * ‖Y k j‖) * (N : ℝ) ^ (-q) := by
        rw [Finset.sum_mul]
        refine Finset.sum_congr rfl fun k _ ↦ ?_
        ring

/-- Left-multiplying by an entrywise-BOUNDED family preserves the rate
(with the bound as the new constant). `S_N` qualifies: convergent
sequences are eventually within `+1` of their limit. -/
private lemma rate_mul_bounded_left {d e f : ℕ}
    (Y : ℕ → Matrix (Fin d) (Fin e) ℂ) (Bnd : Fin d → Fin e → ℝ)
    (X : ℕ → Matrix (Fin e) (Fin f) ℂ) (Xlim : Matrix (Fin e) (Fin f) ℂ)
    {q : ℝ} (C : Fin e → Fin f → ℝ)
    (hY : ∀ᶠ N : ℕ in atTop, ∀ i k, ‖Y N i k‖ ≤ Bnd i k)
    (h : ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖(X N - Xlim) i j‖ ≤ C i j * (N : ℝ) ^ (-q)) :
    ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖(Y N * (X N - Xlim)) i j‖ ≤
        (∑ k, Bnd i k * C k j) * (N : ℝ) ^ (-q) := by
  filter_upwards [h, hY] with N hN hY' i j
  rw [Matrix.mul_apply]
  calc ‖∑ k, Y N i k * (X N - Xlim) k j‖
      ≤ ∑ k, ‖Y N i k * (X N - Xlim) k j‖ := norm_sum_le _ _
    _ ≤ ∑ k, Bnd i k * (C k j * (N : ℝ) ^ (-q)) := by
        refine Finset.sum_le_sum fun k _ ↦ ?_
        rw [norm_mul]
        exact mul_le_mul (hY' i k) (hN k j) (norm_nonneg _)
          (le_trans (norm_nonneg _) (hY' i k))
    _ = (∑ k, Bnd i k * C k j) * (N : ℝ) ^ (-q) := by
        rw [Finset.sum_mul]
        refine Finset.sum_congr rfl fun k _ ↦ ?_
        ring

/-- Uniform-in-`(i,j)` version of `cardinalB_tail`: one constant for all
entries — the sum of the per-entry `|C i j|`. -/
private lemma cardinalB_tail_unif (s : ℂ) (hσ : 0 < s.re) :
    ∃ C : ℝ, ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖(cardinalBlim s - cardinalBN N s) i j‖ ≤
        C * (N : ℝ) ^ (-(2 * s.re + 1)) := by
  choose! C hC using fun i j ↦ cardinalB_tail s hσ i j
  refine ⟨∑ lk : Fin (cardinalM + 1) × Fin (cardinalM + 1),
    |C lk.1 lk.2|, ?_⟩
  have hev : ∀ i, ∀ᶠ N : ℕ in atTop, ∀ j,
      ‖(cardinalBlim s - cardinalBN N s) i j‖ ≤
        C i j * (N : ℝ) ^ (-(2 * s.re + 1)) := fun i ↦
    eventually_all.mpr fun j ↦ hC i j
  filter_upwards [eventually_all.mpr hev] with N hN l k
  have hr : (0:ℝ) ≤ (N : ℝ) ^ (-(2 * s.re + 1)) :=
    Real.rpow_nonneg (Nat.cast_nonneg _) _
  calc ‖(cardinalBlim s - cardinalBN N s) l k‖
      ≤ C l k * (N : ℝ) ^ (-(2 * s.re + 1)) := hN l k
    _ ≤ |C l k| * (N : ℝ) ^ (-(2 * s.re + 1)) :=
        mul_le_mul_of_nonneg_right (le_abs_self _) hr
    _ ≤ (∑ lk : Fin (cardinalM + 1) × Fin (cardinalM + 1), |C lk.1 lk.2|) *
          (N : ℝ) ^ (-(2 * s.re + 1)) :=
        mul_le_mul_of_nonneg_right
          (Finset.single_le_sum
            (f := fun lk : Fin (cardinalM + 1) × Fin (cardinalM + 1) ↦
              |C lk.1 lk.2|)
            (fun _ _ ↦ abs_nonneg _)
            (Finset.mem_univ (l, k))) hr

set_option maxRecDepth 8192
set_option maxHeartbeats 4000000

/-- The `S ≡ (1−B)⁻¹` entrywise bridge — `(read N).S` unfolds to
`(1 − (read N).B s)⁻¹` and `(read N).B` reduces to `F.B N`; all matrix
instances at `Fin ((read N).n + 1)` vs `Fin (F.n + 1)` agree
definitionally (verified cheap at 4M heartbeats). -/
private theorem cardinalS_entry (s : ℂ) (N : ℕ)
    (i l : Fin (cardinalFamily.n + 1)) :
    (cardinalFamily.read N).S s i l =
      (1 - cardinalFamily.B N s)⁻¹ i l := rfl

/-- The `S∞`-side of the same bridge. -/
private theorem cardinalSLim_entry (s : ℂ)
    (i l : Fin (cardinalFamily.n + 1)) :
    cardinalFamily.readLim.S s i l =
      (1 - cardinalFamily.Blim s)⁻¹ i l := rfl

/-- **The resolvent tail, homogeneous form** — the `⁻¹`-indexed bound
`‖((1−B_N)⁻¹ − (1−B∞)⁻¹) i j‖ = O(N^{-(2σ+1)})` with entry-dependent
constants. Split from `cardinalS_tail` for heartbeat budget: the
perturbation identity, the `S∞+1` bound, and the two rate-composition
lemmas each stay under the per-decl `whnf` limit. -/
private lemma cardinalInvDiff_rate (s : ℂ) (hσ : 0 < s.re)
    (hbulk : (1 - cardinalFamily.Blim s).det ≠ 0) :
    ∃ CC : Fin (cardinalFamily.n + 1) → Fin (cardinalFamily.n + 1) → ℝ,
      ∀ᶠ N : ℕ in atTop, ∀ i j : Fin (cardinalFamily.n + 1),
      ‖((1 - cardinalFamily.B N s)⁻¹ -
          (1 - cardinalFamily.Blim s)⁻¹) i j‖ ≤
        CC i j * (N : ℝ) ^ (-(2 * s.re + 1)) := by
  obtain ⟨CB, hCB⟩ := cardinalB_tail_unif s hσ
  have hB : Tendsto (fun N ↦ cardinalFamily.B N s) atTop
      (𝓝 (cardinalFamily.Blim s)) :=
    cardinalB_tendsto s (cardinalB_summable s hσ)
  have hunit : IsUnit (1 - cardinalFamily.Blim s) :=
    (Matrix.isUnit_iff_isUnit_det _).mpr (isUnit_iff_ne_zero.mpr hbulk)
  have hS : Tendsto (fun N ↦ (cardinalFamily.read N).S s) atTop
      (𝓝 (cardinalFamily.readLim.S s)) :=
    cardinalFamily.resolvent_tendsto s hB hunit
  -- eventual invertibility of 1−B_N — open-preimage + eventually
  -- (the Tendsto.comp route diverges at implicit-transparency whnf)
  have hdetN : ∀ᶠ N : ℕ in atTop, (1 - cardinalFamily.B N s).det ≠ 0 := by
    have hopen : IsOpen ((fun A : Matrix (Fin (cardinalFamily.n + 1))
        (Fin (cardinalFamily.n + 1)) ℂ ↦
        ((1 : Matrix (Fin (cardinalFamily.n + 1))
          (Fin (cardinalFamily.n + 1)) ℂ) - A).det) ⁻¹' {0}ᶜ) :=
      (continuous_const.sub continuous_id).matrix_det.isOpen_preimage _
        isOpen_compl_singleton
    filter_upwards [hB.eventually (hopen.mem_nhds hbulk)] with N hN
    exact hN

  -- the resolvent identity, eventually (homogeneous `Fin (F.n+1)` form)
  have hid : ∀ᶠ N : ℕ in atTop,
      (1 - cardinalFamily.B N s)⁻¹ - (1 - cardinalFamily.Blim s)⁻¹ =
        (1 - cardinalFamily.B N s)⁻¹ *
          (cardinalFamily.B N s - cardinalFamily.Blim s) *
          (1 - cardinalFamily.Blim s)⁻¹ := by
    filter_upwards [hdetN] with N hN
    have h1 : (1 - cardinalFamily.B N s)⁻¹ *
        (1 - cardinalFamily.B N s) = 1 :=
      Matrix.nonsing_inv_mul _ (isUnit_iff_ne_zero.mpr hN)
    have h2 : (1 - cardinalFamily.Blim s) *
        (1 - cardinalFamily.Blim s)⁻¹ = 1 :=
      Matrix.mul_nonsing_inv _ (isUnit_iff_ne_zero.mpr hbulk)
    have he : cardinalFamily.B N s - cardinalFamily.Blim s =
        (1 - cardinalFamily.Blim s) - (1 - cardinalFamily.B N s) := by
      rw [sub_sub_sub_comm, sub_self, zero_sub, neg_sub]
    rw [he, mul_sub, sub_mul, Matrix.mul_assoc, h2, Matrix.mul_one,
      h1, Matrix.one_mul]
  -- S_N entrywise bounded by S∞ + 1 (S-form; single entry-rfl crossing)
  have hclose : ∀ i l : Fin (cardinalFamily.n + 1),
      ∀ᶠ N : ℕ in atTop,
      ‖(cardinalFamily.read N).S s i l -
        cardinalFamily.readLim.S s i l‖ < 1 := by
    intro i l
    have h := (Metric.tendsto_nhds.mp
      (hS.apply_nhds i |>.apply_nhds l)) 1 one_pos
    filter_upwards [h] with N hN
    rwa [dist_eq_norm] at hN
  have hbnd : ∀ᶠ N : ℕ in atTop, ∀ i l : Fin (cardinalFamily.n + 1),
      ‖(cardinalFamily.read N).S s i l‖ ≤
        ‖cardinalFamily.readLim.S s i l‖ + 1 := by
    refine eventually_all.mpr fun i ↦ eventually_all.mpr fun l ↦ ?_
    filter_upwards [hclose i l] with N hN
    calc ‖(cardinalFamily.read N).S s i l‖
        = ‖((cardinalFamily.read N).S s i l -
            cardinalFamily.readLim.S s i l) +
          cardinalFamily.readLim.S s i l‖ := by rw [sub_add_cancel]
      _ ≤ ‖(cardinalFamily.read N).S s i l -
            cardinalFamily.readLim.S s i l‖ +
          ‖cardinalFamily.readLim.S s i l‖ := norm_add_le _ _
      _ ≤ 1 + ‖cardinalFamily.readLim.S s i l‖ :=
          add_le_add_left hN.le _
      _ = ‖cardinalFamily.readLim.S s i l‖ + 1 := add_comm _ _
  -- the (1−B)⁻¹-form of hbnd (entry-rfl via cardinalS_entry)
  have hbnd' : ∀ᶠ N : ℕ in atTop, ∀ i l : Fin (cardinalFamily.n + 1),
      ‖(1 - cardinalFamily.B N s)⁻¹ i l‖ ≤
        ‖(1 - cardinalFamily.Blim s)⁻¹ i l‖ + 1 := by
    filter_upwards [hbnd] with N hN i l
    exact hN i l
  -- |(B_N − B∞) i j| rate, from cardinalB_tail_unif
  have hBrate : ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖(cardinalFamily.B N s - cardinalFamily.Blim s) i j‖ ≤
        CB * (N : ℝ) ^ (-(2 * s.re + 1)) := by
    filter_upwards [hCB] with N hN i j
    rw [Matrix.sub_apply, norm_sub_rev]
    exact hN i j
  -- (S_N − S∞) = S_N·(B_N−B∞)·S∞ — bounded-left then const-right,
  -- all in homogeneous (1−·)⁻¹ form
  have hSrate : ∀ᶠ N : ℕ in atTop,
      ∀ i j : Fin (cardinalFamily.n + 1),
      ‖((1 - cardinalFamily.B N s)⁻¹ -
          (1 - cardinalFamily.Blim s)⁻¹) i j‖ ≤
        (∑ k, (∑ l,
          (‖(1 - cardinalFamily.Blim s)⁻¹ i l‖ + 1) * CB) *
          ‖(1 - cardinalFamily.Blim s)⁻¹ k j‖) *
          (N : ℝ) ^ (-(2 * s.re + 1)) := by
    have hA : ∀ᶠ N : ℕ in atTop, ∀ i l,
        ‖((1 - cardinalFamily.B N s)⁻¹ *
          (cardinalFamily.B N s - cardinalFamily.Blim s)) i l‖ ≤
          (∑ k, (‖(1 - cardinalFamily.Blim s)⁻¹ i k‖ + 1) * CB) *
            (N : ℝ) ^ (-(2 * s.re + 1)) :=
      rate_mul_bounded_left (fun N ↦ (1 - cardinalFamily.B N s)⁻¹)
        (fun i k ↦ ‖(1 - cardinalFamily.Blim s)⁻¹ i k‖ + 1)
        (fun N ↦ cardinalFamily.B N s) (cardinalFamily.Blim s)
        (fun _ _ ↦ CB) hbnd' hBrate
    have hstep : ∀ᶠ N : ℕ in atTop, ∀ i j,
        ‖(((1 - cardinalFamily.B N s)⁻¹ *
            (cardinalFamily.B N s - cardinalFamily.Blim s) - 0) *
          (1 - cardinalFamily.Blim s)⁻¹) i j‖ ≤
          (∑ k, (∑ l,
            (‖(1 - cardinalFamily.Blim s)⁻¹ i l‖ + 1) * CB) *
            ‖(1 - cardinalFamily.Blim s)⁻¹ k j‖) *
            (N : ℝ) ^ (-(2 * s.re + 1)) :=
      rate_mul_const_right
        (fun N ↦ (1 - cardinalFamily.B N s)⁻¹ *
          (cardinalFamily.B N s - cardinalFamily.Blim s))
        (0 : Matrix (Fin (cardinalFamily.n + 1))
          (Fin (cardinalFamily.n + 1)) ℂ)
        ((1 - cardinalFamily.Blim s)⁻¹)
        (fun i l ↦ ∑ k,
          (‖(1 - cardinalFamily.Blim s)⁻¹ i k‖ + 1) * CB)
        (by filter_upwards [hA] with N hN i l
            rw [Matrix.sub_apply, Matrix.zero_apply, sub_zero]
            exact hN i l)
    filter_upwards [hstep, hid] with N hN hidN i j
    rw [hidN]
    simpa only [sub_zero] using hN i j
  refine ⟨fun i j ↦ ∑ k, (∑ l,
    (‖(1 - cardinalFamily.Blim s)⁻¹ i l‖ + 1) * CB) *
      ‖(1 - cardinalFamily.Blim s)⁻¹ k j‖, ?_⟩
  filter_upwards [hSrate] with N hN i j
  exact hN i j

/-- **The resolvent tail** — `‖(S_N − S∞) i j‖ = O(N^{-(2σ+1)})`.
Resolvent perturbation `S_N − S∞ = S_N·(B_N−B∞)·S∞` holds eventually
(`det(1−B_N) → det(1−B∞) ≠ 0` gives in-window invertibility for large
`N`); `S_N`'s entries are `S∞ + 1` bounded; the rest is the generic
rate lemmas. -/
theorem cardinalS_tail (s : ℂ) (hσ : 0 < s.re)
    (hbulk : (1 - cardinalFamily.Blim s).det ≠ 0) :
    ∃ C : ℝ, ∀ᶠ N : ℕ in atTop, ∀ i j : Fin (cardinalFamily.n + 1),
      ‖((cardinalFamily.read N).S s i j -
        cardinalFamily.readLim.S s i j)‖ ≤
        C * (N : ℝ) ^ (-(2 * s.re + 1)) := by
  obtain ⟨CC, hCC⟩ := cardinalInvDiff_rate s hσ hbulk
  -- collapse entry-dependent constants to one C
  refine ⟨∑ p : Fin (cardinalFamily.n + 1) × Fin (cardinalFamily.n + 1),
    |CC p.1 p.2|, ?_⟩
  filter_upwards [hCC] with N hN i j
  have hr : (0:ℝ) ≤ (N : ℝ) ^ (-(2 * s.re + 1)) :=
    Real.rpow_nonneg (Nat.cast_nonneg _) _
  calc ‖(cardinalFamily.read N).S s i j -
          cardinalFamily.readLim.S s i j‖
      _ = ‖((1 - cardinalFamily.B N s)⁻¹ -
            (1 - cardinalFamily.Blim s)⁻¹) i j‖ := rfl
      _ ≤ CC i j * (N : ℝ) ^ (-(2 * s.re + 1)) := hN i j
      _ ≤ (∑ p : Fin (cardinalFamily.n + 1) ×
            Fin (cardinalFamily.n + 1), |CC p.1 p.2|) *
            (N : ℝ) ^ (-(2 * s.re + 1)) :=
        mul_le_mul_of_nonneg_right
          (le_trans (le_abs_self _)
            (Finset.single_le_sum
            (f := fun p : Fin (cardinalFamily.n + 1) ×
                Fin (cardinalFamily.n + 1) ↦ |CC p.1 p.2|)
            (fun _ _ ↦ abs_nonneg _)
            (Finset.mem_univ (i, j)))) hr


/-- The boundary pickoffs at literal `Fin (F.n+1)` index — `cardinalVt`/`cardinalU`
are the `Vt`/`U` contents shared by EVERY read (the family's `e0`/`d0`/`a`/`b`
are `N`-constant). -/
private noncomputable def cardinalVtF :
    Matrix (Fin 2) (Fin (cardinalFamily.n + 1)) ℂ :=
  Matrix.of fun i j ↦ ![cardinalE0 j, cardinalD0 j] i

private noncomputable def cardinalUF (s : ℂ) :
    Matrix (Fin (cardinalFamily.n + 1)) (Fin 2) ℂ :=
  Matrix.of fun i j ↦ ![cardinalA s i, cardinalCol s i] j



/-- **`Vt`/`U`/`B` transports for `read N`** — the `(read N).n` index
type maps to `F.n` by `finCongr`; every entry is `.val`-driven so the
transport closes by `rfl`/`fin_cases`. Split for heartbeat budget. -/
private lemma cardinalReadN_transports (s : ℂ) (N : ℕ) :
    (cardinalFamily.read N).blockRes s =
      cardinalVtF * (1 - cardinalFamily.B N s)⁻¹ * cardinalUF s := by
  have hRN : (cardinalFamily.read N).n = cardinalFamily.n := rfl
  let eN : Fin ((cardinalFamily.read N).n + 1) ≃
      Fin (cardinalFamily.n + 1) := finCongr (congrArg (· + 1) hRN)
  have hVN : (cardinalFamily.read N).Vt =
      cardinalVtF.submatrix id ⇑eN := by
    ext i k
    rw [Matrix.submatrix_apply]
    fin_cases i <;> rfl
  have hUN : (cardinalFamily.read N).U s =
      (cardinalUF s).submatrix ⇑eN id := by
    ext k j
    rw [Matrix.submatrix_apply]
    fin_cases j <;> rfl
  have hBN : (cardinalFamily.B N s).submatrix ⇑eN ⇑eN =
      (cardinalFamily.read N).B s := by
    ext i j
    rw [Matrix.submatrix_apply]
    rfl
  have h1N : (1 - cardinalFamily.B N s).submatrix ⇑eN ⇑eN =
      1 - (cardinalFamily.B N s).submatrix ⇑eN ⇑eN := by
    ext i j
    simp only [Matrix.submatrix_apply, Matrix.sub_apply,
      Matrix.one_apply, Equiv.apply_eq_iff_eq]
  have hSN : (cardinalFamily.read N).S s =
      ((1 - cardinalFamily.B N s)⁻¹).submatrix ⇑eN ⇑eN := by
    change (1 - (cardinalFamily.read N).B s)⁻¹ = _
    rw [← hBN, ← h1N, Matrix.inv_submatrix_equiv]
  show (cardinalFamily.read N).Vt * (cardinalFamily.read N).S s *
      (cardinalFamily.read N).U s = _
  rw [hVN, hSN, hUN, Matrix.submatrix_mul_equiv,
    Matrix.submatrix_mul_equiv, Matrix.submatrix_id_id]

/-- The `readLim` side of the same transport block. -/
private lemma cardinalReadLim_transports (s : ℂ) :
    cardinalFamily.readLim.blockRes s =
      cardinalVtF * (1 - cardinalFamily.Blim s)⁻¹ * cardinalUF s := by
  have hRL : cardinalFamily.readLim.n = cardinalFamily.n := rfl
  let eL : Fin (cardinalFamily.readLim.n + 1) ≃
      Fin (cardinalFamily.n + 1) := finCongr (congrArg (· + 1) hRL)
  have hVL : cardinalFamily.readLim.Vt =
      cardinalVtF.submatrix id ⇑eL := by
    ext i k
    rw [Matrix.submatrix_apply]
    fin_cases i <;> rfl
  have hUL : cardinalFamily.readLim.U s =
      (cardinalUF s).submatrix ⇑eL id := by
    ext k j
    rw [Matrix.submatrix_apply]
    fin_cases j <;> rfl
  have hBL : (cardinalFamily.Blim s).submatrix ⇑eL ⇑eL =
      cardinalFamily.readLim.B s := by
    ext i j
    rw [Matrix.submatrix_apply]
    rfl
  have h1L : (1 - cardinalFamily.Blim s).submatrix ⇑eL ⇑eL =
      1 - (cardinalFamily.Blim s).submatrix ⇑eL ⇑eL := by
    ext i j
    simp only [Matrix.submatrix_apply, Matrix.sub_apply,
      Matrix.one_apply, Equiv.apply_eq_iff_eq]
  have hSL : cardinalFamily.readLim.S s =
      ((1 - cardinalFamily.Blim s)⁻¹).submatrix ⇑eL ⇑eL := by
    change (1 - cardinalFamily.readLim.B s)⁻¹ = _
    rw [← hBL, ← h1L, Matrix.inv_submatrix_equiv]
  change cardinalFamily.readLim.Vt * cardinalFamily.readLim.S s *
      cardinalFamily.readLim.U s = _
  rw [hVL, hSL, hUL, Matrix.submatrix_mul_equiv,
    Matrix.submatrix_mul_equiv, Matrix.submatrix_id_id]

/-- **The blockRes decomposition** — `blockRes_N − blockRes∞ =
Vt·(S_N−S∞)·U` at homogeneous `Fin (F.n+1)` index. -/
private lemma cardinalBlockRes_sub (s : ℂ) (N : ℕ) :
    (cardinalFamily.read N).blockRes s - cardinalFamily.readLim.blockRes s =
      cardinalVtF * ((1 - cardinalFamily.B N s)⁻¹ -
        (1 - cardinalFamily.Blim s)⁻¹) * cardinalUF s := by
  rw [cardinalReadN_transports, cardinalReadLim_transports,
    ← Matrix.sub_mul, ← Matrix.mul_sub]

/-- **`Vt·(S_N−S∞)·U` at rate `N^{-(2σ+1)}`** — the rate-composition
half of `cardinalBlockRes_rate`, split out for heartbeat budget. -/
private lemma cardinalVtSU_rate (s : ℂ) (hσ : 0 < s.re)
    (hbulk : (1 - cardinalFamily.Blim s).det ≠ 0) :
    ∃ CC : Fin 2 → Fin 2 → ℝ,
      ∀ᶠ N : ℕ in atTop, ∀ i j : Fin 2,
      ‖(cardinalVtF * ((1 - cardinalFamily.B N s)⁻¹ -
          (1 - cardinalFamily.Blim s)⁻¹) * cardinalUF s) i j‖ ≤
        CC i j * (N : ℝ) ^ (-(2 * s.re + 1)) := by
  obtain ⟨CS, hCS⟩ := cardinalS_tail s hσ hbulk
  -- Vt·(S_N−S∞): bounded-left with const cardinalVtF (Bnd = ‖cardinalVtF‖)
  have hVrate : ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖(cardinalVtF * ((1 - cardinalFamily.B N s)⁻¹ -
          (1 - cardinalFamily.Blim s)⁻¹)) i j‖ ≤
        (∑ k, ‖cardinalVtF i k‖ * CS) * (N : ℝ) ^ (-(2 * s.re + 1)) :=
    rate_mul_bounded_left
      (fun _ ↦ cardinalVtF) (fun i k ↦ ‖cardinalVtF i k‖)
      (fun N ↦ (1 - cardinalFamily.B N s)⁻¹)
      ((1 - cardinalFamily.Blim s)⁻¹)
      (fun _ _ ↦ CS)
      (by filter_upwards with N i k; exact le_rfl)
      (by filter_upwards [hCS] with N hN i j; exact hN i j)
  -- (·)·U: const-right (Xlim = 0)
  have hfin : ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖(cardinalVtF * ((1 - cardinalFamily.B N s)⁻¹ -
          (1 - cardinalFamily.Blim s)⁻¹) * cardinalUF s) i j‖ ≤
        (∑ k, (∑ l, ‖cardinalVtF i l‖ * CS) * ‖cardinalUF s k j‖) *
          (N : ℝ) ^ (-(2 * s.re + 1)) := by
    have hstep := rate_mul_const_right
      (fun N ↦ cardinalVtF * ((1 - cardinalFamily.B N s)⁻¹ -
          (1 - cardinalFamily.Blim s)⁻¹))
      (0 : Matrix (Fin 2) (Fin (cardinalFamily.n + 1)) ℂ)
      (cardinalUF s) (fun i j ↦ ∑ k, ‖cardinalVtF i k‖ * CS)
      (by filter_upwards [hVrate] with N hN i j
          rw [Matrix.sub_apply, Matrix.zero_apply, sub_zero]
          exact hN i j)
    filter_upwards [hstep] with N hN i j
    simpa only [sub_zero] using hN i j
  refine ⟨fun i j ↦ ∑ k, (∑ l, ‖cardinalVtF i l‖ * CS) *
      ‖cardinalUF s k j‖, ?_⟩
  filter_upwards [hfin] with N hN i j
  exact hN i j

/-- **`blockRes_N − blockRes∞` at rate `N^{-(2σ+1)}`** — the pure-theorem
half of the measured `hrate`: truncations converge to the LIMIT
resolvent block at exactly the rate the probe measured at the seat
(`2σ+1 = 3/2` at `σ = 1/4`). The other half — `blockRes∞ = block∞` —
is `hlim`, the measured identification. -/
theorem cardinalBlockRes_rate (s : ℂ) (hσ : 0 < s.re)
    (hbulk : (1 - cardinalFamily.Blim s).det ≠ 0) :
    ∃ C : ℝ, ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖((cardinalFamily.read N).blockRes s -
        cardinalFamily.readLim.blockRes s) i j‖ ≤
        C * (N : ℝ) ^ (-(2 * s.re + 1)) := by
  obtain ⟨CC, hCC⟩ := cardinalVtSU_rate s hσ hbulk
  -- collapse entry-dependent constants to one C
  refine ⟨∑ p : Fin 2 × Fin 2, |CC p.1 p.2|, ?_⟩
  filter_upwards [hCC] with N hN i j
  rw [cardinalBlockRes_sub s N]
  have hr : (0:ℝ) ≤ (N : ℝ) ^ (-(2 * s.re + 1)) :=
    Real.rpow_nonneg (Nat.cast_nonneg _) _
  calc ‖(cardinalVtF * ((1 - cardinalFamily.B N s)⁻¹ -
        (1 - cardinalFamily.Blim s)⁻¹) * cardinalUF s) i j‖
      ≤ CC i j * (N : ℝ) ^ (-(2 * s.re + 1)) := hN i j
    _ ≤ (∑ p : Fin 2 × Fin 2, |CC p.1 p.2|) *
          (N : ℝ) ^ (-(2 * s.re + 1)) :=
        mul_le_mul_of_nonneg_right
          (le_trans (le_abs_self _)
            (Finset.single_le_sum
              (f := fun p : Fin 2 × Fin 2 ↦ |CC p.1 p.2|)
              (fun _ _ ↦ abs_nonneg _)
              (Finset.mem_univ (i, j)))) hr

/-- **`blockRes∞ = block∞` from the three scalar pickoffs** — the
(0,0) entry is `blockRes_00` (definitional: `e0 = δ₀` makes `e0ᵀSa`
literally `M11`); the other three are the measured closed forms
`−1/(2s)`, `1`, `1+1/s` — the corpus's "awaiting derivation" targets
(THE-BOUNDARY-BLOCK: telescoping consequences of the Hurwitz
recurrence `ζ(s,a) = a^{-s} + ζ(s,a+1)` at the boundary node). -/
theorem cardinalBlockRes_eq_block (s : ℂ)
    (h01 : (cardinalFamily.readLim.blockRes s) 0 1 = -(2 * s)⁻¹)
    (h10 : (cardinalFamily.readLim.blockRes s) 1 0 = 1)
    (h11 : (cardinalFamily.readLim.blockRes s) 1 1 = 1 + s⁻¹) :
    cardinalFamily.readLim.blockRes s =
      cardinalFamily.readLim.block s := by
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp only [DevinoidRead.block, Matrix.of_apply, Matrix.cons_val_zero,
      Matrix.cons_val_one, Matrix.head_cons, Matrix.tail_cons,
      Matrix.cons_val_fin_one]
  · exact DevinoidRead.blockRes_00 _ s rfl
  · exact h01
  · exact h10
  · exact h11

/-- **The corrected `hrate`** — `blockRes_N → block∞` at rate
`N^{-(2σ+1)}` (the measured `N^{-3/2}` at the seat σ=1/4). Given the
three pickoffs, `blockRes∞ = block∞` and `cardinalBlockRes_rate`
delivers the bound to the CLOSED block — the `hlim`/`hrate` measured
content in its final form, conditional on the three scalars. -/
theorem cardinalBlockRes_rateClosed (s : ℂ) (hσ : 0 < s.re)
    (hbulk : (1 - cardinalFamily.Blim s).det ≠ 0)
    (h01 : (cardinalFamily.readLim.blockRes s) 0 1 = -(2 * s)⁻¹)
    (h10 : (cardinalFamily.readLim.blockRes s) 1 0 = 1)
    (h11 : (cardinalFamily.readLim.blockRes s) 1 1 = 1 + s⁻¹) :
    ∃ C : ℝ, ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖((cardinalFamily.read N).blockRes s -
        cardinalFamily.readLim.block s) i j‖ ≤
        C * (N : ℝ) ^ (-(2 * s.re + 1)) := by
  obtain ⟨C, hC⟩ := cardinalBlockRes_rate s hσ hbulk
  refine ⟨C, ?_⟩
  filter_upwards [hC] with N hN i j
  rw [cardinalBlockRes_eq_block s h01 h10 h11] at hN
  exact hN i j

section BlimDesert

open Matrix
open scoped BigOperators

/-- A uniform quadratic bound on the defect rows — `bulkR_bound2`
gives the eventual bound; the finitely many small `n` are absorbed
into the constant. -/
theorem bulkR_norm_le_sq (i j : Fin (cardinalM + 1)) :
    ∃ C : ℝ, 0 ≤ C ∧ ∀ n : ℕ,
      ‖bulkR i (n + 1) j‖ ≤
        C * (((n : ℝ) + 1)⁻¹ * ((n : ℝ) + 1)⁻¹) := by
  obtain ⟨M, hM0, hM⟩ := bulkR_bound2 i j
  obtain ⟨m0, hm0⟩ := eventually_atTop.mp hM
  classical
  refine ⟨max M (∑ n ∈ Finset.range (m0 + 1),
      ‖bulkR i (n + 1) j‖ * ((n : ℝ) + 1) ^ 2),
    le_max_of_le_left hM0, fun n ↦ ?_⟩
  rcases lt_or_ge n (m0 + 1) with hn | hn
  · have hn0 : (0 : ℝ) < ((n : ℝ) + 1) ^ 2 := by positivity
    have hle : ‖bulkR i (n + 1) j‖ * ((n : ℝ) + 1) ^ 2
        ≤ ∑ k ∈ Finset.range (m0 + 1),
          ‖bulkR i (k + 1) j‖ * ((k : ℝ) + 1) ^ 2 :=
      Finset.single_le_sum (f := fun k ↦
          ‖bulkR i (k + 1) j‖ * ((k : ℝ) + 1) ^ 2)
        (fun k _ ↦ by positivity) (Finset.mem_range.mpr hn)
    have hrw : ((n : ℝ) + 1)⁻¹ * ((n : ℝ) + 1)⁻¹ =
        (((n : ℝ) + 1) ^ 2)⁻¹ := by rw [sq, mul_inv]
    rw [hrw, ← div_eq_mul_inv, le_div_iff₀ hn0]
    exact le_trans hle (le_max_right _ _)
  · have hm := hm0 n (le_trans (Nat.le_add_right m0 1) hn)
    exact le_trans hm
      (mul_le_mul_of_nonneg_right (le_max_left _ _) (by positivity))

/-- **`Blim·1⃗ = 0`** — the per-summand row-sum `Σⱼ bulkR = 0` passes
through the tsum: the infinite-orbit bulk annihilates constants at
every `s` with `σ > 0`. -/
theorem cardinalBlim_mulVec_one (s : ℂ) (hσ : 0 < s.re)
    (hden : ∀ i (n : ℕ), 1 ≤ n → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    cardinalBlim s *ᵥ 1 = 0 := by
  funext i
  change (∑ j, (cardinalBlim s) i j *
    (1 : Fin (cardinalM + 1) → ℂ) j) = 0
  simp only [Pi.one_apply, mul_one, cardinalBlim, Matrix.of_apply]
  have hs : ∀ j ∈ (Finset.univ : Finset (Fin (cardinalM + 1))),
      Summable fun n : ℕ ↦
      ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
        bulkR i (n + 1) j := fun j _ ↦ cardinalB_summable s hσ i j
  have key : (∑ j, ∑' n : ℕ,
      ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
        bulkR i (n + 1) j)
      = ∑' n : ℕ, ∑ j,
        ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
          bulkR i (n + 1) j :=
    (Summable.tsum_finsetSum (s := Finset.univ) hs).symm
  rw [key]
  have hz : (fun n : ℕ ↦ ∑ j,
      ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
        bulkR i (n + 1) j) = fun _ ↦ (0 : ℂ) := by
    funext n
    rw [← Finset.mul_sum,
      bulkR_sum i (n + 1)
        (fun j ↦ hden i (n + 1) (Nat.le_add_left 1 n) j), mul_zero]
  rw [hz]
  exact tsum_zero

/-- `1 − Blim` fixes the constant vector. -/
theorem one_sub_Blim_mulVec_one (s : ℂ) (hσ : 0 < s.re)
    (hden : ∀ i (n : ℕ), 1 ≤ n → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    (1 - cardinalBlim s) *ᵥ (1 : Fin (cardinalM + 1) → ℂ) = 1 := by
  rw [Matrix.sub_mulVec, Matrix.one_mulVec,
    cardinalBlim_mulVec_one s hσ hden, sub_zero]

/-- **The limit resolvent fixes 1⃗ at the pole** — `Slim(½)·1⃗ = 1⃗`,
given the limit invertibility `IsUnit (1−Blim(½))` (the `hInv` species:
a pointwise nonvanishing, certified at N = 4000 + tail bound). -/
theorem resolvent_one_lim
    (hInv : IsUnit (1 - cardinalBlim (1 / 2)))
    (hden : ∀ i (n : ℕ), 1 ≤ n → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    (1 - cardinalBlim (1 / 2))⁻¹ *ᵥ
      (1 : Fin (cardinalM + 1) → ℂ) = 1 := by
  have hσ : (0 : ℝ) < (1 / 2 : ℂ).re := by norm_num
  have h1 : (1 - cardinalBlim (1 / 2)) *ᵥ
      (1 : Fin (cardinalM + 1) → ℂ) = 1 :=
    one_sub_Blim_mulVec_one _ hσ hden
  calc (1 - cardinalBlim (1 / 2))⁻¹ *ᵥ
      (1 : Fin (cardinalM + 1) → ℂ)
      = (1 - cardinalBlim (1 / 2))⁻¹ *ᵥ
          ((1 - cardinalBlim (1 / 2)) *ᵥ 1) := by rw [h1]
    _ = ((1 - cardinalBlim (1 / 2))⁻¹ *
          (1 - cardinalBlim (1 / 2))) *ᵥ 1 :=
        Matrix.mulVec_mulVec _ _ _
    _ = 1 := by
        rw [Matrix.nonsing_inv_mul (A := 1 - cardinalBlim (1 / 2))
            ((Matrix.isUnit_iff_isUnit_det _).mp hInv),
          Matrix.one_mulVec]

/-- Each `Blim` entry is continuous on `σ ≥ 1/4` —
`continuousOn_tsum` with the dominator `C·(n+1)^{-5/2}` from
`bulkR_norm_le_sq` (the order-2 defect makes the limit-operator
continuity a theorem). -/
theorem cardinalBlim_entry_continuousOn (i j : Fin (cardinalM + 1)) :
    ContinuousOn (fun s : ℂ ↦ (cardinalBlim s) i j)
      {s : ℂ | (1 / 4 : ℝ) ≤ s.re} := by
  obtain ⟨C, hC0, hC⟩ := bulkR_norm_le_sq i j
  change ContinuousOn (fun s : ℂ ↦ ∑' n : ℕ,
    ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
      bulkR i (n + 1) j) _
  have hsum : Summable fun n : ℕ ↦
      C * ((n : ℝ) + 1) ^ (-(5 : ℝ) / 2) := by
    have h1 : Summable fun n : ℕ ↦ ((n : ℝ) + 1) ^ (-(5 : ℝ) / 2) := by
      have h2 := (summable_nat_add_iff
        (f := fun n : ℕ ↦ (n : ℝ) ^ (-(5 : ℝ) / 2)) 1).mpr
        (Real.summable_nat_rpow.mpr (by norm_num :
          -(5 : ℝ) / 2 < -1))
      simp only [Nat.cast_add, Nat.cast_one] at h2
      exact h2
    exact h1.mul_left C
  refine continuousOn_tsum (fun n ↦ ?_) hsum (fun n s hsσ ↦ ?_)
  · have hc : ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ≠ 0 := by
      have : (0 : ℝ) < node i + ((n : ℝ) + 1) :=
        add_pos_of_nonneg_of_pos (node_nonneg i) (by positivity)
      exact_mod_cast this.ne'
    exact (Continuous.mul
      (continuous_iff_continuousAt.mpr fun s ↦
        (continuousAt_const.mul continuousAt_id).const_cpow (Or.inl hc))
      continuous_const).continuousOn
  · change ‖((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
        bulkR i (n + 1) j‖ ≤ C * ((n : ℝ) + 1) ^ (-(5 : ℝ) / 2)
    have hx0 : (0 : ℝ) < node i + ((n : ℝ) + 1) :=
      add_pos_of_nonneg_of_pos (node_nonneg i) (by positivity)
    have hxn : (n : ℝ) + 1 ≤ node i + ((n : ℝ) + 1) := by
      have := node_nonneg i
      linarith
    have hx1 : (1 : ℝ) ≤ (n : ℝ) + 1 := by
      have : (0 : ℝ) ≤ (n : ℝ) := Nat.cast_nonneg n
      linarith
    rw [norm_mul]
    have hw : ‖((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s)‖
        ≤ ((n : ℝ) + 1) ^ (-(1 : ℝ) / 2) := by
      rw [Complex.norm_cpow_eq_rpow_re_of_pos hx0]
      have hre : (-2 * s).re = -2 * s.re := by simp [neg_mul]
      have hsσ' : (1 / 4 : ℝ) ≤ s.re := hsσ
      have hσ : (-2 * s).re ≤ -(1 : ℝ) / 2 := by
        rw [hre]
        have h24 : (1 : ℝ) / 2 ≤ 2 * s.re := by linarith
        linarith
      calc (node i + ((n : ℝ) + 1)) ^ (-2 * s).re
          ≤ (node i + ((n : ℝ) + 1)) ^ (-(1 : ℝ) / 2) :=
          Real.rpow_le_rpow_of_exponent_le
            (le_trans hx1 hxn) hσ
        _ ≤ ((n : ℝ) + 1) ^ (-(1 : ℝ) / 2) :=
          Real.rpow_le_rpow_of_nonpos
            (by positivity : (0 : ℝ) < (n : ℝ) + 1) hxn (by norm_num)
    calc ‖((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s)‖ *
          ‖bulkR i (n + 1) j‖
        ≤ ((n : ℝ) + 1) ^ (-(1 : ℝ) / 2) *
            (C * (((n : ℝ) + 1)⁻¹ * ((n : ℝ) + 1)⁻¹)) :=
        mul_le_mul hw (hC n) (norm_nonneg _)
          (Real.rpow_nonneg (by positivity) _)
      _ = C * (((n : ℝ) + 1) ^ (-(1 : ℝ) / 2) *
            ((n : ℝ) + 1) ^ (-2 : ℝ)) := by
        have h2 : ((n : ℝ) + 1) ^ (-2 : ℝ) =
            ((n : ℝ) + 1)⁻¹ * ((n : ℝ) + 1)⁻¹ := by
          rw [Real.rpow_neg (by positivity : (0 : ℝ) ≤ (n : ℝ) + 1)]
          rw [Real.rpow_two, sq, mul_inv]
        rw [← h2]
        ring
      _ = C * ((n : ℝ) + 1) ^ (-(5 : ℝ) / 2) := by
        rw [← Real.rpow_add (by positivity : (0:ℝ) < (n : ℝ) + 1)]
        norm_num

/-- `Blim` is continuous at `½` — the limit operator is continuous at
the pole seat (no `N → ∞` interchange needed). -/
theorem cardinalBlim_continuousAt :
    ContinuousAt cardinalBlim (1 / 2 : ℂ) := by
  have hmem : {s : ℂ | (1 / 4 : ℝ) ≤ s.re} ∈ 𝓝 (1 / 2 : ℂ) := by
    apply Filter.mem_of_superset
      ((isOpen_lt continuous_const Complex.continuous_re).mem_nhds
        (show (1 / 4 : ℝ) < (1 / 2 : ℂ).re by norm_num))
    exact fun x (h : (1 / 4 : ℝ) < x.re) ↦
      (le_of_lt h : x ∈ {s : ℂ | (1 / 4 : ℝ) ≤ s.re})
  refine tendsto_pi_nhds.mpr fun i ↦ tendsto_pi_nhds.mpr fun j ↦ ?_
  exact (cardinalBlim_entry_continuousOn i j).continuousAt hmem

/-- The limit resolvent `Slim s = (1−Blim s)⁻¹` is continuous at `½`
given the limit invertibility. -/
theorem resolvent_continuousAt_lim
    (hInv : IsUnit (1 - cardinalBlim (1 / 2))) :
    ContinuousAt (fun s => (1 - cardinalBlim s)⁻¹) (1 / 2) := by
  have hB : ContinuousAt (fun s : ℂ => 1 - cardinalBlim s) (1 / 2) :=
    continuousAt_const.sub cardinalBlim_continuousAt
  have hdet : (1 - cardinalBlim (1 / 2)).det ≠ 0 :=
    IsUnit.ne_zero ((Matrix.isUnit_iff_isUnit_det _).mp hInv)
  have hinv : ContinuousAt Ring.inverse
      (1 - cardinalBlim (1 / 2)).det := by
    rw [Ring.inverse_eq_inv']
    exact continuousAt_inv₀ hdet
  have hg : ContinuousAt (fun A : Matrix (Fin (cardinalM + 1))
      (Fin (cardinalM + 1)) ℂ => A⁻¹) (1 - cardinalBlim (1 / 2)) :=
    continuousAt_matrix_inv _ hinv
  exact ContinuousAt.comp (f := fun s : ℂ => 1 - cardinalBlim s)
    (x := (1/2 : ℂ)) hg hB

/-- **The desert at the limit read, discharged modulo `hInv_lim`** —
`(s−½)·M₁₁^lim → ½` on `cardinalFamily.readLim`. The residue mechanism
is identical to the finite-`N` theorem; the hypothesis `hInv_lim` is
the `hInv` species at `N = ∞` — `isUnit_one_sub_of_norm_lt_one` +
`cardinalB_tail` reduce it to the certified `det(1−B(½)) ≠ 0` once the
tail bound's constant is computed. -/
theorem desert_residue_of_inv_lim
    (hInv : IsUnit (1 - cardinalBlim (1 / 2)))
    (hden : ∀ i (n : ℕ), 1 ≤ n → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    Tendsto (fun s : ℂ =>
        (s - 1 / 2) * cardinalFamily.readLim.M11 s)
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 / 2)) := by
  have hS1 := resolvent_one_lim hInv hden
  have hScont : Tendsto (fun s : ℂ => (1 - cardinalBlim s)⁻¹)
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 - cardinalBlim (1 / 2))⁻¹) :=
    ((resolvent_continuousAt_lim hInv).tendsto).mono_left
      nhdsWithin_le_nhds
  have ha : Tendsto (fun s : ℂ =>
      (s - 1 / 2) • (cardinalA s : Fin (cardinalM + 1) → ℂ))
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 ((1 / 2 : ℂ) • 1)) := by
    apply tendsto_pi_nhds.mpr
    intro i
    simp only [Pi.smul_apply, Pi.one_apply, smul_eq_mul, mul_one]
    exact cardinalA_residue i
  have hpair : Tendsto (fun s : ℂ => ((1 - cardinalBlim s)⁻¹,
      (s - 1 / 2) • cardinalA s)) (𝓝[≠] (1 / 2 : ℂ))
      (𝓝 ((1 - cardinalBlim (1 / 2))⁻¹, (1 / 2 : ℂ) • 1)) := by
    rw [nhds_prod_eq]
    exact hScont.prodMk ha
  have hcont : Continuous (fun p : Matrix (Fin (cardinalM + 1))
        (Fin (cardinalM + 1)) ℂ × (Fin (cardinalM + 1) → ℂ) =>
        p.1 *ᵥ p.2) :=
    Continuous.matrix_mulVec continuous_fst continuous_snd
  have hmain : Tendsto (fun s : ℂ =>
      (1 - cardinalBlim s)⁻¹ *ᵥ ((s - 1 / 2) • cardinalA s))
      (𝓝[≠] (1 / 2 : ℂ))
      (𝓝 ((1 - cardinalBlim (1 / 2))⁻¹ *ᵥ ((1 / 2 : ℂ) • 1))) :=
    (hcont.tendsto _).comp hpair
  have hM : ∀ s : ℂ, cardinalFamily.readLim.M11 s =
      ((1 - cardinalBlim s)⁻¹ *ᵥ cardinalA s) 0 := fun _ => rfl
  have hcongr : (fun s : ℂ =>
      (s - 1 / 2) * cardinalFamily.readLim.M11 s)
      = fun s => ((1 - cardinalBlim s)⁻¹ *ᵥ
        ((s - 1 / 2) • cardinalA s)) 0 := by
    funext s
    rw [hM s, Matrix.mulVec_smul, Pi.smul_apply, smul_eq_mul]
  rw [hcongr]
  have hlim : ((1 - cardinalBlim (1 / 2))⁻¹ *ᵥ
      ((1 / 2 : ℂ) • (1 : Fin (cardinalM + 1) → ℂ))) 0 = 1 / 2 := by
    rw [Matrix.mulVec_smul, hS1, Pi.smul_apply, Pi.one_apply,
      smul_eq_mul, mul_one]
  have h0 := (tendsto_pi_nhds.mp hmain) 0
  rw [congrArg nhds hlim] at h0
  exact h0

end BlimDesert


/-- **`hden` discharged on the limit read** — every orbit denominator
is nonzero for all `n ≥ 1`: `i = 0` by Niven (`orbit_eval_ne_node_zero`),
`i ≠ 0` by the Galois trace argument (`orbit_eval_ne_node`). Same
clauses as `orbit_den_all`, kept at unbounded `n` for `Blim`. -/
theorem blim_den_all (i : Fin (cardinalM + 1)) (n : ℕ) (hn : 1 ≤ n)
    (j : Fin (cardinalM + 1)) :
    ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ) := by
  by_cases hi : i = 0
  · subst hi
    exact orbit_eval_ne_node_zero hn j
  · exact orbit_eval_ne_node hi hn j

/-- **The limit-read contract, `hden` and `hdesert` BOTH discharged** —
measured inputs are now exactly `hbulk`, `hpick`, `hzero`, `hInvlim`
(the `det(1−Blim(½)) ≠ 0` species — certifiable by the CERT-RESIDUAL
method + `cardinalB_tail`). -/
theorem cardinalObligationsJ
    (hbulk : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      (1 - cardinalFamily.Blim s).det ≠ 0)
    (hpick : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      (cardinalFamily.readLim.blockRes s) 0 1 = -(2 * s)⁻¹ ∧
      (cardinalFamily.readLim.blockRes s) 1 0 = 1 ∧
      (cardinalFamily.readLim.blockRes s) 1 1 = 1 + s⁻¹)
    (hzero : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      ((1 - cardinalFamily.readLim.L s).det = 0 ↔
        riemannZeta (2 * s) = 0))
    (hInvlim : IsUnit (1 - cardinalBlim (1 / 2))) :
    DevinoidObligations cardinalFamily.readLim where
  bulk_ne_zero := hbulk
  block_closed := fun s h0 h1 ↦
    cardinalBlockRes_eq_block s
      (hpick s h0 h1).1 (hpick s h0 h1).2.1 (hpick s h0 h1).2.2
  spectral_zeros := hzero
  desert := desert_residue_of_inv_lim hInvlim blim_den_all


/-- **The limit-read contract at maximal granularity** — `hlim`
decomposed into the three scalar pickoffs `e0ᵀSb = −1/(2s)`,
`d0ᵀSa = 1`, `d0ᵀSb = 1+1/s` at the limit read. `block_closed`
is discharged BY the pickoffs alone (`blockRes∞ = block∞` —
`cardinalBlockRes_eq_block`); no convergence argument needed.
Measured inputs: `hbulk`, `hpick`, `hzero`, `hdesert`. -/
theorem cardinalObligationsI
    (hbulk : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      (1 - cardinalFamily.Blim s).det ≠ 0)
    (hpick : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      (cardinalFamily.readLim.blockRes s) 0 1 = -(2 * s)⁻¹ ∧
      (cardinalFamily.readLim.blockRes s) 1 0 = 1 ∧
      (cardinalFamily.readLim.blockRes s) 1 1 = 1 + s⁻¹)
    (hzero : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      ((1 - cardinalFamily.readLim.L s).det = 0 ↔
        riemannZeta (2 * s) = 0))
    (hInvlim : IsUnit (1 - cardinalBlim (1 / 2)))
    (hdenI : ∀ i (n : ℕ), 1 ≤ n → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    DevinoidObligations cardinalFamily.readLim where
  bulk_ne_zero := hbulk
  block_closed := fun s h0 h1 ↦
    cardinalBlockRes_eq_block s
      (hpick s h0 h1).1 (hpick s h0 h1).2.1 (hpick s h0 h1).2.2
  spectral_zeros := hzero
  desert := desert_residue_of_inv_lim hInvlim hdenI

/-- **The limit-read contract with `hsum` DISCHARGED** — the orbit-defect
tail's summability is now `cardinalB_summable`, a theorem. The remaining
measured inputs: `hbulk`, `hrate`, `hzero`, `hdesert`. -/
theorem cardinalObligationsG
    (hbulk : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      (1 - cardinalFamily.Blim s).det ≠ 0)
    (hrate : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 → ∃ C : ℝ,
      ∀ᶠ N : ℕ in atTop, ∀ i j,
        ‖((cardinalFamily.read N).blockRes s -
          cardinalFamily.readLim.block s) i j‖ ≤
          C * (N : ℝ) ^ (-(3 / 2 : ℝ)))
    (hzero : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      ((1 - cardinalFamily.readLim.L s).det = 0 ↔
        riemannZeta (2 * s) = 0))
    (hdesert : Tendsto (fun s ↦
        (s - 1 / 2) * cardinalFamily.readLim.M11 s)
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 / 2 : ℂ))) :
    DevinoidObligations cardinalFamily.readLim :=
  cardinalObligationsF
    (fun s h0 _h1 i j ↦ cardinalB_summable s h0 i j)
    hbulk hrate hzero hdesert

/-- **The honest `hrate`**: the measured content was never a rate —
`block_closed` needs only that the truncations converge TO THE CLOSED
BLOCK (`hlim`), and the `N^{-3/2}` form is now explained (`2σ+1 = 3/2`
at the seat, `tailD_bound2`) rather than hypothesized. Note `hrate`'s
stated `N^{-3/2}` bound is false for `σ < 1/4` — the true entrywise
rate is `N^{-(2σ+1)}`. `hlim` is the falsifiable finite-N content:
`blockRes_N → block∞`. -/
theorem cardinalObligationsH
    (hbulk : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      (1 - cardinalFamily.Blim s).det ≠ 0)
    (hlim : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      Tendsto (fun N ↦ (cardinalFamily.read N).blockRes s) atTop
        (𝓝 (cardinalFamily.readLim.block s)))
    (hzero : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      ((1 - cardinalFamily.readLim.L s).det = 0 ↔
        riemannZeta (2 * s) = 0))
    (hdesert : Tendsto (fun s ↦
        (s - 1 / 2) * cardinalFamily.readLim.M11 s)
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 / 2 : ℂ))) :
    DevinoidObligations cardinalFamily.readLim where
  bulk_ne_zero := hbulk
  block_closed := fun s h0 h1 => by
    have hunit : IsUnit (1 - cardinalFamily.Blim s) :=
      (Matrix.isUnit_iff_isUnit_det _).mpr
        (isUnit_iff_ne_zero.mpr (hbulk s h0 h1))
    have hconv := cardinalFamily.blockRes_tendsto s
      (cardinalB_tendsto s (cardinalB_summable s h0))
      tendsto_const_nhds tendsto_const_nhds hunit
    exact tendsto_nhds_unique hconv (hlim s h0 h1)
  spectral_zeros := hzero
  desert := hdesert

end DevinoidCriterion

