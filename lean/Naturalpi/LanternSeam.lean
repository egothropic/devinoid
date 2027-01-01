/-
THE GRAY-CODE LANTERN — the Lean face: the meeting law, the seam law, and
the totality lemma's abstract halves.

The paper (THE-LANTERN.paper.md, Theorem 1) proves the canonical-end
specialization of Construction A is a cyclic optimal Gray code. Its proof
has exactly three mathematical steps, formalized here in the generality in
which they hold (any field, any finite-dimensional vector space):

· `meet_of_shared` — THE MEETING LAW: distinct subspaces of equal dimension
  containing a common subspace one dimension down meet in exactly it.
  (The paper's within-block adjacency, both splice seams, and the wrap.)
· `seam_eq` — THE SEAM LAW: the carried vector w, shared by both seam
  subspaces and lying outside the hyperplane containing the bases,
  generates the seam: X ⊓ Y = (B ⊓ B′) ⊔ K∙w, of dimension k − 1.
  (The block seams; Lemma 9 of Schwartz satisfied by construction.)
· `le_of_coset_subset` / `coset_eq_of_finrank_le` / `two_cosets_not_in_one`
  — THE TOTALITY LEMMA's abstract halves: a full coset of U inside a coset
  of U′ forces U ≤ U′; with finrank U′ ≤ finrank U it forces U = U′; and
  two distinct cosets of U can never lie inside one coset of such a U′.
  (The paper's §5 totality argument: chooseEnd cannot exhaust.)

The construction-specific instantiation — that the enumeration realizes
these hypotheses at every seam — is machine-verified by
`lantern-seam-proof.probe.js` at eleven parameter sets; this file is the
kernel's half of that division of labor. Lineage: registration 08f774d;
the Lean face named as the upgrade in the finding, delivered here.
-/
import Mathlib

namespace Naturalpi.LanternSeam

open Module Submodule

variable {K : Type*} [Field K] {V : Type*} [AddCommGroup V] [Module K V]

section Meeting

variable [FiniteDimensional K V]

/-- **THE MEETING LAW.** Distinct subspaces of equal dimension that both contain
a common subspace `W` of one dimension less meet in exactly `W`. -/
theorem meet_of_shared (X Y W : Submodule K V)
    (hXY : X ≠ Y) (hk : finrank K X = finrank K Y)
    (hWX : W ≤ X) (hWY : W ≤ Y)
    (hW : finrank K W + 1 = finrank K X) :
    X ⊓ Y = W := by
  have hWle : W ≤ X ⊓ Y := le_inf hWX hWY
  have hne : X ⊓ Y ≠ X := by
    intro h
    exact hXY (Submodule.eq_of_le_of_finrank_eq (inf_eq_left.mp h) hk)
  have hlt : X ⊓ Y < X := lt_of_le_of_ne inf_le_left hne
  have hrlt : finrank K ↥(X ⊓ Y) < finrank K X :=
    Submodule.finrank_lt_finrank_of_lt hlt
  have hle : finrank K ↥(X ⊓ Y) ≤ finrank K W := by omega
  exact (Submodule.eq_of_le_of_finrank_le hWle hle).symm

/-- **THE SEAM LAW.** The carried vector `w` — in both seam subspaces, outside
the hyperplane `H` containing both bases — generates the seam together with the
bases' intersection, and the seam has dimension exactly one less than the
blocks': the Gray step, by construction. -/
theorem seam_eq (X Y H B B' : Submodule K V) (w : V)
    (hXY : X ≠ Y) (hk : finrank K X = finrank K Y)
    (hBX : B ≤ X) (hB'Y : B' ≤ Y) (hBH : B ≤ H) (hB'H : B' ≤ H)
    (hwX : w ∈ X) (hwY : w ∈ Y) (hwH : w ∉ H)
    (hdim : finrank K ↥(B ⊓ B') + 2 = finrank K X) :
    X ⊓ Y = (B ⊓ B') ⊔ (K ∙ w) ∧
    finrank K ↥(X ⊓ Y) + 1 = finrank K X := by
  have hw0 : w ≠ 0 := fun h => hwH (h ▸ H.zero_mem)
  -- the line K∙w meets B ⊓ B′ only at 0: a nonzero multiple inside H puts w in H.
  have hdisj : (B ⊓ B') ⊓ (K ∙ w) = ⊥ := by
    rw [eq_bot_iff]
    intro x hx
    obtain ⟨hxBB, hxw⟩ := Submodule.mem_inf.mp hx
    obtain ⟨hxB, _⟩ := Submodule.mem_inf.mp hxBB
    obtain ⟨c, rfl⟩ := Submodule.mem_span_singleton.mp hxw
    rcases eq_or_ne c 0 with rfl | hc
    · simp
    · exfalso
      apply hwH
      have hxH : c • w ∈ H := hBH hxB
      have hinv := H.smul_mem c⁻¹ hxH
      simpa [smul_smul, inv_mul_cancel₀ hc] using hinv
  have hspan1 : finrank K ↥(K ∙ w) = 1 := finrank_span_singleton hw0
  have hsum := Submodule.finrank_sup_add_finrank_inf_eq (B ⊓ B') (K ∙ w)
  rw [hdisj] at hsum
  simp only [finrank_bot, add_zero, hspan1] at hsum
  have hWX : (B ⊓ B') ⊔ (K ∙ w) ≤ X :=
    sup_le (le_trans inf_le_left hBX)
      ((Submodule.span_singleton_le_iff_mem w X).mpr hwX)
  have hWY : (B ⊓ B') ⊔ (K ∙ w) ≤ Y :=
    sup_le (le_trans inf_le_right hB'Y)
      ((Submodule.span_singleton_le_iff_mem w Y).mpr hwY)
  have hmeet := meet_of_shared X Y ((B ⊓ B') ⊔ (K ∙ w)) hXY hk hWX hWY (by omega)
  refine ⟨hmeet, ?_⟩
  rw [hmeet]
  omega

end Meeting

section Totality

/-- A full coset of `U` inside a coset of `U′` forces `U ≤ U′`. -/
theorem le_of_coset_subset (U U' : Submodule K V) (a c : V)
    (h : ∀ u ∈ U, ∃ u' ∈ U', a + u = c + u') : U ≤ U' := by
  obtain ⟨u₀, hu₀, ha⟩ := h 0 U.zero_mem
  have hac : a = c + u₀ := by simpa using ha
  intro u hu
  obtain ⟨u', hu', huu⟩ := h u hu
  have h3 : u₀ + u = u' :=
    add_left_cancel (a := c) (by rw [← add_assoc, ← hac]; exact huu)
  have h4 : u = u' - u₀ := eq_sub_of_add_eq' h3
  exact h4 ▸ sub_mem hu' hu₀

/-- With `finrank U′ ≤ finrank U`, a full coset of `U` inside a coset of `U′`
forces `U = U′`. (The paper's Q = 2 branch: one candidate coset maps into a
single class only if the bases coincide — false for consecutive distinct
bases.) -/
theorem coset_eq_of_finrank_le [FiniteDimensional K V]
    (U U' : Submodule K V) (a c : V)
    (hrank : finrank K U' ≤ finrank K U)
    (h : ∀ u ∈ U, ∃ u' ∈ U', a + u = c + u') : U = U' :=
  Submodule.eq_of_le_of_finrank_le (le_of_coset_subset U U' a c h) hrank

/-- **THE TOTALITY LEMMA, abstract half.** Two *distinct* cosets of `U` can
never lie inside one coset of `U′` when `finrank U′ ≤ finrank U`. (The paper's
Q > 2 branch: candidates over two admissible end-classes fill two full cosets,
which cannot fit in the single rejected class — `chooseEnd` cannot exhaust.) -/
theorem two_cosets_not_in_one [FiniteDimensional K V]
    (U U' : Submodule K V) (a b c : V)
    (hrank : finrank K U' ≤ finrank K U)
    (hab : b - a ∉ U)
    (ha : ∀ u ∈ U, ∃ u' ∈ U', a + u = c + u')
    (hb : ∀ u ∈ U, ∃ u' ∈ U', b + u = c + u') : False := by
  have hUU' : U = U' := coset_eq_of_finrank_le U U' a c hrank ha
  obtain ⟨u₀, hu₀, ha0⟩ := ha 0 U.zero_mem
  obtain ⟨u₁, hu₁, hb0⟩ := hb 0 U.zero_mem
  have h1 : a = c + u₀ := by simpa using ha0
  have h2 : b = c + u₁ := by simpa using hb0
  apply hab
  have h3 : b - a = u₁ - u₀ := by rw [h1, h2]; abel
  rw [h3, hUU']
  exact sub_mem hu₁ hu₀

end Totality

#print axioms meet_of_shared
#print axioms seam_eq
#print axioms le_of_coset_subset
#print axioms coset_eq_of_finrank_le
#print axioms two_cosets_not_in_one

end Naturalpi.LanternSeam
