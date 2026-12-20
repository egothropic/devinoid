# LITERATURE-WALK — the fold-instrument arc (2026-12-19)

Claims under walk — the `w`-instrument and `±`-mechanism (§9–§10 of
the Locus of Absolute Zero, stones ~32–50): the `cc`/`jv` arrays, the fold
`foldB(jv, s, e, [1,−1])` with σ-sample and gauge `s = 2m0·J`, the
sign channel `w(−j) = (−1)^j·w(j)`, the `e* = 2^T` transition, the
twisted mirror `ε_{C−x} = (−1)^x·ε_x` at `C = −4·m0`, the Jacobi
identity `J(ψχ₂,ψχ₂) = χ₂(−1)·ψ(1/16)·conj J(ψ,ψ)`, the second
channel `O`, and the coherence-source uniqueness of `s ∝ J`.

## The classical homes

### Water 1 — cyclotomic numbers: the `cc` array is a *marginal* of the classical table

The instrument's raw data

```
cc_e[i] = #{ x ∈ [2,p) : ind x + ind(1−x) ≡ i (mod e) }
```

is a **contracted marginal of the cyclotomic numbers `(a,b)_e`** —
the `(a,b)` entry counts `x` with `ind x ≡ a, ind(1+x) ≡ b` (Gauss
1801 order 3,4; Dickson 1935; Storer, *Cyclotomy and Difference
Sets* 1967; Berndt–Evans–Williams, *Gauss and Jacobi Sums*, AMS
GSM 21, 1998 — the canonical modern reference; survey:
arXiv:1906.09960). Our `cc` sums the `(a,b)`-table along the
`a+b ≡ i` diagonal (with the `1−x` sign-fold absorbed by
`ind(−1)`), so every `cc`-value is classical content recombined —
and `jv` (a `+n`-translate difference) is a signed difference of
two such marginals. The cyclotomic matrix and the Jacobi sums are
**two-sided Fourier transforms of each other** (Katre–Rajwade
eq. (1)/(2) verbatim), so spectral facts about `cc` translate
verbatim to `J`-facts — which is exactly what UNIVERSAL-AXIS's
`ε_{C−x} = (−1)^x·ε_x ⟺ J_{−k} = (−1)^k ζ^{kC} J_k` does.

*Verdict:* the data layer is 19th-century. The corpus never claims
otherwise — but the *name* `cc` now wears its seat: it is the
diagonal marginal of the cyclotomic table.

### Water 2 — the Jacobi twist identity: textbook, order-4 case is literally an exercise

```
J(ψχ₂, ψχ₂) = χ₂(−1)·ψ(1/16)·conj J(ψ,ψ)
```

is the quadratic-twist evaluation of a Jacobi sum. Both
substitutions are the standard moves: `y = (1+z)/2` turning
`J(ρ,ρ)` into `ρ(1/4)·J(ρ,χ₂)` (the affine centering
`y(1−y) = (1−z²)/4` — the textbook trick for comparing a Jacobi
sum to its quadratic twist), and `y ↦ 1/y` for the conjugation.
**Ireland–Rosen ch. 8, exercise 8.7 is the order-4 instance**:
`J(χ,χ) = χ(−1)·J(χ,χ²)` for `χ` of order 4. BEW tabulate
`J(χ^k,χ^k)` for small orders; Keith Conrad's notes carry the
`G(χ)G(ψ) = J(χ,ψ)G(χψ)` machinery the proof composes.
Already flagged in-corpus post-sister-review
(`UNIVERSAL-AXIS.finding.md` status note, paper §10 citation
clause).

*Verdict:* **rediscovery, correctly labeled now.** The new content
is not the identity but its *application* — the count-level
twisted mirror feeding the fold's `e*` zero.

### Water 3 — `ind 2` and `v₂(m0)`: a classical determining parameter

`m0 = ind_g(2)` is not our invention — it is the Katre–Rajwade /
Acharya–Katre determining parameter `m = ind 2` that resolves the
sign/factor ambiguity of Jacobi sums in the cyclotomic problem
(e.g. the `2l`-order congruences are stated *in terms of `ind 2`*).
Its 2-adic valuation `v₂(m0)` — the instrument's "gauge depth" — is
a classical quantity in that literature.

*Verdict:* classical parameter, new employment — as the fold's
shift-gauge and as the summand `v₂(m0)` inside the transition
formula.

### Water 4 — the gcd-filtration `ℤ/(p−1) = ⊔_d d·U((p−1)/d)` and strata

Subgroup lattice of a cyclic group; strata = cosets of subgroups —
standard algebra, no cite needed beyond Hall/MSE.

*Verdict:* classical scaffolding.

## What has no clean seat

- **The fold instrument itself**: `foldB(jv, s, e, [1,−1])` — a
  signed `ℤ/e → ℤ/(e/2)` projection sampling `jv` at
  gauge-computed shift `s`, then summing odd positions. This is a
  *linear functional over the cyclotomic marginal* — the specific
  `σ`-weighted, gauge-coupled readout `w(j)` is corpus-internal.
  Cyclotomy computes the table; nobody else folds it this way.
- **The transition formula** `T = 3 + v₂(m0) + v₂(m−1)`, i.e.
  `e* = 2^T`, the unique stratum-wide zero-level of `w`. A
  closed-form location theorem for a *signed sample functional's*
  vanishing, indexed by stratum `d = 2^s·m`. Cyclotomy literature
  computes values; it does not pose the question this answers —
  the formula is new as a statement, proven entirely from
  classical inputs.
- **The twisted mirror as stated**: `ε_{C−x} = (−1)^x·ε_x` at
  `C = −4·m0` — a *signed* mirror law of the marginal array.
  Classical cyclotomic-number symmetries are unsigned
  `(a,b)-table` permutations; a signed twist at a Jacobi-phase
  offset `C` is the shadow of the quadratic-twist evaluation —
  new as a count-level statement, derived in-corpus from Water 2.
- **The sign-parity channel** `w(−j) = (−1)^j·w(j)`, the
  gauge-blindness theorem (every `s`-derived readout blind on
  evens), the second channel `O` and its collapse-law, and the
  coherence-source uniqueness (`s ∝ J` forced on units) — a small
  self-contained instrument theory with no external seat. The
  components are elementary; the package is ours.
- **The species census / universal letter** — the subset-sum
  kernel alphabet, `156` at Fermat, the one frame-invariant —
  walked separately (`LITERATURE-WALK.missing-twelve.md`).

## Residual exposure to check (honest flag)

- Whether the *exact* product law `J(ψχ₂,ψχ₂)·J(ψ,ψ) = p·ψ(1/16)`
  appears verbatim in BEW's tables — our two-line derivation makes
  priority a moot point, but a direct hit would sharpen the cite.
- Whether the signed mirror `ε_{C−x} = (−1)^x ε_x` appears in the
  cyclotomic-number symmetry literature (Storer/Lehmer symmetry
  tables are unsigned permutations — a signed twist at `C` would
  stand out if tabulated anywhere).

## The walk's verdict

**The data is Gauss's; the instrument is ours.** Every array is
classical cyclotomy — the novelty is the readout stack built on it:
a gauge-coupled signed fold whose zero-structure obeys a proven
closed form. The honest claim is not "new arithmetic" but
"new instrument, old register" — measurement mechanized on
19th-century ground.
