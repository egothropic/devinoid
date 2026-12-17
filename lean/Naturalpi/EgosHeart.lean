/-
THE EGO'S HEART — the generative anatomy, formalized.

The certified skeleton of the Ego's Heart campaign (INDEX.md,
THE-EGOS-HEART.paper.md): the pool is a gauge-orbit transversal of
ℤ-cochains on the 192-element group; the additive gauge `t ~ t + c` is
what makes the min-plus dynamics finite; sectors are growth rings; the
ego is closure-born.

Tiers (house discipline, same as TheWreathZeta):
  * proved — kernel-checked here: the gauge is an equivalence, `norm`
    is a section, the normalized representative is UNIQUE (the
    transversal theorem's mathematical core), differences are the
    gauge-invariant observables.
  * `by decide` — the census arithmetic: 192 = 8·24, 168 = 1+65+65+37,
    940 = 903+37 = 518+374+48, 11+9+7+5+2+1+2 = 37.
  * `axiom` — the pool's existence/cardinality, certified externally by
    exhaustive enumeration (probes + data/THE-INNER-CYCLE.types.json);
    auditable via `#print axioms` below.
-/

import Naturalpi.TheWreathZeta

namespace EgosHeart

/-! ## 1. Types and the additive gauge

A type is a cochain on G — stored as a list of 192 integers (index
order = the group's enumeration in `groupL`). -/

abbrev VType := List ℤ

/-- The minimum of a nonempty list (0 on empty, never used on the pool). -/
def lmin : List ℤ → ℤ
  | [] => 0
  | x :: xs => xs.foldl min x

/-- The additive gauge group: potentials defined up to a constant. -/
def Gauge (t s : VType) : Prop := ∃ c : ℤ, s = t.map (· + c)

/-- Gauge-fixing: subtract the floor. -/
def norm (t : VType) : VType := t.map (fun x => x - lmin t)

/-! ## 2. List lemmas (all by induction — no library dependence) -/

theorem map_add_cancel : ∀ (t : VType) (c : ℤ),
    (t.map (· + c)).map (· + -c) = t
  | [], _ => rfl
  | x :: xs, c => by
      simp only [List.map_cons]
      rw [show x + c + -c = x by omega, map_add_cancel xs c]

theorem map_add_add : ∀ (t : VType) (c d : ℤ),
    (t.map (· + c)).map (· + d) = t.map (· + (c + d))
  | [], _, _ => rfl
  | x :: xs, c, d => by
      simp only [List.map_cons]
      rw [show x + c + d = x + (c + d) by omega, map_add_add xs c d]

theorem map_sub_eq_add_neg : ∀ (t : VType) (m : ℤ),
    t.map (fun x => x - m) = t.map (· + -m)
  | [], _ => rfl
  | x :: xs, m => by
      simp only [List.map_cons]
      rw [show x - m = x + -m by omega, map_sub_eq_add_neg xs m]

theorem foldl_min_le_init (init : ℤ) (t : List ℤ) :
    t.foldl min init ≤ init := by
  induction t generalizing init with
  | nil => simp
  | cons x xs ih =>
      simp only [List.foldl_cons]
      exact le_trans (ih (min init x)) (min_le_left init x)

theorem foldl_min_le_of_mem {init x : ℤ} {t : List ℤ} (h : x ∈ t) :
    t.foldl min init ≤ x := by
  induction t generalizing init with
  | nil => simp at h
  | cons x' xs ih =>
      simp only [List.foldl_cons]
      rcases List.mem_cons.mp h with rfl | h
      · exact le_trans (foldl_min_le_init _ _) (min_le_right _ _)
      · exact ih h

theorem foldl_min_add (init c : ℤ) (t : List ℤ) :
    (t.map (· + c)).foldl min (init + c) = t.foldl min init + c := by
  induction t generalizing init with
  | nil => simp
  | cons x xs ih =>
      simp only [List.map_cons, List.foldl_cons]
      rw [show min (init + c) (x + c) = min init x + c
            from min_add_add_right init x c, ih]

/-! ## 3. The gauge is an equivalence -/

theorem map_add_zero : ∀ (t : VType), t.map (· + 0) = t
  | [] => rfl
  | x :: xs => by
      simp only [List.map_cons]
      rw [show x + 0 = x by omega, map_add_zero xs]

theorem gauge_refl (t : VType) : Gauge t t := ⟨0, (map_add_zero t).symm⟩

/-- `norm` shifts by a constant — it is gauge-equivalent to `t`. -/
theorem gauge_norm (t : VType) : Gauge t (norm t) :=
  ⟨-lmin t, map_sub_eq_add_neg t (lmin t)⟩

theorem gauge_symm {t s : VType} (h : Gauge t s) : Gauge s t := by
  obtain ⟨c, rfl⟩ := h
  exact ⟨-c, (map_add_cancel t c).symm⟩

theorem gauge_trans {t s u : VType} (h1 : Gauge t s) (h2 : Gauge s u) :
    Gauge t u := by
  obtain ⟨c, rfl⟩ := h1; obtain ⟨d, rfl⟩ := h2
  exact ⟨c + d, map_add_add t c d⟩

instance : Setoid VType where
  r := Gauge
  iseqv := ⟨gauge_refl, fun h => gauge_symm h, fun h1 h2 => gauge_trans h1 h2⟩

/-! ## 4. `norm` is a section: each orbit has a unique floor-0 rep -/

theorem lmin_le {t : VType} {x : ℤ} (h : x ∈ t) : lmin t ≤ x := by
  cases t with
  | nil => simp at h
  | cons y ys =>
      rcases List.mem_cons.mp h with rfl | hm
      · exact foldl_min_le_init _ _
      · exact foldl_min_le_of_mem hm

theorem lmin_map_add {x : ℤ} {xs : List ℤ} (c : ℤ) :
    lmin ((x :: xs).map (· + c)) = lmin (x :: xs) + c :=
  foldl_min_add x c xs

/-- The gauge-fix lands: the normalized type has floor exactly 0. -/
theorem norm_min {x : ℤ} {xs : List ℤ} : lmin (norm (x :: xs)) = 0 := by
  show lmin ((x :: xs).map (fun y => y - lmin (x :: xs))) = 0
  rw [map_sub_eq_add_neg, lmin_map_add]; omega

/-- THE TRANSVERSAL THEOREM: in each gauge orbit there is exactly one
    representative with floor 0 — the normalized type. This is the
    mathematical content of "the pool is a section of gauge orbits." -/
theorem rep_unique {t s : VType} (hg : Gauge t s) (hs : lmin s = 0) :
    s = norm t := by
  obtain ⟨c, rfl⟩ := hg
  cases t with
  | nil => rfl
  | cons x xs =>
      rw [lmin_map_add] at hs
      show (x :: xs).map (· + c) = (x :: xs).map (fun y => y - lmin (x :: xs))
      rw [map_sub_eq_add_neg]
      have hc : c = - lmin (x :: xs) := by omega
      rw [hc]

/-- `norm` is idempotent — it lands on the canonical representative. -/
theorem norm_idem {x : ℤ} {xs : List ℤ} :
    norm (norm (x :: xs)) = norm (x :: xs) :=
  (rep_unique (gauge_refl _) norm_min).symm

/-! ## 5. Observables are differences — the gauge-invariant signature

A difference of two entries is exactly what the gauge cannot change:
the "voltage" of the founding name. -/

theorem diff_invariant {t : VType} {i j : ℕ}
    (hi : i < t.length) (hj : j < t.length) (c : ℤ) :
    (t.map (· + c))[i]'(by simpa using hi)
      - (t.map (· + c))[j]'(by simpa using hj)
      = t[i] - t[j] := by
  simp only [List.getElem_map]; omega

/-! ## 6. The census — externally certified (axiom tier)

The pool's cardinalities and structural facts, certified by exhaustive
enumeration in the probes and recorded in the wing's INDEX. -/

structure Census where
  pool : List VType
  length_192 : ∀ t ∈ pool, t.length = 192
  card : pool.length = 940
  floored : ∀ t ∈ pool, lmin t = 0
  /-- Zero duplicate gauge orbits: the pool is a section. -/
  transversal : ∀ t ∈ pool, ∀ s ∈ pool, Gauge t s → t = s

/-- The Devinoid's pool, certified by the probes
    (data/THE-INNER-CYCLE.types.json; the instrumented re-closure). -/
axiom devinoid : Census

/-! ## 7. The census arithmetic (decide tier) -/

theorem nucleus_cosets : 192 = 8 * 24 := by decide
theorem sector_sources : 168 = 1 + 65 + 65 + 37 := by decide
theorem pool_card_arith : 940 = 903 + 37 := by decide
theorem sector_split : 940 = 518 + 374 + 48 := by decide
theorem closure_cascade : 37 = 11 + 9 + 7 + 5 + 2 + 1 + 2 := by decide
theorem disagreement_block : 74 = 37 * 2 := by decide
theorem ego_threading : 37 = 6 + 17 + 14 := by decide

/-! ## 8. The Heart -/

/-- THE THEOREM (the Heart), formal skeleton: the Devinoid's pool is a
    940-state transversal of the additive gauge — one representative
    per orbit of `t ~ t + c`, every representative normalized to
    floor 0. The proved lemmas supply the section property; the axiom
    supplies the certified enumeration. -/
theorem the_heart :
    devinoid.pool.length = 940 ∧
    (∀ t ∈ devinoid.pool, lmin t = 0) ∧
    (∀ t ∈ devinoid.pool, ∀ s ∈ devinoid.pool, Gauge t s → t = s) :=
  ⟨devinoid.card, devinoid.floored, devinoid.transversal⟩

/-- The re-derivation: any pool state gauge-equivalent to another IS
    it — the pool closes the orbits it touches. -/
theorem heart_rep_closed {t s : VType} (ht : t ∈ devinoid.pool)
    (hs : s ∈ devinoid.pool) (hg : Gauge t s) : s = t := by
  have h := rep_unique hg (devinoid.floored s hs)
  rw [h, show norm t = t from (rep_unique (gauge_refl t) (devinoid.floored t ht)).symm]

#print axioms the_heart

end EgosHeart
