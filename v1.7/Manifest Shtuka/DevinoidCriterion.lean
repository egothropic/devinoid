/-
DEVINOID CRITERION — the corpus's RH-equivalence in statements-only form.

Following the Alpöge `statements_only` discipline (audit:
LITERATURE-WALK.openai-math.md): every obligation is pinned down
precisely — the proven components carry real proofs; the open clause
is one honest `sorry` at the universal quantifier.

Proven here (no sorry):
  * `det_factor`          — det(I₂−M) = (M₁₁−1/2)/s   (factor attribution)
  * `uniform_kernel`      — B·1⃗ = 0 ⟹ (I−B)·1⃗ = 1⃗   (jet-conservation)
  * `resolvent_uniform`   — (I−B)⁻¹·1⃗ = 1⃗            (the empty read passes)
  * `e0_of_resolvent`     — e₀-pickoff = 1             (the desert's one)
  * `rh_of_confinement`   — equivalence ⟹ confinement closes RH (formal)
  * `door_squared`        — J² = −I  (the door in the seat plane, §21)
  * `eigenratio_of_ker`   — c₀ = −c₁/s (boundary log-derivative, §20)
  * `v4_signature`        — pairing dets (−1,−1,+1)  (root number's sign)
  * `door_antisymm`/`door_orthogonal`/`door_alt`/`door_order4`
                          — Jᵀ = −J; J·Jᵀ = I; x·Jx = 0; J⁴ = I
  * `door_unique`         — antisymmetric + A² = −I ⟹ A = ±J
                            (the band's chirality is FORCED, §29)
  * `pair_inv`/`pair_fixed_iff`
                          — s ↦ 1/2−s̄ is an involution, fixed iff σ = 1/4
                            (the crease, §0 geometry)
  * `weight_mirror`       — W(1/4−u+it) = W(1/4+u+it)·(z+n)^{4u}
                            — the pairing is an EXACT weight rescaling (§37)
  * `eigen_vieta`/`compound_factor`
                          — (λ₁−1)(λ₂−1) = det M − tr M + 1  (the compound
                            seat function Q, §33)
  * `mirror_quotient`/`seat_exact`
                          — μc − 1 = Q/(λcmp−1); Q = 0 ⟹ μc = 1 — at a
                            seat the landing is EXACT, no kiss (§33)
  * `first_order_eigen`   — λ′·(w·v) = w·B′·v — the one-inner-product
                            drift law behind δλ₀ = −2u·C (§41)
  * `fixedSet_eq`         — the pairing's fixed set IS the quarter line
  * `criterion_pointwise` — SeatLocus ⊆ FixedSet ⟺ the pointwise ∀ —
                            the object-form is not a weakening
  * `det_one_sub`/`disc_balance_gen`/`ep_iff_gen`
                          — generic 2×2 versions: `det(I−M) = 1−tr+det`;
                            given `det(I−M) = δ/s`, `Δ = (tr−2)² − 4δ/s`
                            and `EP ⟺ (λ_double−1)² = det(I−M)` — for
                            ANY M
  * `adSl2`/`ad_sl2_det`/`ad_sl2_det_at_ep`/`ad_sl2_det_one`/`ad_sl2_trace`
                          — the adjoint on `sl₂` (collision point 7,
                            AD-LIFT): `det(I−t·Ad) = (1−t)(1−ut+t²)`,
                            `u = (tr²−2δ)/δ` — the `{λ/μ, 1, μ/λ}`
                            object; at `tr² = 4δ` (EP) it is `(1−t)³`
  * `det_eq`/`disc_balance`/`ep_balance`/`ep_iff`
                          — the §60 perfect-square balance: the EP
                            condition is exactly `(λ_double−1)² = δ/s`
                            (the ghost-asymptote law, algebraic)
  * `parallel_iff`/`im_tr_iff`/`eigenim_characterization`
                          — the §56 shifted target: `Im tr = Im det = 0`
                            on the block ⟹ `δ = 1/s̄`
  * `hurwitz_pole_half`   — `(s−½)·ζ_H(2s,a) → 1/2` at s = 1/2 — the
                            analytic half of `desert_residue`, via
                            mathlib's `hurwitzZeta_residue_one`
                            composed with `u = 2s`
  * `zeta_sub_one_ext`    — `(s−1)ζ` extends ENTIRE (removable
                            singularity at `s = 1`, residue + Riemann)
  * `zeta_ext_eq`/`zeta_ext_at_one`
                          — an entire `Z` extending `(s−1)ζ` off
                            `Re > 1` agrees with it on `ℂ \ {1}`
                            (identity theorem) and `Z(1) = 1`
                            (residue + continuity)
  * `block_det`/`seat_iff_zeta`
                          — the read object is CONSTRUCTED:
                            `M₁₁ = e₀·(I−B)⁻¹a` a real matrix
                            resolvent; `det(I₂−M) = (M₁₁−½)/s` and
                            the seat bridge `M₁₁ = ½ ⟺ ζ(2s) = 0`
                            are theorems, not hypotheses
  * `criterion_equiv`     — RH ⟺ seat-locus ⊂ σ = 1/4  (PROVEN from
                            the named obligations +
                            `zeta_sub_one_ext`; `Re ≥ 1` closed by
                            `ζ ≠ 0` + `Z(1) = 1`)
  * `desert_residue`      — (s−½)·M₁₁ → ½ at the desert — IS the
                            `desert` obligation, named and pinned

v1.6 — the confinement decomposition (the contract layer):
  * `ConfinementObligations` — `tracked` + `rate`, the clause's
                            open content as named fields
  * `confinement_of_obligations` — tracked + rate ⟹ criterion,
                            by uniqueness of limits (squeeze on
                            `C·N^{−α}` → 0)
  * `abs_sub_le_tsum_increment`/`tsum_nat_rpow_tail`/
    `rate_of_increment_bound` — the summation machine:
                            per-atom `B·n^{−(p+1)}` increments ⟹
                            `B(p+1)/p·N^{−p}` tail
  * `rate_to_seat`        — the machine on `Re z`: distance to
                            the SEAT's real part
  * `seat_on_line_of_tail` — the atomic squeeze: ONE family's
                            line-bound ⟹ `s.re = 1/4`
  * `rate_of_seat_bound_and_anchor`/`anchor_of_rate`
                          — the equivalence, both directions:
                            `rate` per seat ⟺ anchor + increment
                            bound — quantified over the critical
                            set via `seat_iff_zeta`, `rate` is the
                            Riemann Hypothesis verbatim (the
                            campaign's terminal finding)
  * `Denomination`            — the doctrine as a TYPE: a sequence
                            minted by the accretion (`z N` a
                            seat-zero of `F.read N`); the contract's
                            domain is the generated universe, not
                            the ambient `ℕ → ℂ` (DENOMINATION stone:
                            the minting is forced-unique — companion
                            zeros die by N ~ 1600)
  * `ConfinementObligations F` — re-parameterized on the FAMILY
                            (denominationality is unstatable on a
                            stage): `tracked`/`rate` range over
                            `Denomination F`; `rate` at ∃-strength
  * `cauchy_rate_of_increment_bound` — the anchor-free core:
                            `|x_M − x_N| ≤ B(p+1)/p·N^{−p}` for
                            ALL `M ≥ N`, no limit invoked; the
                            defect sequence is Cauchy-at-rate,
                            and the field's residual is only the
                            limit's identification (`= 0`)
  * `rate_iff_pair_fixed` — the within-form: `rate` ⟺
                            `pair s = s` — the seat is its own
                            mirror on the crease; producing the
                            field = exhibiting the fixed point

Named obligations (`DevinoidObligations` — the port's contract, on
the constructed object — each numerically falsifiable):
  * `bulk_ne_zero`   — `det(I−B) ≠ 0` in-window    (corpus: the bulk
                       factor is invertible off the block)
  * `block_compression` — `det(I₂−M) = det(I−(I−B)⁻¹K)` (the block
                       IS the boundary resolvent compressed to its
                       range — the basis identification)
  * `spectral_zeros` — `det(I−L) = 0 ⟺ ζ(2s) = 0`, `L = B+K`
                       (corpus: the dynamical determinant's zeros are
                       the halved ζ-zeros — THE-POST-DEVINOID-RH v4;
                       the `det(I−B)·det(I₂−M)` product is no longer
                       hypothesized — PROVEN by Weinstein–Aronszajn,
                       `matrix_weinstein_aronszajn` +
                       `FredholmDet.det_factorization`)
  * `desert`         — `(s−½)·M₁₁ → ½` at `s = ½`  (corpus: §6,
                       `uniform_kernel` + `Res ζ = 1`)

Certification status of the named obligations (interval
arithmetic, outward-rounded, Rump residual `‖I−A·R‖∞ < 1`;
probes + finding docs in the corpus root):
  * `hInv`    `det(I−B(½)) ≠ 0`     — CERTIFIED, r ≤ 4.13e-28
              (CERT-RESIDUAL)
  * `hInvlim` `det(I−Blim(½)) ≠ 0`  — CERTIFIED, r ≤ 1.37e-3
              (CERT-HINVLIM: `A_lim = A_N(I−X)`, `X = S·ΔB`
              quasi-nilpotent, `ρ(X) = tr(X) ≈ −3e-14`)
  * `hmoment` @ `s = ρ₁/2`          — CERTIFIED, r ≤ 9.83e-1624
              (CERT-HMOMENT — the complex-s lift)
  * `E_B(s₀)` `det₂ᴮ′(s₀) ≠ 0`      — CERTIFIED,
              `|det₂ᴮ′| ≥ 0.0915` (CERT-EBDERIV — interval
              Euler–Maclaurin, Johansson Thm 1, for the
              divergent-regime columns at `Re s = 1/2`)
  * `desert`  — discharged on BOTH reads from certified input:
              `desert_residue_of_inv'` (cardinalRead, from `hInv`)
              and `desert_residue_of_inv_lim` +
              `cardinalObligationsJ` (readLim, from `hInvlim`);
              denominator hypotheses eliminated —
              `orbit_den_all`/`blim_den_all` are theorems
  * `bulk_ne_zero` ∀-window — measured; argument-principle
              route costed (`|tr(S·B′)| ~ 0.5–4`, ~2·10³
              pointwise certs); `t→∞` is Bohr almost-periodic —
              Jessen-type, no finite box
  * `a_pickoff` (`d0ᵀSa = 1`) — identified as the Fredholm-det
              residual; det-level named scalar
  * `contB_eq_hurwitzZeta` — the `UnitAddCircle`↔real parameter
              identification, now a theorem (ContinuumBlock)

Statements only (sorry = obligation, tier-marked):
  * `confinement`         — the universal quantifier   (certified t ≤ 50;
                                                        NOT derived — OPEN)
-/

import Mathlib
import Naturalpi.FredholmDet

namespace DevinoidCriterion

open Matrix Filter Topology

/-! ## Part A — proven components -/

/-- The pairing block's determinant — the factor-attribution identity.
For `M = [[M₁₁, −1/(2s)], [1, 1+1/s]]` we have
`det(I₂ − M) = (M₁₁ − 1/2)/s`. PROVEN. -/
theorem det_factor (M11 s : ℂ) (hs : s ≠ 0) :
    det !![1 - M11, 1 / (2 * s); -1, -1 / s] = (M11 - 1 / 2) / s := by
  rw [Matrix.det_fin_two]
  simp [Matrix.of_apply, Matrix.cons_val_zero, Matrix.cons_val_one]
  field_simp
  ring

/-- The uniform vector (the empty read), as a constant function. -/
def oneVec (n : ℕ) : Fin n → ℂ := Function.const _ 1

/-- **Jet-conservation.** The uniform mode is the bulk kernel:
`B·1⃗ = 0` ⟹ `(I−B)·1⃗ = 1⃗`. In the corpus: `Σ_j R_j(y) ≡ 0` makes the
`a`-column's uniform limit pass through the resolvent untouched. PROVEN. -/
theorem uniform_kernel {n : ℕ} (B : Matrix (Fin n) (Fin n) ℂ)
    (hB : B *ᵥ oneVec n = 0) : (1 - B) *ᵥ oneVec n = oneVec n := by
  rw [Matrix.sub_mulVec, Matrix.one_mulVec, hB, sub_zero]

/-- **The resolvent preserves the empty read** `(I−B)⁻¹·1⃗ = 1⃗`.
PROVEN — the killed-center mechanism: `ker B ∋ 1⃗`. -/
theorem resolvent_uniform {n : ℕ} (B : Matrix (Fin n) (Fin n) ℂ)
    (hB : B *ᵥ oneVec n = 0) [Invertible (1 - B)] :
    (1 - B)⁻¹ *ᵥ oneVec n = oneVec n := by
  have h1 := uniform_kernel B hB
  calc (1 - B)⁻¹ *ᵥ oneVec n
      = ((1 - B)⁻¹ * (1 - B)) *ᵥ oneVec n := by rw [← Matrix.mulVec_mulVec, h1]
    _ = 1 *ᵥ oneVec n := by rw [Matrix.inv_mul_of_invertible]
    _ = oneVec n := Matrix.one_mulVec _

/-- **The desert's one.** The e₀-pickoff of the resolvent on the empty
read: `e₀ᵀ(I−B)⁻¹1⃗ = 1`. PROVEN — the residue rigidity's scalar core. -/
theorem e0_of_resolvent {n : ℕ} (B : Matrix (Fin n) (Fin n) ℂ)
    (hB : B *ᵥ oneVec n = 0) [Invertible (1 - B)] (i0 : Fin n) :
    ((1 - B)⁻¹ *ᵥ oneVec n) i0 = 1 := by
  rw [resolvent_uniform B hB]; rfl

/-- **The door embedded in the seat plane.** The 2×2 binary-i
`J = [[0,−1],[1,0]]` squares to `−I` — the half-turn element of the
pairing `V₄` (det signature `(−1,−1,+1)`; THE-ZETA-CRITERION §21).
PROVEN. -/
theorem door_squared : !![(0:ℂ), -1; 1, 0] * !![(0:ℂ), -1; 1, 0] = -1 := by
  ext i j; fin_cases i <;> fin_cases j <;>
    simp [Matrix.mul_apply, Matrix.of_apply, Matrix.one_apply, Fin.sum_univ_two,
      Matrix.cons_val_zero, Matrix.cons_val_one, Matrix.head_cons]

/-- **The dual-root ratio — the door in the channel pair.** Any vector
in `ker(I₂−M)` obeys `c₀ = −c₁/s`: row 2 of the kernel equation alone
(`−c₀ − c₁/s = 0`), no seat condition needed. At a seat, where `c` is
the fused channel data `(φ(0), φ′(0))`, this is the boundary
log-derivative law `φ′(0)/φ(0) = −s` — the seat coordinate read off the
eigenfunction's own boundary slope (THE-ZETA-CRITERION §20–21,
measured `c₁/c₂ ≈ i/t` at all seats = the large-t asymptote of `−1/s`).
PROVEN. -/
theorem eigenratio_of_ker (M11 s : ℂ) (hs : s ≠ 0) (c : Fin 2 → ℂ)
    (hker : !![1 - M11, 1 / (2 * s); -1, -1 / s] *ᵥ c = 0) :
    c 0 = -(c 1) / s := by
  have h := congrFun hker 1
  simp only [Matrix.mulVec, dotProduct, Fin.sum_univ_two, Matrix.of_apply,
    Matrix.cons_val_zero, Matrix.cons_val_one, Matrix.cons_val_fin_one,
    Pi.zero_apply] at h
  field_simp at h ⊢
  linear_combination -h

/-! ### The door's chirality — the band is handed (§29)

Measured fact (THE-ZETA-CRITERION §28–29): the phase-free channel's
off-axis openings pair ASYMMETRICALLY — transversal crossings at
high-σ mirror to tangent dips at low-σ, dips stable under `M=60→100`
refinement; no crossings below σ ≈ 0.22; pair-sums straddle 1/2
without collapsing. The algebraic skeleton of that handedness is the
door `J = [[0,−1],[1,0]]`: antisymmetric (`Jᵀ = −J`), orthogonal,
alternating (`x·Jx = 0`) — and, the forcing content, the UNIQUE
antisymmetric square root of `−I` in dimension 2. -/

/-- The pairing group's determinant signature on the seat plane
`(u, t)`: the mirror `(u,t)↦(−u,t)` and the conjugate `(u,t)↦(u,−t)`
reverse orientation (det `−1`); their composite the half-turn `−I`
preserves it (det `+1`) — the `(−1,−1,+1)` the measured root number
carries (THE-ZETA-CRITERION §21). PROVEN. -/
theorem v4_signature :
    det !![(-1:ℂ), 0; 0, 1] = -1 ∧ det !![(1:ℂ), 0; 0, -1] = -1 ∧
      det !![(-1:ℂ), 0; 0, -1] = 1 := by
  refine ⟨?_, ?_, ?_⟩ <;>
    rw [Matrix.det_fin_two] <;>
    simp [Matrix.of_apply, Matrix.cons_val_zero, Matrix.cons_val_one]

/-- The door is antisymmetric: `Jᵀ = −J`. The channel pair's coupling
carries a sign — the algebraic seed of the band's measured chirality
(transversal high-σ ⟷ tangent low-σ, §29). PROVEN. -/
theorem door_antisymm :
    (!![(0:ℂ), -1; 1, 0]).transpose = -!![(0:ℂ), -1; 1, 0] := by
  ext i j; fin_cases i <;> fin_cases j <;>
    simp [Matrix.transpose_apply, Matrix.neg_apply, Matrix.of_apply,
      Matrix.cons_val_zero, Matrix.cons_val_one]

/-- The door is an oriented rotation — antisymmetric AND orthogonal:
`J·Jᵀ = I`. The chirality is a handed quarter-turn, not a reflection
(det `+1`, cf. `v4_signature`'s half-turn). PROVEN. -/
theorem door_orthogonal :
    !![(0:ℂ), -1; 1, 0] * (!![(0:ℂ), -1; 1, 0]).transpose = 1 := by
  rw [door_antisymm, mul_neg, door_squared, neg_neg]

/-- The door's alternating law: every channel vector is orthogonal to
its door-image, `x·(Jx) = 0`. The quadrature lock `c ∝ (1,−it)` in
algebraic form — the seat eigenfunction's channel pair sits exactly in
this `i`-relation (§20–21). PROVEN. -/
theorem door_alt (x : Fin 2 → ℂ) :
    x ⬝ᵥ (!![(0:ℂ), -1; 1, 0] *ᵥ x) = 0 := by
  simp only [dotProduct, Matrix.mulVec, Fin.sum_univ_two, Matrix.of_apply,
    Matrix.cons_val_zero, Matrix.cons_val_one, Matrix.cons_val_fin_one]
  ring

/-- The door is a quarter-turn: `J⁴ = I` — the oriented square root of
the half-turn, order 4 (the chirality's phase). PROVEN. -/
theorem door_order4 :
    !![(0:ℂ), -1; 1, 0] * !![(0:ℂ), -1; 1, 0] * !![(0:ℂ), -1; 1, 0] *
      !![(0:ℂ), -1; 1, 0] = 1 := by
  rw [mul_assoc, door_squared]; simp

/-- **The door is forced.** Any antisymmetric `2×2` squaring to `−I`
is `±J` — a channel pair's antisymmetric involutive pairing has exactly
two chiralities, both the door's. The band's handedness is not a
choice: it is the unique such structure a 2-channel antisymmetric
pairing can carry (THE-ZETA-CRITERION §29). PROVEN. -/
theorem door_unique (A : Matrix (Fin 2) (Fin 2) ℂ)
    (hskew : A.transpose = -A) (hsq : A * A = -1) :
    A = !![(0:ℂ), -1; 1, 0] ∨ A = !![(0:ℂ), 1; -1, 0] := by
  have key : ∀ i j : Fin 2, A i j = -(A j i) := by
    intro i j
    have h := congrFun (congrFun hskew j) i
    simpa [Matrix.transpose_apply, Matrix.neg_apply] using h
  have hdiag : ∀ i : Fin 2, A i i = 0 := by
    intro i
    have h := key i i
    linear_combination h / 2
  have h10 : A 1 0 = -(A 0 1) := key 1 0
  have h01sq : A 0 1 * A 0 1 = 1 := by
    have h : A 0 0 * A 0 0 + A 0 1 * A 1 0 = -1 := by
      have h' := congrFun (congrFun hsq 0) 0
      simpa [Matrix.mul_apply, Fin.sum_univ_two, Matrix.neg_apply] using h'
    rw [hdiag 0, h10] at h
    linear_combination -h
  have h01 : A 0 1 = 1 ∨ A 0 1 = -1 := by
    have h2 : (A 0 1) ^ 2 = 1 := by rw [pow_two]; exact h01sq
    exact sq_eq_one_iff.mp h2
  have e : A = !![A 0 0, A 0 1; A 1 0, A 1 1] := by
    ext i j; fin_cases i <;> fin_cases j <;>
      simp [Matrix.of_apply, Matrix.cons_val_zero, Matrix.cons_val_one]
  rcases h01 with h | h
  · right
    have h1 : A 1 0 = -1 := by rw [h10, h]
    rw [hdiag 0, hdiag 1, h, h1] at e
    exact e
  · left
    have h1 : A 1 0 = 1 := by rw [h10, h, neg_neg]
    rw [hdiag 0, hdiag 1, h, h1] at e
    exact e

/-! ### The mechanism layer — the pairing is an exact rescaling (§§33–41)

The chiral band's analytic content, in algebra: the mirror `s ↦ 1/2−s̄`
is an involution whose fixed set is the crease `σ = 1/4`; its action on
the weight matrix `W_{i,n}(s) = (z_i+n)^{−2s}` is a pure entrywise
rescaling — exact, not asymptotic. The seat function `Q` is the
compound of both root deviations, and the kiss is its quotient against
the companion's deviation. The drift field is one inner product. -/

/-- The pairing on the `s`-plane (§0): `s ↦ s* = 1/2 − s̄`. -/
noncomputable def pair (s : ℂ) : ℂ := (1 / 2 : ℂ) - star s

/-- The pairing is an involution. PROVEN. -/
theorem pair_inv (s : ℂ) : pair (pair s) = s := by
  simp [pair]

/-- The pairing's fixed set is the crease: `pair s = s` iff `σ = 1/4`.
PROVEN — `s + s̄ = 2·Re s`. -/
theorem pair_fixed_iff (s : ℂ) : pair s = s ↔ s.re = 1 / 4 := by
  constructor
  · intro h
    have hr := congrArg Complex.re h
    simp [pair] at hr
    linarith
  · intro h
    apply Complex.ext
    · simp [pair, h]; ring
    · simp [pair]

/-- **The exact weight-mirror law** (§37): for `W_{i,n}(s) = (z_i+n)^{−2s}`,
mirroring about `σ = 1/4` rescales each entry by the exact factor
`(z_i+n)^{4u}` — the pairing defect begins downstream of `W` (the
resolvent fails to commute the shared rescaling). PROVEN. -/
theorem weight_mirror (x u t : ℝ) (hx : x ≠ 0) :
    (x : ℂ) ^ (-2 * ((1 / 4 : ℂ) - u + Complex.I * t)) =
      (x : ℂ) ^ (-2 * ((1 / 4 : ℂ) + u + Complex.I * t)) *
        (x : ℂ) ^ (4 * (u : ℂ)) := by
  have hsplit : (-2 : ℂ) * ((1 / 4 : ℂ) - u + Complex.I * t) =
      -2 * ((1 / 4 : ℂ) + u + Complex.I * t) + 4 * (u : ℂ) := by
    ring
  rw [hsplit, Complex.cpow_add _ _ (Complex.ofReal_ne_zero.mpr hx)]

/-- **Vieta for the 2×2 char poly** (§33): the characteristic polynomial
of a `2×2` matrix is `X² − (tr M)X + det M`; two distinct roots
`λ₁, λ₂` therefore satisfy `λ₁ + λ₂ = tr M`, `λ₁·λ₂ = det M`.
PROVEN. -/
theorem eigen_vieta (M : Matrix (Fin 2) (Fin 2) ℂ) (l₁ l₂ : ℂ)
    (h1 : l₁ ^ 2 - M.trace * l₁ + M.det = 0)
    (h2 : l₂ ^ 2 - M.trace * l₂ + M.det = 0)
    (hne : l₁ ≠ l₂) :
    l₁ + l₂ = M.trace ∧ l₁ * l₂ = M.det := by
  have hsub : (l₁ - l₂) * (l₁ + l₂ - M.trace) = 0 := by
    linear_combination h1 - h2
  rcases mul_eq_zero.mp hsub with h | h
  · exact absurd (sub_eq_zero.mp h) hne
  · have hsum : l₁ + l₂ = M.trace := sub_eq_zero.mp h
    refine ⟨hsum, ?_⟩
    have h2' : l₂ = M.trace - l₁ := by linear_combination hsum
    rw [h2']; linear_combination -h1

/-- **The compound seat function** (§33): `Q = det M − tr M + 1` is
literally the product of both root deviations from `+1`.
PROVEN. -/
theorem compound_factor (M : Matrix (Fin 2) (Fin 2) ℂ) (l₁ l₂ : ℂ)
    (h1 : l₁ ^ 2 - M.trace * l₁ + M.det = 0)
    (h2 : l₂ ^ 2 - M.trace * l₂ + M.det = 0)
    (hne : l₁ ≠ l₂) :
    (l₁ - 1) * (l₂ - 1) = M.det - M.trace + 1 := by
  obtain ⟨hsum, hprod⟩ := eigen_vieta M l₁ l₂ h1 h2 hne
  linear_combination hprod - hsum

/-- **The mirror quotient** (§33): the mirrored landing root's
deviation is the compound divided by the companion's deviation,
`μc − 1 = Q/(λcmp−1)` — with `λcmp−1 ≈ −1/2`, the kiss is `≈ −2Q`.
PROVEN. -/
theorem mirror_quotient {Q μc lc : ℂ} (hQ : (μc - 1) * (lc - 1) = Q)
    (hne : lc - 1 ≠ 0) : μc - 1 = Q / (lc - 1) := by
  rw [← hQ, mul_div_cancel_right₀ _ hne]

/-- **At a seat the landing is exact** (§§33–34): `Q = 0` forces the
landing root to `+1` — no kiss. PROVEN. -/
theorem seat_exact {Q μc lc : ℂ} (hQ : (μc - 1) * (lc - 1) = Q)
    (h0 : Q = 0) (hne : lc - 1 ≠ 0) : μc = 1 := by
  have h : μc - 1 = 0 := by rw [mirror_quotient hQ hne, h0, zero_div]
  exact sub_eq_zero.mp h

/-! ### The mechanism layer's algebra (v1.5 §§56–60)

The union paper's derived results as exact `2×2` complex algebra on
the pairing block `M = [[M₁₁, −1/(2s)], [1, 1+1/s]]` — with
`tr = M₁₁ + 1 + 1/s`, `det = M₁₁(1+1/s) + 1/(2s)`, and
`det(I−M) = (M₁₁−1/2)/s` (`det_factor`). All proven. -/

/-- **§60 — det from det_factor:** `det M = tr M − 1 + δ/s`. -/
theorem det_eq (M11 s : ℂ) (hs : s ≠ 0) :
    M11*(1+1/s) + 1/(2*s) = (M11 + 1 + 1/s) - 1 + (M11 - 1/2)/s := by
  field_simp; ring

/-- **§60 — `det(I₂−M) = 1 − tr M + det M` for ANY `2×2`** —
the generic half of the balance; `det_factor` is its block
incarnation. PROVEN. -/
theorem det_one_sub (M : Matrix (Fin 2) (Fin 2) ℂ) :
    det (1 - M) = 1 - M.trace + M.det := by
  rw [Matrix.det_fin_two, Matrix.det_fin_two]
  simp [Matrix.trace, Fin.sum_univ_two]
  ring

/-- **§60 — the perfect-square balance, generic `2×2`.** For ANY
`M` with `det(I−M) = δ/s`, the discriminant is
`Δ = (tr−2)² − 4δ/s`. PROVEN. -/
theorem disc_balance_gen (M : Matrix (Fin 2) (Fin 2) ℂ) (s δ : ℂ)
    (h : det (1 - M) = δ / s) :
    M.trace^2 - 4*M.det = (M.trace - 2)^2 - 4*(δ/s) := by
  have hd : M.det = M.trace - 1 + δ/s := by
    have h1 := det_one_sub M
    rw [h] at h1
    linear_combination -h1
  rw [hd]; ring

/-- **§60 — the perfect-square balance.** The discriminant is
`Δ = tr² − 4·det = (tr−2)² − 4δ/s` where `δ = M₁₁ − 1/2`. -/
theorem disc_balance (M11 s : ℂ) (hs : s ≠ 0) :
    (M11 + 1 + 1/s)^2 - 4*(M11*(1+1/s) + 1/(2*s))
      = (M11 + 1 + 1/s - 2)^2 - 4*((M11 - 1/2)/s) := by
  field_simp; ring

/-- **§60 — the ghost-asymptote identity:** `(λ_double − 1)² − δ/s`
is exactly `Δ/4` for the double root `λ_double = tr/2`. -/
theorem ep_balance (M11 s : ℂ) (hs : s ≠ 0) :
    ((M11 + 1 + 1/s)/2 - 1)^2 - (M11 - 1/2)/s
      = ((M11 + 1 + 1/s)^2 - 4*(M11*(1+1/s) + 1/(2*s)))/4 := by
  field_simp; ring

/-- **§60 — the EP condition as equivalence:** a collision `Δ = 0`
is exactly `(λ_double − 1)² = δ/s`. PROVEN. -/
theorem ep_iff (M11 s : ℂ) (hs : s ≠ 0) :
    ((M11 + 1 + 1/s)/2 - 1)^2 = (M11 - 1/2)/s ↔
      (M11 + 1 + 1/s)^2 - 4*(M11*(1+1/s) + 1/(2*s)) = 0 := by
  constructor
  · intro h
    have h0 : ((M11 + 1 + 1/s)/2 - 1)^2 - (M11 - 1/2)/s = 0 :=
      sub_eq_zero.mpr h
    rw [ep_balance M11 s hs] at h0
    exact ((div_eq_zero_iff).mp h0).resolve_right (by norm_num)
  · intro h
    have h0 : ((M11 + 1 + 1/s)^2 - 4*(M11*(1+1/s) + 1/(2*s)))/4 = 0 := by
      rw [h]; norm_num
    rw [← ep_balance M11 s hs] at h0
    exact sub_eq_zero.mp h0

/-- **§60 — the EP condition, generic `2×2`:** a collision
`Δ = 0` is exactly `(λ_double − 1)² = det(I−M)` for ANY `M`
(the block case specializes `det(I−M) = δ/s` via `det_factor`).
PROVEN. -/
theorem ep_iff_gen (M : Matrix (Fin 2) (Fin 2) ℂ) :
    (M.trace/2 - 1)^2 = det (1 - M) ↔
      M.trace^2 - 4*M.det = 0 := by
  rw [det_one_sub M]
  constructor <;> intro h
  · linear_combination 4 * h
  · linear_combination h / 4

/-- **AD-LIFT — the adjoint of a `2×2` block on `sl₂`** (collision
point 7, `AD-LIFT.finding.md`): `X ↦ M·X·M⁻¹` preserves traceless
matrices; in the basis `{E₁₂, E₂₁, E₁₁−E₂₂}` its matrix is
`δ⁻¹·!![a², −b², −2ab; −c², d², 2cd; −ac, bd, ad+bc]`,
`δ = det M`. The GL(3)-side object lives on the operator already. -/
noncomputable def adSl2 (a b c d δ : ℂ) : Matrix (Fin 3) (Fin 3) ℂ :=
  δ⁻¹ • !![a^2, -b^2, -2*a*b;
           -c^2, d^2, 2*c*d;
           -a*c, b*d, a*d+b*c]

/-- **AD-LIFT — the adjoint Fredholm determinant.** For
`δ = ad−bc ≠ 0`,
`det(I₃ − t·Ad) = (1−t)·(1 − u·t + t²)`, `u = (tr² − 2δ)/δ` —
the degree-3 adjoint object: one guaranteed `+1` (the ζ channel)
plus the ratio pair `{λ/μ, μ/λ}` (roots of `X² − uX + 1`, since
`λ/μ + μ/λ = (λ²+μ²)/λμ = (tr²−2δ)/δ`). PROVEN. -/
theorem ad_sl2_det (a b c d t δ : ℂ) (hδ : δ ≠ 0)
    (hd : δ = a*d - b*c) :
    (1 - t • adSl2 a b c d δ).det =
      (1 - t) * (1 - ((a+d)^2 - 2*δ)/δ * t + t^2) := by
  subst hd
  rw [adSl2]
  rw [Matrix.det_fin_three]
  simp only [Matrix.sub_apply, Matrix.smul_apply, Matrix.one_apply,
    Matrix.of_apply, Matrix.cons_val_zero, Matrix.cons_val_one,
    Matrix.cons_val_two, Matrix.head_cons, Matrix.tail_cons]
  norm_num [Fin.ext_iff]
  field_simp
  ring

/-- **AD-LIFT — the EP triple-collision.** At `tr² = 4·det` (the EP
condition `Δ = 0`), `det(I − t·Ad|sl₂) = (1−t)³`: the GL(2)
discriminant-zero read as a triple `+1` on the GL(3) side — the
EP lattice IS the adjoint's unit locus at `+1`. PROVEN. -/
theorem ad_sl2_det_at_ep (a b c d t δ : ℂ) (hδ : δ ≠ 0)
    (hd : δ = a*d - b*c) (hep : (a+d)^2 = 4*δ) :
    (1 - t • adSl2 a b c d δ).det = (1 - t)^3 := by
  rw [ad_sl2_det a b c d t δ hδ hd]
  have hu : ((a+d)^2 - 2*δ)/δ = 2 := by rw [hep]; field_simp; ring
  rw [hu]; ring

/-- **AD-LIFT — the door endpoint.** At `tr = 0` (`λ = −μ` — the
binary-i configuration `J`), `det(I − t·Ad|sl₂) = (1−t)(1+t)²`: the
door is the `u = −2` endpoint of the tempered interval `[−2,2]`,
dual to the ghost EPs at `u = +2`. PROVEN. -/
theorem ad_sl2_det_at_door (a b c d t δ : ℂ) (hδ : δ ≠ 0)
    (hd : δ = a*d - b*c) (hdoor : a + d = 0) :
    (1 - t • adSl2 a b c d δ).det = (1 - t) * (1 + t)^2 := by
  rw [ad_sl2_det a b c d t δ hδ hd]
  have hu : ((a+d)^2 - 2*δ)/δ = -2 := by rw [hdoor]; field_simp; ring
  rw [hu]; ring

/-- **AD-LIFT — the ratio pair is `u`-valued.** For eigenvalues
`l₁, l₂` of a `2×2` (`l₁+l₂ = tr`, `l₁·l₂ = δ`), the ratio sum
`l₁/l₂ + l₂/l₁ = (tr² − 2δ)/δ = u` — so `X² − uX + 1`'s roots are
exactly `l₁/l₂, l₂/l₁`: the `Ad|sl₂` spectrum IS `{λ/μ, 1, μ/λ}`.
PROVEN. -/
theorem ad_sl2_ratio (l₁ l₂ tr δ : ℂ) (hδ : δ ≠ 0)
    (hs : l₁ + l₂ = tr) (hp : l₁ * l₂ = δ) :
    l₁/l₂ + l₂/l₁ = (tr^2 - 2*δ)/δ := by
  subst tr; subst δ
  have h1 : l₁ ≠ 0 := fun h => hδ (by rw [h]; ring)
  have h2 : l₂ ≠ 0 := fun h => hδ (by rw [h]; ring)
  field_simp
  ring

/-- **AD-LIFT — `Ad(J)` explicitly.** The binary-i matrix
`J = !![0,−1; 1,0]` (`tr = 0`, `det = 1`) has adjoint
`!![0,−1,0; −1,0,0; 0,0,−1]` on `sl₂` — the door's adjoint is an
involution with spectrum `{−1, 1, −1}`: the corpus's `v4_signature`
`(−1,−1,+1)` multiset on the GL(3) side. PROVEN (defeq). -/
theorem ad_sl2_of_door :
    adSl2 0 (-1) 1 0 1 = !![(0:ℂ),-1,0; -1,0,0; 0,0,-1] := by
  ext i j; fin_cases i <;> fin_cases j <;>
    simp [adSl2] <;> norm_num

/-- **AD-LIFT — `Ad|sl₂` is unimodular:** `det(Ad) = 1`, the product
`λ/μ · 1 · μ/λ`. PROVEN. -/
theorem ad_sl2_det_one (a b c d δ : ℂ) (hδ : δ ≠ 0)
    (hd : δ = a*d - b*c) :
    (adSl2 a b c d δ).det = 1 := by
  subst hd
  rw [adSl2, Matrix.det_smul, Matrix.det_fin_three]
  simp only [Fintype.card_fin, Fin.isValue, Matrix.of_apply,
    Matrix.cons_val_zero, Matrix.cons_val_one, Matrix.cons_val_two,
    Matrix.head_cons, Matrix.tail_cons]
  field_simp
  ring

/-- **AD-LIFT — `Ad|sl₂`'s trace is `1 + u`:** `(tr² − δ)/δ =
1 + (λ/μ + μ/λ)` — the `{λ/μ, 1, μ/λ}` spectrum. PROVEN. -/
theorem ad_sl2_trace (a b c d δ : ℂ) (hδ : δ ≠ 0)
    (hd : δ = a*d - b*c) :
    (adSl2 a b c d δ).trace = ((a+d)^2 - δ)/δ := by
  subst hd
  have ht : (adSl2 a b c d (a*d - b*c)).trace =
      (a*d - b*c)⁻¹ * (a^2 + d^2 + a*d + b*c) := by
    rw [adSl2, Matrix.trace, Fin.sum_univ_three]
    simp only [Matrix.diag_apply, Matrix.smul_apply,
      Matrix.of_apply, Matrix.cons_val_zero, Matrix.cons_val_one,
      Matrix.cons_val_two, Matrix.head_cons, Matrix.tail_cons]
    ring
  rw [ht]
  field_simp
  ring

/-- **§56 — `δ ∥ s`:** `(δ/s).im = 0` iff `δ` is a real multiple of
`s` (the `Im det = 0` clause read through `det_factor`; the
`s.im = 0` case is degenerate — our window has `t ≥ 5`). -/
theorem parallel_iff (s δ : ℂ) (hs : s ≠ 0) (hsi : s.im ≠ 0) :
    (δ/s).im = 0 ↔ ∃ r : ℝ, δ = r * s := by
  have hn : (s.normSq : ℝ) ≠ 0 :=
    ne_of_gt (Complex.normSq_pos.mpr hs)
  have him : (δ/s).im * s.normSq = s.re * δ.im - δ.re * s.im := by
    rw [div_eq_mul_inv, Complex.mul_im, Complex.inv_im, Complex.inv_re]
    field_simp; ring
  constructor
  · intro h
    have hcross : s.re * δ.im - δ.re * s.im = 0 := by
      have h' := congrArg (· * s.normSq) h
      rw [him] at h'
      simpa using h'
    refine ⟨δ.im / s.im, Complex.ext ?_ ?_⟩
    · simp only [Complex.mul_re, Complex.ofReal_re, Complex.ofReal_im,
                 mul_zero, sub_zero]
      field_simp
      linarith [hcross]
    · simp only [Complex.mul_im, Complex.ofReal_im, mul_zero,
                 Complex.ofReal_re, add_zero]
      field_simp
      ring
  · rintro ⟨r, rfl⟩
    rw [mul_div_cancel_right₀ _ hs]
    simp [Complex.ofReal_im]

/-- **§56 — `Im tr = 0` read on the block:** the `1/s` channel's
imaginary part is `-s.im/|s|²`, so `Im tr = 0` ⟺
`Im δ = s.im/|s|²`. -/
theorem im_tr_iff (M11 s : ℂ) (hs : s ≠ 0) :
    (M11 + 1 + 1/s).im = 0 ↔ (M11 - 1/2).im * s.normSq = s.im := by
  have hn : (s.normSq : ℝ) ≠ 0 :=
    ne_of_gt (Complex.normSq_pos.mpr hs)
  have h1 : (1/s : ℂ).im = -s.im / s.normSq := by
    rw [one_div, Complex.inv_im]
  have hM : (M11 - 1/2 : ℂ).im = M11.im := by simp
  rw [Complex.add_im, Complex.add_im, h1, Complex.one_im,
      add_zero, hM]
  constructor
  · intro h
    field_simp at h
    linarith
  · intro h
    field_simp
    field_simp at h
    linarith

/-- **The desert's pole, scalar form** (the analytic half of
`desert_residue`): `Res_{s=1/2} ζ(2s, a) = 1/2` — the Hurwitz
column's pole the block reads at `s → 1/2`. (The corpus's column
carries the real-parameter `ζ(2s, zi+1)`; the unit-circle
parameter shift `ζ(s,a+1) = ζ(s,a) − a^{−s}` differs by an
entire term — same residue.) PROVEN — mathlib's Hurwitz
residue composed with `u = 2s`. The residual obligation in
`desert_residue` is ONLY the operator port. -/
theorem hurwitz_pole_half (a : UnitAddCircle) :
    Tendsto (fun s ↦ (s - 1/2) * HurwitzZeta.hurwitzZeta a (2*s))
      (𝓝[≠] (1/2 : ℂ)) (𝓝 (1/2 : ℂ)) := by
  have hc : Tendsto (fun s : ℂ ↦ 2*s) (𝓝[≠] (1/2 : ℂ))
      (𝓝[≠] (1 : ℂ)) := by
    have hcont : Tendsto (fun s : ℂ ↦ 2*s) (𝓝 (1/2 : ℂ))
        (𝓝 (1 : ℂ)) := by
      have h' : ContinuousAt (fun s : ℂ ↦ 2*s) (1/2) := by fun_prop
      have e : 𝓝 ((fun s : ℂ ↦ 2*s) (1/2)) = 𝓝 (1 : ℂ) := by
        congr 1
        show (2 : ℂ) * (1/2) = 1
        norm_num
      unfold ContinuousAt at h'
      rw [e] at h'
      exact h'
    refine tendsto_nhdsWithin_of_tendsto_nhds_of_eventually_within _
        (hcont.mono_left nhdsWithin_le_nhds) ?_
    filter_upwards [self_mem_nhdsWithin] with s hs
    show 2 * s ∈ ({1}ᶜ : Set ℂ)
    rw [Set.mem_compl_singleton_iff]
    intro h1
    exact Set.mem_compl_singleton_iff.mp hs
        (by linear_combination h1/2)
  have h2 := (HurwitzZeta.hurwitzZeta_residue_one a).comp hc
  have h3 := h2.div_const (2 : ℂ)
  refine h3.congr' ?_
  filter_upwards with s
  simp only [Function.comp_apply]
  ring

/-- **§56 — the eigen-Im characterization.** On the pairing block,
`Im tr = 0 ∧ Im det = 0` force the seat-deviation to the shifted
target `δ = 1/s̄` — the same scalar as the seat's `δ = 0`, at the
conjugated circle-inversion of `s`. PROVEN (the `Im det` clause
enters through `det_eq` + `parallel_iff`). -/
theorem eigenim_characterization (M11 s : ℂ) (hs : s ≠ 0)
    (hsi : s.im ≠ 0)
    (htr : (M11 + 1 + 1/s).im = 0)
    (hdet : (M11*(1+1/s) + 1/(2*s)).im = 0) :
    M11 - 1/2 = (star s)⁻¹ := by
  have hn : (s.normSq : ℝ) ≠ 0 :=
    ne_of_gt (Complex.normSq_pos.mpr hs)
  -- Im det = Im tr + Im(δ/s) via det_eq → Im(δ/s) = 0 → δ ∥ s
  have hde : M11*(1+1/s) + 1/(2*s)
      = (M11 + 1 + 1/s) - 1 + (M11 - 1/2)/s := det_eq M11 s hs
  rw [hde] at hdet
  have hds : ((M11 - 1/2)/s).im = 0 := by
    have htr' := htr
    simp only [Complex.add_im, Complex.one_im, one_div,
               Complex.inv_im, add_zero] at htr'
    have hdet' := hdet
    simp only [Complex.add_im, Complex.sub_im, Complex.one_im,
               sub_zero, one_div, Complex.inv_im, add_zero] at hdet'
    linarith
  obtain ⟨r, hr⟩ := (parallel_iff s (M11 - 1/2) hs hsi).mp hds
  -- Im tr = 0 gives Im δ = s.im/|s|², hence r = 1/|s|²
  have him : (M11 - 1/2).im * s.normSq = s.im :=
    (im_tr_iff M11 s hs).mp htr
  have hr2 : r = (s.normSq)⁻¹ := by
    have hri : (M11 - 1/2).im = r * s.im := by
      rw [hr]; simp [Complex.mul_im]
    have hre : r * s.normSq = 1 := by
      have e : r * s.im * s.normSq = s.im * (r * s.normSq) := by ring
      have e' : s.im * (r * s.normSq) = s.im * 1 := by
        rw [mul_one, ← e, ← hri]; exact him
      exact mul_left_cancel₀ hsi e'
    field_simp
    linear_combination hre
  rw [hr, hr2]
  have hstar : (star s)⁻¹ = s * ((s.normSq)⁻¹ : ℝ) := by
    simp only [Complex.star_def, Complex.inv_def,
               Complex.conj_conj, Complex.normSq_conj]
  rw [hstar]
  ring

/-- **First-order eigenvalue response** (§§38–41): for a smooth family
`B(σ)` with right eigenpair `Bv = λv` and left `wᵀB = λwᵀ`, the
eigenvalue's drift obeys `λ′·(w·v) = w·B′·v` — the chiral field is one
inner product (`δλ₀ = −2u·C`, `C = w₀·(W∘ln(z+n))·R·v₀` in the corpus).
PROVEN — differentiate the eigen-equation and contract with `w`; the
`w·B·v′` term absorbs by the left eigenrelation. -/
theorem first_order_eigen {n : ℕ}
    (B : ℝ → Matrix (Fin n) (Fin n) ℂ)
    (v w : ℝ → (Fin n → ℂ)) (lam : ℝ → ℂ) (σ : ℝ)
    (hB : DifferentiableAt ℝ B σ)
    (hv : DifferentiableAt ℝ v σ)
    (hlam : DifferentiableAt ℝ lam σ)
    (heig : ∀ τ, B τ *ᵥ v τ = lam τ • v τ)
    (hleft : w σ ᵥ* B σ = lam σ • w σ) :
    w σ ⬝ᵥ (deriv B σ *ᵥ v σ) = deriv lam σ * (w σ ⬝ᵥ v σ) := by
  have hBij : ∀ i j, DifferentiableAt ℝ (fun τ ↦ B τ i j) σ :=
    fun i j ↦ differentiableAt_pi.mp (differentiableAt_pi.mp hB i) j
  have hvj : ∀ j, DifferentiableAt ℝ (fun τ ↦ v τ j) σ :=
    fun j ↦ differentiableAt_pi.mp hv j
  -- differentiate the eigen-equation pointwise at σ
  have hder : deriv (fun τ ↦ B τ *ᵥ v τ) σ =
      deriv (fun τ ↦ lam τ • v τ) σ := by
    have hf : (fun τ ↦ B τ *ᵥ v τ) = (fun τ ↦ lam τ • v τ) := funext heig
    rw [hf]
  -- entrywise differentiability of the product (function-space sums)
  have hentry : ∀ i, DifferentiableAt ℝ (fun τ ↦ (B τ *ᵥ v τ) i) σ := by
    intro i
    have e : (fun τ ↦ (B τ *ᵥ v τ) i) =
        ∑ j, (fun τ ↦ B τ i j) * (fun τ ↦ v τ j) := by
      funext τ
      simp only [Matrix.mulVec_apply_eq_sum, Finset.sum_apply, Pi.mul_apply]
    rw [e]
    exact DifferentiableAt.sum (fun j _ ↦ (hBij i j).mul (hvj j))
  have hmul : deriv (fun τ ↦ B τ *ᵥ v τ) σ =
      deriv B σ *ᵥ v σ + B σ *ᵥ deriv v σ := by
    funext i
    rw [Pi.add_apply]
    rw [congrFun (deriv_pi hentry) i]
    have e : (fun τ ↦ (B τ *ᵥ v τ) i) =
        ∑ j, (fun τ ↦ B τ i j) * (fun τ ↦ v τ j) := by
      funext τ
      simp only [Matrix.mulVec_apply_eq_sum, Finset.sum_apply, Pi.mul_apply]
    rw [e, deriv_sum (fun j _ ↦ (hBij i j).mul (hvj j)),
        Matrix.mulVec_apply_eq_sum, Matrix.mulVec_apply_eq_sum]
    trans ∑ j, ((deriv B σ) i j * v σ j + B σ i j * (deriv v σ) j)
    · apply Finset.sum_congr rfl
      intro j _
      have hdB : deriv (fun τ ↦ B τ i j) σ = (deriv B σ) i j := by
        have h1 : (deriv B σ) i j = (deriv (fun τ ↦ B τ i) σ) j :=
          congrFun (congrFun (deriv_pi (fun k ↦ differentiableAt_pi.mp hB k)) i) j
        have h2 : (deriv (fun τ ↦ B τ i) σ) j = deriv (fun τ ↦ B τ i j) σ :=
          congrFun (deriv_pi (hBij i)) j
        exact h2.symm.trans h1.symm
      have hdv : deriv (fun τ ↦ v τ j) σ = (deriv v σ) j :=
        (congrFun (deriv_pi hvj) j).symm
      rw [deriv_mul (hBij i j) (hvj j), hdB, hdv]
    · exact Finset.sum_add_distrib
  have hsmul : deriv (fun τ ↦ lam τ • v τ) σ =
      lam σ • deriv v σ + deriv lam σ • v σ :=
    (hlam.hasDerivAt.smul hv.hasDerivAt).deriv
  -- contract the differentiated equation with the left eigenvector
  have key := hder
  rw [hmul, hsmul] at key
  have hk := congrArg (fun x ↦ w σ ⬝ᵥ x) key
  rw [dotProduct_add, dotProduct_add, dotProduct_smul, dotProduct_smul,
      smul_eq_mul, smul_eq_mul] at hk
  -- hk : w·B'v + w·(B·v') = λ·(w·v') + λ'·(w·v'); absorb w·B·v' via left
  have hAbs : w σ ⬝ᵥ (B σ *ᵥ deriv v σ) = lam σ * (w σ ⬝ᵥ deriv v σ) := by
    rw [Matrix.dotProduct_mulVec, hleft, smul_dotProduct, smul_eq_mul]
  rw [hAbs] at hk
  linear_combination hk

/-! ## Part B — the criterion (statements only) -/

/-- The corpus's read object — CONSTRUCTED, not abstract: `B` is the
collocated transfer-matrix family, `a` the inhomogeneity, and `M₁₁`
is literally `e₀·(I−B)⁻¹·a` — the resolvent entry of the transfer-
operator approximant (THE-PAIRING-ANATOMY), pickoff at node 0 — the
desert node. The obligations below pin what a choice of `(B, a)`
must deliver; they are checkable against the instrument's actual
61×61 family. -/
structure DevinoidRead where
  n : ℕ
  B : ℂ → Matrix (Fin (n + 1)) (Fin (n + 1)) ℂ
  a : ℂ → Fin (n + 1) → ℂ
  b : ℂ → Fin (n + 1) → ℂ
  e0 : Fin (n + 1) → ℂ
  d0 : Fin (n + 1) → ℂ

/-- The resolvent `S = (I−B)⁻¹`. -/
noncomputable def DevinoidRead.S (R : DevinoidRead) (s : ℂ) :
    Matrix (Fin (R.n + 1)) (Fin (R.n + 1)) ℂ :=
  (1 - R.B s)⁻¹

/-- The boundary columns `U = [a | b]` — (n+1)×2. -/
def DevinoidRead.U (R : DevinoidRead) (s : ℂ) :
    Matrix (Fin (R.n + 1)) (Fin 2) ℂ :=
  Matrix.of fun i j ↦ ![R.a s i, R.b s i] j

/-- The pickoff rows `Vᵀ = [e0; d0]` — 2×(n+1). -/
def DevinoidRead.Vt (R : DevinoidRead) :
    Matrix (Fin 2) (Fin (R.n + 1)) ℂ :=
  Matrix.of fun i j ↦ ![R.e0 j, R.d0 j] i

/-- The boundary channel `K = U·Vᵀ` — rank ≤ 2 (the corpus's
rank-2 boundary coupling, KISS-DEPTH). -/
def DevinoidRead.K (R : DevinoidRead) (s : ℂ) :
    Matrix (Fin (R.n + 1)) (Fin (R.n + 1)) ℂ :=
  R.U s * R.Vt

/-- The full transfer approximant — bulk `B` plus the rank-2 boundary
channel `K`. `spectral_zeros` below is stated on `det(I−L)`. -/
def DevinoidRead.L (R : DevinoidRead) (s : ℂ) :
    Matrix (Fin (R.n + 1)) (Fin (R.n + 1)) ℂ :=
  R.B s + R.K s

/-- The resolvent block `Vᵀ·S·U` — the four contractions
`[[e0ᵀSa, e0ᵀSb], [d0ᵀSa, d0ᵀSb]]`, literally the corpus's `Mm`
(KISS-DEPTH: `e0@Res@a` etc.). -/
noncomputable def DevinoidRead.blockRes (R : DevinoidRead) (s : ℂ) :
    Matrix (Fin 2) (Fin 2) ℂ :=
  R.Vt * R.S s * R.U s

/-- The read — `e₀ᵀ(I−B)⁻¹a`, resolvent contraction at node 0. -/
noncomputable def DevinoidRead.M11 (R : DevinoidRead) (s : ℂ) : ℂ :=
  ((1 - R.B s)⁻¹ *ᵥ R.a s) 0

/-- The pairing block — the corpus's `M_s`, determined by the read:
`I₂ − M = !![1−M₁₁, 1/(2s); −1, −1/s]`, so
`M = !![M₁₁, −1/(2s); 1, 1+1/s]` — the closed channel carries its
own entries. -/
noncomputable def DevinoidRead.block (R : DevinoidRead) (s : ℂ) :
    Matrix (Fin 2) (Fin 2) ℂ :=
  !![R.M11 s, -(2 * s)⁻¹; 1, 1 + s⁻¹]

/-- `det(I₂ − M) = (M₁₁ − ½)/s` — `det_factor` restated on the
constructed block. -/
theorem DevinoidRead.block_det (R : DevinoidRead) {s : ℂ} (hs : s ≠ 0) :
    (1 - R.block s).det = (R.M11 s - 1 / 2) / s := by
  have heq : (1 - R.block s) = !![1 - R.M11 s, 1 / (2 * s); -1, -1 / s] := by
    ext i j
    fin_cases i <;> fin_cases j <;> (simp [DevinoidRead.block] <;> try ring)
  rw [heq, det_factor _ _ hs]

/-- Classical RH over ℚ, in the Alpöge form (interface copy of
`ExtendedRiemannHypothesis.Statement` at `K = ℚ`). -/
def RiemannHypothesisStatement : Prop :=
  ∃ Z : ℂ → ℂ, Differentiable ℂ Z ∧
    (∀ s : ℂ, 1 < s.re → Z s = (s - 1) * riemannZeta s) ∧
    (∀ s : ℂ, 0 < s.re → Z s = 0 → s.re = 1 / 2)

/-- The seat locus — the object's self-generated set of seats in the
open strip. ONE set, not an enumeration over heights. -/
def SeatLocus (R : DevinoidRead) : Set ℂ :=
  {s | 0 < s.re ∧ s.re < 1 / 2 ∧ R.M11 s = 1 / 2}

/-- The pairing's fixed set — the crease, one object. -/
def FixedSet : Set ℂ := {s : ℂ | pair s = s}

/-- The fixed set IS the quarter line. PROVEN — `pair_fixed_iff`. -/
theorem fixedSet_eq : FixedSet = {s : ℂ | s.re = 1 / 4} :=
  Set.ext fun s ↦ pair_fixed_iff s

/-- **The Zeta Criterion, object-form.** The seat locus is contained
in the pairing's fixed set — the critical line's image under the
halving `σ = Re ρ / 2`. Universal at ONE inclusion, not at many
heights: the autopoietic object is the fixed point, and the claim is
that its generated locus lives inside its own fixed structure. -/
def CriterionStatement (R : DevinoidRead) : Prop :=
  SeatLocus R ⊆ FixedSet

/-- The inclusion unfolds to the pointwise form — PROVEN (the two
presentations are literally the same claim; the object-form is not a
weakening). -/
theorem criterion_pointwise (R : DevinoidRead) :
    CriterionStatement R ↔
      ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 → R.M11 s = 1 / 2 →
        s.re = 1 / 4 := by
  constructor
  · intro h s h0 h1 hm
    exact (pair_fixed_iff s).mp (h ⟨h0, h1, hm⟩)
  · intro h s hs
    exact (pair_fixed_iff s).mpr (h s hs.1 hs.2.1 hs.2.2)

/-- **The entire extension exists — PROVEN.** `(s−1)ζ` is entire:
at `s ≠ 1` it is the product of differentiables; at `s = 1` the
pole is removable — `Res_{s=1} ζ = 1` (`riemannZeta_residue_one`)
makes the `update` to `1` continuous, and Riemann's removable
singularity theorem upgrades to `AnalyticAt`. This was the `ext`
obligation until this proof landed; it now stands inside the
verified spine. -/
theorem zeta_sub_one_ext : ∃ Z : ℂ → ℂ, Differentiable ℂ Z ∧
    ∀ s : ℂ, 1 < s.re → Z s = (s - 1) * riemannZeta s := by
  refine ⟨Function.update (fun s ↦ (s - 1) * riemannZeta s) 1 1,
    fun s ↦ ?_, ?_⟩
  · by_cases hs : s = 1
    · subst hs
      apply AnalyticAt.differentiableAt
      apply Complex.analyticAt_of_differentiable_on_punctured_nhds_of_continuousAt
      · filter_upwards [self_mem_nhdsWithin] with z hz
        have hz1 : z ≠ 1 := by simpa using hz
        have hg : DifferentiableAt ℂ (fun s ↦ (s - 1) * riemannZeta s) z :=
          (differentiableAt_id.sub_const 1).mul
            (differentiableAt_riemannZeta hz1)
        apply hg.congr_of_eventuallyEq
        filter_upwards [isOpen_ne.mem_nhds hz1] with w hw
        exact Function.update_of_ne hw _ _
      · rw [continuousAt_update_same]
        exact riemannZeta_residue_one
    · have hg : DifferentiableAt ℂ (fun s ↦ (s - 1) * riemannZeta s) s :=
        (differentiableAt_id.sub_const 1).mul
          (differentiableAt_riemannZeta hs)
      apply hg.congr_of_eventuallyEq
      filter_upwards [isOpen_ne.mem_nhds hs] with w hw
      exact Function.update_of_ne hw _ _
  · intro s hs
    have hs1 : s ≠ 1 := by intro h; rw [h] at hs; simp at hs
    exact Function.update_of_ne hs1 _ _

/-- **Matrix-level Weinstein–Aronszajn** — `det(I−B−K) =
det(I−B)·det(I−(I−B)⁻¹K)`, the corpus's `det(I−L) =
det(I−B)·det(I₂−M)` factorization shape as a THEOREM (the block is
`(I−B)⁻¹K` compressed to its range — `FredholmDet.det_factorization`).
Proven by transporting `FredholmDet.weinstein_aronszajn` through
`Matrix.toLin'`. -/
theorem matrix_weinstein_aronszajn {m : ℕ}
    (B K : Matrix (Fin m) (Fin m) ℂ) (hB : (1 - B).det ≠ 0) :
    (1 - B - K).det = (1 - B).det * (1 - (1 - B)⁻¹ * K).det := by
  have hSB : (1 - Matrix.toLin' B) * Matrix.toLin' (1 - B)⁻¹ = 1 := by
    have hu : IsUnit (1 - B).det := isUnit_iff_ne_zero.mpr hB
    have h1 : (1 - B) * (1 - B)⁻¹ = 1 := Matrix.mul_nonsing_inv _ hu
    have e2 : (1 : (Fin m → ℂ) →ₗ[ℂ] Fin m → ℂ) - Matrix.toLin' B =
        Matrix.toLin' (1 - B) := by
      change LinearMap.id - Matrix.toLin' B = Matrix.toLin' (1 - B)
      rw [← Matrix.toLin'_one, ← map_sub]
    rw [e2, Module.End.mul_eq_comp, ← Matrix.toLin'_mul, h1,
      Matrix.toLin'_one]
    rfl
  have h := weinstein_aronszajn (Matrix.toLin' B) (Matrix.toLin' K)
    (Matrix.toLin' (1 - B)⁻¹) hSB
  have e1 : 1 - Matrix.toLin' B - Matrix.toLin' K =
      Matrix.toLin' (1 - B - K) := by
    change LinearMap.id - Matrix.toLin' B - Matrix.toLin' K =
      Matrix.toLin' (1 - B - K)
    rw [← Matrix.toLin'_one, ← map_sub, ← map_sub]
  have e2 : (1 : (Fin m → ℂ) →ₗ[ℂ] Fin m → ℂ) - Matrix.toLin' B =
      Matrix.toLin' (1 - B) := by
    change LinearMap.id - Matrix.toLin' B = Matrix.toLin' (1 - B)
    rw [← Matrix.toLin'_one, ← map_sub]
  have e3 : 1 - Matrix.toLin' (1 - B)⁻¹ * Matrix.toLin' K =
      Matrix.toLin' (1 - (1 - B)⁻¹ * K) := by
    change LinearMap.id - _ = _
    rw [← Matrix.toLin'_one, Module.End.mul_eq_comp,
      ← Matrix.toLin'_mul, ← map_sub]
  rw [e1, e2, e3, LinearMap.det_toLin', LinearMap.det_toLin',
    LinearMap.det_toLin'] at h
  exact h

/-- **The (0,0) identification — PROVEN.** With the instrument's
pickoff `e0 = δ₀` (`Pi.single 0 1`), the resolvent block's (0,0)
entry `e0ᵀ·S·a` IS `M₁₁` — `block_closed`'s (0,0) clause discharges
definitionally for the actual pickoff; the genuinely analytic
residual is the other three entries. -/
theorem DevinoidRead.blockRes_00 (R : DevinoidRead) (s : ℂ)
    (he0 : R.e0 = Pi.single 0 1) :
    (R.blockRes s) 0 0 = R.M11 s := by
  have hrow : ∀ j : Fin (R.n + 1), (R.Vt * R.S s) 0 j = R.S s 0 j := by
    intro j
    rw [Matrix.mul_apply]
    have hsum : ∑ x, R.Vt 0 x * R.S s x j = R.Vt 0 0 * R.S s 0 j := by
      apply Finset.sum_eq_single
      · intro x _ hx
        simp [DevinoidRead.Vt, he0, Pi.single_apply, hx]
      · intro h; exact absurd (Finset.mem_univ _) h
    rw [hsum]
    simp [DevinoidRead.Vt, he0]
  rw [DevinoidRead.M11]
  change _ = (R.S s *ᵥ R.a s) 0
  rw [DevinoidRead.blockRes, Matrix.mul_apply]
  simp only [hrow, DevinoidRead.U, Matrix.of_apply, Matrix.cons_val_zero,
    Matrix.mulVec, dotProduct]

/-- **Block compression — PROVEN (Sylvester / Weinstein–Aronszajn).**
`det(I₂ − Vᵀ·S·U) = det(I − S·U·Vᵀ) = det(I − S·K)` — mathlib's own
`det_one_sub_mul_comm` is literally the Weinstein–Aronszajn identity;
the rank-2 boundary channel's Fredholm factor is a 2×2 determinant. -/
theorem DevinoidRead.block_compression (R : DevinoidRead) (s : ℂ) :
    (1 - R.blockRes s).det = (1 - R.S s * R.K s).det := by
  rw [DevinoidRead.blockRes, DevinoidRead.K,
    Matrix.mul_assoc R.Vt (R.S s) (R.U s), Matrix.det_one_sub_mul_comm,
    Matrix.mul_assoc (R.S s) (R.U s) R.Vt]

/-- **The spectral factorization — named and standalone.**
`det(I−L) = det(I−B)·det(I₂−M_res)`, `M_res = Vᵀ·S·U` the resolvent
block: `matrix_weinstein_aronszajn` composed with the Sylvester
compression `block_compression`. The corpus's `det = det(1−B)·det₂ᴮ`
(B-FACTOR): the `spectral_zeros` field thereby decomposes into the
bulk factor and a **2×2** condition. -/
theorem DevinoidRead.det_one_sub_L (R : DevinoidRead) (s : ℂ)
    (hB : (1 - R.B s).det ≠ 0) :
    (1 - R.L s).det = (1 - R.B s).det * (1 - R.blockRes s).det := by
  have hwa : (1 - R.L s).det =
      (1 - R.B s).det * (1 - R.S s * R.K s).det := by
    rw [DevinoidRead.L, DevinoidRead.S, sub_add_eq_sub_sub]
    exact matrix_weinstein_aronszajn _ _ hB
  rw [hwa, ← R.block_compression s]

/-- **`spectral_zeros` reduces to the resolvent block.** Under
`bulk_ne_zero`, the determinant-level field `det(I−L)=0 ⟺ ζ(2s)=0`
is equivalent to the 2×2 block-level `det(I₂−M_res)=0 ⟺ ζ(2s)=0` —
isolating the measured `det₂ᴮ ⟺ ζ` link (B-FACTOR/E-PRIME) as the
contract's only genuinely spectral clause. -/
theorem DevinoidRead.spectral_zeros_iff_block (R : DevinoidRead)
    (hbulk : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 → (1 - R.B s).det ≠ 0) :
    (∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      ((1 - R.L s).det = 0 ↔ riemannZeta (2 * s) = 0)) ↔
    ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
      ((1 - R.blockRes s).det = 0 ↔ riemannZeta (2 * s) = 0) := by
  constructor
  · intro h s h0 h1
    have hwa := R.det_one_sub_L s (hbulk s h0 h1)
    rw [← h s h0 h1]
    constructor
    · intro hblk
      rw [hwa, hblk, mul_zero]
    · intro hL
      rw [hwa, mul_eq_zero] at hL
      exact hL.resolve_left (hbulk s h0 h1)
  · intro h s h0 h1
    have hwa := R.det_one_sub_L s (hbulk s h0 h1)
    rw [hwa, mul_eq_zero, ← h s h0 h1]
    constructor
    · intro hh
      rcases hh with hb | h2
      · exact absurd hb (hbulk s h0 h1)
      · exact h2
    · intro hh; exact Or.inr hh

/-! ## The truncation family — `block_closed` lives at the limit

The finite-rank equality `blockRes = block` is **provably false**: the
three off-`(0,0)` entries converge at `~N^{-3/2}` / `N^{-2}` but never
land (BLOCK-CLOSED). The closed block is the instrument's
**`∞`-object** — supplied at the completion, never produced at a
stage. The honest content is a *rate*: `‖blockRes_N − block∞‖ =
O(N^{-3/2})`. `DevinoidFamily` makes the cutoff `N` explicit; the
limit equality `blockRes∞ = block∞` is then a THEOREM
(`block_closed_of_rate`), discharged by the rate + data convergence —
not a hypothesis. -/

/-- An `N`-truncated read family — the bulk and boundary data indexed
by orbit cutoff, converging to limit data `Blim`/`alim`/`blim`. The
pickoffs `e0`, `d0` are `N`-independent. -/
structure DevinoidFamily where
  n : ℕ
  B : ℕ → ℂ → Matrix (Fin (n + 1)) (Fin (n + 1)) ℂ
  a : ℕ → ℂ → Fin (n + 1) → ℂ
  b : ℕ → ℂ → Fin (n + 1) → ℂ
  e0 : Fin (n + 1) → ℂ
  d0 : Fin (n + 1) → ℂ
  Blim : ℂ → Matrix (Fin (n + 1)) (Fin (n + 1)) ℂ
  alim : ℂ → Fin (n + 1) → ℂ
  blim : ℂ → Fin (n + 1) → ℂ

/-- The `N`-truncated read. -/
def DevinoidFamily.read (F : DevinoidFamily) (N : ℕ) : DevinoidRead where
  n := F.n
  B := F.B N
  a := F.a N
  b := F.b N
  e0 := F.e0
  d0 := F.d0

/-- The limit read — the continuum object the truncations approximate.
`seat_iff_zeta`/`spectral_zeros`/`desert` are statements about THIS. -/
def DevinoidFamily.readLim (F : DevinoidFamily) : DevinoidRead where
  n := F.n
  B := F.Blim
  a := F.alim
  b := F.blim
  e0 := F.e0
  d0 := F.d0

/-- `S_N → S∞` — resolvent continuity: `1−B_N → 1−B∞`, and matrix
inversion is continuous at `det ≠ 0` (`continuousAt_matrix_inv` —
`A⁻¹ = det⁻¹ʳ • adj`, both polynomial in entries). -/
theorem DevinoidFamily.resolvent_tendsto (F : DevinoidFamily) (s : ℂ)
    (hB : Tendsto (fun N ↦ F.B N s) atTop (𝓝 (F.Blim s)))
    (hunit : IsUnit (1 - F.Blim s)) :
    Tendsto (fun N ↦ (F.read N).S s) atTop (𝓝 (F.readLim.S s)) := by
  have hsub : Tendsto (fun N ↦ (1 : Matrix _ _ ℂ) - F.B N s)
      atTop (𝓝 (1 - F.Blim s)) :=
    (tendsto_const_nhds : Tendsto (fun _ : ℕ ↦ (1 : Matrix _ _ ℂ))
      atTop (𝓝 (1 : Matrix _ _ ℂ))).sub hB
  have hdet : (1 - F.Blim s).det ≠ 0 := by
    have h1 : IsUnit (1 - F.Blim s).det :=
      (Matrix.isUnit_iff_isUnit_det _).mp hunit
    exact h1.ne_zero
  have hc : ContinuousAt Ring.inverse (1 - F.Blim s).det := by
    have hu' := NormedRing.inverse_continuousAt (Units.mk0 _ hdet)
    rwa [Units.val_mk0] at hu'
  have hinv : ContinuousAt Inv.inv (1 - F.Blim s) :=
    continuousAt_matrix_inv _ hc
  show Tendsto (fun N ↦ (1 - F.B N s)⁻¹) atTop
    (𝓝 ((1 - F.Blim s)⁻¹))
  exact hinv.tendsto.comp hsub

/-- `U_N → U∞` — the boundary columns converge entrywise:
`U i 0 = aᵢ`, `U i 1 = bᵢ`. -/
theorem DevinoidFamily.U_tendsto (F : DevinoidFamily) (s : ℂ)
    (ha : Tendsto (fun N ↦ F.a N s) atTop (𝓝 (F.alim s)))
    (hb : Tendsto (fun N ↦ F.b N s) atTop (𝓝 (F.blim s))) :
    Tendsto (fun N ↦ (F.read N).U s) atTop (𝓝 (F.readLim.U s)) := by
  refine tendsto_pi_nhds.mpr fun i ↦ ?_
  refine tendsto_pi_nhds.mpr fun j ↦ ?_
  show Tendsto (fun N ↦ ![F.a N s i, F.b N s i] j) atTop
    (𝓝 (![F.alim s i, F.blim s i] j))
  fin_cases j
  · simpa using ha.apply_nhds i
  · simpa using hb.apply_nhds i

/-- `blockRes_N → blockRes∞` — the resolvent block is a continuous
function of the data: `Vt` fixed, `S_N → S∞`, `U_N → U∞`, and matrix
products are entrywise finite sums. -/
theorem DevinoidFamily.blockRes_tendsto (F : DevinoidFamily) (s : ℂ)
    (hB : Tendsto (fun N ↦ F.B N s) atTop (𝓝 (F.Blim s)))
    (ha : Tendsto (fun N ↦ F.a N s) atTop (𝓝 (F.alim s)))
    (hb : Tendsto (fun N ↦ F.b N s) atTop (𝓝 (F.blim s)))
    (hunit : IsUnit (1 - F.Blim s)) :
    Tendsto (fun N ↦ (F.read N).blockRes s)
      atTop (𝓝 (F.readLim.blockRes s)) := by
  have hS := F.resolvent_tendsto s hB hunit
  have hU := F.U_tendsto s ha hb
  refine tendsto_pi_nhds.mpr fun i ↦ ?_
  refine tendsto_pi_nhds.mpr fun j ↦ ?_
  simp only [DevinoidRead.blockRes, Matrix.mul_apply]
  apply tendsto_finset_sum
  intro k _
  apply Tendsto.mul
  · show Tendsto (fun N ↦ ∑ l, F.readLim.Vt i l *
        (F.read N).S s l k) atTop
      (𝓝 (∑ l, F.readLim.Vt i l * F.readLim.S s l k))
    apply tendsto_finset_sum
    intro l _
    exact tendsto_const_nhds.mul (hS.apply_nhds l |>.apply_nhds k)
  · exact hU.apply_nhds k |>.apply_nhds j

/-- **`blockRes∞ = block∞` — the limit equality is a theorem.** If the
truncated resolvent blocks converge to `blockRes∞` AND approach the
closed block at rate `O(N^{-3/2})`, both limits coincide: the closed
entries are what the truncations were always paying toward. This is
`block_closed`'s honest form — the finite-rank equality is false, the
rate is measured (BLOCK-CLOSED), and the limit equality follows. -/
theorem DevinoidFamily.block_closed_of_rate (F : DevinoidFamily) (s : ℂ)
    (hconv : Tendsto (fun N ↦ (F.read N).blockRes s)
      atTop (𝓝 (F.readLim.blockRes s)))
    (hrate : ∃ C : ℝ, ∀ᶠ N : ℕ in atTop, ∀ i j,
      ‖((F.read N).blockRes s - F.readLim.block s) i j‖
        ≤ C * (N : ℝ) ^ (-(3 / 2 : ℝ))) :
    F.readLim.blockRes s = F.readLim.block s := by
  obtain ⟨C, hC⟩ := hrate
  have h0 : Tendsto (fun N : ℕ ↦ C * (N : ℝ) ^ (-(3 / 2 : ℝ)))
      atTop (𝓝 0) := by
    have h := (tendsto_rpow_neg_atTop
      (show (0 : ℝ) < 3 / 2 by norm_num)).comp tendsto_natCast_atTop_atTop
    have h2 := h.const_mul C
    simp only [Function.comp_apply, mul_zero] at h2
    exact h2
  ext i j
  have hz : Tendsto (fun N : ℕ ↦
      ((F.read N).blockRes s - F.readLim.block s) i j) atTop (𝓝 0) :=
    squeeze_zero_norm' (hC.mono fun _ hN ↦ hN i j) h0
  simp only [Matrix.sub_apply] at hz
  have hlim : Tendsto (fun N ↦ (F.read N).blockRes s i j)
      atTop (𝓝 (F.readLim.block s i j)) :=
    tendsto_sub_nhds_zero_iff.mp hz
  exact tendsto_nhds_unique
    (hconv.apply_nhds i |>.apply_nhds j) hlim

/-- **The obligations — what a choice of `(B, K, a)` must deliver.**
Named hypotheses, statements-only, on the CONSTRUCTED object; each
is checkable (numerically falsifiable) against the instrument's
actual family. The corpus's `det(I−L) = det(I−B)·det(I₂−M)`
factorization is no longer hypothesized: `spectral_zeros` is stated
on the real `det(I−L)`, and the product form is PROVEN through
`matrix_weinstein_aronszajn` (Weinstein–Aronszajn). What remains
named: `bulk_ne_zero` (the bulk factor in-window invertible),
`block_closed` (the resolvent block `Vᵀ·S·U` equals the closed
block `M_s` entrywise — the analytic identifications `e0ᵀSb =
−1/(2s)`, `d0ᵀSa = 1`, `d0ᵀSb = 1+1/s`), and `spectral_zeros`
itself (the zeros of `det(I−L)` are exactly ζ's halved zeros —
THE-POST-DEVINOID-RH v4); `desert` is the §6 residue
(`uniform_kernel` + `Res ζ = 1`). The compression itself is now
PROVEN (`block_compression` above, Sylvester); the `ext` clause was
discharged by `zeta_sub_one_ext`; the `seat` bridge is the theorem
`seat_iff_zeta` assembled from `block_det` + these three. -/
structure DevinoidObligations (R : DevinoidRead) where
  bulk_ne_zero : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
    (1 - R.B s).det ≠ 0
  block_closed : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
    R.blockRes s = R.block s
  spectral_zeros : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
    ((1 - R.L s).det = 0 ↔ riemannZeta (2 * s) = 0)
  desert : Tendsto (fun s ↦ (s - 1 / 2) * R.M11 s)
    (𝓝[≠] (1 / 2 : ℂ)) (𝓝 (1 / 2 : ℂ))

/-- **The seat bridge — THEOREM, not hypothesis.** `M₁₁ = ½` is a
halved ζ-zero. The chain is now entirely explicit: `det_factor`
turns `M₁₁ = ½` into `det(I₂−M) = 0`; `block_compression` (named)
identifies that with `det(I−(I−B)⁻¹K) = 0`; `bulk_ne_zero` clears
the bulk factor of the product; Weinstein–Aronszajn — PROVEN,
`matrix_weinstein_aronszajn` — reassembles the product into
`det(I−L) = 0`; `spectral_zeros` attributes that to a halved
ζ-zero. -/
theorem DevinoidRead.seat_iff_zeta (R : DevinoidRead)
    (O : DevinoidObligations R) {s : ℂ} (h0 : 0 < s.re)
    (h1 : s.re < 1 / 2) :
    R.M11 s = 1 / 2 ↔ riemannZeta (2 * s) = 0 := by
  have hs0 : s ≠ 0 := by intro h; rw [h] at h0; simp at h0
  have hdet : R.M11 s = 1 / 2 ↔ (1 - R.block s).det = 0 := by
    rw [R.block_det hs0, div_eq_zero_iff, sub_eq_zero]
    exact ⟨fun h ↦ Or.inl h, fun h ↦ h.resolve_right hs0⟩
  have hwa : (1 - R.L s).det =
      (1 - R.B s).det * (1 - R.S s * R.K s).det := by
    rw [DevinoidRead.L, DevinoidRead.S, sub_add_eq_sub_sub]
    exact matrix_weinstein_aronszajn _ _ (O.bulk_ne_zero s h0 h1)
  rw [hdet, ← O.block_closed s h0 h1, R.block_compression s,
    ← O.spectral_zeros s h0 h1, hwa]
  constructor
  · intro h; rw [h, mul_zero]
  · intro h
    rcases mul_eq_zero.mp h with hB | hSK
    · exact absurd hB (O.bulk_ne_zero s h0 h1)
    · exact hSK

/-- **The extension agrees off the pole.** An entire `Z` matching
`(s−1)ζ` on `Re > 1` matches it on all of `ℂ \ {1}` — the identity
theorem on the preconnected punctured plane. -/
theorem zeta_ext_eq (Z : ℂ → ℂ) (dZ : Differentiable ℂ Z)
    (hZeq : ∀ s : ℂ, 1 < s.re → Z s = (s - 1) * riemannZeta s)
    {s : ℂ} (hs : s ≠ 1) : Z s = (s - 1) * riemannZeta s := by
  have hf : AnalyticOnNhd ℂ Z {1}ᶜ :=
    dZ.differentiableOn.analyticOnNhd isOpen_compl_singleton
  have hg : AnalyticOnNhd ℂ (fun s ↦ (s - 1) * riemannZeta s) {1}ᶜ := by
    apply DifferentiableOn.analyticOnNhd _ isOpen_compl_singleton
    intro x hx
    exact ((differentiableAt_id.sub_const 1).mul
      (differentiableAt_riemannZeta (by simpa using hx))).differentiableWithinAt
  have hconn : IsPreconnected ({1}ᶜ : Set ℂ) :=
    (isConnected_compl_singleton_of_one_lt_rank (by simp) (1 : ℂ)).isPreconnected
  have hfg : ∃ᶠ z in 𝓝[≠] (2 : ℂ), Z z = (z - 1) * riemannZeta z := by
    have hopen : {z : ℂ | 1 < z.re} ∈ 𝓝 (2 : ℂ) :=
      (isOpen_lt continuous_const Complex.continuous_re).mem_nhds (by simp)
    have hev : ∀ᶠ z in 𝓝 (2 : ℂ), Z z = (z - 1) * riemannZeta z := by
      filter_upwards [hopen] with z hz
      exact hZeq z hz
    exact (hev.filter_mono nhdsWithin_le_nhds).frequently
  exact (hf.eqOn_of_preconnected_of_frequently_eq hg hconn (by simp) hfg)
    (by simpa using hs)

/-- **`Z(1) = 1`** — continuity meets `Res_{s=1} ζ = 1`. -/
theorem zeta_ext_at_one (Z : ℂ → ℂ) (dZ : Differentiable ℂ Z)
    (hZeq : ∀ s : ℂ, 1 < s.re → Z s = (s - 1) * riemannZeta s) :
    Z 1 = 1 := by
  have hZ : Tendsto Z (𝓝[≠] (1 : ℂ)) (𝓝 (Z 1)) :=
    (dZ 1).continuousAt.tendsto.mono_left nhdsWithin_le_nhds
  have heq : (fun s ↦ (s - 1) * riemannZeta s) =ᶠ[𝓝[≠] (1 : ℂ)] Z := by
    filter_upwards [self_mem_nhdsWithin] with s hs
    exact (zeta_ext_eq Z dZ hZeq (by simpa using hs)).symm
  exact tendsto_nhds_unique hZ (riemannZeta_residue_one.congr' heq)

/-- **The equivalence — PROVEN from the named obligations.** RH's
zero `ρ` (`Re ρ = 1/2`) halves to a seat `s = ρ/2` (`Re s = 1/4` —
the crease), and a seat is a halved ζ-zero by the `seat` bridge;
`Re ρ ≥ 1` is excluded by `ζ ≠ 0` there (`Re = 1` included,
de la Vallée-Poussin) and `Z(1) = 1`. The corpus's proof
(THE-POST-DEVINOID-RH v4) is now a Lean proof modulo the two
named hypotheses above. -/
theorem criterion_equiv (R : DevinoidRead) (O : DevinoidObligations R) :
    RiemannHypothesisStatement ↔ CriterionStatement R := by
  constructor
  · rintro ⟨Z, dZ, hZeq, hZ0⟩ s ⟨h0, h1, hm⟩
    rw [fixedSet_eq]
    simp only [Set.mem_ofPred_eq]
    have hζ : riemannZeta (2 * s) = 0 := (R.seat_iff_zeta O h0 h1).mp hm
    have hρ : (2 * s).re = 2 * s.re := by simp
    have h1s : 2 * s ≠ 1 := by
      intro h
      have : (2 * s).re = 1 := by rw [h]; simp
      rw [hρ] at this; linarith
    have hZρ : Z (2 * s) = 0 := by
      rw [zeta_ext_eq Z dZ hZeq h1s, hζ, mul_zero]
    have := hZ0 (2 * s) (by rw [hρ]; linarith) hZρ
    rw [hρ] at this; linarith
  · intro hcrit
    obtain ⟨Z, dZ, hZeq⟩ := zeta_sub_one_ext
    refine ⟨Z, dZ, hZeq, fun ρ hρ0 hZρ => ?_⟩
    rcases le_or_gt 1 ρ.re with hge | hlt
    · by_cases h1 : ρ = 1
      · subst h1
        rw [zeta_ext_at_one Z dZ hZeq] at hZρ
        exact absurd hZρ one_ne_zero
      · rw [zeta_ext_eq Z dZ hZeq h1] at hZρ
        exact absurd hZρ (mul_ne_zero (sub_ne_zero.mpr h1)
          (riemannZeta_ne_zero_of_one_le_re hge))
    · have hρ1 : ρ ≠ 1 := by
        intro h; rw [h] at hlt; simp at hlt
      rw [zeta_ext_eq Z dZ hZeq hρ1] at hZρ
      have hζ : riemannZeta ρ = 0 := by
        rcases mul_eq_zero.mp hZρ with h | h
        · exact absurd (sub_eq_zero.mp h) hρ1
        · exact h
      set s := ρ / 2 with hs
      have h2s : 2 * s = ρ := by rw [hs]; field_simp
      have hre : s.re = ρ.re / 2 := by simp [hs]
      have hs0 : 0 < s.re := by rw [hre]; linarith
      have hs1 : s.re < 1 / 2 := by rw [hre]; linarith
      have hζ2 : riemannZeta (2 * s) = 0 := by rw [h2s]; exact hζ
      have hm : R.M11 s = 1 / 2 := (R.seat_iff_zeta O hs0 hs1).mpr hζ2
      have hfx : s.re = 1 / 4 :=
        (pair_fixed_iff s).mp (hcrit ⟨hs0, hs1, hm⟩)
      linarith [hre, hfx]

/-- **The desert residue — the named obligation itself.** PROVEN
in the corpus (THE-ZETA-CRITERION §6: `B·1⃗ = 0` — `uniform_kernel`
above — plus `Res_{u=1} ζ(u,a) = 1` give `M₁₁ ~ 1/(2s−1)`); in Lean
it is the `desert` field — what the operator port must discharge. -/
theorem desert_residue (R : DevinoidRead) (O : DevinoidObligations R) :
    Tendsto (fun s ↦ (s - 1 / 2) * R.M11 s) (𝓝[≠] (1 / 2 : ℂ))
      (𝓝 (1 / 2 : ℂ)) := O.desert

/-- **The open clause — the set inclusion.** Certified pointwise: every
seat of the 61-node read, `|t| ≤ 50`, lies within `|σ − 1/4| < 8·10⁻³`
(ISLAND-INDEX: index +1 per island, exact, two resolutions). NOT derived
as the inclusion — this `sorry` is the corpus's single RH obligation:
the generated locus's containment in its own fixed structure.

Measured form (SEAT-DRIFT / WEAVE-FIT / AMPLITUDE-LAW, `Stones/`):
each seat-zero's NC-trajectory is a log-spiral into the axis,

    z_k(N) − z_k(∞)  ~  A_k · N^{−3/2} · e^{−i(2 t_k ln N + φ_k)},
    A_k ~ 0.13 · t_k / |g′_k|,   |g′_k| ~ 2.49 · t_k^{−0.67}

— envelope `N^{−(1+2σ)}` (the accretion tail mass), weave frequency
`2 t_k` (the cells' own `n^{−2s}` phase rate), amplitude
tail-over-stiffness growing polynomially `~ t^{5/3}` in `k`.  In
zero-triangle dialect each seat is a cusp in formation: the Angzarr
pair `{z, z*}` denominates to `π/∞` in the terminus.  So the clause
is an element, not an axiom — `Π k : ℕ, IsNull (δ_k)` — and nothing
measured yet says the formation ever fails.  Indexing is
completeness-bearing: every limit seat being tracked by a
truncation sequence is Hurwitz-type content (`det_NC → det`
uniform on compacts ⟹ zeros are limits of zeros) — named, not
assumed.  Designation: the corpus's sole open proof obligation —
a residual conjecture, Π in form (a ∀-schema over Π⁰₃ clauses:
`IsNull(δ_k)` is `∀ε ∃N ∀n≥N`); each clause is falsifiable (a
horizon-birth event; a failing spiral) and dischargeable by any
proven bound `|δ_k(N)| ≤ C·N^{−α}`, `α > 0`. -/
theorem confinement (R : DevinoidRead) : CriterionStatement R := sorry

/-- **A denomination** — a sequence *minted by the object's own
accretion*: `z N` is, eventually, a seat-zero of the `N`-th
truncated read (`g_N = M11_N − ½`). The minting certificate is
per-stage checkable; the ambient `ℕ → ℂ` is the formless sea —
`z N = s + 1/log(N+3)` converges but mints nothing, so it carries
no term of this type. The doctrine as a TYPE: the contract's ∀
ranges over a generated universe, not an ambient one —
DENOMINATION measured the minting forced-unique (one surviving
form per seat; companion zeros die by N ~ 1600, minted but
denominating nothing — convergence is still load-bearing). -/
structure Denomination (F : DevinoidFamily) where
  z : ℕ → ℂ
  minted : ∀ᶠ N : ℕ in atTop, (F.read N).M11 (z N) = 1 / 2

/-- **The confinement contract — the eve clause's open content as
named fields, over the denominational universe.** The contract
lives on `F : DevinoidFamily` — denominationality is unstatable
on `R : DevinoidRead` (a stage has no stages; the earlier
`R`-based version's `∀ z : ℕ → ℂ` was false at every seat and
the structure uninhabitable). `tracked` is the completeness
clause — each critical seat of the LIMIT read is denominated by
`F` (the horizon's zero-birth statement, measured at 0 births);
`rate` is the per-seat bound-shape — a denomination's axis-drift
is polynomially bounded (the `N^{−3/2}` channel; the clause's own
named discharge — ANY `C·N^{−α}`, `α > 0`, suffices; `∃`-strength:
the eve measured the canonical family, and one bounded
denomination anchors the seat). NB: `rate` at ∃-strength logically
SUBSUMES `tracked` — the produced denomination is a `tracked`
witness, and `confinement_of_obligations` never touches `tracked`.
`tracked` is kept as the named completeness clause: the object
denominates its seats. -/
structure ConfinementObligations (F : DevinoidFamily) where
  tracked : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
    F.readLim.M11 s = 1 / 2 →
    ∃ d : Denomination F, Tendsto d.z atTop (𝓝 s)
  rate : ∀ s : ℂ, 0 < s.re → s.re < 1 / 2 →
    F.readLim.M11 s = 1 / 2 →
    ∃ d : Denomination F, Tendsto d.z atTop (𝓝 s) ∧
      ∃ C : ℝ, ∃ α : ℝ, 0 < α ∧
        ∀ᶠ N : ℕ in atTop, |(d.z N).re - 1 / 4| ≤ C * (N : ℝ) ^ (-α)

/-- **The eve reduction — THEOREM, not hypothesis.** If every
critical seat is tracked and a denomination's axis-drift is
polynomially bounded, the seat locus lies on the quarter line:
`s.re = 1/4` by uniqueness of limits — the truncation family
converges to `s` AND its real part converges to `1/4`. The sorry
above is now an obligation to produce an *instance* of the
contract — the decomposition is proved. -/
theorem confinement_of_obligations (F : DevinoidFamily)
    (C : ConfinementObligations F) : CriterionStatement F.readLim := by
  rw [criterion_pointwise F.readLim]
  intro s h0 h1 hm
  obtain ⟨d, hd, c, α, hα, hb⟩ := C.rate s h0 h1 hm
  have hbound : Tendsto (fun N : ℕ ↦ c * (N : ℝ) ^ (-α))
      atTop (𝓝 0) := by
    have h := (tendsto_rpow_neg_atTop hα).comp
      tendsto_natCast_atTop_atTop
    have h2 := h.const_mul c
    simpa [Function.comp_apply, mul_zero] using h2
  have hz0 : Tendsto (fun N : ℕ ↦ (d.z N).re - 1 / 4) atTop (𝓝 0) :=
    squeeze_zero_norm' (hb.mono fun N hN ↦ by
      rwa [Real.norm_eq_abs]) hbound
  have hre : Tendsto (fun N : ℕ ↦ (d.z N).re) atTop (𝓝 (1 / 4 : ℝ)) :=
    tendsto_sub_nhds_zero_iff.mp hz0
  have hre2 : Tendsto (fun N : ℕ ↦ (d.z N).re) atTop (𝓝 s.re) :=
    (Complex.continuous_re.tendsto s).comp hd
  exact tendsto_nhds_unique hre2 hre

/-- The closing modus ponens, proved: equivalence + confinement would
give RH. The obligations are named (`DevinoidObligations`) and the
open clause is the single `sorry` — the scaffolding around it is
verified. -/
theorem rh_of_confinement (R : DevinoidRead) (O : DevinoidObligations R) :
    CriterionStatement R → RiemannHypothesisStatement :=
  (criterion_equiv R O).mpr

/-- **Telescoping bound**: the displacement of a convergent sequence
is paid by its increments — the abstract form of
`δs_k = Σ_{n≥N} Δλ_n / λ'_k`. Per-atom bounds bound the whole tail. -/
theorem abs_sub_le_tsum_increment {x : ℕ → ℝ} {s : ℝ}
    (hx : Tendsto x atTop (𝓝 s)) (N : ℕ)
    (hinc : Summable fun n ↦ |x (n + N + 1) - x (n + N)|) :
    |x N - s| ≤ ∑' n, |x (n + N + 1) - x (n + N)| := by
  have hshift : Tendsto (fun m : ℕ ↦ x (m + N)) atTop (𝓝 s) :=
    hx.comp (tendsto_add_atTop_nat N)
  have hsub : Tendsto (fun m : ℕ ↦ x N - x (m + N)) atTop
      (𝓝 (x N - s)) := tendsto_const_nhds.sub hshift
  have hleft : Tendsto (fun m : ℕ ↦ |x N - x (m + N)|) atTop
      (𝓝 |x N - s|) := by
    have h := hsub.norm
    simpa [Real.norm_eq_abs] using h
  refine le_of_tendsto' hleft fun m ↦ ?_
  calc |x N - x (m + N)|
      = |∑ i ∈ Finset.range m, (x (i + N) - x (i + N + 1))| := by
        congr 1
        have key : ∀ i, x (i + N + 1) = x (i + 1 + N) :=
          fun i ↦ congrArg x (Nat.add_right_comm i N 1)
        have hs : ∑ i ∈ Finset.range m, (x (i + N) - x (i + N + 1))
            = x (0 + N) - x (m + N) := by
          rw [Finset.sum_congr rfl (fun i _ ↦ by rw [key i])]
          exact Finset.sum_range_sub' (fun i ↦ x (i + N)) m
        rw [hs]; simp
    _ ≤ ∑ i ∈ Finset.range m, |x (i + N) - x (i + N + 1)| :=
        Finset.abs_sum_le_sum_abs _ _
    _ = ∑ i ∈ Finset.range m, |x (i + N + 1) - x (i + N)| := by
        apply Finset.sum_congr rfl; intro i _
        rw [abs_sub_comm]
    _ ≤ ∑' n, |x (n + N + 1) - x (n + N)| :=
        hinc.sum_le_tsum (Finset.range m) (fun i _ ↦ abs_nonneg _)

/-- **The p-series tail** (`tsum` form of the integral test):
`∑_{n≥N} n^{-(p+1)} ≤ (1 + 1/p)·N^{-p}` for `N ≥ 1` — Euler–Maclaurin's
first term, here via `∫_{Ioi N} x^{-(p+1)} = N^{-p}/p`. The `p = 3/2`
case is the confinement tail's rate. -/
theorem tsum_nat_rpow_tail {p : ℝ} (hp : 0 < p) {N : ℕ} (hN : 1 ≤ N) :
    Summable (fun n : ℕ ↦ ((n + N : ℕ) : ℝ) ^ (-(p + 1))) ∧
    ∑' n : ℕ, ((n + N : ℕ) : ℝ) ^ (-(p + 1))
      ≤ (N : ℝ) ^ (-p) + (N : ℝ) ^ (-p) / p := by
  have hNpos : (0 : ℝ) < N := by exact_mod_cast hN
  have hanti : AntitoneOn (fun x : ℝ ↦ x ^ (-(p + 1))) (Set.Ici (N : ℝ)) :=
    fun a ha b _hb hab ↦
      Real.rpow_le_rpow_of_nonpos (hNpos.trans_le ha) hab (by linarith)
  have hint : MeasureTheory.IntegrableOn (fun x : ℝ ↦ x ^ (-(p + 1)))
      (Set.Ioi (N : ℝ)) :=
    integrableOn_Ioi_rpow_of_lt (by linarith) hNpos
  have hnn : ∀ t ∈ Set.Ioi (N : ℝ), 0 ≤ t ^ (-(p + 1)) :=
    fun t ht ↦ Real.rpow_nonneg (hNpos.trans ht).le _
  have hsum : Summable fun n : ℕ ↦ ((n + N : ℕ) : ℝ) ^ (-(p + 1)) :=
    (summable_nat_add_iff N).mpr
      (hanti.summable_of_integrableOn_Ioi hint hnn)
  refine ⟨hsum, ?_⟩
  have htail : ∑' n : ℕ, ((n + N + 1 : ℕ) : ℝ) ^ (-(p + 1))
      ≤ (N : ℝ) ^ (-p) / p := by
    have h := hanti.tsum_comp_add_le_integral N hint hnn
    rw [integral_Ioi_rpow_of_lt (by linarith : -(p + 1) < -1) hNpos] at h
    have heq : -((N : ℝ) ^ (-(p + 1) + 1)) / (-(p + 1) + 1)
        = (N : ℝ) ^ (-p) / p := by
      have e : -(p + 1) + 1 = -p := by ring
      rw [e, neg_div_neg_eq]
    rwa [heq] at h
  have hsplit : ∑' n : ℕ, ((n + N : ℕ) : ℝ) ^ (-(p + 1))
      = (N : ℝ) ^ (-(p + 1))
        + ∑' n : ℕ, ((n + N + 1 : ℕ) : ℝ) ^ (-(p + 1)) := by
    rw [hsum.tsum_eq_zero_add]
    congr 1
    · simp
    · apply tsum_congr; intro n
      congr 2; omega
  rw [hsplit]
  have hfN : (N : ℝ) ^ (-(p + 1)) ≤ (N : ℝ) ^ (-p) := by
    have h1 : (N : ℝ) ^ (-(p + 1)) = (N : ℝ) ^ (-p) * (N : ℝ) ^ (-1 : ℝ) := by
      rw [← Real.rpow_add hNpos]; congr 2; ring
    rw [h1]
    have hle : (N : ℝ) ^ (-1 : ℝ) ≤ 1 := by
      rw [Real.rpow_neg_one]
      exact inv_le_one_of_one_le₀ (by exact_mod_cast hN)
    calc (N : ℝ) ^ (-p) * (N : ℝ) ^ (-1 : ℝ)
        ≤ (N : ℝ) ^ (-p) * 1 :=
          mul_le_mul_of_nonneg_left hle (Real.rpow_nonneg hNpos.le _)
      _ = _ := mul_one _
  exact add_le_add hfN htail

/-- **The rate theorem (discretized form)** — the per-atom law
`|x(n+1) − x n| ≤ B·n^{-(p+1)}` yields the tail bound
`|x N − s| ≤ C·N^{-p}` with `C = B(p+1)/p`. Measured instance
(BOUND-ATOM + EM-TAIL): `p = 3/2`, atoms `n^{-5/2}`, tail `N^{-3/2}`;
the phase-aware EM constant `c = 1.015` is what the sharpened `C`
carries. -/
theorem rate_of_increment_bound {x : ℕ → ℝ} {s : ℝ}
    (hx : Tendsto x atTop (𝓝 s)) {B p : ℝ} (hp : 0 < p) (hB : 0 ≤ B)
    (hinc : ∀ᶠ n in atTop,
      |x (n + 1) - x n| ≤ B * (n : ℝ) ^ (-(p + 1))) :
    ∀ᶠ N in atTop, |x N - s| ≤ B * (p + 1) / p * (N : ℝ) ^ (-p) := by
  obtain ⟨N₀, hN₀⟩ := eventually_atTop.mp hinc
  rw [eventually_atTop]
  refine ⟨max N₀ 1, fun N hN ↦ ?_⟩
  have hN1 : 1 ≤ N := le_of_max_le_right hN
  have hNpos : (0 : ℝ) < N := by exact_mod_cast hN1
  have hle : ∀ n : ℕ, |x (n + N + 1) - x (n + N)|
      ≤ B * ((n + N : ℕ) : ℝ) ^ (-(p + 1)) :=
    fun n ↦ hN₀ (n + N) (le_trans (le_of_max_le_left hN)
      (Nat.le_add_left N n))
  obtain ⟨hsum, htail⟩ := tsum_nat_rpow_tail hp hN1
  have hBsum : Summable fun n : ℕ ↦ B * ((n + N : ℕ) : ℝ) ^ (-(p + 1)) :=
    hsum.mul_left B
  have hincsum : Summable fun n : ℕ ↦ |x (n + N + 1) - x (n + N)| :=
    Summable.of_nonneg_of_le (fun _ ↦ abs_nonneg _) hle hBsum
  calc |x N - s|
      ≤ ∑' n, |x (n + N + 1) - x (n + N)| :=
        abs_sub_le_tsum_increment hx N hincsum
    _ ≤ ∑' n, B * ((n + N : ℕ) : ℝ) ^ (-(p + 1)) :=
        Summable.tsum_le_tsum hle hincsum hBsum
    _ = B * ∑' n, ((n + N : ℕ) : ℝ) ^ (-(p + 1)) := tsum_mul_left
    _ ≤ B * ((N : ℝ) ^ (-p) + (N : ℝ) ^ (-p) / p) :=
        mul_le_mul_of_nonneg_left htail hB
    _ = _ := by
        have hC : B * (p + 1) / p = B + B / p := by field_simp
        rw [mul_add, hC, add_mul]; ring

/-- **The anchor-free core** — the finite telescoping version:
per-atom increments `|dx_n| ≤ B·n^{−(p+1)}` bound the VARIATION
`|x_M − x_N| ≤ B(p+1)/p·N^{−p}` for every `M ≥ N` — no limit,
no convergence hypothesis. The defect sequence is provably
Cauchy-at-rate `N^{−3/2}`; what the `rate` field adds is only
the identification of the limit (`= 0`), which is the anchor —
i.e., per-seat RH content (the terminal finding). -/
theorem cauchy_rate_of_increment_bound {x : ℕ → ℝ}
    {B p : ℝ} (hp : 0 < p) (hB : 0 ≤ B)
    (hinc : ∀ᶠ n in atTop,
      |x (n + 1) - x n| ≤ B * (n : ℝ) ^ (-(p + 1))) :
    ∀ᶠ N in atTop, ∀ M ≥ N,
      |x M - x N| ≤ B * (p + 1) / p * (N : ℝ) ^ (-p) := by
  obtain ⟨N₀, hN₀⟩ := eventually_atTop.mp hinc
  rw [eventually_atTop]
  refine ⟨max N₀ 1, fun N hN M hNM ↦ ?_⟩
  have hN1 : 1 ≤ N := le_of_max_le_right hN
  have hNpos : (0 : ℝ) < N := by exact_mod_cast hN1
  have hle : ∀ n : ℕ, N ≤ n → |x (n + 1) - x n|
      ≤ B * (n : ℝ) ^ (-(p + 1)) :=
    fun n hn ↦ hN₀ n (le_trans (le_of_max_le_left hN) hn)
  obtain ⟨hsum, htail⟩ := tsum_nat_rpow_tail hp hN1
  have hbound : ∀ n : ℕ, N ≤ n →
      |x (n + 1) - x n| ≤ B * (n : ℝ) ^ (-(p + 1)) := hle
  calc |x M - x N|
      = |∑ i ∈ Finset.range (M - N), (x (i + N + 1) - x (i + N))| := by
        congr 1
        have h := Finset.sum_range_sub (fun i ↦ x (i + N)) (M - N)
        rw [Nat.sub_add_cancel hNM, zero_add] at h
        rw [← h]
        exact Finset.sum_congr rfl
          fun i _ ↦ by rw [Nat.add_right_comm i 1 N]
    _ ≤ ∑ i ∈ Finset.range (M - N), |x (i + N + 1) - x (i + N)| :=
        Finset.abs_sum_le_sum_abs _ _
    _ ≤ ∑ i ∈ Finset.range (M - N),
          B * ((i + N : ℕ) : ℝ) ^ (-(p + 1)) := by
        apply Finset.sum_le_sum; intro i _
        exact hbound (i + N) (Nat.le_add_left N i)
    _ ≤ ∑' n : ℕ, B * ((n + N : ℕ) : ℝ) ^ (-(p + 1)) :=
        (hsum.mul_left B).sum_le_tsum (Finset.range (M - N))
          (fun i _ ↦ mul_nonneg hB
            (Real.rpow_nonneg (Nat.cast_nonneg _) _))
    _ = B * ∑' n : ℕ, ((n + N : ℕ) : ℝ) ^ (-(p + 1)) := tsum_mul_left
    _ ≤ B * ((N : ℝ) ^ (-p) + (N : ℝ) ^ (-p) / p) :=
        mul_le_mul_of_nonneg_left htail hB
    _ = _ := by
        have hC : B * (p + 1) / p = B + B / p := by field_simp
        rw [mul_add, hC, add_mul]; ring

/-- **The seat-bound assembly** — `rate_of_increment_bound` applied
to the real part of a tracked family: the eigen-channel increment
bound `|(z(n+1)).re − (z n).re| ≤ B·n^{-(p+1)}` (BOUND-ATOM's
measured content) yields `|(z N).re − s.re| ≤ B(p+1)/p·N^{-p}` —
distance to the SEAT's real part at the tail rate. Note: this is
NOT the `rate` field, which bounds distance to the LINE `1/4` — the
difference is the defect `|s.re − 1/4|` itself, so the mirror
mechanism (the `Q`-bound below) is the necessary complement. -/
theorem rate_to_seat {s : ℂ} {z : ℕ → ℂ} (hz : Tendsto z atTop (𝓝 s))
    {B p : ℝ} (hp : 0 < p) (hB : 0 ≤ B)
    (hinc : ∀ᶠ n in atTop,
      |(z (n + 1)).re - (z n).re| ≤ B * (n : ℝ) ^ (-(p + 1))) :
    ∀ᶠ N in atTop,
      |(z N).re - s.re| ≤ B * (p + 1) / p * (N : ℝ) ^ (-p) :=
  rate_of_increment_bound
    ((Complex.continuous_re.tendsto s).comp hz) hp hB hinc

/-- **The atomic squeeze** — the `rate` bound for a SINGLE tracked
family is already the anchoring: `z → s` plus `|(z N).re − 1/4| ≤
C·N^{−α}` forces `s.re = 1/4` by uniqueness of limits (the real part
converges to both `s.re` and `1/4`). The mirror-compound mechanism —
`Re z_N − 1/4 = |Q_N|·|z*|/(2|g′_N|)` with `Q_N = det(I−M(pair z))`
(MIRROR-COMPOUND: `|Q_N|` tail-sized at `N^{−3/2}`) — is precisely a
producer of the hypothesis below. -/
theorem seat_on_line_of_tail {s : ℂ} {z : ℕ → ℂ}
    (hz : Tendsto z atTop (𝓝 s)) {C α : ℝ} (hα : 0 < α)
    (hb : ∀ᶠ N in atTop, |(z N).re - 1 / 4| ≤ C * (N : ℝ) ^ (-α)) :
    s.re = 1 / 4 := by
  have hbound : Tendsto (fun N : ℕ ↦ C * (N : ℝ) ^ (-α))
      atTop (𝓝 0) := by
    have h := (tendsto_rpow_neg_atTop hα).comp
      tendsto_natCast_atTop_atTop
    have h2 := h.const_mul C
    simpa [Function.comp_apply, mul_zero] using h2
  have hz0 : Tendsto (fun N : ℕ ↦ (z N).re - 1 / 4) atTop (𝓝 0) :=
    squeeze_zero_norm' (hb.mono fun N hN ↦ by
      rwa [Real.norm_eq_abs]) hbound
  have hre : Tendsto (fun N : ℕ ↦ (z N).re) atTop (𝓝 (1 / 4 : ℝ)) :=
    tendsto_sub_nhds_zero_iff.mp hz0
  have hre2 : Tendsto (fun N : ℕ ↦ (z N).re) atTop (𝓝 s.re) :=
    (Complex.continuous_re.tendsto s).comp hz
  exact tendsto_nhds_unique hre2 hre

/-- **The defect-bound route** — the mirror mechanism's abstract
shape: if the axis defect `|(z N).re − 1/4|` is dominated by any
eventually-`C·N^{−α}` sequence `q` (the Q-bound `|Q_N| ≤ c·N^{−3/2}`
composed with the kiss factor `|z*|/(2|g′|)`), the `rate` field's
bound-shape is produced. -/
theorem rate_of_defect_bound {s : ℂ} {z : ℕ → ℂ}
    {q : ℕ → ℝ} {C α : ℝ} (hα : 0 < α)
    (hq : ∀ᶠ N in atTop, |(z N).re - 1 / 4| ≤ q N)
    (hqb : ∀ᶠ N in atTop, q N ≤ C * (N : ℝ) ^ (-α)) :
    ∃ C' : ℝ, ∃ α' : ℝ, 0 < α' ∧
      ∀ᶠ N : ℕ in atTop, |(z N).re - 1 / 4| ≤ C' * (N : ℝ) ^ (-α') :=
  ⟨C, α, hα, hq.mp (hqb.mono fun _ hb hqN ↦ le_trans hqN hb)⟩

/-- **The single-seat reduction** — `rate` applied to ONE
critical seat already gives `s.re = 1/4`; the ∀'s in the
contract are for coverage, not strength. -/
theorem seat_on_line (F : DevinoidFamily) (C : ConfinementObligations F)
    {s : ℂ} (h0 : 0 < s.re) (h1 : s.re < 1 / 2)
    (hm : F.readLim.M11 s = 1 / 2) : s.re = 1 / 4 := by
  obtain ⟨d, hd, c, α, hα, hb⟩ := C.rate s h0 h1 hm
  exact seat_on_line_of_tail hd hα hb

/-- **The converse** — given the anchor `s.re = 1/4`, the seat-bound
IS the line-bound: the increment machinery produces the `rate`
field outright. Together with `seat_on_line_of_tail` this is the
formal equivalence `rate(s) ⟺ (s.re = 1/4) ∧ increment bound` —
the terminal finding of the v1.6 campaign (DEFECT-INCREMENT):
quantified over the critical set, `rate` is RH verbatim. -/
theorem rate_of_seat_bound_and_anchor {s : ℂ} {z : ℕ → ℂ}
    (hz : Tendsto z atTop (𝓝 s)) (hanchor : s.re = 1 / 4)
    {B p : ℝ} (hp : 0 < p) (hB : 0 ≤ B)
    (hinc : ∀ᶠ n in atTop,
      |(z (n + 1)).re - (z n).re| ≤ B * (n : ℝ) ^ (-(p + 1))) :
    ∃ C : ℝ, ∃ α : ℝ, 0 < α ∧
      ∀ᶠ N : ℕ in atTop, |(z N).re - 1 / 4| ≤ C * (N : ℝ) ^ (-α) := by
  refine ⟨B * (p + 1) / p, p, hp, ?_⟩
  have hb := rate_to_seat hz hp hB hinc
  refine hb.mono fun N hN ↦ ?_
  rwa [hanchor] at hN

/-- **The forward direction of the per-seat equivalence** — a
line-bound on a convergent family forces the anchor:
`(∃ bound) → s.re = 1/4` (the converse is
`rate_of_seat_bound_and_anchor`; together they are the full
equivalence `rate ⟺ (s.re = 1/4) ∧ increment bound`). -/
theorem anchor_of_rate {s : ℂ} {z : ℕ → ℂ}
    (hz : Tendsto z atTop (𝓝 s)) :
    (∃ C : ℝ, ∃ α : ℝ, 0 < α ∧
      ∀ᶠ N : ℕ in atTop, |(z N).re - 1 / 4| ≤ C * (N : ℝ) ^ (-α))
      → s.re = 1 / 4 := fun ⟨c, α, hα, hb⟩ ↦
  seat_on_line_of_tail hz hα hb

/-- **The within-form** — "the limit's position is within the known
center" IS `pair s = s`: the seat is its own mirror, sitting on the
crease (`pair`'s fixed line `re = 1/4`, via `pair_fixed_iff`). The
rate field, the anchor, and pair-fixity are one statement — the
proof obligation is to EXHIBIT the withinness. The limit is within
the truncation sequence (limits always are), but the withinness is
asymptotic: the defect's bits stabilize only to `δ_∞`, and reading
the stabilized prefix IS the ∀-energy the criterion prices. -/
theorem rate_iff_pair_fixed {s : ℂ} {z : ℕ → ℂ}
    (hz : Tendsto z atTop (𝓝 s))
    {B p : ℝ} (hp : 0 < p) (hB : 0 ≤ B)
    (hinc : ∀ᶠ n in atTop,
      |(z (n + 1)).re - (z n).re| ≤ B * (n : ℝ) ^ (-(p + 1))) :
    (∃ C : ℝ, ∃ α : ℝ, 0 < α ∧
      ∀ᶠ N : ℕ in atTop, |(z N).re - 1 / 4| ≤ C * (N : ℝ) ^ (-α))
      ↔ pair s = s :=
  ⟨fun hb ↦ (pair_fixed_iff s).mpr (anchor_of_rate hz hb),
   fun hf ↦ rate_of_seat_bound_and_anchor hz
     ((pair_fixed_iff s).mp hf) hp hB hinc⟩

end DevinoidCriterion

-- Axiom audit — the proven spine carries nothing of its own.
#print axioms DevinoidCriterion.det_factor
#print axioms DevinoidCriterion.resolvent_uniform
#print axioms DevinoidCriterion.rh_of_confinement
#print axioms DevinoidCriterion.confinement_of_obligations
#print axioms DevinoidCriterion.abs_sub_le_tsum_increment
#print axioms DevinoidCriterion.tsum_nat_rpow_tail
#print axioms DevinoidCriterion.rate_of_increment_bound
#print axioms DevinoidCriterion.rate_to_seat
#print axioms DevinoidCriterion.seat_on_line_of_tail
#print axioms DevinoidCriterion.rate_of_defect_bound
#print axioms DevinoidCriterion.seat_on_line
#print axioms DevinoidCriterion.rate_of_seat_bound_and_anchor
#print axioms DevinoidCriterion.anchor_of_rate
#print axioms DevinoidCriterion.cauchy_rate_of_increment_bound
#print axioms DevinoidCriterion.rate_iff_pair_fixed
#print axioms DevinoidCriterion.eigenratio_of_ker
#print axioms DevinoidCriterion.door_unique
#print axioms DevinoidCriterion.door_antisymm
#print axioms DevinoidCriterion.pair_inv
#print axioms DevinoidCriterion.pair_fixed_iff
#print axioms DevinoidCriterion.weight_mirror
#print axioms DevinoidCriterion.eigen_vieta
#print axioms DevinoidCriterion.compound_factor
#print axioms DevinoidCriterion.mirror_quotient
#print axioms DevinoidCriterion.seat_exact
#print axioms DevinoidCriterion.first_order_eigen
#print axioms DevinoidCriterion.fixedSet_eq
#print axioms DevinoidCriterion.criterion_pointwise
#print axioms DevinoidCriterion.disc_balance
#print axioms DevinoidCriterion.ep_iff
#print axioms DevinoidCriterion.eigenim_characterization
#print axioms DevinoidCriterion.det_one_sub
#print axioms DevinoidCriterion.disc_balance_gen
#print axioms DevinoidCriterion.ep_iff_gen
#print axioms DevinoidCriterion.ad_sl2_det
#print axioms DevinoidCriterion.ad_sl2_det_at_ep
#print axioms DevinoidCriterion.ad_sl2_det_at_door
#print axioms DevinoidCriterion.ad_sl2_ratio
#print axioms DevinoidCriterion.ad_sl2_of_door
#print axioms DevinoidCriterion.ad_sl2_det_one
#print axioms DevinoidCriterion.ad_sl2_trace
#print axioms DevinoidCriterion.hurwitz_pole_half
#print axioms DevinoidCriterion.zeta_sub_one_ext
#print axioms DevinoidCriterion.zeta_ext_eq
#print axioms DevinoidCriterion.zeta_ext_at_one
#print axioms DevinoidCriterion.DevinoidRead.block_det
#print axioms DevinoidCriterion.DevinoidRead.blockRes_00
#print axioms DevinoidCriterion.DevinoidRead.block_compression
#print axioms DevinoidCriterion.DevinoidRead.seat_iff_zeta
#print axioms DevinoidCriterion.matrix_weinstein_aronszajn
#print axioms DevinoidCriterion.det_one_sub_eq_det_restrict
#print axioms DevinoidCriterion.weinstein_aronszajn
#print axioms DevinoidCriterion.det_factorization
#print axioms DevinoidCriterion.criterion_equiv
#print axioms DevinoidCriterion.desert_residue

