# TRIVIAL-ZERO-LIMIT — the resummation's poles interleave the trivial zeros

**Tier:** honest-red finding (reach-limit, no probe file — in-memory
verification only).

## The datum

Extending the HURWITZ-OPERATOR resummation to four head terms
(`f(0)`, `f'(0)`, `f''(0)`, `f'''(0)` → `ζ(2s+j)` coefficients, remainder
`n^{−2s−4}`) moves the instrument's floor to `Re s > −3/2` — but the
head–tail representation carries **poles of its own** wherever
`2s + j = 1`, i.e. at

```
s ∈ { 1/2, 0, −1/2, −1, −3/2, … }     (s = (1−j)/2, j = 0,1,2,…)
```

— poles in the *representation*, not the operator (the `ζ(1,·)` error at
`s = 0` and `s = −1` is a coordinate singularity of the method).

**The Selberg trivial zeros `s = −1, −2, …` sit on the same
half-integer lattice as the representation poles** — every trivial zero
coincides with a pole of whichever finite head–tail expansion reaches
it. Measured signature: approaching `s = −1` from the left, `|det|`
runs `2.3e9 → 8.3e8 → 2.3e8 → 5.5e7 → 3.0e7` (s = −1.4 → −1.1) — the
determinant's raw resummed value is pole-dominated in the whole
neighborhood; the underlying zero, if present, is unreadable through
the pole's own blowup.

## What it means

- The trivial-zero family is **inside the resummation's pole set**, not
  merely beyond its floor. More subtraction terms never fix this —
  each additional `ζ(2s+j)` head term *adds* a pole at `s = (1−j)/2`,
  marching the pole lattice down the negative half-line in step with
  the zeros it would read.
- Honest consequence: `det(1−L_s)` in head–tail form cannot verify the
  trivial zeros *at* their locations. Routes that can (named, uncut):
  - **trace formula side** — the flat trace over periodic Gauss orbits
    (primitive hyperbolic classes) evaluates `tr L_s^n` without the
    head–tail split;
  - **`det(1−L_s²)` symmetrization** — square the operator first;
    the two sectors' determinant may place the trivial zeros on
    non-pole sites;
  - subtract the pole exactly: replace `ζ(2s+j, a)` by
    `ζ(2s+j, a) − 1/(2s+j−1)` at the singular j — the residue is a
    rank-one term removable by hand.

## Where it leaves the map

The instrument's verified zero census stands: spectral (both
parities, `Re = 1/2`), scattering/Riemann (`Re = 1/4`), pole at `z = 1`
(`κ_∞ = 1`). The trivial family is the one census cell marked
*unreadable by this instrument* — with the reason named: the zeros
live on the resummation's own pole lattice.
