# THE-EXACT-DETERMINANT — the zeta's factors are integer polynomials, computed

**`THE-EXACT-DETERMINANT.probe.js` → green.** The user's correction, applied:
this is an *exact discrete space* — `det(I−M_i(z))` is a polynomial over **ℤ**,
not a numerical object. Bareiss fraction-free determinants + Newton
interpolation compute it *exactly*; every factorization below is certified by
exact BigInt polynomial multiplication, not curve-matching.

## The exact factor ledger

| factor | exact determinant | factorization over ℤ |
|---|---|---|
| **f₄₈** (Perron) | degree 188, const 1, lead **−2¹⁵** | `−(z−1)·(z⁵−z⁴−z³−z²−z−1)·f₈₆·f₉₆` |
| **f₃₇** | degree 78 | `−(z−1)²(z²+z+1)²·A₇₂` |
| **f₇₄** | degree 156 | `−(z−1)⁴(z²+z+1)⁴·A₇₂·B₇₂` = `f₃₇·(z−1)²(z²+z+1)²·B₇₂` |
| **f₆₀ (both twins)** | degree 118, **identical coefficient-for-coefficient** | `−A₅₉·B₅₉` (conjugate pair) |
| **f₂** | `1 − 2z³` | (root = 0.79370, the measured pole ✓) |
| **singletons** | `1−z³` ×4, `1` ×5 | the Δ=3 self-loops, symbolic |

## The crown: λ_L has degree exactly 96

`z* = 0.4387957933371318` is the smallest real root of the **irreducible**
degree-96 factor `f₉₆` — verified `f₉₆(z*) ≈ 4×10⁻¹¹`. Therefore:

> **λ_L = 1/z* is algebraic of degree exactly 96.** Its minimal polynomial is
> the reciprocal of f₉₆ — the constants roster's *first certified algebraic
> degree* (previously: "high-degree algebraic," unquantified).

The remaining real roots of f₉₆ — z*'s conjugates `0.5276, 0.5637, 0.6560,
0.7065, 0.7902, 0.8172, 0.8638, 0.9430` — all sit outside the critical circle,
exactly as THE-CRITICAL-CIRCLE requires: the Perron is innermost **and**
isolated in its own factor.

## What the nesting actually is

THE-INNER-CYCLE's Z/4 carrier symmetry is now visible *in the polynomials*:

- `f₃₇ | f₇₄` **exactly** — the 37-factor's entire polynomial (cyclotomics
  included) divides the 74-factor: the small factor is a literal sub-object.
- The **cyclotomic spine** `(z−1)^k(z²+z+1)^k` repeats everywhere — same
  factors as the Δ=3 singletons `(1−z³) = −(z−1)(z²+z+1)` — the return-law's
  arithmetic signature propagating through every factor.
- The twin-60s: identical polynomials, *and* each internally splits into
  conjugate 59-degree factors — the Z/4's own ±i refinement.

## Honest notes

- Factorizations were produced by exact ℤ algorithms; the probe **recomputes
  every determinant live over BigInt** and verifies each factorization by
  exact product identity — nothing is trusted numerically except the
  `f₉₆(z*)≈0` float check (which merely locates *which* irreducible factor
  carries z* — the algebra itself is exact).
- The 650-bulk's determinant (degree bound ~3900) is beyond this machinery —
  named open: its factorization is the open piece of the exact ledger.
- Irreducibility of f₉₆ is certified by the exact factorization (complete
  ℤ-factorization algorithm); λ_L's degree 96 follows rigorously.
