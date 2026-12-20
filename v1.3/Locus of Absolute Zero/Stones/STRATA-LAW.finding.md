# STRATA-LAW — the gcd-filtration is the covariant skeleton: strata are unit-torsors, the pseudo-inverse is a true quotient-inverse, and every law-failure has a named corrupt channel

**Status: VERIFIED — `node STRATA-LAW.probe.js` → 7/7.** 8 frames,
gauges `{3,5,17}` (mixed unit/non-unit by frame).

The theorem the tetrabit/fanobit reading predicted: the "non-unit
stratum" of FROB-SCRAMBLE is not a residue — it is a **filtration of
cells**, each a principal homogeneous space, and the covariant law
fails only where a named channel is corrupt.

## The skeleton (SL1, SL2 — exact)

```
ℤ/(p−1) = ⊔_{d | p−1}  d·U((p−1)/d)
```

Every `j` lies in exactly one stratum `d = gcd(j,p−1)`, and
`j = d·u` with `u` a unit mod `(p−1)/d` (0 exceptions, all frames).
The "corrupt" pseudo-inverse of FROB-SCRAMBLE is **a true inverse
one level down**: `invMod`'s output `t` satisfies

```
(j/d)·t ≡ 1   (mod (p−1)/d)        — 0 exceptions
```

so `mj = m0·t` carries real inverse data in the *quotient* — the
stratum is a lawful object, not a garbage zone.

## The two corrupt channels (SL3 — the complete failure account)

The covariant law `K_c(j) = K_1(c·j mod p−1)` fails **iff** a
channel is corrupt, and there are exactly two:

```
channel 1 — stratum ambiguity VISIBLE:
    M(d) = m0·(p−1)/d ≢ 0 (mod 2048)
    (the kernel reads mj only through {parity, 2mj mod e≤4096};
    the stratum's pm1/d-ambiguity is invisible iff M(d) = 0)
channel 2 — the GAUGE is a non-unit:
    gcd(c, p−1) > 1  ⟹  g^c not primitive, c⁻¹ garbage
```

Measured partition of every miss in the sweep:

| channel | misses under unit gauges | misses under non-unit gauges |
|---|---|---|
| invisible stratum | **0** (all frames) | 26–501 |
| visible stratum | 5–107 | adds more |

**Under true gauges the law is exact on every invisible stratum —
misses live ONLY on visible ones.** Under non-unit `c` (which is
not a gauge at all — the gauge "space" stratifies identically:
units = automorphisms, non-units = degenerate maps), misses appear
on invisible strata too. Every failure in every frame has a named
channel; there is no unexplained remainder.

## Fermat is the degenerate case (SL4)

At `p−1 = 2^16`, `m0 ≡ 0 mod 2048` → `M(d) = 0` on **all 11 strata**
→ the full monoid law, non-units included (3072/3072). The strata
there are exactly `{d1,d2,…,d512,d65536}` — the **v₂ ladder = the
ideal-chain species themselves**: the even species ARE the
gcd-strata of the group. The "ideal chain" of the species mosaic
was the gcd-filtration all along.

## Strata are torsors (SL5)

Each stratum `d·U((p−1)/d)` is a principal homogeneous space for
the quotient's unit group — free, transitive, verified. The
stratum IS the "tetrabit cell" made literal: not a subgroup but a
coset-object, lawful internally (own quotient arithmetic), open at
the boundary (the quotient's units, not the group's).

## The ±-mechanism (SL6)

`gcd(p−1−j, p−1) = gcd(j, p−1)` — the group antipode **always**
preserves strata (all frames, all j). The window antipode `1024−j`
**crosses strata at every q>1 frame** (88–818 j's per frame) —
because `1024 ≢ 0 mod q`, it moves j between a unit and a non-unit.
That is the exact mechanism of LD4's "broken ±-closure": the
window's `±` jumped strata; the group's `±` never does.

## The synthesis — where this leaves the arc

- The covariant law `K_c = K_1∘(·c)` is **exact and universal** on
  the bi-unit locus: true gauge + invisible-ambiguity stratum —
  which at `q>1` means units, at Fermat means everything.
- The strata are the skeleton: `d`-level replaces "unit/non-unit"
  with a *filtration*, each level a unit-torsor.
- The gauge space has the same skeleton: `U(p−1)` = real gauges;
  non-unit `c` = the degenerate stratum — "gauges" that are not
  gauges produce the only unexplained-looking misses.
- `ord_q(2)`'s replacement observable is `M(d)`: the scramble is
  organized by the **ambiguity-visibility map** `d ↦ m0·(p−1)/d
  mod 2048`, a pure 2-adic quantity.

## Open edges

- On *visible* strata under unit gauges, misses are partial
  (5–107 of the stratum) — the fine predicate is the algorithm's
  canonical `t` choice vs `c⁻¹t` mod the effective read-depth;
  a sharper per-j condition should exist.
- The stratum mosaic at `q>1` should carry its own species
  anatomy — partition restricted to a stratum = the "species of
  the quotient"? (The `v₂`-ladder did this at Fermat.)
- `M(d)` across frames: which `d | q·2^a` become visible is set by
  `m0`'s 2-adic valuation vs `a` — a frame-invariant formula?

`STRATA-LAW.probe.js` — stratum decomposition, quotient-inverse
check, two-channel miss accounting, torsor verification, dual-
antipode stratum-crossing census.
