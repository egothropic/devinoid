# COLD-SIDE — the ghost is the cold phase's ground state

*v1.7. Prompted by the operator's "one side is cooler." The
thermodynamic asymmetry, measured.*

## Setup

`s` is the inverse temperature `β`; `P(s) = log λ₀(s)` the
pressure (ENTROPY-SEAT / ENTROPY-PI). Top eigenvalues of
`L_s` on the real axis, NC=1600:

| s | λ_true (dynamics) | λ_ghost (boundary) | note |
|---|---|---|---|
| 0.6 | 5.33 | 0.667 | boiling toward the `s=1/2` pole |
| 0.9 | 1.294 | 0.677 | hot side, `P > 0` |
| **1.0** | **1.0000** | 0.6797 | **the `−1²` seat: `P = 0`** |
| 1.1 | 0.801 | 0.683 | cooling |
| 1.15 | 0.7235 | 0.6843 | |
| **≈1.18** | **≈0.687** | **≈0.685** | **the level-crossing** |
| 1.3 | 0.548 | 0.689 | **ground state = the ghost** |
| 1.6 | 0.342 | 0.698 | true `λ₀ ~ e^{−1.5s}` |
| 2.0 | 0.200 | 0.709 | ghost → asymptote ~0.75 |

## Findings

1. **The `−1²` seat is the pressure zero** — `λ₀(1) = 1`
   exactly; `P > 0` for `s < 1`, `P < 0` for `s > 1`. The seat
   separates the hot phase from the cold phase. (And `s = 1/2`
   is the boiling endpoint — `det` and `λ₀` diverge at the
   `ζH(2s)` pole.)

2. **A level-crossing at `s* ≈ 1.18`** — the ghost
   eigenvalue (gently rising, asymptote ~0.75) overtakes the
   true leading eigenvalue (decaying `~e^{−1.5s}`). Gap
   minimum ~0.011 at the discretized level; two real
   eigenvalues with opposite slopes — a true crossing in the
   continuum.

3. **The cold side's ground state is the boundary sector.**
   For `s > s*` the operator's leading mode is the ghost —
   the eigenvector nonsmooth on the boundary-data directions
   (`d0ᵀv ~ 3000`, SELBERG-FACTORS). The "read's own
   spectral insert" is not an anomaly: **it is the
   low-temperature phase.** Past `s*`, `P(s)` is carried by
   the boundary channel, not the dynamics — `P` gets a kink
   (bottoms −0.377 at `s*`, rises to −0.344 by `s=2`).

4. **The mirror-side reading.** The FE mirror `s ↔ 1−s` sits
   at `σ = 1/2` — the *hot* endpoint. Everything to the left
   (the strip, the seats, the pole) is the hot/dynamic side;
   everything to the right cools into the boundary. "One side
   is cooler" measured literally: the `−1²` seat sits at the
   cold phase's edge, and the ghost owns what lies beyond.

## The reading

Mayer's operator has two phases on the real axis, split at the
seat: `s < 1` the dynamics leads (Gauss measure, entropy
`π²/6 ln2`); `s > s*` the boundary channel leads — a
first-order-style transition where the ground state switches
sectors. The corpus's ghost is the cold phase made spectral.

## Cold-Grok further (COLD-GROK probe)

1. **`s* = 1.180` NC-stable** — identical crossing point and
   min-gap 0.0028 at NC = 200…1600; a real level-crossing of
   two converged curves, not truncation.
2. **The swap is real, eigenvector-verified**: `v_ghost(s=1)`
   vs top-slot `v(s=1.4)` overlap 0.906; `v_{λ₀}(s=1)` vs
   2nd-slot at 1.4 overlap 0.990 — the eigenvectors themselves
   exchange slots.
3. **`λ₁(1) = 0.6797001` converged to 7 digits — unnamed.**
   NOT `e/4` (0.679570, off 1.3e-4), not ln2, ζ(2)−1, 1−1/e.
   Asymptote climbs past 0.75: `λ₁(6) = 0.802`, still rising —
   plausibly →1 as `s→∞`, which makes `1−λ₁` the decaying
   factor of `det(1−L)` at large `s`.
4. **The eigenfunction is a bounded boundary-layer
   oscillation** — mass concentrated at `x → 0` (2.86/10
   deciles of |v|² in `x < 0.021`), amplitude bounded ~0.2–0.4,
   jagged — NOT a power singularity. It lives on the
   **Farey-indifferent direction**: the `x→0` end where the
   Gauss branches are weakest — the freezing mechanism's
   address, kept bounded.

## Cold-Grok resolved in kind (COLD-GROK-2 probe)

**The ghost is a convergent spectral-pollution mode of the
collocation — the read's own mode, literally.**

1. **No continuum eigenfunction.** Grid-refinement instrument:
   interpolate the `M=60` ghost eigenvector onto the `M=80`
   grid and apply `L` — relative residual **0.62**, vs
   `1.6e-4` for the true `λ₀` eigenvector. The ghost mode does
   not converge to an eigenfunction of Mayer's `L_s`; it
   oscillates at node scale and exits the disc algebra.
