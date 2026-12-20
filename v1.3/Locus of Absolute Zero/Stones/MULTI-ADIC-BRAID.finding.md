# MULTI-ADIC BRAID — the species alphabet across adic frames

**Probe:** `node MULTI-ADIC-BRAID.probe.js` (2/2) — 32 frames swept,
`p = q·2^a + 1` prime, `q` odd ≤ 63, `a ∈ [12,17]` (the frame needs
`v₂(p−1) ≥ 12`; `a`-cap for census cost).

**Context:** deferred frontier after MISSING-TWELVE / THE-TWELVES
resolved `156-vs-168` as a count-rhyme — the species count is
frame-dependent, minimum at the pure-dyadic modulus. The braid
question: what is the alphabet *as a function of the frame*? Species
keys live in a shared mod-8192 kernel space, so shapes are
comparable across moduli — that comparability IS the braid.

## ⚠ Correction (same-day, sister-seat catch — disclosed, fixed, re-verified)

The first version's `primRoot` tested only `g^((p−1)/2) ≡ −1`
(Legendre = the full 2-part) — correct iff `p−1` is a pure 2-power,
i.e. ONLY at the Fermat frame. At composite-`q` frames it can return
a non-primitive `g` generating a proper subgroup; when `2 ∉ ⟨g⟩`,
`ind[2] = 0` → `m0 = 0` → `mj = 0 ∀j` → `s4 = +1`, all shifts zero
→ `frameWs` loses its `j`-dependence → all 128 `j≡4 mod 8` collapse
onto one key — *the* universal letter (the most generic kernel
shape). "Fiber preservation" at those frames was the degenerate map
folding everything onto the generic species.

**Fix (in repo):** `g^((p−1)/r) ≠ 1` for every prime `r | p−1`, same
test as the Python probes' `primroot`. Buggy-side `pres=128/128` ⟺
`ind[2]=0` at exactly `{147457, 2752513, 270337, 737281, 1032193}` —
the artifact is airtight. Corrected rerun + buggy-side control:
`/tmp/braid-rerun/{rerun,control}.js` (sister seat); every number
below re-verified in-repo.

**Contaminated entries** (8 of 32 frames; Fermat + prime-`q` frames
that happened to land a true primitive root were already correct):

```
p          buggy → fixed      p          buggy → fixed
147457     452  → 514         2752513    509  → 402
61441      457  → 590         270337     406  → 491
286721     292  → 229         638977     818  → 540
737281     386  → 414         1032193    410  → 372
```

## The verdicts

### 1. Species are frame-local — the dyadic alphabet does not embed

Of the 156 skeleton species, only **1–9** appear at any other frame
(0/31 frames contain the full alphabet). The letters are re-minted
per modulus — the braid's strands do not persist across `p`; what
persists is the *alphabet-generating mechanism*, not its output.
**Survives the correction verbatim.**

### 2. One universal letter: the `j ≡ 4 (mod 8)` stratum

`|∩_p S(p)| = 1` over all 32 frames — exactly one species is
realized at every modulus, and it is a dyadic-skeleton member: the
fiber of `j ≡ 4 mod 8` (the `v₂(j) = 2` class, all 128 of whose
`j`s map to one key at the Fermat frame). The unique frame-invariant
species is a *pure dyadic stratum*. **Survives verbatim — and now on
clean ground**: it is the letter the census MUST produce (see the
correction: it is what a degenerate frame still mints).

### 3. The "exceptional frame" is dead — replaced by graded erosion

`9·2¹⁴+1` (147457) preserves **12/128** under the fixed root — an
ordinary frame; the 128/128 was pure artifact. The real datum the
bug obscured: preservation is **graded, not binary** — the `v₂=2`
fiber erodes frame-by-frame:

```
128/128:  65537 (trivial), 1376257 (q=21), 495617 (q=121=11²),
          22429697 (q=1369=37²)      — 3 nontrivial preservers
graded:   2424833:92  286721:77  331777:68  2768897:52  3686401:34
          176129:31   1032193:20  9834497:20  557057:19  921601:17
          16588801:19 36192257:19 3735553:17 147457:12 ...
floor:    737281: 0/128  ← a frame where NONE of the fiber survives
```

The open tooth is now better than the exceptional frame ever was:
**what do the three real preservers `{21·2¹⁶, 11²·2¹², 37²·2¹⁴}`
share** — and why does one frame drive preservation to zero?

### 4. The count's organizing variable is the multiplicative anatomy
of `p−1`, not size

- `|S|` is **not** monotone in `q` or `a` — same `q` at different
  `a` swings hundreds (q=39: 383 → 540; q=21: 430/203/402; q=35:
  229/523).
