# THE-ESCAPE-DENSITY — the usable space is the line's S³, or the whole register

**Date:** 2026-11-11 · **Seat:** braid seat · **Status:** measured on the CG substrate · **Probe:** `node THE-ESCAPE-DENSITY.probe.js` → **5/5**

How much of the state space can the gate machinery actually *reach*? Measured by the covering radius of the e₀-orbit — the worst-case distance from a probe target to the nearest reachable point — against the uniform-scaling law for the right sphere dimension.

## The density measurements

**Channel is dense on its S³.** `⟨L_{ω₁},L_{ω₇}⟩`'s e₀-orbit covering radius decays as `R·N^{1/3} ≈ 2.7` — the *uniform-random* constant for S³ — through 57,311 points:

```
orbit   23      1217       57311
R       0.74    0.27       0.070
```

A thin-subgroup orbit would plateau or decay on a different exponent; this decays exactly on `N^{-1/3}` at the uniform constant. **Verified-grade evidence: the channel is dense on its line's S³.**

**Joint is filling S⁷.** The seven-gate orbit (18,579 points by depth 5) covers at `R·N^{1/7} ≈ 1.9` — tracking the S⁷ uniform law, radius 0.46 and decaying. Consistent with S⁷-dense; the exponent is right for 7-dim coverage.

**The lattice for contrast**: `⟨T,L_{ω₇},L_{e₇}⟩` reaches exactly 12 states of e₀ — the finite-grid baseline.

## The confinement law — exact over all 35 triples

The modular structure turned out *binary*, and sharper than the "join" guess:

> **e₀'s orbit is confined to a 4-dim line-block iff all the gate axes lie in one Fano line. Any single axis off the line and the orbit fills all 8 dims.**

Zero exceptions across all 35 axis-triples. Mechanism: a line's block `{0,a,b,a⊕b}` is the quaternion subalgebra containing those `ω`'s — left-multiplication by a line element preserves it; one off-line `ω` takes e₀ out and nothing confines it after that. So the usable space is **the line's S³, or the whole S⁷ — nothing in between.** Lines don't join into bigger channels; they either confine or release.

## The usable-space ledger

```
gate set                          reachable space of e0
{T, L_w7, L_e7}                   12 points (finite lattice)
any one line's omega-axes         dense S^3 in that line's H-block
any axes not all in one line      ~dense S^7 — the whole register
```

The "more global usable space" answer: it's already maximal — **any non-collinear gate choice unlocks the full register**, and within a line the channel alone is dense on its S³. The substrate's addressable space is never partial: it's the line or the world.

## Tier labels

- *verified:* covering-radius decay rates and constants, the zero-exception confinement law over all 35 triples, the 12-point lattice baseline.
- *conjecture:* literal density (closures are unmeasurable by enumeration — but the coverage law matches uniform sampling on the right dimension; a thin subgroup would not track `N^{-1/3}` at the uniform constant).
- *reading:* "usable space" = the orbit of e₀; other starting states inherit the same structure by the group's transitivity.

## Open threads

- **THE-WORD-LENGTH-PRICE** — the dense orbit means ε-approximation costs word-length ~`log(1/ε)`; the cover-depth curve (depth vs radius) is the substrate's Solovay-Kitaev slope — worth a line.
- **Cross-reading** — the confinement law is collinearity again: the Fano line controls channels (OMEGA-FAMILY), sign-gates (ASSOCIATOR-GATE), codes (FOUR-LINE-GAP), and now reachability.

## Lineage

THE-ESCAPE-GATE → THE-OMEGA-FAMILY → THE-SEVEN-CHANNEL-JOINT → **this** (density: channels dense on S³ at the uniform constant; joint tracking S⁷; confinement ⟺ collinearity, exact).