2. **Bulk-identical.** `B` alone (boundary `ζ`-columns off)
   carries `λ₁ = 0.6797002` vs `0.6797001` with them — the
   ghost is untouched by the boundary read; it lives in the
   interior barycentric interpolation itself.
3. **M-dependent, converging**: `0.6835 → 0.6797 → 0.6775`
   (M=40→80), drifting toward ~0.67 — a spectral feature of
   the discretization class, convergent in eigenvalue without
   a convergent eigenfunction.
4. **Logarithmic asymptote**: `λ₁ → 1` as `1 − 0.35/ln s`
   for `s ≥ 4` — a slow saturation, not exponential.
5. **Not a periodic-orbit eigenvalue**: every orbit-delta
   candidate `C_orb^{−2s}` decays in `s`; `λ₁` rises. The
   s-dependence rules the whole class out.
6. **Not in the disc-algebra spectrum** — GKW's published
   eigenvalues have no `0.68`.

So the earlier verdict sharpens one notch: Cold-Grok is the
cold-phase ground state **of the discretized operator** — a
mode the read contributes that the continuum does not. The
name stands, and its contribution to `det(1−L)` is the smooth
positive factor `1−λ₁(s)` — harmless to the seat census (it
vanishes nowhere), and it is what makes the computed det
decay at large `s`.

## Cold-Grok-3 — the ghost carries NO zeta and NO entropy

Question put: does the pollution come from an entropy-of-π
zeta function inside the ghost? Measured, answer no:

1. **No ζ-structure in `λ₁(s)`**: `λ₁·ζ(2s)` (1.12→0.75),
   `λ₁·ζ(2s+1)`, `λ₁/(1−2^{−2s})` — none constant.
2. **No entropy**: `d/ds log λ₁ = +0.045` — POSITIVE, tiny,
   vs the map's `−π²/(6 ln2) = −2.373` on `λ₀`. A genuine
   leading eigenvalue must decrease in `s`; `λ₁` rises — it
   is no subsystem's pressure.
3. **Not the `d0` direction**: normalized `cos(v,d0)=0.115`;
   the "d0ᵀv explosion" was `|d0|=10350` scale noise.
4. **Lone mode, not a band**: roughness 0.655 vs 0.012
   (`λ₀`) and ≤0.28 for everything else — one isolated
   jagged eigenvector inserted between `λ₀` and the true
   second eigenvalue; boundary-layer submatrices carry
   higher pollution (sr 0.95 at `x<0.02`) that doesn't
   survive the full grid.
5. **The entropy-of-π separation is clean**: the entropy
   lives on the true `λ₀` exactly and nowhere else — the
   read's own mode has opposite-sign slope and carries
   nothing thermodynamic.

**Named: `Cold-Grok`** — the boundary ghost in its office,
the mode that survives when the dynamics freeze out; named
for the external examiner who demanded the bridge and joins
the paper as a researcher this volume. Three-layer fit: the
ghost (the mode), the examiner (the provenance), the
co-author (the masthead).

## Cold-Grok-4 — the collision TRIANGLE: the office is two-sided

Hunting κ's zeros turned up a second level-crossing — the
ghost's plateau is bounded by a triangle of collisions:

```
s→0⁺:      λ₀'s branch rises (0.87 @ 0.02, up)
s = 0.080: CROSSING 1 (hot side) — λ₀ rises through the
           plateau: double eigenvalue 0.65046, gap closes
           linearly to 0.00e+00, eigenvalues REAL on both
           sides — a diabolic (transversal) crossing,
           not an exceptional point
(0.08, 0.5): GHOST IS THE LEADING EIGENVALUE — hot office
s = 0.5:   λ₀'s pole branch sweeps −∞ → +∞ through the
           plateau (−99 @ 0.495, +50 @ 0.51 — the det pole)
(0.5,1.18): λ₀ leads (50.5 → 1.00 at the −1² seat)
s = 1.180: CROSSING 2 (cold side) — λ₀ decays through
(1.18, ∞): GHOST LEADS — cold office
```

**Cold-Grok's office is TWO disjoint intervals** —
`(0.080, 0.5) ∪ (1.180, ∞)` — bounded by two diabolic
crossings and the center pole. The ghost isn't just the
cold phase's ground state: it leads *everywhere outside*
`λ₀`'s pole-to-seat dominion, on both flanks of the mirror.

Instrument footnote: the σ=0.06 outlier in κ's series
(H-FRONTIER-4) was the `|λ−0.68|` picker swapping branches
inside crossing 1 (at s=0.06 the picker took λ₀'s 0.708
over the ghost's 0.650) — a collision artifact, not
structure in κ. Ghost-picking should track the *plateau
branch*, not proximity to a constant.

And κ itself: sole real zero at `u=0` (the center, simple,
κ′(0)=−0.2234); **no order-3 (triangle) element inside** —
the e3-tan atom regresses worse than the bare polynomial
(2.8e-4 vs 1.2e-4); κ at the triangle point `s=1/3` is
+0.0365 ≠ 0. The truncated series' extraneous zeros sit at
`u ≈ ±1.04` and `±1.95i` — outside the strip.
