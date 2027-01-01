# DENSE-LADDER — the α-dips were aliasing; NUM's tail is an interference pattern

**Tier: measured. Date: 2027-01-01. Probe: `DENSE-LADDER.probe.py` +
raw-envelope inspection.**

## What the dense ladder (29 rungs, ΔN=50) actually showed

| k | t_k | α (fit) | ω | ω/2t |
|---|------|------|-------|-------|
| 0 | 7.07 | 2.02 | −13.77 | **−0.97 ✓** |
| 12 | 29.7 | 2.07 | +5.22 (unwrap fail) | — |
| 18 | 37.9 | 2.13 | +5.83 (unwrap fail) | — |

- **ω ≈ −2t confirmed unaliased** at seat 0 (−13.77 vs −14.13) — the
  WEAVE-FIT phase law holds on the fine ladder.
- α fits to ~2.0–2.1 at ALL seats — including seat 0 — so the
  CK-GROWTH high-seat α-dips were NOT a genuinely slower tail; they
  were sparse-ladder aliasing. **But** the dense fit's α≈2 is itself
  a blend, not a power law:

## The real structure: NUM's tail beats

Raw `|NUM_k(N)|` at seat 0 (N=200→1600):
`7.3e-4 → 3.9e-4 → 2.3e-4 → 1.3e-4 → 1.2e-4 → 3.6e-5 → 7.3e-5 →
5.7e-5 → 3.0e-8`

The magnitude **oscillates** (dip near N≈1000, partial recovery at
1200) — impossible for a single-term spiral `|C·N^{−3/2}·e^{iφ(N)}|`
whose modulus is monotone. Reading: ≥2 tail terms with near-equal
phase velocities — the primary `e^{−2it·ln N}` family plus a second
near-degenerate phase family (the `m_k` mismatch tail, or the
`O(n^{−2σ−3})` QED correction, are the named candidates). The beat
period is longer than the weave's — relative-phase drift slow.

Also corrected: the N=1600 endpoint is **self-referenced to ~0**
(z∞ is Newton-refined at NC=1600 ⟹ g_{1600}(z∞)=0 by construction)
— it silently dragged earlier fits' slopes down at the top end.

## Status of the uniformity ledger

- α-dips: **resolved** (aliasing + endpoint artifact)
- The clean measure remains the seat DRIFT `|δs_k|` ~ N^{−3/2}
  (SEAT-DRIFT), with NUM's tail now known to be a 2-term interference
  `~N^{−3/2}` envelope — amplitude C_k is beat-modulated, hence the
  seat-to-seat scatter in earlier fits.
- The ∀-discharge is unaffected: all components → 0 faster than
  N^{−1}; the uniform statement `|δ_k| ≤ C·t_k·N^{−3/2}` stays the
  operative form — now read as an ENVELOPE bound over the beat.

**New named structure**: the NUM tail's second phase family —
its identity (mismatch-tail vs QED-correction vs EM-resummation
error) is the next separable question.
