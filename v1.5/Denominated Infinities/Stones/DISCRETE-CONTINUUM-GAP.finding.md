# DISCRETE-CONTINUUM-GAP — where `hpick`'s exactness actually lives

*(Post-KISSING-SINGULARITY re-read, 2026. The paper's own crack
ledger §16 says it in one line: "the continuum limit is
extrapolation, like every census in the corpus." This finding is
that clause sharpened to the Lean contract.)*

## The object split

The corpus's `L_s` is **a continuum operator** (KISSING-SINGULARITY
§1: "the Gauss-map transfer operator `L_s`, Chebyshev-collocated on
`[0,1]` at `M=60`") — the collocation is the *instrument*, not the
object. In Lean, `cardinalFamily.readLim` is the instrument's limit:
`Blim = ∑' n, w_n·bulkR[n]` where `bulkR` subtracts `e0 + y·d0` — the
**collocation functionals** `interpCoef`/`d0`, not `φ(0)`/`φ'(0)`.
Two limits are hidden inside `readLim`:

- **N → ∞ (orbit tail)**: the measured residual, `~N^{-3/2}` — the
  proven `cardinalBlockRes_rate`.
- **M → ∞ (collocation)**: fixed at `M = 60`. The residual is the
  Chebyshev error on the telescoping functions — Bernstein
  `ρ = 3+2√2 ≈ 5.83` ⟹ `~5.8^{-60} ≈ 1e-46` — invisible.

**Measured** (GAP-M-RESIDUAL.probe.py): `|(1−B)h − f₁|∞` is
**identical** at `M = 60, 80, 100, 120` (`3.953e-6` at N=4000) —
the visible residual is purely N-driven; the M-floor is unreachable
by any instrument, exactly as the corpus's M-flatness results imply.

## The entry decomposition — what "one entry carries all" now means

`blockRes = Vt·S·U` has four entries. At the **continuum** `T`:

| entry | status |
|---|---|
| `(0,0) e0ᵀSa` | `= M11` — **definitional** (`blockRes_00`) |
| `(0,1) e0ᵀSb` | `= −1/(2s)` — **theorem** (telescoping, below) |
| `(1,1) d0ᵀSb` | `= 1+1/s` — **theorem** (telescoping) |
| `(1,0) d0ᵀSa` | `= 1` — ⟺ `s·det(1−L) = (M11−1/2)·det(1−T)` |

The paper's reduction-chain line "det(I₂−M₂) = (M₁₁−1/2)/s — **exact
algebra — one entry carries all**" is now literal: the one entry
carrying the factorization's arithmetic is `d0ᵀSa`, the a-pickoff.
It is **equivalent** to the det-identity via the proven
`block_compression` (given the other three entries) — FACTOR-ATTRIB
in a scalar costume.

The telescoping mechanism (PICKOFF-CLOSURE, verified):

  `f_a(y) = (1+ay)^{-2s}`  ⟹ `w_n·f_a(y_n) = (x+n+a)^{-2s}`   — fractional shift
  `g_a(y) = (1+ay)^{-(2s+1)}` ⟹ `w_n·g_a(y_n) = (x+n+a)^{-2s} − a(x+n+a)^{-(2s+1)}`

  **(1−T)f₁ = 2f₁ − 2s·b**,   **(1−T)g₁ = f₁ − 2s·b**
  ⟹ **(1−T)(f₁ − g₁) = f₁**  ⟹  `Sf₁ = f₁ − g₁`, and
  `h := f₁−g₁` has `h(0) = 0`, `h'(0) = −2s + (2s+1) = 1` — the two
  boundary values that close both b-pickoffs.

This IS the "telescoping consequences of the Hurwitz recurrence at
the boundary node" that THE-BOUNDARY-BLOCK.finding.md flagged as
"awaiting derivations" — delivered at the continuum level.

## The gap, precisely

`hpick` (and `spectral_zeros`, `desert`) are stated on
`cardinalFamily.readLim` — the discrete `M=60` object. There:

- `e0ᵀSlim·b` differs from `−1/(2s)` by the collocation residual
  `E ~ 1e-46` — **almost surely nonzero**, hence `hpick` is
  *literally false* on `cardinalFamily.readLim`, by an amount no
  instrument can ever see. It is unprovable (no algebraic reason
  for exactness: `interp h ≠ h` on non-polynomial `h`) and
  uncertifiable (interval methods cannot prove equality to a
  constant).
- `spectral_zeros` (`det(1−L_61)=0 ⟺ ζ(2s)=0`) has the same defect
  — the discrete det's zero locus approximates, does not equal,
  the ζ-zeros.
- `bulk_ne_zero` is **immune** — strict inequalities survive
  spectral-small perturbations.

On the continuum `T`, by contrast: `hpick`'s b-clauses are PROVEN
(telescoping), and `spectral_zeros`/`desert`/`d0ᵀSa` become the
honest analytic frontier — the same tier the paper's §17 table
assigns them (measured/derived), not worse.

## The architectural fork

Three honest encodings, in ascending cost:

1. **Keep `hpick` on `readLim`, documented as continuum-semantics.**
   Cheapest; leaves the contract asserting a statement false at
   `1e-46`. Acceptable as long as `cardinalFamily` is understood as
   the instrument — which is the corpus's actual usage.
2. **Dual contract.** `DevinoidObligations` on a `ContinuumRead`
   (`T : (ℂ→ℂ) →ₗ (ℂ→ℂ)` or a typed function space, `S` a formal
   right-inverse, `blockRes : Fin 2 → Fin 2 → ℂ` the four
   contractions); `cardinalFamily` retains its corpus role —
   *certificate/instrument*, not object. `FredholmDet.lean` is
   already module-abstract (`Module ℂ V`), so the block machinery
   ports.
