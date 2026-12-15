# THE-PRIME-CENSUS — the zeta's prime side, enumerated exactly
*2026-12 · the operator's word: "we know the prime generation
formulation" — now measured · registration
`THE-PRIME-CENSUS.preregistration.md` (committed first) · green vector
`python3 THE-PRIME-CENSUS.probe.py` → PC1–PC5, all green ·
data `THE-EQUILIBRIUM.attractor.json`.*

**Verdict: GREEN.** The formulation is executed, not recited.

## §1 The two-sided zeta

```
det side (resummed):   ζ⁻¹ = det(I−M(z)) = f₄₈·f₆₅₀·f₇₄·f₃₇·f₆₀²·f₂·(1−z³)⁴
prime side (Euler):    ζ⁻¹ = ∏_P (1 − z^{w(P)})   — primitive orbits P,
                                                        w(P) = ΣΔ
```

The Bowen–Lanford/Amitsur identity binds them: the determinant IS the
resummation of the infinite orbit product. The orbit census `m_{n,w}`
(primitive orbits of length `n`, Δ-weight `w`) is recovered *exactly*
from trace spectra `T_n(z) = Tr M(z)ⁿ` by Möbius inversion over
divisors — with a built-in certificate: **every coefficient must come
out a nonnegative integer divisible by n. All blocks, all n ≤ 8:
`nonint = {}`, zero failures.**

## §2 What the census found

**PC1 — the 2-block is the full 2-shift.** All orbits carry weight 3n;
counts are the binary necklace numbers `2,1,2,3,6,9`. Its zeta is
literally `1/(1−2z³)` — the det factor read directly off the census.

**PC3 — the twins are identical on the prime side too.** Both
60-blocks produce the identical census table — the doubling holds at
the orbit level, not just the determinant.

**PC4 — per-block fingerprints, measured:**

```
block 37:   min-orbit counts  [1, 3,3,3,3,3,3,3]     constant 3
block 48:                     [2, 8,8,8,8,8,8,8]     constant 8
block 60×2:                   [28,16,28,40,80,116,232,380]  — ALL edges Δ=3
                              (every orbit weight = 3n exactly)
block 74:                     [38,1,6,27,6,42,6,63]  odd-n=6, even-n grows
block 650:                    [2,1,12,6,12,6,12,6]   alternating 12/6
```

The 60-blocks are **pure Δ=3 structures** — every internal edge carries
Δ=3, so every orbit weight is exactly 3·length. The alternating
patterns (650: 12 odd / 6 even; 74: fixed odd=6) are the register's
own signatures in the prime spectrum.

## §3 The Euler exponents (the actual prime factorization)

`m_w` = total primitive orbits of weight `w`, aggregated over all SCCs —
exact for `w ≤ 17` (any orbit of weight ≤17 has length ≤8, covered):

```
w:    2   3    4    5   6    7    8    9    10   11   12   13   14    15    16    17
m_w:  5   301  152  54  218  393  331  748  1864 2523 4099 9469 17802 33059 67923 140077
```

`ζ⁻¹ = ∏_w (1−z^w)^{m_w}` — the first fourteen Euler factors of the
the Devinoid's zeta, computed exactly.

## §4 The seam reframed (PC5)

The `q_1495` "irreducibility" question is a property of the
*resummation*, not of the primes. On the prime side the factorization
is already exact: each primitive orbit contributes one Euler factor
`(1−z^w)`, and the census counts them. The determinant's
ℤ-irreducibility is expected — a resummed product of exponentially
many orbit terms does not have to factor as a polynomial.

This is the complete two-sided description: **the det side gives the
rational object and the certified poles; the prime side gives the
generating census.** The object's primes are its primitive orbits —
enumerated, weighted, exact.
