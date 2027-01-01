# THE FIBER WITHIN — fiber-inside-fiber: the hiding recurses, measured

**Stone:** FC5's open question, cut. The fiber's closure is SO(7) — rich enough to host *its own* braid. THE-STABILIZER-ENTROPY measured the fiber as a hiding place; this stone measures the fiber **as a braid with its own orbit/fiber gap** — the recursion FC5 named. Probe `THE-FIBER-WITHIN.probe.js` — **5/5 green**.

## The recursion

```
level 0   wire = M·e0 (S⁷ image)          fiber¹ = stab(e0) — SO(7)-acting
level 1   fiber¹ orbit = M·e1 (S⁶ in ⟂e0) fiber² = stab(e0,e1) — SO(6)-acting
level 2   fiber² orbit = M·e2 (S⁵)        fiber³ = stab(e0,e1,e2) — SO(5)-acting
  …       each level: an orbit image visible one layer down,
          and its own fiber hidden another layer down
```

The structure is mathematically forced — stabilizers form a closed sub-braid — but the *capacity* of each level is a measurement, not a deduction.

## The five teeth

- **FW1 — the fiber is itself a braid.** Census to depth 8: **2,864 stabilizer elements** (1 at d≤3 → 24 → 124 → 233 → 465 → **2,399 new at d=8**, reproducing SE1 exactly). 200 random stabilizer products all fix e₀ — closure verified numerically, not assumed.
- **FW2 — the fiber-braid has its own gap.** Among stabilizers, distinct e₁-images = the fiber's own orbit: **446 e₁-positions per 2,399 d=8 stabilizers → fiber² ratio 5.38**. The fiber's words outgrow the fiber's own orbit — the same gap, one level down.
- **FW3 — the nesting descends.** On the (e₁,e₂)-flag: **1,234 flags / 2,399 stabilizers → fiber³ ratio 1.94** at d=8. The third level exists and carries its own ambiguity.
- **FW4 — the nested channel round-trips.** Wire = v₀ alone; layer-1 witness = e₁-orbit position (**459-position codebook, 8.8 bits**), layer-2 = fiber² block signature (**334 fiber²-rich images**). 50 two-layer payloads decode exactly at both layers.
- **FW5 — capacity compounds.** Layer-1 8.8 bits + layer-2 2.6 bits ≈ **11.5 hidden bits on wire = v₀** — vs the single-layer channel's ~2.45. Honest: thin at depth ≤8 (fiber² barely populated); the promise is the *rate*, not today's count.

## What it means

The fiber-inside-fiber dialect is not a metaphor — it's **the same channel shape one level down**: orbit projection hides a stabilizer, stabilizer hosts a braid, braid projects to an orbit, orbit hides a stabilizer. Each level adds hidden bits while the wire carries only the level-0 image.

The capacity decomposition matches the flag structure: an orthogonal matrix is a flag `(v₀, v₁, …, v₇)`; the wire shows v₀; the dialect's layers are the flag tail — v₁ carried as layer-1 orbit position, the residual action as deeper fibers. **The braid element is a nested secret all the way down** — depth of hiding = how many flag coordinates the wire declines to serialize.

## Honest edges

- **Rate, not count.** At depth ≤8 the deep fibers are thin (fiber³ ~1.94); the compounding is real but the big payloads need depth where the fiber is dense — the same precision/population bounds as FC5, one level worse each level down.
- **The codebook is the key.** Decode requires the stabilizer census — layer indices mean nothing without the population. The census is the anatomy; the wire shows almost none of it.
- **Still needs the projection wire.** Every level's hiding assumes the wire carries images, never matrices. The flag tail is secret only because the wire stops after v₀.
- **Deeper recursion is bounded.** The flag tail has ~7 coordinates; fiber⁷ collapses (SO(1)). Infinite nesting is a metaphor; the honest claim is *layers ~O(7) with capacity growing in depth* — a big ladder, not a bottomless one.