3. **Full continuum formalization.** Define `T` by its
   defect-subtracted `tsum`, prove `Summable` on a function class
   (the `O(y²)` defect is `cardinalObligationsH`'s `tailD_bound2`
   machinery, already proven for the weights), prove
   `Σ_n (x+n+a)^{-u} = hurwitzZeta`-bridge lemmas (the paper §1
   already flags the `UnitAddCircle` vs real-parameter scoping —
   "asserted at paper level, not yet in Lean"). Then `hpick`'s
   b-clauses are discharged theorems and the block is exact.
   Cost: a function-space development, est. the largest remaining
   engineering item short of `confinement` itself.

## Where this leaves the frontier

The obligations re-tier as:

| obligation | discrete readLim | continuum `T` |
|---|---|---|
| `block_closed` (b-entries) | false ~1e-46 | **proven** |
| `block_closed` (d0ᵀSa) | false ~1e-46 | = det-factorization (deep) |
| `spectral_zeros` | false ~1e-40 | the real hypothesis |
| `desert` | off ~1e-40 | the §6 residue |
| `bulk_ne_zero` | robust | certifiable |
| `confinement` | — | the mathematics itself |

The corpus's epistemology already says the claims are about `L_s`;
this finding pins down **which** Lean object can carry them, and
what the instrument was ever measuring.

---

## UPDATE — fork taken: options 2+3 LANDED (`e224a233`, build green)

`Naturalpi/ContinuumBlock.lean` (721 lines) formalizes the continuum
side directly — the "largest remaining engineering item" turned out
to be one file:

- **`continuumT`**: `T_s : (ℝ→ℂ) → (ℝ→ℂ)` on `Set.Ici 0`, defined by
  the defect-subtracted `tsum` (`contW s φ x n = w_n·(φ(y_n) − φ(0)
  − y_n·deriv φ 0)`). Convergence proven for `LipTwice`-class φ
  (`contφ_lipschitz`/`contφ_deriv_lipschitz` ⟹ defect `O(y²)` ⟹
  summable for `re s > 0`) — reusing the `tailD_bound2` idea.
- **`contV`/`contB`**: the rank-1 boundary column
  `b(x) = ζ(2s+1, x+1)` as `∑' v_n`, `v_n = (x+n+1)^{-(2s+1)}`,
  convergent outright (`2σ+1 > 1`).
- **Telescoping — THEOREMS, not measurements**:
  `contT_contF1 : T f₁ = −f₁ + 2s·b` and
  `contT_contG1 : T g₁ = g₁ − f₁ + 2s·b` (with `contA2` carrying
  the `A₂(x) = ζ(2s,x+2)` zeta-column). Hence
  `contH_resolvent : (1−T) h = f₁` for `h = f₁−g₁`, with
  `contH_at_zero : h(0) = 0`, `contH_deriv_one : h'(0) = 1`.
- **`ContinuumRead` structure**: operator-level read (`T`, formal
  resolvent `S`, `d0` boundary functional) + `blockRes`; theorems
  `contRead_e0Sb : e0ᵀSb = −(2s)⁻¹` and
  `contRead_d0Sb : d0ᵀSb = 1+s⁻¹` — **the two b-pickoffs are closed
  inside the contract**.
- **a-pickoff stays open**: `d0ᵀSa = 1` reduces to `d0ᵀSA₂ = 0`
  (via `contA1_eq : a = f₁ + A₂`), i.e. to the det-factorization
  `s·det(1−L) = (M11−1/2)·det(1−T)` — det-level content, as the
  table above predicted.

**Domain note**: `T` is defined on `x ∈ Ici 0` — the telescoping
identity `w_n·f₁(y_n) = w_{n+1}` fails for `x < −1` (negative-base
cpow phases); the corpus's bulk domain is `x ≥ 0` anyway.

**What remains for full option 3**: the `hurwitzZeta` bridge
(`contA2 x = hurwitzZeta 2 (x+2)`-form lemmas — mathlib's
`UnitAddCircle` scoping flagged in the paper §1), and a
`ContinuumRead → DevinoidObligations` discharge lemma wiring the
continuum pickoffs into the canonical contract. The discrete
`cardinalFamily` keeps its instrument role unchanged.

## UPDATE 2 — dual contract + Hurwitz bridge (`8c14289f`, `99abb413`)

The wiring layer landed:

- **`ContinuumObligations`**: the continuum twin of
  `DevinoidObligations`. `bulk_ne_zero` is baked into the read (the
  resolvent field IS the bulk invertibility); `block_closed` shrinks
  to the single named `a_pickoff` (`d0ᵀSa = 1`); `spectral_zeros`
  appears in compressed seat form (`M11 = ½ ⟺ ζ(2s) = 0`); `desert`
  on the family `M11`. `cont_block_closed` discharges the entrywise
  block equality from `a_pickoff` alone.
- **`contB_eq_hurwitzZeta`**: `contB s x = hurwitzZeta x (2s+1) −
  x^{-(2s+1)}` for `0 < x ≤ 1`, `σ > 0` — mathlib's
  `hasSum_hurwitzZeta_of_one_lt_re` + tsum shift. The paper §1's
  flagged gap is closed for the b-column. (The w-column needs
  `2σ > 1` — outside the window — consistent with the telescoping
  proof cancelling `Σ w_n` pairwise rather than summing it.)

Contract status at the continuum read: `block_closed` = 1 named
scalar (`a_pickoff`, det-level); `spectral`/`desert` measured-tier;
`bulk` structural. Everything else is theorem.
