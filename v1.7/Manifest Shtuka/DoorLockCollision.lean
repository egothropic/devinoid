/-
THE DOOR-LOCK COLLISION (DOOR-LOCK-COLLISION, 95a15ff): for an odd prime p
and a unit u of ZMod (p²) whose reduction mod p has even order k,
  the phase LOCKS (orderOf u = k)  ⟺  the door LIFTS (u^(k/2) = -1).
The door rides the lock: the antipodal door crosses to the second radius
at the unmoved address exactly when the order does not re-gear.
-/
import Mathlib

open Finset

/-- In a finite cyclic group, the involution is unique. -/
theorem unique_involution {G : Type*} [Group G] [Fintype G] [IsCyclic G]
    {x y : G} (hx : orderOf x = 2) (hy : orderOf y = 2) : x = y := by
  classical
  have hdvd : 2 ∣ Fintype.card G := hx ▸ orderOf_dvd_card
  have hcard := IsCyclic.card_orderOf_eq_totient (α := G) hdvd
  rw [Nat.totient_prime Nat.prime_two] at hcard
  norm_num at hcard
  obtain ⟨z, hz⟩ := Finset.card_eq_one.mp hcard
  have hxz : x ∈ ({a : G | orderOf a = 2} : Finset G) := by
    simp [Finset.mem_filter, hx]
  have hyz : y ∈ ({a : G | orderOf a = 2} : Finset G) := by
    simp [Finset.mem_filter, hy]
  rw [hz, Finset.mem_singleton] at hxz hyz
  rw [hxz, hyz]

theorem door_rides_lock (p : ℕ) (hp : p.Prime) (hp2 : p ≠ 2)
    (u : (ZMod (p ^ 2))ˣ) (k : ℕ)
    (hk : orderOf (ZMod.unitsMap (dvd_pow_self p two_ne_zero) u) = k)
    (hke : Even k) :
    orderOf u = k ↔ u ^ (k / 2) = -1 := by
  haveI : Fact p.Prime := ⟨hp⟩
  haveI : NeZero (p ^ 2) := ⟨pow_ne_zero 2 hp.ne_zero⟩
  haveI : IsCyclic (ZMod (p ^ 2))ˣ := ZMod.isCyclic_units_of_prime_pow p hp hp2 2
  have hp3 : 3 ≤ p := by
    rcases hp.two_le.lt_or_eq with h | h
    · omega
    · exact absurd h.symm hp2
  haveI : Fact (2 < p ^ 2) := ⟨by nlinarith⟩
  -- the door is a genuine involution of (ZMod p²)ˣ
  have hneg : (-1 : (ZMod (p ^ 2))ˣ) ≠ 1 := by
    intro h
    apply ZMod.neg_one_ne_one (n := p ^ 2)
    have := congrArg (Units.val) h
    simpa using this
  have hordneg : orderOf (-1 : (ZMod (p ^ 2))ˣ) = 2 :=
    orderOf_eq_prime (by simp) hneg
  have h2k : 2 ∣ k := hke.two_dvd
  have hk0 : k ≠ 0 := by
    rw [← hk]
    exact (orderOf_pos _).ne'
  constructor
  · -- the lock ⟹ the door lifts at the unmoved address
    intro hord
    have hv2 : (u ^ (k / 2)) ^ 2 = 1 := by
      rw [← pow_mul, Nat.div_mul_cancel h2k, ← hord, pow_orderOf_eq_one]
    have hvne : u ^ (k / 2) ≠ 1 := by
      intro h1
      have hdvd2 : orderOf u ∣ k / 2 := orderOf_dvd_of_pow_eq_one h1
      rw [hord] at hdvd2
      have hhalfpos : 0 < k / 2 := Nat.div_pos (by omega) (by norm_num)
      have := Nat.le_of_dvd hhalfpos hdvd2
      omega
    exact unique_involution (orderOf_eq_prime hv2 hvne) hordneg
  · -- the door lifted ⟹ the lock (no re-gear)
    intro h
    have huk : u ^ k = 1 := by
      have hsq : u ^ k = (u ^ (k / 2)) ^ 2 := by
        rw [← pow_mul, Nat.div_mul_cancel h2k]
      rw [hsq, h]
      simp
    have h1 : orderOf u ∣ k := orderOf_dvd_of_pow_eq_one huk
    have h2 : k ∣ orderOf u := hk ▸ orderOf_map_dvd _ u
    exact Nat.dvd_antisymm h1 h2
