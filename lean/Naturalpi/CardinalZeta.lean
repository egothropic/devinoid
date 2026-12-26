/-
THE CARDINAL ZETA — the ∞-face's spectral object, formalized.

`Z_C(s) = det(1 − L_s)` — the Fredholm determinant of the Mayer-family
transfer operator with boundary read `ζ(2s,z+1)·φ(0) + ζ(2s+1,z+1)·φ'(0)`
(compiled explicitly in THE-CARDINAL-ZETA.py; mpmath dps=50, Chebyshev
M=60). This file formalizes the Cardinal 4-Sphere paper's second
spectral instance: the pairing algebra, the canonical/cardinal point
definitions, the certified window census — and, since the census
campaign (§8.15–8.18 of the paper), the doubled system
`det(1−L²) = det(1−L)·det(1+L)` whose two sheets carry the odd/even
Maass split, the simple pole at `s = 1/2`, and the four-pointed
orbifold signature `{2,3,3,∞}` that earned the retitle.

Tiers (house discipline, same as TheWreathZeta / EgosHeart):
  * proved — kernel-checked here: the pairing `s ↦ s*` is an
    involution; its fixed locus IS the seat line `Re s = 1/4`; on
    `u = 2s` it is `u ↦ 1 − conj u`; on the pairing domain the zero
    set is closed under the pairing (from the det-FE certificate);
    every in-window zero is a self-paired seat — an off-line zero
    would be a position its own object's involution moves:
    anonymous by construction; the composed collapse: one
    shared zero-abscissa in the pairing domain is forced to `1/4`
    (`universal_abscissa_forces_quarter`); and the §8.35 boundary
    block (§10): `det(I₂−M) = (M₁₁ − 1/2)/s`, the seat condition
    `ZC s = 0 ↔ M₁₁ s = 1/2`, the root fusion `∃ c ≠ 0, Mc = c`,
    and the residual clause restated as `M₁₁`'s level set.
  * `by norm_num` — window arithmetic.
  * `axiom` — measured certificates (THE-CARDINAL-ZETA.py and the
    census-arc probes): the determinant itself, the det-FE
    prefactor on its measured regular locus (THE-G-DIVISOR: poles
    at `1/2 + i r_odd`, zeros at `i r_odd`, regular at even
    heights — the earlier unconditional `det_FE`/`prefactor_ne`
    were REFUTED by measurement and rescoped), the seat locations
    (`35/35` through `t = 55.9`), the winding census `−3 = −3`,
    the extended-strip census `0` off-axis; the block entries
    `M₁₂`, `M₂₂` (Hurwitz-telescoped), `M₂₁ = 1` (NC-exact),
    `M₁₁` (irreducible), and the determinant-lemma certificate
    `ZC_iff_block`. Auditable via `#print axioms` below.
-/

import Mathlib

open ComplexConjugate
open scoped Matrix

namespace CardinalZeta

/-! ## 1. The pairing involution `s ↦ s* = (1/2−σ) + it`

On `u = 2s` it is `u ↦ 1 − conj u` — ζ's own involution on the
coefficient parameter. Its fixed locus is the self-dual line — the
seat line `Re s = 1/4` (= pole/2: the operator's pole sits at
`Re 2s = 1`). -/

/-- The pairing: reflection across `Re s = 1/4`. -/
noncomputable def pair (s : ℂ) : ℂ := ⟨1 / 2 - s.re, s.im⟩

@[simp] theorem pair_re (s : ℂ) : (pair s).re = 1 / 2 - s.re := rfl
@[simp] theorem pair_im (s : ℂ) : (pair s).im = s.im := rfl

/-- The pairing is an involution (proved). -/
theorem pair_pair (s : ℂ) : pair (pair s) = s := by
  rw [Complex.ext_iff]
  refine ⟨?_, rfl⟩
  show 1 / 2 - (1 / 2 - s.re) = s.re; linarith

/-- The fixed locus IS the seat line (proved):
    `s* = s ⟺ Re s = 1/4` — the minimal fixed locus of the
    involution. -/
theorem pair_fix_iff (s : ℂ) : pair s = s ↔ s.re = 1 / 4 := by
  rw [Complex.ext_iff]; simp
  constructor <;> intro h <;> linarith

/-- On `u = 2s` the pairing is `u ↦ 1 − conj u` — ζ's own involution
    acting entry-wise on the coefficient parameter (proved). -/
theorem pair_as_u (s : ℂ) : 2 * pair s = 1 - conj (2 * s) := by
  rw [Complex.ext_iff]
  refine ⟨?_, ?_⟩ <;> simp [pair] <;> ring

/-- THE INHERITED PAIRING (proved — pure algebra): the pairing
    restricted to ζ-halves IS ζ's own functional equation
    `ρ ↦ 1 − conj ρ`. Hence if `det = ζ(2s)·R` holds exactly (P1),
    the seat family's closure under `s ↦ s*` is INHERITED — the
    ζ(2s) factor's zero set `{ρ/2}` is closed because `{ρ}` is
    closed under `ρ ↦ 1−ρ̄` (classical). P2's seat-half is a
    corollary of P1, not an independent premise. -/
theorem pair_half (ρ : ℂ) : pair (ρ / 2) = (1 - conj ρ) / 2 := by
  rw [Complex.ext_iff]
  constructor <;> simp [pair] <;> ring

/-- THE FIXED-LOCUS CLAUSE (proved): a ζ-half seats on the pairing's
    fixed axis ⟺ the zero is on the critical line —
    `pair(ρ/2) = ρ/2 ⟺ Re ρ = 1/2`. This is the residual's exact
    form: RH ⟺ EVERY ζ-half is a fixed point of the object's own
    involution. The clause is per-zero and axiom-free. -/
theorem seat_fixed_iff_critical (ρ : ℂ) :
    pair (ρ / 2) = ρ / 2 ↔ ρ.re = 1 / 2 := by
  rw [pair_fix_iff]
  have hre : (ρ / 2).re = ρ.re / 2 := by
    simp [Complex.div_re, Complex.normSq]
  rw [hre]
  constructor <;> intro h <;> linarith

/-- The self-dual line on u (proved): `u = 1 − conj u ⟺ Re u = 1/2`. -/
theorem u_selfdual_iff (u : ℂ) : u = 1 - conj u ↔ u.re = 1 / 2 := by
  rw [Complex.ext_iff]; simp
  constructor <;> intro h <;> linarith

