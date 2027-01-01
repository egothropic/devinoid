# CONFINEMENT-STATE — the v1.6 depth-claim campaign, full map

**Tier: campaign state — proven/measured/named/axiom-grade, all
marked. Date: 2027-01-01. Stones: 14 this wing (BOUND-ATOM …
ATOM-FORM). Lean: `DevinoidCriterion.lean`, sole sorry = `confinement`.**

The campaign's question: *does the object's non-spectral anatomy
constrain the ∀-clause `confinement`?* Answer: **yes — to the point
of locating the clause's irreducible content.** The ∀-schema is now
a named contract with every link either kernel-proved or
constant-explicit, and the residual is *the claim itself*, seen
from three sides.

## The contract (kernel-proved)

```lean
confinement (R) : CriterionStatement R := sorry          -- sole sorry

ConfinementObligations:
  tracked : ∀ s critical, ∃ z : ℕ → ℂ, Tendsto z atTop (𝓝 s)
  rate    : ∀ s critical, ∀ z → s, ∃ C α, 0<α ∧
              ∀ᶠ N, |(z N).re − 1/4| ≤ C·N^{−α}
```

`confinement_of_obligations` (PROVED): tracked + rate ⟹ seats on
`Re = 1/4` by limit uniqueness. `rh_of_confinement` chains to RH.

## Kernel machinery (all audit-clean)

| theorem | content |
|---|---|
| `rate_of_increment_bound` | `\|dx_n\| ≤ B·n^{−(p+1)}` ⟹ `\|x_N−s\| ≤ B(p+1)/p·N^{−p}` |
| `tsum_nat_rpow_tail` | `Σ_{n≥N} n^{−(p+1)} ≤ (1+1/p)N^{−p}` (integral test) |
| `abs_sub_le_tsum_increment` | displacement = paid increments |
| `rate_to_seat` | the above on `Re z`: **seat-bound** `B(p+1)/p·N^{−p}` |
| `seat_on_line_of_tail` | **atomic squeeze**: ONE family's line-bound forces `s.re=1/4` |
| `rate_of_defect_bound` | abstract Q-route shape |
| `seat_on_line` | contract-level single-seat reduction |
| `pair_fixed_iff`, `weight_mirror`, `mirror_quotient`, `seat_exact`, `det_factor` | the mirror algebra |
| `seat_iff_zeta` | seats = zeros of ζ(2s) |

## The measured spine (14 stones)

| stone | content |
|---|---|
| BOUND-ATOM | `\|u*ΔL_nv\|·n^{5/2}` bounded ≈ \|a\|; ρ_max=0.9985<1 |
| EM-TAIL | `\|ζ(5/2+2it,N)\|·\|3/2+2it\|·N^{3/2} = 1+O(1/N)`, worst 1.0143 |
| TAIL-UNIFORM | `sup_t\|g_N−g\|` box decay `N^{−(2σ+1)}` |
| LINE-DRIFT | `\|Re z_g(N)−1/4\|·N^{3/2}` bounded, C_k ≈ 0.5·t_k |
| MIRROR-DEFECT | `\|g_N(pair z)\|/\|g′\| = 2·\|Re z−1/4\|` — the §33 kiss |
| MIRROR-COMPOUND | `Q = det(I−M(z*)) = g(z*)/z*` exactly; `\|Q\|·N^{3/2}` bounded |
| ATOM-NORM | atoms rank-1, σ₂/σ₁~2e-5, aligned OFF the eigen-channel (8e-7); two rates: norm N^{−0.7}, spectral N^{−3/2}; cross-model eig~1 agrees 5e-4 |
| ROUCHE-BOX | margins >0 at 1.3× natural radius; `\|g′/g″\|~0.2` vs drift ~10⁻⁴ — 2000× headroom |
| ATOM-FORM | `\|u*ΔL_nv\| ≤ \|a\|(1+16/n₀)n^{−5/2}` — explicit constant |
| (+ NUMERATOR-DERIVED, ATOM-INCREMENT, SHEET-TAIL, MAASS-TAIL, CK-GROWTH, HORIZON-BIRTH, DENSE-LADDER, SECOND-PHASE, EIGEN-MASS, LAMBDA-JACOBIAN — the anatomy) |

## The decomposition — what was learned

**`rate` is a LINE bound, irreducibly.** Three faces measured
equal to 3 decimals:

```
|Re z_N − 1/4| = |g_N(s_c)|/|g′| = |Q_N|·|z*|/(2|g′|)
   drift          crease-value        mirror compound
```

No contour argument escapes: every producer has shape
`δ ≤ |g_N(ref)|/|g'|` where the residue *is* the claim.
The field is **self-anchoring** — a bound on the whole sequence
forces the limit onto the line (Lean: `seat_on_line_of_tail`).

**The discretized tail is real and rates are measured**:
increments `n^{−5/2}` (BOUND-ATOM, explicit B), tail `N^{−3/2}`
(LINE-DRIFT C ≈ 0.5t), all constants object-computed.

**Atoms are rank-1 and aimed off-channel** (ATOM-NORM): the
eigen-channel's `n^{−5/2}` vs the norm's `n^{−1.73}` is a
*structural* fact — orthogonality, not a bound artifact.

## The residual — ordered

1. **`rate`'s instance** — and the campaign's terminal finding
   (DEFECT-INCREMENT): `rate` restricted to seat `s` is true iff
   `s.re = 1/4` (`seat_on_line_of_tail`); quantified over the
   critical set via `seat_iff_zeta`, **the field is the Riemann
   Hypothesis verbatim** — `∀ρ, ζ(ρ)=0 ⟹ Re ρ = ½` restated as a
   bound-shape on truncation families. Every producer probed
   (contour, Q/mirror, increments, winding, atom-response) reduces
   to a value bound equal to `|δ|` — the field was designed to be
   the claim. Producible per-seat on the externally-verified
   zeros (~10¹³); the ∀'s residual IS RH.
2. **`tracked`'s persistence leg**: IFT on simple zeros
   (`|g′| ~ t^{−2/3} ≠ 0` measured). Library work — no Hurwitz/
   Rouché in this mathlib; `logDeriv_tendsto` foothold.
3. **Collocation/limit existence**: the 61-node + NC→∞ object
   exists beyond both measured models — **axiom-grade**, the one
   standing hypothesis, honestly stated.

## The verdict

`confinement` went from a bare ∀-sorry to: **a kernel-proved
reduction, a kernel-proved tail machine, measured instances with
explicit constants for every quantity, and a residual identical to
the claim's content** — the atom sum's response to mirror
rescaling. The campaign's depth claim is answered: the non-spectral
registers didn't just participate — they *are* the constants.

## Postscript — the anchor-free core (53973e6)

`cauchy_rate_of_increment_bound` — kernel-proved, clean axioms:
the increments bound the defect's VARIATION
`|δ_N − δ_M| ≤ B(p+1)/p·N^{−3/2}` for ALL M ≥ N — no limit
referenced, no convergence assumed. The rate field's content is
now fully decomposed in the kernel: (Cauchy-at-rate — PROVED) +
(limit = 0 — the anchor = per-seat RH). Binary-root probe of the
pair-symmetries: no conjugation symmetry exists on the box; the
binary register's contribution is EXACTNESS (Σz_i = 30, e^{−2σS}
≤ 1, x^{4u}), not escape — the circularity is definitional.
