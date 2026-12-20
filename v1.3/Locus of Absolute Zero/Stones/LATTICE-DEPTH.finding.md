# LATTICE-DEPTH — the j-period IS the species metric; refinement peaks at keyPow=15; the spectrum itself moves at q>1

**Status: VERIFIED — `node LATTICE-DEPTH.probe.js` → 6/6.**

The three edges left by WINDOW-CYCLE, each resolved.

## LD1 — per-j periods: the lattice period is the species metric

Global period is **exactly 1024** (no smaller `P | 1024` works).
But the *per-j* minimal periods are a new observable — and they
are the species' own geometry:

```
even j:  period(j) = min(128, 2^(v2(j)+1))
         — EXACTLY the coset step of the j's ideal-chain species.
         The kernel repeats at the stride of the subgroup coset
         {j ≡ 2^v mod 2^(v+1)} it sits in. The v₂-stratification
         is legible directly off the period ladder.

odd j:   period ∈ {256, 512, 1024}  — histogram {56, 252, 204}
         — the species' internal orbit-spacing (which shift
         lands back inside the fiber), NOT v₂-determined.
```

Since species are kernel-equivalence classes, `period(j)` =
the smallest `P` with `j+P` in `j`'s own species — **the period
ladder is the fiber metric**. The even ladder is literally the
ideal chain (`⟨2^k⟩` coset steps), the odd ladder is the orbit
fusion structure seen from inside.

## LD2 — the keyPow refinement curve is NON-MONOTONE

Real kernel counts (full keys — the `n:sum:xo` signature
undercounts; e.g. 156 species → 82 sigs at keyPow=13):

```
keyPow: 12   13    14    15    16
species: 83  156   335   427   390   ← FALLS at 16
```

Refinement rises monotonically then **drops when MOD = 2^16
reaches `p−1` itself** — the kernel modulus meeting the frame's
own order is a coherence point, not just another resolution.
The `156`-species structure at keyPow=13 is one stratum of a
resolution tower that peaks near `p−1`.

## LD3 — at `q > 1` the gauge mints NOVEL kernels

```
p=12289  c=3:  242/1024 novel kernels, 271 follow j↦c·j
p=12289  c=17:  85/1024 novel,        543 follow j↦c·j
p=61441  c=3:  246/1024 novel,        264 follow j↦c·j
p=61441  c=17: 151/1024 novel,        398 follow j↦c·j
```

So the `q>1` gauge action is a **mix**: a fraction of the window
still follows the covariant `j ↦ c·j` law (more for `c = 17`
than `c = 3` — partial-covariance is c-dependent), a quarter of
the kernels are **genuinely novel** (absent from the base
spectrum — the spectrum itself moves, not just the labels).

## LD4 — ±-closure is a Fermat datum

```
Fermat base: 512/512 odd j ±-closed
12289 base:  170/512  → under c=3: 4/512
61441 base:  106/512  → under c=3: 2/512
```

The ±-orbit structure that *defined* the Fermat species
(SUBSUM-TURNPIKE's mosaic) is frame anatomy too: `q>1` bases
are already non-±-closed, and a moved gauge kills what little
remains. Everything in the species anatomy that is not the
bare `(d,t)` FORM is Fermat-frame data.

## The honest tiering

- **Proven-grade (Fermat):** per-j period formulas (all 1024
  j verified), global period 1024, the keyPow curve.
- **Verified (q>1):** novel kernels appear, partial c·j
  adherence, ±-closure broken at base and killed by gauge
  (2 frames × 2 gauges).
- **Instrument note:** sig-based screening undercounts species
  (sig collisions) — LD2 uses real kernel keys.
- **Open:** which odd species give period 256 (56 j's) vs
  512 (252) vs 1024 (204)? Predicted: the orbit-fusion depth
  ({±513}-fused species → period 512; bare ±-pairs → 1024).
  And why does species-count *drop* at keyPow = v₂(p−1)?

`LATTICE-DEPTH.probe.js` — same gauge-simulation engine;
period ladder + keyPow curve + novelty/adherence fractions +
±-closure census.
