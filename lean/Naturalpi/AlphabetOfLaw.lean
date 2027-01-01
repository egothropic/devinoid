/-
THE ALPHABET OF THE LAW — the Lean face (registration 6f95f33, cut 5afb29f).

The stone's claim: the corpus's magic element μ₂ = ⟨−1⟩ is the alphabet the
pair's law is written in — generated at both faces, unpriced, present at every
place; the law's verdicts are μ₂-valued; the sign is the place-free residue of
rational arithmetic; the ramification set {∞,2} is the element's own refusal
footprint; and on the register the law's range is the door pair {0,4}.

The construction-specific instantiation — the register's seats and measured
rung tables, the 2,304-pair product census — is machine-verified by
`the-alphabet-of-the-law.probe.js`; this file is the kernel's half of that
division of labor: the generation, the walls, the valuedness, the residue, the
blind meters, and the alphabet's rung classification — `decide`-checked or
proven. House convention: `decide`, never `native_decide`.

A note on executability: `Nat.factorization` and `padicValNat` do not
kernel-reduce (the former is a `Finsupp` over `padicValNat`; the latter is
well-founded recursion), so the symbol implementations use `peel` — the same
valuation by structural recursion on a fuel bound — which `decide` can run,
and `peel_spec` supplies its correctness where proofs need it.

· §A THE DUAL GENERATION — ε(a,a) = −1 on the octonion diagonal; the door
  matrices i² = j² = k² = −I₄; and ζ₈² = i, i² = −1 on the alphabet itself.
· §B THE VERDICTS — the Hilbert-symbol implementations, shown μ₂-valued; the
  (−1,−1) row; a `decide` census of the product formula.
· §C THE RESIDUE — the sign survives every p^k; it is invisible to every
  padic valuation; and it is the ONLY such datum (valuations determine a
  rational up to sign).
· §D THE WALLS — the real obstruction (x²+y²+z² = 0 trivially) and the
  2-adic obstruction (V₄: every unit squares to 1 mod 8, −1 ≡ 7 does not).
· §E THE BRIDGE CELL — three meters blind to the sign, the magnitude column
  read by place (v₂(2x) = v₂(x) + 1).
· §F THE ALPHABET ON THE REGISTER — the rung classification: real rungs are
  exactly {0,4} (the door pair, μ₂-valued); pure-imaginary rungs exactly
  {2,6} (the generator pair {±i}).
-/
import Mathlib

namespace Naturalpi.AlphabetOfLaw

/-! ## §A THE DUAL GENERATION — one element, a generator per face -/

/-- The corpus's twisted product (the voltage ε): `e_a·e_b = ε(a,b)·e_{a⊕b}` —
the sign factor is the cocycle's value, the index the XOR-target. Verbatim the
recursion of `finite-magic.vectors.test.js`. -/
def vmul : ℕ → ℕ → ℕ → ℤ × ℕ
  | 0, _, _ => (1, 0)
  | n + 1, x, y =>
    let h := 2 ^ n
    let xl := x % h
    let yl := y % h
    if h ≤ x then
      if h ≤ y then
        let r := vmul n yl xl
        (if yl = 0 then -r.1 else r.1, r.2)
      else
        let r := vmul n xl yl
        (if yl = 0 then r.1 else -r.1, r.2 + h)
    else
      if h ≤ y then
        let r := vmul n yl xl
        (r.1, r.2 + h)
      else vmul n xl yl

/-- **The 2-face's generator.** Every nonzero unit squares to −1 on the
octonion diagonal: ε(a,a) = −1 for a = 1..7 — the corpus mints the sign from
its own twisted product. -/
theorem epsilon_diagonal : ∀ a ∈ Finset.Icc 1 7, (vmul 3 a a).1 = -1 := by
  decide

/-- The register's own generators as exact 4×4 integer matrices (the
`why-host-chose` quaternion realization). -/
def i₄ : Matrix (Fin 4) (Fin 4) ℤ :=
  !![0, -1, 0, 0; 1, 0, 0, 0; 0, 0, 0, -1; 0, 0, 1, 0]

def j₄ : Matrix (Fin 4) (Fin 4) ℤ :=
  !![0, 0, -1, 0; 0, 0, 0, 1; 1, 0, 0, 0; 0, -1, 0, 0]

/-- **The door pair.** i² = −I₄ in exact integer matrices. -/
theorem door_i : i₄ * i₄ = -1 := by
  ext i j <;> fin_cases i <;> fin_cases j <;> decide

