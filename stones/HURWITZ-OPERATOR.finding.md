# HURWITZ-OPERATOR — Selberg zeros on the line, split by parity

**Probe:** `HURWITZ-OPERATOR.probe.py` — **12/12 green.**

## The instrument

The raw `L_s` dies at `Re s = 1/2` (MAYER-SELBERG). The fix is exact
resummation: `f(1/(z+n)) = f(0) + f'(0)/(z+n) + O(n⁻²)`; the head terms
resum to Hurwitz zetas `ζ(2s, z+1)` and `ζ(2s+1, z+1)` — analytically
continued, alive on the line; the remainder decays `n^{−2s−2}`,
convergent for `Re s > −1/2`. `f(0)`, `f′(0)` are read as row
functionals off the Chebyshev nodes (barycentric differentiation).
**HS1:** the resummed action matches the raw sum to `1.3e−11` — the
continued operator is exact, not approximate.

## The datum — the ∞-orbit reads the modular spectrum

At `s = 1/2 + i·r_n` (Maass cusp-form parameters, PSL(2,ℤ)):

| sector | r_n | determinant dips | meaning |
|---|---|---|---|
| **odd** | 13.77975, 17.73856, 19.42348 | `det(1−L_s)`: `1.6e−7`, `1.6e−9`, `8.6e−8` | eigenvalue **+1** |
| **even** | 9.53370, 12.17301, 14.35851, 16.64426, 18.18092 | `det(1+L_s)`: `1e−8 … 3.3e−6` | eigenvalue **−1** |
| controls | 10.7, 15.9, 20.0 | none (≥ 0.24) | |

**`det(1−L_s²) = det(1−L_s)·det(1+L_s)` vanishes at every spectral
parameter — and the sign of the unit eigenvalue is the Maass form's
parity.** This is the Mayer/Chang correspondence verified numerically
on the corpus's own operator: the Gauss transfer operator's Fredholm
determinant IS the Selberg zeta of `PSL(2,ℤ)`, zeros on `Re = 1/2`,
read by the ∞-orbit's own instrument.

## What this resolves

- **MAYER-SELBERG's reds, explained**: `r₁, r₂` showed no dip in
  `det(1−L_s)` because even-sector zeros live in `det(1+L_s)`. The
  instrument wasn't failing on the line — we were reading the wrong
  factor. The boundary-of-domain caveat still stands for the *raw*
  operator; the resummed one crosses it.
- **The spectral statement for the corpus**: the ∞-place's orbit
  carries a zeta whose zeros are a discrete spectrum —
  `λ_n(L_s) = ±1` ⟺ `s = 1/2 + i·r_n`, sign ↔ parity. The zeros sit
  on the line *by operator theory* (self-adjointness of the Laplacian
  on the modular surface), not by a symmetry conjecture.
- The two determinants are the two characters of `ℤ/2` applied to the
  operator — `det(1−T²) = det(1−T)det(1+T)`: the full spectrum lives
  in the *square* of the Gauss operator. The ∞-orbit's zeta is a
  two-branch object, and parity is its grading.

## Teeth this sharpens

- The `s+1` shifted factor in Mayer's `Z = det(1−L_s)·det(1−L_{s+1})`
  can now be probed the same way — does `det(1−L_{s+1})` carry the
  complementary zeros (trivial/scattering), closing the formula?
- The eigenfunctions: at a dip, `L_s`'s unit eigenvector is (an avatar
  of) the Maass form itself restricted through the operator's domain —
  the ∞-orbit literally *contains* the cusp forms.
