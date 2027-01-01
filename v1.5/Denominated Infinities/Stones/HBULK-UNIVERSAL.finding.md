# HBULK-UNIVERSAL — the ∀-window clause: cost analysis for certification

**Stone:** `hbulk` — `∀ s, 0 < Re s < 1/2 → det(1−Blim(s)) ≠ 0`.
What would it actually take to lift it from measured to certified?

## The measurement that decides the route (`/tmp/hbulk-measure`, N=500, dps 50)

| s | |det(1−B)| | ‖S‖∞ | ‖B′‖∞ | \|tr(S·B′)\| = \|d log det/ds\| |
|---|---|---|---|---|---|
| 0.25 | 0.135 | 2.97e5 | 9.9e4 | **4.08** |
| 0.25+2i | 1.33 | — | — | **0.68** |
| 0.25+4i | 4.09 | — | — | **0.55** |
| 0.25+7i (≈seat line) | 4.91 | — | — | **2.86** |
| 0.25+7.07i | 5.03 | 9.9e3 | 1.3e4 | — |
| 0.1+2i | 1.33 | 4.5e4 | 1.9e4 | — |
| 0.45+54i | 566 | 7.1e3 | 2.0e4 | — |
| 0.05+54i | 2.9e6 | 6.9e3 | 7.0e4 | — |

## Route verdicts

1. **Norm-ball covering — DEAD.** `ρ < (‖S‖·‖B′‖)⁻¹ ~ 1e-9` to `1e-11`.
   The ∞-norm reads the cancellation inside `S` (entries ~1e4, `‖B‖~4e4`)
   — it is not the det's geometry. Needs ~10¹⁸ certificates: impossible.
   Same reason interval-`s` enclosure fails: `‖S‖~1e5` amplifies any
   `s`-box width into a non-invertible residual.

2. **Argument principle — FEASIBLE, the recommended path.**
   `|d log det/ds| = |tr(S·B′)| ~ 0.5–4` measured — the trace cancels
   the same way `det` does; the log-det's true variation is `O(1)` per
   unit `s`. Boundary sweep of the measured box
   `{0.05≤σ≤0.45, |t|≤54}` (~217 units) at step ~0.1 (10× safety vs
   arg-jump `|dlog|·step < π`): ~2·10³ pointwise `det≠0` certs
   (~30–60s each sharded — overnight batch, not in-session).
   Between-sample `|dlog|` control: bound
   `|d/ds tr(SB')| = |tr(SB'SB') + tr(SB'')|` — interval-tight at
   sample points (interval arithmetic does NOT inflate the trace —
   widths ~1e-25), extends per-segment with second-order margin.

3. **Spectral tracking — the corpus's own nominated route**
   (`BULK-NE-ZERO`: "a statement about the orbit-sum's eigenvalue
   lattice"). `λ_j' = (w_jᵀB'v_j)/(w_jᵀv_j)` — same objective smallness
   expected; near-1 gap is `0.08–0.65`. Same batch scale as (2).

## The remaining mathematical gaps (not compute)

- **`|t| → ∞` tail — the host's ∞-floor, not a tail.**
  `x^{-2s} = x^{-2σ}·e^{-2it log x}` splits valuation (decays —
  the finite-place posture) from unit (`e^{-2it log x}` — norm 1,
  rotates forever). The never-decaying part **is the corpus's own
  host posture**: `B = (−1,−1|ℚ)` ramified at `{∞,2}` — the 2-place
  carries the quantum (the carry step, the descent); the ∞-place is
  compact (definite quaternions, norm-1 units, S³) — **rotation
  without decay is what the ∞-place IS**. Formally:
  `det(1−Blim(σ+it))` in `t` is a Dirichlet series → Bohr
  almost-periodic function; the `t`-line is dense in the Bohr
  compactification — a compact group on which *nothing decays,
  everything equidistributes*. The ∀-question there is therefore
  **Jessen-type** (zero-density of almost-periodic Dirichlet series),
  and AP gives no free bound: ζ itself is AP in its strip and has
  zeros. The measured `|det|` growth with `|t|` (566 at 0.45+54i,
  2.9e6 at 0.05+54i — resonant near ζ-seat lines `t = Im ρ_k/2`) is
  mean-motion data, not a bound. Correct frame for the tail:
  certified-nonvanishing on a compact fundamental domain CANNOT close
  an AP function's line — the ∀ at large |t| belongs to the
  continuum `T`'s compact symmetry / mean-motion machinery.
- **`σ → 0⁺` and `σ → 1/2⁻` edges:** `B(s)` extends continuously
  (`bulkR ~ n^{-2}` makes entries `Σ n^{-2σ-2}`, convergent for
  `σ > −1/2`) — so open-window ≠0 follows from closed-strip ≠0 plus
  edge continuity; but the edge `σ=0` line itself needs its own cert.
- **The open-window ∀ on `readLim` is genuinely an operator-theory
  statement** — the right home for the claim is the continuum `T`
  contract (dual-contract architecture), where `1 ∉ spec(T_bulk)`
  should follow from the resolvent theory rather than box-counting.

## What is certified now

Pointwise `det(1−B(s)) ≠ 0` is a ~30s interval cert at any `s`
(Rump on the orbit-sum entries — the CERT-EBDERIV pipeline minus the
EM columns). `desert`'s `hInvlim` at `s=½` is this cert + the
summable-tail correction (`bulkR_unif_bound` gives the `n>4000` tail).

**Tier:** cost analysis + boundary-case decomposition; no new
certificate run. `hbulk` remains measured (∀-in-window) with
certified points banked at `½` and `ρ₁/2`.
**Instrument:** `/tmp/hbulk-measure.py` (attach on next commit run).
