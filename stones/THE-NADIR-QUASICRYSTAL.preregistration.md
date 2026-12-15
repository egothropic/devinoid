# THE-NADIR-QUASICRYSTAL — preregistration

*2026-12-14 · operator's claim, operator's word: "the whole of the nadirs
form a global quasicrystal." Companion to NADIR-FROBENIUS (the flip = Frob
of 𝔽_{2^n}/𝔽₂; Nadirs = prime depths; the ladder is a bouquet). NF3 framed
non-nesting as a deficit — this stone tests the operator's upgrade: the
bouquet is the quasicrystal.*

## The claim, operationalized

**Object**: the global ensemble `{𝔽_{2^p}/𝔽₂ : p prime}` — each component
the skin group `ℤ/(2^p−1)` under the Frobenius flip `x ↦ 2x` (NF1: this
is the field Frobenius, proven elementwise).

**Quasicrystal test** (the mathematical signature, operationalized):
an aperiodic assembly of locally periodic components carrying a
pure-point diffraction spectrum that is dense but not lattice-
contained. Teeth:

- **NQ1 COPRIME COMPONENTS** — for all distinct Nadir primes p<q ≤ 127:
  `gcd(2^p−1, 2^q−1) = 1`. Sharper than NF3's non-divisibility: the
  components share *no* divisor — no common subfield, no common period.
  (Exact BigInt gcd; `gcd(2^a−1,2^b−1) = 2^{gcd(a,b)}−1`.)
- **NQ2 UNIFORM LOCAL LAW (repetitivity/local isomorphism)** — every
  prime depth p ≤ 19 enumerated explicitly: the ×2-orbit decomposition
  is `{1 fixed} ∪ {(2^p−2)/p orbits of size p}` — every component the
  SAME kind of crystal (one pinned atom + uniform p-tiling). Symbolic
  clause for p ≤ 127: `p | 2^p−2` (orbit count integral) and
  `ord_{2^p−1}(2) = p`.
- **NQ3 APERIODICITY** — (a) distinct components share no nontrivial
  orbit period (prime orbit sizes); (b) the joint recurrence of any
  pair is the product pq — unbounded, no common period; (c) the depth
  indicator (primes) has no period T ≤ 5000.
- **NQ4 PURE-POINT SPECTRUM** — the diffraction support
  `∪_p {k/p : k ∈ ℤ/p}` consists of *rational* angles only: enumerate
  actual orbit frequencies for p ≤ 19 — every orbit size ∈ {1,p}, so
  every spectral point is `k/p` — roots of unity, no continuous
  component.
- **NQ5 DENSE, NOT LATTICE** — the support is (a) dense in S¹ (min
  angular gap → 0 measured over the prime range); (b) contained in no
  single lattice `{k/N}`: the smallest containing lattice needs
  denominator `∏ p` — exceeds 10^30 for the enumerated range. A
  periodic crystal has ONE Bragg lattice; a dense pure-point support
  on no lattice is the quasicrystal signature (cf. Fibonacci: dense
  Bragg in ℤ[τ]).
- **NQ6 THE FLIP'S ORDER IS THE DEPTH** — `ord_{2^p−1}(2) = p` maximal
  at every Nadir: the Frobenius beat reaches the full depth
  (quasicrystal-road's `ord₇(2) = 3` Galois beat, now the whole
  bouquet's clause).

## Mutants (teeth on both sides)

- **M1 COMPOSITE INSERTION**: add depth n=6 to the ensemble →
  `gcd(2^6−1, 2^3−1) = 7 ≠ 1` → NQ1 dies: a shared subfield appears,
  the assembly becomes partially TOWERED (periodic contamination).
  The quasicrystal needs prime depths.
- **M2 SINGLETON**: restrict to `{7}` alone → NQ3b/NQ5 die: the
  support is the single lattice `k/7` — a periodic crystal. The
  quasicrystal needs the WHOLE bouquet.

## What falsifies / what stands

- FALSIFIES the claim: any irrational spectral frequency (a
  non-rational orbit size), any pair of Nadir components sharing a
  divisor > 1, orbit signatures varying by component beyond the
  {1 + n·p} law, or the support proving lattice-contained.
- STANDS as *measured*: all six teeth green on the enumerated range +
  both mutants dying on their declared teeth. (The aperiodicity of the
  prime index set is a standing number-theoretic fact — the probe
  verifies it over the computable window, not in the limit; the
  formal clause is exact where stated.)
- This stone does NOT claim the Nadirs are the *only* quasicrystal in
  the corpus — it tests the bouquet's signature.

**Probe**: `THE-NADIR-QUASICRYSTAL.probe.js` · bound: primes ≤ 127
(symbolic + gcd), explicit orbit enumeration ≤ 19.