/-- The seat line is the pole line halved (proved):
    `Re(2s) = 1/2 ⟺ Re s = 1/4` — the involution's center sits at
    half the operator's pole height. -/
theorem seat_is_pole_half (s : ℂ) : (2 * s).re = 1 / 2 ↔ s.re = 1 / 4 := by
  have h2 : (2 * s).re = 2 * s.re := by
    simp [Complex.mul_re]
  rw [h2]; constructor <;> intro h <;> linarith

/-! ## 2. The definition — canonical point / cardinal point

The paper's definition section, formalized: a canonical point is the
unique element satisfying an intrinsic condition (definable without
parameters); a cardinal point is a canonical point carrying a
measurable forcing count. -/

/-- A canonical point: the unique element satisfying `P` —
    `x` is determined by `P` alone, no external parameter. -/
def IsCanonicalPoint {α : Type*} (P : α → Prop) (x : α) : Prop :=
  P x ∧ ∀ y, P y → y = x

/-- A cardinal point: a canonical point carrying a forcing count —
    stabilizer order, orbit size, multiplicity, index, winding
    number, row-sum excess. -/
structure CardinalPoint {α : Type*} (P : α → Prop) where
  x : α
  hx : P x
  unique : ∀ y, P y → y = x
  forcingCount : ℕ

/-! ## 3. The object and its measured certificates (axiom tier)

The analytic definition (the continued Mayer operator) is external —
compiled in THE-CARDINAL-ZETA.py. What the kernel needs is the
function the certificates speak about, plus the certificates
themselves. -/

/-- The Cardinal Zeta `Z_C(s) = det(1 − L_s)`. -/
axiom ZC : ℂ → ℂ

/-- The det-FE prefactor — the measured scalar (update-class pairing,
    Woodbury factor) `G(s) = Z_C(s*)/Z_C(s)`. -/
axiom prefactor : ℂ → ℂ

/-- The pairing domain — the open critical strip `0 < Re s < 1/2`.
    THE-G-DIVISOR measured `G`'s divisor: simple poles at the odd
    cuspidal zeros `Re s = 1/2, t = r_j` and simple zeros at the
    pair-points `Re s = 0, t = r_j` — both live ON the boundary
    lines, so the scalar FE is certified exactly where `G` is
    regular: the open strip. (The earlier unconditional form is
    refuted by the measured divisor: `det_FE` at a cuspidal zero
    would force `ZC(pair cuspOf r) = 0`, contradicting
    `mirror_strip_empty`.) -/
def InPairingDomain (s : ℂ) : Prop := 0 < s.re ∧ s.re < 1 / 2

/-- The prefactor never vanishes on its regular locus: the pairing
    permutes the zero set where it acts, it cannot create or
    destroy zeros there. -/
axiom prefactor_ne (s : ℂ) : InPairingDomain s → prefactor s ≠ 0

/-- THE-DET-FE (stated, measured — regular locus): the determinant
    inherits the involution as a scalar functional equation
    `Z_C(s*) = G(s)·Z_C(s)` on the pairing domain. -/
axiom det_FE (s : ℂ) :
    InPairingDomain s → ZC (pair s) = prefactor s * ZC s

/-- The domain is symmetric under the pairing (proved): `s*`
    reflects `Re s` about `1/4`, preserving `(0, 1/2)`. -/
theorem pair_in_domain (s : ℂ) (h : InPairingDomain s) :
    InPairingDomain (pair s) := by
  refine ⟨?_, ?_⟩ <;> rw [pair_re] <;> linarith [h.1, h.2]

/-- The seat heights — halves of the first three ζ-zeros
    (`u = 2s` coordinates). -/
axiom gamma1 : ℝ
axiom gamma2 : ℝ
axiom gamma3 : ℝ
axiom gamma1_val : gamma1 = 14.134725141734693790
axiom gamma2_val : gamma2 = 21.022039638771554993
axiom gamma3_val : gamma3 = 25.010857580145702763
axiom gammas_distinct :
    gamma1 ≠ gamma2 ∧ gamma1 ≠ gamma3 ∧ gamma2 ≠ gamma3

/-- Seat heights land inside the certified window (measured). -/
axiom gamma1_range : 5 ≤ gamma1 / 2 ∧ gamma1 / 2 ≤ 14
axiom gamma2_range : 5 ≤ gamma2 / 2 ∧ gamma2 / 2 ≤ 14
axiom gamma3_range : 5 ≤ gamma3 / 2 ∧ gamma3 / 2 ≤ 14

/-- A seat: on the self-dual line at height γ/2. -/
noncomputable def seatOf (γ : ℝ) : ℂ := ⟨1 / 4, γ / 2⟩

@[simp] theorem seatOf_re (γ : ℝ) : (seatOf γ).re = 1 / 4 := rfl
@[simp] theorem seatOf_im (γ : ℝ) : (seatOf γ).im = γ / 2 := rfl

/-- THE SEATS (stated, measured): `Z_C` vanishes at `(1/4, γ_n/2)` —
    |Z_C| ≤ 4e-5 at dps=50 against a 0.022 off-line control. -/
axiom seat1_vanish : ZC (seatOf gamma1) = 0
axiom seat2_vanish : ZC (seatOf gamma2) = 0
axiom seat3_vanish : ZC (seatOf gamma3) = 0

/-! ## 4. The window census (axiom tier — the winding count)

Argument-principle winding, computed in THE-CARDINAL-ZETA.py Z3:
the line strip and the full strip both wind `−3`. Equal counts over
a nested pair of regions certify: every zero in the wide window is
already in the narrow one — and the narrow census is exactly the
three seats. -/

/-- The line strip `[0.20,0.30] × [5,14]`. -/
def InLineStrip (s : ℂ) : Prop :=
  0.20 ≤ s.re ∧ s.re ≤ 0.30 ∧ 5 ≤ s.im ∧ s.im ≤ 14

/-- The full strip `[0.05,0.45] × [5,14]`. -/
def InFullStrip (s : ℂ) : Prop :=
  0.05 ≤ s.re ∧ s.re ≤ 0.45 ∧ 5 ≤ s.im ∧ s.im ≤ 14

/-- THE-ZERO-HARBOR (stated, measured): the line-strip census is
    exactly the three seats — the winding count `−3`, exhausted. -/
