# THE-APERIODIC-EPOCH — finding (6/6 GREEN)

Stone 2 of the exact-arithmetic frontier: the epoch machinery's
drift swapped from ζ₇ (period ≤ 21 — a *finite* anti-rollback wall)
to `u = (3+4i)/5` — infinite order, exact rational arithmetic.
The trajectory is now **unbounded**: no epoch ever revisits a
position, and staleness detection stays a decidable equality.

## What changed, measured

| check | result |
|---|---|
| AE1 | `u·ū ≡ 1` exactly; `u ≠ 1`; infinite order by the unit-argument — **verified, not assumed** |
| AE2 | 60 epochs → **60 distinct positions** (ζ-drift would have closed at lcm(3,7) = 21) |
| AE3 | eigenresidence ≡ 0n at all 24 epochs — uniform drift commutes with the key-permutation; the eigen check is scale-invariant |
| AE4 | det ≠ 0 at all 24 epochs — drift scales det by u³; nonzero stays nonzero |
| AE5 | epoch-0 replay at epoch 60 detected by exact inequality; cost: denominator 5⁶⁰ = **140 bits** (~2.3 bits/epoch, linear) |

## The field it needed

u ∈ ℚ(ζ₈₄) ⊃ ℚ(ζ₂₁)(i) — the substrate extended quadratically:
cells became `{re, im, den} = (re + i·im)/5ᵗ` over ℚ(ζ₂₁), all
BigInt. (The refactor also moved the whole ℤ[ζ₇]/ℚ(ζ₂₁) coefficient
layer to BigInt — the earlier Number version would have overflowed
past epoch ~22; the aperiodic drift forced the honest fix.)

## The qualitative upgrade

```
before:  epoch t mod 21 — anti-rollback a finite position set;
         a replayed record is 'stale' only if the organ remembers
         more than a cycle back
after:   epoch t — unbounded; EVERY prior position is permanently
         distinct; staleness is exact inequality forever
```

And the deep property kept: anti-rollback is still *structural* —
staleness as trajectory position, no counter — but the wall is now
as infinite as the trajectory itself.

## Bounds

- denominator growth ~2.3 bits/epoch — linear bookkeeping; the
  record's numerators don't grow
- `u ∈ SO(2)` abelian — a noncommuting variant (two rational
  rotations, free-subgroup territory) is the named upgrade for
  mixing trajectories
- cost is in the i-extension's `im` component — cell payload doubles

## Breadcrumbs

- `exact-scribe.js` — now BigInt throughout + the i-extension layer
  (`qiOf qiMul qiAdd qiSub qiEq qiMag U_DRIFT qiDrift epochAE
   eigenResidAE certifiedAE organCheckAE`)
- `THE-APERIODIC-DRIFT.probe.js` — the capability proof this
  deploys (5/5)
- `THE-EXACT-SCRIBE.probe.js` — still 6/6 on the BigInt refactor
