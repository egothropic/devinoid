# WINDOW-CYCLE — the window is a ℤ/1024 circle; covariance is depth-universal in windows, resolution-tender in kernels

**Status: VERIFIED — `node WINDOW-CYCLE.probe.js` → 6/6.**

Pushes the GAUGE-CYCLE covariant law `K_c(j) = K_1(c·j mod
jMod)` through every instrument dial: window width, Jacobi
depth, kernel resolution, and more `q > 1` frames.

## Results

- **WC1 — the window is a fundamental domain.** `K_1(j) =
  K_1(j + 1024)` for **all 1024** j (zero exceptions): the
  kernel lattice is exactly 1024-periodic in `j`. The census
  window is one period of a `ℤ/1024` circle — which is *why*
  the covariant action is `c·j mod 1024`, not `c·j`.
- **WC2 — covariance tracks the window.** At `jMod = 2048`:
  `K_c(j) = K_1(c·j mod 2048)`, 128/128 sampled gauges.
- **WC3 — the stabilizer tracks the PERIOD, not the window.**
  At `jMod = 2048` the stabilizer stays `{±1 mod 1024}`
  (order 8) — because `c = 1023` sends `j ↦ 1024−j` on the
  doubled window, and `K(1024−j) = K(−j) = K(j)` by
  period + `±`-closure. The stabilizer is the orbit-kernel of
  the *true* lattice period.
- **WC4 — covariance is window-depth-universal.** With
  `winHi = 14` (e ≤ 16384) the gauge space grows to
  `c mod 16384` = 8192 classes; covariance holds on all 256
  sampled. The `j ↦ c·j` law doesn't care how deep the Jacobi
  windows go.
- **WC5 — but it IS kernel-resolution-tender.** At `keyPow =
  14` everything refines: **205 species** (the 156 split),
  covariant classes shrink to `{c mod 2048 ∈ {1, 1023}}` (4),
  stabilizer shrinks to `{±1 mod 2048}` (4). And per the w-dig:
  `w_c(j) = w_1(c·j)` holds **integer-exact only for small c**
  (e.g. c=3: 50/50); for general c the w-vectors differ even
  mod 2^13 — yet the kernel was blind to the difference at
  `keyPow=13`. **Kernel covariance at keyPow=13 is an
  annihilator-blindness phenomenon, not w-equality**; one bit
  deeper, the kernel sees the difference. The `156`-species
  structure is intrinsically a `mod-2^13` datum.
- **WC6 — the converse holds cleanly.** 8 `q > 1` frames × 16
  sampled gauges: **0 real covariance** on full-window
  verification. (Caution banked: the low-j probe region at
  `q > 1` is kernel-degenerate — 557057 produced 782/2048
  *screen* passes that all failed full verification. The
  screen-pass count is itself a frontier-fuzziness datum.)

## The refined conjecture (now sharply stated)

```
q = 1   ⟺   the census is gauge-covariant:  g ↦ j ↦ c·j
```

Forward direction: verified at Fermat on the full 2048-class
cycle at keyPow=13, plus jMod=2048 and winHi=14 extensions.
Converse: 8 q>1 frames, 0/128 verified covariant gauges.

## Open edges

- Why is the lattice period exactly 1024 = `jMod`'s default —
  is it `keyPow − 3`, the `2^10` cyclotomic depth, or a
  coincidence of instrument constants? (jMod=1024 was chosen;
  the PERIOD being equal is the datum.)
- The keyPow ladder: 156 (k=13) → 205 (k=14) species —
  does refinement converge (a true kernel limit) or keep
  splitting to 2048 singletons?
- What replaces `j ↦ c·j` at `q > 1` — is the gauge action
  there conjugate to a non-multiplicative map, or genuinely
  scrambled?

`WINDOW-CYCLE.probe.js` — same permuted-count gauge engine as
GAUGE-CYCLE; period/covariance/stabilizer screens on kernel
signatures; full-window verification for all conjectural
claims.
