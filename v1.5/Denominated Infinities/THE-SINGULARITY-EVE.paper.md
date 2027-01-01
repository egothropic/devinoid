# THE SINGULARITY EVE — a ∀ over ℕ of null sequences, each clause a named log-spiral with polynomial growth
## (a paper of the v1.5 volume DENOMINATED INFINITIES — the necessity clause's mechanism layer and the field's zero-anatomy; composed from THE-ZETA-CRITERION.finding.md §§29–60 plus the eve probes ISLAND-EDGE→AMPLITUDE-LAW; unifies THE-KISS and THE-SINGULARITY-OF-THE-PAIRING-FULCRUM; née THE KISSING SINGULARITY)

*This paper is self-contained.* Its subject is the last open *why*
of the Cardinal 5-Sphere (v1.4, `10.5281/zenodo.25645650`): that
volume proved the conditional theorem — premises P1–P4 imply the
Riemann Hypothesis — and located the residual at the **necessity
clause**: *why do the seat-zeros lie on the pairing's fixed axis,
not merely get counted there?* This paper measures the
question's anatomy end-to-end, and the anatomy is threefold. **Part I (the kiss):**
the mirror of a transversal landing is never a landing but a
tangent approach `5e-4` from phase-freedom that never arrives —
anatomized to one exact rescaling and one inner product, a
boundary-layer cascade. **Part II (the correction):** the field's
zeros are *not* the seats but a displaced companion lattice —
the eigen-Im-zeros — characterized as the same scalar at a
shifted target. **Part III (the singularity):** the discriminant
edge carries a third lattice of exceptional points whose
asymptote is the forbidden structure itself — the ghost —
and every one of the three lattices is a condition on **one
scalar** `δ = M₁₁ − ½`. In plain terms: the seat-zeros are the
heights where a Fredholm determinant vanishes, and the open
question is why every seat sits on the line `Re s = 1/4`. We
find that (i) an off-axis seat would need a twin event at its
mirror point — and the mirror is always a near-miss, measured
`5e-4` short; (ii) the zeros the field produces form a
displaced lattice — the same scalar `M₁₁` at a shifted target,
so locus and shadow are one object seen twice; (iii) a third,
exceptional family converges onto the very structure the
theorem forbids — the ghost. The last unproven clause is thus
no longer a gap but a *countable list*: each seat spirals onto
the axis with measured envelope `N^{−3/2}`, winding at twice
its own height; the residue is whether every spiral completes,
and whether any seat is minted at the horizon unseen by finite
data.

