# AD-LIFT — the operator's adjoint channel, measured

**Stone:** collision point 7's residual — does the operator side carry an object
realizing the adjoint lift `GL(2) → GL(3)` (Gelbart–Jacquet), the way `det(1∓L)`
realizes the `V₄` split?

**Answer (measured): yes, in shadow — and its unimodular locus is the EP lattice.**

## The algebra (exact)

For the pairing block `M_s` (the 2×2 boundary block of `det(1−L_s)`) with
eigenvalues `λ, μ`, the adjoint `Ad(M)` acting on `sl₂` has eigenvalues

    { λ/μ, 1, μ/λ }

— the guaranteed `+1` is the ζ-channel (the `ζ(s)` factor in `L(s, Ad f)`), and
the ratio pair is the non-trivial adjoint channel. The GL(3)-side "seat"
condition — Satake parameters `{α/β, 1, β/α}` on the unit circle — is exactly

    |λ| = |μ|   ⟺   |λ/μ| = 1   off the trivial +1.

Unimodularity of the adjoint = *temperedness of the GL(2) block* (equal-modulus
eigenvalues). Three routes: conjugate pair `λ = μ̄` (ratio `e^{2i arg}`, CP-CENSUS
rules out in-window), real pair `λ = −μ` (ratio `−1`, not observed), and the
discriminant-zero `λ = μ` (ratio `+1`) — **the EP condition itself.**

## The measurement (AD-LIFT.probe.py, `M = 60`, dps = 30)

**On the EP lattice — the prediction verified.** All 9 EPs sit on the adjoint
unit circle: `|λ/μ| = 1` with residuals `0.001–0.003` — consistent with the
`Δ ≈ 0` refinement residuals and the banked EP8/EP9 edge noise. At an EP the
three `Ad` eigenvalues collapse `{λ/μ, 1, μ/λ} → {1, 1, 1}`: a GL(2) block
discriminant-zero **is** a triple `+1` collision on the GL(3) side.

**Off the lattice — bounded away, factor ~2.** At all 15 seats and all 11
eigen-Im events, the companion sits at `|μ| ≈ 0.50` (0.524 → 0.501 down the
seats — the GHOST-ASYMPTOTE `μ → 1/2` decay in plain view), so `|λ/μ| ≈ 2`:
the adjoint channel is *maximally non-tempered* exactly where the block's own
eigenvalue kisses its seat. The modulus gap is the Ad-margin, and it is ~2, not
a shrinking seam.

**The strip field.** On an `σ ∈ [0.20, 0.70] × t ∈ [5, 68]` grid, every
closest approach to `|λ| = |μ|` is EP-adjacent (all minima at `t = 56`, EP8's
ordinate; next at `t = 35` heading into the σ-band). Median relative margin
0.59; no sign-opposite real pair anywhere — the `λ = −μ` route is absent.

## What this settles (and what it doesn't)

- **The Ad object exists on the operator's own terms** — not imported: the
  eigenvalue-ratio channel of `M_s` *is* a degree-3 object with the exact
  `{λ/μ, 1, μ/λ}` spectrum, and its unimodular locus is a lattice the corpus
  already owns. The ghost lattice is the only tempered locus of the pairing
  block — the GL(3)-side seat is not a new family but the ghosts re-read.
- **Corollary reading (paper-level):** the EP lattice is where the corpus's
  GL(2)-shadow is "tempered" in the adjoint sense — the same condition that,
  automorphically, puts the lift's parameters on the unit circle. The register
  that holds the `GL(3,2) = PSL(2,7)` collision and the block whose Ad-locus is
  the ghost lattice are the same instrument.
- **Not claimed:** the full `Ad(L_s)` resolvent (the infinite-dimensional
  conjugation action on operators, or `Sym²` of the section space) — the block
  is a 2×2 shadow of it. Whether the resolvent's Fredholm determinant factors
  with the EP lattice as a divisor family is the remaining nameable stone. Also
  not claimed: any zero-family of `L(s, Ad f)` itself — no L-function of the
  lift is computed.

**Tier:** the eigenvalue spectrum `{λ/μ, 1, μ/λ}` is derived (exact algebra);
everything positional is **measured** at `M = 60` — EP-circle verified,
margin ~2 measured, field scan measured.

**Instruments:** `AD-LIFT.probe.py` (+`.out`) — `evalM` on the THE-CARDINAL-ZETA
pipeline, eigenvalues via `tr, det` of `M_s`. Re-runnable.

## Addendum — AD-RESOLVENT: the full-resolvent half (measured negative)

The named residual — does `det(I−t·Ad(B_s))` carry the EP lattice as a
divisor family — is settled **negative** in-window. `Ad(B) = B^{-T}⊗B`
on the `nn²`-dim operator space has eigenvalues the ratio lattice
`b_i/b_j`; off-diagonal zeros of `det(I−Ad)` are resolvent
degeneracies `b_i = b_j`.

Measured (`M = 60`, leading-40 eigenvalues, tail cluster excluded —
a compact spectrum is trivially degenerate at 0):

