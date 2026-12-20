# GAUGE-CYCLE — the census is gauge-COVARIANT: `g₀` acts as `j ↦ c·j mod 1024`

**Status: VERIFIED — `node GAUGE-CYCLE.probe.js` → 6/6.**

FRAME-MASS found the Fermat partition "gauge-invariant"; the
full cycle shows the truth is sharper and more beautiful. The
gauge space collapses: `ind_h = c⁻¹·ind_g` is only ever read
mod `e ≤ 4096` (deepest Jacobi window), so there are exactly
**|U(4096)| = 2048 distinct gauges**, every one realized by a
primitive root. We swept all of them.

## The theorem

**At the Fermat frame, the census is gauge-EQUIVARIANT, not
invariant:**

```
K_c(j) = K_1(c·j mod 1024)        for all 2048 gauge classes
```

Changing the primitive root by `h = g^c` literally **multiplies
the j-window by `c`** — screen-verified on all 2048 classes,
full-census verified on a 12-c sample. The partition is
*covariant*: fibers relabel by `j ↦ c·j`.

Corollaries:

- **Kernel spectrum is gauge-invariant** (GC3) — covariance
  re-indexes the same multiset of distinct kernels. This is the
  correct form of the earlier "same partition under all roots"
  observation: the *spectrum* never moved; the *labeling* does.
- **Partition stabilizer = `{c ≡ ±1 mod 1024}`** (GC2, order 8)
  — exactly the units that act as `j ↦ ±j` on the window.
  Species are `±`-closed, so `±j` can't split a fiber; every
  other `c` moves at least one `±`-pair between fibers. The
  stabilizer is the deepest rung of the SUBSUM-TURNPIKE
  `±1 mod 2^k` fusion tower, at `k = 10` — **the partition's
  own orbit-structure is its stabilizer**.
- **The mass-triple swap demystified**: `g₀ = 3 ↔ 5` has
  `ind_3(5) ≡ 931 ≡ 3 mod 8`, and `j ↦ 3·j mod 8` permutes
  `{1↔3, 7↔5}` — swapping the `{±1}` and `{±3}` classes
  *wholesale*. The "exact swap" was covariance + `c ≡ 3 mod 8`,
  not a coincidence of mass accounting. Any gauge with
  `c ≡ ±3 mod 8` swaps the classes; `c ≡ ±1 mod 8` preserves
  them. **The mass direction is the gauge's mod-8 residue.**

## At `q > 1` frames — covariance itself fails

Sampled 32 gauge classes at `p = 12289` (q=3) and `p = 61441`
(q=15): **0 covariant**. The clean `j ↦ c·j` action exists only
at `q = 1`. Mechanism: `mj = m0·j⁻¹ mod (p−1)` — rescaling
`m0` by `c⁻¹` composes into `j ↦ c·j` exactly when the modular
inverse lattice is pure 2-power (`p−1 = 2^16`); the `q`-side
wraparound at `p−1 = q·2^a` scrambles it. **This is the
corrected content of "the Fermat frame is gauge-unique":
it is the unique frame where the gauge group acts cleanly as
unit multiplication on the window.**

## Contamination found & corrected

FRAME-MASS ran `censusFull(p, B2, 3)` unconditionally — but
**3 is not primitive when `3 | q`** (verified: 4 of its 7
non-Fermat frames — q ∈ {3, 9, 15, 21} — ran the degenerate
census on a subgroup `ind`-table). Its frame-table numbers for
those frames (species counts, collision counts, t-histograms)
were the degenerate versions. FRAME-MASS.probe.js has been
patched to `primRoot` per frame and re-run; the qualitative
survivors are noted in its finding. **Lesson banked: always
verify `g₀` primitivity — a non-primitive root silently yields
a plausible-looking but wrong partition.**

## The honest tiering

- **Proven-grade at Fermat:** covariance `K_c(j) = K_1(c·j)`,
  all 2048 classes (signature-screened, census-verified sample);
  stabilizer `{±1 mod 1024}` (fully census-verified, all 8);
  spectrum invariance.
- **Verified:** covariance fails at the two sampled `q > 1`
  frames (0/32 each).
- **Conjecture:** `q = 1` ⟺ the gauge acts as unit
  multiplication on the window — the refined form of the
  earlier gauge-invariance conjecture. One direction is now
  proven-at-Fermat; the other rests on 2 sampled frames.
- **Open:** does covariance hold *formally* — is
  `K_c(j) = K_1(c·j)` provable from `mj ↦ c⁻¹mj` alone, or is
  there census depth at which it breaks (larger `jMod`,
  deeper `winHi`)? The `mod 1024` wraparound of `c·j` is
  itself a datum: the window is a `ℤ/1024` circle.

## Open edges (refreshed)

- **Conjecture (clean):** `q = 1` ⟺ covariant gauge action.
  The Fermat family is thin — strengthen via more `q > 1`
  frames and by pushing `winHi`/`keyPow` deeper at Fermat
  (does covariance survive deeper windows?).
- The `mod-8` class permutation: `c ≡ 3 mod 8` swaps `A↔B`.
  At other frames, what replaces the mod-8 class action?
- jMod dependence: at `jMod = 2048` does the stabilizer become
  `{±1 mod 2048}`? (Predicts the stabilizer tracks `jMod`'s
  orbit-kernel.)

`GAUGE-CYCLE.probe.js` — permuted-count-array gauge simulation
(`jacCounts_h(e)[i] = jacCounts_g(e)[c·i mod e]`,
`m0 ↦ c⁻¹m0`), O(e) per gauge; kernel bitmask + signature
screening; full-census verification on samples.
