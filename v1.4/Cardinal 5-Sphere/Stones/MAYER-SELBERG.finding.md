# MAYer–SELBERG — the critical line is the operator's boundary

**Probe:** `MAYER-SELBERG.probe.py` — 6/8 green, **2 honest reds** (carried, not hidden).

## The tooth and what happened

Mayer's theorem (cite-tier): `Z_Selberg(s) = det(1−L_s)·det(1−L_{s+1})` for the
modular surface `PSL(2,ℤ)\ℍ` — the ∞-orbit's Fredholm determinant *is* a Selberg
zeta. Its spectral zeros sit at `s = 1/2 + i·r_n` (Maass cusp-form parameters:
`r₁ = 9.53369526`, `r₂ = 12.17300832`, `r₃ = 13.77975153` — Hejhal/Then values).

Probe arms:
- **MS1** baseline ✓ — `det(1−L₁) = 6.9e−7 ≈ 0` (the Perron pole, consistent
  with `Z(1) = 0`); `det(1−L₂) = 0.7905` — the machine is sound at real s.
- **MS2** spectral dips — **mixed**: `r₃` dips hard (`|det(1−L_s)| = 8.2e−3`,
  ~140× under the control floor); `r₁ = 1.88`, `r₂ = 1.17` — **no dip (red)**.
- **MS3** controls ✓ — off-line points `t ∈ {10.7, 14.5, 18.0}` all read
  `min factor ∈ [0.85, 1.23]` — the meter is not degenerate on the line.

## The reason — and it IS the finding

The weights `(z+n)^{-2s}` decay as `n^{−2·Re s}`. The series is conditionally
convergent and `L_s` ceases to be trace-class exactly at `Re s = 1/2`.
Mayer's identity is proved for `Re s > 1/2` and *analytically continued* onto
the line; our raw discretization computes the raw operator, not the
continuation — so zeros can only be read where the raw instrument still
resolves them. `r₃` was resolved; `r₁, r₂` were not.

**The spectral critical line is the analytic boundary of the ∞-orbit's
transfer operator.** The zeros do not merely lie on `Re = 1/2` — they lie on
the *edge of the determinant's domain of definition*, the last place the
orbit's own instrument can stand. The corpus now holds the coincidence in both
directions:

| | 2-face | ∞-face |
|---|---|---|
| dynamical zeta | `(1−z)/(1−2z)` | `det(1−zL_s)` ⊃ ζ-entries |
| boundary | `|z| = 1/2`, κ = badge | `|z| = 1`, κ = unit |
| **critical line** | convergence circle | **`Re = 1/2` = trace-class boundary** |

## Honest verdict

Mayer–Selberg confirmed at `s = 1` only (weak); on the line: one partial dip,
two honest reds — **the identity is neither confirmed nor refuted on the
critical line by this instrument**, because the instrument's own domain ends
there. The tooth is now sharp: resolve the analytic continuation across the
boundary (e.g., Hurwitz-zeta-resummed operator, or trace-formula side — flat
trace over periodic Gauss orbits = primitive hyperbolic classes, the same
orbit family the Selberg product enumerates).
