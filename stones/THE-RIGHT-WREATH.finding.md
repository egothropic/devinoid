# THE-RIGHT-WREATH — the braid is a double wreath

**Tier: verified (6/6 probe)** · probe: `THE-RIGHT-WREATH.probe.js`

## The mirror group

The right-Weyl generators close into a group of order 192 — the mirror
of `G_L`:

```
G_R = <R_e1, R_e2, R_h0123>   |G_R| = 192
```

(right-multiplication octonion maps; the same three word-generators on
the right side.)

## The right nucleus is Q8 — in the RIGHT group

The earlier `|N_R| = 2` was the **mixed** intersection
`G_L ∩ R_{h2}^{-1} G_L R_{h2}` — the wrong group. The correct return
subgroup lives in `G_R`:

```
N_R = G_R ∩ R_{h2}^{-1} G_R R_{h2}  =  Q8
    order sig {1:1, 2:1, 4:6}, nonabelian
    R_{h2}^{±1} N_R R_{h2}^{∓1} = N_R     (stable, both directions)
```

The right nucleus exists, is `Q8`, and is `R_{h2}`-stable — the full
return-group/nucleus structure of the self-similar action reproduces on
the mirror side. `[G_R : N_R] = 24` — matching the measured R_{h2}
fans-of-24 on R-clusters.

## The double wreath

The braid Schreier graph carries **two** cluster partitions:

| | L-partition | R-partition |
|---|---|---|
| cluster | `G_L`-orbit (Cay, 192) | `G_R`-orbit (Cay, 192) |
| intra edges | 3 L-Weyl | 3 R-Weyl |
| exotic ports | `L_{h2}`: 24 cosets of `N_L = Q8` | `R_{h2}`: 24 cosets of `N_R = Q8` |
| cross edges | R-Weyl = **bundle bijections** | L-Weyl = bundle bijections |

`R_b G_L R_b^{-1} ⊆ G_L` for all three R-Weyl generators — verified
elementwise — which is the algebraic form of the measured
"fan = 1 target × 192" bundle maps. By mirror symmetry, the L-Weyl gens
normalize `G_R`.

## The shared core

`|G_L ∩ G_R| = 16` — a closed subgroup whose elements act as `±I` on the
algebra world `{e0..e3}` (order sig `{1:1, 2:3, 4:12}`, nonabelian).
The two worlds' cluster groups overlap on module-only maps — the
intersection is the group of elements expressible simultaneously as
left-words and right-words.

## The heterogeneous fibers, explained

`R_{h2}` acting across the *L*-partition gives fibers `{24, 8}` over ~20
targets — no clean coset structure — because R_{h2} is the *clean* port
map of the **other** partition. On L-clusters its image-fibers are
governed by the ambient point-stabilizer, not a subgroup of `G_L`
(`Stab_{G_L}(R_{h2}·v0) = 1`, yet `|{g : R_{h2}g·v0 ∈ G_L·R_{h2}v0}| = 24`
while `|{g : R_{h2}gR_{h2}^{-1} ∈ G_L}| = 2` — the stabilizer lives
outside `G_L`). The right recursion should be built on **R-clusters**,
where the coset structure is exact by mirror symmetry.

## What this buys

- The right-side transfer machinery can be assembled exactly as on the
  left: cluster = `Cay(G_R)`, ports = `N_R\G_R` (24), `R_{h2}` hop =
  nucleus-flip section — all finite group theory.
- The **full-braid** growth problem = the interaction of the two wreath
  systems (two 24-regular quotients + cross bundle maps). The mixed
  fiber measurement says the two partitions are *transverse* — the
  braid's λ needs the two-structure dynamics, not a single tree.
- Standing left-over: minimal polynomial of `z*` for `λ_L = 2.278964`;
  the double-wreath profile dynamics for the full-braid λ.
