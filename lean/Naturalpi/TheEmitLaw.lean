/-
THE EMIT LAW — the eigen-locus census and its symbolic core, formalized.

Backed by the Voltage_Binary probes (branch main):
  the-36.probe.js        (5/5, commit 972cee0b) — closed-form (s,p) grammar
  the-transport.probe.js (4/4, commit 17cc1a33) — level-uniformity N ∈ {64,128,256}
  the-symbolic.probe.js  (6/6, commit 642f4f76) — SP1–SP6 named algebra
  the-pauli-alphabet     (10/10, commit c4e93085) — Sp(6,2) strata / coset orbits
  the-postulate-free     (5/5, commit d1df6281) — ensemble equipartition

The carry cocycle θ_t(a,b) = ⌊t(a+b)/N⌋ − ⌊ta/N⌋ − ⌊tb/N⌋ over odd t < N/2
selects the eigen relations (a,b,k): the carry vector is invariant under
k-scaling. The emitted ensemble at level N — shadow classes mod M = N/4 with
(ℤ/4)³ lifts and odd multipliers k ∈ [3,M) with ℤ/4 lift — obeys the emit law

    mult(u) = 36 · 2^{v₂(u)},   dead slot u ≡ 0 (mod M/2),

and its corollary emit(N) = 36·(j−1)·2^{j−1}, j = log₂(N/4).

Formalized here:
  R1  THE SCALED CARRY — θ_t(ka%N, kb%N)
      = k·θ_t(a,b) + ⌊k·f_{a+b}/N⌋ − ⌊k·f_a/N⌋ − ⌊k·f_b/N⌋, the exact
      criterion identity under the eigen condition (proved, pure ℕ floor
      algebra: div_mul_nat / div_t_mod_mul / div_t_sum_mod).
  R2  THE DIAGONAL — θ_t(x,x) is the top bit of t·x mod N (proved).
  SP1 THE HIGH-NIBBLE LEMMA — f_{x_m+M·ξ}(t) = ℓ_x + M·(h_x + (t mod 4)·ξ mod 4):
      the lift enters only the high nibble, additively in ℤ/4 (proved).
  THE CENSUS — emit(64) = 864, emit(128) = 2304 (native_decide).
  THE EMIT LAW — mult(u) = 36·2^{v₂(u)} over the whole ensemble, one pass,
      at levels 64 (dead slot 8) and 128 (dead slot 16) (native_decide).
  THE VALUATION COUNT — Σ_{u ∈ [1,2^j)} 2^{v₂(u)} = j·2^{j−1} for all j ≥ 1
      (proved by induction): the counting identity under T4's scaling
      corollary emit(N) = 36·(j−1)·2^{j−1}.

Level 256 (emit = 5760) is probe-verified (the-transport 4/4); its in-Lean
enumeration is omitted for compile time.
-/
import Mathlib

namespace Naturalpi

/-- The carry cocycle at position `t`: θ_t(a,b) = ⌊t(a+b)/N⌋ − ⌊ta/N⌋ − ⌊tb/N⌋. -/
def carryT (a b t N : ℕ) : ℤ :=
  (t * (a + b) : ℤ) / N - (t * a : ℤ) / N - (t * b : ℤ) / N

