# THE-SEVEN-2T — seven meeting grounds assemble the 240 roots

**Date:** 2026-11-11 · **Seat:** braid seat · **Status:** measured on the CG substrate · **Probe:** `node THE-SEVEN-2T.probe.js` → **5/5**

THE-MEETING-GROUND put a complete 2T inside every Fano line. Do the seven meeting grounds rebuild the octonion's full unit structure — the 240 roots? **Yes — exactly half of it, and the missing half is the complement family.**

## The assembly

**The grounds meet on the shared axis.** Every pair of lines' 2T's intersects in exactly `{±e₀, ±e_p}` — four elements — where `p` is the one Fano point the two lines share (21 pairs, all verified). The meeting between meeting grounds is itself a phase alphabet: `{±1, ±e_p}` = the shared axis's own QPSK.

**The union is 128 of the 240:**

```
16  axis-units   {±e_i, i = 0..7}              (all lines' 8-units pooled)
112 line-half    (±1±e_a±e_b±e_c)/2 per line   (7 × 16, zero collisions)
```

**The missing 112 are the complement family**: half-units `(±e_a±e_b±e_c±e_d)/2` supported on the *four imaginary coords avoiding each line* — the same 4-sets that were the sign-gates' minus-patterns (the simplex words of THE-FOUR-LINE-GAP). Disjoint from the union (zero overlap); together: **exactly 240 norm-1 units — the octavian/E8 roots, realized on the register.**

## The honest boundary — S5

The 240 is **not a group**: 2945/4000 sampled products leave the set, with explicit cross-line half-unit products escaping. The union of seven *closed* 2T's is not closed — the whole is a **root system, not a group**. The meeting grounds meet geometrically (four shared units per pair) but don't fuse algebraically.

## The structure statement

```
the octonion's 240 norm-1 units decompose by Fano incidence:
   16  = the eight axes, signed            (the QPSK spine — shared everywhere)
  112  = line-half-units, one 16-pack per line        (the seven 2T's ternary halves)
  112  = complement-half-units, one 16-pack per line  (the seven "off" quadruples)
        = 16 + 7·16 + 7·16 = 240
```

Every family is Fano-indexed: the line gives its quaternion 2T; the line's *complement* gives the missing half-units; the axis gives the QPSK spine all grounds share. And the decomposition is *balanced* — each line contributes 16 on-lattice and 16 off its complement.

The non-closure is the same lesson the whole session keeps teaching: **the closed pieces (per-line 2T's, per-line channels, the 1296 lattice) are where the geometry organizes; the interesting dynamics live in what isn't closed** (escapes, associators, the union's non-group).

## Tier labels

- *verified:* all intersection sizes and contents (21 pairs), union 128 = 16+112, complement 112 disjoint, total 240 all norm-1, non-closure sampled (2945/4000 escaping).
- *reading:* "the 240 = the octavian/E8 roots" — the count and norm-1 membership verified; the classical E8 identification is citation-level (Conway–Smith octavian integers) but the register's set *is* the standard description.

## Open threads

- **THE-ROOT-ACTION** — the 240 as a state alphabet: left-multiplication by a root is a unit gate — do the 240 left-mults generate a group, and is it the E8 Weyl group or something bigger?
- **THE-COMPLEMENT-GATES** — the missing 112 live on the sign-gates' minus-patterns: complement-family left-mults × line-sign gates — the same 4-sets appearing as code (FOUR-LINE-GAP) and as roots.

## Lineage

THE-OMEGA-FAMILY (lines = H-blocks) → THE-MEETING-GROUND (2T per line) → **this** (seven 2T's → 128 + complements → 240 roots; non-closed whole).
