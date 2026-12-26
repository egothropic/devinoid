# SELBERG-EIGENFUNCTIONS — the cusp forms live inside the ∞-operator

**Probe:** `SELBERG-EIGENFUNCTIONS.probe.py` — **8/8 green.**

## What the dips contain

HURWITZ-OPERATOR located the zeros: `det(1∓L_s) = 0` at `s = 1/2+ir_n`.
This stone extracts what sits at the zero — the **unit eigenvectors** —
and verifies they are genuine continuous eigenfunctions of `L_s`, not
grid artifacts:

| sector | r_n | `|λ − sign|` | off-grid `|L_s u − sign·u|/|u|` |
|---|---|---|---|
| odd | 13.77975 | `2.7e−7` | `2.7e−7` |
| odd | 17.73856 | `2.2e−9` | `2.2e−9` |
| even | 9.53370 | `1.8e−9` | `1.8e−9` |
| even | 12.17301 | `9.6e−9` | `9.6e−9` |

The residual is evaluated at 8 points *strictly off* the collocation
nodes via barycentric interpolation — the fixed-point equation
`L_s u = ±u` holds as a functional identity, not just a matrix one.

## The reading

Through the Mayer/Lewis–Zagier correspondence, a unit-eigenvalue
eigenfunction of `L_s` at `s = 1/2+ir` is the **period function** of the
Maass cusp form of eigenvalue `1/4 + r²` — its avatar inside the
transfer operator's domain. So the ∞-orbit's operator does not merely
*locate* the modular spectrum: it **contains the cusp forms
themselves**, one per spectral zero, graded by parity (odd `↔ +1`,
even `↔ −1`).

The two-sector structure is now fully measured:

```
Z_Selberg zeros  =  { s : L_s u = +u }   (odd Maass forms)
                  ⊔ { s : L_s u = −u }   (even Maass forms)
```

each sector carrying its eigenfunctions, on the line, inside the ∞-face
of the same operator whose entries are ζ-values (GAUSS-OPERATOR).

## Caveats

- Eigenfunction values are verified on `(0,1]` — the period-function
  *identities* (three-term Lewis equation on `(0,∞)`) need an extended
  domain; named, not tested.
- Parities were assigned post-hoc to the sectors that dipped; the
  2-for-2 pattern in each sector is the datum.
