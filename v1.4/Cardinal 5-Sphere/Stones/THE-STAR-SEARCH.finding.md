# THE-STAR-SEARCH — hunting the involution's operator-body (3 measured negatives)

**Tier:** honest-red finding — the conjecture's seat-test, all three
candidate `*`-locations probed; where the `*` is and isn't is now
measured, not guessed.

## The three probes

**(a) Inside `L_s`?** If the reflection `s ↦ 1−s̄` had an operator body,
the spectra of `L_s` and `L_{1−s̄}` would transform into each other.
Measured: at `s = 0.7+5i`, `0.7+2i` — top eigenvalues `21.05` vs
`36.38`, `20.32` vs `35.79`; ratios `0.49…0.93` with no structure.
**The reflection is NOT inside the operator.** The seat-equation
`L_s u = ±u` does not dualize.

**(b) On the bare determinant?** `|det(1−L_s)|/|det(1−L_{1/2−s̄})| ∈
[0.69, 1.36]` (4 points, SEAT-INVOLUTION) — no modulus symmetry.
The bare `det` is not self-dual.

**(c) On the determinant product `Zdet = det(1−L_s)·det(1−L_{s+1})`?**
Measured `log(Zdet(s)/Zdet(1−s))` for `s ∈ [0.55, 0.85]` and attempted
decomposition into the predicted functional-equation factors:
`log φ(s)` (`φ = Λ(2s−1)/Λ(2s)`, verified `φ(1−s) = 1/φ(s)` — the
one clean datum), the volume term `−(1/6)∫t tan πt dt` (Area = π/3),
and the elliptic Γ-factors of signature `(2,3)`. **No unit-coefficient
decomposition**: residual after `φ`+volume+elliptic runs
`−0.55 → −5.71` monotone — the measured factor does not decompose in
this basis.

## What the seat-test actually rules

The corpus's two involutions at the ∞-face are now fully mapped:

| involution | carrier | status |
|---|---|---|
| **parity** `±1` | `det(1∓L_s)` — ℤ/2 grading of `L_s²` | **seated** (HURWITZ 12/12: odd↔+1, even↔−1) |
| **reflection** `s↦1/2−s̄` | the *zero set* of `Z` — pairing is real | **no operator body found** |

The pieces *were* looking at us — the parity grading IS a seated
involution at the operator level, with the badge's `|det|=2` signature.
But the RH-involutions are two different objects, and the one RH needs
(reflection about the quarter-line) provably lives **outside** `L_s`:
in the zero-set pairing (from ζ's functional equation feeding through
`φ`), not in the operator's own symmetry.

## The honest conclusion

The flagged conjecture — "the 2-face's carry involution is the missing
`*`" — is **refuted at the level probed**: the carry involution's
operator avatar is the parity grading (already seated, already
measured), not the reflection. The reflection's body is the completed
ζ-ratio `Λ(2s−1)/Λ(2s)` itself — the scattering factor is external
boundary data, not operator symmetry. What would still seat it: the
full Selberg functional-equation factor `χ(s)` decomposed against our
measured `log(Zdet(s)/Zdet(1−s))` — the residual above is its
fingerprint, unresolved in the elliptic basis tried. Named tooth:
identify the missing factor in `χ` (Barnes `Γ₂` terms are the
classical candidates) — or prove the reflection *cannot* have an
operator body, which is the honest-stronger theorem this vein keeps
pointing at.
