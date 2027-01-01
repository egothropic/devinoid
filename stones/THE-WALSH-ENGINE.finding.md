# THE WALSH ENGINE — the object's own Fourier transform, made a first-class organ

**Status: green — `node THE-WALSH-ENGINE.probe.js` → 6/6.**

First stone of `THE-QPU-OPTIMIZATION.build-plan.md`. The Fourier map the cite-walk
named (IN-HOUSE-CITE-WALK.qpu P14): the ζ₁₆ wall prices only the *cyclic* QFT —
on the corpus's own group 𝔽₂ⁿ the QFT degenerates to Walsh–Hadamard, and this
probe runs it on the compact carriers: **unnormalized Hadamard keeps every
amplitude an integer — the transform never leaves ℤ, never touches the ring.**

## The organ

`walsh-engine.js` (new — nothing existing edited): `dot`/`chi` (the 𝔽₂ⁿ characters),
`hadamard` (in-place unnormalized butterfly on integer vectors), `spectrum`
(function table → Walsh coefficients), `annihilator` (the polar pairing).

## What was measured

- **W1 exactness.** W² = 2ⁿ on **all 256** Boolean functions 𝔽₂³→{±1}
  (exhaustive); every character χ_t transforms to the delta 8·δ_t (8/8). The
  transform is complete and self-inverse up to the known factor — pure ℤ.
- **W2 Bernstein–Vazirani natively.** All 7 nonzero s ∈ 𝔽₂³ — the Fano points
  themselves — recovered in **one Walsh query**, amplitude 2ⁿ on |s⟩ and zero
  elsewhere; at n=7 four hidden strings recovered identically. The hidden-string
  algorithm whose group IS the object's own, run on integer amplitudes.
- **W3 Simon's annihilator is the polar pairing.** For every period s∈𝔽₂³*, the
  post-transform support is s⊥ = {0} ∪ a Fano line — the hidden-subgroup
  mechanism resolves to the cube's own polar geometry (s=7 → line {3,5,6}).
- **W4 the code is Fourier-closed.** The spectrum of the Hamming[7,4] indicator
  is **16 × the indicator of the simplex dual** (8 words, exact), and C⊥ ⊆ C —
  Steane's self-orthogonality stated as: *the code space is invariant under its
  own QFT.* The structural reason transversality holds (`THE-STEANE-LOGICAL`'s
  H^⊗7 is this transform at the logical level), now measured at integer level.
- **W5 the transform IS the Fano polarity.** Each polar plane's indicator
  transforms to {0, its pole}, coefficient 4; the 7 poles exhaust the 7 nonzero
  points — the QFT on 𝔽₂³ executes the plane↔point polarity bijection. And the
  **absolute points** (poles lying on their own plane) are exactly **{3,5,6} =
  perp(7) — the corpus's incircle**: the transform returns the incircle as the
  polarity's fixed-structure, for free.

## What this is and is not

**Is:** the object's own Fourier transform running as a first-class organ —
exact, integer, depth-unbounded on its own group; the frequency-space atlas of
the cube opened (syndromes, cosets, codes, polarities are spectral objects now,
not just incidence objects).

**Is not:** a complexity claim. BV and Simon at n=3,7 are enumerable; what is
measured is *mechanism* — the transform the corpus's group natively carries —
per the corpus's own discipline and the plan's fences.

## Next on the line

THE SHARED RING (plan stone 2 — infrastructure) then THE SEMICLASSICAL BYPASS:
the cyclic case's ζ₁₆ wall met by Griffiths–Niu adaptivity on the seated
scheduler.
