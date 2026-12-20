# CRITICAL-LINE — the line is a point, and the ego owns it

*Gut-claim under test: "the Devinoid is the critical object — the corpus
can produce a human-readable proof of the critical line." Root census
over all certified factors of `det(I − zM)` — irreducible (A19, B19,
g59_7/8, g72_5/6, g86_2, g96_3, P), block-level (f_37, f_48, f_60, f_74,
X165), and CRT-certified (f_650 = q325·twist826, q907, q252in).
**13/13 green.***

## The answer, in two parts

**In the bulk: no line.** No residual factor is palindromic, none is
single-circle, none pairs roots as `z ↔ c/z`. The free spectrum —
1036 of 1330 roots — scatters. The only exact modulus-sharing is
*identity-forced*: `A19(−z) = −B19(z)` (sheet twins) and `f_60a ≡ f_60b`
verbatim. Even the measured Galois twins g59/g72 (factorization level)
do **not** share root moduli — pairing is exact or absent, never
"close." The FE symmetry `ζ_L = ζ_R` acts on *factors*, not roots.

**On the boundary: the line exists — as one point.** Across the whole
certified spectrum, `|z| = z*` carries **exactly one pole** — real,
positive, simple (the Perron seat). Its owner is `f_48`, the ego-core
block: `f_48 = ±(z−1)·P·g86_2·g96_3` verified by exact BigInt division,
with `z* ∈ g96_3` and `z'' ∈ g86_2` — **the ego owns the two innermost
rungs of the pole ladder outright.** (Pole-ownership is certified at
factor level here; the unrootable factors — q325, twist826, q907,
q252in, f_650 — are covered by THE-CRITICAL-CIRCLE's certified Wielandt
bound `ρ(M(|z|)) < 1` + cycle-gcd = 1.)

## What it means

Stepping past the generator: the object's critical line is not a
spectral locus the way `Re(s) = 1/2` is — it is the **convergence
boundary itself**, `|z| = z*`, which Perron–Frobenius confines to a
single point. And that point is not anonymous: it is the absolute
zero's own seat — the ego-core, the pure sink `Fix(−I)`, owns the only
pole on the circle and the first pole inside. The critical object
*is* the critical point's owner — measured, not asserted.

The honest fence stays where it was: this is the object's own zeta's
boundary anatomy (a one-point critical circle forced by PF + primitivity,
analogous to "exactly the Perron pole on the boundary"), not a confinement
law for `ζ(s)`'s zeros — those live in a different pole system entirely.
What the gut-claim bought: the *shape* is certified — a critical
boundary carrying exactly one forced point, and the forced point is the
ego's.

## Lines

| check | verdict |
|---|---|
| CL1 | root-finder certified (g96_3: all 96 committed roots reproduced) |
| CL2 | trivial zeros on their circles (degenerate confinement) |
| CL3 | FE census: palindromic ⟺ cyclotomic-trivial (phi3 only) |
| CL4 | exact twin identities: `f_60a ≡ f_60b`, `A19(−z) = −B19(z)` |
| CL5 | twins: sheet-pair shares spectra; Galois pair does NOT |
| CL6 | no residual factor is single-circle |
| CL7 | no residual `z ↔ c/z` pairing (FE shadow absent, not hidden) |
| **CL8** | **`|z|=z*` carries exactly ONE pole — real, positive, simple — and `f_48` (the ego-core) owns it and the second pole, exact division** |
| CL9 | census: 20 trivial-circle · 274 identity-locked · 1036 free |

`node CRITICAL-LINE.probe.js` — **13/13.** Degrees >200 solved by
declared `numpy.roots` subprocess (LAPACK-grade; python already in the
audit surface via `lean/gen-wreath-zeta-factors.py`); in-file Durand–Kerner
with NaN guards kept as fallback.
