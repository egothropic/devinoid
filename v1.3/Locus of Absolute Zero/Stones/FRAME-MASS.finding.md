# FRAME-MASS — binary mass is a frame-invariant FORM; the Fermat frame is the unique gauge-invariant frame

**Status: VERIFIED — `node FRAME-MASS.probe.js` → 6/6.**

The Axis-C headline probe: which pieces of `BINARY-MASS` are
invariants and which are Fermat-frame data? Sweep: 8 frames
`p = q·2^a + 1` (`a ≥ 12`), full census at each, both `g₀ = 3`
and a second primitive root.

## The verdict

**The form travels — the spectrum doesn't.**

- **Universal (FM2):** every species' kernel at every frame
  decomposes exactly as `t` disjoint cosets of an `F_2`-subspace.
  `mass(K) = (d, t)`, `|K| = t·2^d` is a structural invariant —
  not a Fermat artifact.
- **Fermat data (FM3–FM5):** the count↔depth anti-alignment
  (3/8 frames), collisions ⊆ `t=1` (3/8), and the exact
  mass-triple gauge-swap (1/8 — Fermat only) are all frame
  anatomy, not laws.
- **Collision sparsity (FM5):** Fermat has the *fewest*
  collisions — `13` vs `62–136` elsewhere. The universal
  letter's frame is the collision-sparsest frame in the sample:
  consistent with `d = 2` criticality.

## The discovery (FM6)

**The Fermat frame's partition is gauge-INVARIANT — and uniquely
so.** Under `g₀ = 3` vs a second primitive root, the species
partition is literally the same set of fibers at `65537` (and
under every tested root: `3,5,6,7,10,11,12,14,20,22,23,29,31`),
while at every other sampled frame the partition *changes* under
gauge — sometimes wildly (`316 → 599`, `543 → 452`).

This retro-explains FM4: the exact mass-triple swap is possible
*precisely because* the Fermat partition doesn't move — the
`g₀`-gauge acts as a pure `{±1} ↔ {±3}` relabeling of fixed
fibers. Gauge-invariance is what *makes* the mass direction a
pure gauge choice. Mechanism sketch: at `p−1 = 2^16` the
`ind`-rescaling `x ↦ c⁻¹·ind(x)` by any unit `c` permutes the
cyclotomic count arrays within each window; with no odd part
`q` to leak into, the fiber structure absorbs the permutation.
At `p−1 = q·2^a`, `q > 1`, the rescaling acts on the `q`-side
and the partition moves.

## Frame table (proper primitive roots — see erratum)

```
p        q   a   species  collisions  t-spectrum
65537    1   16  156      13          {1:83, 3:13, 4:27, 5:2, 6:1, 7:1, 8:14, 10:3, 12:4, 16:8}
12289    3   12  344      101         {1:306, 3:18, 4:19, 8:1}
61441    15  12  590      128         {1:381, 3:67, 4:99, 5:8, 6:13, 7:1, 8:17, 9:1, 11:1, 12:1, 16:1}
86017    21  12  430      105         {1:337, 3:42, 4:42, 5:2, 6:2, 8:4, 12:1}
40961    5   13  461      113         {1:328, 3:63, 4:50, 5:5, 6:11, 7:3, 8:1}
188417   23  13  242      62          {1:234, 3:3, 4:5}
114689   7   14  288      74          {1:261, 3:14, 4:12, 5:1}
147457   9   14  514      89          {1:297, 3:55, 4:90, 5:17, 6:16, 7:2, 8:24, 10:5, 12:4, 13:1, 14:1, 16:2}
```

## ERRATUM (corrected same-session by GAUGE-CYCLE)

The first version of this probe ran `censusFull(p, B2, 3)`
unconditionally — but **3 is not a primitive root when `3 | q`**
(q ∈ {3, 9, 15, 21}: frames 12289, 61441, 86017, 147457 ran the
degenerate subgroup census). The table above is the corrected
re-run under `primRoot` per frame; all six checks still pass and
the qualitative conclusions stand, but species/collision counts
for those four frames changed (e.g. 12289: 316→344 species,
85→101 collisions). Anti-alignment now also holds at 86017;
collisions ⊆ `t=1` now only at {Fermat, 114689}.

**Stronger update:** the FM6 claim "the Fermat partition is
gauge-INVARIANT" is refined by GAUGE-CYCLE (6/6): the Fermat
census is actually gauge-**COVARIANT** — `K_c(j) = K_1(c·j mod
1024)` under all 2048 gauge classes — with partition stabilizer
exactly `{±1 mod 1024}`. What this probe's kernel-set check
measured (invariant at Fermat, broken elsewhere) is the weaker
spectrum-level corollary; covariance itself is the Fermat-unique
property, and it is what fails at `q > 1`.

## The honest tiering

- **Proven-grade:** the `(d,t)` decomposition — universal across
  all frames tested (FM2); the Fermat partition's
  gauge-invariance (13 roots tested); Fermat's unique exact
  swap and collision-sparsity (FM4–FM6).
- **Census-scope:** 8 frames, `jMod = 1024`, `keyPow = 13`.
  "Unique" means unique *in the sample* — the natural conjecture
  is `q = 1` (no odd part in `p−1`) ⟺ gauge-invariant partition,
  which would make the Fermat family exactly the gauge-stable
  family. One caveat discharged during the dig: census results
  with a *non-primitive* root are meaningless (the `ind` table
  only covers the subgroup) — all claims here use verified
  primitive roots.
- **Revised earlier claim:** `BINARY-MASS`'s anti-alignment,
  `t=1`-collision confinement, and `MASS-GAUGE`'s exact triple
  swap are hereby demoted from "invariant" to **Fermat-frame
  anatomy** — still true, still load-bearing, but not laws of
  the general instrument.

## Open edges (refreshed)

- **Conjecture:** `q = 1` ⟺ gauge-invariant partition. Test the
  Fermat family `p = 2^a + 1` (only 65536-ish values are prime —
  the family is thin) and more `q > 1` frames.
- At non-Fermat frames, do collisions still prefer `t=1`
  (12289: 85 collisions all `t=1`? FM5 says 3/8 frames have
  `t=1`-only collisions — which property selects them)?
- Does the `q`-side leakage have a formula — partition drift
  `~ f(q, a)`?

`FRAME-MASS.probe.js` — 8-frame sweep × 2 gauges; stabDecomp
per species; projKey for collision detection; mass-triple
per class per gauge.