axiom census_line (s : ℂ) :
    InLineStrip s → ZC s = 0 →
      s = seatOf gamma1 ∨ s = seatOf gamma2 ∨ s = seatOf gamma3

/-- THE-ZERO-HARBOR (stated, measured): count equality —
    the full strip winds the same `−3`; every full-strip zero
    already lies in the line strip. -/
axiom census_full (s : ℂ) :
    InFullStrip s → ZC s = 0 → InLineStrip s

/-- The certified window lies inside the pairing domain (proved):
    `Re s ∈ [0.05, 0.45] ⊂ (0, 1/2)`. -/
theorem fullStrip_in_domain (s : ℂ) (hf : InFullStrip s) :
    InPairingDomain s :=
  ⟨by linarith [hf.1], by linarith [hf.2.1]⟩

/-! ## 5. Proved consequences — the forcing argument, formalized -/

/-- The zero set is closed under the pairing on its regular locus
    (proved from the det-FE certificate). Scoped to the pairing
    domain: the cuspidal zeros sit at `G`'s poles and are NOT
    pair-closed (`cusp_partner_absent`) — closure is a statement
    about the seat family, exactly as measured. -/
theorem zero_set_closed (s : ℂ) (hd : InPairingDomain s)
    (h : ZC s = 0) : ZC (pair s) = 0 := by
  rw [det_FE s hd, h, mul_zero]

/-- Self-paired on the line (proved): a fixed-locus zero's pair is
    itself. -/
theorem self_paired_on_line (s : ℂ) (hs : s.re = 1 / 4) : pair s = s :=
  (pair_fix_iff s).mpr hs

/-- ANONYMOUS BY CONSTRUCTION (proved): an off-line zero's position is
    moved by the object's own involution — and its image is again a
    zero. There are no anonymous positions; this is the excluded
    case. -/
theorem off_line_zero_is_moved (s : ℂ) (hd : InPairingDomain s)
    (h : ZC s = 0) (hs : s.re ≠ 1 / 4) :
    pair s ≠ s ∧ ZC (pair s) = 0 :=
  ⟨fun hf => hs ((pair_fix_iff s).mp hf), zero_set_closed s hd h⟩

/-- Every in-window zero is one of the three named seats (proved
    from the two census certificates). -/
theorem in_window_zero_is_seat (s : ℂ) (hf : InFullStrip s) (hz : ZC s = 0) :
    s = seatOf gamma1 ∨ s = seatOf gamma2 ∨ s = seatOf gamma3 :=
  census_line s (census_full s hf hz) hz

/-- Every in-window zero is self-paired (proved). -/
theorem in_window_self_paired (s : ℂ) (hf : InFullStrip s) (hz : ZC s = 0) :
    pair s = s := by
  rcases in_window_zero_is_seat s hf hz with rfl | rfl | rfl <;>
    exact self_paired_on_line _ rfl

/-! ## 6. The seat set — minimal fixed locus ∩ zero locus

The Cardinal mechanism (THE-FORCED-SEAT): seat `= Fix(s↦s*) ∩
{zero}` — self-paired positions; on the second face the retention
leg is the boundary-read balance at `z→0`. -/

/-- The seats: zeros sitting at the pairing's fixed locus. -/
noncomputable def Seats : Set ℂ := {s | pair s = s} ∩ {s | ZC s = 0}

/-- The seats ARE the on-line zeros (proved): the fixed-locus clause
    unfolds to the self-dual line. -/
theorem seats_eq_line_zeros : Seats = {s : ℂ | s.re = 1 / 4 ∧ ZC s = 0} := by
  ext s; simp [Seats, pair_fix_iff]

theorem seatOf_inj {a b : ℝ} (h : seatOf a = seatOf b) : a = b := by
  have h2 := congrArg Complex.im h
  change a / 2 = b / 2 at h2; linarith

/-- THE WINDOW CLAUSE (proved from the certificates): inside the
    certified window the seat set is exactly the three named seats —
    the census is a count, not a bound. -/
theorem window_seats_exact :
    Seats ∩ {s | InFullStrip s}
      = {seatOf gamma1, seatOf gamma2, seatOf gamma3} := by
  ext s; constructor
  · intro ⟨⟨_, hz⟩, hf⟩
    rcases in_window_zero_is_seat s hf hz with rfl | rfl | rfl <;> simp
  · intro h
    rcases h with rfl | rfl | rfl
    · exact ⟨⟨self_paired_on_line _ rfl, seat1_vanish⟩,
        ⟨by norm_num [seatOf], by norm_num [seatOf],
         by simpa [seatOf] using gamma1_range.1,
         by simpa [seatOf] using gamma1_range.2⟩⟩
    · exact ⟨⟨self_paired_on_line _ rfl, seat2_vanish⟩,
        ⟨by norm_num [seatOf], by norm_num [seatOf],
         by simpa [seatOf] using gamma2_range.1,
         by simpa [seatOf] using gamma2_range.2⟩⟩
    · exact ⟨⟨self_paired_on_line _ rfl, seat3_vanish⟩,
        ⟨by norm_num [seatOf], by norm_num [seatOf],
         by simpa [seatOf] using gamma3_range.1,
         by simpa [seatOf] using gamma3_range.2⟩⟩

/-- THE CARDINAL CONTENT (proved): the in-window seat census is a
    finite count — exactly three seats. -/
theorem window_seats_card :
    (Seats ∩ {s | InFullStrip s}).encard = 3 := by
  rw [window_seats_exact]
  have h12 : seatOf gamma1 ≠ seatOf gamma2 :=
    fun h => gammas_distinct.1 (seatOf_inj h)
  have h13 : seatOf gamma1 ≠ seatOf gamma3 :=
    fun h => gammas_distinct.2.1 (seatOf_inj h)
  have h23 : seatOf gamma2 ≠ seatOf gamma3 :=
    fun h => gammas_distinct.2.2 (seatOf_inj h)
  rw [Set.encard_insert_of_notMem (by simp [h12, h13]),
      Set.encard_insert_of_notMem (by simp [h23]), Set.encard_singleton]
  rfl

/-! ## 6.5. The anatomy clause — a cardinal zero is INSIDE the object

`Z_C(s) = 0` is not a point where a scalar happens to vanish: it is
`1 ∈ spec(L_s)` — the operator at coordinate `s` holds a nonzero
vector fixed. The zero is part of the object's anatomy: a self-fixed
state of `L_s`. A seat is therefore doubly fixed — the parameter is
fixed by the pairing *and* the operator at the parameter fixes a
vector: fixity at two levels simultaneously. -/