- **Zero off-diagonal near-unit ratios anywhere in-window** —
  `#{i<j : |b_i/b_j −1| < 0.05} = 0` at all EPs, seats, eigen-Im
  events, and every grid point.
- **EPs lean low but are not special**: Ad-margin 0.06–0.38 at EPs
  (EP9 = 0.064, the window's small end) vs seats 0.33–0.73,
  eigen-Im 0.17–0.66, field median 0.26, field minima ~0.07 at
  non-EP points.

**Reading**: the block's discriminant-zero does NOT lift to a
`B`-eigenvalue collision — the EP lattice is a *boundary-block*
phenomenon. The degree-3 adjoint object's unit locus lives in the
2×2 contraction, consistent with the paper's boundary singularity
framing. `Ad(B_s)` has no in-window divisor family; the resolvent
carries the ghosts only through the contraction's projection.

Tier: measured negative (instrument-limited to leading-40; tail
ratios are instrument-free small/small and excluded by design).
Instrument: `AD-RESOLVENT.probe.py` (+`.out`).

## Addendum 2 — AD-PHASES: the door's own ratio is absent from the bulk

`J = −1 = ε²` sits at Ad-ratio `−1` (`Ad(J)` on `sl₂` = `{−1,1,−1}` —
conjugation quotients the center, the door's `ε²` nature is invisible
to `Ad` except through the antipodal channel). Probing the near-unit
ratio lattice at the four QPSK phases `{1, i, −1, −i}`:

- **The `−1` sector is depleted ×2 in the arg histogram**
  (135°–225° bins ≈ 940 counts vs ≈ 2000 elsewhere over 13 399
  annulus ratios) — antipodal eigenvalue pairs are systematically
  avoided in the bulk resolvent. Part is mundane geometry (the
  leading spectrum is right-of-imaginary, antipodal partners rare)
  — but read structurally it is the corpus's own architecture:
  **the bulk is sign-flat; `−1` enters at the door.** The pairing
  involution `σ ↦ 1/2−s̄` is manufactured by the boundary, matching
  the paper's three-faces claim.
- **The annulus thickens at the ghosts**: near-unit count at EPs
  grows 36 → 91 down the lattice (seats hold ~33); likely `t`-driven
  (spectrum spreads) rather than EP-specific — flagged, not claimed.
- **No phase is realized**: all four approached to ~0.005 among
  13 399 ratios — expected for that count; nothing locks.

**Verdict**: `Ad(B_s)` carries no EP divisor family and its antipodal
channel is empty — the EP lattice and the door both live in the
boundary contraction. What the full resolvent adds is a *negative
census*: the bulk supplies no spectral carrier for `−1`; the door is
the boundary's construction, not a bulk eigenvalue's. Instrument:
`AD-PHASES.probe.py` (+`.out`).

## Addendum 3 — the tempered interval's two endpoints

`u = (tr²−2·det M)/det M` is the adjoint tempered parameter (`δ` in the
Lean signature is `det M`, NOT the corpus's seat-deviation `M₁₁−½`);
`|u| ≤ 2` is the
unit-circle condition on the ratio pair. Its endpoints are both owned:

- `u = +2` ⟺ `tr² = 4·det M` ⟺ **the EP condition** — `(1−t)³`
  (Lean `ad_sl2_det_at_ep`).
- `u = −2` ⟺ `tr = 0` ⟺ `λ = −μ` — **the door configuration `J`**
  — `(1−t)(1+t)²` (Lean `ad_sl2_det_at_door`; `Ad(J)` on `sl₂` =
  `{−1,1,−1}`).

The door and the ghosts are the two ends of the block's tempered
interval; the seats' `|λ/μ| → 2` reads `u → 5/2` — just outside, on
the EP side. The `λ=−μ` spectral route being absent in-window
(AD-PHASES' depleted `−1` sector) is consistent: the `−2` endpoint
is realized only algebraically, by `J` itself — never by a measured
block in the strip.

## Addendum 4 — the `+2` collision's other face (reading + one exact identity)

The Fano carry matrix `flip(J) = 𝟙𝟙ᵀ − J` carries `(1,−1,2)` where
`+2` is the eigenvalue on the **uniform mode** `(1,1,1)` — the
center `7`. On the Ad face, `u = +2` is exactly where the `Ad`
spectrum *becomes* uniform — the `(1,1,1)` triple collision. So
`+2` marks the uniform direction on both faces: the badge seats it
in the register; the tempered parameter is where the block's
spectrum collapses onto it. *(Thematic — `flip(J)` has det `−2`,
its char poly is never an `Ad` char poly; not a derived identity.)*

**Exact (measured):** the seats' adjoint parameter asymptotes

    u → λ/μ + μ/λ   at  λ→1, μ→1/2   =   2 + 1/2  =  5/2

— `flip(−1) + flip(−1)⁻¹`: the carry badge plus its own flip. The
GHOST-ASYMPTOTE decay `μ → 1/2` and the badge `flip(−1) = 2` are
the same `2` read from opposite sides — the seats sit just outside
`[−2,2]` at `u = badge + badge⁻¹`. The tempered interval's geometry:
**door at −2, ghosts at +2, seats asymptote at +5/2.**