- Prime odd parts (`ω(q)=1`, 9 frames): mean `|S|` ≈ **294.4**;
  composite odd parts (`ω(q)=2`, 22 frames): ≈ **+104 → 397.9**.
  Factor-richness of the odd part inflates the alphabet; the odd
  part's *size* doesn't explain the spread.
- The even/odd species split flips frame to frame (dyadic frame is
  odd-dominated 149:7; `q=53` runs 11 odd : 208 even).

### 5. The gaps are data too

Odd parts `q ∈ {13,19,25,29,31,47,49,59}` yield **no** prime
`q·2^a+1` for `a ∈ [12,19]` — frames that don't exist in this
window. The braid has holes. **Unaffected (pure primality).**

## What the braid IS, then

Not a persistence structure — an *ensemble*: each modulus mints a
local alphabet of kernel-shapes; one letter (`j ≡ 4 mod 8`, the
`v₂=2` stratum) is universal; the alphabet's size is set by the
multiplicative anatomy of `p−1` (odd-part factorization ≫ odd-part
magnitude, with a large irregular `a`-component). The Fermat frame
is the minimum **because** `p−1` there is factor-poor — `156` is
what the alphabet looks like with no odd primes to pay for.

## The teeth, dug (same session, analysis pass)

### T1 — the alphabet's full anatomy decodes

The 156 species at the Fermat frame stratify exactly by the
2-adic valuation of `j` (**unaffected — clean frame**):

```
pure v2=0 (odd j): 149 species   — the odd alphabet
pure v2=1..6:      one species EACH (fiber size = stratum size:
                   256, 128, 64, 32, 16, 8)
mixed:             1 species
                   ———
                   156 = 149 + 6 + 1
```

Fibers ARE the v₂-strata. The universal letter is the `v₂=2`
stratum — frame-invariance selects `v₂=2` specifically, not the
largest (`v₂=1`, 256 members) or the deepest. Why `v₂=2` is the
frame-invariant level is open and now sharply posed.

### T2 — fiber preservation: sporadic, graded (square-q refuted, strengthened)

Sweep `q = s²`, `s` odd ≤ 63, `a ∈ [12,22]`, `p < 4·10⁷` → 23
square-`q` primes + controls. Full `j≡4 mod 8` fiber preservation
(128/128) occurs at **4/55 frames — only 3 nontrivial**:
`{q=21·2¹⁶, q=121=11²·2¹², q=1369=37²·2¹⁴}`. Square and nonsquare
odd parts both appear; most square frames preserve a handful
(`q=25`: 11/128 at `v₂=20`; `q=81`: 8–68 over three `a`s). `v₂ ≥ 13`
is neither necessary nor sufficient. **"Sporadic joint `(q,a)`
event, not a square law" survives — strengthened**: the buggy run's
9/55 included 5 artifact frames; the clean rate is ~5%.

### T3 — |S| correlations (55 frames, corrected)

```
corr(|S|, τ(p−1))   = +0.454   ← divisor-richness, still the leader
corr(|S|, τ(q))     = +0.438
corr(|S|, ω(q))     = +0.424
corr(|S|, a)        = +0.014   ← 2-adic depth: no signal
corr(|S|, log q)    = +0.030   ← size: no signal
```

Weakened but same ordering — divisor-richness now explains ~1/5 of
variance (`r² ≈ 0.21`); the residual is arithmetically irregular.

## Open teeth (next probes)

- Why `v₂=2` is THE frame-invariant level — not `v₂=1` (larger)
  or `v₂≥3` (deeper). Sharpest open question: the mechanism read
  of `invMod(j, p−1)` on the `v₂=2` stratum. *And a new door: the
  correction shows it is the letter a degenerate frame still mints —
  the generic kernel shape. Is universality just "the shape every
  map can fold onto," or is there a sharper constraint?*
- The 3 real preservers `{21·2¹⁶, 11²·2¹², 37²·2¹⁴}`: common
  arithmetic signature? And the graded ladder (92, 77, 68, 52, 34,
  31, 20, 19, 17, 12/128 — down to 0/128 at 737281): what sets the
  erosion rate?
- The `r²≈0.21` residual of `|S| ~ τ(p−1)`: the next covariate.

## Also corrupted — MISSING-TWELVE table (fixed in place)

Same buggy `primRoot` in `MISSING-TWELVE-C.probe.js` → two table
entries at composite-root frames were wrong:

```
p          buggy → fixed
786433     340  → 372   (odd 302→121, even 38→251)   g: 5→10
61441      457  → 590   (odd 333→364, even 124→226)  g: 11→17
```

The frame-dependence verdict stands — strengthened, if anything
(`372` and `590` are still not `156`; the inflation is real, just
mis-measured at the degenerate frames).

*Session: trinity branch, post-publication frontier dig.
Correction: same-day sister-seat rerun, verified in-repo.*
