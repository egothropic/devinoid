# THE SHARED RING — the corpus's consolidated exact ring (and the defect it caught)

**Status: green — `node THE-SHARED-RING.probe.js` → 5/5.**

Second stone of `THE-QPU-OPTIMIZATION.build-plan.md` — infrastructure. Every
probe has been inlining its own copy of the exact ring (five on disk). This
extracts it once as `voltage-ring.js` — **the sealed copies stay sealed**
(build discipline); new probes import.

## The organ

`voltage-ring.js`: real layer `{a,b,e} = (a+b√2)·2^{−e/2}` · complex layer
`{re,im}` (ℚ(ζ₈)) with the ζ₈ table, `conj`/`inner` · register ops (`basis`,
`ghadamard`, `cphase`, `swap2`, `cnot`, `xpauli`, `zpauli`, `cphaseI`, `sgate`),
n inferred from vector length.

## ⚠ The latent defect the extraction caught

The inlined `lift` — identical in all five copies — carries a bug for **odd
exponent gaps d ≥ 3**: after the doubling loop, `b = x.a` assigns the *stale
original* `a` instead of the already-doubled one, corrupting the lifted element
by 2^{(d−1)/2}. It never fired in the sealed probes (their exponent gaps stayed
≤ 2 — the exact checks would have gone red), so **the sealed results stand;
this is a record, not a rewrite.** The organ ships the corrected lift
(`nb = a` — the lifted `a`). Exactly why consolidation was the second stone.

## ⚠ ADDENDUM — the second defect (caught by THE-SEMICLASSICAL-BYPASS)

`norm2 = (a²+2b²)·2^{−e}` is a positive-definite **zero-test**, not a Born
measure: the true square `(a+b√2)² = a²+2b² + 2ab√2` carries a cross-term that
mixed elements (a,b both nonzero — e.g., Hadamard outputs on phased states)
expose. No sealed quantitative claim is affected (all used pure-sector
amplitudes, deterministic marginals, or separate correct arithmetic), but the
organ now ships `born2(z) = val(z·z̄)` as the honest Born measure; `norm2` is
documented as zero-test only. Two latent defects in the inlined ring, both
caught by consolidation, both documented — sealed copies untouched.

## What was measured

- **R1** ζ₈ identities: ζ² = i, ζ⁴ = −1, ζ⁸ = 1 — exact ring identities.
- **R2** real-ring laws: (√2)² = 2; lift-add across exponents; negation — exact.
- **R3** gate parity, **strengthened**: the organ's QFT gate circuit (H +
  controlled-i + controlled-ζ + swap) = the direct DFT on **all 8 basis states,
  amplitude-exact** — the sealed SL3 compared norms only; the organ verifies
  the full claim. (The sealed circuit was correct; its check was weak.)
- **R4** Grover parity: one oracle + one diffuse on 16 cells lands sin²(3θ) =
  121/256 exactly — the fanobit curve's own value through the shared organ.
- **R5** custody + verdict — the organ's work digests and settles.

## Downstream

Every subsequent stone imports `voltage-ring.js`. THE SEMICLASSICAL BYPASS is
next (plan stone 3) — Griffiths–Niu adaptivity metered against the ζ₁₆ wall,
on this ring + the seated scheduler.