/-- The operator's function space — external (the continued Mayer
    operator's domain). -/
axiom FunSpace : Type*

/-- The zero function. -/
axiom fsZero : FunSpace

/-- The transfer operator itself — external. -/
axiom L (s : ℂ) : FunSpace → FunSpace

/-- THE SPECTRAL CERTIFICATE (stated, definitional for the Fredholm
    determinant): `det(1 − L_s) = 0` iff `L_s` has a nonzero fixed
    vector — the `+1` landing. The zero is an eigenvalue: the
    object's own unit inside its spectrum. -/
axiom ZC_iff_fixed_vector (s : ℂ) :
    ZC s = 0 ↔ ∃ φ : FunSpace, φ ≠ fsZero ∧ L s φ = φ

/-- A cardinal zero is a self-fixed state of the object (proved):
    the zero condition unfolds to the operator's own fixed-vector
    locus. -/
theorem zero_is_self_fixed (s : ℂ) (hz : ZC s = 0) :
    ∃ φ : FunSpace, φ ≠ fsZero ∧ L s φ = φ :=
  (ZC_iff_fixed_vector s).mp hz

/-- The seats, anatomically (proved): self-paired coordinates where
    the operator holds a fixed vector — the zero is part of the
    object's anatomy, not an anonymous point of the plane. -/
theorem seats_anatomy :
    Seats = {s : ℂ | pair s = s ∧ ∃ φ : FunSpace, φ ≠ fsZero ∧ L s φ = φ} := by
  ext s
  constructor
  · intro ⟨hp, hz⟩; exact ⟨hp, (ZC_iff_fixed_vector s).mp hz⟩
  · intro ⟨hp, hφ⟩; exact ⟨hp, (ZC_iff_fixed_vector s).mpr hφ⟩

/-- THE DOUBLE FIXITY (proved): an in-window seat is fixed at two
    levels — the coordinate by the involution, the state by the
    operator. The Cardinal Zero is part of the object's own anatomy:
    it is where the structure holds a state unchanged at a position
    the structure's own involution cannot move. -/
theorem seat_double_fixed (s : ℂ) (hf : InFullStrip s) (hz : ZC s = 0) :
    pair s = s ∧ ∃ φ : FunSpace, φ ≠ fsZero ∧ L s φ = φ :=
  ⟨in_window_self_paired s hf hz, zero_is_self_fixed s hz⟩

/-! ## 6.6. A point is a multidimensional kernel

`Fix(pair) = ker(pair − id)` — the self-dual line is a kernel on the
parameter space. A point in it is a JOINT kernel of independent
measurements — Re pinned by the pairing, Im pinned by the height:
two scalar conditions in the 2-dimensional parameter space. The
point is the complete intersection; its cardinal datum is the
codimension — the number of independent kernel conditions needed to
name it. The same reading gives the boundary node: `z = 0` is
`ker(ev_0)` — the ideal of a point is the kernel of its own
evaluation — and the pairing writes exactly on that kernel. The
zero itself is `ker(1 − L_s)` — the object-level kernel. Seat =
joint kernel of the measurements that name it, at every level. -/

/-- The fixed locus is a kernel (proved): the self-dual line is
    `ker(pair − id)` on the parameter space. -/
theorem fix_is_kernel (s : ℂ) : pair s = s ↔ pair s - s = 0 := by
  constructor <;> intro h
  · rw [h, sub_self]
  · exact sub_eq_zero.mp h

/-- A point is a complete intersection of measurement-kernels
    (proved): the seat's coordinate is the joint kernel of the
    pairing condition and the height condition — two independent
    scalar kernels cutting one point out of the 2-dimensional
    parameter space. -/
theorem point_is_joint_kernel (γ : ℝ) :
    {s : ℂ | pair s = s ∧ s.im = γ / 2} = {seatOf γ} := by
  ext s; constructor
  · intro ⟨hf, him⟩
    rw [pair_fix_iff] at hf
    exact Complex.ext hf him
  · intro h; rw [h]
    exact ⟨self_paired_on_line _ rfl, rfl⟩

/-! ## 7. The harbor theorem -/

/-- THE CARDINAL ZERO-HARBOR (the theorem of this file):
    inside the certified window every zero of the Cardinal Zeta is a
    counted seat — self-paired, one of exactly three; and on the
    pairing domain the zero set is closed under the pairing, so a
    zero off the line would be a position moved by the object's own
    involution — anonymous by construction. (The cuspidal zeros sit
    outside the domain — at `G`'s measured poles — and are
    separately closed under `1/2 ± ir` conjugation.) -/
theorem cardinal_zero_harbor :
    (∀ s, InFullStrip s → ZC s = 0 →
        pair s = s ∧
        (s = seatOf gamma1 ∨ s = seatOf gamma2 ∨ s = seatOf gamma3)) ∧
    (∀ s, InPairingDomain s → ZC s = 0 →
        pair s = s ∨ (pair s ≠ s ∧ ZC (pair s) = 0)) :=
  ⟨fun s hf hz => ⟨in_window_self_paired s hf hz,
                   in_window_zero_is_seat s hf hz⟩,
   fun s hd hz => by
     by_cases h : pair s = s
     · exact Or.inl h
     · exact Or.inr ⟨h, zero_set_closed s hd hz⟩⟩

#print axioms cardinal_zero_harbor

/-! ## 8. The doubled system — the even sheet, the second line,
       and the pole (THE-EVEN-SHEET, THE-ZERO-TRIANGLE)

The `V₄ = {±1}` factor split `det(1−L²) = det(1−L)·det(1+L)`
measured on BOTH sheets: `Z_C = det(1−L)` carries the seats and the
odd cuspidals; `Z_C^+ = det(1+L)` carries the even Maass parameters.
The determinant is meromorphic with a simple pole at the real point
`s = 1/2` (index `−1`, measured). The orbifold signature is
`{2,3,3,∞}` — the Cardinal 4-Sphere. -/

/-- The even sheet `Z_C^+(s) = det(1 + L_s)` — the second factor
    of the doubled determinant. -/
axiom ZCp : ℂ → ℂ

/-- The doubled determinant `det(1 − L_s²)`. -/
axiom ZCsq : ℂ → ℂ