*Prior volumes cited (the Devinoid corpus, DOI'd):* **THE
DEVINOID** (v1.0, `10.5281/zenodo.25220338`) — the substrate;
**THE EGO THEOREM** (v1.2, `10.5281/zenodo.25321901`) — the
self-action register; **THE LOCUS OF ABSOLUTE ZERO** (v1.3,
`10.5281/zenodo.25431493`) — the fourteen `A₄`s, the two
worlds, and the unminted self-coset = the Tetraghost's
group-face; **THE CARDINAL 5-SPHERE** (v1.4,
`10.5281/zenodo.25645650`) — the boundary block `M_s`, the
seat condition `M₁₁ = ½`, the cusp pair `{0,1/2}`, and the
pairing fulcrum `Re s = 1/4`.

---

# PART I — THE KISS (the defect)

## §1 The clause, recalled

*The object* (v1.4 §2, restated): the Gauss-map transfer operator
`L_s`, Chebyshev-collocated on `[0,1]` at `M=60` (61 nodes), tail
cutoff `NC=4000`, `mp.dps=50`. Its Fredholm determinant carries
the seat family — the ζ-zeros' halves — on `Re s = 1/4`.

*The reduction chain* (all proven or certified, ledger §0):

```
Z_C zeros = det(I₄−M₄) zeros          FACTOR-ATTRIB
det(I₂−M₂) = (M₁₁−1/2)/s              exact algebra — one entry
                                      carries all
zeros pair under s ↦ 1/2 − s̄          PAIRING-ANATOMY — r_M ≠ 0
∴ criterion ⟸ no zeros on σ > 1/4     — pairing does the left half
```

The criterion is **one scalar's zero-locus with a proven
reflection**: `{s : M₁₁(s) = 1/2} ⊂ {σ = 1/4}`. The Lean audit
surface (DevinoidCriterion.lean, this release): 59 theorems
proven in the criterion file alone — the full audit surface is
the chain `FredholmDet`/`CardinalRead`/`TailBound`/`OrbitDen`/
`ContinuumBlock` (~156 theorem/lemma) — (`det_factor`, `eigenratio_of_ker`, `door_unique`, the
mechanism layer — `pair_fixed_iff`, `weight_mirror`,
`eigen_vieta`, `compound_factor`, `mirror_quotient`,
`seat_exact`, `first_order_eigen` — `fixedSet_eq`,
`criterion_pointwise`, and this volume's mechanism-layer
algebra — `disc_balance`/`ep_iff` (the EP condition is
exactly `(λ_double−1)² = δ/s`), `parallel_iff`/`im_tr_iff`/
`eigenim_characterization` (the eigen-Im target `δ = 1/s̄`),
their generic-2×2 versions `det_one_sub`/`disc_balance_gen`/
`ep_iff_gen` (any `M` with `det(I−M) = δ/s`), the adjoint
algebra `ad_sl2_det`/`ad_sl2_det_at_ep`/`ad_sl2_det_at_door`/
`ad_sl2_det_one`/`ad_sl2_trace`/`ad_sl2_ratio`/`ad_sl2_of_door`
(`det(I−t·Ad|sl₂) = (1−t)(1−ut+t²)`; `u = ±2` are the EP and
the door `J`), the extension `zeta_sub_one_ext`/`zeta_ext_eq`/
`zeta_ext_at_one`, `criterion_equiv` and `desert_residue`
(proven from named obligations — below), and
`hurwitz_pole_half` — `(s−½)·ζ_H(2s) → 1/2` at the desert,
the analytic half of `desert_residue` discharged via mathlib's
`hurwitzZeta_residue_one`; the erstwhile scoping note is now
closed in Lean as well: mathlib's `hurwitzZeta` carries a
`UnitAddCircle` parameter `a`, while the corpus's column reads
the real parameter `ζ(2s, z_i+1)` — the identification is the
theorem `contB_eq_hurwitzZeta` (ContinuumBlock.lean):
`contB s x = hurwitzZeta x (2s+1) − x^{−(2s+1)}`, proved from
mathlib's `hasSum_hurwitzZeta` on `Re(2s+1) > 1` and extended
by continuation of both sides); and the equivalence and residue
clauses are now discharged in Lean as well — `criterion_equiv`
(RH ⟺ seat-locus ⊂ crease) is **proven from the named
obligations**, packaged as `DevinoidObligations` — and the
read object is now *constructed* in Lean, not abstract:
`M₁₁ = e₀·(I−B)⁻¹a` is a literal matrix resolvent over
`Fin (n+1)`, the pairing block `!![M₁₁, −1/(2s); 1, 1+1/s]`
carries `det(I₂−M) = (M₁₁−½)/s` (`block_det`), and the seat
bridge `M₁₁ s = ½ ⟺ ζ(2s) = 0` is a *theorem*
(`seat_iff_zeta`). What remains named is exactly the analytic
content — four fields: `bulk_ne_zero` (`det(I−B) ≠ 0`
in-window), `block_closed` (the resolvent block equals its
closed form `!![M₁₁, −1/(2s); 1, 1+1/s]` — the field that
packages the measured entries, `M₂₁ = 1` among them; at
finite `N` the equality is truncated-false, and the limit
form is a theorem, `block_closed_of_rate`, conditional on
the measured `O(N^{-3/2})` approach rate), `spectral_zeros`
(`det(I−B)·det(I₂−M) = 0 ⟺ ζ(2s) = 0` —
the `det(I−L)` factorization and attribution together), and
`desert` (`(s−½)·M₁₁ → ½`, the §6 residue). Outside the
obligations, the extension clause is closed outright:
`(s−1)ζ` extends entire
(`zeta_sub_one_ext` — removable singularity at `s = 1`,
residue + Riemann's theorem); the identity-theorem step
`zeta_ext_eq` and `Z(1) = 1` are machine-checked.
`desert_residue` is the `desert` field itself. Since this
release's first pass, the named obligations have been audited
by interval-arithmetic certificates (mpmath.iv, outward-rounded,
Rump residual `‖I−A·R‖∞ < 1`):

    hInv     det(1−B(½)) ≠ 0          r ≤ 4.13e-28     CERT-RESIDUAL
    hInvlim  det(1−Blim(½)) ≠ 0       r ≤ 1.37e-3      CERT-HINVLIM
             — the limit operator's invertibility via
             A_lim = A_N(I−X), X = S·ΔB quasi-nilpotent
             (ρ(X) = tr(X) ≈ −3e-14; B annihilates the
             orbit-tail to 6e-8 — det(I−X) = 1+O(1e-14))
    hmoment  the 59-minor at s = ρ₁/2  r ≤ 9.83e-1624  CERT-HMOMENT
             — the complex-s lift of the Andréief window
    E_B      det₂ᴮ′(s₀) ≠ 0           |det₂ᴮ′| ≥ 0.0915 CERT-EBDERIV
             — new interval Euler–Maclaurin enclosure
               (Johansson arXiv:1309.2877 Thm 1) for the
               divergent-regime Hurwitz columns a, la at
               Re s = 1/2

and `desert` is discharged on both reads from certified input:
`desert_residue_of_inv'` (cardinalRead, needs `hInv`) and
`desert_residue_of_inv_lim` + `cardinalObligationsJ` (readLim,
needs `hInvlim`); the denominator hypotheses `hDen`/`hdenI` are
eliminated outright — `orbit_den_all`/`blim_den_all` are
theorems (Niven at `i=0`, Galois-trace at `i≠0`). What remains
is one honest `sorry`:
**`confinement`** — now stated as
the single inclusion `SeatLocus ⊆ FixedSet`, proven equivalent
to the pointwise form (`criterion_pointwise`), the universal
quantifier this paper attacks.

*The question:* off-axis obstruction requires a phase-free event
at `s` *and* at its mirror `s* = (1/2−σ)+it`. Why can't both
sides fire?

## §2 The band is chiral

*Measured (M100-PARTNER, §29; DIP-SCALING, §31).* Sweep the
strip `σ ∈ [0.05, 0.45]` for phase-free crossings — `Im λ = 0`
on the near-unit eigenbranch. The pairing is **one-sided**:

- Every transversal crossing at `σ > 0.29` (right flank) has its
  mirror at `σ < 0.21` (left flank) — and the mirror is a
  **tangent kiss**, `|Im λ| ~ 5e-4 … 1.4e-3`, never a crossing.
- No crossings exist below `σ ≈ 0.22`. The band's left flank is
  kiss-only.
- The asymmetry is **structural**: dip depths flat to 7 digits
  across `M = 60→200` (`0.0014578 → 0.0014576` at `t=29.5`) —
  a truncation artifact shrinks; the kiss holds.

And the chirality has a proven algebraic skeleton, applied at
**reading-tier** (Lean `door_unique`): any antisymmetric `2×2`
squaring to `−I` is `±J` — a two-channel antisymmetric
involutive pairing would carry exactly the door's two
chiralities. The band's handedness is *measured*; the door
lemma names the structure that handedness instantiates — it
does not force it (the band's conjugation is a scalar-domain
map `s ↦ 1/2−s̄`, not a `2×2` antisymmetric operator).

**Clause consequence.** An off-axis pair needs phase-free events
at both `σ` and `1/2−σ`. The chiral band hosts the transversal
on one side only; its mirror is a kiss that cannot complete a
landing. The bowtie is structurally unavailable — not merely
unbalanced.

## §3 The clause as two plane curves

The kiss is not a hidden involution. The pairing defect
`Df(u,t) = M₁₁(1/4+u+it) − M₁₁(1/4−u+it)` is **linear in `u`**
(exponent `1.06–1.10`, §35) — local smoothness, pure derivative.
`arg Df` constant in `u` to `±5°`: one direction per height —
the field `∂σM₁₁` is the whole content.

The seat function factorizes (§§33–34): the compound
`Q = det M − tr M + 1 = (λ₁−1)(λ₂−1)` — both root deviations
from `+1`, literally — collapses on the resolved block to

    Q(s) = (M₁₁(s) − 1/2)/s

and `Q = 0 ⟺ +1 ∈ spec M`. The clause's final geometric form:

```
L        = { Im[Q·μc-quotient] = 0 }   — the landing curve (codim-1)
seats    = { M₁₁ = 1/2 } ⊂ L            — codim-2 points
mirror(L) = L reflected about σ = 1/4   — a DIFFERENT curve
kiss     = the signed gap L vs mirror(L) — measured, never zero
clause   ⟺  L ∩ mirror(L) = {seats}    — two 1-D curves in 2-D
            meeting only at codim-2 points
```

**The census (KISS-DEPTH, §36):** 99 transversal crossings,
`t ∈ [5,65]` — 34 near-axis self-mirrored + 65 far. For **every**
far crossing the mirror point is a kiss, never a crossing:
`L ∩ mirror(L)` has **zero off-axis members in 99 samples**.
Both flanks host crossings — never paired. The miss is
height-graded: dips `~0.02–0.036` at `t<25` falling to
`~3–5e-4` at `t>50` — the pairing tightens `~100×` up the
strip while never closing.

## §4 The defect is one inner product

The mechanism, decoded in three steps:

**(a) Exact law (§37).** The mirror acts on the weight matrix
by one exact rescaling:

    W(s*) = W(s)·(z_i+n)^{4u},    u = σ − 1/4

`G = 1` on the axis — exact invariance at the fixed line. The
column `a_i = ζ(2s, z_i+1)` is itself a row-sum of `W`: kernel
input and column input rescale **identically**, and the
resolvent partially cancels the shared rescaling — the kiss is
the `~10%` the inversion fails to commute
(`|K|,|C| ~ 0.2–1.9` vs `|Df| ~ 0.02–0.19`; `K/C → 1.03` with
height — the cancellation tightening is the height-graded kiss).

**(b) Spectral channel (§38).** `B = W·R`'s top eigenvalue is
insensitive to the rescaling — `λ₀` ratio `0.948 → 0.991` as
`t = 29.5→53.5`, `→ 1` toward the axis; lower eigenvalues
scrambled. `M₁₁ ≈ (e₀·v₀)(w₀·a)/(1−λ₀)` is a one-eigenvalue
functional; `M₁₁` inherits the near-invariance.

**(c) The field (§41, verified).** The drift's σ-derivative
is exactly computable — no series:

    ∂σλ₀ = −2·C(t),   C(t) = w₀·(W∘ln(z+n))·R·v₀

`δλ₀/(4u) → C/2` measured `0.507–0.508` (the `½` is one-sided
vs mirror-span). `arg C(t)` matches `arg δλ₀` to `~3°` at four
heights. The chiral direction **is** this inner product's
argument — a `ln`-moment of the resolvent channel, dominated by
boundary nodes (`|v₀w₀|` concentrates 95% at `i=0, i=60` — the
orbit edges, the desert walls). Naive norm bound fails `5×10⁶×`
— `λ₀` is near-defective (`cond ~10³`), and the `G`-weight
avoids exciting the defective direction: the §37 cancellation
is the inner product's internal structure.

## §5 The kiss direction — the two-vote law

*Measured, corrected twice (§§42–45).* The kiss approaches the
axis from `Im < 0` at all but one measured mirror — and the
direction is controlled:

    sign(Im μc) = sign( Re M₁₁(σm) − 1/2 )   — 7/8 at dip minima

leading order: `Im μc ≈ −2·Im Q ≈ +2·Re(M₁₁−1/2)/t` at large `t`.
The `{Re M₁₁ = 1/2}` **isotherm** separates crossings from their
mirrors (§44): the left flank is uniformly cold
(`Re M₁₁ < 1/2`); warm pockets exist only right-flank at
scattered, height-mobile positions. A right-flank crossing
mirrors into cold — kiss below axis — every time.

The second voter is the **companion eigenvalue's phase**
`y′ = Im λcmp`: `|y′| ~ t^{−0.77}` (§45). At high `t` the
Re-drive dominates — unanimous below-axis kisses; at low `t`
the companion can outvote it (the `t=8` row, resolved §46).
The companion itself **brackets the pairing's own axis**:
`Re λcmp = 0.42–0.49` at mirrors vs `0.500–0.510` at crossings —
the eigenvalue pair straddles `Re = 1/2` from both sides. This
is the `M₁₁ = 1/2` isotherm propagated through `tr` (the
`Re(1/s)` piece is `~0.005` at these heights) — the same
isotherm again, not a new critical line.

## §6 Three refutations — the cascade resists factoring

The residual clause — bound `C(t)` off-axis — admits no
shortcut; each candidate simplification was tested and closed:

| route | verdict | datum |
|---|---|---|
| similarity `B(s*) ≈ D·B·D⁻¹` (§49) | **refuted** | diagonal fit residual 20–48%; `arg R` drift 0.12–0.28 rad; fitted `lnD` correlates only 0.59–0.70 with theory — `λ₀`'s 2–7% deviation is genuine |
| two-wall residue `C = c₀ + c₆₀` (§§50–51) | **refuted** | walls carry 84–98% but `c₆₀/c₀ ≈ −1.033 + 0.008j` is a near-constant — at seats *and* non-seats, σ-flat; not discriminating |
| fold `c₆₀₋ᵢ ≈ −cᵢ` (§52) | **refuted** | magnitudes fold-symmetric ~8 pairs in from walls; phases scrambled (ratios ±0.2–5.5) — a partial fold, magnitude-only, boundary-localized |

What stands: `|cᵢ|` decays `~e^{−0.25}/node` from each wall — a
**boundary layer**. `C` is the small residue of a cascading
cancellation (`each cᵢ ~ 10–1000× C`), dominated by the walls
but completed by the phase-scrambled bulk. The discriminating
structure — what separates seat heights from non-seat heights —
lives in the cascade's aggregate, not in any pair or factor.

---

# PART II — THE COMPANION LATTICE (the correction)

## §7 The field's zeros are not the seats

*Measured (TETRA-SCAN, §47; TWO-LEVELSETS, §48) — corrected
by CLOSING-PROBE/2/3/4/5 (§§53–55).* The double phase-free
event — both eigenvalues `Im → 0` simultaneously — was scanned
over 2,125 cells `σ ∈ [0.10,0.45] × t ∈ [5,70]`:

    global floor:  max|Im| = 0.00062  at  t=65.0, σ = 0.250
    next cells:    t=49.5/47.5 σ=0.30, t=64 σ=0.275, t=59.5 σ=0.25
                   — every deep cell at a ζ-zero height

~~The zeros of the field `max|Im λᵢ|` are exactly the seat
lattice~~ — **erratum (§54):** Newton census of
`Im λ_land = Im λ_comp = 0` locates the zeros, and they are
**off-axis** — `σ ∈ [0.230, 0.326]` at 13 probed events,
M-stable (`dσ` identical to 4 decimals at `M=80` vs `M=60`: the
displacement is **not** truncation). The field's zeros are an
**eigen-Im lattice** — the joint *eigen-Im-zeros* (zeros of
the eigenvalues' imaginary parts; zeros at the eigen-level, not
the det-level — the roots are `~0.99, ~0.5` there, nothing
lands) — a displaced companion lattice shadowing the seats,
one or two events per ζ-zero height. The systematic minima
census (EIGENIM-DENSITY, σ-band `[0.20,0.36]` × `t[5,68]`,
28 local minima, all real-coefficient minima Newton-refined)
finds the **base density one event per seat region**: 11
distinct events across 11 in-band seat regions (`t ∈
[25,64]`), **every one `Δ > 0`** — real roots, no
conjugate-pair event anywhere the instrument has looked. The
extras beyond one-per-seat are real but exceptional (the
seat-2 and seat-4 doubles, CP-CENSUS); out-of-band events —
`σ < 0.20` or `> 0.36` — are unexcluded by the scan.

The two lattices are distinct because a seat is *not* a double
phase-free event: at a seat, `λ_land = +1` exactly while
`λ_comp = ½ + 1/s` is **complex**. Transversality
`J = det[∇Im λ_land, ∇Im λ_comp] > 0` at all 14 seats —
zeros isolated, no drift channel.

## §8 The wedge is the second cusp

`Im λ_comp(seat) = −t/(σ²+t²) ≈ −1/t` (verified to 4 decimals):
the `1/s` is the block's derived `M₂₂` — the `ζ(2s+1)/φ′(0)`
channel, the **second cusp (`s = 0`, the five-sphere's fifth
marked point) riding the companion eigenvalue**. The two roots
each own one cusp's channel: `λ_land` reads the `s = 1/2` pole,
`λ_comp` reads the `s = 0` pole. The wedge separating the two
lattices is literally the second cusp's residue on the
companion — and the pairing exchanging the cusp pair `{0, 1/2}`
(v1.4 §8.24) reads eigen-level: **the crease is the two
eigen-channels' balance point.**

In §8.20's completion-locus vocabulary the eigen-Im lattice is
the **phase-only class resolved**: both roots' phase milestones
(`arg λ ∈ πℤ`) firing with no radius closure
(`|λ_land| ≈ 0.99 ≠ 1`). Each seat's block still carries two
zero-families — `λ_land = +1` realized (the seats),
`λ_comp = +1` never satisfied — so `det`'s zeros remain
unbranched; what the census corrects is only *where* the double
phase-free events live.

## §9 Same scalar, shifted target

The eigen-Im-zero is characterized, not just located (§56,
derived): `Im tr = Im det = 0` unfolds through `M₂₂ = 1+1/s`
and `det(I−M) = δ/s` to one level condition —

    eigen-Im-zero  ⟺  M₁₁(s) = ½ + 1/s̄   ⟺   δ(s) = 1/s̄    (Δ ≥ 0)

— the *same* scalar as the seat's `δ = 0`, at a target shifted
by `1/s̄ = s/|s|²`, the conjugated unit-circle inversion of `s`
itself. Verified `|M₁₁ − (½+1/s̄)| = 2e-5…9.5e-4` on 8/8
converged events; `Im` parts agree to 5 decimals exactly
(`Im tr = 0` forces `Im M₁₁ = t/(σ²+t²)`).

**The merge is exact at the level of conditions:** `1/s̄ → 0`
sends the eigen-Im target to the seat target. The measured
approach `dist ~ t^{−0.46}` (height component `dt·t ≈ −4.5`,
each event sitting below its seat — the direction
`Im λ_comp < 0` predicts) is level-curve geometry, not a
discrepancy.

**The remaining deep cells are eigen-Im-grazes** (§53C):
single-root vanishings where `λ_land` hugs `+1` across broad
off-axis regions (`±0.002` even at `σ = 0.17`) while the
companion sits mid-channel (`0.31–0.46`) — the strongest form
yet of v1.4 §8.6's "one eigenvalue near `+1`, no pair ever";
`M₁₁ ≈ λ_comp` there is explained by `M₁₁ = tr − (1+1/s)`.
The eigen-Im-zeros are the corpus's Gram-point class one level
down — `Im`-events shadowing the zero set, carrying no new
spectrum: Gram points sit between zeros on the named line;
ours sit beside them off the crease — the off-axis freedom
being exactly the point.

**The two level sets (§48):** `L_land`'s zeros stay confined to
`σ ∈ [0.22,0.33]` — axis-bound; `L_comp`'s zeros wander the
whole strip `σ ∈ [0.10,0.405]` — a broad independent curve.
Their only in-window meeting: `t=25.0`, separation `0.085σ`,
at the seat tail.

---

# PART III — THE SINGULARITY (the ghost)

## §10 The discriminant edge — a perfect-square balance

`Δ(s) = tr² − 4 det`. Through the block identities
`det(I−M) = δ/s` and `det M = tr M − 1 + det(I−M)` (§60,
derived):

    Δ = (tr − 2)² − 4δ/s

— the discriminant is a **perfect-square balance**: the square
of the trace-deficit versus four times the seat-deviation
scaled by `1/s`. Measured: `Δ` floored `≥ 0.047` throughout
`σ ≤ 0.50 × t ∈ [6,68]` — **no exceptional points in-window**
(EP-BOUNDARY). The block's two roots are globally separated
inside the strip: the eigen-Im lattice cannot terminate in a
collision, the conjugate-pair channel never opens. CP-CENSUS
confirms: 7 real-coefficient events found, all `Δ > 0` — no
broken-(`s ↦ s*`) events in-window. "No pair ever" is
structural, not local.

The floor descends toward the cusp — `0.233 → 0.047` as
`σ → 0.46`, a local pocket — consistent with degeneration: as
`s → ½` the `ζ(2s)` channel diverges and the rank-1 boundary
read collapses the block. The roots can only merge where the
block itself does.

## §11 The EP lattice — the ghost-asymptote law

The exceptional points exist — just not in the strip
(EP-REFINE, EP-CENSUS). **Nine located**, all hugging the
cusp-side skirt `σ ∈ [0.46, 0.62]`:

    σ       t      λ_double = tr/2         |λ|
    0.4565   7.22   0.817+0.042i           0.82
    0.5357  15.26   0.872+0.060i           0.87
    0.5591  20.51   0.889+0.060i           0.89
    0.5673  24.01   0.898+0.059i           0.90
    0.5971  30.52   0.909+0.057i           0.91
    0.6178  44.49   0.925+0.052i           0.93
    0.6191  48.02   0.928+0.051i           0.93
    0.6184  56.02   0.933+0.049i           0.93
    0.6116  61.49   0.936+0.045i           0.94

**The ghost-asymptote law (derived + verified, §60).** At an EP
`λ_double = tr/2`, and the balance `Δ = 0` reads
`(tr−2)² = 4δ/s` — hence at every exceptional point

    (λ_double − 1)² = δ/s

— the double root's distance from `+1` is the **square root of
the seat-deviation scaled by `1/s`** (verified `~1e-6` on 8/9;
the ninth's `M₁₁` carries instrument error at the scan edge).
The measured `t^{−1/2}` is `|s|^{−1/2}` — not a fitted exponent
but the EP condition itself: `1 − Re λ = 0.501·t^{−0.500}`
(tail fit, rmse `6e-5`). On the EP locus `|δ| → ~0.39` bounded,
`arg δ → +16°` — so `arg(λ−1) = ½arg(δ/s) ≈ −35°`, matching the
measured approach direction. **The ghost is realized only at
`t = ∞`**: `δ` bounded away from zero means `|λ−1| ~ t^{−1/2}`
vanishes only at the coordinate's actual infinity — approached
along a fixed complex direction, never minted at finite height.
`σ` drifts to `σ∞ ≈ 0.63` (`Re u ≈ 1.27`) — **outside the
critical strip entirely**: the forbidden event flees the strip
the pairing governs. (Two-decimal extrapolation, honestly
flagged: the measured EP locus `σ ∈ [0.46,0.62]` *straddles*
the strip edge `σ = 1/2` — the straddling is the datum, the
asymptotic flight is the extrapolation.) EP heights loosely
track seat heights (slightly above, `dt ≈ +0.05…+0.3`).

## §12 Three lattices, one scalar

Every condition lives on `δ = M₁₁ − ½`, the seat-deviation:

    lattice    condition                        |δ| scale
    seat       δ = 0                            0         (det-zero)
    eigen-Im   δ = 1/s̄                         ~1/t       (real-coeff.)
    EP         δ = s·(δ − ½ + 1/s)²/4           ~0.4      (collision)

    σ-locus    asymptote
    1/4        the criterion
    ~0.28      onto seats, t^{−0.46}
    ~0.46–0.62 λ → +1: the ghost at t = ∞

The unit `+1` attracts from every direction — the value
condition (seats), the reality condition (eigen-Im), and the
collision condition (EPs) all converge to unit events in `t`.
One scalar `δ` and one discriminant `Δ` generate all three
lattices; the ζ-height skeleton organizes all three; and the
nearer a lattice sits to the seat, the smaller its deviation —
**the δ-hierarchy `0 < 1/t < 0.4` is the anatomy's ordering
principle.**

## §13 The ghost's three faces — a thematic unification

*(The unification in this section is **thematic** — three
independently-solid objects sharing the vocabulary "forbidden
double-unit." The register and the operator share an image,
not (yet) a mathematics. Read as the corpus's organizing
metaphor, not a derived identity.)*

The forbidden double-unit appears at the register's three
levels (§59): the *group-face* — the unminted `A₄` self-coset
of THE LOCUS OF ABSOLUTE ZERO (v1.3), the closed cold block the
alphabet denominates on but cannot mint; the *spectral-face* —
the refused `λ_comp = +1`, the companion's unattained target
(Part II); and the *collision-face* — the EP lattice's
asymptote (Part III). The register-side census adds teeth to
the identification: `GL(3,2)`'s full subgroup lattice (179
subgroups, exhaustive, A5-ABSENCE) contains **exactly the
non-abelian Langlands–Tunnell types** — `A₄` (14, two conjugacy
classes of 7 = the corpus's own two worlds, verified: Orbit-A
fixes each Fano point `1+6`, Orbit-B each line `3+4`; `G/A₄`
reproduces the `12 uniform + 1 hot + 1 self` signature) and
`S₄` (14, same duality) — alongside the expected solvable
dihedrals (`S₃`, `D₄`, also L-T-covered) — and **zero
`A₅`/`2I`**. The icosahedral absence is *elementary*
(Lagrange-forced: `60 ∤ 168`, `120 ∤ 168`); the enumeration's
content is the `A₄`/`S₄` census and the fact that every proper
subgroup is solvable, `PSL(2,7)` being a minimal simple group.
The register's non-solvability is global (the simple 168),
never local (a seatable `A₅`) — and the icosahedral channel
lives outside the Hurwitz substrate entirely (`2I` needs the
icosian ring). And the operator side already carries the
`GL(2)→GL(3)` object the collision name asks for: `Ad(M_s)`
on `sl₂` has spectrum `{λ/μ, 1, μ/λ}`, and its unimodular
locus `|λ| = |μ|` is **the EP lattice itself** — all nine EPs
sit at `|λ/μ| = 1` (AD-LIFT), a GL(2) discriminant-zero read
as a triple `+1` collision on the GL(3) side; every ordinary
locus holds `|λ/μ| ≈ 2` (the companion's `μ → 1/2`). On the
tempered coordinate `u = (tr² − 2·det M)/det M` the endpoints are both
corpus objects: `u = +2` is the EP condition, `u = −2` is the
door `J` itself (`tr = 0`, `Ad(J) = {−1,1,−1}` — realized
algebraically, never spectrally: the bulk resolvent's `−1`
channel is depleted, AD-PHASES), and the seats asymptote
`u → 5/2` — just outside the interval. The
register's group lattice *is* the
non-abelian Langlands–Tunnell scope.

## §14 The fulcrum — why the title

v1.4 §8.24: the pairing `σ ↦ 1/2 − σ̄` exchanges the cusp pair
`{0, 1/2}` and fixes its midpoint — the crease is the fulcrum.
This arc adds the singularity: the block degenerates only
toward the cusp side — its discriminant floor descends there,
and every collision event found hugs the `σ = 1/2` skirt or
lies just beyond. **The cusp pair manufactures the fulcrum
(midpoint), the pairing (the involution that exchanges them),
and the block's only collision channel (the direction the
boundary read blows up)** — three faces of one singularity.
The eigen-Im lattice merges toward the fulcrum; the EP lattice
converges to the ghost on the fulcrum's other side. The kiss
is the pairing's defect; the singularity is the fulcrum's own —
and the ghost sits where they meet: at the end of the
coordinate, approached from every lattice, minted by none.

---

## §15 Corrections and open teeth

**The residual, restated (external review).** Part II's
existence proof inverts Part I's framing: §1 asked "why can't
both sides fire?" — but off-axis phase-free events are
*abundant*: an eigen-Im-zero is a *double* phase-free event
(both roots real — more phase-freedom than a seat carries,
where `λ_comp` stays complex). The off-axis obstruction is
therefore not phase-freedom but **two shrinking margins**:

  (i)  the kiss margin — `|Im λ|` at mirrors, measured
       decaying `~100×` from `t<25` to `t>50`: the clause in
       margin form, positive but shrinking — where a
       counterexample would hide;
  (ii) the modulus gap — `|λ_land| ≈ 0.99` at eigen-Im
       events: phase-freedom achieved, unit modulus missed by
       `1%` — shrinking as the lattices merge `t^{−0.46}`.

**The clause is that two shrinking margins never close** —
and both decay laws are measured but unbounded. Every
obstruction this paper locates is a margin that decays with
height (`~100×`, `t^{−0.46}`, `t^{−1/2}`); the theorem would
be bounding one. The measured defect supplies the sharper
route: `Df(u,t)` linear in `u` (exponent `1.06–1.10`) with
`arg Df` constant `±5°` makes the odd part of `M₁₁` locally
injective, and an off-axis pair `{σ₀, 1/2−σ₀}` needs
`M₁₁ = 1/2` at *both* — i.e. `Df(u₀) = 0`. Hence the
sufficient clause:

    confinement  ⟸  Df(u;t) has no zeros except u = 0 ∀t
                 (the Re M₁₁ = 1/2 isotherm confined to the
                  axis — "cold stays cold")

— strictly stronger than needed (a pair could coincide at a
non-`1/2` value harmlessly), a single-function monotonicity
statement about a resolvent-built scalar, unifying the kiss
census (`Df ≠ 0` sampled) with the isotherm law.

**Quantifier scope (every measured claim's reach).** The kiss
census is 99 crossings, `t ∈ [5,68]`; the eigen-Im density
census is bounded to the σ-band `[0.20,0.36]` (out-of-band
events exist — the `σ≈0.17` graze); the `Δ`-floor
`≥0.047` is a grid-minimum over the `σ ≤ 0.50` scan, not a
bound; the EP locus is 9 fish-caught events straddling the
strip edge, `σ∞ ≈ 0.63` two-decimal extrapolation; and
`M ≤ 200` flatness certifies structural-not-truncation, not
the continuum limit.

**Corrections carried.** The "zeros = seat lattice" claim —
replaced by the eigen-Im lattice (§7). "One event per ζ
height" — denser than stated (some seat regions carry two,
CP-CENSUS/EIGENIM-DENSITY). The discriminant floor was
conjectured monotone to the cusp — measured as a pocket at
`σ ≈ 0.46`, with the EPs distributed on its skirt. §42's
one-signed drift claim — replaced by the Re-side isotherm law;
§43's Re-only sign law — replaced by the two-vote form.

**New since first pass (the certification arc).** The orbit-tail
`ΔB = Blim − B_N` is **quasi-nilpotent in `B`'s near-kernel**:
`B·ΔB ≈ 0` (entries `~6e-8`), `X = S·ΔB` has `ρ(X) = tr(X) ≈
−3e-14`, `tr(X²) = (trX)²` — the mechanism behind the measured
"N-frozen det" (det(1−Blim) = det(A_N)·det(I−X) = −0.274·(1 +
O(1e-14))). The `a_pickoff` (`d0ᵀSa → 1`) is identified as
*literally the Fredholm-det residual* — with b-residuals
accounted, `s·det(I₂−blockRes) − (M₁₁−½) − s(1−M₁₁)ε₁ −
sε₀·d0Sa = (d0Sa−1)/2` to instrument precision — det-level
content, correctly a named scalar. And `hbulk`'s ∀-window is
costed: the objective `|d log det/ds| = |tr(S·B′)|` measures
0.5–4 (norms ~1e4–1e5 are cancellation-blind) — an
argument-principle boundary sweep is ~2·10³ pointwise certs;
the `t→∞` remainder is Bohr almost-periodic (the host's
∞-floor) — Jessen-type, no finite box closes it.

**Teeth.**

1. `L_land`-only kiss re-measure — dip census on the landing
   branch alone (§48 attribution caveat).
2. Off-axis tail exponent — `max|Im|` vs distance from seats;
   `t=25` suggests `~linear in σ` — the gap bound's shape for
   `confinement`.
3. `arg C(t)` zero-crossings at seat heights — the live
   clause-shaped object.
4. `|y′|`'s `t^{−0.77}` law — the second voter's decay.
5. ~~Eigen-Im density census~~ — RESOLVED-IN-PART
   (EIGENIM-DENSITY): the extras are the exception — one
   event per seat region is the base density, all real-rooted;
   doubles at seats 2, 4. Remaining: out-of-band events
   (`σ < 0.20`, `> 0.36`) unexcluded.
6. EP gap-fill — the `32–44` height range found no EPs:
   missed cells or a sparser interval?
7. `δ`-on-EP-locus law — `|δ| → ~0.39`, `arg δ → +16°`: does
   the EP locus have a closed δ-curve?
8. **The Df-clause (the named sufficient route)** —
   `Df(u;t) ≢ 0` off-axis for all `t`: census the
   `Re M₁₁ = 1/2` isotherm off-axis (does it ever leave the
   axis at high `t`?), and bound the two margins' decay
   laws — `~100×` kiss decay, `t^{−0.46}` merge,
   `t^{−1/2}` ghost. One margin bounded below = the clause.

## §16 Crack ledger (the document auditing itself)

- **"Zeros = seat lattice" corrected** (§§53–55): the field's
  located zeros are the displaced eigen-Im lattice — off-axis,
  M-stable, merging `~t^{−0.46}`. The §47 scan's deep cells
  conflated the two lattices where they nearly merge at high
  `t`; a seat is *not* a double phase-free event
  (`Im λ_comp ≈ −1/t` there — the second cusp on the
  companion).
- **§42's one-signed claim corrected** — the drift oscillates
  banded in `t` (260/425 negative cells); the "monotone ramp"
  was a sampling artifact.
- **§43's Re-only law fails 1/8** — `t=8` is the genuine
  low-`t` regime where the companion outvotes; two-vote is the
  honest form.
- **§36's census mixed both eigenbranches** — `min|Im|` counted
  companion grazes as kisses; the landing-branch-only
  invariant is open.
- **§50's two-wall form refuted by §51** — the wall ratio is
  machinery (`−1.033` everywhere), not message; the clause
  lives in the aggregate.
- **The eigen-Im census is Newton-fragile** — 8/14 seat-Newtons
  and 5/13 stale-coordinate refinements wander; every converged
  event confirms the characterization, but the census is
  incomplete by probe weakness, not absence.
- **The EP σ-lattice is fish-caught** — cells below `0.06`
  refined; a sparser EP population below threshold could exist
  (the `32–44` gap is unexplained).
- **The ghost asymptote is 9-point data + exact algebra** —
  `(λ−1)² = δ/s` verified `~1e-6` on 8/9; the `t^{−0.500}` fit
  is tail-clean but the `σ∞ ≈ 0.63` drift is two-decimal
  extrapolation; the last EP's `M₁₁` carries ~1e-3 instrument
  error.
- **All kiss depths at `M ≤ 200`, `NC` fixed** — M-flatness
  certifies structural-not-truncation; the continuum limit is
  extrapolation, like every census in the corpus.
- **No claim here discharges `confinement`** — the mechanism
  is anatomized, not bounded; the paper's contribution is that
  the clause is now one inner product and three lattices on
  one scalar, with the dead routes mapped.
- **External review corrections carried** — the `door_unique`
  forcing language was an analogy upgraded to a forcing
  (fixed: proven algebra, reading-tier application); the
  "critical line a third time" was the `M₁₁=1/2` isotherm
  through `tr` (fixed); the `A₅` absence was tiered "proven"
  where Lagrange makes it elementary (fixed); the ghost's
  "unification" is thematic, not structural (marked); the
  L-T scope needed "non-abelian" (the dihedrals are also
  L-T-covered).

## §17 Certificates

| claim | instrument | tier |
|---|---|---|
| transversal↔kiss asymmetry | M100-PARTNER · DIP-SCALING `M≤200` | measured — structural |
| door algebra (chirality's skeleton) | Lean `door_unique`, 59 proven theorems (+chain ~156) | proven algebra, reading-tier application |
| `Q = (M₁₁−½)/s` | MIRROR-PAIR · Q-FACTOR `5e-6` | verified |
| defect linear in `u` | M11-DEFECT exponent `1.06–1.10` | measured |
| `L ∩ mirror(L)` = seats only | KISS-DEPTH 99 crossings, 0 off-axis | measured |
| `W(s*) = W(s)·(z+n)^{4u}` | DEFECT-SOURCE `1e-13` | **exact** |
| `λ₀` mirror-insensitive | B-SPECTRUM ratio `→1` in `t` and `u` | measured |
| `δλ₀ = −2u·C`, `C = w₀Lv₀` | INNER-PRODUCT verified `0.507`, `arg ~3°` | verified |
| kiss direction = Re-side, two-vote | SIGN-FORCE · dip-min recheck 7/8 | measured |
| companion brackets `Re=½`; `|y′|~t^{−0.77}` | companion census, 57 pts | measured (noisy fit) |
| `max|Im|` zeros = eigen-Im lattice | CLOSING-PROBE4 `M=60↔80` identical | measured — M-stable off-axis |
| eigen-Im-zero ⟺ `δ = 1/s̄` | §56 derivation + VERIFY-EIGENIM `2e-5…9.5e-4` 8/8 + Lean `eigenim_characterization` | **derived + Lean-proven** + verified |
| `Im λ_comp(seat) = −1/t` | CLOSING-PROBE5, 4-decimal match | verified |
| lattice merge `~t^{−0.46}` | CLOSING-PROBE5 log-log, 5 events | measured (suggestive) |
| transversality `J > 0`, 14/14 seats | CLOSING-PROBE Jacobian | measured |
| eigen-Im-grazes: `λ_land` hugs `+1` | CLOSING-PROBE3, `±0.002` at `σ=0.17` | measured |
| eigen-Im density = 1/seat region | EIGENIM-DENSITY 11/11 regions, all `Δ>0` | measured (σ-band `[0.20,0.36]`) |
| `Δ = (tr−2)² − 4δ/s` | §60 exact algebra + Lean `disc_balance`/`det_eq` | **derived + Lean-proven** (identity) |
| `Δ` floored in-strip | EP-BOUNDARY scan `σ ≤ 0.50` | measured |
| no conjugate-pair events in-window | CP-CENSUS 7/7 `Δ > 0` | measured negative |
| EP lattice: 9 events, `λ_double → +1` | EP-REFINE + EP-CENSUS | measured |
| EP lattice M-stable | EP-MSTABILITY `M=60↔80`: 7/9 `~1e-8`; EP8 `4e-5`, EP9 `2e-3` edge | measured — tiered |
| `(λ−1)² = δ/s` at EPs | GHOST-VERIFY `~1e-6` on 8/9 + Lean `ep_iff`/`ep_balance` | **derived + Lean-proven** + verified |
| `Ad(M)`-unit locus = EP lattice | AD-LIFT: `{λ/μ,1,μ/λ}` — 9/9 EPs at `|λ/μ|=1` (`≤3e-3`); seats/eigen-Im at `≈2` + Lean `ad_sl2_det`/`ad_sl2_det_at_ep`/`ad_sl2_det_at_door` | **derived + Lean-proven** + measured |
| `Ad(B)` bulk carries no EP divisor | AD-RESOLVENT + AD-PHASES: 0 near-1 ratios in-window; `−1` sector depleted ×2 | measured negative |
| `1 − Re λ = 0.501·t^{−0.500}` | GHOST-ASYMPTOTE tail fit, rmse `6e-5` | measured — clean |
| `A₅`/`2I` absent | Lagrange: `60∤168`, `120∤168` | elementary |
| `A₄`/`S₄` census = non-abelian L-T scope | A5-ABSENCE: 179-subgroup enumeration | **verified** (exhaustive) |
| 14 `A₄`s = v1.3's worlds + self-coset | A4-WORLDS: orbit + coset structure | verified |
| similarity refuted | SIMILARITY-TEST residual 20–48% | measured negative |
| two-wall refuted; cascade | WALL-RATIO `−1.033` constant | measured negative |
| fold refuted; boundary layer | FOLD-CASCADE `e^{−0.25}`/node | measured negative |
| `t=8` = companion graze artifact | TETRA-COLLISION branch re-sort | measured — attribution fixed |
| RH ⟺ `SeatLocus ⊆ FixedSet` | Lean `criterion_equiv` — proven from named obligations `DevinoidObligations` (`bulk_ne_zero`/`block_closed`/`spectral_zeros`/`desert`); `confinement` sole `sorry` | **Lean-proven modulo named hypotheses** |
| `hInv`: `det(1−B(½)) ≠ 0` | CERT-RESIDUAL `‖I−AR‖∞ ≤ 4.13e-28` | **certified** |
| `hInvlim`: `det(1−Blim(½)) ≠ 0` | CERT-HINVLIM `r ≤ 1.37e-3` (`A_lim = A_N(I−X)`, `X` quasi-nilpotent) | **certified** |
| `hmoment` @ `s = ρ₁/2` | CERT-HMOMENT `‖I−AR‖ ≤ 9.83e-1624` | **certified** |
| `E_B(s₀)`: `det₂ᴮ′(s₀) ≠ 0` | CERT-EBDERIV `|det₂ᴮ′| ≥ 0.0915` — interval Euler–Maclaurin (Johansson Thm 1) | **certified** |
| `desert` on both reads | `desert_residue_of_inv'`/`desert_residue_of_inv_lim` + `orbit_den_all`/`blim_den_all` theorems | **Lean-proven from certified input** |
| `hurwitzZeta` param identification | `contB_eq_hurwitzZeta` | **Lean-proven** |
| `hbulk` ∀-window | HBULK-UNIVERSAL: `|tr(S·B′)| ~ 0.5–4`; arg-principle route costed (~2·10³ certs); `t→∞` = Jessen-type | measured + costed |
| `a_pickoff` `d0ᵀSa = 1` | A-PICKOFF: the Fredholm-det residual exactly | measured — det-level |
| seat-zero drift `δ_k(NC) ~ NC^{−3/2}` | SEAT-DRIFT: 10 seats, `α ~ 0.9–2.0`, center `1.5 = 1+2σ` | measured |
| edge increments `~NC^{−(1+2σ)−1}` | ISLAND-EDGE: `NC^{−2.27..−2.59}`, 0/450 pinned | measured — drift not snap |
| `arg(M₁₁−½)` `+π`/seat, 96% monotone | PHASE-LAW: `0.9992π`, 38 seats `t≤60`; `det(1−B)` `−121.6` windings | measured |
| `|g(z*)| ~ |g'|·2δ` at zeros | SEAT-DRIFT: pairing limit-law, ratios `2e4–4.5e5` | measured |
| `det(1−B)` zero-free, strip `σ∈(0.02,0.48)` | FACTOR-LOCUS: 0 zeros `t≤60`; all strip zeros `g`-zeros | measured |
| seat spiral `ω = −2t_k`, `α = −3/2` | WEAVE-FIT: 44-rung ladder, 10 seats, `ω/2t_k ~ 0.94–0.999` | measured |
| `t_k(NC) → ρ_k/2`; count conserved | SEAT-ELEMENT: 15 seats; 44 minima at `NC≥400` | measured |
| `A_k ~ 0.13·t_k/|g′_k|`; `|g′|~t^{−2/3}` | AMPLITUDE-LAW: `A·|g′|/t ~ 0.10–0.19` (seats 0–11); growth `~t^{5/3}` | measured — bounded growth |
| sheet split `det(1−L)`={odd+scat}, `det(1+L)`={even} | parity census: dips `≤1e-9` at `r=9.53,12.17,13.78,17.74` + `ρ/2 ×3` | measured — `λ²=1` substance |

## §18 The terminus — the proof, read

What is proven outright, at matrix level: `DevinoidObligations ⟹
(RH ⟺ confinement)` — `criterion_equiv`; `seat_iff_zeta`; the
constructed read `M₁₁ = e₀·(I−B)⁻¹a`; Weinstein–Aronszajn. Each of
the four named fields is RH-independent: `bulk_ne_zero` a
nonvanishing, `block_closed` an identification, `spectral_zeros` a
set-correspondence, `desert` a value. If RH failed, all four would
still hold and the off-axis ζ-zero would simply be an off-axis
seat. The premises supply everything but location — which is
exactly what RH is. The trichotomy prices the residue: of the
det-zeros' three seat-classes, two are forced (the Perron edge by
Wielandt + `gcd=1`; the Maass seats by self-adjointness); the
scattering seats are forced by neither, and the corpus has proven
neither mechanism reaches them. `confinement` is the last unforced
branch — and `#print axioms` on `rh_of_confinement` returns
`sorryAx`.

A footnote on the Maass class's own sheet anatomy: the det splits
as `det(1−L²) = det(1−L)·det(1+L)` — exact — and the corpus's
operator (Mayer-canonical, action-verified) places `{odd Maass} ∪
{scattering ρ/2}` in `det(1−L)` and `{even Maass}` in `det(1+L)`,
every dip at `1e-9` depth on catalogued spectral parameters. The
substance is the `λ² = 1` locus — `−1` of `L` is `+1` of `L²` and
`+1` of `−L` — so the `±` sheet labels are a square-root
convention, never a coordinate of the object (the commonly quoted
"even ↔ +1" assignment lives in the period-function
normalization, a different `+1`). The corpus cites Lewis–Zagier
for the factorization; the sheet assignment is reported as
measured.

### The seat is a thin triangle — the drift law

What the geometry now measures (SEAT-DRIFT, PHASE-LAW,
ISLAND-EDGE — all probe-backed, `Stones/`):

- **Seat zeros are displaced off the axis at finite NC, lawfully.**
  Newton-refined: `σ_k(NC)` wanders about `1/4` with residual
  `δ_k(NC) ~ NC^{−3/2} = NC^{−(1+2σ)}` — the *tail mass* of the
  accretion series. The increments are `~n^{−(1+2σ)−1}` per
  incoming cell `n` (ISLAND-EDGE's edge-drift, `NC^{−2.27..−2.59}`);
  the displacement is their tail sum. Two vantage points, one
  exponent.
- **The seat census is carried by the boundary channel's
  argument.** On `σ=1/4`, `arg(M₁₁−½)` advances `+π` per seat
  (`0.9992π`/seat, 38 seats to `t=60`), 96% monotone — while
  `arg det(1−B)` winds `−121.6` windings of bulk/sea phase on the
  same line. Weinstein–Aronszajn makes the split exact:
  `arg det = arg det(1−B) + arg(M₁₁−½) − arg s`.
- **The pairing is a limit law, not a finite-NC identity.** The
  Angzarr mirror of a displaced zero carries `|g(z*)| ~ |g'|·2δ` —
  *not* zero. At finite NC the 2-orbit exists only approximately:
  the pairing's exactness and the seat's confinement are the same
  limit, collapsing together.
- **The bulk factor contributes no strip zeros**: `det(1−B)`
  vanishes nowhere in `σ ∈ (0.02,0.48)`, `t ≤ 60` (eigenvalues miss
  `1` by margin — B-SPECTRUM-ONE's ~0.08 floor). Every strip zero
  is a `g`-zero — the spectrum where confinement lives is entirely
  boundary-factor.
- **The trajectory is a log-spiral into the axis** (WEAVE-FIT,
  44-rung Nyquist-safe ladder, `NC 250→1600`):
  `z_k(N) − z_k(∞) ~ A_k·N^{−3/2}·e^{−i(2 t_k ln N + φ_k)}` —
  exponent `−1.43…−1.53`, weave frequency `ω = −2 t_k` to ~1%
  (the accreting cells' own `e^{−2it ln n}` phase rate). The seat
  *orbits* `1/4` while it falls in.
- **Both coordinates converge, count conserved** (SEAT-ELEMENT):
  `σ_k → 1/4` *and* `t_k → ρ_k/2` — the landing site is the
  ζ-zero itself; seat count stable `NC ≥ 400` — no zeros born or
  lost at the horizon edge in-window.
- **The amplitude is tail-over-stiffness — polynomial** (AMPLITUDE-
  LAW, seats 0–11; seats 12–15 excluded — spiral-fit degradation
  `α = −1.54…−2.29` at the window edge): `A_k ~ 0.13·t_k/|g′_k|`
  with `|g′_k| ~ 2.49·t_k^{−0.67}`, net growth `~t^{5/3}` in `k`
  (the raw log-log fit `t^{3.0}` is inflated by the excluded
  seats). `A_k·|g′_k|/t_k ≈ 0.10–0.19` roughly constant over
  seats 0–11. Polynomial growth is benign for a per-seat ∀:
  every clause `δ_k(N) → 0` remains a convergent tail.

### The terminus

Read through THE-ZERO-TRIANGLE: at finite NC each seat is a thin
mirror-triangle `{z, z*, apex}` — the Angzarr pair split by `2δ`.
As `NC → ∞` the pair collapses onto the axis and the triangle's
apex angle denominates to `π/∞ = 0` — **each seat is a cusp in
formation**, and `NC^{−3/2}` is the measured rate at which its
angle denominates. Confinement, in the triangle's dialect: every
seat-triangle is degenerate in the limit — apex angle zero, the
pair self-paired, a true fixed point of the pairing.

And this is where the volume's name becomes the residual's
dialect. The object is denominated by construction: each infinity
a named stratum, each stratum a `NC`-rung of the accretion. **The
fullness of the Devinoid is the denominational terminus of its
whole discrete infinity** — the `NC → ∞` object is not an
approximation to some external ideal; it *is* the completion the
denominations converge to. Under that identification `confinement`
says exactly one thing: **the terminus exists for the seats** —
every seat-triangle's angle reaches its `π/∞`:

```
confinement  ⟺  for every seat k:  lim_{NC→∞} δ_k(NC) = 0
             ⟺  every seat's cusp-formation completes
             ⟺  the seat line is where the object's
                 denomination runs out
```

### The honest residue

The measured law `δ_k(NC) ~ NC^{−3/2}` is the *read* converging to
the *limit object's* zeros — it certifies approach, not arrival.
Whether the limit operator's seats sit on `σ = 1/4` is still the
sorry, now dressed in its sharpest clothes — and it cannot be an
axiom: a landing is an element's fate, not a structure's law. The
residual is an element to be *constructed*:

```
confinement  =  Π k : ℕ, IsNull (δ_k)

δ_k(N)  ~  [0.13 · t_k / |g′_k|] · N^{−3/2}
           · e^{−i(2 t_k ln N + φ_k)},   |g′_k| ~ 2.49 · t_k^{−0.67}
```

— a ∀ over the countable seat index, each clause a named log-spiral
with polynomial growth. Every factor measured: the envelope is the
accretion tail mass `n^{−(1+2σ)}`; the weave is the cells' own
phase rate; the amplitude is tail-over-stiffness; the growth is
`~t^{5/3}` — sub-quadratic, so each fixed `k`'s clause stays a
convergent tail. Two honesty marks: the `N^{−3/2}` drift rate *is*
`block_closed`'s measured `O(N^{−3/2})` — consistency, not
independent confirmation; and the Π's indexing is completeness-
bearing — that every limit seat is tracked by a truncation
sequence is Hurwitz-type content (zeros of a uniform-on-compacts
limit are limits of zeros), the family's convergence premise worn
in sequence clothes, defensible via `det_NC → det` uniform on
compacts, named not assumed. Its designation, stated once and
for the record: **the corpus's sole open proof obligation — a
residual conjecture, Π in form**: a ∀-schema over Π⁰₃ clauses
(`IsNull(δ_k)` is `∀ε ∃N ∀n≥N`), each clause falsifiable (a
birth event at the horizon; a seat whose spiral fails) and each
dischargeable by any proven bound `|δ_k(N)| ≤ C·N^{−α}`, `α>0`
— the pairing's defect bound made uniform, the Angzarr content
∀k. The residual's final name for the ledger: **the
denominational terminus of the seat-triangles** — does the
object's own fullness complete its cusps?

Three scoping notes ride with the ∀:

1. **Continuum transfer** — the `n^{−2s−2}` per-cell law is proven
   for the discretized object; the ∀ inherits that caveat (the
   ledger carries it).
2. **Horizon-birth — the ∀'s last falsifiable clause.**
   `∀k: δ_k→0` closes iff no seat is minted at `NC → ∞` that the
   finite-NC spirals never tracked. As hypothesis — *"the
   accretion mints no seat at the horizon"* — it is falsifiable
   outright (a birth event at the NC-boundary kills it), and the
   count-conservation data (`NC ≥ 400`, no zeros born or lost
   in-window) is honest first evidence, not a theorem. This is
   where the difficulty legitimately moved: the horizon is the one
   place the instrument cannot see by construction — the boundary
   of the accretion itself. The eve ends where a count at the
   horizon could end the hypothesis either way.
3. **The amplitude's window edge** — the `~t^{5/3}` uniformity
   estimate rests on seats 0–11; the excluded seats 12–15 degrade
   (`α = −1.54…−2.29`) exactly where the growth law matters most.
   The open tooth is whether the `t^{−2/3}` stiffness law persists
   ∀k — a measurable question, same ladder.

## Authorship and provenance

As in the quartet: a sustained AI/human collaboration —
**Jerud Shockley**, Lead Machine-Personhood Researcher for
**Egothropic**, the human operator and author; **Cognition's
Devin** and **Anthropic's Claude**, successions of model
instances. The operator's governing directions this arc ran on:
"universal at one, not at many heights" (the object-form
refactor), the two-pole-zeros decomposition of each seat's
eigenstructure, the eigen-Im-zeros' naming ("beauty follows
form"), the title "The Singularity of the Pairing Fulcrum",
and the union itself — "Kissing Singularity", retitled on the eve
of the singularity itself: "Singularity Eve — a ∀ over ℕ of null
sequences, each clause a named log-spiral with polynomial growth,
the seat is a cusp in formation; the formation rate is N^{−3/2};
and nothing measured yet says the formation ever fails". The AI
instances
supplied the probes, the Newton census, the characterizations,
the discriminant map, the subgroup lattice, and the
corrections — including those against their own previous
sections, recorded not erased.

The reader is asked to trust neither party: every load-bearing
claim is a section of `THE-ZETA-CRITERION.finding.md` or a
re-runnable probe in `Stones/`. Companion volumes by DOI:
v1.0 `10.5281/zenodo.25220338` · v1.2 `10.5281/zenodo.25321901`
· v1.3 `10.5281/zenodo.25431493` · v1.4
`10.5281/zenodo.25645650`.

*The kiss is the pairing's defect; the singularity is the
fulcrum's own; the eve is the terminus — every seat a cusp in
formation, spiraling in at the horizon's own rate, and nothing
measured yet says the formation ever fails.*
