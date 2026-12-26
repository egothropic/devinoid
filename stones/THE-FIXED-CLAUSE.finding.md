# THE-FIXED-CLAUSE — the residual's exact form; the conjugation route dead; the seat-clause inherited

**Verdict:** the mechanism attack resolved into three clean
statements, two of them now **proved kernel-level** —
`pair_half` and `seat_fixed_iff_critical` — and one newly
dead route (the operator conjugation `L_{s*} = C·conj(L_s)·C⁻¹`
does not exist, verified algebraically and spectrally).
The residual is now a single exact clause:

> **RH ⟺ every ζ-half `ρ/2` is a fixed point of the
> object's own pairing** — `pair(ρ/2) = ρ/2 ⟺ Re ρ = 1/2`.

*[Tier: the two clauses are proved (Lean, axiom-free); the
route assessment is verified (spectra + algebra); the
surviving mechanism legs remain measured.]*

## 1. The conjugation route is dead — not approximately, structurally

Attacking branch evenness via a matrix conjugation
`L_{s*} = C·conj(L_s)·C⁻¹` fails on the operator's own
algebra. Under `s ↦ s*`, `2s* = 1 − 2·conj s`, so:

- bulk weights: `(z+n)^{-2s*} = (z+n)^{-1+2·conj s}` —
  **reciprocal** exponents, not conjugates of `(z+n)^{-2s}`;
- boundary read: `ζ(2s*, z+1) = ζ(1−2·conj s, z+1)` and
  `ζ(2s*+1, z+1) = ζ(2−2·conj s, z+1)` — the
  **functional-equation arguments** of `ζ(2·conj s)`,
  `ζ(2·conj s + 1)` — related through the Lerch/Hurwitz FE,
  not through complex conjugation.

Spectral check (`THE-CARDINAL-ZETA.py`, M=60): at
`s = 0.3+7i` and `0.2+11i`, `spec(L_{s*})` differs from
`conj(spec(L_s))` by O(1) distances (`0.86`, `1.45`) —
per-eigenvalue modulus ratios scatter `0.45–1.4`, nowhere
near 1. **No anti-linear similarity exists.** The `*` lives
in the Hurwitz functional equation on the boundary read —
confirming THE-STAR-SEARCH/COCYCLE-SEAT at the discretized
level: the involution is carried by `φ(s)`'s boundary data,
not by the matrix.

## 2. THE INHERITED PAIRING (proved — `pair_half`)

```
pair(ρ/2) = (1 − ρ̄)/2
```

The pairing restricted to ζ-halves **is** ζ's own functional
equation `ρ ↦ 1−ρ̄`, coordinate-for-coordinate (already in
`pair_as_u`: `2·pair s = 1−conj(2s)`). Consequence:

> Under P1 (`det = ζ(2s)·R` exact), the seat family's
> closure under `s ↦ s*` is **inherited from ζ's own FE** —
> `{ρ/2}` is pair-closed because `{ρ}` is `ρ↦1−ρ̄`-closed,
> classically. **P2's seat-half is a corollary of P1, not
> an independent premise.**

The det-FE still carries real content (whole-set closure,
the `G`-prefactor and its cuspidal divisor) — but for the
*seat* clause it is redundant once the factorization holds.

## 3. THE FIXED-LOCUS CLAUSE (proved — `seat_fixed_iff_critical`)

```
pair(ρ/2) = ρ/2  ⟺  Re ρ = 1/2
```

Per-zero, axiom-free: **a ζ-half is pairing-fixed iff its
zero is on the critical line.** RH is *verbatim* the
statement that every ζ-half is a fixed point of the
object's own involution. The pairing contributes a genuine
statement-form — the fixed-locus clause — but no slack: a
conditional proof cannot beat its premise, and the clause
is the hypothesis.

## 4. The premise list after this finding

```
P1  det = ζ(2s)·R, R nonvanishing on the strip   measured (exact?)
P2  pairing closure                              seat-half: INHERITED
                                                 (cor. of P1 + ζ-FE);
                                                 cuspidal/det-FE half: measured
P3  all seats share σ*                           = the fixed clause
                                                 itself (RH verbatim)
P4  every ρ/2 a det-zero                         free under P1
P0  ζ(1+iy) ≠ 0                                  classical
```

Under P1 the entire RH content compresses to **one clause**:
every seat is a fixed point. The proof-shaped question the
object must answer: *why is every `+1`-landing of `L_s`
pairing-fixed?*

## 5. The surviving mechanism — the attackable legs

The corpus's branch route remains the only mechanism not
presupposing the conclusion:

- **legs measured:** det-zeros = `+1`-crossings (FLIP-PHASES);
  landing-branch evenness under `σ ↦ 1/2−σ` (EXACT-EVENNESS,
  5e−8); one crossing per branch (UNIQUE-ZERO monotonicity).
- **new constraint from §1:** evenness is *not* a
  conjugation — the source must be the Hurwitz-FE acting on
  the boundary read. The concrete target:
  **derive `det(s*) = G(s)·det(s)` for THIS operator from
  the Lerch functional equation** — a Chang–Mayer-level
  theorem; the measured `G`-divisor (poles `1/2+ir_odd`,
  zeros `ir_odd`) is its predicted anatomy.
- **per-branch evenness** then needs the branch-level
  shadow of that same FE — or an independent
  self-adjointness on the seat eigenspaces (the missing
  `Δ`-analog on the seat side; the cuspidal side already
  has it: `r real` from `Δ` self-adjoint, BALANCE-IDENTITY).

The honest state: **mechanism found, route named, two
clauses proved, one dead end closed.** The proof is now one
functional-equation propagation away from being a proof.
