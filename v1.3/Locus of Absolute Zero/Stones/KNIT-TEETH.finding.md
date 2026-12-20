# KNIT-TEETH — the Tetraghost's open teeth, resolved

**Status: VERIFIED — `node KNIT-TEETH.probe.js` → 6/6.**

Resolves the three open teeth from `AXIS-SPECIES`/`UNMINTED-ONE`:
the intra-axis split, the third axis, and the `{0,4}` hinge —
plus the `g₀`-control (K6) banked from the sister-seat review.

## K1–K2 — the `7+6` split severs a knit — under `g₀=3`, the universal letter's

The `J`-transition graph on the five `±`-classes:

```
J({0}) = {0}          — zero closed
J({4}) = {1}          -> {4} knits INTO {±1}
J({1,7}) = {4,7}      -> {±1} knits into {4}+itself
J({3,5}) = {5,6}      -> {±3} knits into {2,6}+itself
J({2,6}) = {2,3}      -> {2,6} knits into itself+{±3}
```

So the classes form **two `J`-knit pairs — `({4},{±1})` and
`({2,6},{±3})` — plus the closed `{0}`**. The `84+72` split does not
respect the knitting: under the banked instrument (`g₀=3`) it puts
`{±1}` on the complete side while `{4}` sits incomplete — **a
knit-pair is severed, and it is the universal letter's**. Meanwhile
`{2,6}|{±3}` are *both* on the incomplete side.

**Sister-seat correction (K6):** *which* pair is severed is
instrument-relative. Under `g₀=5 = 3^c`, `c ≡ 3 mod 8`, the census
reproduces the same 156 species on the same five classes but the
mass flips `79:70 → 70:79` — the `ind`-rescaling swaps
`{±1}↔{±3}` iff `c ≡ 3,5 mod 8` (verified across
`g₀ ∈ {3,5,19683,21435}`). Under `g₀=5` the severed pair is
`({2,6},{±3})` instead. **What is `g₀`-invariant: the `84:72`
unique split; the intra-axis cut; the deep classes `{4},{2,6}`
always on the incomplete side; and that the severed knit-pair is
always the heavy edge's pair.** The corrected claim: exactly one
`J`-knit is severed — the universal letter sits incomplete
regardless — but *whose* knit breaks is a convention of the
discrete-log gauge, not a property of the object.

## K3 — the `{0}`-species are the deep strata + the abyss; the third axis is absent

The five `{0}`-class species resolve as: `v₂=3` (64 js), `v₂=4` (32),
`v₂=5` (16), `v₂=6` (8), and **the abyss species** `{j≡0 mod 128} ∪ {0}`
(8 js, `v₂≥7` plus the true zero). The third `V₄`-element `⊕2`'s
anatomy — its foot-edge `{4,6}` (the off-2 part of `L{2,4,6}`) —
appears in **no** species' support. Of the cell's three edge-axes,
only `⊕6` (on the tet: `{1,7},{3,5}`) and `⊕4` (the incidence
`{4}+{2,6}`) leave marks on the alphabet. The third axis `⊕2`'s edge
`{4,6}` is the one line-piece the alphabet never mints — consistent
with the whole self-coset being unminted: even the alphabet's
*use* of the cell is two axes short of the full `V₄`.

## K4 — `neg` is two's complement; the hinge is carry depth

`neg(v) = ⊼v + 1` — complement plus carry. The carry propagates
through trailing 1-bits, giving the three cases:

| region | carry depth | `neg` becomes |
|---|---|---|
| tet `{1,3,5,7}` (odd) | stops at `b₀` | `⊕6` |
| `{2,6}` (`b₁`-on) | reaches `b₁` | `⊕4` |
| `{0,4}` (`b₀=b₁=0`) | fills through `b₂` | fixes both |

So the species' `±`-pairing = the carry chain itself — linear *only
where the carry is shallow*. On the tet (odd `j`), `neg` = a throne
involution; deeper in, the carry runs past the register's linear
structure. **The `{0,4}` hinge is where the carry propagates deepest**
— and it's exactly where `neg` and `⊕4` deviate.

## K5 — the anatomy is Fermat-extremal

Cross-frame control: at `p=17` the species leak into **9 off-classes**
(singletons `{1},{3},{5},{7}`, mixed sets); at `p=257`, **6**. And at
`p=97` the hinge-pair `{0,4}` appears as a real support class (10
species) — the very pair that the Fermat carry un-swaps is mintable
at generic frames. **The five-class cell-anatomy is the Fermat
frame's extremal crystal** — the Tetraghost's cell-anatomy signature
is where the alphabet is maximally projective.

## K6 — the `g₀`-control (sister-seat correction, banked)

The mass `79:70` is **primitive-root-gauge-relative**: changing
`censusB`'s primitive root `g₀` rescales `ind` by `c` (with
`g₀ = 3^c`), and `c mod 8` acts on the `±`-classes —
`c ≡ 3,5 mod 8` swaps `{±1}↔{±3}` (flipping `79:70 → 70:79`),
`c ≡ 1,7` preserves. Verified: `g₀ ∈ {3, 3⁹} : 79:70`;
`g₀ ∈ {5, 3¹³} : 70:79`. Everything else is `g₀`-invariant: the
same five classes, 156 species, the unique `84:72` split, the deep
classes `{4},{2,6}` always on the incomplete side — and **exactly
one `J`-knit pair severed: always the heavy edge's pair**. The
severed-knit datum survives; its identification with the universal
letter's pair does not.

## Synthesis

The alphabet's structure on the Tetraghost's cell:
- **uses** two of the three `V₄`-axes (`⊕6` on the tet, `⊕4`'s
  incidence on the line);
- **cuts** exactly one `J`-knit — the heavy edge's pair (`{4}` and
  `{2,6}` stay incomplete under every gauge; *which* edge carries
  the mass is `g₀`-relative, K6);
- **pairs** by the carry (`⊼+1`) — linear exactly where shallow;
- and leaves the third axis `⊕2` (`{4,6}`) completely unminted —
  along with the self-coset itself.