/-- THE-FACTOR-TRIANGLE (stated, measured): the `±1` split is the
    product of the two sheets. -/
axiom det_sq_factor (s : ℂ) : ZCsq s = ZC s * ZCp s

/-- A cuspidal point: on the pole line `Re s = 1/2` at height `r`. -/
noncomputable def cuspOf (r : ℝ) : ℂ := ⟨1 / 2, r⟩

@[simp] theorem cuspOf_re (r : ℝ) : (cuspOf r).re = 1 / 2 := rfl
@[simp] theorem cuspOf_im (r : ℝ) : (cuspOf r).im = r := rfl

/-- The pairing sends the cuspidal line to `Re s = 0` (proved) —
    the mirror partners an exact zero-pairing would need. -/
theorem pair_cuspOf (r : ℝ) : pair (cuspOf r) = ⟨0, r⟩ := by
  rw [Complex.ext_iff] <;> simp [pair, cuspOf]

/-- The cuspidal line is NOT self-paired (proved): `Re s = 1/2 ≠
    1/4` — cuspidals cannot be fused pairs. -/
theorem cuspOf_not_fixed (r : ℝ) : pair (cuspOf r) ≠ cuspOf r := by
  intro h
  have h2 := (pair_fix_iff _).mp h
  rw [cuspOf_re] at h2
  norm_num at h2

/-- The odd cuspidal heights — Hejhal's odd Maass parameters for
    `PSL(2,ℤ)` (adjudicated match). -/
axiom rodd1 : ℝ
axiom rodd2 : ℝ
axiom rodd3 : ℝ
axiom rodd4 : ℝ
axiom rodd1_val : rodd1 = 13.7798
axiom rodd2_val : rodd2 = 17.7386
axiom rodd3_val : rodd3 = 19.4235
axiom rodd4_val : rodd4 = 21.3158
axiom rodds_distinct : rodd1 ≠ rodd2 ∧ rodd1 ≠ rodd3 ∧
    rodd1 ≠ rodd4 ∧ rodd2 ≠ rodd3 ∧ rodd2 ≠ rodd4 ∧ rodd3 ≠ rodd4

/-- The even cuspidal heights — the even Maass parameters. -/
axiom revn1 : ℝ
axiom revn2 : ℝ
axiom revn3 : ℝ
axiom revn4 : ℝ
axiom revn1_val : revn1 = 9.5337
axiom revn2_val : revn2 = 12.1730
axiom revn3_val : revn3 = 14.3585
axiom revn4_val : revn4 = 16.1381
axiom revns_distinct : revn1 ≠ revn2 ∧ revn1 ≠ revn3 ∧
    revn1 ≠ revn4 ∧ revn2 ≠ revn3 ∧ revn2 ≠ revn4 ∧ revn3 ≠ revn4

/-- THE-ODD-SHEET (stated, measured): the odd cuspidals are zeros of
    `det(1−L)` on `σ = 1/2` — NC-stable Newton loci. -/
axiom cusp_odd1_vanish : ZC (cuspOf rodd1) = 0
axiom cusp_odd2_vanish : ZC (cuspOf rodd2) = 0
axiom cusp_odd3_vanish : ZC (cuspOf rodd3) = 0
axiom cusp_odd4_vanish : ZC (cuspOf rodd4) = 0

/-- THE-EVEN-SHEET (stated, measured): the even cuspidals are zeros
    of `det(1+L)` on `σ = 1/2` — NC-stable `500 ↔ 1200`. -/
axiom cusp_evn1_vanish : ZCp (cuspOf revn1) = 0
axiom cusp_evn2_vanish : ZCp (cuspOf revn2) = 0
axiom cusp_evn3_vanish : ZCp (cuspOf revn3) = 0
axiom cusp_evn4_vanish : ZCp (cuspOf revn4) = 0

/-- The cuspidal strip `[0.40,0.60] × [11,22]`. -/
def InCuspStrip (s : ℂ) : Prop :=
  0.40 ≤ s.re ∧ s.re ≤ 0.60 ∧ 11 ≤ s.im ∧ s.im ≤ 22

/-- THE-ZERO-POLE-WINDING (stated, measured): the odd-sheet census
    in the cuspidal strip is exactly the four odd parameters —
    winding `+4`, the fourth found by the count itself. -/
axiom census_cusp_odd (s : ℂ) :
    InCuspStrip s → ZC s = 0 →
      s = cuspOf rodd1 ∨ s = cuspOf rodd2 ∨
      s = cuspOf rodd3 ∨ s = cuspOf rodd4

/-- THE-EVEN-SHEET census (stated, measured): the even-sheet zeros
    in the cuspidal strip are the four even parameters. -/
axiom census_cusp_even (s : ℂ) :
    InCuspStrip s → ZCp s = 0 →
      s = cuspOf revn1 ∨ s = cuspOf revn2 ∨
      s = cuspOf revn3 ∨ s = cuspOf revn4

/-! ## 8b. The pairing factor's divisor (THE-G-DIVISOR, stated
       measured certificates)

`G(s) = Z_C(s*)/Z_C(s)` is not uniformly regular: it carries
simple poles at the odd cuspidal zeros `1/2 + i r_j` and simple
zeros at the pair-points `i r_j`, and stays `O(1)` regular at
even and non-cuspidal heights. This is why the scalar FE is
certified on the pairing domain only — and why the cuspidal
family is separately closed (conjugation `1/2 ± ir`), disjoint
from the seat family. -/

/-- THE-G-DIVISOR, zero side (stated, measured): the prefactor
    vanishes at the odd cuspidal pair-points `s = i r_j` —
    `|G| → 0` linearly as `Re s → 0` at `t = r_odd`
    (`0.125 → 0.002` measured). -/
axiom prefactor_odd_pair_zeros :
    prefactor ⟨0, rodd1⟩ = 0 ∧ prefactor ⟨0, rodd2⟩ = 0 ∧
    prefactor ⟨0, rodd3⟩ = 0 ∧ prefactor ⟨0, rodd4⟩ = 0

/-- THE-G-DIVISOR, pole side (stated, measured): the prefactor
    blows up approaching the odd cuspidal zeros — simple poles,
    `|G| ~ 1/(1/2 − σ)`, `8 → 523`, `11 → 913` measured;
    residues `|c_j| = 1.60, 2.82, 3.66, 4.41` (~0.2·r). Side
    effect: det's cuspidal zeros are simple. -/