/-- j² = −I₄. -/
theorem door_j : j₄ * j₄ = -1 := by
  ext i j <;> fin_cases i <;> fin_cases j <;> decide

/-- k² = −I₄. -/
theorem door_k : (i₄ * j₄) * (i₄ * j₄) = -1 := by
  ext i j <;> fin_cases i <;> fin_cases j <;> decide

/-- The frame anticommutes: ij = −ji — the host's name (−1,−1). -/
theorem door_frame : i₄ * j₄ = -(j₄ * i₄) := by
  ext i j <;> fin_cases i <;> fin_cases j <;> decide

/-- The eighth root on the alphabet: ζ₈ = (√2/2)(1 + i) as a complex number. -/
noncomputable def zeta8 : ℂ := ⟨Real.sqrt 2 / 2, Real.sqrt 2 / 2⟩

/-- **The ∞-face's generator, on the alphabet.** ζ₈² = i. -/
theorem zeta8_sq : zeta8 ^ 2 = Complex.I := by
  have hs : Real.sqrt 2 ^ 2 = 2 := Real.sq_sqrt (by norm_num : (0 : ℝ) ≤ 2)
  have hs' : Real.sqrt 2 / 2 * (Real.sqrt 2 / 2) = 1 / 2 := by nlinarith [hs]
  apply Complex.ext <;>
    simp only [zeta8, pow_two, Complex.mul_re, Complex.mul_im,
      Complex.I_re, Complex.I_im] <;>
    linarith [hs']

/-- On the alphabet the law's value is two powers deep: ζ₈⁴ = −1. -/
theorem zeta8_pow4 : zeta8 ^ 4 = -1 := by
  show zeta8 ^ (2 * 2) = -1
  rw [pow_mul, zeta8_sq]
  simp [pow_two]

/-- And the alphabet closes: ζ₈⁸ = 1. -/
theorem zeta8_pow8 : zeta8 ^ 8 = 1 := by
  show zeta8 ^ (4 * 2) = 1
  rw [pow_mul, zeta8_pow4]
  norm_num

/-! ## §B THE VERDICTS ARE μ₂-VALUED -/

/-- Peel a factor of `p` per unit of fuel, returning `(count, quotient)`.
Structural recursion on the fuel — unlike `padicValNat`/`Nat.factorization`
(well-founded/`Finsupp`-wrapped, kernel-opaque), `peel` reduces under
`decide`. Fuel `n` always suffices: for `p ≥ 2`, `p^{v_p(n)} ≤ n` bounds the
peel depth by `n`. -/
def peel (p : ℕ) : ℕ → ℕ → ℕ × ℕ
  | 0, n => (0, n)
  | fuel + 1, n =>
    if 1 < p ∧ n % p = 0 ∧ 0 < n then
      ((peel p fuel (n / p)).1 + 1, (peel p fuel (n / p)).2)
    else (0, n)

/-- The computable p-adic valuation: `peel` with `n` units of fuel. -/
def valp (p n : ℕ) : ℕ := (peel p n n).1

/-- The computable p-adic unit part: the quotient after peeling. -/
def unitNat (p n : ℕ) : ℕ := (peel p n n).2

/-- `valp` on 1 is 0 (no prime power divides 1). -/
private lemma valp_one (p : ℕ) : valp p 1 = 0 := by
  have hpe : peel p 1 1 = (0, 1) := by
    unfold peel
    split_ifs with h
    · exfalso
      have hd : p ∣ 1 := Nat.dvd_iff_mod_eq_zero.mpr h.2.1
      have hp1 : p = 1 := Nat.dvd_one.mp hd
      omega
    · rfl
  show (peel p 1 1).1 = 0
  rw [hpe]

/-- The correctness of `peel`: with enough fuel it returns a pair `(v, r)`
with `p^v · r = n` and `r` either zero or prime to `p`. -/
private lemma peel_spec (p : ℕ) (hp : 1 < p) (fuel n : ℕ) (hf : n ≤ fuel) :
    p ^ (peel p fuel n).1 * (peel p fuel n).2 = n ∧
      ((peel p fuel n).2 = 0 ∨ ¬p ∣ (peel p fuel n).2) := by
  induction fuel generalizing n with
  | zero =>
    have hn0 : n = 0 := by omega
    subst hn0
    simp [peel]
  | succ f ih =>
    unfold peel
    split_ifs with h
    · have hpn : p ∣ n := Nat.dvd_iff_mod_eq_zero.mpr h.2.1
      have hlt : n / p < n := Nat.div_lt_self h.2.2 hp
      have hf' : n / p ≤ f := by omega
      obtain ⟨ih1, ih2⟩ := ih (n / p) hf'
      refine ⟨?_, ?_⟩
      · show p ^ ((peel p f (n / p)).1 + 1) * (peel p f (n / p)).2 = n
        rw [pow_succ', mul_assoc, ih1, mul_comm p (n / p)]
        exact Nat.div_mul_cancel hpn
      · show (peel p f (n / p)).2 = 0 ∨ ¬p ∣ (peel p f (n / p)).2
        exact ih2
    · refine ⟨?_, ?_⟩
      · simp
      · show n = 0 ∨ ¬p ∣ n
        rcases eq_or_ne n 0 with rfl | hn0
        · exact Or.inl rfl
        · right
          intro hd
          exact h ⟨hp, Nat.dvd_iff_mod_eq_zero.mp hd, Nat.pos_of_ne_zero hn0⟩

/-- The valuation spec: `p^{valp}` divides `n` and `p^{valp+1}` does not
(for `n ≠ 0`, `p > 1`). -/
private lemma valp_spec (p n : ℕ) (hp : 1 < p) (hn : n ≠ 0) :
    p ^ valp p n ∣ n ∧ ¬p ^ (valp p n + 1) ∣ n := by
  obtain ⟨hdecomp, htail⟩ := peel_spec p hp n n (le_refl n)
  constructor
  · exact ⟨(peel p n n).2, hdecomp.symm⟩
  · intro hdvd
    obtain ⟨c, hc⟩ := hdvd
    unfold valp at hc
    have h2 : p ^ (peel p n n).1 * (peel p n n).2 =
        p ^ (peel p n n).1 * (p * c) := by
      have h2' : p ^ (peel p n n).1 * (peel p n n).2 =
          p ^ ((peel p n n).1 + 1) * c := hdecomp.trans hc
      rw [pow_succ'] at h2'
      convert h2' using 1
      ring
    have hcancel : (peel p n n).2 = p * c :=
      mul_left_cancel₀ (Nat.pow_pos (by omega : 0 < p)).ne' h2
    rcases htail with hz | hnd
    · rw [hz, mul_zero] at hdecomp
      exact hn hdecomp.symm
    · exact hnd ⟨c, hcancel⟩

/-- The signed odd part — `a / 2^{v₂(a)}` keeping the sign (the probe's
`oddPart`). -/
def oddPart (a : ℤ) : ℤ :=
  if a < 0 then -((unitNat 2 a.natAbs : ℤ)) else (unitNat 2 a.natAbs : ℤ)

/-- ε(u) = (u−1)/2 mod 2 — the standard 2-adic Hilbert-symbol auxiliary. -/
def eps (u : ℤ) : ℤ := ((u - 1) / 2) % 2

/-- ω(u) = (u²−1)/8 mod 2 — the standard 2-adic Hilbert-symbol auxiliary. -/
def om (u : ℤ) : ℤ := ((u ^ 2 - 1) / 8) % 2

/-- The 2-adic Hilbert symbol (the probe's `hilbert2`, verbatim). -/
def hilbert2 (a b : ℤ) : ℤ :=
  if (eps (oddPart a) * eps (oddPart b) +
      (valp 2 a.natAbs : ℤ) * om (oddPart b) +
        (valp 2 b.natAbs : ℤ) * om (oddPart a)) % 2 = 0 then 1 else -1

/-- The real Hilbert symbol: −1 exactly when both entries are negative. -/
def hilbertInf (a b : ℤ) : ℤ := if a < 0 ∧ b < 0 then -1 else 1

/-- The Legendre symbol (u/p), computed exactly as the probe does:
u^{(p−1)/2} mod p folded to {0, 1, −1}. Kept as a plain function so the
finite censuses remain `decide`-evaluable (the Mathlib `legendreSym`
requires a `Fact p.Prime` instance, which a variable census prime cannot
supply). -/
def legendre (p : ℕ) (u : ℤ) : ℤ :=
  if ((u % (p : ℤ)) ^ ((p - 1) / 2)) % (p : ℤ) = 0 then 0
    else if ((u % (p : ℤ)) ^ ((p - 1) / 2)) % (p : ℤ) = 1 then 1 else -1

/-- The odd-prime Hilbert symbol (the probe's `hilbertP`, verbatim):
for odd p, `(a,b)_p = (-1)^{αβε(p)} (u/p)^β (v/p)^α` with u, v the
p-adic unit parts and ε(p) = (p−1)/2. -/
def hilbertOdd (p : ℕ) (a b : ℤ) : ℤ :=
  (if (valp p a.natAbs * valp p b.natAbs * ((p - 1) / 2)) % 2
        = 0 then (1 : ℤ) else -1)
    * (if valp p b.natAbs % 2 = 1
        then legendre p (a / (p : ℤ) ^ valp p a.natAbs) else 1)
    * (if valp p a.natAbs % 2 = 1
        then legendre p (b / (p : ℤ) ^ valp p b.natAbs) else 1)

/-- The real symbol is μ₂-valued. -/
theorem hilbertInf_mem (a b : ℤ) :
    hilbertInf a b = 1 ∨ hilbertInf a b = -1 := by
  unfold hilbertInf; split <;> simp

/-- The 2-adic symbol is μ₂-valued. -/
theorem hilbert2_mem (a b : ℤ) :
    hilbert2 a b = 1 ∨ hilbert2 a b = -1 := by
  unfold hilbert2; split <;> simp

/-- The p-unit part of a nonzero integer is not divisible by p — the
local-splitting lemma the odd-place verdicts rest on. -/
private lemma unit_part_not_dvd (p : ℕ) (hp : p.Prime) {a : ℤ} (ha : a ≠ 0) :
    ¬(p : ℤ) ∣ (a / (p : ℤ) ^ valp p a.natAbs) := by
  have ha0 : a.natAbs ≠ 0 := Int.natAbs_ne_zero.mpr ha
  obtain ⟨hdvdN, hmaxN⟩ := valp_spec p a.natAbs hp.one_lt ha0
  have hdvd : (p : ℤ) ^ valp p a.natAbs ∣ a := by
    have h' : ((p ^ valp p a.natAbs : ℕ) : ℤ) ∣ a :=
      Int.ofNat_dvd_left.mpr hdvdN
    rwa [Nat.cast_pow] at h'
  set u := a / (p : ℤ) ^ valp p a.natAbs
  have hdecomp : u * (p : ℤ) ^ valp p a.natAbs = a := Int.ediv_mul_cancel hdvd
  intro hd
  obtain ⟨k, hk⟩ := hd
  have h1 : (p : ℤ) ^ (valp p a.natAbs + 1) ∣ a := by
    refine ⟨k, ?_⟩
    conv_lhs => rw [← hdecomp]
    rw [hk, pow_succ']; ring
  have hnat : p ^ (valp p a.natAbs + 1) ∣ a.natAbs := by
    have h' : ((p ^ (valp p a.natAbs + 1) : ℕ) : ℤ) ∣ a := by
      rwa [Nat.cast_pow]
    exact Int.ofNat_dvd_left.mp h'
  exact hmaxN hnat

/-- **Euler's criterion, executable form.** For odd prime p and u prime to p,
the probe's Legendre computation returns ±1 — the half-power is a square root
of 1 modulo p by Fermat, and a field has exactly two. -/
private lemma legendre_mem (p : ℕ) (hp : p.Prime) (hp2 : p ≠ 2) {u : ℤ}
    (hu : ¬(p : ℤ) ∣ u) : legendre p u = 1 ∨ legendre p u = -1 := by
  have : NeZero p := ⟨hp.pos.ne'⟩
  have : Fact p.Prime := ⟨hp⟩
  have huZ : (u : ZMod p) ≠ 0 := by
    simp only [ne_eq, ZMod.intCast_zmod_eq_zero_iff_dvd]
    exact hu
  have hp3 : 3 ≤ p := by have := hp.two_le; omega
  have hodd : p % 2 = 1 := (Nat.Prime.eq_two_or_odd hp).resolve_left hp2
  have hw : ((u : ZMod p) ^ ((p - 1) / 2)) ^ 2 = 1 := by
    rw [← pow_mul]
    rw [show (p - 1) / 2 * 2 = p - 1 by omega]
    exact ZMod.pow_card_sub_one_eq_one huZ
  obtain hwpm | hwpm := sq_eq_one_iff.mp hw
  · left
    have hpm : (u : ℤ) ^ ((p - 1) / 2) ≡ (1 : ℤ) [ZMOD (p : ℤ)] := by
      have hc : ((u ^ ((p - 1) / 2) : ℤ) : ZMod p) = ((1 : ℤ) : ZMod p) := by
        rw [Int.cast_pow, hwpm]; simp
      exact (ZMod.intCast_eq_intCast_iff' _ _ _).mp hc
    have key : (u % (p : ℤ)) ^ ((p - 1) / 2) % (p : ℤ) = 1 := by
      have hX := (Int.ModEq.pow _ (Int.emod_emod _ _)).trans hpm
      have hX' : (u % (p : ℤ)) ^ ((p - 1) / 2) % (p : ℤ) =
          (1 : ℤ) % (p : ℤ) := hX
      rwa [Int.emod_eq_of_lt (by norm_num : (0 : ℤ) ≤ 1)
        (by exact_mod_cast hp.one_lt : (1 : ℤ) < (p : ℤ))] at hX'
    unfold legendre
    rw [if_neg (by rw [key]; omega), if_pos key]
  · right
    have hpm : (u : ℤ) ^ ((p - 1) / 2) ≡ (-1 : ℤ) [ZMOD (p : ℤ)] := by
      have hc : ((u ^ ((p - 1) / 2) : ℤ) : ZMod p) =
          ((-1 : ℤ) : ZMod p) := by
        rw [Int.cast_pow, hwpm]; simp
      exact (ZMod.intCast_eq_intCast_iff' _ _ _).mp hc
    have hm1 : (-1 : ℤ) % (p : ℤ) = (p : ℤ) - 1 := by
      have hm : (-1 : ℤ) % (p : ℤ) = ((p : ℤ) - 1) % (p : ℤ) :=
        Int.modEq_iff_dvd.mpr ⟨1, by ring⟩
      rw [hm]
      exact Int.emod_eq_of_lt (by have := hp.pos; omega)
        (by have := hp.pos; omega)
    have key : (u % (p : ℤ)) ^ ((p - 1) / 2) % (p : ℤ) = (p : ℤ) - 1 := by
      have hX := (Int.ModEq.pow _ (Int.emod_emod _ _)).trans hpm
      have hX' : (u % (p : ℤ)) ^ ((p - 1) / 2) % (p : ℤ) =
          (-1 : ℤ) % (p : ℤ) := hX
      rwa [hm1] at hX'
    unfold legendre
    rw [if_neg (by rw [key]; have := hp3; omega),
      if_neg (by rw [key]; have := hp3; omega)]

/-- The odd-prime symbol is μ₂-valued (for odd prime p and a, b ≠ 0; the
formula's Legendre factors are ±1 since the unit parts are prime to p). -/
theorem hilbertOdd_mem (p : ℕ) (hp : p.Prime) (hp2 : p ≠ 2) {a b : ℤ}
    (ha : a ≠ 0) (hb : b ≠ 0) :
    hilbertOdd p a b = 1 ∨ hilbertOdd p a b = -1 := by
  obtain hu | hu := legendre_mem p hp hp2 (unit_part_not_dvd p hp ha) <;>
  obtain hv | hv := legendre_mem p hp hp2 (unit_part_not_dvd p hp hb) <;>
  unfold hilbertOdd <;>
  split_ifs <;> simp_all

/-! ### The refusal row — the magic element's own footprint is {∞,2} -/

/-- At ∞ the row refuses: (−1,−1)_∞ = −1. -/
theorem refusal_inf : hilbertInf (-1) (-1) = -1 := by decide

/-- At 2 the row refuses: (−1,−1)_2 = −1. -/
theorem refusal_two : hilbert2 (-1) (-1) = -1 := by decide

/-- At every odd prime the row splits: (−1,−1)_p = +1 — both valuations are
zero, so every factor of the formula is trivial. -/
theorem refusal_odd (p : ℕ) : hilbertOdd p (-1) (-1) = 1 := by
  simp [hilbertOdd, valp_one]

/-- The row's product is +1 — the two refusals pair. -/
theorem refusal_product (p : ℕ) :
    hilbertInf (-1) (-1) * hilbert2 (-1) (-1) * hilbertOdd p (-1) (-1) = 1 := by
  rw [refusal_inf, refusal_two, refusal_odd p]
  norm_num

/-! ### The product census — a `decide` certificate -/

/-- The prime divisors of |x| — the only places where a product-factor
verdict can be nontrivial for pairs drawn from x's support. (Every prime
divisor of a nonzero `n` is `≤ n`, so the range `[2, n]` suffices; the
divisibility filter drops the extra `n+1` entry.) -/
def primesOf (x : ℤ) : List ℕ :=
  (List.range' 2 x.natAbs).filter (fun q => q.Prime ∧ q ∣ x.natAbs)

/-- The product of all relevant Hilbert symbols for a pair — the
product-formula value. -/
def hilbertProd (a b : ℤ) : ℤ :=
  hilbertInf a b * hilbert2 a b *
    ((primesOf (a * b)).map (fun p => hilbertOdd p a b)).prod

/-- A bounded `decide` census: for all pairs in {±1,…,±6} the product formula
holds. (The probe verifies the sealed 2,304 pairs; this is the kernel's
certificate that the implementations compose correctly.) -/
theorem product_formula_census :
    ∀ a ∈ Finset.Icc (-6 : ℤ) 6, ∀ b ∈ Finset.Icc (-6 : ℤ) 6,
      a ≠ 0 → b ≠ 0 → hilbertProd a b = 1 := by
  decide

/-! ## §C THE RESIDUE — the sign is the place-free datum of ℚ -/

/-- AL3.1: multiplication by p^k never moves the sign — the sign survives
every valuation shift. -/
theorem sign_invariant_under_prime_power (x : ℚ) (hx : x ≠ 0) (p : ℕ)
    (hp : 0 < p) (k : ℕ) :
    SignType.sign (x * (p : ℚ) ^ k) = SignType.sign x := by
  rw [sign_mul]
  have hpk : (0 : ℚ) < (p : ℚ) ^ k := pow_pos (Nat.cast_pos.mpr hp) k
  rw [sign_pos hpk, mul_one]

/-- AL3.2: the sign is invisible to every padic valuation — `padicValRat`'s
own symmetry. -/
theorem sign_invisible_to_padic (p : ℕ) (x : ℚ) :
    padicValRat p (-x) = padicValRat p x :=
  padicValRat.neg x

/-- AL3.3: the sign is the ONLY p-adic-invisible datum — a nonzero rational is
determined by its prime valuations up to sign. -/
theorem valuations_determine_up_to_sign {x y : ℚ} (hx : x ≠ 0) (hy : y ≠ 0)
    (h : ∀ p : ℕ, p.Prime → padicValRat p x = padicValRat p y) :
    x = y ∨ x = -y := by
  have hxn : x.num ≠ 0 := Rat.num_ne_zero.mpr hx
  have hyn : y.num ≠ 0 := Rat.num_ne_zero.mpr hy
  have hxnA : x.num.natAbs ≠ 0 := Int.natAbs_ne_zero.mpr hxn
  have hynA : y.num.natAbs ≠ 0 := Int.natAbs_ne_zero.mpr hyn
  have key : ∀ p : ℕ, p.Prime →
      padicValNat p x.num.natAbs + padicValNat p y.den =
        padicValNat p y.num.natAbs + padicValNat p x.den := by
    intro p hp
    have hpq := h p hp
    rw [padicValRat_def, padicValRat_def] at hpq
    simp only [padicValInt] at hpq
    omega
  have prodeq : x.num.natAbs * y.den = y.num.natAbs * x.den := by
    apply (Nat.eq_iff_prime_padicValNat_eq _ _
      (mul_ne_zero hxnA y.den_ne_zero)
      (mul_ne_zero hynA x.den_ne_zero)).mpr
    intro p hp
    haveI := Fact.mk hp
    rw [padicValNat.mul hxnA y.den_ne_zero,
      padicValNat.mul hynA x.den_ne_zero]
    exact key p hp
  have habs : |x| = |y| := by
    have hxd : (0 : ℚ) < x.den := Nat.cast_pos.mpr x.den_pos
    have hyd : (0 : ℚ) < y.den := Nat.cast_pos.mpr y.den_pos
    have hxabs : |x| = (x.num.natAbs : ℚ) / x.den := by
      rw [← Rat.num_div_den |x|, Rat.num_abs_eq_abs_num, Rat.den_abs_eq_den]
      congr 1
      exact (Nat.cast_natAbs x.num).symm
    have hyabs : |y| = (y.num.natAbs : ℚ) / y.den := by
      rw [← Rat.num_div_den |y|, Rat.num_abs_eq_abs_num, Rat.den_abs_eq_den]
      congr 1
      exact (Nat.cast_natAbs y.num).symm
    rw [hxabs, hyabs, div_eq_div_iff hxd.ne' hyd.ne']
    exact_mod_cast prodeq
  rcases abs_choice y with hy' | hy'
  · exact eq_or_eq_neg_of_abs_eq (habs.trans hy')
  · rcases eq_or_eq_neg_of_abs_eq (habs.trans hy') with h1 | h1
    · exact Or.inr h1
    · rw [neg_neg] at h1
      exact Or.inl h1

/-- AL3.4 — the opposite pair: x and −x share every valuation and differ
exactly in sign. -/
theorem opposite_pair {x : ℚ} (hx : x ≠ 0) (p : ℕ) :
    padicValRat p x = padicValRat p (-x) ∧
      SignType.sign (-x) = -SignType.sign x := by
  refine ⟨(padicValRat.neg x).symm, ?_⟩
  rcases lt_trichotomy x 0 with hlt | rfl | hgt
  · rw [sign_pos (neg_pos.mpr hlt), sign_neg hlt]; decide
  · exact absurd rfl hx
  · rw [sign_neg (neg_lt_zero.mpr hgt), sign_pos hgt]

/-! ## §D THE WALLS -/

/-- The ∞-face's wall: over ℚ (an ordered field) x²+y²+z² = 0 only
trivially — the conic of (−1,−1) has no rational point. -/
theorem three_squares_trivial (x y z : ℚ) (h : x ^ 2 + y ^ 2 + z ^ 2 = 0) :
    x = 0 ∧ y = 0 ∧ z = 0 := by
  have hx2 : x ^ 2 = 0 := by
    nlinarith [sq_nonneg x, sq_nonneg y, sq_nonneg z]
  have hy2 : y ^ 2 = 0 := by
    nlinarith [sq_nonneg x, sq_nonneg y, sq_nonneg z]
  have hz2 : z ^ 2 = 0 := by
    nlinarith [sq_nonneg x, sq_nonneg y, sq_nonneg z]
  have hz : ∀ t : ℚ, t ^ 2 = 0 → t = 0 := fun {t} ht =>
    (mul_eq_zero.mp (pow_two t ▸ ht)).elim id id
  exact ⟨hz _ hx2, hz _ hy2, hz _ hz2⟩

/-- The 2-face's wall, the door census: every unit of ZMod 8 squares to 1 —
(ℤ/8)ˣ = V₄, pure doors. -/
theorem v4_doors : ∀ u : (ZMod 8)ˣ, (u : ZMod 8) ^ 2 = 1 := by
  decide

/-- And −1 ≡ 7 (mod 8) is not among them — the carry wall. -/
theorem neg_one_not_square_at_two : ∀ u : ZMod 8, u ^ 2 ≠ -1 := by
  decide

/-- The element itself, seen at 2: −1 ≡ 7 mod 8. -/
theorem neg_one_eq_seven : (-1 : ZMod 8) = 7 := by decide

/-! ## §E THE BRIDGE CELL -/

/-- The depth meter is blind: v₂(−1) = v₂(+1) = 0. -/
theorem depth_meter_blind :
    padicValRat 2 (-1 : ℚ) = 0 ∧ padicValRat 2 (1 : ℚ) = 0 :=
  ⟨by rw [padicValRat.neg, padicValRat.one], padicValRat.one⟩

/-- The amplitude meter is blind: |−1|∞ = |+1|∞ = 1. -/
theorem amplitude_meter_blind : |(-1 : ℚ)| = |(1 : ℚ)| := by norm_num

/-- The residue meter is blind: −1 ≡ +1 (mod 2). -/
theorem residue_meter_blind : (-1 : ZMod 2) = 1 := by decide

/-- The magnitude column is read by place: v₂(2x) = v₂(x) + 1 — the meter
sees the carry, never the sign. -/
theorem magnitude_reads_by_place (x : ℚ) (hx : x ≠ 0) :
    padicValRat 2 (2 * x) = padicValRat 2 x + 1 := by
  have h2 : padicValRat 2 (2 : ℚ) = 1 := by
    simpa using padicValRat.self (show (1 : ℕ) < 2 by norm_num)
  rw [padicValRat.mul (show (2 : ℚ) ≠ 0 by norm_num) hx, h2, add_comm]

/-! ## §F THE ALPHABET ON THE REGISTER -/

/-- The register's rung table: ζ₈^k as the probe's Q-pair [Re, Im], each entry
an element of ℚ(√2) encoded by *doubled* coordinates (c₀, c₁) meaning
2c₀ + 2c₁·√2 with c₀,c₁ ∈ ℤ — so ζ₈ = (0,1),(0,1) reads
(√2)/2 + (√2/2)·i. Integer coordinates keep the classification
`decide`-evaluable. -/
def rung : Fin 8 → (ℤ × ℤ) × (ℤ × ℤ)
  | ⟨0, _⟩ => ((2, 0), (0, 0))
  | ⟨1, _⟩ => ((0, 1), (0, 1))
  | ⟨2, _⟩ => ((0, 0), (2, 0))
  | ⟨3, _⟩ => ((0, -1), (0, 1))
  | ⟨4, _⟩ => ((-2, 0), (0, 0))
  | ⟨5, _⟩ => ((0, -1), (0, -1))
  | ⟨6, _⟩ => ((0, 0), (-2, 0))
  | ⟨7, _⟩ => ((0, 1), (0, -1))

/-- **The law's range is a register address.** The real-valued rungs are
exactly {0,4} — the door pair — i.e. {±1} = μ₂. -/
theorem door_pair_is_mu2 :
    ∀ k : Fin 8, (rung k).2 = (0, 0) ↔ (k = 0 ∨ k = 4) := by
  decide

/-- **The generator pair.** The pure-imaginary rungs are exactly {2,6} —
i.e. {±i}. The register displays the whole chain i ↦ i² = −1. -/
theorem generator_pair :
    ∀ k : Fin 8, (rung k).1 = (0, 0) ∧ (rung k).2 ≠ (0, 0) ↔
      (k = 2 ∨ k = 6) := by
  decide

/-! ## §G THE ROW, ASSEMBLED -/

/-- The (−1,−1) row of the product formula, assembled: the two refusals
{∞,2} pair to +1 — reciprocity on the magic element's own footprint. -/
theorem the_row (p : ℕ) :
    hilbertInf (-1) (-1) * hilbert2 (-1) (-1) * hilbertOdd p (-1) (-1) = 1 :=
  refusal_product p

end Naturalpi.AlphabetOfLaw

-- AXIOM AUDIT (the house convention): every kernel proof below must report
-- only the classical axioms — no sorry, no native_decide.
#print axioms Naturalpi.AlphabetOfLaw.epsilon_diagonal
#print axioms Naturalpi.AlphabetOfLaw.door_i
#print axioms Naturalpi.AlphabetOfLaw.door_j
#print axioms Naturalpi.AlphabetOfLaw.door_k
#print axioms Naturalpi.AlphabetOfLaw.door_frame
#print axioms Naturalpi.AlphabetOfLaw.zeta8_sq
#print axioms Naturalpi.AlphabetOfLaw.zeta8_pow4
#print axioms Naturalpi.AlphabetOfLaw.zeta8_pow8
#print axioms Naturalpi.AlphabetOfLaw.hilbertInf_mem
#print axioms Naturalpi.AlphabetOfLaw.hilbert2_mem
#print axioms Naturalpi.AlphabetOfLaw.hilbertOdd_mem
#print axioms Naturalpi.AlphabetOfLaw.refusal_inf
#print axioms Naturalpi.AlphabetOfLaw.refusal_two
#print axioms Naturalpi.AlphabetOfLaw.refusal_odd
#print axioms Naturalpi.AlphabetOfLaw.refusal_product
#print axioms Naturalpi.AlphabetOfLaw.product_formula_census
#print axioms Naturalpi.AlphabetOfLaw.sign_invariant_under_prime_power
#print axioms Naturalpi.AlphabetOfLaw.sign_invisible_to_padic
#print axioms Naturalpi.AlphabetOfLaw.valuations_determine_up_to_sign
#print axioms Naturalpi.AlphabetOfLaw.opposite_pair
#print axioms Naturalpi.AlphabetOfLaw.three_squares_trivial
#print axioms Naturalpi.AlphabetOfLaw.v4_doors
#print axioms Naturalpi.AlphabetOfLaw.neg_one_not_square_at_two
#print axioms Naturalpi.AlphabetOfLaw.neg_one_eq_seven
#print axioms Naturalpi.AlphabetOfLaw.depth_meter_blind
#print axioms Naturalpi.AlphabetOfLaw.amplitude_meter_blind
#print axioms Naturalpi.AlphabetOfLaw.residue_meter_blind
#print axioms Naturalpi.AlphabetOfLaw.magnitude_reads_by_place
#print axioms Naturalpi.AlphabetOfLaw.door_pair_is_mu2
#print axioms Naturalpi.AlphabetOfLaw.generator_pair
#print axioms Naturalpi.AlphabetOfLaw.the_row
