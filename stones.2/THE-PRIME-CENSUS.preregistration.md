# THE-PRIME-CENSUS.preregistration.md — dated BEFORE the cut

*2026-12, at the operator's word: "we know the prime generation
formulation." The claim under test: the zeta's prime side — the Euler
product over primitive periodic orbits — is enumerable exactly, and its
census m_{n,w} (primitive orbits of length n and Δ-weight w) is the
formulation's deliverable.*

## §1 The formulation (registered before computation)

`ζ(z) = 1/det(I−M(z))` — and by the Bowen–Lanford/Amitsur identity,
`det(I−M(z)) = ∏_P (1−z^{w(P)})` as a formal product over primitive
periodic orbits P of the weighted digraph, `w(P) = Σ Δ` along the
orbit. The determinant is the *resummed rational object*; the orbit
product is the *prime side*. m_{n,w} is recoverable from
`T_n(z) = Tr M(z)^n` by Möbius over divisors:
`P_n(z) = (1/n)·[T_n − Σ_{d|n,d<n} d·P_d(z^{n/d})]` — with the exactness
certificate built in: **every coefficient must come out a nonnegative
integer divisible by n.**

## §2 Predictions

- **PC1 2-block = full 2-shift:** orbits weight `3n` only; counts =
  binary necklace numbers `2,1,2,3,6,9`; product resums to `1−2z³`.
- **PC2 exactness:** `nonint = {}` at every n on every block.
- **PC3 twin equivalence on the prime side:** the two 60-blocks produce
  IDENTICAL census tables.
- **PC4 block signatures:** min-weight orbit counts are per-block
  fingerprints (hypothesis: constant or periodic pattern per block).
- **PC5 the det-factorization seam reframed:** `q_1495` irreducibility
  is a property of the resummation, not of the primes — the orbit
  census is the factorization that matters on the prime side.

## §3 Verdict

GREEN iff PC1–PC4 hold exactly; the seam verdict (PC5) is interpretive
but the census itself must be exact or the stone is RED.
