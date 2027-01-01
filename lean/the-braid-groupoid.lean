-- THE BRAID'S GROUPOID — the finite Lean certificate.
import Mathlib

inductive BraidM where
  | z | E | V | Q1 | Q2 | Q3 | Q4 | Q6 | Q7 | Q8 | Q9 | Q10
  deriving DecidableEq, Repr

open BraidM

instance : Fintype BraidM where
  elems := {z, E, V, Q1, Q2, Q3, Q4, Q6, Q7, Q8, Q9, Q10}
  complete := by intro x; cases x <;> decide

def flats : List (Finset BraidM) :=
  [ {z, E, Q1, Q6}, {z, E, Q2, Q7}, {z, E, Q8, V},
    {z, V, Q3, Q10}, {z, V, Q4, Q9} ]

theorem shared_flat_exists :
    ∃ fl ∈ flats, z ∈ fl ∧ E ∈ fl ∧ V ∈ fl ∧ Q8 ∈ fl := by
  exact ⟨{z, E, Q8, V}, by decide, by decide, by decide, by decide, by decide⟩

theorem five_flats : flats.length = 5 := rfl
