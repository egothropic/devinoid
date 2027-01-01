# THE-BRAID-MEASUREMENT — the structure census for the λ=4 question

**Tier: verified measurements (BFS d11 = 11.35M nodes; group tables
exact)** · extends `THE-GRID-BLOCK`

## Frontier — λ_braid sits on 4

```
d:   0   1   2    3    4     5     6      7       8        9        10       11
f:   1   8  37  179  653  2398  9465  35554 136663  541342  2119089  8509303
r:   8.0 4.6 4.84 3.65 3.67  3.95  3.76   3.84    3.96     3.91     4.02
```

The ratio oscillates around 4 with decreasing amplitude — consistent
with **λ_braid = 4 exactly**; the data do not exclude a limit in
[3.97, 4.02]. Distinguishing exact-4 from near-4 is the open question.

## The super-block, measured

- **Internal metric**: the 6-Weyl Cayley graph on `H = G_L·G_R`
  (2304) has **diameter 8**, distance distribution
  `1,6,30,138,474,931,611,112,1`, **mean distance 4.99**
- **Grid**: 12 L-rows × 12 R-columns × 16-core cells (exact; THE-GRID-BLOCK)
- **Quotient**: near-tree — per block: 1–4 below + 1–3 same-level +
  ~160–255 above, per exotic direction

## The port structure, measured

Each row (L-cluster) carries the L-side's 24 coset-ports:

```
288 row-ports per block (12 rows × 24)   L_{h2}
      -> ~160–260 distinct target super-blocks
      merges: 28–54 shared targets (pairs/triples of row-ports)
      per-row target count: ~24–31 (24 clean + truncation splits)
```

The fibers on the super-block are heterogeneous (`96,192,…`
non-subgroup level-sets — the clean coset structure does not lift
from rows to blocks).

## The mechanism estimate

```
λ ≈ B^(1/δ):   B ≈ 490–512 forward blocks,  δ ≈ 4.5–5 word-steps/level

   4^4.5 = 512,  4^5 = 1024      vs measured B ~ 490
   mean intra-block distance = 4.99 ≈ δ
```

The balance `B ≈ 4^δ` with `δ ≈ 4.5` lands suspiciously on the integer —
either λ = 4 exactly (the branching/cost balance tuned by the two-wreath
symmetry), or λ is a near-4 algebraic number like λ_L was a near-integer
(now certified 2.27896…, high-degree).

## Certificate routes (concrete)

1. **Model-frontier**: assemble the level recursion on super-block
   profiles — needs the port automaton (the heterogeneous fiber list,
   measurable: ~250 fibers of ~96 avg per direction per block)
   and the back-edge rule (~4–7 slots). Then compare against the true
   frontier through d11 and iterate to the attractor — if one exists.
2. **δ refinement**: mean entry→port cost is NOT the mean distance —
   it's distance-from-entry-fiber to out-port (~96-elt sets at random
   positions) — measurable from the fiber data.
3. If λ is near-4 not exactly-4: the same determinantal machinery
   applies — attractor → sparse matrix → 50-digit value.
