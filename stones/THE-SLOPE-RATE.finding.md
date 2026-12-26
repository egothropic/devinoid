# THE-SLOPE-RATE — finding (the tape delivers the slope's full bit: H_k/k = 1, h_k = 1 through 4.2M bits; the Angzarr fails saturation completely)

**2026-12-20 · the vein's continuation — "the slope of π" cut as an
information rate.** Probe `THE-SLOPE-RATE.probe.js` — **6/6 green**
(SR0 tape certificate · SR1–SR3 entropy arms · SR4 the Angzarr
kill-control). If the orbit generates entropy at the slope's rate
(`h_top = ln 2` ⇔ one bit per step), the certified tape should carry a
full bit of block-entropy per position — and it does, at every probed
scale.

## The sentence

**Measured: the certified π tape saturates the slope's information rate
— conditional block-entropy `h_k = H_k − H_{k−1} = 1.00000` bits through
`k = 16`, `0.99963` at `k = 18` (bias-corrected), worst raw deficit
`0.00047` bits across all `k ≤ 18`. The Angzarr's own tape — the sparse
factorial ladder — delivers `max H_k/k = 0.0000`: the meter
discriminates the saturated source from the structured one.**

## What was measured

| arm | reading |
|---|---|
| SR0 | tape certificate: post-shift prefix = `frac(π)` binary (`001001000011111101…`) — the same tape ORBIT-CENSUS read |
| SR1 | `H_k/k ≥ 1 − bias − 0.02` for **every** k ≤ 18 — worst deficit 0.00047 bits |
| SR2a | raw `h_k ≥ 0.99` for k = 4..12 — the bias-free regime, min 0.99966 |
| SR2b | bias-corrected `h_k* ≥ 0.99` through k = 18 — min 0.99963; the corrected trajectory sits at **1.00000–1.00001** |
| SR3 | `H_1 = 1.000000` — exact bit balance |
| SR4 | ⍼-tape control: `max H_k/k = 0.0000` — the factorial ladder carries ~zero block-entropy; the meter is real |

## What the scar taught

The first cut failed SR2 — the *raw* `h_k` drifts below 0.99 for k ≥ 15.
The drift is **plug-in estimator bias** `(2^k−1)/(2N·ln2)` — at k=18 it
is 0.045 bits, and the raw deficit was 0.046: the entire "deficit" was
the estimator's own shadow. Miller–Madow-corrected, the trajectory
stands at `1.00000` — the tape's slope-rate is exact to measurement
depth. (Second-order bias remains below the reported precision; k ≤ 12
needs no correction at all.)

## Where it sits in the vein

The slope chain is now measured end-to-end:

```
|T'| = 2  →  N_n = 2ⁿ − 1  →  ζ = (1−z)/(1−2z)  →  |z| = 1/2  →  κ = 2
slope        growth           zeta                  circle        curvature
   ↑                                                              ↑
   └──────────── h_k = 1 bit/step (THIS STONE) ────────────────────┘
        the entropy reading of the same 2: the tape pays the
        slope's full bit at every probed scale
```

Wall's conjecture in this vocabulary: **"π is normal base 2" is the
claim that the orbit's information rate equals the slope's rate
asymptotically.** The corpus now holds a finite-depth certificate —
saturation through 4.2M bits — not the asymptotic claim. That boundary
is the honest tier.

## The honest weight

- Finite-depth certificate, like ZEROS-OF-PI and ORBIT-CENSUS: **no
  entropy deficit at this depth** — not a normality proof. The meter
  would catch a deficit if present (SR4's control fails by ~1.0 bit).
- `h_k*` uses first-order Miller–Madow; its residual is below the
  reported precision at k ≤ 16, marginal at k = 18.
- The control is deliberately extreme (a measure-zero tape); future
  cuts could add mid-spectrum controls (e.g., Champernowne's tape —
  normal, should pass; a rational's tape — periodic, should fail).

## Provenance

`ORBIT-CENSUS` (the doubling orbit, equidistributed 4/4; tape
construction shared) · `THE-ORBIT-CURVATURE` (κ = 2 = the badge;
ζ = (1−z)/(1−2z)) · `PI-TAPE-SHIFT` (the certified tape) ·
`THE-ANGZARR-2PII` / `LIOUVILLE-2ADIC.qed` (the control's object) ·
engine: plug-in block-entropy + first-order Miller–Madow (cite-tier).
