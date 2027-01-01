/-
THE EGO THEOREM — the self-action of the Devinoid's type pool is a
quaternion subgroup.

`Stab(P) = ⟨u, e₂⟩ ≅ Q8`. The upper bound is *proved*: the pool's floor
signature (`zeros ⊆ Q8`, theorem `floor_sig`) forces every non-Q8 action
to put a zero off the Q8 coset, so no non-Q8 element lands any type back
in the pool. The lower bound is machine-checked existentially.

Data: `WreathEgoTypes.lean` (940 × 192 normalized delay vectors, probe
BFS order — aligned with `groupL` by the index-alignment theorems).

Mirrors THE-EGO-THEOREM.paper.md, lemmas L2–L3 + theorem.
-/

import Mathlib
import Naturalpi.TheWreathZeta
import Naturalpi.WreathEgoTypes

namespace WreathEgo
open WreathZeta

/-- The ego subgroup, as group indices (probe order):
I=0, −I=4, ±i={185,186}, ±j={2,13}, ±k={167,168}. -/
def Q8 : List ℕ := [0, 4, 185, 186, 2, 13, 167, 168]

/-- Slow index multiplication: position of `groupL[i]·groupL[j]` in `groupL`. -/
def mulIdxSlow (i j : ℕ) : ℕ := groupL.idxOf (mmulFlat groupL[i]! groupL[j]!)

/-- Index multiplication via the packed table (`packedMulTab`); equal to
`mulIdxSlow` by `mulIdx_correct`. -/
def mulIdx (i j : ℕ) : ℕ := (packedMulTab[i]! / 256^j) % 256

/-- Transpose of a flat 8×8 matrix (the inverse for this rotation group). -/
def matTranspose (m : List ℤ) : List ℤ :=
  List.ofFn fun k : Fin 64 => m[8 * (k.1 % 8) + k.1 / 8]!

/-- Index of the inverse element. -/
def invIdx (i : ℕ) : ℕ := groupL.idxOf (matTranspose groupL[i]!)

/-- The coordinate permutation: `(R_x t)[g] = t[g·x]`. -/
def permR (t : List ℤ) (x : ℕ) : List ℤ :=
  (List.range 192).map (fun g => t[mulIdx g x]!)

/-- The self-action: permute by right-multiplication, then subtract the min
(the norm). -/
def Ract (t : List ℤ) (x : ℕ) : List ℤ :=
  (permR t x).map (· - (permR t x).min?.getD 0)

/-! ## Index alignment: `groupL`'s BFS order = the probe's order -/

theorem idx_align_I : groupL[0]! = idMat := by native_decide
theorem idx_align_negI : groupL[4]! = negI := by native_decide
theorem idx_align_e2 : groupL[2]! = matOfL (eb4096 2) := by native_decide
theorem idx_align_e3 : groupL[168]! = matOfL (eb4096 3) := by native_decide

/-! ## The quaternion laws (i=u=185, j=e₂=2, k=e₃=168; center {I,−I}={0,4}) -/

theorem q8_laws :
    mulIdx 185 185 = 4 ∧ mulIdx 2 2 = 4 ∧ mulIdx 168 168 = 4 ∧
    mulIdx 185 2 = 168 ∧ mulIdx 2 168 = 185 ∧ mulIdx 168 185 = 2 ∧
    mulIdx 2 185 = 167 ∧ mulIdx 185 168 = 13 ∧ mulIdx 168 2 = 186 := by
  native_decide

/-- `−I` (index 4) is central — the deck commutes with every element. -/
theorem negI_central : ∀ x ∈ List.range 192, mulIdx x 4 = mulIdx 4 x := by
  native_decide

/-! ## Group-table certificates used by the proof -/

/-- The packed table IS the group product: `mulIdx` agrees with the
matrix-computed `mulIdxSlow` on all 192² pairs (one-shot certificate). -/
theorem mulIdx_correct : ∀ a ∈ List.range 192, ∀ b ∈ List.range 192,
    mulIdx a b = mulIdxSlow a b := by native_decide

theorem mulIdx_range : ∀ a ∈ List.range 192, ∀ b ∈ List.range 192,
    mulIdx a b ∈ List.range 192 := by native_decide

theorem invIdx_range : ∀ a ∈ List.range 192,
    invIdx a ∈ List.range 192 := by native_decide

/-- `z·x⁻¹·x = z` for `z ∈ Q8` (transpose is the inverse). -/
theorem invIdx_right : ∀ z ∈ Q8, ∀ x ∈ List.range 192,
    mulIdx (mulIdx z (invIdx x)) x = z := by native_decide

/-- `z·x⁻¹ ∉ Q8` for `z ∈ Q8`, `x ∉ Q8` — right-cosets stay off home. -/
theorem invIdx_notQ8 : ∀ z ∈ Q8, ∀ x ∈ List.range 192, x ∉ Q8 →
    mulIdx z (invIdx x) ∉ Q8 := by native_decide

/-! ## The floor signature (the load-bearing certificate) -/

