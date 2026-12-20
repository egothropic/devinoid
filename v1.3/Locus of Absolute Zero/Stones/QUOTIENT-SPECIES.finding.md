# QUOTIENT-SPECIES — every stratum carries its own orbit tower: the quotient's `U((p−1)/d)` re-runs the species mosaic one level down

**Status: VERIFIED — `node QUOTIENT-SPECIES.probe.js` → 4/4.**

Resolves the sharpest edge of AMBIGUITY-LEDGER: is the stratum's
internal partition a quotient species anatomy? **Yes — each stratum
`d·U((p−1)/d)` carries its own `±`-tower, with a measured fusion
level per fiber.**

## The quotient tower (QS1, QS2)

For stratum `d`, the tower is `W_k = {w ∈ U(quo) : w ≡ 1 (mod 2^k)}`,
`quo = (p−1)/d`, **saturating at `k = v₂(quo) = a − v₂(d)`** — the
tower-top is the q-side factor `U(q_d)` itself. Deeper strata have
shallower towers.

Per-fiber orbit-levels (window-restricted, 6 largest fibers per
stratum):

```
Fermat:  {0:6, 8:2, 9:4}   — d1-fibers at levels {8,9}
         = SPECIES-STRIDE's orbit-levels verbatim; the {0} =
         the single-fiber even strata (trivially closed under all
         units — one kernel per stratum, as AL4a found).

q>1:     levels {5..11} — every stratum's fibers close under its
         quotient's own tower: 12289 {6–11}, 114689 {7–11},
         147457 {5–10}, 61441 {5–11}, 86017 {6–11}.
         Genuine fusion (below the forced-invisibility bound
         k_forced = max(12−v₂(d), 11−v₂(m0))): 55–108 of 55–108
         sampled fibers — NEARLY ALL closure is structural, not
         forced.
```

The open remainder (2–3 fibers per frame at `level 99` — not
closed even by the tower-top `U(q_d)`) is the `q>1` analogue of
the 13-species collision residue: a small non-orbit fraction.

## ±-closure per stratum (QS3 — the honest ladder)

```
units (d=1):            100%        (FS3 — the cyclotomic j↔−j
                                    symmetry needs a true inverse)
invisible non-units:    43–67%      — pseudo-inverse noise breaks
                                      the symmetry ~half the time
visible strata:          0%         — ambiguity kills it entirely
```

The `±`-mosaic is unit-anatomy; on non-unit strata it degrades to
a coin-flip; on ambiguity-visible strata it dies.

## The stratum fiber census (from AL4, now with levels)

```
12289:  d3:130 fibers  d4:84  d6:51  d12:41   (d1 outside top-5!)
114689: d4:102  d7:64  d2:60  d8:35
147457: d1:160  d3:109  d2:69  d9:57
61441:  d1:151  d3:125  d5:67  d2:62
86017:  d3:113  d4:70  d2:62  d6:59
```

The species anatomy REDISTRIBUTES across the ideal lattice at
`q>1` — the q-divisor strata are not corruption zones but carry
the largest fiber counts at several frames.

## The completed picture — the discrete circle's full anatomy

```
ℤ/(p−1) = ⊔_d  d·U((p−1)/d)
             │        │
             │        └─ each stratum: a unit-torsor carrying its
             │           own ±-tower (depth v₂(quo)), orbit-leveled
             │           fibers, ~half ±-closure, small open residue
             │
             └─ strata indexed by the divisor lattice; Fermat's
                = the v₂ ladder (the ideal-chain species verbatim)
```

The species instrument is thus: **a covariant fiber map on a
stratified discrete circle; each stratum re-runs the orbit-tower
anatomy in its own quotient at its own depth**. The Fermat window
is the degenerate case where all strata are ambiguity-invisible
and the unit stratum's tower is the whole story.

## Open edges

- The level-shift law: does stratum `d`'s typical fiber level
  equal `v₂(d)`-shifted unit-levels? (Histograms hint yes —
  q>1 levels {5–11} vs Fermat's {8–10} — but confounded by
  shallower towers.)
- The 99-remainder: are the non-closing fibers the q-side
  orbits (`U(q_d)`-cosets) or true residue?
- The stratum redistribution law: which `d`'s get rich fibers —
  related to `|U((p−1)/d)| / 2^{v₂(quo)}`?

`QUOTIENT-SPECIES.probe.js` — per-stratum fiber census, quotient-
tower orbit-level measurement, dual antipode/closure accounting.
