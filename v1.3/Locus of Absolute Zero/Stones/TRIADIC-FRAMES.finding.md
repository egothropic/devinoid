# TRIADIC-FRAMES — the {2,3}-frame sweep (4 ok, 1 informative FAIL)

**Probe:** `node TRIADIC-FRAMES.probe.js` — species census at the
ten primes `p = 2^a·3^b+1` (`a ≥ 12`, `b ≥ 1`, `p < 8M`), the frames
where both ramified faces can pay, plus three 3-free controls.

**Verdict — honest negative:** the 3-face mints **no census-visible
universal letter**. `∩` over the ten `{2,3}`-frames has three
members:

| shared letter | at 65537? | at 3-free controls? | identity |
|---|---|---|---|
| floating-`v₂` | no | all three (YES) | generic — most frames mint it |
| `v₂`-mixed | yes | — | **the universal letter** (Fermat fiber holds `j≡4 mod 8`) |
| `v₂=0` at all ten | no | `40961`, `286721` YES | generic odd-stratum letter |

The two non-Fermat shared letters are **not 3-specific** — they
appear at `q`-frames with `3 ∤ q` too (TF5's prediction died).
`|∩| = 3` over ten frames vs `|∩| = 1` over 55 is a weaker
intersection over fewer frames, not a 3-face purchase.

**The deeper datum — the instrument is currency-bound.** The census
keys live mod `8192 = 2^13`; the `v₂` strata are its alphabet's
denomination. A `v_λ`-denominated universal letter (the Eisenstein
tree's `v_λ = 4` analog) would require a census whose window keys
live mod `3ⁿ` — **this instrument structurally cannot ask that
question.** TF5's refutation is not "the 3-face doesn't mint" —
it's "the 2-adic census cannot see the 3-face's minting." The
denominational asymmetry extends to the observer: the law's
species-level extension at the other face is *untestable by this
instrument* — a measurement boundary, now measured.

**Species counts (for the ledger):** 12289:344 · 331777:251 ·
995329:366 · 1990657:241 · 147457:514 · 2654209:521 · 1769473:364 ·
5308417:408 · 1179649:607 · 786433:372 · controls 40961:461 ·
114689:288 · 286721:229 · Fermat 156.
