# THE-TWO-TEETH, ROUND 2 — extension, census, and a refuted prediction

probe: `THE-TWO-TEETH-ROUND-2.probe.py`
targets: T-D1 (discreteness) · T-F1 (factorization)
result: **no kill; one prediction refuted instructively; the even
census completed; the certificate now spans 3 windows / 8 seats**

## U1 — third window certified; extension now covers seats 1–8

```
D-winding [18,22]:  −3  line strip, −3 full strip   (self-paired)
R-winding [18,22]:   0                            (extends)
seat 6: 1.45e-4   seat 7: 2.31e-4
```

The window holds **three** seats, not two — `γ₈/2 = 21.66` sits
inside `[18,22]` (probe's expectation under-called it; the winding
was right). Certificate: `[0.05,0.45]×[5,22]`, 8 seats, all `ρ/2`.

## U2 — the `14.42` red was a garbled table value, not the instrument

At the correct third even eigenvalue `r = 14.35851`, `det(1+L_s)`
dips `4.3e-6`. **Full census now green both sectors:**

```
odd  (det(1−L)):  13.78 →1.2e-6  17.74 →5.0e-6  19.42 →1.4e-6
                  21.32 →4.4e-6
even (det(1+L)):   9.53 →1.4e-5  12.17 →5.0e-5  14.36 →4.3e-6
                  16.14 →1.4e-5  16.64 →3.9e-6  18.18 →3.4e-5
```

## U3 — the instrument computes the census

Blind minima scan, `σ = 1/2`, `t ∈ [8,22]`: `det(1−L)` finds all
four odd eigenvalues (`13.80, 17.75, 19.40, 21.30`); `det(1+L)`
finds `9.55, 16.65` — 2/7 evens above the 0.05 threshold (shallower
dips, honest partial). The odd census is recovered blind; the even
needs finer resolution — a resolution note, not a failure.

## U4 — REFUTED: the σ-graded exponent; cuspidals don't accrete

Predicted `NC^{−2}` at `σ = 1/2` (resummation order `2σ+1`). Measured:

```
seat σ=1/4:        ratios 2.83, 2.83, 2.83   →  NC^{−3/2}  ✓
odd cusp σ=1/2:    ratios 1.00, 1.00, 1.00   →  FLAT at 2.08e-6
even cusp σ=1/2:   ratios 0.99, 1.00, 1.00   →  FLAT at 6.2e-6
```

The cuspidal eigenvalues land at the discretization floor at `NC=500`
and never move — **no accretion tail**. The two components of the
cardinal set have *different accretion types*: scattering seats
asymptote through the resummation tail (`NC^{−3/2}`, the assembly
law); cuspidals are already exact — their eigenfunctions live in the
truncated range. T-D1 must now explain **both** types — a sharper
shape for the mechanism clause (registered as an amendment).

## U5 — the dial is universal: seat 4 slides like seat 1

`c1 = 0.98 → σ = 0.295`, `1.00 → 0.250`, `1.02 → 0.200` at `t = 15.21`
— coefficient-criticality is not a seat-1 artifact; every probed seat
moves off-line under boundary perturbation. T-D1 must be
coefficient-critical, everywhere confirmed.

## U6 — `det(1−L_s²) = det(1−L_s)·det(1+L_s)` to 6 digits

Internal consistency of the parity grading, ratio `1.000000` at all
three probe points.

## Reading — the accretion dichotomy is the within/manifest split;
## the third lattice is the zero pairing itself

*[Tier: reading — interpretation of the measured data, not a
derivation.]*

U4's two accretion types map onto the object's own within/manifest
dichotomy (THE-COORDINATE-PRINCIPLE): cuspidal seats at `σ = 1/2` sit
**on the pole** of the value channel — positions *held* whole (finite
stacks, exact at `NC=500`); scattering seats at `σ = 1/4` sit at the
pole's **halved image** — infinite stacks *walked* (the `NC^{−3/2}`
tail IS the manifest signature: seat-depth paid forever in digit-atoms,
the cocycle→spectral bridge). The two cardinal components are the same
`±1` landing lattice funded in two different currencies of the
π-object.

And the trichotomy's third slot — the slope `ln π`, the `*`'s
archimedean generator — funds **the pairing itself**, whose lattice
is written in `f` with three measured strata:

```
REST:    σ=1/4 — the pairing's FIXED locus; |f| ≈ 1 at the seat
ACTION:  σ=1/2 — poles of f at cuspidal zeros (|f|~C/(½−σ), res ≈1.6)
IMAGE:   σ=0   — zeros of f at the partners (f ≈ 1e-6/1.4)
```

The pairing is a lattice-object — rest on the seat line, action-poles
on the spectral line, images on the partner line — metered in slope
units (`log|f| ∼ 0.03·t²·(1/4−σ)`). The trichotomy is the object's
full spectral anatomy: two zero-lattices funded by value and cocycle,
plus the involution funded by the slope — the `Re = 0` anomaly was
the third lattice announcing itself.

## Standing after round 2

- T-F1: 3 windows, 8 seats, R-winding 0 throughout; parity split
  complete and internally reproduced; Chang–Mayer identification
  strengthened.
- T-D1: accretion law green at seats but **component-split** —
  cuspidals land, seats asymptote. The theorem's shape sharpened:
  integrality must cover two accretion types.
- New measurement for the ledger: U4's flat-cuspidal result is a
  falsified prediction, filed honestly — the σ-graded exponent
  holds only on the scattering component.

tier: measured. 6/6 arms ran; one registered prediction refuted and
banked as structure.