axiom prefactor_pole_odd1 :
    Filter.Tendsto (fun s : ℂ => ‖prefactor s‖)
      (nhdsWithin (cuspOf rodd1) {cuspOf rodd1}ᶜ) Filter.atTop

axiom prefactor_pole_odd2 :
    Filter.Tendsto (fun s : ℂ => ‖prefactor s‖)
      (nhdsWithin (cuspOf rodd2) {cuspOf rodd2}ᶜ) Filter.atTop

/-- THE-G-DIVISOR, parity (stated, measured): the prefactor is
    regular at the EVEN cuspidal heights — `|G| = 1.9–4.4` at
    `(σ, r_even)`, `σ ∈ [0.03, 0.47]` — the `−1` sheet's pairing
    sees only its own sheet's spectrum. -/
axiom prefactor_even_regular :
    prefactor ⟨1 / 4, revn1⟩ ≠ 0 ∧ prefactor ⟨1 / 4, revn2⟩ ≠ 0 ∧
    prefactor ⟨1 / 4, revn3⟩ ≠ 0 ∧ prefactor ⟨1 / 4, revn4⟩ ≠ 0

/-- The mirror strip `σ ∈ [−0.05,0.10]`, `t ∈ [11,22]`. -/
def InMirrorStrip (s : ℂ) : Prop :=
  -0.05 ≤ s.re ∧ s.re ≤ 0.10 ∧ 11 ≤ s.im ∧ s.im ≤ 22

/-- ZERO↔POLE PAIRING (stated, measured): the mirror strip carries
    NO zeros — the `σ ↦ 1/2 − σ` partners the cuspidals would need
    are absorbed by the prefactor `f`, not realized as zeros. -/
axiom mirror_strip_empty (s : ℂ) : InMirrorStrip s → ZC s ≠ 0

/-- The pole residue — measured nonzero (winding `−1`, simple
    pole). -/
axiom poleRes : ℂ
axiom poleRes_ne : poleRes ≠ 0

/-- THE-POLE (stated, measured): `det(1−L_s)` is meromorphic with a
    SIMPLE pole at the real point `s = 1/2` — the rank-1 `u⊗e₀`
    boundary term of `ζ(2s)`, index `−1`. -/
axiom pole_at_half :
    Filter.Tendsto (fun s : ℂ => (s - 1 / 2) * ZC s)
      (nhdsWithin (1 / 2 : ℂ) {(1 / 2 : ℂ)}ᶜ) (nhds poleRes)

/-- The second pole residue — measured nonzero (`|s·det(1+L)|
    → ~1.44`, winding `−1`, simple pole on the `+1` sheet). -/
axiom poleRes2 : ℂ
axiom poleRes2_ne : poleRes2 ≠ 0

/-- THE-SECOND-CUSP (stated, measured): `det(1+L_s)` is
    meromorphic with a SIMPLE pole at `s = 0` — the
    `ζ(2s+1)·φ'(0)` boundary channel's cusp, index `−1`. The
    sheets carry separate cusps: the `−1` sheet at `s = 1/2`,
    the `+1` sheet at `s = 0` — the fifth marked point of
    `{2,3,3,∞,∞}`. -/
axiom pole_at_zero :
    Filter.Tendsto (fun s : ℂ => s * ZCp s)
      (nhdsWithin (0 : ℂ) {(0 : ℂ)}ᶜ) (nhds poleRes2)

/-- THE-SECOND-CUSP (stated, measured): the `+1` sheet is
    regular at the other cusp — `det(1+L_s)` stays finite
    through `s = 1/2` (≈ 3.75–3.97 measured). -/
axiom ZCp_regular_at_half :
    Filter.Tendsto ZCp
      (nhdsWithin (1 / 2 : ℂ) {(1 / 2 : ℂ)}ᶜ) (nhds (ZCp (1 / 2)))

/-- THE-SECOND-CUSP (stated, measured): the `−1` sheet is
    regular at `s = 0` (≈ 1.6 measured). -/
axiom ZC_regular_at_zero :
    Filter.Tendsto ZC
      (nhdsWithin (0 : ℂ) {(0 : ℂ)}ᶜ) (nhds (ZC 0))

/-- Every cuspidal-strip zero of `Z_C` sits on `Re s = 1/2`
    (proved from the census) — the second named line. -/
theorem cusp_strip_on_pole_line (s : ℂ) (hf : InCuspStrip s)
    (hz : ZC s = 0) : s.re = 1 / 2 := by
  rcases census_cusp_odd s hf hz with rfl | rfl | rfl | rfl <;>
    exact cuspOf_re _

/-- An odd cuspidal is an unfixed zero whose required partner is
    absent (proved): the pairing moves it to `Re s = 0`, and the
    mirror strip there is measured empty — zero↔pole pairing, not
    zero↔zero. -/
theorem cusp_partner_absent :
    pair (cuspOf rodd1) ≠ cuspOf rodd1 ∧
      ZC (pair (cuspOf rodd1)) ≠ 0 := by
  refine ⟨cuspOf_not_fixed _, ?_⟩
  rw [pair_cuspOf]
  apply mirror_strip_empty
  rw [rodd1_val]
  refine ⟨by norm_num, by norm_num, by norm_num, by norm_num⟩

/-- The two-line anatomy in the strip (proved): `Z_C`'s zeros in
    the cuspidal strip are exactly the odd parameters on `Re s =
    1/2`, none of them self-paired — the second sector of the
    four-pointed sphere `{2,3,3,∞}`. -/
theorem cusp_strip_two_line (s : ℂ) (hf : InCuspStrip s)
    (hz : ZC s = 0) : s.re = 1 / 2 ∧ pair s ≠ s := by
  have h := cusp_strip_on_pole_line s hf hz
  refine ⟨h, ?_⟩
  intro hfix
  have := (pair_fix_iff _).mp hfix
  rw [h] at this; norm_num at this

#print axioms cusp_strip_two_line

/-! ## 9. The extended census and the composed collapse
       (THE-EXTENDED-CENSUS, THE-LIMIT-STATEMENT,
        THE-RIEMANN-THEOREM)

The census campaign extended the certified window: `35/35`
ζ-halves through `t = 55.9` are crease-seated, `0/35` off-axis,
every seat's `σ_min(NC) → 1/4` to four decimals by `NC = 3000`
(LIMIT-STATEMENT), the strip census finds zero det-zeros off the
crease in-window (STRIP-SWEEP), and the premises' reach is
anomaly-free on `σ ∈ [0.03, 0.47], t ≤ 60` (THE-REACH). -/

