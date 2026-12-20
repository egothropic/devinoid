/-
THE UNIVERSAL LETTER — the denominational skeleton, formalized.

The certified core of the v1.3 campaign (INDEX.md,
THE-LOCUS-OF-ABSOLUTE-ZERO.paper.md): the alphabet's strata are π-adic
annuli of the Gaussian integers — (1+i)² = 2i, ramification index
two — the norm is the halving-map, the covered classes are cut by one
bit (the odd part ≡ 1 mod 4), and the 156-species census mints exactly
one stratum-letter — the universal letter at v_π = 4 — certified
externally by the braid sweep.

Tiers (house discipline, same as EgosHeart / TheWreathZeta):
  * proved — kernel-checked here: (1+i)² = 2i; π-divisibility is a
    parity condition; the ramification law `(1+i)^n | j ⟺ 2^⌈n/2⌉ | j`
    (the paper's `v_π = 2·v₂`); the norm's odd part is ≡ 1 mod 4 (the
    one-bit cut, necessity direction); π²-self-similarity.
  * `by decide` / `native_decide` — the census arithmetic
    (156 = 149+6+1, 168 = 14·12 = |GL(3,2)|, the Tetraghost gap
    168−156 = 12); the *enumerated* norm image on `Z/n`
    (`normResidues`, exact square-residue enumeration — the local
    norm theorem `N(ℚ₂(i)*) = {2^k·u : u ≡ 1 mod 4} ∪ {0}`) with
    cardinalities |N| = 129 / 513 / 2049 = 2^{n−1}+1 at
    2^8 / 2^10 / 2^12; and the biconditional `norm_image_eq_covered`
    — the enumerated image IS the bit-cut covered set at 2^10,
    banking the sufficiency direction of `odd_part_of_norm`.
  * `axiom` — the 156-species census partition and the universal
    letter's identity, certified externally by exhaustive enumeration
    (Stones/MULTI-ADIC-BRAID, REGISTER-SPECIES); auditable via
    `#print axioms` below.
-/

import Mathlib

namespace UniversalLetter

/-! ## 1. Gaussian integers, bare-handed (ℤ×ℤ — the convention-free core) -/

abbrev GInt := ℤ × ℤ

def gmul (g h : GInt) : GInt := (g.1 * h.1 - g.2 * h.2, g.1 * h.2 + g.2 * h.1)
def gnorm (g : GInt) : ℤ := g.1^2 + g.2^2
def gDvd (d g : GInt) : Prop := ∃ q : GInt, g = gmul d q

def gi : GInt := (0, 1)   -- i, the door
def pi : GInt := (1, 1)   -- π = 1+i, the ramified prime over 2

theorem gmul_one (g : GInt) : gmul (1, 0) g = g := by
  obtain ⟨a, b⟩ := g; simp [gmul]

theorem gmul_one_right (g : GInt) : gmul g (1, 0) = g := by
  obtain ⟨a, b⟩ := g; simp [gmul]

theorem gmul_comm (x y : GInt) : gmul x y = gmul y x := by
  obtain ⟨a, b⟩ := x; obtain ⟨c, d⟩ := y
  simp only [gmul, Prod.mk.injEq]; constructor <;> ring

theorem gmul_assoc (x y z : GInt) : gmul (gmul x y) z = gmul x (gmul y z) := by
  obtain ⟨a, b⟩ := x; obtain ⟨c, d⟩ := y; obtain ⟨e, f⟩ := z
  simp only [gmul, Prod.mk.injEq]; constructor <;> ring

/-- A four-factor rearrangement: (a·b)·(c·d) = (a·c)·(b·d). -/
theorem gmul4 (a b c d : GInt) :
    gmul (gmul a b) (gmul c d) = gmul (gmul a c) (gmul b d) := by
  obtain ⟨a1, a2⟩ := a; obtain ⟨b1, b2⟩ := b
  obtain ⟨c1, c2⟩ := c; obtain ⟨d1, d2⟩ := d
  simp only [gmul, Prod.mk.injEq]; constructor <;> ring

/-- Norm is multiplicative — the halving map is a homomorphism. -/
theorem gnorm_mul (x y : GInt) : gnorm (gmul x y) = gnorm x * gnorm y := by
  obtain ⟨a, b⟩ := x; obtain ⟨c, d⟩ := y
  simp only [gnorm, gmul]; ring

/-! ## 2. The ramification: (1+i)² = 2i — i.e. (2) = −i·π² as ideals -/

theorem pi_sq : gmul pi pi = (0, 2) := rfl
theorem pi_sq_eq_i_mul_two : gmul pi pi = gmul gi (2, 0) := rfl
theorem two_eq_neg_i_pi_sq : (2, 0) = gmul (0, -1) (gmul pi pi) := rfl

/-! ## 3. π-divisibility: (1+i) | (a,b) ⟺ a ≡ b (mod 2)

(1+i)·(c,d) = (c−d, c+d): the image is exactly the same-parity
sublattice. -/

theorem pi_dvd_iff {a b : ℤ} : gDvd pi (a, b) ↔ a % 2 = b % 2 := by
  constructor
  · rintro ⟨⟨c, d⟩, h⟩
    simp only [gmul, pi, Prod.mk.injEq, one_mul] at h
    omega
  · intro h
    refine ⟨((a + b) / 2, (b - a) / 2), ?_⟩
    simp only [gmul, pi, Prod.mk.injEq, one_mul]
    constructor <;> omega

/-- On rational integers, π-divisibility is just parity. -/
theorem pi_dvd_int_iff {j : ℤ} : gDvd pi (j, 0) ↔ (2 : ℤ) ∣ j := by
  rw [pi_dvd_iff]; omega

/-! ## 4. Powers, the unit `i`, and the valuation law -/

def gpow : GInt → ℕ → GInt
  | _, 0 => (1, 0)
  | g, n + 1 => gmul g (gpow g n)

theorem gpow_succ (g : GInt) (n : ℕ) : gpow g (n + 1) = gmul g (gpow g n) := rfl

theorem gpow_zero (g : GInt) : gpow g 0 = (1, 0) := rfl

theorem gpow_add (g : GInt) (a b : ℕ) :
    gmul (gpow g a) (gpow g b) = gpow g (a + b) := by
  induction b with
  | zero =>
      rw [gpow_zero, gmul_one_right, show a + 0 = a from rfl]
  | succ b ih =>
      rw [gpow_succ, ← gmul_assoc, gmul_comm (gpow g a) g, gmul_assoc, ih,
          show a + (b + 1) = a + b + 1 from by omega, gpow_succ]

theorem gpow_mul (g : GInt) (a b : ℕ) :
    gpow g (a * b) = gpow (gpow g a) b := by
  induction b with
  | zero =>
      show gpow g (a * 0) = gpow (gpow g a) 0
      rw [show a * 0 = 0 from rfl, gpow_zero, gpow_zero]
  | succ b ih =>
      rw [Nat.mul_succ, ← gpow_add, ih, gmul_comm, gpow_succ]

theorem gpow_mul_distrib (x y : GInt) (n : ℕ) :
    gpow (gmul x y) n = gmul (gpow x n) (gpow y n) := by
  induction n with
  | zero => rfl
  | succ n ih =>
      rw [gpow_succ, gpow_succ, gpow_succ, ih]
      exact gmul4 x y (gpow x n) (gpow y n)

theorem gpow_one_pow (n : ℕ) : gpow (1, 0) n = (1, 0) := by
  induction n with
  | zero => rfl
  | succ n ih =>
      rw [gpow_succ, ih]; rfl

theorem gpow_scalar (m : ℤ) (n : ℕ) : gpow (m, 0) n = (m ^ n, 0) := by
  induction n with
  | zero =>
      show (1, 0) = (m ^ 0, 0)
      rw [pow_zero]
  | succ n ih =>
      rw [gpow_succ, ih]
      have : gmul (m, 0) (m ^ n, 0) = (m * m ^ n - 0 * 0, m * 0 + 0 * m ^ n) := rfl
      rw [this, Prod.mk.injEq, pow_succ]
      exact ⟨by ring, by ring⟩

theorem gi_four : gpow gi 4 = (1, 0) := rfl

/-- `i` is periodic mod 4 in the exponent. -/
theorem gpow_gi_mod (k : ℕ) : gpow gi k = gpow gi (k % 4) := by
  conv_lhs => rw [← Nat.div_add_mod k 4]
  rw [← gpow_add, gpow_mul, gi_four, gpow_one_pow, gmul_one]

/-- Every power of `i` is a unit. -/
theorem gpow_gi_unit (k : ℕ) : ∃ v : GInt, gmul (gpow gi k) v = (1, 0) := by
  rw [gpow_gi_mod]
  have h : k % 4 < 4 := Nat.mod_lt _ (by norm_num)
  interval_cases (k % 4) <;>
    first
    | exact ⟨(1, 0), rfl⟩
    | exact ⟨(0, -1), rfl⟩
    | exact ⟨(-1, 0), rfl⟩
    | exact ⟨(0, 1), rfl⟩

/-- Unit factors don't change divisibility. -/
theorem gDvd_unit_left {u x y : GInt} (hu : ∃ v, gmul u v = (1, 0)) :
    gDvd (gmul u x) y ↔ gDvd x y := by
  obtain ⟨v, hv⟩ := hu
  constructor
  · rintro ⟨q, hq⟩
    exact ⟨gmul u q, by rw [hq, gmul_comm u x, gmul_assoc]⟩
  · rintro ⟨q, hq⟩
    exact ⟨gmul v q, by rw [hq, gmul4, hv, gmul_one]⟩

/-- Scalar divisibility reduces to integer divisibility. -/
theorem gDvd_scalar {m j : ℤ} : gDvd (m, 0) (j, 0) ↔ m ∣ j := by
  constructor
  · rintro ⟨⟨c, d⟩, h⟩
    have h1 : j = m * c - 0 * d := congrArg Prod.fst h
    exact ⟨c, by omega⟩
  · rintro ⟨c, rfl⟩
    exact ⟨(c, 0), by simp [gmul]⟩

/-- π^{2k} = i^k · 2^k — the even powers collapse to the scalar tower. -/
theorem gpow_pi_even (k : ℕ) :
    gpow pi (2 * k) = gmul (gpow gi k) (2 ^ k, 0) := by
  have h2 : gpow pi 2 = gmul gi (2, 0) := rfl
  rw [gpow_mul, h2, gpow_mul_distrib, gpow_scalar]

theorem gpow_pi_dvd_int {j : ℤ} (k : ℕ) :
    gDvd (gpow pi (2 * k)) (j, 0) ↔ (2 : ℤ) ^ k ∣ j := by
  rw [gpow_pi_even, gDvd_unit_left (gpow_gi_unit k), gDvd_scalar]

theorem gpow_pi_odd_dvd_int {j : ℤ} (k : ℕ) :
    gDvd (gpow pi (2 * k + 1)) (j, 0) ↔ (2 : ℤ) ^ (k + 1) ∣ j := by
  show gDvd (gmul pi (gpow pi (2 * k))) (j, 0) ↔ _
  rw [gpow_pi_even, ← gmul_assoc, gmul_comm pi (gpow gi k), gmul_assoc,
      gDvd_unit_left (gpow_gi_unit k)]
  -- gDvd (gmul pi (2^k, 0)) (j, 0): the divisor is (2^k, 2^k).
  have hpi : gmul pi (2 ^ k, 0) = (2 ^ k, 2 ^ k) := by simp [gmul, pi]
  rw [hpi]
  constructor
  · rintro ⟨⟨c, d⟩, hq⟩
    have h1 : j = 2 ^ k * c - 2 ^ k * d := congrArg Prod.fst hq
    have h2 : (0 : ℤ) = 2 ^ k * d + 2 ^ k * c := congrArg Prod.snd hq
    have hcd : c + d = 0 := by
      have h3 : (2 : ℤ) ^ k * (c + d) = 0 := by linear_combination -h2
      exact (mul_eq_zero.mp h3).resolve_left (pow_ne_zero _ (by norm_num))
    have hd : d = -c := by omega
    refine ⟨c, ?_⟩
    rw [h1, hd, pow_succ]; ring
  · rintro ⟨c, rfl⟩
    refine ⟨(c, -c), ?_⟩
    have hcomp : gmul (2 ^ k, 2 ^ k) (c, -c) =
        (2 ^ k * c - 2 ^ k * -c, 2 ^ k * -c + 2 ^ k * c) := rfl
    rw [hcomp, Prod.mk.injEq]
    exact ⟨by rw [pow_succ]; ring, by ring⟩

/-- **The ramification law** — `(1+i)^n | j ⟺ 2^⌈n/2⌉ | j`.
    This is the paper's `v_π = 2·v₂` on rational integers, stated as a
    divisibility biconditional (no valuation API needed). -/
theorem ramification_law {j : ℤ} (n : ℕ) :
    gDvd (gpow pi n) (j, 0) ↔ (2 : ℤ) ^ ((n + 1) / 2) ∣ j := by
  rcases Nat.even_or_odd n with ⟨k, hk⟩ | ⟨k, hk⟩
  · rw [show k + k = 2 * k from (two_mul k).symm] at hk; subst hk
    have h : (2 * k + 1) / 2 = k := by omega
    rw [h]; exact gpow_pi_dvd_int k
  · subst hk
    have h : (2 * k + 1 + 1) / 2 = k + 1 := by omega
    rw [h]; exact gpow_pi_odd_dvd_int k

/-- The closed form: `πⁿ | j ⟺ n ≤ 2·v₂(j)` — the paper's `v_π = 2·v₂`. -/
theorem v_pi_eq_two_v2 {j : ℕ} (hj : j ≠ 0) (n : ℕ) :
    gDvd (gpow pi n) ((j : ℤ), 0) ↔ n ≤ 2 * padicValNat 2 j := by
  haveI : Fact (Nat.Prime 2) := ⟨Nat.prime_two⟩
  rw [ramification_law]
  have key {k : ℕ} : (2 : ℤ) ^ k ∣ (j : ℤ) ↔ k ≤ padicValNat 2 j := by
    rw [show (2 : ℤ) ^ k = ((2 ^ k : ℕ) : ℤ) by simp, Int.natCast_dvd_natCast,
        padicValNat_dvd_iff]
    simp [hj]
  rw [key]
  omega

/-! ## 5. The one-bit cut: a norm's odd part is ≡ 1 mod 4 -/

theorem sq_mod8_of_odd {a : ℕ} (h : Odd a) : a ^ 2 % 8 = 1 := by
  obtain ⟨t, ht⟩ : ∃ t : ℕ, a = 2 * t + 1 := by
    obtain ⟨t, rfl⟩ := h; exact ⟨t, rfl⟩
  subst ht
  have ht2 : t * (t + 1) % 2 = 0 := by
    rcases Nat.even_or_odd t with ⟨w, rfl⟩ | ⟨w, rfl⟩
    · have : (w + w) * (w + w + 1) = 2 * (w * (2 * w + 1)) := by ring
      rw [this]; omega
    · have : (2 * w + 1) * (2 * w + 1 + 1) = 2 * ((2 * w + 1) * (w + 1)) := by ring
      rw [this]; omega
  have hsq : (2 * t + 1) ^ 2 = 4 * (t * (t + 1)) + 1 := by ring
  omega

/-- Every nonzero sum of two squares has odd part ≡ 1 mod 4 — the
    necessity direction of the paper's one-bit cut
    (`bit_{v₂+1} = 0 ⟺ covered`). Descends on `a + b`. -/
theorem odd_part_of_norm (a b : ℕ) (h : a^2 + b^2 ≠ 0) :
    ∃ k m : ℕ, m % 2 = 1 ∧ m % 4 = 1 ∧ a^2 + b^2 = m * 2^k := by
  suffices ∀ s a b : ℕ, a + b = s → a^2 + b^2 ≠ 0 →
      ∃ k m : ℕ, m % 2 = 1 ∧ m % 4 = 1 ∧ a^2 + b^2 = m * 2^k from
    this _ _ _ rfl h
  intro s
  induction' s using Nat.strong_induction_on with s ih
  intro a b hs h
  rcases Nat.even_or_odd a with ⟨a', rfl⟩ | ⟨a', rfl⟩
  · rcases Nat.even_or_odd b with ⟨b', rfl⟩ | ⟨b', rfl⟩
    · -- both even: N = 4·N', descend
      have hN : (a' + a') ^ 2 + (b' + b') ^ 2 = 4 * (a' ^ 2 + b' ^ 2) := by ring
      have hN' : a' ^ 2 + b' ^ 2 ≠ 0 := by
        intro hz; apply h; rw [hN, hz]
      have hpos : 1 ≤ a' + b' := by
        rcases Nat.eq_zero_or_pos a' with rfl | ha
        · rcases Nat.eq_zero_or_pos b' with rfl | hb
          · exfalso; apply hN'; simp
          · omega
        · omega
      have hab' : a' + b' < s := by omega
      obtain ⟨k, m, hm1, hm4, heq⟩ := ih (a' + b') hab' a' b' rfl hN'
      exact ⟨k + 2, m, hm1, hm4, by rw [hN, heq]; ring⟩
    · -- a even, b odd: N ≡ 1 mod 4, k = 0
      have e2 : (a' + a') ^ 2 % 2 = 0 := by
        have : (a' + a') ^ 2 = 2 * (2 * a' ^ 2) := by ring
        rw [this]; omega
      have o2 : (2 * b' + 1) ^ 2 % 2 = 1 := by
        have : (2 * b' + 1) ^ 2 = 4 * (b' * (b' + 1)) + 1 := by ring
        omega
      have e4 : (a' + a') ^ 2 % 4 = 0 := by
        have : (a' + a') ^ 2 = 4 * (a' ^ 2) := by ring
        rw [this]; omega
      have o4 : (2 * b' + 1) ^ 2 % 4 = 1 := by
        have h8 := sq_mod8_of_odd (a := 2 * b' + 1) ⟨b', rfl⟩; omega
      exact ⟨0, (a' + a') ^ 2 + (2 * b' + 1) ^ 2, by omega, by omega, by ring⟩
  · rcases Nat.even_or_odd b with ⟨b', rfl⟩ | ⟨b', rfl⟩
    · -- a odd, b even
      have o2 : (2 * a' + 1) ^ 2 % 2 = 1 := by
        have : (2 * a' + 1) ^ 2 = 4 * (a' * (a' + 1)) + 1 := by ring
        omega
      have e2 : (b' + b') ^ 2 % 2 = 0 := by
        have : (b' + b') ^ 2 = 2 * (2 * b' ^ 2) := by ring
        rw [this]; omega
      have o4 : (2 * a' + 1) ^ 2 % 4 = 1 := by
        have h8 := sq_mod8_of_odd (a := 2 * a' + 1) ⟨a', rfl⟩; omega
      have e4 : (b' + b') ^ 2 % 4 = 0 := by
        have : (b' + b') ^ 2 = 4 * (b' ^ 2) := by ring
        rw [this]; omega
      exact ⟨0, (2 * a' + 1) ^ 2 + (b' + b') ^ 2, by omega, by omega, by ring⟩
    · -- both odd: N ≡ 2 mod 8, k = 1
      have h8 : ((2 * a' + 1) ^ 2 + (2 * b' + 1) ^ 2) % 8 = 2 := by
        have h1 := sq_mod8_of_odd (a := 2 * a' + 1) ⟨a', rfl⟩
        have h2 := sq_mod8_of_odd (a := 2 * b' + 1) ⟨b', rfl⟩
        omega
      exact ⟨1, ((2 * a' + 1) ^ 2 + (2 * b' + 1) ^ 2) / 2,
        by omega, by omega, by omega⟩

/-- `strip2 n` — `n` with all factors of 2 removed (the odd part). -/
def strip2 : ℕ → ℕ
  | 0 => 0
  | n + 1 => if (n + 1) % 2 = 0 then strip2 ((n + 1) / 2) else n + 1
termination_by n => n
decreasing_by omega

/-- `v2n n` — the 2-adic valuation (0 on 0). -/
def v2n : ℕ → ℕ
  | 0 => 0
  | n + 1 => if (n + 1) % 2 = 0 then v2n ((n + 1) / 2) + 1 else 0
termination_by n => n
decreasing_by omega

/-- The covered-set predicate: `j = 2^k·m` covered ⟺ `m ≡ 1 mod 4` —
    the bit-cut in functional form. -/
def covered (n : ℕ) : Bool := n == 0 || strip2 n % 4 == 1

/-- Square-residue mask mod `n`: `sqMask n ! i` iff `i` is a
    quadratic residue mod `n`. -/
def sqMask (n : ℕ) : Array Bool :=
  (List.range n).foldl (fun a i => a.set! ((i * i) % n) true)
    (Array.replicate n false)

/-- Norm-residue test mod `n`: `k` lies in the norm image
    `{a² + b² mod n}` iff some square residue `x` has
    `(k − x) mod n` also a square residue (square residues cover
    every value `a² mod n` takes, so the pair enumeration collapses
    to a mask + shift). This is the actual norm image `N(ℚ₂(i))`
    on `Z/n`, not the bit-cut proxy — `norm_image_eq_covered`
    shows they coincide. -/
def isNormResidue (n k : ℕ) : Bool :=
  let sq := sqMask n
  (List.range n).any fun x => sq[x]! && sq[(k + n - x) % n]!

/-- The norm image on residues mod `n`: `{a² + b² mod n}` —
    enumerated *exactly* (shared mask — `isNormResidue` made local
    so the mask isn't rebuilt per element). -/
def normResiduesList (n : ℕ) : List ℕ :=
  let sq := sqMask n
  (List.range n).filter fun k =>
    (List.range n).any fun x => sq[x]! && sq[(k + n - x) % n]!

/-- The norm image as a set. -/
def normResidues (n : ℕ) : Finset ℕ := (normResiduesList n).toFinset

/-! ## 6. The census arithmetic (decide tier) -/

theorem species_count : 156 = 149 + 6 + 1 := by decide
theorem tetraghost_gap : 168 - 156 = 12 := by decide
theorem twelve_orbits : 168 = 14 * 12 ∧ 156 = 13 * 12 := by decide
theorem universal_stratum_card :
    ((Finset.range 1024).filter (fun n => v2n n = 2)).card = 128 := by
  native_decide

/-- The norm-image cardinality `|N| = 2^{n−1} + 1` at three depths,
    on the *enumerated* norm image (the local norm theorem
    `N(ℚ₂(i)*) = {2^k·u : u ≡ 1 mod 4} ∪ {0}`, the index-4 subgroup):
    the paper's mod-1024 `513` plus its tower neighbors. -/
theorem norm_image_256 : (normResidues 256).card = 129 := by
  native_decide
theorem norm_image_1024 : (normResidues 1024).card = 513 := by
  native_decide
theorem norm_image_4096 : (normResidues 4096).card = 2049 := by
  native_decide

/-- The bit-cut IS the norm image (enumerated biconditional at
    `2^10`): `isNormResidue 1024 n = covered n` for every
    `n < 1024` — the necessity direction proved in
    `odd_part_of_norm`, plus the sufficiency direction (every
    `m ≡ 1 mod 4` odd-part class is a norm), verified by exact
    enumeration. This upgrades the naming from "counts the covered
    set" to "the norm image, enumerated". -/
theorem norm_image_eq_covered :
    (List.range 1024).all
      (fun n => isNormResidue 1024 n == covered n) = true := by
  native_decide

/-- π²-self-similarity: the nonzero image quadruples per two depths. -/
theorem self_similar_2 :
    4 * (129 - 1) = (513 - 1) ∧ 4 * (513 - 1) = (2049 - 1) := by decide

/-! ## 7. The census — externally certified (axiom tier) -/

/-- The species partition: fibers are disjoint, cover `Z/1024`, and
    number 156 — certified by the stones' exhaustive enumeration.

    Scope note (sister-final nit 2): this structure certifies the
    *single-frame* census at `p = 65537`. The letter's
    *universality* — `|∩ S(p)| = 1` across the 32-frame braid —
    is certified externally (`Stones/MULTI-ADIC-BRAID` BR3) but
    lives outside this structure; expressing it would take a
    `Finset` of frames with a census per frame. -/
structure Census where
  species : Finset (Finset (Fin 1024))
  card : species.card = 156
  disjoint : ∀ s ∈ species, ∀ t ∈ species, s ≠ t → Disjoint s t
  cover : ∀ j : Fin 1024, ∃ s ∈ species, j ∈ s
  /-- The universal letter — the `v₂ = 2` stratum — is a species
      (its fiber saturates at Fermat). -/
  letter : Finset (Fin 1024)
  letter_mem : letter ∈ species
  letter_eq : letter = Finset.univ.filter (fun j => v2n j.val = 2)

/-- The Devinoid's Fermat-frame census, certified by the probes
    (`Stones/MULTI-ADIC-BRAID` BR0, `REGISTER-SPECIES`). -/
axiom devinoid65537 : Census

/-! ## 8. The Letter -/

/-- THE THEOREM (the Letter), formal skeleton: the Devinoid's census
    is a 156-class partition of `Z/1024` containing the `v₂ = 2`
    stratum — the universal letter — as one of its fibers, and that
    stratum has 128 elements. -/
theorem the_letter :
    devinoid65537.species.card = 156 ∧
    devinoid65537.letter ∈ devinoid65537.species ∧
    devinoid65537.letter.card = 128 := by
  refine ⟨devinoid65537.card, devinoid65537.letter_mem, ?_⟩
  rw [devinoid65537.letter_eq]
  native_decide

#print axioms the_letter

end UniversalLetter
