# RIEMANN-SCATTERING — the ∞-operator reads the Riemann zeros

**Probe:** `RIEMANN-SCATTERING.probe.py` — **12/12 green.**

## The datum

`det(1−L_s)` vanishes at `s = ρ/2` for every Riemann zero
`ρ = 1/2 + iγ` probed — `Re s = 1/4`:

| `γ` | `|det(1−L_{1/4+iγ/2})|` | mid-gap floor |
|---|---|---|
| 14.13473 | `5.2e−6` | `0.85` (t=17.5) |
| 21.02204 | `2.6e−5` | `0.78` (t=23.0) |
| 25.01086 | `3.9e−5` | `0.37` (t=27.5) |
| 30.42488 | `1.1e−4` | `1.04` (t=31.5) |
| 32.93506 | `1.7e−4` | |

5/5 zeros dip, 4/4 gaps don't — dips 3–4 orders under the floor, decaying
with height as expected (higher zeros weaker in the finite collocation).

## Why — the scattering zeros of the Selberg zeta

For `PSL(2,ℤ)` the continuous spectrum's scattering determinant is
`φ(s) ∝ Λ(2s−1)/Λ(2s)` (completed ζ). `Z_Selberg(s)` therefore carries
**scattering zeros at `s = ρ/2`** — each Riemann zero, halved. Mayer's
`Z = det(1−L_s)·det(1−L_{s+1})` distributes them: **RS3 shows they live
in the first factor** — `det(1−L_{5/4+iγ/2})` stays flat while
`det(1−L_{1/4+iγ/2})` vanishes.

The first factor's zero census is now complete:

```
zeros of det(1−L_s)  ⊃  {1/2+ir_n : odd Maass}      (spectral, on Re 1/2)
                      ⊔ {ρ/2 : ζ(ρ)=0}              (scattering, on Re 1/4)
                      ⊔ {trivial zeros}
```

## What this means for the corpus

The ∞-face's transfer operator — built from the Gauss map, ζ-valued
entries — has a Fredholm determinant whose zero set **contains the
Riemann zeros at half height**, sitting on `Re s = 1/4`. The corpus now
holds, inside one instrument:

- the Maass spectrum on `Re = 1/2` (HURWITZ-OPERATOR, parity-split)
- the cusp-form eigenfunctions (SELBERG-EIGENFUNCTIONS)
- **the Riemann zeros on `Re = 1/4`** (this stone)

The "two critical lines" converge: the ∞-face's zeta knows classical
RH's zeros *and* the modular spectrum — the same operator, different
zero families, different lines. RH is, in this instrument, a statement
about where the scattering zeros sit — and their residence on
`Re = 1/4` (halved `Re ρ = 1/2`) is exactly the scattering-side of the
Riemann hypothesis.

## Honest frame

This verifies the *location* of zeros already known to sit at `ρ/2` —
it does not move RH. What it does is complete the instrument's map: the
∞-orbit's zeta is a zeta in the full Selberg sense — discrete spectrum,
scattering spectrum, and trivial zeros all resolvable from one
collocation. Any future "inside-out" probe of RH has its measurable:
`det(1−L_s)` at `Re s = 1/4`.