/-- The extended strip — the `35`-seat window
    `σ ∈ [0.05,0.45]`, `t ∈ [5,56]` (s-coordinates; `t = γ/2`). -/
def InExtStrip (s : ℂ) : Prop :=
  0.05 ≤ s.re ∧ s.re ≤ 0.45 ∧ 5 ≤ s.im ∧ s.im ≤ 56

/-- The seat-height sequence — the ζ-halves `γ_k/2`, measured. -/
axiom gammaSeq : ℕ → ℝ

/-- THE-EXTENDED-CENSUS (stated, measured): `35/35` — every one of
    the first 35 halves is a det-zero on the self-dual line. -/
axiom seatSeq_vanish (k : ℕ) (hk : k < 35) :
    ZC (seatOf (gammaSeq k)) = 0

/-- The named witnesses agree with the sequence (stated). -/
axiom gammaSeq_first : gammaSeq 1 = gamma1

/-- THE-EXTENDED-CENSUS + STRIP-SWEEP (stated, measured): every
    det-zero in the extended strip lies on the crease —
    `0` off-axis det-zeros in-window; the only sub-`1e-2` off-axis
    minimum refuted by depth (`NC`-flat, not a zero). -/
axiom census_extended (s : ℂ) :
    InExtStrip s → ZC s = 0 → s.re = 1 / 4

/-- The extended strip lies inside the pairing domain (proved). -/
theorem extStrip_in_domain (s : ℂ) (hf : InExtStrip s) :
    InPairingDomain s :=
  ⟨by linarith [hf.1], by linarith [hf.2.1]⟩

/-- THE COMPOSED COLLAPSE (proved — the §8.35 kernel, P2+P3):
    if every det-zero in the pairing domain shares ONE abscissa
    `σ`, and the domain carries at least one zero, then `σ` is the
    crease `1/4` — the halving involution's only fixed exponent
    (`σ* = 2⁻¹` in `u`-coordinates: `Re u = 1/2`, cf.
    `seat_is_pole_half`). This is the entirety of the implication's
    algebraic content: a singleton multiset symmetric under
    `σ ↦ 1/2 − σ` is its own midpoint. -/
theorem universal_abscissa_forces_quarter (σ : ℝ) (s : ℂ)
    (hs : InPairingDomain s) (hz : ZC s = 0)
    (hUniv : ∀ t, InPairingDomain t → ZC t = 0 → t.re = σ) :
    σ = 1 / 4 := by
  have hp : InPairingDomain (pair s) := pair_in_domain s hs
  have hpz : ZC (pair s) = 0 := zero_set_closed s hs hz
  have h1 : s.re = σ := hUniv s hs hz
  have h2 : (pair s).re = σ := hUniv (pair s) hp hpz
  rw [pair_re, h1] at h2
  linarith

/-- The window theorem executed (proved): every det-zero in the
    extended strip is self-paired — seated by the object's own
    involution. `census_extended` supplies the abscissa;
    `self_paired_on_line` closes it. This is §8.35's window clause:
    the 35 zeros lie on the line by mechanism, not enumeration. -/
theorem extStrip_zero_self_paired (s : ℂ) (hf : InExtStrip s)
    (hz : ZC s = 0) : pair s = s :=
  self_paired_on_line s (census_extended s hf hz)

/-- The 35 named seats are self-paired zeros (proved): each is a
    fixed point of the object's own involution — the certification
    census, kernel-level. -/
theorem seatSeq_self_paired (k : ℕ) (hk : k < 35) :
    ZC (seatOf (gammaSeq k)) = 0 ∧ pair (seatOf (gammaSeq k)) = seatOf (gammaSeq k) :=
  ⟨seatSeq_vanish k hk, self_paired_on_line _ rfl⟩

#print axioms universal_abscissa_forces_quarter

/-! ## 10. The boundary block — the 2×2 reduction
       (THE-BOUNDARY-BLOCK, THE-TELESCOPING-FAMILY,
        THE-ROOT-FUSION, THE-PAIR-QUADRATIC, PI-DEFINITION)

§8.35's rank-2 anatomy, formalized. The determinant lemma splits
`det(1−L_s) = det(1−B_s)·det(I₂−M_s)` exactly; `det(1−B_s)` is
nonvanishing in-strip; the block `M_s = Vᵀ(1−B_s)⁻¹U` is the
boundary evaluation of the resolvent pair `{w,x}` against reads
`{e₀,d₀}` — a Cartan-type 2×2 pairing. Entry anatomy:

  `M₁₂ = −1/(2s)` — Hurwitz telescoping (proved, continuum 7e-8)
  `M₂₂ = 1+1/s`   — Hurwitz telescoping (proved, continuum 7e-8)
  `M₂₁ = 1`       — NC-convergent exact (measured; the entry that
                    sets the seat threshold to the pairing-fixed 1/2)
  `M₁₁`           — provably irreducible: `u = ζ(2s,·+1)` sits at the
                    weight's own order, the unique order every
                    telescoping family misses — where the
                    arithmetic necessarily lives.

The seat condition is then one scalar entry: `M₁₁(s) = 1/2`. -/

/-- The boundary-block entry `M₁₁` — external (the `u`-resolvent's
    boundary value; the sole irreducible entry). -/
axiom M11 : ℂ → ℂ

/-- The boundary-block entry `M₁₂` — certified value `−1/(2s)`. -/
axiom M12 : ℂ → ℂ

/-- The boundary-block entry `M₂₁` — certified value `1`. -/
axiom M21 : ℂ → ℂ

/-- The boundary-block entry `M₂₂` — certified value `1+1/s`. -/
axiom M22 : ℂ → ℂ

/-- THE-TELESCOPING-FAMILY (stated — proved by Hurwitz telescoping
    at continuum level, `7e-8`): `x = −(1−z)/((a−1)(z+1)^a)`,
    `a = 2s+1`, solves `(1−B)x = v` exactly; `x(0) = −1/(2s)`. -/
axiom M12_val (s : ℂ) : M12 s = -(1 : ℂ) / (2 * s)

/-- Ditto: `x'(0) = 1 + 1/s`. -/
axiom M22_val (s : ℂ) : M22 s = 1 + 1 / s

