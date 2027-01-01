# THE-650-DETERMINANT — the bulk's full determinant, computed and certified

**Status: computed + certified** (CRT reconstruction over 66 primes,
verified on a held-out prime).  Data: `THE-650-DETERMINANT.factors.json`
(1636 integer coefficients).  Machinery: `crt650/detmod.c`,
`crt650/reconstruct.py`.  Companion: `THE-650-POLE` (the leading pole,
kernel-certified by Collatz–Wielandt).

## The result

`det(I − z·M₆₅₀)` is a degree-1635 integer polynomial — computed in full:

    f_650 = f_1533 · (z+1)²·g_18² · (z²+z+1)⁴ · (z⁵−2)⁵·(z⁵+2)⁵ · (z−1)⁶

    g_18 = z¹⁸ − z¹⁷ + z¹⁶ − z¹⁵ + 2z¹⁴ − 2z¹³ + 2z¹² − 2z¹¹ + z¹⁰
           − 3z⁹ − z⁸ + z⁷ − 2z⁶ + z⁵ − z⁴ + z³ − z² + z + 4

Degrees: 1533 + 38 + 8 + 50 + 6 = 1635.  The multiplicity ladder —
1, 2, 4, 5, 6 — is the inner-cycle signature again, and `(z⁵±2)⁵`
carries the prime-2 badge in fifth powers.

## Certification

- **CRT**: `det(I−zM)` evaluated at 2665 integer points mod each of 66
  primes (~31-bit, product ≈ 2²⁰⁴⁵ > 2·2¹⁹³³ column-ℓ₁ coefficient
  bound), Lagrange-interpolated mod p, CRT-reconstructed over ℤ.
- **Held-out prime**: the reconstructed polynomial reduced mod a 67th
  unused prime matches an independent determinant run — all 2665 coeffs.
- **Pole consistency**: exact rational evaluation gives
  `f(0.4883732) > 0 > f(0.4883733)` — the sign change sits inside the
  Collatz–Wielandt-certified pole interval (`THE-650-POLE`).
- **c₀ = 1** (det of the identity), as required.

## What follows

- All repeated factors' roots lie at `|z| ≥ 0.8594` (g₁₈'s smallest) or
  `|z| = 1` — the pole ladder's active region lives entirely in `f_1533`.
- `f_1533` factorization over ℤ is **open**: no mod-p irreducibility
  certificate found at p < 200 (same Galois signature as f₉₆).
- The zeta's full factorization now reads: every block's determinant is
  exact over ℤ except the residual `f_1533` core inside the bulk.
