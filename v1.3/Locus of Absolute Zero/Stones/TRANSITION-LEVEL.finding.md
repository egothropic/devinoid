# TRANSITION-LEVEL — the closed form for where ±-coherence dies (4/4)

*Stone #41 of the v1.3 "Universal Letter" campaign. Follows COHERENCE-DEPTH.*
*Probe: `TRANSITION-LEVEL.probe.js` — `node TRANSITION-LEVEL.probe.js` → 4 ok, 0 FAIL.*

## The formula

For every stratum `d = 2^s·m` with `s ≤ 1` and odd part `m > 1`, across all
five `q>1` frames, the single opposite-channel level before wild sits at
**exactly**

```
T(d) = 3 + v₂(m0) + v₂(m−1)          (fold modulus e* = 2^T)
```

verified on every `s ∈ {0,1}, m > 1` stratum with ≥8 elements — and
**independent of `s`**: `d` and `2d` share `T` verbatim (`d3/d6`, `d15/d30`,
`d9/d18`, `d21/d42` move in lockstep at every frame).

| m | v₂(m0) | T predicted | T measured |
|---|---|---|---|
| 3 | 1 / 2 / 3 | 5 / 6 / 7 | 5 / 6 / 7 ✓ |
| 5 | 2 | 7 | 7 ✓ |
| 7 | 1 | 5 | 5 ✓ |
| 9 | 3 | 9 | 9 ✓ |
| 15 | 2 | 6 | 6 ✓ |
| 21 | 1 | 6 | 6 ✓ |

Above `T` the stratum is `≥70%` wild at every level; below it, the coherent
prefix is `NEG`-dominant iff `s = 0` (the unit channel rescaled by `m`) and
`EQ`-dominant iff `s ≥ 1` (the blind channel). The transition level itself is
usually `~100%` opposite-channel — but can be **split** (`d14@114689`:
49% NEG + 51% EQ, fully coherent).

## The bit-anatomy reading (the operator's conjecture, made exact)

`v₂(m−1)` is the bit-height of `m`'s second set bit — the odd part's own
**bit-skeleton depth**. `v₂(m0)` is the gauge's 2-adic depth (`m0 = ind_g(2)`,
the position of Frobenius-2 in the index lattice). So the transition depth is

```
T = const 3 + (kernel's bit-depth) + (stratum's odd-part bit-depth)
```

— the `±`-symmetry survives while the fold resolution stays within the joint
magnitude budget `8·m0·(m−1)`; once `e` resolves `m`'s upper bits, the antipode
decorrelates. The operator's "binary notation is multi-dimensional" claim is
now a theorem-fragment: the transition level is *computed from* bit-pattern
anatomy (`v₂` = trailing-zero/run-length coordinates), not from `m` as a number.

## The v₂(m0)-gate (folded in — the failed pullback)

The check "is `K₁(2u)` the unit kernel pulled back along `u ↦ 2u`?" returns a
**conditional law**: verbatim equality never holds (`0/` everywhere), and the
partition agreement `K₁(u)=K₁(u') ⟺ K₁(2u)=K₁(2u')` is **gated by `v₂(m0)`**:

```
v₂(m0) ≥ 2:  agreement 96–99%   (147457: 98.6%, 61441: 96.2%)
v₂(m0) = 1:  agreement 2–6%     (12289: 5.5%, 114689: 2.0%, 86017: 2.1%)
```

The magnitude channel carries the unit partition's *form* (±-closed,
tower-fused) at half-resolution; whether it carries the partition *itself*
depends on whether the kernel's own 2-adic depth exceeds the halving cost —
a bandwidth condition on the voltage signal.

## The s ≥ 2 zone (honestly partial)

For `s ≥ 2` no opposite-channel transition fires: the `EQ`-prefix extends to
roughly `min(T, s+2+v₂(m0))`, then **intermittent EQ-islands** (e.g. `d32@61441`
returns to EQ-dominance at the top level). The clean universal statements:
`idx0–2` (`c0`, `e=8`, `e=16`) are `EQ`-dominant for every `s≥2` stratum; at
`v₂(m0)=1` frames the top-2 levels are `≥60%` wild. At `v₂(m0)≥2` the islands
penetrate to the top — the pure-2 break has no monotone boundary yet.

## Corrections and closures

- The Fermat ladder is maximally degenerate: every even stratum `EQ`-total —
  the whole even side antipode-blind (m=1 ⇒ `v₂(m−1)=∞` ⇒ no transition, ever).
- `m=1, s=1` (stratum-2) is the unique finite-depth blind channel:
  `v₂(m−1) = ∞` collapses the formula to "no transition" — `EQ`-total.
- The remaining unclassified corner: `s ≥ 2` intermittent-zone structure.

## Open edges

- **Why `3`?** The formula's constant — presumably `winLo` (`e=8 = 2³`) as
  level-origin, i.e. `T` counts absolute `log₂ e` including the `mod-4` head.
- **The aggregate identity behind `EQ`-totality** on stratum-2 (sum-level
  cancellation — no pointwise count symmetry exists).
- **The `s≥2` island law** — the intermittent EQ islands look `v₂(m0)`-gated
  too (deeper `m0` → deeper islands).

*Green vector: `TRANSITION-LEVEL` 4/4.*
