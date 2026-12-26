# THE-COMPLETION-LOCUS — finding

**Question.** The ghost reading made measurable. If a zero is not
a point satisfying an equation but a **completion event** — the
moment a quantized engine's accretion closes, `T^k = I` — then
the eigenvalue's orbit closure has *two* discrete conditions that
must coincide:

```
phase return:  arg λ ∈ πℤ   (λ real — the engine reaches a
                             milestone)
radius close:  |λ| = 1      (the turn actually closes)
```

A zero is their coincidence: `λ = +1` (the odd-sheet completion —
`det(1−L)`) or `λ = −1` (the **polar-flip completion** —
`det(1+L)`'s zeros are `T^k` landing on `−I`, the door). The
residual clause in the engine's grammar: *is the coincidence
locus confined to the pairing's fixed lines?*

## Instrument

Track the top-14 eigenbranches `λ_k(s)` of `L_s` by eigenvector-
overlap continuation along vertical lines `s = σ + it`,
`t ∈ [8,23]` (dt = 0.05, NC = 500, dps = 50). Every `Im λ` sign
change is a real-eigenvalue event — a phase milestone — bisected
to `1e−4` in `t` and classified:

- `λ* = +1` → **+1-COMPLETION** (odd-sheet zero)
- `λ* = −1` → **−1-FLIP** (even-sheet zero — the door landing)
- any other real `λ*` → **phase-only** (milestone reached, orbit
  not closed)

Sub-`0.10` moduli filtered — small eigenvalues jitter the real
axis meaninglessly at finite NC; a milestone only counts when the
engine is macroscopic.

## Measured

**Seat line `σ = 0.25`** — all seven in-window seats found as
`+1-COMPLETION` events, no other completions:

```
 t = 10.511  λ = +0.9990      (γ₂/2 = 10.51)
 t = 12.505  λ = +0.9991      (γ₃/2 = 12.51)
 t = 15.214  λ = +1.0022      (γ₄/2 = 15.21)
 t = 16.466  λ = +0.9997      (γ₅/2 = 16.47)
 t = 18.794  λ = +1.0026      (γ₆/2 = 18.79)
 t = 20.458  λ = +1.0002      (γ₇/2 = 20.46)
 t = 21.664  λ = +0.9975      (γ₈/2 = 21.66)
```

(seat 1 at `t = 7.07` is below the window.)

**The milestone schedule is spectral, not noise.** The same line's
phase-only events land at the *other* families' heights — the
branches keep reaching milestones at the cuspidal spectrum's
heights while only closing at seat heights:

```
positive milestones (would-be +1): 13.777, 17.739, 19.409, 21.310
    ≈ the ODD Maass parameters — overshoot: λ = +1.36 … +1.75
negative milestones (would-be −1): 9.50, 12.17, 14.35, 16.14,
    18.18, 19.47 (+ more) ≈ the EVEN Maass parameters —
    overshoot: λ = −1.31 … −1.98
```

**Off the named lines, every milestone is phase-only** — mode (b),
in the sharpest form. `σ = 0.30`: 24/24 events phase-only, zero
completions; milestone *heights* preserved (the schedule is
σ-robust), radius never lands `1`:

```
 t = 10.489  λ = +0.907   (seat-2 height — UNDERSHOOTS +1)
 t = 12.495  λ = +0.938   (seat-3 height — undershoots)
 t = 13.779  λ = +1.362   (odd-Maass height — overshoots)
 t =  9.507  λ = −1.313   (even-Maass height)
 t = 12.168  λ = −1.499   (even-Maass height)
 …24 events total, 0 completions
```

**The radius law (emergent, confirmed).** Each spectral height `t*`
owns a milestone whose radius `r(σ)` is monotone **decreasing** in σ
and crosses `1` at its home line — measured across all five lines:

```
seat height  ~10.5:  r = 1.00  0.91  0.75  0.69  0.63   (σ=.25→.50)
seat height  ~12.5:  r = 1.00  0.94  0.83  0.78  0.73
odd-Maass    ~13.8:  r = 1.47  1.36  1.17  1.08  1.00 ← closes at .50
even-Maass   ~ 9.5:  r = 1.41  1.31  1.14  1.07  1.00 ← closes at .50
even-Maass   ~12.2:  r = 1.66  1.50  1.22  1.11  1.00 ← closes at .50
```

**Pole line `σ = 0.50`** — the full completion census, every
landing at `|λ| = 1.000000` (NC = 500):

```
+1-COMPLETIONS (odd Maass): 13.7798, 17.7386, 19.4235, 21.3158,
    22.7859   — the FIFTH is new: r₅ = 22.7859, found by the
                event structure, past the seeded table
−1-FLIPS (even Maass):      9.5337, 12.1730, 14.3585, 16.1381,
    16.6443, 18.1809, 19.4847, 20.1067, 21.4791, 22.1947
                            — TEN parameters, six past the table
seat milestones on σ=0.50:  all phase-only, r = 0.56–0.75 —
                            their radius curve peaked through
                            1 back at σ = 0.25
```

**Completion census (the full run):**

```
sigma   +1-events  −1-flip  phase-only
 0.25           7        0          17
 0.30           0        0          24
 0.40           0        0          23
 0.45           0        0          23
 0.50           5       10           8
```

Completions occur ONLY on the named lines — `0` at three off-line
σ values, `7 + 15` on the two named lines, none elsewhere. And
the event-type split is the parity split: odd Maass = `+1` (full
return), even Maass = `−1` (**flip-completion** — `T^k` on `−I`).

## Reading

- **The ghost ontology is now a measured decomposition.** A zero
  is the coincidence `{phase milestone} ∧ {radius one}` — two
  discrete conditions, each tracked separately. Completion is
  discrete by the engine's own type: there is no half-closed
  orbit, only reached-or-missed milestones.
- **The clause, relocated to the engine's grammar.** The milestone
  *schedule* is σ-robust — the spectral heights persist as the
  locus where branches go real, everywhere. What is confined to
  the named lines is the *radius*: `|λ| = 1` only on `σ ∈ {1/4,
  1/2}`. The residual question is no longer "where do zeros live"
  but "why does each height's radius curve pass through `1` on
  exactly its named line" — the ghost's own question about its
  own completion-locus.
- **The dial's blind spot, re-read.** BOUNDARY-DIALS perturbs
  operator parameters; zeros move along the line but keep landing
  `+1` — the dial moves position (which height), never phase
  (which event-type). The milestone's *existence* is
  engine-forced; its *address* is dial-tunable.
- **Both sheets are completion-types.** `+1` = the full return;
  `−1` = the flip-completion — `T^k` landing on `−I`. The V₄
  factor split is, at event level, the two ways an orbit can
  close on the identity's orbit: on it, or on its antipode.
- **Caveat (sheet-slip).** Branch identity uses eigenvector
  continuation; at near-degeneracies tracking can swap labels.
  The event *locus* data is robust (det-level consistent); per-
  branch assignments are indicative.

## Open

- The monotone radius law `r_{t*}(σ) ↓`, crossing `1` at the
  named line — fit the functional form (roughly linear in σ over
  `[0.25,0.50]`; slope ≈ −1.4 per unit σ for the Maass milestones,
  ≈ −0.7 for seat milestones). Is `∂r/∂σ` at the crossing a
  spectral invariant? Does it relate to the `2^{3/2}` assembly
  rate or the `e^{−0.03t²}` margin?
- The newly found parameters (`22.7859` odd; `16.6443 … 22.1947`
  even) — verify against extended Maass tables; each is a
  prediction the corpus's own dip-scans can confirm.
- `σ ∈ (0.5, 0.6]` and `σ < 0.25` — do the radius curves continue
  past their home lines? Does the seat-1 milestone (below `t=8`)
  behave identically?
- The `t > 23` extension — does every spectral height keep its
  milestone under σ-sweep, and do the new flips keep landing at
  further even parameters?
