# RAMIFICATION-CONTROL — the law's negative test (6/6)

**Probe:** `node RAMIFICATION-CONTROL.probe.js` (6/6) — norm-image +
parent-fiber census mod 1024 for four quadratic rings at `p = 2`,
one per ramification type.

**Verdict:** the denominational tree appears **iff the place is
ramified**. The cut type discriminates ramification exactly:

| ring | `2` is | norm | cut | branching |
|---|---|---|---|---|
| `Z[i]` | **ramified** `e=2` | `a²+b²` | `u ≡ 1 mod 4` within every stratum | `2M` interior, `M` at `j ≡ 0 mod M/2` |
| `Z[√−2]` | **ramified** `e=2` | `a²+2b²` | `u ≡ 1,3 mod 8` within every stratum | `2M` interior, `M` at `j ≡ 0 mod M/4` |
| `Z[(1+√5)/2]` | inert `e=1,f=2` | `a²+ab−b²` | none — even strata whole, odd empty | `3M/2` uniform |
| `Z[(1+√17)/2]` | split | `a²+ab−4b²` | none — surjective | `512..5120` non-uniform |

## What this makes precise

- **The tree's shape is universal; the cut's address is the ring's
  own character.** Both ramified rings halve every stratum —
  `Z[i]` by `u ≡ 1 mod 4`, `Z[√−2]` by `u ≡ 1,3 mod 8` (different
  index-2 subgroups of `(Z/8)*`, i.e. different Hilbert-symbol
  kernels — the norm character *is* the cut).
- **Boundary depth is ring-specific**: `Z[i]` degenerates at
  `j ≡ 0 mod M/2`, `Z[√−2]` at `j ≡ 0 mod M/4`; `Z[ω]` only at `{0}`.
  `j = 0` always carries `M`.
- **Inert is a different crystal**: strata alternate whole
  (norm doubles valuation `v(Ng) = 2v(g)`); uniform `3M/2`.
- **Split has no structure at all**: full cover, fibers vary with
  divisor structure (the product map).
- **Correction folded in**: the Gaussian image's closed form is
  `{2^k u : u ≡ 1 mod 4} ∪ {0}` — the cut is `u mod 4` at *every*
  valuation, not the textbook `{4^k·m} ∪ {≡2 mod 8}` (which misses
  43 deep odd-valuation classes).

## The law, falsified-tested and surviving

> **At a ramified quadratic place, Norm discharges a two-seeded
> self-similar tree: an index-2 cut inside every stratum (the
> norm character), uniform 2M interior branching, and ring-specific
> boundary degeneracy. Unramified places do not mint the tree.**

The halving is local CFT's index-2 norm group; the constructive
anatomy (cuts, seeds, branching constants, boundary depths) is the
corpus's measurement.
