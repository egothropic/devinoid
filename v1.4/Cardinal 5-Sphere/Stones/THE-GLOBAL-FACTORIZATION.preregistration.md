# THE-GLOBAL-FACTORIZATION — preregistration

date: 2026-12-21 (registered before the extension exists)
status: **open tooth** — the transfer-side clause of the ∞-face's
  residual; one of the two named teeth in the Cardinal 3-Sphere's
  crack ledger (the other: THE-DISCRETENESS-THEOREM)

## The claim registered

**T-F1.** The in-window factorization extends globally. In-window
certificate (Z4): `R(s) = D(s)/ζ(2s)` has argument-principle
winding **0 on both strips** `[0.20,0.30]×[5,14]` and
`[0.05,0.45]×[5,14]`, `|R| ∈ [0.22, 0.54]` — `D(s) = ζ(2s)·E(s)`
with `E` nonvanishing, so the scattering zeros of `Z_C` ARE
`{ρ/2}` in-window, exactly.

Sharpened after the parity measurement: `E` cannot be globally
nonvanishing *as stated* — `det(1−L_s)` dips at the odd-sector
cuspidal resonances `1/2 + ir` (not zeros of `ζ(2s)`). The honest
global claim is therefore the **two-channel factorization**:

```
D(s) = ζ(2s) · C(s) · F(s)
       scattering   cuspidal   unit
       {ρ/2}        {1/2+ir_odd}  nonvanishing
```

— i.e., every zero of `Z_C` is either a halved ζ-zero or an
odd-parity cuspidal resonance, with `F` globally nonvanishing.
Classically this is the Selberg-zeta shape: scattering
determinant × spectral product.

## What closes it

- A functional equation or trace formula for `Z_C` that makes
  `R` (resp. `F`) a completed unit — the det-FE's measured
  prefactor `log ρ ∼ 0.03·t²·(1/4−σ)` is the candidate form.
- Or contour-by-contour extension: winding-0 of `R` on a growing
  window converts finite certificates toward a proof-shaped
  bound (zeros of `R` would appear as winding defects — each new
  clean contour is evidence, not closure).
- The Chang–Mayer factorization `det(1∓L_s)·det(1∓L_{s+1}) = Z_±`
  is the classical scaffold — proving our instrument's `D` *is*
  the classical `det(1−L_s)` factor (not an analog) collapses
  T-F1 to a citation. That identification is itself a tooth:
  the instrument's `L_s` is Mayer's operator with Taylor-
  subtraction continuation; the identification claim is that the
  continuation agrees with the classical one.

## Refutation shapes

- A det-zero in `0 < Re s < 1/2` off the seat line and off the
  ζ-zeros — a single one makes `E`/`F` vanish and kills T-F1
  outright. (Instrument can hunt: widen the full-strip contour
  rung by rung; any winding defect of `R` is a counterexample.)
- `D` ≠ classical `det(1−L_s)`: if the Taylor-subtraction
  continuation diverges from Mayer's on any strip, the Chang–Mayer
  transfer fails at that strip and the tooth reverts to
  first-principles.
- Asymptotic failure: `|R|` unbounded or → 0 along `Re s = 1/4`
  (measured bounded `[0.22, 0.54]` over the window) would break
  the unit picture.

## Dependencies

- **THE-DISCRETENESS-THEOREM** (tooth 1): T-F1 says what the
  zeros *are*; T-D1 says why the mechanism *forces* them. T-F1
  transfers ζ-side facts to `Z_C`; T-D1 would close the
  cardinal-side clause independently. Both must stand for the
  full residual.
- The cuspidal component is measured (dips at `r = 13.78, 17.74,
  19.42`; HURWITZ-OPERATOR census) — `C(s)`'s existence is not
  in question; its *complete* factorization is.

## What a closed stone looks like

A theorem of the form: *zeros(`Z_C`) = {ρ/2} ∪ {1/2 + ir_odd}
globally* — equivalently `F` a nonvanishing entire unit in the
two-channel factorization. Strongest form: `Z_C` equals the
odd Selberg-zeta factor of `PSL(2,ℤ)` up to an explicit,
nonvanishing completion — making the instrument not an analog
but the object itself.

*Tier: registered question. In-window certificate banked (Z4);
every extension clause is open.*
