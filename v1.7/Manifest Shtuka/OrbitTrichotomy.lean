/-
THE LAMBDA CALCULUS OF π — the Lean face: the abstract ORBIT TRICHOTOMY.

One orbit system: a state space `α` with a partial step `step : α → Option α`
(`none` = the step refuses = terminal). The decimal expansion (state =
remainder, step = ×base mod q, terminal = remainder 0) and β-reduction
(state = term, step = leftmost β, terminal = normal form) are two instances.

The theorems: `orbit_trichotomy` (every orbit exactly one of terminates /
eventually-periodic / escapes); `finite_terminates_or_periodic` (PIGEONHOLE:
the third fate is the price of an infinite state space); `decimal_face`
(the concrete finite instance); `descent_terminates` (the DESCENT
certificate); `ascent_not_periodic` / `ascent_escapes` (the ASCENT
certificate — π's class, Ω₃'s certificate).

Registration LAMBDA-CALCULUS-OF-PI.preregistration.md (7a34fd5), dated
before the cut. Probe: lambda-calculus-of-pi.probe.js (4/4).
-/
import Mathlib

namespace Naturalpi

variable {α : Type*}

/-- Totalize a partial step: `none` is absorbing (once terminal, always terminal). -/
def stepO (step : α → Option α) : Option α → Option α
  | none => none
  | some a => step a

/-- The orbit of `x`: the `n`-th state, `none` once the step has refused. -/
def orbit (step : α → Option α) (x : α) (n : ℕ) : Option α :=
  (stepO step)^[n] (some x)

section Basic

variable (step : α → Option α) (x : α)

theorem orbit_zero : orbit step x 0 = some x := rfl

