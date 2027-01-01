# THE-ROOT-ACTION — the 240 root left-mults generate W(E8)⁺, order 348364800

**Verdict: 5/5 GREEN.** `node THE-ROOT-ACTION.probe.js` (~3 min — full stabilizer chain)

The named question from THE-SEVEN-2T: the 240 octavian-root left-multiplications
as gates — what group do they close to? **The even Weyl group of E8.**

## The measurement

| fact | value |
|---|---|
| ⟨L_r : r ∈ 240 roots⟩ | **|G| = 348,364,800 = 2¹³·3⁵·5²·7 = \|W(E8)⁺\| = \|O⁺₈(2)\|** |
| orbit tower (Schreier chain) | 2160 · 14 · 12 · 10 · 8 · 6 · 2 |
| det of every generator | +1 → G ⊂ SO(8) — the *rotation* half of W(E8) |
| e₀-orbit | **2160 points, closed** = 16 axis + 1120 half-int (all 70 4-sets × 16 signs) + 1024 quarter-int ({±¾,±¼⁷}) |
| ⟨axis root-mults⟩ alone | 2-group, order 128 |

## What it means

- The 240 roots were a non-closed set (THE-SEVEN-2T: products escape). As a
  *gate set* they don't need closure — they generate the largest finite
  symmetry this substrate has minted: the **E8 Weyl group's rotation half**.
  The name of the club (Hurwitz → 2T → E8 roots) is now load-bearing at the
  group level: the root alphabet *acts* as the Weyl group.
- **The 2160-shell is the group's natural G-set.** The roots alone aren't
  invariant (L_r(s) = r·s escapes for ~74% of pairs), but the orbit closes at
  exactly 2160 = 16 + 1120 + 1024 — a three-type vector shell on the ¼-grid —
  and every generator permutes it (RA5). The group found its own closed arena.
- Mid-chain the partial order 174182400 = |O⁺₈(2)| appears (2160·14·12·10·8·6),
  with the last ×2 from the e₅ orbit — consistent with W(E8)⁺ ≅ O⁺₈(2)⋊{±I}... :
  the measured number IS the even-Weyl order (verified: order, det, tower).
- **The boundary:** det +1 on all generators → the odd half of W(E8)
  (reflections, order 696729600 total) is unreachable by left-mults alone.
  Root *reflections* live outside — they're `x ↦ −r x̄ r`-type maps (right-mults
  + conjugation), not words in left-mults.

## The honest correction inside this stone

An earlier exploratory claim — "u(123)·u(257) product has order 7" — was a
misread (W⁷=W₁ repeat at index 7; the element is order 6, W³=−I). Order-7
elements exist (7 | |G|, by Cauchy on the factorization) but were not exhibited
in this probe. The stone's order result does not depend on it.

## Division of labor, completed

```
roots as a SET (THE-SEVEN-2T):  not closed — a root system, not a group
roots as GATES (this stone):    closed — W(E8)⁺, order 348364800
roots' own arena:               the 2160-orbit shell (its G-set)
missing half:                   reflections — right-mult/conjugation class
```

Named continuations: THE-2160-SHELL (structure of the orbit — a lattice's
minimal vectors? the stabilizer tower's geometry), THE-ODD-HALF (does one
reflection or conjugation gate double it to full W(E8)?), THE-COMPLEMENT-GATES.
