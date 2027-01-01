# THE-GAMMA-CERT

*Toward an algebraic certificate for γ = ln 4 — three exact results
fell out of the hunt, and the mechanism is now visible.*

## Exact results (verified)

| fact | value | status |
|---|---|---|
| coset Schreier graph spectral radius (3 Weyl gens on 135 J-cosets) | **exactly 3** | measured, exact |
| Weyl-only sub-orbit of e_0 | **24 = the Hurwitz 2T** verbatim | exact |
| all-240 coset action | ρ = 240 (regular) | exact |
| braid generator orders | 4,4,6,4 / 4,4,6,4 | exact |
| matched L/R pairs commute (alternativity) | all 4 true; cross pairs false | exact |

## The measured growth anatomy

```
orbit (8 gens):    lambda -> ~3.95-4.0   two-step -> 15.7-16
group (Cayley):    8,55,356,...,7.77M    ratios fall 6.9 -> 5.02, declining
per-side (4 L):    lambda_L ~ 2.29       INFINITE orbit already
Weyl-only (3 L):   saturates at 24 = 2T
```

Two structural discoveries change the picture:

1. **Each side alone is already infinite.** Adding the exotic `h2`
   leg to the 3 Weyl gens opens an infinite orbit on ONE side —
   the braid isn't `W_L ⋆_J W_R` + mixing; both halves are already
   infinite thin groups. The exotic leg is the per-side density engine;
   the braid doubles it.
2. **The Weyl-only sub-orbit is the 2T.** The 3 Weyl braid gens on
   e_0 saturate at exactly the 24 Hurwitz units in the quaternionic
   plane — the finite floor nested verbatim inside the braid.

## The certificate status

- **Not rational**: the frontier satisfies no low-order recurrence —
  λ is not the pole of a finite recurrence (cone-type presentation, if
  any, is large).
- **Mechanism conjecture**: `λ_orbit = ρ_coset + exotic = 3 + 1 = 4`.
  The 3 Weyl gens saturate the J-coset graph's spectral bound exactly
  (ρ = 3); the exotic leg contributes one guaranteed-fresh direction
  per element per step (its images leave the entire lattice-coset
  world — it doesn't even act on the 135). Then γ = ln 4 = 2 bits/step.
- **Open for a true certificate**: cone-type finiteness of the orbit
  Schreier graph, or the Woess free-product Green-function machinery
  applied to the two coset graphs. The group-vs-orbit rate gap
  (5.02 vs 3.95) is the stabilizer's entropy — itself worth a stone.

## The anatomy so far

```
braid = ⟨ 3 Weyl L-gens | 1 exotic L-gen | mirror ⟩
      = (finite 2T floor) + (infinite thin legs) × 2 sides
   λ_orbit ≈ 4 = 3 (rho_coset) + 1 (exotic)      [conjecture]
   λ_group  ≈ 5.0↓                              [measured, declining]
   λ_L-side ≈ 2.29                              [measured]
```

## Provenance

- `THE-GAMMA-CERT.probe.js` — 6/6 GREEN (~3 min).
- Builds on: THE-GAMMA-FORM (frontier data), THE-FLOOR-CODES (code
  cores), THE-TWO-LATTICES (J structure).
- Open: the stabilizer-entropy stone (group rate minus orbit rate),
  cone-type finiteness, λ_L's algebraic value (~2.29: candidates
  (1+√13)/2 = 2.303 — residual mismatch, unidentified).
- Commit: this stone.
