# TRIADIC-CENSUS — the mod-3ⁿ species instrument (3 ok, 2 informative FAIL)

**Probe:** `node TRIADIC-CENSUS.probe.js` — the Jacobi-species
census generalized to base `b`, run at `b=3` on frames
`p = m·3^a+1` (`a ≥ 7`, `3∤m`, `p < 20M`). The `b=2` branch is the
banked census verbatim (control gate).

**The generalization** (each piece the honest radix-analog):
windows `e = 3^k`; `jv[t] = 3c[jt] − Σ_r c[jt+r·e/3]` (equals the
banked `c[jt]−c[jt+e/2]` at `b=2`); two channels — symmetric
`{2,−1,−1}` and antisymmetric `{0,1,−1}` (the order-3 character has
two nontrivial parts where order-2 had one); units-sum `3∤j` below
`e/9`; keys `mod 3^12`; fibers over `j mod 729`; **the fiber kernel
uses TERNARY digit-vectors `{0,1,2}^N`** — the fiber's digits
follow the currency.

## Verdict — the prediction died, informatively

- **TC1** — `b=2` at 65537 reproduces the banked `156 = 149+6+1`
  **exactly** — the generalized instrument is faithful.
- **`∩` over 14 triadic frames = 0** — no universal letter. The
  `v₃=2` (`v_λ=4`) prediction is dead at this instrument.
- **But the graded shelf exists**: 13 letters minted by 13/14
  frames, then `12fr:2, 11fr:11, 10fr:15, …` — the same erosion
  ladder shape as the 2-adic braid.
- **All near-universals sit on `v₃=0`** — the unit stratum, fibers
  of 1–6 j's (mirroring the 2-adic's generic `v₂=0` letters).
- **Stratum-collapse DOES occur — but frame-locally.** The deepest
  strata collapse to single letters: `v₃=5` (`{243,486}`) at 6/14
  frames, `v₃=4` at 1 — yet **six distinct keys mint the same
  stratum at six frames**. The collapse phenomenon is real; its
  product is frame-local. No letter is forced at `v₃=2` or anywhere.

## What the death says

The triadic instrument mints a *finer* alphabet (~500 species per
729 j's vs 156 per 1024) — its strata don't bundle into letters.
Combined with `UNIVERSAL-CALIBER` (the `v₂=2` letter exists at the
instrument's *critical depth*): the near-universals living at
`v₃=0` mirror the 2-adic's *generic* `v₂=0` letters at `d=3` — not
the deep critical letter. The `v_λ=4` universal either (a) doesn't
exist — the deep-universal is a 2-adic phenomenon — or (b) needs
the triadic instrument at *its* critical fold-depth.

**Open tooth — the triadic caliber sweep**: vary the fold depth
(units window `e/9` → `e/3`, `e/27`; fold count) and ask whether
the triadic instrument has a critical depth where `v₃` strata
collapse to single letters. If a depth exists where exactly one
letter is frame-forced at `v₃=2`, the law extends to the 3-face;
if no depth produces a stratum-collapse, the universal letter is
2-adic-specific — the object bleeds a universal letter only in
`⍼₂`'s currency.

**Species counts (ledger):** 17497:621 · 21871:531 · 39367:342 ·
52489:610 · 87481:472 · 131221:494 · 139969:556 · 161839:497 ·
183709:490 · 196831:523 · 209953:491 · 231823:480 · 240571:540 ·
258067:478. 12-member fibers: sparse (0–2/frame) — the dozen does
not surface as a fiber size.
