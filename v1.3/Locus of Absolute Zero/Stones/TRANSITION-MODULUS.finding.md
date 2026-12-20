# TRANSITION-MODULUS — `e* = 2^T` is a physical modulus

`TRANSITION-MODULUS.probe.js` → **3/3.** The `EQ` flip on `s=0, m>1`
strata is a **level-localized event exactly one fold-rung wide** — it
appears iff `e* = 2^{T}` is a probed modulus, with zero leakage into
neighboring levels.

## The grid test

Sparse-grid `b=2` instruments (same antipodal folds, only the probed
moduli change) at the full odd window:

| grid | `T` even (`e* = 4^k`) | `T` odd (`e*` between powers of 4) |
|---|---|---|
| `{16,64,256,1024,4096}` | `EQ` at exactly `e*`, `NEG` elsewhere | **`NEG`-total — flip invisible** |
| `{32,128,512,2048}` | **`NEG`-total — flip invisible** | `EQ` at exactly `e*`, `NEG` elsewhere |

- 90 stratum-levels tested, **zero off-`e*` `EQ` dominance** (TM3).
- The even ideal-chain stays `EQ`-total under every grid — verbatim
  `1.000` (TM4); the blind channel is grid-invariant too.
- A naive `b=4` fold destroys the channel entirely (exploratory): the
  `b=2` fold's translate pair `{x, x+e/2}` IS the antipodal pair —
  the fold is `±`-organized by construction. A 4-fold merges two
  doublings into one rung (the 2-to-1 collapse) and scrambles.

## What this proves

`e*` is **intrinsic to the stratum** — `T = 3 + v₂(m0) + v₂(m−1)` names
a physical dyadic modulus where the `±`-relation flips sign, not a
property of the fold grid that happens to resolve it. Decoherence is not
gradual: the `±`-symmetry is clean below `e*`, flips at `e*`, and (at the
full window) is clean above it — a single localized defect.

## The `3`, settled to intrinsic

`e* = 8 · 2^{v₂(m0)} · 2^{v₂(m−1)}` — the transition pays **one cube**
(`F₂³`, the shell housing both door-phases `0=−1` and `7≡−1`) times the
kernel depth times the stratum's bit-skeleton depth. `U(8) = V₄` is the
last sign-pure unit group (`U(16) = ℤ/4×ℤ/2` grows a real cyclic
factor); the formula's constant is the depth where the dyadic unit
tower's structure changes — standing as the mechanistic candidate, now
with `e*` confirmed object-side rather than instrument-side.

## Open edge

- The aggregate `EQ`-identity (even-sublattice sign-invariance, sum-level)
  and the flip mechanism itself (why exactly one level, and why `EQ`
  rather than wild) remain unproven. The flip's narrowness is now
  measured; its content is next.