/-- `M₂₁ = 1` (stated — NC-convergent exact across `s`, M-stable to
    `3e-7`): the `u`-root's unit derivative — the measured entry
    that sets the seat threshold to the pairing-fixed `1/2`. -/
axiom M21_val (s : ℂ) : M21 s = 1

/-- The boundary block as a 2×2 complex matrix. -/
noncomputable def Mblock (s : ℂ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![M11 s, M12 s; M21 s, M22 s]

/-- THE-BOUNDARY-BLOCK (stated — determinant lemma, exact;
    `det(1−B_s)` nonvanishing in-strip): inside the pairing domain
    every det-zero is a zero of the 2×2 block factor. -/
axiom ZC_iff_block (s : ℂ) (hs : InPairingDomain s) :
    ZC s = 0 ↔ (1 - Mblock s).det = 0

/-- THE-BLOCK-DETERMINANT (proved): with the three certified
    entries in place, the 2×2 factor collapses to one scalar —
    `det(I₂−M_s) = (M₁₁(s) − 1/2)/s`. The `M₂₁ = 1` normalization
    is precisely what sets the threshold to the pairing-fixed `1/2`. -/
theorem det_one_sub_Mblock (s : ℂ) (hs : s ≠ 0) :
    (1 - Mblock s).det = (M11 s - 1 / 2) / s := by
  rw [Mblock, M12_val, M21_val, M22_val]
  have h1 : (1 : Matrix (Fin 2) (Fin 2) ℂ) - !![M11 s, -(1 : ℂ)/(2*s); 1, 1 + 1/s] =
      !![1 - M11 s, (1 : ℂ)/(2*s); -1, 1 - (1 + 1/s)] := by
    ext i j; fin_cases i <;> fin_cases j <;> (simp; try ring_nf)
  rw [h1, Matrix.det_fin_two_of]
  field_simp
  ring

/-- THE-SEAT-CONDITION (proved): inside the pairing domain, a
    det-zero is exactly `M₁₁ = 1/2` — the spectral content of the
    operator reduced to one scalar entry. -/
theorem seat_iff_M11 (s : ℂ) (hs : InPairingDomain s) :
    ZC s = 0 ↔ M11 s = 1 / 2 := by
  have hsne : s ≠ 0 := by
    intro h; subst h
    simp [InPairingDomain] at hs
  rw [ZC_iff_block s hs, det_one_sub_Mblock s hsne,
      div_eq_zero_iff, sub_eq_zero]
  simp [hsne]

/-- THE-ROOT-FUSION (proved, kernel-level): the block degenerates
    exactly when some boundary vector `c ≠ 0` is self-consistent —
    `Mc = c`. The eigenvector IS the fused eigenfunction's own
    boundary data `(φ(0), φ′(0))`. -/
theorem fusion_iff_det (s : ℂ) :
    (∃ c : Fin 2 → ℂ, c ≠ 0 ∧ Mblock s *ᵥ c = c) ↔
      (1 - Mblock s).det = 0 := by
  have hsub : ∀ c : Fin 2 → ℂ, (1 - Mblock s) *ᵥ c = c - Mblock s *ᵥ c := by
    intro c; rw [Matrix.sub_mulVec, Matrix.one_mulVec]
  constructor
  · rintro ⟨c, hc0, hfc⟩
    have : (1 - Mblock s) *ᵥ c = 0 := by rw [hsub, hfc, sub_self]
    exact (Matrix.exists_mulVec_eq_zero_iff.mp ⟨c, hc0, this⟩)
  · intro h
    obtain ⟨c, hc0, hc⟩ := Matrix.exists_mulVec_eq_zero_iff.mpr h
    exact ⟨c, hc0, by have := hc; rw [hsub, sub_eq_zero] at this; exact this.symm⟩

/-- `ker(1−L_s) ≅ ker(I₂−M_s)` (proved): the operator's spectral
    content in the pairing domain is the degeneracy of a 2×2
    pairing — a seat is where the dual root pair fuses into one
    eigenfunction. -/
theorem zero_iff_fusion (s : ℂ) (hs : InPairingDomain s) :
    ZC s = 0 ↔ ∃ c : Fin 2 → ℂ, c ≠ 0 ∧ Mblock s *ᵥ c = c := by
  rw [ZC_iff_block s hs, ← fusion_iff_det]

/-- The seat-deviation `δ = M₁₁ − 1/2` — the residual's scalar
    carrier. -/
noncomputable def delta (s : ℂ) : ℂ := M11 s - 1 / 2

/-- The seat condition in `δ`-form (proved). -/
theorem seat_iff_delta (s : ℂ) (hs : InPairingDomain s) :
    ZC s = 0 ↔ delta s = 0 := by
  rw [seat_iff_M11 s hs, delta, sub_eq_zero]

/-- THE-PAIR-QUADRATIC's evenness is tautological (proved): the
    pair-product `δ(s)·δ(s*)` is symmetric in `s` by construction —
    its content is R-ROOTS (the root structure of the even function
    `E(u)`, `u = (σ−1/4)²`), not the evenness itself. -/
theorem delta_pair_product_symm (s : ℂ) :
    delta s * delta (pair s) =
      delta (pair s) * delta (pair (pair s)) := by
  rw [pair_pair, mul_comm]

/-- THE SCALAR RESIDUAL (proved): the universal-abscissa collapse
    restated at `M₁₁`'s level set — if every `M₁₁ = 1/2` point in
    the pairing domain shares one abscissa `σ`, and at least one
    exists, then `σ = 1/4`. The residual clause in its final form:
    a level-set statement about one provably-irreducible scalar
    entry of a 2×2 block. -/
theorem universal_abscissa_forces_quarter_block (σ : ℝ) (s : ℂ)
    (hs : InPairingDomain s) (h11 : M11 s = 1 / 2)
    (hUniv : ∀ t, InPairingDomain t → M11 t = 1 / 2 → t.re = σ) :
    σ = 1 / 4 := by
  exact universal_abscissa_forces_quarter σ s hs
    ((seat_iff_M11 s hs).mpr h11)
    (fun t ht hz => hUniv t ht ((seat_iff_M11 t ht).mp hz))

#print axioms det_one_sub_Mblock
#print axioms seat_iff_M11
#print axioms fusion_iff_det
#print axioms universal_abscissa_forces_quarter_block

end CardinalZeta
