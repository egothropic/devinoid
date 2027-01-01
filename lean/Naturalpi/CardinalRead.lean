import Mathlib
import Naturalpi.DevinoidCriterion

/-!
CARDINAL READ — the instrument instantiated.

`DevinoidRead` specialized to the corpus's actual 61-node Chebyshev
collocation (THE-CARDINAL-ZETA): the nodes `z₀ = 0`,
`z_{k+1} = (1 + cos(π(k+½)/60))/2`; the barycentric weights
`cw_j = 1/∏_{k≠j}(z_j − z_k)`; the differentiation matrix
`D_ij = (cw_j/cw_i)/(z_i − z_j)` off-diagonal, `D_ii = −Σ_{j≠i} D_ij`;
the pickoffs `e0 = δ₀` (value at z = 0) and `d0 = D₀·` (derivative);
the bulk `B[i,j] = Σ_{n≤N}(z_i+n)^{−2s}·R_i[n,j]` over the orbit
truncation `ns_ = 1..4000`, with `R` the interpolation defect
`c_j(y) − e0_j − y·d0_j` at `y = 1/(z_i+n)`; and the Hurwitz boundary
columns `a_i = ζ(2s, z_i+1)`, `b_i = ζ(2s+1, z_i+1)` — the instrument's
`Lmat` row `w@R + a_i·e0 + b_i·d0` is literally `B + U·Vᵀ`.

Because `e0 = δ₀`, `blockRes_00` specializes: the resolvent block's
(0,0) entry IS `M₁₁` on the actual object.
-/




namespace DevinoidCriterion

open Matrix Filter Topology

/-- The node count — 60 interior Chebyshev nodes + the boundary
node `z = 0`. -/
def cardinalM : ℕ := 60

/-- The nodes — boundary first: `z₀ = 0`,
`z_{k+1} = (1 + cos(π(k+½)/60))/2`. -/
noncomputable def node (j : Fin (cardinalM + 1)) : ℝ :=
  if j = 0 then 0
  else (1 + Real.cos (Real.pi * ((j : ℝ) - 0.5) / cardinalM)) / 2

/-- Barycentric weights `cw_j = 1/∏_{k≠j}(z_j − z_k)`. -/
noncomputable def cw (j : Fin (cardinalM + 1)) : ℝ :=
  (∏ k ∈ Finset.univ.erase j, (node j - node k))⁻¹

/-- The differentiation matrix — `D_ij = (cw_j/cw_i)/(z_i − z_j)`
off-diagonal, `D_ii = −Σ_{j≠i} D_ij`, exactly as the instrument
builds it. -/
noncomputable def diffMat :
    Matrix (Fin (cardinalM + 1)) (Fin (cardinalM + 1)) ℂ :=
  Matrix.of fun i j ↦
    if i = j then
      -∑ k ∈ Finset.univ.erase i,
        ((cw k / cw i : ℝ) / (node i - node k) : ℂ)
    else ((cw j / cw i : ℝ) / (node i - node j) : ℂ)

/-- `γ₀` — the value pickoff at `z = 0`. -/
def cardinalE0 : Fin (cardinalM + 1) → ℂ := Pi.single 0 1

/-- `γ₁` — the derivative pickoff at `z = 0` (row 0 of the
differentiation matrix). -/
noncomputable def cardinalD0 : Fin (cardinalM + 1) → ℂ :=
  fun j ↦ diffMat 0 j

/-- Barycentric evaluation functional at `y` — the coefficient
`c_j(y)` with `φ(y) ≈ Σ_j c_j(y)·φ(z_j)`. -/
noncomputable def interpCoef (y : ℂ) (j : Fin (cardinalM + 1)) : ℂ :=
  ((cw j : ℂ) / (y - node j)) / ∑ k, ((cw k : ℂ) / (y - node k))

/-- Orbit truncation — the instrument's `ns_ = 1..4000`. -/
def orbitN : ℕ := 4000

/-- The interpolation defect `R_i[n,j] = c_j(y) − e0_j − y·d0_j`
at the orbit point `y = 1/(z_i + n)`. -/
noncomputable def bulkR (i : Fin (cardinalM + 1)) (n : ℕ)
    (j : Fin (cardinalM + 1)) : ℂ :=
  let y : ℂ := ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹
  interpCoef y j - cardinalE0 j - y * cardinalD0 j

/-- The bulk transfer family — `B[i,j] = Σ_{n=1}^{N}
(z_i+n)^{−2s}·R_i[n,j]` (the `w @ R` rows of `Lmat`). -/
noncomputable def cardinalB (s : ℂ) :
    Matrix (Fin (cardinalM + 1)) (Fin (cardinalM + 1)) ℂ :=
  Matrix.of fun i j ↦
    ∑ n ∈ Finset.Icc 1 orbitN,
      ((node i + (n : ℝ) : ℝ) : ℂ) ^ (-2 * s) * bulkR i n j

/-- The value channel — `a_i = ζ(2s, z_i + 1)`. -/
noncomputable def cardinalA (s : ℂ) (i : Fin (cardinalM + 1)) : ℂ :=
  HurwitzZeta.hurwitzZeta ((node i + 1 : ℝ) : UnitAddCircle) (2 * s)

/-- The derivative channel — `b_i = ζ(2s+1, z_i + 1)`. -/
noncomputable def cardinalCol (s : ℂ) (i : Fin (cardinalM + 1)) : ℂ :=
  HurwitzZeta.hurwitzZeta ((node i + 1 : ℝ) : UnitAddCircle)
    (2 * s + 1)

/-- **The instrument's read object** — the corpus's own 61-node
approximant as a `DevinoidRead`. `L = cardinalB + U·Vᵀ` reproduces
`Lmat` exactly: the boundary row `a_i·e0 + b_i·d0` is `K`. -/
noncomputable def cardinalRead : DevinoidRead where
  n := cardinalM
  B := cardinalB
  a := cardinalA
  b := cardinalCol
  e0 := cardinalE0
  d0 := cardinalD0

/-- `e0 = δ₀` — the instrument's pickoff literally. -/
theorem cardinalRead_e0 : cardinalRead.e0 = Pi.single 0 1 := rfl

/-! ### The truncation family — `N` explicit

`cardinalB` is the `N = orbitN` member of a truncation family; the
`block_closed` content is the *rate* at which `blockRes_N` pays off the
closed block (BLOCK-CLOSED). `cardinalBlim` is the full orbit sum —
the continuum object `blockRes` converges to. -/

/-- The `N`-truncated bulk — `∑_{n=1}^{N}` of the orbit-defect terms. -/
noncomputable def cardinalBN (N : ℕ) (s : ℂ) :
    Matrix (Fin (cardinalM + 1)) (Fin (cardinalM + 1)) ℂ :=
  Matrix.of fun i j ↦
    ∑ n ∈ Finset.Icc 1 N,
      ((node i + (n : ℝ) : ℝ) : ℂ) ^ (-2 * s) * bulkR i n j

/-- `cardinalB = cardinalBN orbitN` — the current object is the
`N = 4000` member of the family. -/
theorem cardinalB_eq : cardinalB = cardinalBN orbitN := rfl

/-- The full orbit sum — the continuum bulk. `Summable` is the
hypothesis that makes `B_N → B∞` (`cardinalB_tendsto`). -/
noncomputable def cardinalBlim (s : ℂ) :
    Matrix (Fin (cardinalM + 1)) (Fin (cardinalM + 1)) ℂ :=
  Matrix.of fun i j ↦
    ∑' n : ℕ, ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
      bulkR i (n + 1) j

/-- **The instrument's truncation family** — `B_N` the truncated bulk,
`a`/`b` the `N`-exact Hurwitz columns (the ζ columns are already
continuum objects — no truncation), `e0`/`d0` fixed. -/
noncomputable def cardinalFamily : DevinoidFamily where
  n := cardinalM
  B := cardinalBN
  a := fun _ ↦ cardinalA
  b := fun _ ↦ cardinalCol
  e0 := cardinalE0
  d0 := cardinalD0
  Blim := cardinalBlim
  alim := cardinalA
  blim := cardinalCol

/-- `cardinalRead = cardinalFamily.read orbitN` — the `N = 4000` read
is the instrument's approximant of `readLim`. -/
theorem cardinalRead_eq : cardinalRead = cardinalFamily.read orbitN :=
  rfl

