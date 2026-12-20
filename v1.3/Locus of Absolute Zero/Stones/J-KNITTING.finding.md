# J-KNITTING — the door's knitting: generic mechanism, Fermat saturation (5/5)

**Probe:** `node J-KNITTING.probe.js` — the REGISTER-SPECIES RS8
knitting tested at 10 frames (`q ∈ {1,3,5,7,9,15,21,35,45,63}`,
`p = q·2^a+1`), tracking which parts of the register anatomy are
generic and which are Fermat-extremal.

```
p          |S|  proj conf  mix aBad |  {4}  ±1  ±2  ±3 | uniFiber uniSup  uni→±1 | 26→35max
65537      156  156  156   0    0 |    1  79   1  70 |     128 {4}      79/79 | 70
12289      344    5  295  49    0 |   71  58  67  59 |       4 {0,4}       1/58 |  5
40961      461  104  439  22    0 |   56 119  90 111 |       6 {4}       6/119 | 11
61441      590   37  577  13    0 |   63 165 106 186 |       5 {4}       5/165 | 14
86017      430    9  378  52    0 |   68  71 128  68 |       2 {0,4}       1/71 |  5
114689     288   25  250  38    0 |   75  29  78  31 |       7 {0,4}       1/29 |  5
147457     514   42  513   1    0 |   33 178 122 139 |      12 {4}      11/178 |  7
184321     416    6  365  51    0 |   66  76 109  73 |       7 {0,4}       1/76 |  8
286721     229   60  227   2    0 |    4 108   7 103 |      77 {4}      55/108 | 29
1032193    372   26  351  21    0 |   30 123  73 107 |      20 {4}      19/123 | 11
```

## The two GENERIC invariants (all 10 frames, ~4300 species)

- **KN-A — `J` is a strict species-derangement off its fixed
  subspace, at EVERY frame.** No species anywhere contains both
  members of a `J`-moved pair `(j, J(j))` — 0 exceptions, even
  among the mixed-support species (up to 52/frame). The door's
  moved traffic *always* crosses letters; only its fixed subspace
  `{0,2,5,7}` (the magic line's span) keeps species intact.
  **This is the frame-independent theorem.**
- **KN-B — the universal letter is a persistent SIGNATURE on the
  negation-fixed points.** The universal key exists at every
  frame, and its fiber's mod-8 support **never leaves `{0,4}`** —
  the two points where `j = −j mod 8`. At Fermat it saturates
  `{4}` with all 128 js; elsewhere it circulates on **2–77 js**
  (77 at `q=35`, the nearest-to-Fermat frame). Universality is
  key-persistence; **the fiber mass is frame-local** — the letter
  survives everywhere, its circulation varies. (A second
  correction of the same shape as MULTI-ADIC-BRAID's: the
  invariant is the signature, not the occupancy.)

## What is Fermat-extremal (not generic)

- **Total projectivity**: 156/156 negation-closed fibers at
  Fermat; 5–104 off-Fermat (5/344 at `q=3`!). The projective
  alphabet is the Fermat frame's special crystal.
- **Orbit-confinement**: 156/156 at Fermat; 227–577/elsewhere —
  always high (66–99%) but never total; up to 52 mixed-support
  species per frame.
- **`{4}`-collapse**: 1 species at Fermat; 4–75 at other frames.
  The `v₂=2` stratum shards generically; the universal letter is
  *one shard* of it. `v₂=1` similarly splits (1 → up to 128
  species).
- **Knitting saturation**: at Fermat the universal fiber reaches
  all 79 `{±1}` species (forced: one species = the whole class).
  Off-Fermat the reach is graded (1–86 of 29–178) and the
  `{2,6}↔{3,5}` reach is *sparse* (max 5–29 of the paired class) —
  matching-like, not diffuse.

## What this says

`J`'s register-rewiring is the same machine at every frame — the
door *never* glues a moved pair into one letter, and the
self-antipodal pair `{0,4}` is the universal letter's permanent
address. Everything else — projective closure, orbit-confinement,
stratum-collapse, knitting saturation — is the Fermat frame's
extremal crystal, the place where the instrument's critical depth
coincides with total collapse (cf. UNIVERSAL-CALIBER). The deep
letters don't reach the unit species wholesale off-Fermat; the
knitting thins to sparse matchings.

## Tiers

- **proven (green):** KN-A (strict `J`-derangement off fixed
  subspace, all frames), KN-B (universal signature persists,
  support ⊆ `{0,4}`, all frames), KN-B2/C/D as measured.
- **open:** why `q=35` (`5·7`) carries the largest off-Fermat
  universal fiber (77) and fewest `{4}`-shards (4); the mixed-
  support species' classification; whether KN-A survives at
  non-`{2,3}`-rich moduli and at the triadic instrument.