/-- The carry vector over odd positions `t < N/2`. -/
def carryVec (a b N : ℕ) : List ℤ :=
  (List.range' 1 (N / 2) 2).map fun t => carryT a b t N

/-- `(a,b,k)` is eigen when the carry vector is invariant under `k`-scaling. -/
def eigen (a b k N : ℕ) : Bool :=
  carryVec (k * a % N) (k * b % N) N == carryVec a b N

/-- The slot-law charge of a shadow pair: the shallower-`v₂` residue
    (a tie charges itself); `none` for incomparable distinct residues. -/
def chargeOf (a b : ℕ) : Option ℕ :=
  let va := padicValNat 2 a
  let vb := padicValNat 2 b
  if va < vb then some a else if vb < va then some b else if a = b then some a else none

/-- One `u` per emitted relation `(a,b,k)` at level `N`: shadow classes
    `(aₘ,bₘ) ∈ [1,M)²` mod `M = N/4` (antipodal pairs never emit), multipliers
    `kₘ ∈ [3,M)` odd that are not already eigen at shadow level, and all
    `(ℤ/4)³` lifts `(α,β,λ)` with `a = aₘ + Mα`, `b = bₘ + Mβ`, `k = kₘ + Mλ`. -/
def emitCharges (N : ℕ) : List ℕ :=
  let M := N / 4
  (List.range (M - 1)).flatMap fun am0 =>
  let am := am0 + 1
  (List.range (M - 1)).flatMap fun bm0 =>
  let bm := bm0 + 1
  if (am + bm) % M = 0 then [] else
  match chargeOf am bm with
  | none => []
  | some u =>
    (List.range' 3 ((M - 3) / 2 + 1) 2).flatMap fun km =>
    if eigen am bm km M then [] else
    (List.range 4).flatMap fun al =>
    (List.range 4).flatMap fun be =>
    (List.range 4).filterMap fun la =>
      if eigen (am + M * al) (bm + M * be) (km + M * la) N
      then some u else none

/-- R2 THE DIAGONAL — `θ_t(x,x)` is the top bit of `t·x mod N`:
    the fold's own carry. -/
theorem carryT_diag (t x N : ℕ) (hN : 0 < N) (hN2 : N % 2 = 0) :
    carryT x x t N = ((t * x % N) / (N / 2) : ℕ) := by
  unfold carryT
  rw [show (t : ℤ) * ((x : ℤ) + (x : ℤ)) = 2 * ((t : ℤ) * (x : ℤ)) from by ring,
    ← Nat.cast_mul, ← Nat.cast_ofNat, ← Nat.cast_mul,
    ← Int.natCast_ediv (2 * (t * x)) N, ← Int.natCast_ediv (t * x) N]
  have hN' : N = 2 * (N / 2) := by omega
  have e2 : 2 * (t * x) / N = 2 * (t * x / N) + t * x % N / (N / 2) := by
    have hd := Nat.div_add_mod (t * x) N
    have h1 : 2 * (t * x) = 2 * (t * x % N) + (2 * (t * x / N)) * N := by
      linear_combination 2 * hd.symm
    rw [h1, Nat.add_mul_div_right _ _ hN]
    have e := Nat.mul_div_mul_left (t * x % N) (N / 2) (by norm_num : 0 < 2)
    rw [← hN'] at e
    rw [e, add_comm]
  rw [e2]
  push_cast
  ring

/-- `k·(t·x)/N = k·(tx/N) + k·(tx % N)/N` — the mul-floor split, pure ℕ. -/
lemma div_mul_nat (t x k N : ℕ) (hN : 0 < N) :
    k * (t * x) / N = k * (t * x / N) + k * (t * x % N) / N := by
  have hd := Nat.div_add_mod (t * x) N
  have e3 : k * (t * x) = k * (t * x % N) + (k * (t * x / N)) * N := by
    have h := congrArg (k * ·) hd
    linear_combination h.symm
  rw [e3, Nat.add_mul_div_right _ _ hN]
  omega

/-- `t·(kx % N)/N + t·(kx/N) = k·(tx/N) + k·(tx % N)/N` — pure ℕ. -/
lemma div_t_mod_mul (t x k N : ℕ) (hN : 0 < N) :
    t * (k * x % N) / N + t * (k * x / N) = k * (t * x / N) + k * (t * x % N) / N := by
  have hd := Nat.div_add_mod (k * x) N
  have e2 : t * (k * x % N) = t * (k * x) - N * (t * (k * x / N)) := by
    have h : t * (k * x % N) = t * (k * x) - t * (N * (k * x / N)) := by
      rw [← Nat.mul_sub_left_distrib]; congr 1; omega
    rw [h]; ring
  have hle : N * (t * (k * x / N)) ≤ t * (k * x) := by
    have h' : N * (k * x / N) ≤ k * x := Nat.mul_div_le (k * x) N
    have e : N * (t * (k * x / N)) = t * (N * (k * x / N)) := by ring
    rw [e]; exact Nat.mul_le_mul_left t h'
  have hle2 : t * (k * x / N) ≤ t * (k * x) / N := by
    have hts : N * (t * (k * x / N)) / N = t * (k * x / N) := by
      rw [show N * (t * (k * x / N)) = (t * (k * x / N)) * N from Nat.mul_comm _ _,
        Nat.mul_div_left _ hN]
    rw [← hts]
    exact Nat.div_le_div_right hle
  rw [e2, Nat.sub_mul_div_of_le _ _ _ hle, Nat.sub_add_cancel hle2]
  rw [show t * (k * x) = k * (t * x) from by ring]
  exact div_mul_nat t x k N hN

/-- `t·(ka%N + kb%N)/N + t·(ka/N) + t·(kb/N) = k·(t(a+b)/N) + k·(t(a+b) % N)/N`. -/
lemma div_t_sum_mod (t a b k N : ℕ) (hN : 0 < N) :
    t * ((k * a % N) + (k * b % N)) / N + t * (k * a / N) + t * (k * b / N)
      = k * (t * (a + b) / N) + k * (t * (a + b) % N) / N := by
  have hda := Nat.div_add_mod (k * a) N
  have hdb := Nat.div_add_mod (k * b) N
  have hkab : k * (a + b) = k * a + k * b := by ring
  have hNab : N * (k * a / N + k * b / N) = N * (k * a / N) + N * (k * b / N) := by ring
  have e2 : t * ((k * a % N) + (k * b % N))
      = t * (k * (a + b)) - N * (t * (k * a / N + k * b / N)) := by
    have h : t * ((k * a % N) + (k * b % N))
        = t * (k * (a + b)) - t * (N * (k * a / N + k * b / N)) := by
      rw [← Nat.mul_sub_left_distrib]; congr 1; omega
    rw [h]; ring
  have hle : N * (t * (k * a / N + k * b / N)) ≤ t * (k * (a + b)) := by
    have h' : N * (k * a / N + k * b / N) ≤ k * (a + b) := by omega
    have e : N * (t * (k * a / N + k * b / N)) = t * (N * (k * a / N + k * b / N)) := by ring
    rw [e]; exact Nat.mul_le_mul_left t h'
  have hs : t * (k * a / N + k * b / N) = t * (k * a / N) + t * (k * b / N) := by ring
  have hle2 : t * (k * a / N) + t * (k * b / N) ≤ t * (k * (a + b)) / N := by
    have hts : N * (t * (k * a / N + k * b / N)) / N = t * (k * a / N + k * b / N) := by
      rw [show N * (t * (k * a / N + k * b / N)) = (t * (k * a / N + k * b / N)) * N
          from Nat.mul_comm _ _, Nat.mul_div_left _ hN]
    rw [← hs, ← hts]
    exact Nat.div_le_div_right hle
  rw [e2, Nat.sub_mul_div_of_le _ _ _ hle, hs]
  rw [show t * (k * (a + b)) = k * (t * (a + b)) from by ring,
    div_mul_nat t (a + b) k N hN]
  have hle2' : t * (k * a / N) + t * (k * b / N)
      ≤ k * (t * (a + b) / N) + k * (t * (a + b) % N) / N := by
    rw [← div_mul_nat t (a + b) k N hN]
    rwa [show k * (t * (a + b)) = t * (k * (a + b)) from by ring]
  rw [add_assoc]
  exact Nat.sub_add_cancel hle2'

/-- R1 THE SCALED CARRY — the exact per-position criterion identity:
    `θ_t(ka%N, kb%N) = k·θ_t(a,b) + ⌊k·f_{a+b}/N⌋ − ⌊k·f_a/N⌋ − ⌊k·f_b/N⌋`
    where `f_x = t·x mod N`. This is the identity under the eigen
    condition `carryVec(ka,kb) = carryVec(a,b)` — the whole emit-law
    derivation runs on it. -/
theorem carryT_scaled (t a b k N : ℕ) (hN : 0 < N) :
    carryT (k * a % N) (k * b % N) t N
      = k * carryT a b t N
        + ((k * (t * (a + b) % N) : ℤ) / N
          - (k * (t * a % N) : ℤ) / N
          - (k * (t * b % N) : ℤ) / N) := by
  have h1 := congrArg (Nat.cast : ℕ → ℤ) (div_t_mod_mul t a k N hN)
  have h2 := congrArg (Nat.cast : ℕ → ℤ) (div_t_mod_mul t b k N hN)
  have h3 := congrArg (Nat.cast : ℕ → ℤ) (div_t_sum_mod t a b k N hN)
  push_cast at h1 h2 h3
  unfold carryT
  push_cast at h1 h2 h3 ⊢
  linear_combination h3 - h1 - h2

/-- For `r < 4M` and `g < 4`, `(r + M·g) mod 4M` splits into the low residue
    `r % M` and the high nibble `(r/M + g) mod 4`. -/
theorem mod_add_mul (M r g : ℕ) (hM : 0 < M) (hr : r < 4 * M) :
    (r + M * g) % (4 * M) = r % M + M * ((r / M + g) % 4) := by
  set h := r / M with hh_def
  set l := r % M with hl_def
  have hrl : r = M * h + l := (Nat.div_add_mod r M).symm
  have hl : l < M := Nat.mod_lt r hM
  have hh : h < 4 := by
    rw [hh_def, Nat.div_lt_iff_lt_mul hM]
    exact hr
  have hh4 : 4 * ((h + g) / 4) + (h + g) % 4 = h + g := Nat.div_add_mod (h + g) 4
  have hfrac : (h + g) % 4 ≤ 3 := by
    have := Nat.mod_lt (h + g) (by norm_num : 0 < 4); omega
  have hbound : l + (h + g) % 4 * M < 4 * M := by
    have h2 : (h + g) % 4 * M ≤ 3 * M := Nat.mul_le_mul_right M hfrac
    omega
  calc (r + M * g) % (4 * M)
      = (l + (h + g) % 4 * M + (h + g) / 4 * (4 * M)) % (4 * M) := by
        congr 1
        linear_combination hrl - M * hh4
    _ = (l + (h + g) % 4 * M) % (4 * M) := Nat.add_mul_mod_self_right _ _ _
    _ = l + (h + g) % 4 * M := Nat.mod_eq_of_lt hbound
    _ = r % M + M * ((r / M + g) % 4) := by ring

/-- SP1 THE HIGH-NIBBLE LEMMA — the lift `ξ` acts only on the high nibble,
    additively in `ℤ/4`:
    `f_{x_m+M·ξ}(t) = ℓ_x + M·(h_x + (t mod 4)·ξ mod 4)`
    where `ℓ_x = f_{x_m}(t) % M` and `h_x = f_{x_m}(t) / M`. -/
theorem high_nibble (t xm xi M : ℕ) (hM : 0 < M) :
    (t * (xm + M * xi)) % (4 * M)
      = (t * xm % (4 * M)) % M
        + M * (((t * xm % (4 * M)) / M + t * xi % 4) % 4) := by
  set A := t * xm with hA
  set B := t * xi with hB
  have hdist : t * (xm + M * xi) = A + M * B := by rw [hA, hB]; ring
  rw [hdist]
  have hB4 : B = 4 * (B / 4) + B % 4 := (Nat.div_add_mod B 4).symm
  have hMB : M * B = M * (B % 4) + (B / 4) * (4 * M) := by
    linear_combination M * hB4
  rw [hMB, ← add_assoc, Nat.add_mul_mod_self_right]
  have hA4 : A = 4 * M * (A / (4 * M)) + A % (4 * M) := (Nat.div_add_mod A (4 * M)).symm
  rw [show A + M * (B % 4) = A % (4 * M) + M * (B % 4) + (A / (4 * M)) * (4 * M) from by
    linear_combination hA4]
  rw [Nat.add_mul_mod_self_right]
  have hr : A % (4 * M) < 4 * M := Nat.mod_lt A (by omega : 0 < 4 * M)
  have hg : B % 4 < 4 := Nat.mod_lt B (by norm_num : 0 < 4)
  rw [mod_add_mul M (A % (4 * M)) (B % 4) hM hr]

/-- THE CENSUS at level 64 — the white hole emits 864 relations. -/
theorem emits_864 : (emitCharges 64).length = 864 := by native_decide

/-- THE EMIT LAW at level 64 — `mult(u) = 36·2^{v₂(u)}` over the whole emitted
    ensemble in one pass; the dead slot `u = 8` emits nothing. -/
theorem emit_law_64 :
    let e := emitCharges 64
    e.length = 864 ∧ e.all (fun u => decide (u < 16)) ∧
    (List.range 15).all fun i =>
      e.count (i + 1) == if i + 1 = 8 then 0 else 36 * 2 ^ padicValNat 2 (i + 1) := by
  native_decide

/-- THE EMIT LAW at level 128 — the same grammar verbatim, `v₂` now reaching 3
    (u ∈ {8,24} emit `36·8 = 288`); the dead slot is `u = 16`. -/
theorem emit_law_128 :
    let e := emitCharges 128
    e.length = 2304 ∧ e.all (fun u => decide (u < 32)) ∧
    (List.range 31).all fun i =>
      e.count (i + 1) == if i + 1 = 16 then 0 else 36 * 2 ^ padicValNat 2 (i + 1) := by
  native_decide

/-- THE VALUATION COUNT — `Σ_{u ∈ [1,2^j)} 2^{v₂(u)} = j·2^{j−1}` for `j ≥ 1`,
    proved by induction (evens contribute `2·S(k)`, odds `2^k`).

    The deductive core of the level-scaling corollary: at level `N` with
    `j = log₂(N/4)`, the emit census is the per-u law summed over live
    charges, `emit(N) = 36·(S(j) − 2^{j−1}) = 36·(j−1)·2^{j−1}` — the dead
    slot `u = M/2` removes exactly its own `2^{j−1}`. -/
theorem valuation_count (j : ℕ) (hj : 1 ≤ j) :
    ∑ u ∈ Finset.Ico 1 (2 ^ j), 2 ^ padicValNat 2 u = j * 2 ^ (j - 1) := by
  induction' j, hj using Nat.le_induction with k hk ih
  · native_decide
  have hsplit : Finset.Ico 1 (2 ^ (k + 1)) =
      (Finset.Ico 1 (2 ^ k)).image (· * 2) ∪
      (Finset.Ico 1 (2 ^ (k + 1))).filter (fun u => u % 2 = 1) := by
    ext u
    simp only [Finset.mem_Ico, Finset.mem_union, Finset.mem_image, Finset.mem_filter]
    constructor
    · rintro ⟨h1, h2⟩
      by_cases hu : u % 2 = 0
      · left; exact ⟨u / 2, ⟨by omega, by omega⟩, by omega⟩
      · right; exact ⟨⟨h1, h2⟩, by omega⟩
    · rintro (⟨v, ⟨hv1, hv2⟩, rfl⟩ | ⟨⟨h1, h2⟩, -⟩)
      · exact ⟨by omega, by omega⟩
      · exact ⟨h1, h2⟩
  have hdisj : Disjoint
      ((Finset.Ico 1 (2 ^ k)).image (· * 2))
      ((Finset.Ico 1 (2 ^ (k + 1))).filter (fun u => u % 2 = 1)) := by
    rw [Finset.disjoint_left]
    intro u hu
    simp only [Finset.mem_image, Finset.mem_Ico] at hu
    rcases hu with ⟨v, -, rfl⟩
    simp
  rw [hsplit, Finset.sum_union hdisj]
  have even_sum : ∑ u ∈ (Finset.Ico 1 (2 ^ k)).image (· * 2), 2 ^ padicValNat 2 u
      = 2 * ∑ v ∈ Finset.Ico 1 (2 ^ k), 2 ^ padicValNat 2 v := by
    rw [Finset.sum_image (fun x _ y _ h => by omega), Finset.mul_sum]
    apply Finset.sum_congr rfl
    intro v hv
    have hv0 : v ≠ 0 := by
      simp only [Finset.mem_Ico] at hv; omega
    have hv2 : padicValNat 2 (v * 2) = padicValNat 2 v + 1 := by
      rw [padicValNat.mul hv0 (by norm_num), padicValNat.self (by norm_num : 1 < 2)]
    rw [hv2, pow_succ, mul_comm]
  have odd_filter : (Finset.Ico 1 (2 ^ (k + 1))).filter (fun u => u % 2 = 1)
      = (Finset.range (2 ^ k)).image (fun m => 2 * m + 1) := by
    ext u
    simp only [Finset.mem_filter, Finset.mem_Ico, Finset.mem_image, Finset.mem_range]
    constructor
    · rintro ⟨⟨h1, h2⟩, hu⟩
      exact ⟨u / 2, by omega, by omega⟩
    · rintro ⟨m, hm, rfl⟩
      exact ⟨⟨by omega, by omega⟩, by omega⟩
  have odd_sum : ∑ u ∈ (Finset.Ico 1 (2 ^ (k + 1))).filter (fun u => u % 2 = 1),
      2 ^ padicValNat 2 u = 2 ^ k := by
    rw [odd_filter, Finset.sum_image (fun x _ y _ h => by omega)]
    have h1 : ∀ u ∈ Finset.range (2 ^ k), 2 ^ padicValNat 2 (2 * u + 1) = 1 := by
      intro u _
      have h0 : padicValNat 2 (2 * u + 1) = 0 := by
        apply padicValNat.eq_zero_of_not_dvd
        rintro ⟨c, hc⟩; omega
      rw [h0, pow_zero]
    rw [Finset.sum_congr rfl h1, Finset.sum_const, smul_eq_mul, mul_one,
      Finset.card_range]
  rw [even_sum, odd_sum, ih]
  have e : 2 ^ (k - 1) * 2 = 2 ^ k := by rw [← pow_succ]; congr 1; omega
  have e' : (k + 1 - 1 : ℕ) = k := by omega
  rw [e']
  linear_combination k * e

end Naturalpi