/-- `B_N → B∞` — partial sums of a summable orbit-defect series
converge entrywise to the `tsum`. The `∑_{n=1}^{N}` partial sums
reindex to `∑_{k=0}^{N-1}` shifted by one; `Summable` is per-entry. -/
theorem cardinalB_tendsto (s : ℂ)
    (hsum : ∀ i j, Summable fun n : ℕ ↦
      ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
        bulkR i (n + 1) j) :
    Tendsto (fun N : ℕ ↦ cardinalFamily.B N s) atTop
      (𝓝 (cardinalFamily.Blim s)) := by
  refine tendsto_pi_nhds.mpr fun i ↦ ?_
  refine tendsto_pi_nhds.mpr fun j ↦ ?_
  show Tendsto (fun N : ℕ ↦ ∑ n ∈ Finset.Icc 1 N,
      ((node i + (n : ℝ) : ℝ) : ℂ) ^ (-2 * s) * bulkR i n j) atTop
    (𝓝 (∑' n : ℕ, ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
      bulkR i (n + 1) j))
  have hsh : ∀ N : ℕ, ∑ n ∈ Finset.Icc 1 N,
      ((node i + (n : ℝ) : ℝ) : ℂ) ^ (-2 * s) * bulkR i n j =
      ∑ k ∈ Finset.range N,
        ((node i + ((k : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
          bulkR i (k + 1) j := by
    intro N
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
        ring
      rw [h2, h1]
  apply Tendsto.congr'
    (Eventually.of_forall (fun N ↦ (hsh N).symm))
  exact (hsum i j).hasSum.tendsto_sum_nat

/-- **The contract on the limit read — `block_closed` DERIVED, not
hypothesized.** The measured inputs: `hsum` (entry-summability —
the orbit-defect tail converges), `hbulk` (limit bulk in-window
invertible), `hrate` (the `N^{-3/2}` block rate, measured),
`hzero` (spectral zeros at the continuum), `hdesert` (the §6 residue
at the limit). `block_closed` is now the theorem
`block_closed_of_rate` — the finite-rank version was false. -/
theorem cardinalObligationsF
    (hsum : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 → ∀ i j,
      Summable fun n : ℕ ↦
        ((node i + ((n : ℝ) + 1 : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
          bulkR i (n + 1) j)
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
    DevinoidObligations cardinalFamily.readLim where
  bulk_ne_zero := hbulk
  block_closed := fun s h0 h1 => by
    have hunit : IsUnit (1 - cardinalFamily.Blim s) :=
      (Matrix.isUnit_iff_isUnit_det _).mpr
        (isUnit_iff_ne_zero.mpr (hbulk s h0 h1))
    have hconv := cardinalFamily.blockRes_tendsto s
      (cardinalB_tendsto s (hsum s h0 h1))
      tendsto_const_nhds tendsto_const_nhds hunit
    exact cardinalFamily.block_closed_of_rate s hconv (hrate s h0 h1)
  spectral_zeros := hzero
  desert := hdesert

/-- **The (0,0) identification on the actual object** — the
resolvent block's (0,0) entry IS `M₁₁` for the corpus's own
collocated family. Inherited from `blockRes_00`. -/
theorem cardinal_blockRes_00 (s : ℂ) :
    (cardinalRead.blockRes s) 0 0 = cardinalRead.M11 s :=
  DevinoidRead.blockRes_00 cardinalRead s cardinalRead_e0

/-- **`a₀ = ζ(2s)` — the plain zeta sits in the boundary head**
(B-FACTOR): `node 0 = 0` gives `a₀ = ζ(2s, 0+1) = ζ(2s)`. The
spectral_zeros mechanism's first entry: at each seat `a₀` vanishes
because `ζ(2s)` does. -/
theorem cardinalA_zero (s : ℂ) :
    cardinalA s 0 = riemannZeta (2 * s) := by
  unfold cardinalA
  have hnode : node (0 : Fin (cardinalM + 1)) = 0 := by
    unfold node; simp
  rw [hnode]
  have hcoerce : (((0 : ℝ) + 1 : ℝ) : UnitAddCircle) = 0 := by
    rw [zero_add]
    exact AddCircle.coe_period 1
  rw [hcoerce, HurwitzZeta.hurwitzZeta_zero]

/-- **`b₀ = ζ(2s+1)`** — the derivative channel's head is the shifted
zeta, same argument. -/
theorem cardinalCol_zero (s : ℂ) :
    cardinalCol s 0 = riemannZeta (2 * s + 1) := by
  unfold cardinalCol
  have hnode : node (0 : Fin (cardinalM + 1)) = 0 := by
    unfold node; simp
  rw [hnode]
  have hcoerce : (((0 : ℝ) + 1 : ℝ) : UnitAddCircle) = 0 := by
    rw [zero_add]
    exact AddCircle.coe_period 1
  rw [hcoerce, HurwitzZeta.hurwitzZeta_zero]

/-! ## The desert — `(s−½)·M₁₁ → ½`, finite-rank

The pole of `ζ(2s)` at `s = ½` passes through the resolvent
contraction: `a(s) ~ (½/(s−½))·1⃗` and `B(½)·1⃗ = 0`, so
`S(½)·1⃗ = 1⃗` and `(s−½)·M₁₁ → ½·e0·1⃗ = ½`. The kernel identity
`B·1⃗ = 0` is *definitional*: `Σⱼ R[n,j] = Σⱼcⱼ − Σⱼe0ⱼ − y·Σⱼd0ⱼ`
is `1 − 1 − 0` — barycentric partition of unity (the Lagrange
identity `Σⱼ cwⱼ·∏_{k≠j}(y−zₖ) = 1`) plus `D`'s rows summing to 0
by construction. The only inputs not discharged here: the pointwise
nonvanishings (`1/(zᵢ+n) ∉ nodes`, `det(I−B(½)) ≠ 0`) — the
instrument-certified facts of DESERT-RESIDUE.finding.md. -/

section Desert

open Polynomial Filter Topology

/-- The nodes are nonnegative: `(1+cos θ)/2 ≥ 0`. -/
theorem node_nonneg (j : Fin (cardinalM + 1)) : 0 ≤ node j := by
  unfold node
  split
  · exact le_rfl
  · have := Real.neg_one_le_cos (Real.pi * ((j : ℝ) - 0.5) / cardinalM)
    linarith

private theorem angle_pos (j : Fin (cardinalM + 1)) (hj : j ≠ 0) :
    0 < Real.pi * ((j : ℝ) - 0.5) / cardinalM := by
  have hv : (j : ℕ) ≠ 0 := fun h => hj (Fin.ext h)
  have hj1 : (1 : ℝ) ≤ (j : ℝ) := by
    exact_mod_cast Nat.one_le_iff_ne_zero.mpr hv
  apply div_pos _ (by norm_num [cardinalM])
  exact mul_pos Real.pi_pos (by linarith)

private theorem angle_lt_pi (j : Fin (cardinalM + 1)) :
    Real.pi * ((j : ℝ) - 0.5) / cardinalM < Real.pi := by
  have h2 : (j : ℝ) ≤ cardinalM := by
    exact_mod_cast Fin.is_le j
  calc Real.pi * ((j : ℝ) - 0.5) / cardinalM
      < Real.pi * cardinalM / cardinalM := by
        apply div_lt_div_of_pos_right _ (by norm_num [cardinalM])
        apply mul_lt_mul_of_pos_left _ Real.pi_pos
        linarith
    _ = Real.pi := by field_simp [cardinalM]

/-- The angle map `j ↦ π(j−½)/60` lands in `Icc 0 π` for `1 ≤ j ≤ 60`. -/
private theorem angle_mem (j : Fin (cardinalM + 1)) (hj : j ≠ 0) :
    Real.pi * ((j : ℝ) - 0.5) / cardinalM ∈ Set.Icc 0 Real.pi :=
  ⟨(angle_pos j hj).le, (angle_lt_pi j).le⟩

/-- The interior nodes `zⱼ, j ≥ 1` are strictly positive —
`cos θ > −1` since `θ ∈ (0, π)`. -/
theorem node_pos_of_ne_zero {j : Fin (cardinalM + 1)} (hj : j ≠ 0) :
    0 < node j := by
  have hcos : -1 < Real.cos (Real.pi * ((j : ℝ) - 0.5) / cardinalM) := by
    have h := Real.strictAntiOn_cos (angle_mem j hj)
      (Set.mem_Icc.mpr ⟨Real.pi_pos.le, le_rfl⟩) (angle_lt_pi j)
    rwa [Real.cos_pi] at h
  unfold node
  rw [if_neg hj]
  linarith

/-- The nodes are injective — `cos` is strictly antitone on
`[0, π]` and the angles are distinct. -/
theorem node_injective : Function.Injective node := by
  intro j k hjk
  rcases eq_or_ne j 0 with rfl | hj
  · rcases eq_or_ne k 0 with rfl | hk
    · rfl
    · exfalso
      have h := node_pos_of_ne_zero hk
      rw [← hjk] at h
      simp [node] at h
  · rcases eq_or_ne k 0 with rfl | hk
    · exfalso
      have h := node_pos_of_ne_zero hj
      rw [hjk] at h
      simp [node] at h
    · have hcos : Real.cos (Real.pi * ((j : ℝ) - 0.5) / cardinalM)
          = Real.cos (Real.pi * ((k : ℝ) - 0.5) / cardinalM) := by
        have h := hjk
        unfold node at h
        rw [if_neg hj, if_neg hk] at h
        linarith
      have hang := Real.strictAntiOn_cos.injOn
        (angle_mem j hj) (angle_mem k hk) hcos
      have heq : (j : ℝ) = (k : ℝ) := by
        have hc : (cardinalM : ℝ) ≠ 0 := by unfold cardinalM; norm_num
        rw [div_eq_div_iff hc hc] at hang
        have h2 := mul_right_cancel₀ hc hang
        have h3 := mul_left_cancel₀ Real.pi_ne_zero h2
        linarith
      exact Fin.ext (by exact_mod_cast heq)

/-- `cw j ≠ 0` — the node-difference product is nonzero by
injectivity. -/
theorem cw_ne_zero (j : Fin (cardinalM + 1)) : (cw j : ℂ) ≠ 0 := by
  have h : (cw j : ℝ) ≠ 0 := by
    unfold cw
    apply inv_ne_zero
    apply Finset.prod_ne_zero_iff.mpr
    intro k hk
    rw [Finset.mem_erase] at hk
    exact sub_ne_zero.mpr (fun hh => hk.1 (node_injective hh).symm)
  exact_mod_cast h

/-- **The interior nodes are irrational** — `z_j =
(1 + cos(π(j−½)/60))/2` for `j ≥ 1`. The angle is `r·π` with
`r = (2j−1)/120 ∈ (0,1)` — a root-of-unity angle (the whole node
set sits on the lens's burn-locus, denominators all dividing 240),
and `2cos(r·π)` is an algebraic integer, so `cos` rational forces
`fract r ∈ {0, 1/3, 1/2, 2/3}` (mathlib's
`niven_fract_angle_div_pi_eq`) — every choice needs `2j−1` even. -/
theorem node_irrational {j : Fin (cardinalM + 1)} (hj : j ≠ 0) :
    Irrational (node j) := by
  have hj1 : 1 ≤ (j : ℕ) :=
    Nat.pos_of_ne_zero (fun h => hj (Fin.ext h))
  have hj60 : (j : ℕ) ≤ 60 := by
    have h := j.2; simp only [cardinalM] at h; omega
  rw [node, if_neg hj]
  rintro ⟨q, hq⟩
  set r : ℚ := ((j : ℚ) - 1 / 2) / 60 with hrdef
  have hθ : Real.pi * ((j : ℝ) - 0.5) / cardinalM
      = (r : ℝ) * Real.pi := by
    rw [hrdef]; simp only [cardinalM, Nat.cast_ofNat]
    push_cast; ring
  have hcos : ∃ c : ℚ, Real.cos ((r : ℝ) * Real.pi) = (c : ℝ) :=
    ⟨2 * q - 1, by rw [← hθ]; push_cast; linarith [hq]⟩
  have hfr := niven_fract_angle_div_pi_eq hcos
  have hr0 : 0 ≤ r := by
    rw [hrdef]
    have h1 : (1 : ℚ) ≤ (j : ℚ) := by exact_mod_cast hj1
    linarith
  have hr1 : r < 1 := by
    rw [hrdef]
    have h60 : (j : ℚ) ≤ 60 := by exact_mod_cast hj60
    linarith
  rw [Int.fract_eq_self.mpr ⟨hr0, hr1⟩] at hfr
  have hEq : (2 : ℚ) * (j : ℚ) - 1 = 120 * (r : ℚ) := by
    rw [hrdef]; push_cast; ring
  rcases hfr with h | h | h | h <;> rw [h] at hEq <;> norm_num at hEq
  · have hI : 2 * ((j : ℕ) : ℤ) - 1 = 0 := by exact_mod_cast hEq
    omega
  · have hI : 2 * ((j : ℕ) : ℤ) - 1 = 40 := by exact_mod_cast hEq
    omega
  · have hI : 2 * ((j : ℕ) : ℤ) - 1 = 60 := by exact_mod_cast hEq
    omega
  · have hI : 2 * ((j : ℕ) : ℤ) - 1 = 80 := by exact_mod_cast hEq
    omega

/-- **The `i = 0` column of `hDen`, proven** — the orbit points over
`z₀ = 0` are the rationals `1/n`; every interior node is irrational
(`node_irrational`), and `1/n > 0 = z₀`. -/
theorem orbit_eval_ne_node_zero {n : ℕ} (hn : 1 ≤ n)
    (j : Fin (cardinalM + 1)) :
    (((node 0 + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) := by
  have hn' : (0 : ℝ) < (n : ℝ) := Nat.cast_pos.mpr
    (Nat.pos_of_ne_zero (Nat.one_le_iff_ne_zero.mp hn))
  have hz0 : node 0 = 0 := by simp [node]
  rw [hz0, zero_add]
  by_cases hj : j = 0
  · rw [hj, hz0]
    exact inv_ne_zero (Complex.ofReal_ne_zero.mpr (ne_of_gt hn'))
  · intro hcon
    rw [← Complex.ofReal_inv, Complex.ofReal_inj] at hcon
    exact node_irrational hj ⟨(n : ℚ)⁻¹, by push_cast; exact hcon⟩

/-- **The Lagrange identity** — interpolating the constant `1` on
the 61 nodes returns `1`: `Σⱼ cwⱼ·∏_{k≠j}(y−zₖ) = 1`. Proven by
polynomial uniqueness: `P` has degree ≤ 60 and takes value `1` at
61 distinct nodes. -/
theorem lagrange_const (y : ℂ) :
    ∑ j, (cw j : ℂ) * ∏ k ∈ Finset.univ.erase j,
      (y - (node k : ℂ)) = 1 := by
  set P : Polynomial ℂ :=
    ∑ j : Fin (cardinalM + 1), Polynomial.C (cw j : ℂ) *
      ∏ k ∈ Finset.univ.erase j, (X - C (node k : ℂ)) with hP
  have hinj : Function.Injective
      (fun m : Fin (cardinalM + 1) => (node m : ℂ)) :=
    fun a b h => node_injective (Complex.ofReal_injective h)
  have hPdeg : P.natDegree ≤ cardinalM := by
    apply (Polynomial.natDegree_sum_le _ _).trans
    apply Finset.sup_le
    intro j _
    apply (Polynomial.natDegree_C_mul_le _ _).trans
    calc (∏ k ∈ Finset.univ.erase j, (X - C (node k : ℂ))).natDegree
        ≤ ∑ k ∈ Finset.univ.erase j, (X - C (node k : ℂ)).natDegree :=
          Polynomial.natDegree_prod_le _ _
      _ = cardinalM := by
          rw [Finset.sum_congr rfl
            (fun k _ => Polynomial.natDegree_X_sub_C (node k : ℂ)),
            Finset.sum_const, smul_eq_mul, mul_one,
            Finset.card_erase_of_mem (Finset.mem_univ j),
            Finset.card_univ, Fintype.card_fin, Nat.add_sub_cancel]
  have hPeval : ∀ m : Fin (cardinalM + 1), P.eval (node m : ℂ) = 1 := by
    intro m
    rw [hP, Polynomial.eval_finsetSum]
    have hsum : ∑ j : Fin (cardinalM + 1),
        (Polynomial.C (cw j : ℂ) *
          ∏ k ∈ Finset.univ.erase j, (X - C (node k : ℂ))).eval
            (node m : ℂ)
        = (Polynomial.C (cw m : ℂ) *
          ∏ k ∈ Finset.univ.erase m, (X - C (node k : ℂ))).eval
            (node m : ℂ) := by
      apply Finset.sum_eq_single m
      · intro j _ hjm
        rw [Polynomial.eval_mul, Polynomial.eval_prod,
          Finset.prod_eq_zero
            (Finset.mem_erase.mpr ⟨Ne.symm hjm, Finset.mem_univ _⟩)
            (by simp), mul_zero]
      · intro hm; exact absurd (Finset.mem_univ m) hm
    rw [hsum, Polynomial.eval_mul, Polynomial.eval_C,
      Polynomial.eval_prod]
    simp only [Polynomial.eval_sub, Polynomial.eval_X,
      Polynomial.eval_C]
    have hcm : ∏ k ∈ Finset.univ.erase m,
        ((node m : ℂ) - (node k : ℂ)) = (cw m : ℂ)⁻¹ := by
      simp [cw]
    rw [hcm, mul_inv_cancel₀ (cw_ne_zero m)]
  have hdeg : (P - 1).natDegree < 61 := by
    apply lt_of_le_of_lt (Polynomial.natDegree_sub_le _ _)
    rw [Polynomial.natDegree_one, max_eq_left (Nat.zero_le _)]
    exact lt_of_le_of_lt hPdeg (by unfold cardinalM; norm_num)
  have hzero : P - 1 = 0 :=
    Polynomial.eq_zero_of_natDegree_lt_card_of_eval_eq_zero (P - 1)
      hinj (fun m => by
        rw [Polynomial.eval_sub, hPeval m, Polynomial.eval_one,
          sub_self])
      (by
        have hcard : Fintype.card (Fin (cardinalM + 1)) = 61 := by
          have h60 : cardinalM = 60 := rfl
          rw [h60]
          exact Fintype.card_fin _
        rwa [hcard])
  have heval : P.eval y = 1 := by
    have : P = 1 := sub_eq_zero.mp hzero
    rw [this, Polynomial.eval_one]
  rw [hP, Polynomial.eval_finsetSum] at heval
  rw [← heval]
  apply Finset.sum_congr rfl
  intro j _
  rw [Polynomial.eval_mul, Polynomial.eval_C, Polynomial.eval_prod]
  have hprod : ∏ k ∈ Finset.univ.erase j, (y - (node k : ℂ))
      = ∏ k ∈ Finset.univ.erase j,
          Polynomial.eval y (X - C (node k : ℂ)) := by
    apply Finset.prod_congr rfl
    intro k _
    simp
  rw [hprod]

/-- **`Σⱼ cwⱼ·zⱼ·∏_{k≠j}(y−zₖ) = y`** — interpolating `x ↦ x`
on the 61 nodes returns `x`: the same uniqueness argument
(`P − X` has 61 roots, `natDegree ≤ 60`). -/
theorem lagrange_linear (y : ℂ) :
    ∑ j, (cw j : ℂ) * (node j : ℂ) * ∏ k ∈ Finset.univ.erase j,
      (y - (node k : ℂ)) = y := by
  set P : Polynomial ℂ :=
    ∑ j : Fin (cardinalM + 1), Polynomial.C ((cw j : ℂ) * (node j : ℂ)) *
      ∏ k ∈ Finset.univ.erase j, (X - C (node k : ℂ)) with hP
  have hinj : Function.Injective
      (fun m : Fin (cardinalM + 1) => (node m : ℂ)) :=
    fun a b h => node_injective (Complex.ofReal_injective h)
  have hPdeg : P.natDegree ≤ cardinalM := by
    apply (Polynomial.natDegree_sum_le _ _).trans
    apply Finset.sup_le
    intro j _
    apply (Polynomial.natDegree_C_mul_le _ _).trans
    calc (∏ k ∈ Finset.univ.erase j, (X - C (node k : ℂ))).natDegree
        ≤ ∑ k ∈ Finset.univ.erase j, (X - C (node k : ℂ)).natDegree :=
          Polynomial.natDegree_prod_le _ _
      _ = cardinalM := by
          rw [Finset.sum_congr rfl
            (fun k _ => Polynomial.natDegree_X_sub_C (node k : ℂ)),
            Finset.sum_const, smul_eq_mul, mul_one,
            Finset.card_erase_of_mem (Finset.mem_univ j),
            Finset.card_univ, Fintype.card_fin, Nat.add_sub_cancel]
  have hPeval : ∀ m : Fin (cardinalM + 1),
      P.eval (node m : ℂ) = (node m : ℂ) := by
    intro m
    rw [hP, Polynomial.eval_finsetSum]
    have hsum : ∑ j : Fin (cardinalM + 1),
        (Polynomial.C ((cw j : ℂ) * (node j : ℂ)) *
          ∏ k ∈ Finset.univ.erase j, (X - C (node k : ℂ))).eval
            (node m : ℂ)
        = (Polynomial.C ((cw m : ℂ) * (node m : ℂ)) *
          ∏ k ∈ Finset.univ.erase m, (X - C (node k : ℂ))).eval
            (node m : ℂ) := by
      apply Finset.sum_eq_single m
      · intro j _ hjm
        rw [Polynomial.eval_mul, Polynomial.eval_prod,
          Finset.prod_eq_zero
            (Finset.mem_erase.mpr ⟨Ne.symm hjm, Finset.mem_univ _⟩)
            (by simp), mul_zero]
      · intro hm; exact absurd (Finset.mem_univ m) hm
    rw [hsum, Polynomial.eval_mul, Polynomial.eval_C,
      Polynomial.eval_prod]
    simp only [Polynomial.eval_sub, Polynomial.eval_X,
      Polynomial.eval_C]
    have hcm : ∏ k ∈ Finset.univ.erase m,
        ((node m : ℂ) - (node k : ℂ)) = (cw m : ℂ)⁻¹ := by
      simp [cw]
    rw [hcm, mul_comm (cw m : ℂ) (node m : ℂ),
      mul_inv_cancel_right₀ (cw_ne_zero m)]
  have hdeg : (P - X).natDegree < 61 := by
    apply lt_of_le_of_lt (Polynomial.natDegree_sub_le _ _)
    rw [Polynomial.natDegree_X]
    exact max_lt
      (lt_of_le_of_lt hPdeg (by unfold cardinalM; norm_num))
      (by norm_num)
  have hzero : P - X = 0 :=
    Polynomial.eq_zero_of_natDegree_lt_card_of_eval_eq_zero (P - X)
      hinj (fun m => by
        rw [Polynomial.eval_sub, hPeval m, Polynomial.eval_X,
          sub_self])
      (by
        have hcard : Fintype.card (Fin (cardinalM + 1)) = 61 := by
          have h60 : cardinalM = 60 := rfl
          rw [h60]
          exact Fintype.card_fin _
        rwa [hcard])
  have heval : P.eval y = y := by
    have : P = X := sub_eq_zero.mp hzero
    rw [this, Polynomial.eval_X]
  rw [hP, Polynomial.eval_finsetSum] at heval
  conv_rhs => rw [← heval]
  apply Finset.sum_congr rfl
  intro j _
  rw [Polynomial.eval_mul, Polynomial.eval_C, Polynomial.eval_prod]
  have hprod : ∏ k ∈ Finset.univ.erase j, (y - (node k : ℂ))
      = ∏ k ∈ Finset.univ.erase j,
          Polynomial.eval y (X - C (node k : ℂ)) := by
    apply Finset.prod_congr rfl
    intro k _
    simp
  rw [hprod]

/-- The barycentric denominator is nonzero wherever `y` avoids
the nodes — `denom·∏(y−zⱼ) = 1` by the Lagrange identity. -/
theorem interp_denom_ne (y : ℂ) (hy : ∀ j, y ≠ (node j : ℂ)) :
    (∑ j, (cw j : ℂ) / (y - node j)) ≠ 0 := by
  have hprod : ∀ j, (y - (node j : ℂ)) ≠ 0 :=
    fun j => sub_ne_zero.mpr (hy j)
  have hmain : (∑ j, (cw j : ℂ) / (y - node j))
      * ∏ j, (y - (node j : ℂ)) = 1 := by
    calc (∑ j, (cw j : ℂ) / (y - node j)) * ∏ j, (y - (node j : ℂ))
        = ∑ j, ((cw j : ℂ) / (y - node j) * ∏ k, (y - (node k : ℂ))) :=
          Finset.sum_mul _ _ _
      _ = ∑ j, (cw j : ℂ) * ∏ k ∈ Finset.univ.erase j,
            (y - (node k : ℂ)) := by
          apply Finset.sum_congr rfl
          intro j _
          rw [← Finset.mul_prod_erase _ (fun k => y - (node k : ℂ))
            (Finset.mem_univ j)]
          field_simp [hprod j]
      _ = 1 := lagrange_const y
  exact fun h => by rw [h, zero_mul] at hmain; exact zero_ne_one hmain

/-- **Partition of unity** — the barycentric coefficients sum to 1
wherever they're defined. -/
theorem interpCoef_sum (y : ℂ) (hy : ∀ j, y ≠ (node j : ℂ)) :
    ∑ j, interpCoef y j = 1 := by
  unfold interpCoef
  rw [← Finset.sum_div, div_self (interp_denom_ne y hy)]

/-- `Σⱼ d0ⱼ = 0` — the differentiation matrix's rows sum to zero
by construction (the diagonal is the negated row sum). -/
theorem cardinalD0_sum : ∑ j, cardinalD0 j = 0 := by
  have hdiag : cardinalD0 0 =
      -∑ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
        ((cw k / cw 0 : ℝ) / (node 0 - node k) : ℂ) := by
    unfold cardinalD0 diffMat
    rw [Matrix.of_apply, if_pos rfl]
  have hoff : ∀ j ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
      cardinalD0 j =
        ((cw j / cw 0 : ℝ) / (node 0 - node j) : ℂ) := by
    intro j hj
    unfold cardinalD0 diffMat
    rw [Matrix.of_apply]
    exact if_neg (Ne.symm (Finset.mem_erase.mp hj).1)
  rw [← Finset.add_sum_erase _ _ (Finset.mem_univ (0 : Fin (cardinalM + 1))),
    hdiag, Finset.sum_congr rfl hoff, neg_add_cancel]

/-- `Σⱼ cⱼ(y)·zⱼ = y` — barycentric interpolation of `x ↦ x`
is exact wherever `y` avoids the nodes. -/
theorem interpCoef_sum_z (y : ℂ) (hy : ∀ j, y ≠ (node j : ℂ)) :
    ∑ j, interpCoef y j * (node j : ℂ) = y := by
  have hprod : ∀ j, (y - (node j : ℂ)) ≠ 0 :=
    fun j => sub_ne_zero.mpr (hy j)
  have hnum : (∑ j, (cw j : ℂ) / (y - node j) * (node j : ℂ))
      = y * ∑ j, (cw j : ℂ) / (y - node j) := by
    have hP : (∏ k, (y - (node k : ℂ))) ≠ 0 :=
      Finset.prod_ne_zero_iff.mpr (fun j _ => hprod j)
    apply mul_right_cancel₀ hP
    have hlp : (∑ j, (cw j : ℂ) / (y - node j))
        * ∏ k, (y - (node k : ℂ)) = 1 := by
      rw [Finset.sum_mul]
      refine (Finset.sum_congr rfl ?_).trans (lagrange_const y)
      intro j _
      have hd : (∏ k, (y - (node k : ℂ))) / (y - (node j : ℂ))
          = ∏ k ∈ Finset.univ.erase j, (y - (node k : ℂ)) := by
        rw [div_eq_iff (hprod j)]
        exact (Finset.prod_erase_mul _ _ (Finset.mem_univ j)).symm
      rw [div_mul_eq_mul_div, mul_div_assoc, hd]
    calc (∑ j, (cw j : ℂ) / (y - node j) * (node j : ℂ))
          * ∏ k, (y - (node k : ℂ))
        = ∑ j, (cw j : ℂ) * (node j : ℂ) *
            ∏ k ∈ Finset.univ.erase j, (y - (node k : ℂ)) := by
          rw [Finset.sum_mul]
          apply Finset.sum_congr rfl
          intro j _
          have hd : (∏ k, (y - (node k : ℂ))) / (y - (node j : ℂ))
              = ∏ k ∈ Finset.univ.erase j, (y - (node k : ℂ)) := by
            rw [div_eq_iff (hprod j)]
            exact (Finset.prod_erase_mul _ _ (Finset.mem_univ j)).symm
          rw [div_mul_eq_mul_div, div_mul_eq_mul_div, mul_div_assoc, hd]
      _ = y := lagrange_linear y
      _ = (y * ∑ j, (cw j : ℂ) / (y - node j))
          * ∏ k, (y - (node k : ℂ)) := by
        rw [mul_assoc, hlp, mul_one]
  unfold interpCoef
  rw [Finset.sum_congr rfl (fun j _ => div_mul_eq_mul_div _ _ _),
    ← Finset.sum_div, hnum, mul_div_assoc,
    div_self (interp_denom_ne y hy), mul_one]

/-- `node j ≤ 1` — `(1+cos θ)/2 ≤ 1`. -/
theorem node_le_one (j : Fin (cardinalM + 1)) : node j ≤ 1 := by
  unfold node
  by_cases hj : j = 0
  · rw [hj]; norm_num
  · rw [if_neg hj]
    linarith [Real.cos_le_one (Real.pi * ((j : ℝ) - 0.5) / cardinalM)]

/-- **`Σⱼ cwⱼ = 0`** — the barycentric weights sum to zero.
Subtract `2·lagrange_const` from `lagrange_linear` at `y = 2`:
`Σⱼ cwⱼ·∏_{all k}(2−zₖ) = 0`, and `ℓ(2) ≠ 0` since `zⱼ ≤ 1`. -/
theorem cw_sum_zero : ∑ j, (cw j : ℂ) = 0 := by
  have h0 := lagrange_const (2 : ℂ)
  have h1 := lagrange_linear (2 : ℂ)
  have hprod : (∏ j, ((2 : ℂ) - (node j : ℂ))) ≠ 0 := by
    apply Finset.prod_ne_zero_iff.mpr
    intro j _
    apply sub_ne_zero.mpr
    intro h2j
    have h2r : (2 : ℂ) = ((2 : ℝ) : ℂ) := by norm_num
    rw [h2r, Complex.ofReal_inj] at h2j
    linarith [node_le_one j]
  have h2 : ∑ j, (cw j : ℂ) * ((2 : ℂ) - node j) *
      ∏ k ∈ Finset.univ.erase j, ((2 : ℂ) - (node k : ℂ)) = 0 := by
    calc ∑ j, (cw j : ℂ) * ((2 : ℂ) - node j) *
          ∏ k ∈ Finset.univ.erase j, ((2 : ℂ) - (node k : ℂ))
        = 2 * (∑ j, (cw j : ℂ) * ∏ k ∈ Finset.univ.erase j,
            ((2 : ℂ) - (node k : ℂ)))
          - ∑ j, (cw j : ℂ) * (node j : ℂ) *
            ∏ k ∈ Finset.univ.erase j, ((2 : ℂ) - (node k : ℂ)) := by
          rw [Finset.mul_sum, ← Finset.sum_sub_distrib]
          apply Finset.sum_congr rfl
          intro j _
          ring
      _ = 2 * 1 - 2 := by rw [h0, h1]
      _ = 0 := by ring
  have h3 : ∑ j, (cw j : ℂ) * ((2 : ℂ) - node j) *
      ∏ k ∈ Finset.univ.erase j, ((2 : ℂ) - (node k : ℂ))
      = (∑ j, (cw j : ℂ)) * ∏ j, ((2 : ℂ) - (node j : ℂ)) := by
    rw [Finset.sum_mul]
    apply Finset.sum_congr rfl
    intro j _
    rw [← Finset.mul_prod_erase _ _ (Finset.mem_univ j)]
    ring
  rw [h3] at h2
  exact (mul_eq_zero.mp h2).resolve_right hprod

/-- **`(D·z⃗)_i = 1`** — the differentiation matrix applied to the
coordinate function is the constant `1`: the off-diagonal weights
telescope `(zⱼ−zᵢ)/(zᵢ−zⱼ) = −1` and `Σⱼ cwⱼ = 0` supplies the
diagonal. -/
theorem diffMat_apply_node (i : Fin (cardinalM + 1)) :
    ∑ j, diffMat i j * (node j : ℂ) = 1 := by
  have hdiag : diffMat i i = -∑ k ∈ Finset.univ.erase i,
      ((cw k / cw i : ℝ) / (node i - node k) : ℂ) := by
    unfold diffMat; rw [Matrix.of_apply, if_pos rfl]
  have hoff : ∀ j ∈ Finset.univ.erase i, diffMat i j =
      ((cw j / cw i : ℝ) / (node i - node j) : ℂ) := by
    intro j hj
    unfold diffMat; rw [Matrix.of_apply,
      if_neg (Ne.symm (Finset.mem_erase.mp hj).1)]
  rw [← Finset.add_sum_erase _ _ (Finset.mem_univ i), hdiag]
  have hterm : ∀ j ∈ Finset.univ.erase i,
      diffMat i j * (node j : ℂ)
        - ((cw j / cw i : ℝ) : ℂ) / ((node i : ℂ) - (node j : ℂ))
          * (node i : ℂ)
        = -((cw j : ℂ) / (cw i : ℂ)) := by
    intro j hj
    rw [hoff j hj]
    have hji : j ≠ i := (Finset.mem_erase.mp hj).1
    have hne : ((node i : ℂ) - (node j : ℂ)) ≠ 0 := by
      rw [sub_ne_zero]
      intro h
      exact hji ((node_injective (Complex.ofReal_injective h)).symm)
    have hstep : (((cw j / cw i : ℝ) : ℂ) / ((node i : ℂ) - (node j : ℂ)))
          * (node j : ℂ)
        - (((cw j / cw i : ℝ) : ℂ) / ((node i : ℂ) - (node j : ℂ)))
          * (node i : ℂ)
        = (((cw j / cw i : ℝ) : ℂ) / ((node i : ℂ) - (node j : ℂ)))
          * ((node j : ℂ) - (node i : ℂ)) := by ring
    have hr : ((node j : ℂ) - (node i : ℂ))
        / ((node i : ℂ) - (node j : ℂ)) = -1 := by
      rw [div_eq_iff hne]; ring
    rw [hstep, div_mul_eq_mul_div, mul_div_assoc, hr, mul_neg,
      mul_one, ← Complex.ofReal_div]
  rw [neg_mul, Finset.sum_mul, add_comm, ← sub_eq_add_neg,
    ← Finset.sum_sub_distrib, Finset.sum_congr rfl hterm]
  have hsum : ∑ j ∈ Finset.univ.erase i, (cw j : ℂ)
      = -(cw i : ℂ) := by
    have h := Finset.sum_erase_add Finset.univ
      (fun j => (cw j : ℂ)) (Finset.mem_univ i)
    rw [cw_sum_zero] at h
    exact eq_neg_of_add_eq_zero_left h
  rw [Finset.sum_congr rfl (fun j _ => (neg_one_mul _).symm),
    ← Finset.mul_sum, ← Finset.sum_div, hsum,
    neg_div, div_self (cw_ne_zero i), neg_mul_neg, mul_one]

/-- The defect columns kill the coordinate function as well:
`ΣⱼR·zⱼ = y − z₀·1 − y·(Dz⃗)₀ = y − 0 − y = 0`. -/
theorem bulkR_sum_z (i : Fin (cardinalM + 1)) (n : ℕ)
    (hy : ∀ j, ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    ∑ j, bulkR i n j * (node j : ℂ) = 0 := by
  have h : ∀ j, bulkR i n j * (node j : ℂ)
      = (interpCoef ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ j - cardinalE0 j
        - ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ * cardinalD0 j)
          * (node j : ℂ) := fun _ => rfl
  simp only [h]
  rw [Finset.sum_congr rfl (fun j _ => by ring :
    ∀ j ∈ Finset.univ, (interpCoef ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ j
      - cardinalE0 j - ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ * cardinalD0 j)
        * (node j : ℂ)
      = interpCoef ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ j * (node j : ℂ)
        - cardinalE0 j * (node j : ℂ)
        - ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹
          * (cardinalD0 j * (node j : ℂ)))]
  rw [Finset.sum_sub_distrib, Finset.sum_sub_distrib,
    interpCoef_sum_z _ hy]
  have he0 : ∑ j, cardinalE0 j * (node j : ℂ) = 0 := by
    rw [Finset.sum_eq_single (0 : Fin (cardinalM + 1))
      (f := fun j => cardinalE0 j * (node j : ℂ))
      (fun j _ hj => by simp [cardinalE0, hj])
      (fun h => absurd (Finset.mem_univ 0) h)]
    simp [cardinalE0, node]
  have hd0 : ∑ j, ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ *
      (cardinalD0 j * (node j : ℂ))
      = ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ := by
    rw [← Finset.mul_sum]
    have hd : ∑ j, cardinalD0 j * (node j : ℂ) = 1 :=
      diffMat_apply_node 0
    rw [hd, mul_one]
  rw [he0, hd0]
  ring

/-- **`B·z⃗ = 0`** — the bulk annihilates the coordinate function
as well as the constants: `ker B ⊇ {1⃗, z⃗}` (B-EIGEN-LATTICE:
exactly 2 eigenvalues below 1e-10 — the kernel is the linear jet,
nothing more). -/
theorem cardinalB_mulVec_z (s : ℂ)
    (hden : ∀ i n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    cardinalB s *ᵥ (fun j => (node j : ℂ)) = 0 := by
  funext i
  change (∑ j, (cardinalB s) i j *
    (fun j => (node j : ℂ)) j) = 0
  simp only [cardinalB, Matrix.of_apply]
  rw [Finset.sum_congr rfl (fun j _ => Finset.sum_mul _ _ _),
    Finset.sum_comm]
  apply Finset.sum_eq_zero
  intro n hn
  rw [Finset.sum_congr rfl (fun j _ => mul_assoc _ _ _),
    ← Finset.mul_sum, bulkR_sum_z i n (hden i n hn), mul_zero]

/-- The interpolation defect row-sums vanish wherever the
barycentric denominator is defined: `ΣⱼR = 1 − 1 − y·0`. -/
theorem bulkR_sum (i : Fin (cardinalM + 1)) (n : ℕ)
    (hy : ∀ j, ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    ∑ j, bulkR i n j = 0 := by
  have h : ∀ j, bulkR i n j
      = interpCoef ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ j - cardinalE0 j
        - ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ * cardinalD0 j := fun _ => rfl
  simp only [h]
  rw [Finset.sum_sub_distrib, Finset.sum_sub_distrib,
    interpCoef_sum _ hy]
  have he0 : ∑ j, cardinalE0 j = 1 := by
    rw [Finset.sum_eq_single (0 : Fin (cardinalM + 1))
      (f := cardinalE0)
      (fun j _ hj => by simp [cardinalE0, hj])
      (fun h => absurd (Finset.mem_univ 0) h)]
    simp [cardinalE0]
  rw [he0, ← Finset.mul_sum, cardinalD0_sum, mul_zero]
  simp

/-- **`B·1⃗ = 0`** — the bulk annihilates constants: each orbit row
is `w·(Σⱼ R[n,j]) = w·0`. Holds at every `s` and every `N` —
the `uniform_kernel` identity, now definitional. -/
theorem cardinalB_mulVec_one (s : ℂ)
    (hden : ∀ i n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    cardinalB s *ᵥ 1 = 0 := by
  funext i
  change (∑ j, (cardinalB s) i j * (1 : Fin (cardinalM + 1) → ℂ) j) = 0
  simp only [Pi.one_apply, mul_one, cardinalB, Matrix.of_apply]
  rw [Finset.sum_comm]
  apply Finset.sum_eq_zero
  intro n hn
  rw [← Finset.mul_sum, bulkR_sum i n (hden i n hn), mul_zero]

/-- The constant vector is fixed by `1 − B`: `(1−B)·1⃗ = 1⃗`. -/
theorem one_sub_B_mulVec_one (s : ℂ)
    (hden : ∀ i n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    (1 - cardinalB s) *ᵥ (1 : Fin (cardinalM + 1) → ℂ) = 1 := by
  rw [Matrix.sub_mulVec, Matrix.one_mulVec,
    cardinalB_mulVec_one s hden, sub_zero]

/-- **`S(½)·1⃗ = 1⃗`** — at the pole the resolvent fixes the
constant vector: `S = (1−B)⁻¹` and `(1−B)·1⃗ = 1⃗`. -/
theorem resolvent_one
    (hInv : IsUnit (1 - cardinalB (1 / 2)))
    (hden : ∀ i n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    (1 - cardinalB (1 / 2))⁻¹ *ᵥ
      (1 : Fin (cardinalM + 1) → ℂ) = 1 := by
  have h1 : (1 - cardinalB (1 / 2)) *ᵥ
      (1 : Fin (cardinalM + 1) → ℂ) = 1 :=
    one_sub_B_mulVec_one _ hden
  calc (1 - cardinalB (1 / 2))⁻¹ *ᵥ (1 : Fin (cardinalM + 1) → ℂ)
      = (1 - cardinalB (1 / 2))⁻¹ *ᵥ
          ((1 - cardinalB (1 / 2)) *ᵥ 1) := by rw [h1]
    _ = ((1 - cardinalB (1 / 2))⁻¹ *
          (1 - cardinalB (1 / 2))) *ᵥ 1 :=
        Matrix.mulVec_mulVec _ _ _
    _ = 1 := by
        rw [Matrix.nonsing_inv_mul (A := 1 - cardinalB (1 / 2))
            ((Matrix.isUnit_iff_isUnit_det _).mp hInv),
          Matrix.one_mulVec]

/-- The orbit-point sums `zᵢ + n` are nonzero for `n ≥ 1`. -/
theorem node_add_nat_ne_zero (i : Fin (cardinalM + 1)) {n : ℕ}
    (hn : 1 ≤ n) : ((node i + (n : ℝ) : ℝ) : ℂ) ≠ 0 := by
  have h0 := node_nonneg i
  have hn' : (0 : ℝ) < (n : ℝ) := Nat.cast_pos.mpr
    (Nat.pos_of_ne_zero (Nat.one_le_iff_ne_zero.mp hn))
  intro h
  rw [← Complex.ofReal_zero, Complex.ofReal_inj] at h
  linarith

set_option maxRecDepth 8192 in
-- `cardinalB`'s entries are `Finset.sum`s over `Icc 1 orbitN` (4000
-- terms); the `Finset.sum`-defeq unfolds `Multiset.sum`/`map` whose
-- foldr-recursion exceeds the default depth. Bounded, not divergent.
/-- `B` is continuous in `s` — a finite sum of `cpow` terms. -/
theorem cardinalB_continuous : Continuous cardinalB := by
  refine continuous_matrix fun i j => ?_
  change Continuous fun s => ∑ n ∈ Finset.Icc 1 orbitN,
    ((node i + (n : ℝ) : ℝ) : ℂ) ^ (-2 * s) * bulkR i n j
  refine continuous_finsetSum _ fun n hn =>
    Continuous.mul (g := fun (_ : ℂ) => bulkR i n j) ?_
      continuous_const
  have hc : ((node i + (n : ℝ) : ℝ) : ℂ) ≠ 0 :=
    node_add_nat_ne_zero i (Finset.mem_Icc.mp hn).1
  exact continuous_iff_continuousAt.mpr fun s =>
    (continuousAt_const.mul continuousAt_id).const_cpow (Or.inl hc)

/-- The resolvent `S s = (1−B s)⁻¹` is continuous at `½` when
`1−B(½)` is a unit. -/
theorem resolvent_continuousAt
    (hInv : IsUnit (1 - cardinalB (1 / 2))) :
    ContinuousAt (fun s => (1 - cardinalB s)⁻¹) (1 / 2) := by
  have hB : ContinuousAt (fun s : ℂ => 1 - cardinalB s) (1 / 2) :=
    continuousAt_const.sub cardinalB_continuous.continuousAt
  have hdet : (1 - cardinalB (1 / 2)).det ≠ 0 :=
    IsUnit.ne_zero ((Matrix.isUnit_iff_isUnit_det _).mp hInv)
  have hinv : ContinuousAt Ring.inverse (1 - cardinalB (1 / 2)).det := by
    rw [Ring.inverse_eq_inv']
    exact continuousAt_inv₀ hdet
  have hg : ContinuousAt (fun A : Matrix (Fin (cardinalM + 1))
      (Fin (cardinalM + 1)) ℂ => A⁻¹) (1 - cardinalB (1 / 2)) :=
    continuousAt_matrix_inv _ hinv
  exact ContinuousAt.comp (f := fun s : ℂ => 1 - cardinalB s)
    (x := (1/2 : ℂ)) hg hB

set_option maxHeartbeats 600000 in
-- The residue composition passes through `Tendsto`-defeq on terms
-- containing `UnitAddCircle`-coerced Hurwitz evaluations; bounded but
-- above the default heartbeat budget.
/-- **The residue input** — each Hurwitz column entry contributes
`(s−½)·ζ(2s, zᵢ+1) → ½` at `s = ½`, from mathlib's
`hurwitzZeta_residue_one` under `u = 2s`. -/
theorem cardinalA_residue (i : Fin (cardinalM + 1)) :
    Tendsto (fun s : ℂ => (s - 1 / 2) * cardinalA s i)
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 / 2)) := by
  have h2 : Tendsto (fun s : ℂ => 2 * s) (𝓝[≠] (1 / 2 : ℂ))
      (𝓝[≠] (1 : ℂ)) := by
    apply tendsto_nhdsWithin_of_tendsto_nhds_of_eventually_within
    · exact ((continuous_const.mul continuous_id).tendsto' _ _
          (by change (2 : ℂ) * (1 / 2) = 1; norm_num)).mono_left
        nhdsWithin_le_nhds
    · change {s : ℂ | 2 * s ∈ ({1} : Set ℂ)ᶜ} ∈ 𝓝[{(1 / 2 : ℂ)}ᶜ] (1 / 2)
      have heq : {s : ℂ | 2 * s ∈ ({1} : Set ℂ)ᶜ} = {(1 / 2 : ℂ)}ᶜ := by
        ext s
        simp only [Set.mem_compl_iff, Set.mem_singleton_iff,
          Set.mem_ofPred_eq]
        constructor
        · intro h hh
          apply h
          rw [hh]
          norm_num
        · intro h h2x
          apply h
          have hc : (2 : ℂ) * s = 2 * (1 / 2) := by rw [h2x]; ring
          exact mul_left_cancel₀ (by norm_num) hc
      rw [heq]
      exact self_mem_nhdsWithin
  have hres := (HurwitzZeta.hurwitzZeta_residue_one
    ((node i + 1 : ℝ) : UnitAddCircle)).comp h2
  unfold cardinalA
  have hrewrite : (fun s : ℂ => (s - 1 / 2) *
      HurwitzZeta.hurwitzZeta ((node i + 1 : ℝ) : UnitAddCircle)
        (2 * s))
      = fun s => (1 / 2 : ℂ) *
        ((2 * s - 1) * HurwitzZeta.hurwitzZeta
          ((node i + 1 : ℝ) : UnitAddCircle) (2 * s)) := by
    funext s; ring
  rw [hrewrite]
  have hmul := hres.const_mul (1 / 2 : ℂ)
  simp only [mul_one] at hmul
  exact hmul

set_option maxHeartbeats 800000 in
-- The resolvent-invertibility limit `M₁₁` reduces to `Tendsto` over the
-- instrument's 61-node matrices; kernel whnf through `mulVec`/inverse is
-- deep but finite.
/-- **The desert, discharged modulo the pointwise invertibility** —
`(s−½)·M₁₁ → ½` on the instrument's own family. The hypotheses are
the measured nonvanishings: `hInv` is `det(I−B(½)) ≠ 0`
(`|det| ≈ 0.27`, N-frozen) and `hDen` is the
orbit-points-miss-nodes arithmetic fact — narrowed to `i ≠ 0`: the
`i = 0` column is proven (`orbit_eval_ne_node_zero`, Niven). -/
theorem desert_residue_of_inv
    (hInv : IsUnit (1 - cardinalB (1 / 2)))
    (hDen : ∀ i, i ≠ 0 → ∀ n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    Tendsto (fun s : ℂ => (s - 1 / 2) * cardinalRead.M11 s)
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 / 2)) := by
  have hDen' : ∀ i n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ) :=
    fun i n hn j => by
      by_cases hi : i = 0
      · subst hi; exact orbit_eval_ne_node_zero
          (Finset.mem_Icc.mp hn).1 j
      · exact hDen i hi n hn j
  have hS1 := resolvent_one hInv hDen'
  have hScont : Tendsto (fun s : ℂ => (1 - cardinalB s)⁻¹)
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 - cardinalB (1 / 2))⁻¹) :=
    ((resolvent_continuousAt hInv).tendsto).mono_left
      nhdsWithin_le_nhds
  have ha : Tendsto (fun s : ℂ =>
      (s - 1 / 2) • (cardinalA s : Fin (cardinalM + 1) → ℂ))
      (𝓝[≠] (1 / 2 : ℂ)) (𝓝 ((1 / 2 : ℂ) • 1)) := by
    apply tendsto_pi_nhds.mpr
    intro i
    simp only [Pi.smul_apply, Pi.one_apply, smul_eq_mul, mul_one]
    exact cardinalA_residue i
  have hpair : Tendsto (fun s : ℂ => ((1 - cardinalB s)⁻¹,
      (s - 1 / 2) • cardinalA s)) (𝓝[≠] (1 / 2 : ℂ))
      (𝓝 ((1 - cardinalB (1 / 2))⁻¹, (1 / 2 : ℂ) • 1)) := by
    rw [nhds_prod_eq]
    exact hScont.prodMk ha
  have hcont : Continuous (fun p : Matrix (Fin (cardinalM + 1))
        (Fin (cardinalM + 1)) ℂ × (Fin (cardinalM + 1) → ℂ) =>
        p.1 *ᵥ p.2) :=
    Continuous.matrix_mulVec continuous_fst continuous_snd
  have hmain : Tendsto (fun s : ℂ =>
      (1 - cardinalB s)⁻¹ *ᵥ ((s - 1 / 2) • cardinalA s))
      (𝓝[≠] (1 / 2 : ℂ))
      (𝓝 ((1 - cardinalB (1 / 2))⁻¹ *ᵥ ((1 / 2 : ℂ) • 1))) :=
    (hcont.tendsto _).comp hpair
  have hM : ∀ s : ℂ, cardinalRead.M11 s =
      ((1 - cardinalB s)⁻¹ *ᵥ cardinalA s) 0 := fun _ => rfl
  have hcongr : (fun s : ℂ => (s - 1 / 2) * cardinalRead.M11 s)
      = fun s => ((1 - cardinalB s)⁻¹ *ᵥ
        ((s - 1 / 2) • cardinalA s)) 0 := by
    funext s
    rw [hM s, Matrix.mulVec_smul, Pi.smul_apply, smul_eq_mul]
  rw [hcongr]
  have hlim : ((1 - cardinalB (1 / 2))⁻¹ *ᵥ
      ((1 / 2 : ℂ) • (1 : Fin (cardinalM + 1) → ℂ))) 0 = 1 / 2 := by
    rw [Matrix.mulVec_smul, hS1, Pi.smul_apply, Pi.one_apply,
      smul_eq_mul, mul_one]
  have h0 := (tendsto_pi_nhds.mp hmain) 0
  rw [congrArg nhds hlim] at h0
  exact h0

/-- **The contract, discharged at `desert`.** A
`DevinoidObligations cardinalRead` needs exactly the four named
fields supplied: `bulk_ne_zero` (finite-check of the top spectral
factors × tail bound, B-SPECTRUM-ONE), `block_closed` (limit-level,
BLOCK-CLOSED), `spectral_zeros` (continuum), and — proven here —
`desert`, filled by `desert_residue_of_inv` under the two measured
nonvanishings `hInv`/`hDen`. -/
noncomputable def cardinalObligations
    (hInv : IsUnit (1 - cardinalB (1 / 2)))
    (hDen : ∀ i, i ≠ 0 → ∀ n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ))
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
  desert := desert_residue_of_inv hInv hDen



/-! ## `ker B ⊆ span{1⃗, z⃗}` — the defect-polynomial reduction

The bulk kernel is contained in `span{1⃗, z⃗}` modulo ONE measured
fact: the ζ-moment matrix `M_{i,k} = Σ_{n=1}^{N} x^{-2s}·(x^{k})⁻¹`
(`x = z_i + n`, i.e. `Σ_n x^{-(2s+k)}`) has trivial kernel on the
`k ≥ 2` subspace. Certified for real `s` by the Andréief identity
plus strict total positivity of `e^{−zt}` (Karlin): the moment
minor is a one-signed integral of provably-positive factors —
`det > 0` for every real `s` and every `N`. Measured at the seat
`s = ρ₁/2`: `|det₅₉| = 4.711552843e-1563`, identical at dps = 150
and dps = 300 (`STP-MINOR.probe.py`; pure-`mpf` power sums —
never `np.float64 ** mp.mpf`).

The rest is finite algebra: `Σⱼ R_{i,n,j}vⱼ = P_v(1/(z_i+n))` for
a degree-≤60 defect polynomial `P_v` with `P_v(0) = P_v'(0) = 0`,
so `Bv = M·g` with `g_k = P_v.coeff k`, `g₀ = g₁ = 0`. -/

/-- The degree-`cardinalM` Lagrange basis polynomial through node
`j` — `L_j(z_m) = δ_{jm}`. -/
noncomputable def lagrangeBasis (j : Fin (cardinalM + 1)) :
    Polynomial ℂ :=
  Polynomial.C (cw j : ℂ) *
    ∏ k ∈ Finset.univ.erase j, (X - C (node k : ℂ))

/-- `L_j(z_m) = δ_{jm}` — `cw_j` is exactly the product's inverse
at `m = j`; the `k = m` factor vanishes otherwise. -/
theorem lagrangeBasis_eval_node (j m : Fin (cardinalM + 1)) :
    (lagrangeBasis j).eval (node m : ℂ) = if j = m then 1 else 0 := by
  unfold lagrangeBasis
  by_cases hjm : j = m
  · subst hjm
    rw [if_pos rfl, Polynomial.eval_mul, Polynomial.eval_C,
      Polynomial.eval_prod]
    simp only [Polynomial.eval_sub, Polynomial.eval_X,
      Polynomial.eval_C]
    have hcm : ∏ k ∈ Finset.univ.erase j,
        ((node j : ℂ) - (node k : ℂ)) = (cw j : ℂ)⁻¹ := by
      simp [cw]
    rw [hcm, mul_inv_cancel₀ (cw_ne_zero j)]
  · rw [if_neg hjm, Polynomial.eval_mul, Polynomial.eval_prod,
      Finset.prod_eq_zero
        (Finset.mem_erase.mpr ⟨Ne.symm hjm, Finset.mem_univ _⟩)
        (by simp), mul_zero]

/-- `deg L_j ≤ cardinalM` — the erased product has 60 factors. -/
theorem lagrangeBasis_natDegree_le (j : Fin (cardinalM + 1)) :
    (lagrangeBasis j).natDegree ≤ cardinalM := by
  unfold lagrangeBasis
  apply (Polynomial.natDegree_C_mul_le _ _).trans
  calc (∏ k ∈ Finset.univ.erase j, (X - C (node k : ℂ))).natDegree
      ≤ ∑ k ∈ Finset.univ.erase j, (X - C (node k : ℂ)).natDegree :=
        Polynomial.natDegree_prod_le _ _
    _ = cardinalM := by
        rw [Finset.sum_congr rfl
          (fun k _ => Polynomial.natDegree_X_sub_C (node k : ℂ)),
          Finset.sum_const, smul_eq_mul, mul_one,
          Finset.card_erase_of_mem (Finset.mem_univ j),
          Finset.card_univ, Fintype.card_fin, Nat.add_sub_cancel]

/-- `Σⱼ Lⱼ = 1` as polynomials — `Σⱼ Lⱼ − 1` has `natDegree ≤ 60`
and 61 roots (the nodes). -/
theorem lagrangeBasis_sum_one : ∑ j, lagrangeBasis j = 1 := by
  have hinj : Function.Injective
      (fun m : Fin (cardinalM + 1) => (node m : ℂ)) :=
    fun a b h => node_injective (Complex.ofReal_injective h)
  have hPdeg : (∑ j, lagrangeBasis j).natDegree ≤ cardinalM := by
    apply (Polynomial.natDegree_sum_le _ _).trans
    apply Finset.sup_le
    intro j _
    exact lagrangeBasis_natDegree_le j
  have hPeval : ∀ m : Fin (cardinalM + 1),
      (∑ j, lagrangeBasis j).eval (node m : ℂ) = 1 := by
    intro m
    rw [Polynomial.eval_finsetSum,
      Finset.sum_congr rfl (fun j _ => lagrangeBasis_eval_node j m),
      Finset.sum_ite_eq' Finset.univ m (fun _ => (1 : ℂ)),
      if_pos (Finset.mem_univ m)]
  have hdeg : (∑ j, lagrangeBasis j - 1).natDegree <
      Fintype.card (Fin (cardinalM + 1)) := by
    apply lt_of_le_of_lt (Polynomial.natDegree_sub_le _ _)
    rw [Polynomial.natDegree_one, max_eq_left (Nat.zero_le _)]
    apply lt_of_le_of_lt hPdeg
    rw [Fintype.card_fin]
    unfold cardinalM; norm_num
  have hzero : ∑ j, lagrangeBasis j - 1 = 0 :=
    Polynomial.eq_zero_of_natDegree_lt_card_of_eval_eq_zero
      (∑ j, lagrangeBasis j - 1) hinj (fun m => by
        rw [Polynomial.eval_sub, hPeval m, Polynomial.eval_one,
          sub_self])
      hdeg
  exact sub_eq_zero.mp hzero

/-- **`L_j'(0) = d₀ⱼ` for `j ≠ 0`** — in the Leibniz sum only the
`a = 0` factor survives (`z₀ = 0` zeroes the rest), giving
`cw_j·∏_{b≠0,j}(−z_b)`, which is `D₀ⱼ` after cancelling `z_j`. -/
theorem lagrangeBasis_deriv_eval_zero_of_ne {j : Fin (cardinalM + 1)}
    (hj : j ≠ 0) :
    (lagrangeBasis j).derivative.eval 0 = cardinalD0 j := by
  have hz0 : node 0 = 0 := by simp [node]
  have hjz : ((0 : ℂ) - (node j : ℂ)) ≠ 0 := by
    rw [sub_ne_zero]
    intro h
    have h0 := Complex.ofReal_eq_zero.mp h.symm
    exact (ne_of_gt (node_pos_of_ne_zero hj)) h0
  unfold lagrangeBasis
  rw [Polynomial.derivative_C_mul, Polynomial.derivative_prod_finset,
    Polynomial.eval_mul, Polynomial.eval_C, Polynomial.eval_finsetSum]
  have hterm : ∀ a ∈ Finset.univ.erase j,
      (((∏ b ∈ (Finset.univ.erase j).erase a,
        (X - C (node b : ℂ))) * (X - C (node a : ℂ)).derivative).eval 0)
      = ∏ b ∈ (Finset.univ.erase j).erase a,
          ((0 : ℂ) - (node b : ℂ)) := by
    intro a _
    rw [Polynomial.eval_mul, Polynomial.derivative_X_sub_C,
      Polynomial.eval_one, mul_one, Polynomial.eval_prod]
    apply Finset.prod_congr rfl
    intro b _
    simp only [Polynomial.eval_sub, Polynomial.eval_X,
      Polynomial.eval_C]
  rw [Finset.sum_congr rfl hterm]
  have h0mem : (0 : Fin (cardinalM + 1)) ∈ Finset.univ.erase j :=
    Finset.mem_erase.mpr ⟨fun h => hj h.symm, Finset.mem_univ _⟩
  rw [Finset.sum_eq_single (0 : Fin (cardinalM + 1))
    (f := fun a => ∏ b ∈ (Finset.univ.erase j).erase a,
      ((0 : ℂ) - (node b : ℂ)))
    (fun a _ ha0 => Finset.prod_eq_zero
      (Finset.mem_erase.mpr ⟨fun h => ha0 h.symm,
        Finset.mem_erase.mpr ⟨fun h => hj h.symm, Finset.mem_univ _⟩⟩)
      (by simp [hz0]))
    (fun h => absurd h0mem h)]
  have hset : (Finset.univ.erase j).erase (0 : Fin (cardinalM + 1)) =
      (Finset.univ.erase (0 : Fin (cardinalM + 1))).erase j := by
    ext x
    simp only [Finset.mem_erase, Finset.mem_univ, and_true]
    tauto
  rw [hset]
  have hcw0 : ((cw 0 : ℝ) : ℂ)⁻¹ =
      ∏ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
        ((0 : ℂ) - (node k : ℂ)) := by
    have h : cw 0 = (∏ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
        ((0 : ℝ) - node k))⁻¹ := by
      unfold cw; rw [hz0]
    rw [h]
    simp only [Complex.ofReal_inv, Complex.ofReal_prod,
      Complex.ofReal_sub, Complex.ofReal_zero, inv_inv]
  have hprod : (∏ k ∈ Finset.univ.erase (0 : Fin (cardinalM + 1)),
      ((0 : ℂ) - (node k : ℂ))) =
      ((0 : ℂ) - (node j : ℂ)) *
        ∏ k ∈ (Finset.univ.erase (0 : Fin (cardinalM + 1))).erase j,
          ((0 : ℂ) - (node k : ℂ)) :=
    (Finset.prod_erase_mul _ _ (Finset.mem_erase.mpr
      ⟨hj, Finset.mem_univ _⟩)).symm.trans (mul_comm _ _)
  unfold cardinalD0 diffMat
  rw [Matrix.of_apply, if_neg
    (fun h : (0 : Fin (cardinalM + 1)) = j => hj h.symm), hz0]
  push_cast
  rw [div_eq_mul_inv, div_eq_mul_inv, hcw0, hprod, mul_assoc,
    mul_right_comm, mul_inv_cancel₀ hjz, one_mul]

/-- **`L_0'(0) = d₀₀`** — `Σⱼ Lⱼ' = (ΣⱼLⱼ)' = (1)' = 0` splits off
`L_0'(0) = −Σ_{j≠0} d₀ⱼ = d₀₀` by the diagonal's own definition. -/
theorem lagrangeBasis_deriv_eval_zero_zero :
    (lagrangeBasis 0).derivative.eval 0 = cardinalD0 0 := by
  have hsum : ∑ j : Fin (cardinalM + 1),
      (lagrangeBasis j).derivative.eval 0 = 0 := by
    rw [← Polynomial.eval_finsetSum, ← Polynomial.derivative_sum,
      lagrangeBasis_sum_one, Polynomial.derivative_one,
      Polynomial.eval_zero]
  rw [← Finset.add_sum_erase _ _ (Finset.mem_univ
    (0 : Fin (cardinalM + 1)))] at hsum
  have h0 : (lagrangeBasis 0).derivative.eval 0 =
      -∑ j ∈ Finset.univ.erase 0,
        (lagrangeBasis j).derivative.eval 0 :=
    eq_neg_of_add_eq_zero_left hsum
  rw [h0]
  rw [Finset.sum_congr rfl (fun j hj =>
    lagrangeBasis_deriv_eval_zero_of_ne (Finset.mem_erase.mp hj).1)]
  unfold cardinalD0 diffMat
  rw [Matrix.of_apply, if_pos rfl]
  congr 1

/-- `L_j'(0) = d₀ⱼ` — both cases. -/
theorem lagrangeBasis_deriv_eval_zero (j : Fin (cardinalM + 1)) :
    (lagrangeBasis j).derivative.eval 0 = cardinalD0 j := by
  by_cases hj : j = 0
  · subst hj; exact lagrangeBasis_deriv_eval_zero_zero
  · exact lagrangeBasis_deriv_eval_zero_of_ne hj

/-- **`c_j(y) = L_j(y)`** off the nodes — the barycentric
coefficient is the Lagrange basis value: the denominator is `W⁻¹`
because `W·Σ cwₖ/(y−zₖ) = Σ cwₖ·∏_{l≠k}(y−z_l) = 1`. -/
theorem interpCoef_eq_basis_eval (y : ℂ)
    (hy : ∀ j, y ≠ (node j : ℂ)) (j : Fin (cardinalM + 1)) :
    interpCoef y j = (lagrangeBasis j).eval y := by
  have hden : ∑ k, (cw k : ℂ) / (y - (node k : ℂ)) =
      (∏ k : Fin (cardinalM + 1), (y - (node k : ℂ)))⁻¹ := by
    have hmul : (∏ k : Fin (cardinalM + 1), (y - (node k : ℂ))) *
        ∑ k, (cw k : ℂ) / (y - (node k : ℂ)) = 1 := by
      rw [Finset.mul_sum]
      have hterm : ∀ k : Fin (cardinalM + 1),
          (∏ l : Fin (cardinalM + 1), (y - (node l : ℂ))) *
            ((cw k : ℂ) / (y - (node k : ℂ))) =
          (cw k : ℂ) * ∏ l ∈ Finset.univ.erase k,
            (y - (node l : ℂ)) := by
        intro k
        have hk : (y - (node k : ℂ)) ≠ 0 := sub_ne_zero.mpr (hy k)
        calc (∏ l : Fin (cardinalM + 1), (y - (node l : ℂ))) *
              ((cw k : ℂ) / (y - (node k : ℂ)))
            = (cw k : ℂ) * ((∏ l : Fin (cardinalM + 1),
                (y - (node l : ℂ))) / (y - (node k : ℂ))) := by
              rw [← mul_div_assoc,
                mul_comm (∏ l : Fin (cardinalM + 1),
                  (y - (node l : ℂ))) (cw k : ℂ), mul_div_assoc]
          _ = (cw k : ℂ) * ∏ l ∈ Finset.univ.erase k,
                (y - (node l : ℂ)) := by
              congr 1
              rw [div_eq_iff hk]
              exact (Finset.prod_erase_mul _ _ (Finset.mem_univ k)).symm
      rw [Finset.sum_congr rfl (fun k _ => hterm k)]
      exact lagrange_const y
    exact eq_inv_of_mul_eq_one_right hmul
  unfold interpCoef
  rw [hden, div_inv_eq_mul, div_mul_eq_mul_div, mul_div_assoc]
  unfold lagrangeBasis
  rw [Polynomial.eval_mul, Polynomial.eval_C, Polynomial.eval_prod]
  have hprod' : ∏ k ∈ Finset.univ.erase j,
      Polynomial.eval y (X - C (node k : ℂ)) =
      ∏ k ∈ Finset.univ.erase j, (y - (node k : ℂ)) := by
    apply Finset.prod_congr rfl
    intro k _
    simp
  rw [hprod']
  congr 1
  rw [div_eq_iff (sub_ne_zero.mpr (hy j))]
  exact (Finset.prod_erase_mul _ _ (Finset.mem_univ j)).symm

/-- **The defect polynomial** — `P_v(X) = Σⱼ vⱼ·Lⱼ(X) − v₀ −
X·(Σⱼ d₀ⱼ·vⱼ)`: the interpolant of `v` on the nodes, minus its
read head at `z = 0`. -/
noncomputable def defectPoly (v : Fin (cardinalM + 1) → ℂ) :
    Polynomial ℂ :=
  ∑ j, C (v j) * lagrangeBasis j - C (v 0) -
    X * C (∑ j, cardinalD0 j * v j)

/-- `deg P_v ≤ 60`. -/
theorem defectPoly_natDegree_le (v : Fin (cardinalM + 1) → ℂ) :
    (defectPoly v).natDegree ≤ cardinalM := by
  unfold defectPoly
  apply le_trans (Polynomial.natDegree_sub_le _ _)
  apply max_le
  · apply le_trans (Polynomial.natDegree_sub_le _ _)
    apply max_le
    · apply le_trans (Polynomial.natDegree_sum_le _ _)
      apply Finset.sup_le
      intro j _
      exact le_trans (Polynomial.natDegree_C_mul_le _ _)
        (lagrangeBasis_natDegree_le j)
    · rw [Polynomial.natDegree_C]; exact Nat.zero_le _
  · calc (X * C (∑ j, cardinalD0 j * v j)).natDegree
        ≤ X.natDegree + (C (∑ j, cardinalD0 j * v j)).natDegree :=
          Polynomial.natDegree_mul_le
      _ = 1 + 0 := by
          rw [Polynomial.natDegree_X, Polynomial.natDegree_C]
      _ ≤ cardinalM := by unfold cardinalM; norm_num

/-- **`P_v` IS the bulk defect row** — `P_v(y) = Σⱼ R(y)·vⱼ` off
the nodes: `Σ vⱼLⱼ(y) = Σ cⱼ(y)vⱼ` termwise. -/
theorem defectPoly_eval (v : Fin (cardinalM + 1) → ℂ) (y : ℂ)
    (hy : ∀ j, y ≠ (node j : ℂ)) :
    (defectPoly v).eval y =
      ∑ j, (interpCoef y j - cardinalE0 j - y * cardinalD0 j) * v j := by
  have hexp : ∀ j : Fin (cardinalM + 1),
      (interpCoef y j - cardinalE0 j - y * cardinalD0 j) * v j =
        interpCoef y j * v j - cardinalE0 j * v j -
          y * cardinalD0 j * v j :=
    fun j => by rw [sub_mul, sub_mul]
  rw [Finset.sum_congr rfl (fun j _ => hexp j),
    Finset.sum_sub_distrib, Finset.sum_sub_distrib]
  unfold defectPoly
  rw [Polynomial.eval_sub, Polynomial.eval_sub,
    Polynomial.eval_finsetSum, Polynomial.eval_C,
    Polynomial.eval_mul, Polynomial.eval_X, Polynomial.eval_C]
  congr 1
  · congr 1
    · apply Finset.sum_congr rfl
      intro j _
      rw [Polynomial.eval_mul, Polynomial.eval_C,
        ← interpCoef_eq_basis_eval y hy j, mul_comm]
    · have he0 : ∑ j, cardinalE0 j * v j = v 0 := by
        rw [Finset.sum_eq_single (0 : Fin (cardinalM + 1))
          (fun j _ hj => by
            simp [cardinalE0, Pi.single_eq_of_ne hj])
          (fun h => absurd (Finset.mem_univ 0) h)]
        simp [cardinalE0]
      exact he0.symm
  · rw [Finset.sum_congr rfl (fun j _ => mul_assoc _ _ _),
      ← Finset.mul_sum]

/-- **`P_v(0) = 0`** — `Lⱼ(0) = δⱼ₀` selects `v₀`. -/
theorem defectPoly_eval_zero (v : Fin (cardinalM + 1) → ℂ) :
    (defectPoly v).eval 0 = 0 := by
  have hz : ((node 0 : ℝ) : ℂ) = 0 := by
    have h : node 0 = 0 := by simp [node]
    rw [h]; simp
  have hterm : ∀ j : Fin (cardinalM + 1),
      (C (v j) * lagrangeBasis j).eval 0 =
        if j = 0 then v j else 0 := by
    intro j
    have h := lagrangeBasis_eval_node j 0
    rw [hz] at h
    rw [Polynomial.eval_mul, Polynomial.eval_C, h]
    by_cases hj : j = 0
    · subst hj; simp
    · simp [hj]
  unfold defectPoly
  rw [Polynomial.eval_sub, Polynomial.eval_sub,
    Polynomial.eval_finsetSum, Polynomial.eval_C,
    Polynomial.eval_mul, Polynomial.eval_X, Polynomial.eval_C,
    zero_mul, sub_zero]
  rw [Finset.sum_congr rfl (fun j _ => hterm j),
    Finset.sum_ite_eq' Finset.univ (0 : Fin (cardinalM + 1)) v,
    if_pos (Finset.mem_univ _)]
  exact sub_self _

/-- **`P_v'(0) = 0`** — the `Lⱼ'(0) = d₀ⱼ` identification makes the
derivative's head cancel its own tail. -/
theorem defectPoly_deriv_eval_zero (v : Fin (cardinalM + 1) → ℂ) :
    (defectPoly v).derivative.eval 0 = 0 := by
  unfold defectPoly
  rw [Polynomial.derivative_sub, Polynomial.derivative_sub,
    Polynomial.derivative_C, sub_zero, Polynomial.derivative_mul,
    Polynomial.derivative_X, Polynomial.derivative_C, mul_zero,
    add_zero, one_mul]
  rw [Polynomial.derivative_sum, Polynomial.eval_sub,
    Polynomial.eval_C, Polynomial.eval_finsetSum]
  rw [Finset.sum_congr rfl (fun j _ => by
    rw [Polynomial.derivative_C_mul, Polynomial.eval_mul,
      Polynomial.eval_C, lagrangeBasis_deriv_eval_zero, mul_comm])]
  exact sub_self _

/-- `P_v`'s constant coefficient vanishes. -/
theorem defectPoly_coeff_zero (v : Fin (cardinalM + 1) → ℂ) :
    (defectPoly v).coeff 0 = 0 := by
  rw [Polynomial.coeff_zero_eq_eval_zero]
  exact defectPoly_eval_zero v

/-- `P_v`'s linear coefficient vanishes. -/
theorem defectPoly_coeff_one (v : Fin (cardinalM + 1) → ℂ) :
    (defectPoly v).coeff 1 = 0 := by
  have h : (defectPoly v).derivative.coeff 0 =
      (defectPoly v).coeff 1 := by
    rw [Polynomial.coeff_derivative]
    norm_num
  have h0 : (defectPoly v).derivative.coeff 0 = 0 := by
    rw [Polynomial.coeff_zero_eq_eval_zero, defectPoly_deriv_eval_zero]
  rw [← h, h0]

/-- `P_v` in the monomial basis (truncated at `deg ≤ 60`). -/
theorem defectPoly_eq_sum_range (v : Fin (cardinalM + 1) → ℂ) :
    defectPoly v = ∑ i ∈ Finset.range (cardinalM + 1),
      C ((defectPoly v).coeff i) * X ^ i := by
  conv_lhs => rw [Polynomial.as_sum_range_C_mul_X_pow (defectPoly v)]
  apply Finset.sum_subset
  · apply Finset.range_subset.mpr
    intro x hx
    exact Finset.mem_range.mpr (lt_of_lt_of_le hx
      (Nat.succ_le_of_lt (lt_of_le_of_lt
        (defectPoly_natDegree_le v) (Nat.lt_succ_self cardinalM))))
  · intro i _ hi
    have hni : (defectPoly v).natDegree < i := by
      have hni' : ¬ i < (defectPoly v).natDegree + 1 := by
        rwa [Finset.mem_range] at hi
      exact Nat.lt_of_succ_le (Nat.le_of_not_lt hni')
    rw [Polynomial.coeff_eq_zero_of_natDegree_lt hni]
    simp

/-- `P_v(x) = Σ_k g_k·x^k` over `Fin 61`. -/
theorem defectPoly_eval_coeff (v : Fin (cardinalM + 1) → ℂ) (x : ℂ) :
    (defectPoly v).eval x = ∑ k : Fin (cardinalM + 1),
      (defectPoly v).coeff (k : ℕ) * x ^ (k : ℕ) := by
  conv_lhs => rw [defectPoly_eq_sum_range v]
  rw [Polynomial.eval_finsetSum, ← Fin.sum_univ_eq_sum_range]
  apply Finset.sum_congr rfl
  intro k _
  rw [Polynomial.eval_mul, Polynomial.eval_C, Polynomial.eval_pow,
    Polynomial.eval_X]

/-- **The ζ-moment matrix** — `M_{i,k} = Σ_{n=1}^{N}
x_{i,n}^{-2s}·(x_{i,n}^{k})⁻¹` where `x_{i,n} = z_i + n`; i.e.
`Σ_n x^{-(2s+k)}` — Hurwitz partial sums at argument `2s + k`.
Its `k ≥ 2` kernel-vanishing is the one measured hypothesis. -/
noncomputable def momentMat (s : ℂ) :
    Matrix (Fin (cardinalM + 1)) (Fin (cardinalM + 1)) ℂ :=
  Matrix.of fun i k ↦ ∑ n ∈ Finset.Icc 1 orbitN,
    ((node i + (n : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
      (((node i + (n : ℝ) : ℝ) : ℂ) ^ (k : ℕ))⁻¹

set_option maxRecDepth 8192 in
/-- **`Bv = M·g`** — the bulk action factors through the moment
matrix: each orbit row contracts `v` into the defect polynomial's
value at `y = (z_i+n)⁻¹`, and the `Σⱼ`/`Σₙ` swap turns the basis
expansion `P_v = Σ g_k·X^k` into the moment columns. -/
theorem cardinalB_mulVec_eq_moment (s : ℂ)
    (v : Fin (cardinalM + 1) → ℂ)
    (hden : ∀ i n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ)) :
    cardinalB s *ᵥ v =
      momentMat s *ᵥ fun k ↦ (defectPoly v).coeff (k : ℕ) := by
  funext i
  change (∑ j, (cardinalB s) i j * v j) =
    ∑ k, (momentMat s) i k *
      ((fun k ↦ (defectPoly v).coeff (k : ℕ)) k)
  simp only [cardinalB, momentMat, Matrix.of_apply]
  have hstep : ∀ n ∈ Finset.Icc 1 orbitN,
      ∑ j, (((node i + (n : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
          bulkR i n j) * v j =
        ((node i + (n : ℝ) : ℝ) : ℂ) ^ (-2 * s) *
          (defectPoly v).eval ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ := by
    intro n hn
    rw [Finset.sum_congr rfl (fun j _ => mul_assoc _ _ _),
      ← Finset.mul_sum]
    rw [show (∑ j, bulkR i n j * v j) =
      (defectPoly v).eval ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ from by
        rw [defectPoly_eval v _ (hden i n hn)]
        apply Finset.sum_congr rfl
        intro j _
        rfl]
  rw [Finset.sum_congr rfl (fun j _ => Finset.sum_mul _ _ _),
    Finset.sum_comm, Finset.sum_congr rfl hstep]
  rw [Finset.sum_congr rfl (fun k _ => Finset.sum_mul _ _ _),
    Finset.sum_comm]
  apply Finset.sum_congr rfl
  intro n hn
  rw [defectPoly_eval_coeff v _, Finset.mul_sum]
  apply Finset.sum_congr rfl
  intro k _
  rw [inv_pow]
  ac_rfl

set_option maxRecDepth 8192 in
/-- **`ker B ⊆ span{1⃗, z⃗}`** — given the measured fact that the
ζ-moment matrix's `k ≥ 2` columns are independent (`hmoment`, the
Andréief+STP certificate for real `s`; `|det₅₉| = 4.71e-1563` at
`s = ρ₁/2`), every `Bv = 0` vector is `a + b·z`: `Bv = 0` forces
`P_v ≡ 0` (its `k ≥ 2` coefficients die against `M`; `k = 0, 1`
already vanish), and `P_v = 0` reads `vⱼ = v₀ + d·zⱼ` at `X = zⱼ`.
The `i = 0` denominator clause is proven
(`orbit_eval_ne_node_zero`); `i ≠ 0` stays as `hDen`. -/
theorem cardinalB_ker_le_span (s : ℂ)
    (hDen : ∀ i, i ≠ 0 → ∀ n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ))
    (hmoment : ∀ g : Fin (cardinalM + 1) → ℂ,
      g 0 = 0 → g 1 = 0 → momentMat s *ᵥ g = 0 → g = 0)
    {v : Fin (cardinalM + 1) → ℂ} (hv : cardinalB s *ᵥ v = 0) :
    ∃ a b : ℂ, ∀ j, v j = a + b * (node j : ℂ) := by
  have hden : ∀ i n, n ∈ Finset.Icc 1 orbitN → ∀ j,
      ((node i + (n : ℝ) : ℝ) : ℂ)⁻¹ ≠ (node j : ℂ) :=
    fun i n hn j => by
      by_cases hi : i = 0
      · subst hi; exact orbit_eval_ne_node_zero
          (Finset.mem_Icc.mp hn).1 j
      · exact hDen i hi n hn j
  have hm := cardinalB_mulVec_eq_moment s v hden
  rw [hm] at hv
  have hg0 : (fun k ↦ (defectPoly v).coeff (k : ℕ)) 0 = 0 :=
    defectPoly_coeff_zero v
  have hg1 : (fun k ↦ (defectPoly v).coeff (k : ℕ)) 1 = 0 :=
    defectPoly_coeff_one v
  have hg := hmoment _ hg0 hg1 hv
  have hP : defectPoly v = 0 := by
    apply Polynomial.ext
    intro k
    by_cases hk : k < cardinalM + 1
    · have h : (defectPoly v).coeff k = 0 := by
        simpa using congrFun hg ⟨k, hk⟩
      rw [h]; simp
    · have hni : (defectPoly v).natDegree < k :=
        lt_of_le_of_lt (defectPoly_natDegree_le v)
          (lt_of_lt_of_le (Nat.lt_succ_self cardinalM)
            (Nat.le_of_not_lt hk))
      rw [Polynomial.coeff_eq_zero_of_natDegree_lt hni]; simp
  have hvj : ∀ j : Fin (cardinalM + 1),
      v j = v 0 + (∑ l, cardinalD0 l * v l) * (node j : ℂ) := by
    intro j
    have h1 : (defectPoly v).eval (node j : ℂ) = 0 := by
      rw [hP, Polynomial.eval_zero]
    unfold defectPoly at h1
    rw [Polynomial.eval_sub, Polynomial.eval_sub,
      Polynomial.eval_finsetSum, Polynomial.eval_C,
      Polynomial.eval_mul, Polynomial.eval_X,
      Polynomial.eval_C] at h1
    have hterm : ∀ l : Fin (cardinalM + 1),
        (C (v l) * lagrangeBasis l).eval (node j : ℂ) =
          if l = j then v l else 0 := fun l => by
      rw [Polynomial.eval_mul, Polynomial.eval_C, lagrangeBasis_eval_node]
      by_cases hl : l = j <;> simp [hl]
    rw [Finset.sum_congr rfl (fun l _ => hterm l)] at h1
    rw [Finset.sum_ite_eq' Finset.univ j v,
      if_pos (Finset.mem_univ j)] at h1
    rw [sub_sub, sub_eq_zero] at h1
    rw [h1, mul_comm]
  exact ⟨v 0, ∑ l, cardinalD0 l * v l, hvj⟩

end Desert

end DevinoidCriterion