theorem orbit_succ (n : ℕ) :
    orbit step x (n + 1) = stepO step (orbit step x n) := by
  simp [orbit, Function.iterate_succ_apply']

theorem orbit_add (m n : ℕ) :
    orbit step x (m + n) = (stepO step)^[n] (orbit step x m) := by
  rw [orbit, orbit, add_comm, Function.iterate_add_apply]

/-- `none` is absorbing along the orbit. -/
theorem orbit_none_stable {n : ℕ} (h : orbit step x n = none) :
    ∀ k, orbit step x (n + k) = none := by
  intro k
  rw [orbit_add, h]
  induction k with
  | zero => rfl
  | succ k ih => simp [Function.iterate_succ_apply', ih, stepO]

/-- Stepping into `y` shifts the orbit by one. -/
theorem orbit_of_step {y : α} (h : step x = some y) (n : ℕ) :
    orbit step x (n + 1) = orbit step y n := by
  simp [orbit, Function.iterate_succ_apply, stepO, h]

end Basic

/-- FATE ONE — terminate: the step eventually refuses. -/
def Terminates (step : α → Option α) (x : α) : Prop :=
  ∃ n, orbit step x n = none

/-- FATE TWO — repeat: a live state returns. -/
def EventuallyPeriodic (step : α → Option α) (x : α) : Prop :=
  ∃ n p, 0 < p ∧ orbit step x n ≠ none ∧ orbit step x (n + p) = orbit step x n

/-- FATE THREE — the neither class (π's class): every state new, forever. -/
def Escapes (step : α → Option α) (x : α) : Prop :=
  Function.Injective (orbit step x)

section Trichotomy

variable (step : α → Option α) (x : α)

/-- A period, once entered, repeats forever: `orbit (n + k·p) = orbit n`. -/
theorem orbit_period_iterate {n p : ℕ}
    (h : orbit step x (n + p) = orbit step x n) :
    ∀ k, orbit step x (n + k * p) = orbit step x n := by
  intro k
  induction k with
  | zero => simp
  | succ k ih =>
      have e : n + (k + 1) * p = (n + k * p) + p := by ring
      rw [e, orbit_add, ih, ← orbit_add]
      exact h

/-- THE TRICHOTOMY — every orbit has exactly one fate. -/
theorem orbit_trichotomy :
    (Terminates step x ∧ ¬EventuallyPeriodic step x ∧ ¬Escapes step x) ∨
    (¬Terminates step x ∧ EventuallyPeriodic step x ∧ ¬Escapes step x) ∨
    (¬Terminates step x ∧ ¬EventuallyPeriodic step x ∧ Escapes step x) := by
  by_cases hT : Terminates step x
  · left
    refine ⟨hT, ?_, ?_⟩
    · -- terminate excludes repeat: the none swallows every would-be return
      rintro ⟨n, p, hp, hlive, hper⟩
      obtain ⟨m, hm⟩ := hT
      by_cases hmn : m ≤ n
      · exact hlive (by simpa [Nat.add_sub_cancel' hmn] using
          orbit_none_stable step x hm (n - m))
      · have hk := orbit_period_iterate step x hper m
        have hbig : orbit step x (n + m * p) = none := by
          have hle : m ≤ n + m * p :=
            le_trans (Nat.le_mul_of_pos_right m hp) (Nat.le_add_left _ _)
          simpa [Nat.add_sub_cancel' hle] using
            orbit_none_stable step x hm (n + m * p - m)
        rw [hk] at hbig
        exact hlive hbig
    · -- terminate excludes escape: none at m and m+1 collide
      intro hInj
      obtain ⟨m, hm⟩ := hT
      have h1 : orbit step x (m + 1) = none := orbit_none_stable step x hm 1
      exact Nat.succ_ne_self m (hInj (h1.trans hm.symm))
  · by_cases hE : Escapes step x
    · right; right
      refine ⟨hT, ?_, hE⟩
      rintro ⟨n, p, hp, _, hper⟩
      exact absurd (hE hper) (by omega)
    · right; left
      refine ⟨hT, ?_, hE⟩
      -- not injective + never none ⟹ a live state returns
      have hE' : ¬Function.Injective (orbit step x) := hE
      rw [Function.not_injective_iff] at hE'
      obtain ⟨a, b, hab, hne⟩ := hE'
      rcases lt_or_gt_of_ne hne with h | h
      · exact ⟨a, b - a, by omega, fun hn => hT ⟨a, hn⟩, by
          rw [Nat.add_sub_cancel' h.le]; exact hab.symm⟩
      · exact ⟨b, a - b, by omega, fun hn => hT ⟨b, hn⟩, by
          rw [Nat.add_sub_cancel' h.le]; exact hab⟩

/-- PIGEONHOLE — on a finite state space the third fate is impossible:
the third fate is the price of an infinite state space. -/
theorem finite_terminates_or_periodic [Finite α] :
    Terminates step x ∨ EventuallyPeriodic step x := by
  rcases orbit_trichotomy step x with ⟨h, _, _⟩ | ⟨_, h, _⟩ | ⟨_, _, h⟩
  · exact Or.inl h
  · exact Or.inr h
  · obtain ⟨a, b, hab, heq⟩ := Finite.exists_ne_map_eq_of_infinite (orbit step x)
    exact absurd (h heq) hab

end Trichotomy

/-- THE DECIMAL FACE — the concrete finite instance: in any modulus, the
long-division remainder orbit (×base, terminal at 0) terminates or repeats. -/
theorem decimal_face (q : ℕ) [NeZero q] (base : ZMod q) (x : ZMod q) :
    Terminates (fun r => if r = 0 then none else some (base * r)) x ∨
    EventuallyPeriodic (fun r => if r = 0 then none else some (base * r)) x :=
  finite_terminates_or_periodic _ x

section Certificates

variable (step : α → Option α) (μ : α → ℕ)

/-- THE DESCENT CERTIFICATE — a strictly decreasing measure certifies
termination (RC4's law, abstract). -/
theorem descent_terminates (h : ∀ a b, step a = some b → μ b < μ a) (x : α) :
    Terminates step x := by
  have H : ∀ n : ℕ, ∀ y : α, μ y = n → Terminates step y := by
    intro n
    induction n using Nat.strong_induction_on with
    | _ n ih =>
      intro y hy
      cases hs : step y with
      | none =>
          exact ⟨1, by simp [orbit, Function.iterate_one, stepO, hs]⟩
      | some z =>
          obtain ⟨m, hm⟩ := ih (μ z) (hy ▸ h y z hs) z rfl
          exact ⟨m + 1, (orbit_of_step step y hs m).trans hm⟩
  exact H (μ x) x rfl

/-- Ascent propagates along live segments: the measure strictly grows
across any positive distance. -/
theorem ascent_mu_lt (h : ∀ a b, step a = some b → μ a < μ b) (x : α) :
    ∀ p, 0 < p → ∀ n a b, orbit step x n = some a →
      orbit step x (n + p) = some b → μ a < μ b := by
  intro p
  induction p with
  | zero => exact fun hp => absurd hp (lt_irrefl 0)
  | succ p ih =>
      intro _ n a b ha hb
      rcases Nat.eq_zero_or_pos p with rfl | hp
      · have hstep : stepO step (some a) = some b := by
          rw [← ha, ← orbit_succ]
          exact hb
        exact h a b hstep
      · cases hc : orbit step x (n + p) with
        | none =>
            have h1 : orbit step x (n + (p + 1)) = none := by
              simpa [Nat.add_assoc] using orbit_none_stable step x hc 1
            rw [h1] at hb
            exact absurd hb.symm (Option.some_ne_none b)
        | some c =>
            have hstep : stepO step (some c) = some b := by
              rw [← hc, ← orbit_succ]
              exact hb
            exact lt_trans (ih hp n a c ha hc) (h c b hstep)

/-- THE ASCENT CERTIFICATE, half one — strict growth refuses every cycle. -/
theorem ascent_not_periodic (h : ∀ a b, step a = some b → μ a < μ b) (x : α) :
    ¬EventuallyPeriodic step x := by
  rintro ⟨n, p, hp, hlive, hper⟩
  cases ha : orbit step x n with
  | none => exact hlive ha
  | some a =>
      exact lt_irrefl (μ a)
        (ascent_mu_lt step μ h x p hp n a a ha (hper.trans ha))

/-- THE ASCENT CERTIFICATE, whole — strict growth + no refusal = the
neither class (π's class; Ω₃'s certificate). -/
theorem ascent_escapes (h : ∀ a b, step a = some b → μ a < μ b) (x : α)
    (hnt : ¬Terminates step x) : Escapes step x := by
  rcases orbit_trichotomy step x with ⟨hT, _, _⟩ | ⟨_, hP, _⟩ | ⟨_, _, hE⟩
  · exact absurd hT hnt
  · exact absurd hP (ascent_not_periodic step μ h x)
  · exact hE

end Certificates

end Naturalpi
