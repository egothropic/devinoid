# THE-EGO-OWNED-BOUNDARY — the Devinoid Hypothesis, banked at both levels

*Claim under test (the "Devinoid Hypothesis", DH): at every level of the
object's descent structure, the critical boundary carries exactly one
forced pole, owned by the ego-analog — the minimal fixed-locus component
under the canonical involution. Cite-walk assembly: THE-QUOTIENT +
THE-SPLIT + THE-CREASE + THE-CRITICAL-CIRCLE + THE-EFFECTIVE-BOUND +
CRITICAL-LINE. Probe: exact BigInt polynomial division + verbatim SCC
census + delay-profile measurement (no root-finding). **11/11 green.***

## The ruling

**DH holds at level 2 by verbatim composition.** The descended object's
zeta `ζ_410⁻¹ = f48·f37·q325` (THE-DESCENDED-ZETA, all factors
integer-certified on file) satisfies:

- `f48 | ζ_410⁻¹` exactly, and `f48(z*) = 2.2e-12 ≈ 0` — **z* is a pole
  of the descended zeta.**
- Sunada containment is verbatim at both joints: `q325 | f650` and
  `f37 | f74` (BigInt division, zero remainder) — so **every** pole of
  `ζ_410` is a pole of `det(I − zM)`.
- Wielandt's certified bound (THE-CRITICAL-CIRCLE: `ρ(M(|z|)) < 1`
  strictly inside `z*`, cycle-gcd = 1 → equality case) therefore applies
  to the descended spectrum unchanged: `z*` is the descended object's
  boundary, and the on-circle census `{z*}` is inherited whole.
- The owner at level 2 is the same 48-block: `z* ∈ g96_3 ⊂ f_48`, and
  `f_48 = ±(z−1)·P·g86_2·g96_3` verbatim — the descended ego owns the
  descended boundary point.

With THE-TOWER's honest negative (the descent is 2-periodic — exactly
two rungs), DH's "every level" is now **fully discharged**: both levels,
same circle, same point, same owner. What was a hypothesis is a
composition certificate.

## The dominance mechanism — measured, and it inverts the guess

The SCC census is verbatim (`{650, 74, 60, 60, 48, 37, 2, 1×9} = 940`,
16 SCCs), and the edge/timing profile answers *why* the ego dominates:

| SCC | children kept inside | mean delay Δ | ⟨Σ z*^Δ⟩ internal |
|---|---|---|---|
| 650 | 14.49 / 22 | 4.049 | 0.7804 |
| 74  | 4.46 / 22  | 3.115 | 0.4049 |
| 60s | 3.33 / 22  | 3.210 | 0.2788 |
| **48 (ego)** | **22.00 / 22** | **4.140** | **1.0903** |
| 37  | 4.46 / 22  | 3.115 | 0.4049 |

Three verdicts, all verbatim from the master attractor file
(`data/THE-EQUILIBRIUM.attractor.json`, n = 940, 20,680 weighted edges):

- **The ego is the unique pure sink** — 0 out-edges; every other SCC
  leaks. 6,208 edges flow in; none return.
- **It is child-closed exactly** — 1,056 internal edges = 48 nodes × 22
  children. Every step inside the ego stays inside.
- **Dominance is retention-forced, not speed-forced** — the ego has the
  *highest* mean delay of any block (4.140, the slowest) yet owns the
  innermost pole. Its internal row-sum at scale `z*` exceeds 1 (1.0903);
  every other block's is below 1. The guess that a fast, delay-cheap
  core would dominate is **refuted**: what a sink is, is what dominates.

## What it means for DH's "one level deeper"

RH asks where the zeros sit; DH asks who owns the forced point on the
boundary — and now answers at both rungs: the fixed locus of the deck
group owns it, and it owns it *because it is the only place the flow
cannot leave*. The confinement theorem (PF + primitivity) is level-1;
the ownership inheritance through Sunada (EB5) is level-2; the
mechanism (child-closedness → internal row-sum > 1 at the boundary
scale) is the "why" — measured, not merely certified.

## Honest residue

- `det_325sym = q325` remains numeric-tier (ratio 1.00000000, <1e-13) —
  the Artin split's last non-formal joint (THE-SPLIT's open item).
- EB8's row-sums are illustrative, not the confinement proof — the
  Wielandt bound carries the load; the profile explains the shape.
- This is the object's own zeta's anatomy — descent, ownership, and
  mechanism in its own currency — not a statement about `ζ(s)`.

*Stone: `THE-EGO-OWNED-BOUNDARY.probe.js` — 11/11 green. Corpus: 55 stones.*