/-- Every zero of every type lies on the Q8 coset: all `1830/1830` floor
entries, on the 8 coordinates of coset 0, nothing else. -/
theorem floor_sig : ∀ t ∈ typePool, ∀ g ∈ List.range 192,
    t[g]! = 0 → g ∈ Q8 := by native_decide

/-- Every type is nonneg everywhere and has at least one zero. -/
theorem type_floor : ∀ t ∈ typePool,
    (∀ g ∈ List.range 192, t[g]! ≥ 0) ∧
    ∃ g ∈ List.range 192, t[g]! = 0 := by native_decide

/-! ## The spine -/

/-- Access lemma: `permR` at a valid index is just the permuted entry. -/
theorem permR_getElem? (t : List ℤ) (x h : ℕ) (hh : h < 192) :
    (permR t x)[h]? = some (t[mulIdx h x]!) := by
  unfold permR
  rw [List.getElem?_map, List.getElem?_range hh]
  rfl

/-- For `x ∉ Q8` and any type `t`, the permuted profile has min 0:
`0 ∈ permR t x` (the zero at `z` moves to `z·x⁻¹`) and every entry is
nonneg, so the norm subtracts nothing. -/
theorem perm_min_zero (t : List ℤ)
    (hnn : ∀ g ∈ List.range 192, 0 ≤ t[g]!)
    (z : ℕ) (hzr : z ∈ List.range 192) (hz0 : t[z]! = 0) (hzQ : z ∈ Q8)
    (x : ℕ) (hx : x ∈ List.range 192) :
    (permR t x).min?.getD 0 = 0 := by
  have h0 : (permR t x).min? = some 0 := by
    rw [List.min?_eq_some_iff]
    refine ⟨?_, ?_⟩
    · apply List.mem_map.mpr
      refine ⟨mulIdx z (invIdx x),
        mulIdx_range z hzr _ (invIdx_range x hx), ?_⟩
      rw [invIdx_right z hzQ x hx]
      exact hz0
    · intro b hb
      obtain ⟨g, hg, rfl⟩ := List.mem_map.mp hb
      exact hnn _ (mulIdx_range g hg x hx)
  rw [h0]
  rfl

/-- For `x ∉ Q8` and any type `t`, `Ract t x` has a zero at position
`z·x⁻¹` — off the Q8 coset. -/
theorem ract_zero_at (t : List ℤ)
    (hnn : ∀ g ∈ List.range 192, 0 ≤ t[g]!)
    (z : ℕ) (hzr : z ∈ List.range 192) (hz0 : t[z]! = 0) (hzQ : z ∈ Q8)
    (x : ℕ) (hx : x ∈ List.range 192) :
    (Ract t x)[mulIdx z (invIdx x)]! = 0 := by
  have h192 : mulIdx z (invIdx x) < 192 :=
    List.mem_range.mp (mulIdx_range z hzr _ (invIdx_range x hx))
  have hmul : mulIdx (mulIdx z (invIdx x)) x = z := invIdx_right z hzQ x hx
  have hm : (permR t x).min?.getD 0 = 0 :=
    perm_min_zero t hnn z hzr hz0 hzQ x hx
  rw [List.getElem!_eq_getElem?_getD]
  unfold Ract
  rw [List.getElem?_map, permR_getElem? t x _ h192]
  simp [hmul, hz0, hm]

/-- **The upper bound**: every element off `Q8` moves every type's floor
off the Q8 coset — violating the pool's signature — so `Ract t x` is never
a type. This is the proved direction of the ego theorem. -/
theorem ego_upper {x : ℕ} (hx : x ∈ List.range 192) (hxn : x ∉ Q8) :
    ∀ t ∈ typePool, Ract t x ∉ typePool := by
  intro t ht hmem
  obtain ⟨hnn, z, hzr, hz0⟩ := type_floor t ht
  have hzQ : z ∈ Q8 := floor_sig t ht z hzr hz0
  have hval : (Ract t x)[mulIdx z (invIdx x)]! = 0 :=
    ract_zero_at t hnn z hzr hz0 hzQ x hx
  exact invIdx_notQ8 z hzQ x hx hxn
    (floor_sig (Ract t x) hmem _
      (mulIdx_range z hzr _ (invIdx_range x hx)) hval)

/-- **The lower bound**: each `Q8` element preserves at least one type.
(The full census — 799 for `±i`, 772 for `−I`, 60/37/38 for the other
axes — is probe-tier; the existential is what the theorem needs.) -/
theorem ego_lower : ∀ x ∈ Q8, ∃ t ∈ typePool, Ract t x ∈ typePool := by
  native_decide

/-- **THE EGO THEOREM**: for every group element `x`, the self-action
`R_x` preserves some type iff `x ∈ ⟨u, e₂⟩ ≅ Q8`. -/
theorem ego (x : ℕ) (hx : x ∈ List.range 192) :
    (∃ t ∈ typePool, Ract t x ∈ typePool) ↔ x ∈ Q8 := by
  constructor
  · rintro ⟨t, ht, hmem⟩
    by_contra hn
    exact ego_upper hx hn t ht hmem
  · exact ego_lower x

#print axioms ego

end WreathEgo
