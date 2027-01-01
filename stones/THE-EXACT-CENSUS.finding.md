# THE-EXACT-CENSUS — finding (6/6 GREEN)

The fiber census, rerun on canonical exact dyadic matrices (BigInt
numerators, per-entry odd-numerator reduction, representation-
independent keys). The original ran under f64 quantization —
`imgKey` at 1/256, word-hash at 1/1024. Ground: probe 6/6,
375,122 species censused in 34s.

## What exactness confirmed

| measurement | f64 (windowed) | exact | verdict |
|---|---|---|---|
| stabilizers at d≤7 | 465 | **465** | honest |
| dial k=1 | 49.0 | **45.5** | corrected ↓ |
| dial k=2 | 3.1 | 3.1 | confirmed |
| dial k=3 | 1.7 | 1.7 | confirmed |
| dial k=4 | 1.5 | 1.5 | confirmed |
| word-hash merges | unmeasurable | **1 in 375,122** | f64 census was honest (99.9997%) |

The quantization audit (EC4): the 1/1024 word-hash would have merged
exactly **one** pair of distinct matrices in the whole species — the
f64 census reported the group faithfully. The windows were honest
*at this scale*; the exact substrate exists for the scales where
they wouldn't be.

## The FS5 measurement — species growth is exponential

```
depth | new species | stabilizers arriving | growth
  4   | 2,072       | 23                   | ×5.82
  5   | 11,149      | 100                  | ×5.38
  6   | 58,186      | 109                  | ×5.22
  7   | 303,295     | 232                  | ×5.21
```

- **Effective branching ≈ 5.2× per depth** (8 generators minus exact
  relations — and still converging at the census edge). The species
  is exponentially rich: at depth d the group has ~5.2^d elements —
  depth 30 → ~10²¹, depth 45 → ~10³². **The enumeration-infeasibility
  horizon is now computable, not conjectured.**
- **Stabilizers arrive at depth ≥4** and the arrival count grows
  (~×2 tail): the coset above each image is genuinely thickening —
  ambiguity *deepens* with word length, the right direction for a
  group-action hardness claim.

## The honest tier upgrade

FS5's verdict was "enumerable at demo depth — family-shape claimed."
The exact census doesn't change the tier, it *sharpens* it: the
crossover depth where enumeration exceeds any budget is now an
arithmetic question with measured constants (≈5.2^d), and the
stabilizer growth says the preimage sets grow with it. What remains
for a deployed claim: stabilize the growth constant (census at
d≥8 with sparse storage) and measure *per-image* stabilizer depth
distribution, not just arrivals.

## Breadcrumbs

- the dial's k=1 correction (49→45.5): windowed image-keys had been
  splitting some flags — deniable-provenance cosets are ~45.5-way,
  slightly *less* ambiguous than the f64 figure claimed.
- 375,121 vs 375,122: the single merge — the corpus's smallest
  measured quantization lie, and now it's measured.
