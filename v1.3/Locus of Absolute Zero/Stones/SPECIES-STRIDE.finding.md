# SPECIES-STRIDE — `period(j) = 2^{orbit-level}`: the kernel lattice period IS the species' fusion level

**Status: VERIFIED — `node SPECIES-STRIDE.probe.js` → 4/4.**

Resolves the open edge from LATTICE-DEPTH: the odd-j period
histogram `{256:56, 512:252, 1024:204}` decomposes exactly by
the species' orbit-fusion level.

## The theorem

For every odd species, three invariants coincide:

```
period(j) = the species' shift-stabilizer in ℤ/1024
          = 2^(orbit-level),  where orbit-level = minimal k with
            the species closed under ·{±1 mod 2^k}
```

And the (size, level, period) table is a **complete
invariant** — all 149 odd species fall into exactly 5 cells:

```
species           size  level  period   count   content
U₈-octets           8     8      256      5    single {±1 mod 256}-orbits
                                              (= ⟨−1⟩×⟨257⟩-orbits — the
                                              5 deepest fusions of
                                              SUBSUM-TURNPIKE's octets)
V₄-quads            4     9      512     48    j·{±1,±513}-orbits
U₉-octets           8     9      512      8    two U₉-orbits fused
±-pairs             2    10     1024     68    bare {±j}
linked-quads        4    10     1024     20    two ±-pairs bridged by a
                                              ±1-mod-128 multiplier — the
                                              LINK is level-7 but the
                                              closure is level-10:
                                              link-depth ≠ stabilizer-depth
```

## The mechanism

A species fused at level `k` is closed under `u = 1 + 2^k·m`
multipliers; choosing `m ≡ j⁻¹ mod 2^{10−k}` gives
`j·u ≡ j + 2^k` — so `j + 2^k` always lands in the fiber, and
`2^k` is a period. Conversely the closure level bounds it below.
`period = 2^level` holds on all 149 odd species with zero
exceptions (SS3), and `period(j)` equals the fiber's minimal
power-of-2 shift-stabilizer for every j (SS1, 0 mismatches).

## Corrections & refinements

- The earlier "{±1 mod 128}-orbit" description of the 20 quads
  (SUBSUM-TURNPIKE) needs precision: the pairs are **linked by**
  a level-7 multiplier but the species' closure level is 10 —
  the bridge is not a stabilizer. The (size, level, period)
  table now separates "fused" from "linked" cleanly.
- The sig-based period histogram (LATTICE-DEPTH) overcounts
  level-8 j's (56 vs the true 40) — 16 j's share kernel
  *signatures* at shift-256 without sharing fibers (sig
  collisions). Fiber-based periods are the honest ones.
- Combined with LATTICE-DEPTH's even ladder: **the complete
  period spectrum is** —
  even `j`: `min(128, 2^{v2+1})` (ideal-chain coset step);
  odd `j`: `2^level` (orbit-fusion depth). One observable reads
  both stratifications.

## The honest tiering

- **Proven-grade at Fermat:** the full (size,level,period)
  table, period = 2^level, period = fiber-stabilizer —
  zero exceptions on all 149 odd species.
- **Frame anatomy:** all of this is at `keyPow=13`, Fermat —
  per LATTICE-DEPTH/LD4, none of it survives `q > 1`.
- **Open:** the 20 linked-quads' level-7 bridge multipliers —
  which `u` values occur? (Same question as KERNEL-LATTICE's
  collision-move classification, one level up.) And the
  collision species: which table cells do they occupy?

`SPECIES-STRIDE.probe.js` — real census fibers (Fkey-level),
fiber shift-stabilizer, orbit-level closure test, cross-tab.
