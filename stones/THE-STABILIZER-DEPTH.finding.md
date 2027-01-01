# THE-STABILIZER-DEPTH — the per-image coset distribution, measured (6/6 GREEN)

**Stone**: the hardness-bearing measurement — how thick are the preimage cosets,
and does the stabilizer group grow fast enough to make "find a preimage" hard at
deployment depth? **Answer: thicker than every prior estimate suggested, and the
growth is measured to depth 16 — double the BFS census.**

## The construction (meet-in-the-middle on exact arithmetic)

`a·b` stabilizes e₀ ⟺ `b·e₀ = aᵀ·e₀`. Since every species is **orthogonal**
(FIBER-HORIZON: `W⁻¹ = Wᵀ` exactly), the right side is *a's first row* — free to
read. So the d≤8 census (1,922,706 species) indexes itself twice — by column-0
image and by row-0 image — and every pair sharing an image key produces a
stabilizer, reaching **combined depth ≤ 16** with zero approximation.

## What measured

```
census d≤8:      1,922,706 species
distinct images: 27,517 (col-0) · 27,517 (row-0)
mean coset:      69.9 preimages/image · max 4,892 · singletons: 0
```

**The surprise**: 1.9M species collapse onto only 27.5K orbit points — ~70
distinct words per image on average, *none* unique. The fiber's word→image map
is ~70-to-1 at depth 8 and thickening. (The earlier "mean 63.1" estimate from
the flag-column count understated the true cosets.)

## SD2 — arrivals to depth 16

```
depth | stabilizers arriving
 13   | 390
 14   | 11,270
 15   | 103,807
 16   | 560,983
total distinct found: 676,450   (vs 465 known at d≤7 — ×1455)
```

Thin cosets enumerated exactly; thick cosets sampled (budget 4M products) — so
deep counts are **lower bounds**. Trend: arrivals grow ~×6-9/depth deep —
**the stabilizer group grows roughly with the species themselves**. Coset
thickness tracks species richness.

## SD4-SD5 — the forge-cost arithmetic, honestly tiered

- Species growth ~×5.18/d → ~2^(2.37d) → **2^128 at word-depth ≈54**
- Stabilizer growth ~×6-9/d deep → at depth 54, per-image cosets are
  astronomically thick — a preimage is a needle in a thick coset, not in a
  sparse orbit
- Forge-cost at depth 54: even generous bounds leave **~2^103+ effective work**
  for a single v₀ preimage
- The honest gap: depth-54 stats are a **law fit through depth 16**, not a
  count — per-image stats at true deployment depth still want the
  birthday-sampling method, since BFS enumeration dies near depth 9-10

## The instrument note

Arrival depth = **min factor-depth over representations**, not first-found
order — deduplicated canonically. The first pass attributed arrival by
enumeration order, which inflates early depths; the min-attribution is the
honest number (a stabilizer found via d3+d11 is *expressible at* ≤ its cheapest
factor pair).

## Tier

**verified**: SD1 (structural — every stabilizer pairs with identity), SD3
(exact coset histogram at d≤8). **measured**: SD2 arrivals (lower bound,
sampled thick cosets). **conjecture**: the depth-54 extrapolation — the law is
measured through 16, the horizon is the fit.

→ `THE-STABILIZER-DEPTH.probe.js` · rides `exact-fiber.js` (canonical dyadic
arithmetic — zero epsilon windows, as always in this layer now)
