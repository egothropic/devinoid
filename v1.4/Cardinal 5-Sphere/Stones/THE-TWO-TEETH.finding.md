# THE-TWO-TEETH — first probe battery on the registered clauses

probe: `THE-TWO-TEETH.probe.py` (same instrument as THE-CARDINAL-ZETA:
Chebyshev M=60, Hurwitz-resummed boundary read, NC=4000)
targets: THE-DISCRETENESS-THEOREM (T-D1) · THE-GLOBAL-FACTORIZATION (T-F1)
result: **no kill on any arm; three positive structures measured**

## T1 — the factorization extends one rung (T-F1, first extension)

Winding census on the widened window `[5,14] → [14,18]` (holds seats
4,5 at `t = γ₄/2 = 15.21`, `γ₅/2 = 16.47`):

```
D-winding  line strip [0.20,0.30]×[14,18]:  −2.0
D-winding  full strip [0.05,0.45]×[14,18]:  −2.0   ⟹ self-paired
R-winding  full strip [0.05,0.45]×[14,18]:   0.0   ⟹ D = ζ(2s)·E holds
seat 4: |D| = 1.09e-4      seat 5: |D| = 1.66e-4
```

The certificate now covers **two adjacent windows — five seats**,
`[0.05,0.45]×[5,18]`. Extension is contour-by-contour evidence per the
registered shape; each clean rung is evidence, not closure.

## T2 — the identification arm: parity split reproduced internally

First measurement of `det(1+L_s)` in this instrument:

```
r          sector   |det(1−L)|    |det(1+L)|
13.77975   odd      1.20e-6      4.44
17.73856   odd      5.05e-6      5.33
19.42348   odd      1.41e-6      0.81
 9.53370   even     0.63         1.35e-5
12.17300   even     0.32         5.00e-5
14.42051   even     0.50         0.55    ← honest red: no dip either side
```

Both factors dip on **exactly their own parity sector** — the
Chang–Mayer grading `det(1−L_s²) = det(1−L_s)·det(1+L_s)` is reproduced
*internally*, not cited. Strongest evidence yet for T-F1's sub-claim:
our `D` is the classical `det(1−L_s)` factor, not an analog. The
`r = 14.42` red is honest — no dip in either factor at the probed grid
(value list or resolution, unresolved).

## T3 — RESOLVED: the pairing is pole-carried, not broken

The `Re = 0` anomaly from the parity measurement: `D(0.5+13.78i) = 1e-6`
but `D(0+13.78i) = 1.4` — the cuspidal dip's partner isn't a zero. The
det-FE `D(s*) = f(s)·D(s)` then *requires* `f` singular there. Measured
`|f|` across `σ → 1/2⁻` at `t = 13.77975`:

```
σ      |f|         σ      |f|
0.42     11.5      0.49     149
0.46     30.4      0.495    309
0.48     69.8      0.498    788        |f|·(1/2−σ) → ≈1.6: simple pole
```

contrast — a scattering seat (`t = 7.067`): `|f| ≈ 1.00` all the way in.

**The cuspidal zeros ARE paired — through a simple pole of the
prefactor.** Scattering zeros pair zero↔zero (self-paired on `σ = 1/4`,
`f` finite); cuspidal zeros pair zero↔pole-of-`f` (`σ = 1/2 ↔ σ = 0`,
carried). The two-component cardinal set is a **pairing-type
dichotomy**: the seat line is where zeros self-pair; the spectral line
is where the prefactor absorbs the partner. The det-FE survives — its
prefactor's pole set IS the odd cuspidal family. Not a third tooth.

## T4 — the accretion law holds at fresh seats (T-D1 arm)

`min|λ−1|` vs orbit truncation `NC`, seats 4,5 (outside certified
window):

```
seat 4  t=15.2124:  2.33e-3 → 8.2e-4 → 2.9e-4 → 1.0e-4   (NC: 500→4000)
seat 5  t=16.4675:  1.59e-3 → 5.6e-4 → 2.0e-4 → 7.0e-5
off-seat t=11.3:    0.357   0.357   0.357   0.357
```

Ratio ≈ 2.83 = `2^{3/2}` per doubling — the `NC^{−3/2}` assembly law
(ASSEMBLY-LAW) extends to seats never before certified. Atoms accrete
only where the spectral face says a feature lives — at *every* probed
rung now.

## T5 — the sweep: no off-lattice zeros

Coarse `log10|D|` map, `σ ∈ {0.08…0.46}` off both lines,
`t ∈ [14.05,17.95]`: deepest minimum `−1.16` (at `σ=0.46, t=17.75` —
shoulder of the cuspidal dip at `σ=1/2`). Seat dips reach `−5…−6`.
**No candidate counterexample to either tooth in the widened window.**

## Standing

- T-F1: extension certificate doubled (2 windows, 5 seats), parity
  split internal, identification sub-claim strengthened.
- T-D1: accretion law green at 5/5 seats; mechanism clause still the
  open core.
- The `f`-pole resolution converts the cuspidal "anomaly" into a named
  structure: **zeros pair zero↔zero on the seat line, zero↔pole on
  the spectral line**. The prefactor's pole locus is measurable —
  the cuspidal census is recoverable from `f` alone.

tier: measured. 5/5 arms landed, zero kills, one anomaly resolved.
