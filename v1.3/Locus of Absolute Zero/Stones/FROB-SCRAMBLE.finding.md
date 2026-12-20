# FROB-SCRAMBLE — the covariant law is UNIVERSAL: `K_c(j) = K_1(c·j mod p−1)` on units; the q>1 "scramble" was the non-unit stratum + the wrong codomain

**Status: VERIFIED — `node FROB-SCRAMBLE.probe.js` → 5/5.** 8 frames
(Fermat + 7 with `q ∈ {3,7,9,15,17,21,23}`), gauges `c ∈ {3,5,17}`.

Answers the edge opened at the Nadirs/quasicrystal discussion: is the
q>1 drift organized by `ord_q(2)` — Frobenius's order on the odd part?
**No — and the truth is stronger: the covariant law was never
Fermat-only. It was mis-stated.**

## The corrected theorem (FS1 — the upgrade)

```
K_c(j) = K_1(c·j mod (p−1))    for all UNITS j ∈ ℤ/(p−1), all frames,
                               all gauges — 0 misses in 8×3 sweeps
```

GAUGE-CYCLE's `mod 1024` form is the Fermat *shadow* of this: at
`p−1 = 2^16` the kernel map is 1024-periodic, so `c·j mod 2^16`
reduces to `c·j mod 1024` on the window. At q>1 there is no
1024-period (FS4: fails everywhere), so the true codomain `ℤ/(p−1)`
is forced into view. **Gauge = unit multiplication on the whole
group; the window ℤ/1024 is a slice, not a fundamental domain.**

The algebra is exact: `frameWs` reads `mj = m0·invMod(j, p−1)` and
count arrays permuted by `c mod e`; substituting `j ↦ c·j mod p−1`
gives `m0·(cj)⁻¹ = c⁻¹·m0·j⁻¹` — identity, whenever the inverse
exists.

## The two corruptions, separated (FS2)

- **Non-unit stratum**: `j` with `gcd(j,q) > 1` has no inverse mod
  `p−1`; `invMod` returns the extended-gcd residue — deterministic
  garbage. `683/1024` of the window at `q=3`, `534–751` elsewhere.
  *All* law-failures live here (miss counts 5–539 vs exactly 0 on
  units). This is the entire source of LD3's "novel kernels" and the
  partial-covariance hits.
- **Fermat's evens escape**: at `p−1 = 2^16`, `m0 ≡ 0 mod 2048` makes
  every `mj`-read inert (`mj mod 2048 = 0`, `s4` constant, `foldB`
  shift 0) — so even-j garbage `invMod` output is *unreadable*.
  Fermat's non-units hit the law 1536/1536 despite corrupt inverses.

## ±-closure is universal too (FS3 — second correction)

LD4's "±-closure is Fermat anatomy" tested `K_1(j) = K_1(1024−j)` —
the *window's* minus. The group's own antipode is `p−1−j`:

```
K_1(j) = K_1(p−1−j)  on units:  100% at EVERY frame
   (341/341, 439/439, 341/341, 273/273, 482/482, 292/292, 490/490)
```

Window-antipode closure (the old measurement): 102–472 per frame —
the "broken" reading was comparing `j` to `1024−j`, which at `q>1`
isn't the group inverse. The `±`-structure is universal on units.

## What IS Fermat anatomy — refined

Not covariance, not ±-closure. The genuinely Fermat-only data:

- the window `[0,1024)` is a **closed fundamental domain** (1024-period
  + every odd j a unit mod `2^16`)
- `m0`'s maximal 2-adic valuation rendering `mj` inert on non-units
- hence the mod-8 mass-swap, the {±1 mod 1024} stabilizer, the
  species mosaic — all *window*-phenomena of the closed-domain frame

## The ord_q(2) verdict (FS5 — honest negative)

`ord_q(2) ∈ {2,3,4,6,6,8,11}` across the sweep; unit-residual = 0 —
nothing left for Frobenius-on-the-q-part to explain. Non-unit
miss-rates (0.3%–24%) track the stratum's size, not the order. **The
Nadir observable does not drive the species boundary** — the two arcs
remain complementary chapters, not a shared boundary theorem. The
correct mechanism is typing, not dynamics: the instrument divides j
into units (exact covariant law) and non-units (corrupt `mj`).

## Corrections issued

- GAUGE-CYCLE's "`q=1 ⟺ covariant gauge action`" conjecture:
  **resolved differently** — covariance is universal on units with
  codomain `ℤ/(p−1)`; what is `q=1`-unique is the window being a
  closed domain.
- LATTICE-DEPTH's LD3 (novel kernels, partial covariance) and LD4
  (broken ±-closure): both artifacts of the non-unit stratum and the
  `1024`-antipode. The corrected statements are FS1/FS3.
- FRAME-MASS's "partition moves under gauge at q>1": true on the
  window-slice; on the group it is the same covariant relabeling.

## Open edges

- The non-unit stratum itself: misses are only 0.3–24% — 75%+ of
  corrupt-inverse j's still satisfy the law. Is there a weaker
  correct statement on `gcd>1` j's (extended-gcd residues are
  pseudo-inverses mod `p−1/gcd`)?
- With the unit-law universal, the right census at `q>1` is on
  `U(p−1)` or a unit-subset window — does the species mosaic
  (±-tower, ideal chains) reform there?
- Does `keyOf` admit a corrected `invMod` (CRT piecewise inverse) so
  the full group is well-typed?

`FROB-SCRAMBLE.probe.js` — full machinery (buildBase/gaugeCtx/
kernelMask/keyOf), unit-stratified law tests, dual-antipode closure,
period check, ord_q(2) accounting.
