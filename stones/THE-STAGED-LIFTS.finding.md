# THE-STAGED-LIFTS — finding (8/8 GREEN)

Continues `LITERATURE-WALK.crypto-arithmetic.md`'s lift program.
`THE-EXACT-REGISTER` proved lift 1 (ℤ[ω] on the eigen sector);
this stone proves lifts 2 and 3 — **the entire crypto stack now has
a proven exact substrate.**

## The lifts, built

**Lift 2 — ℤ[ζ₇] and ℚ(ζ₂₁).** Seventh roots as exact 6-tuples
(`ζ⁶ = −(1+ζ+…+ζ⁵)`); two-sector cells as pairs `x₀ + ω·x₁` over
ℤ[ζ₇] (degree-12 field, integer pairs throughout). The corpus's
deposit formula `ω^u + ω^v·ζ^j` lifts verbatim — max gap to f64:
1.6e-16, i.e. the f64 version was the approximation.

**Lift 3 — dyadic ℚ.** Every braid-generator entry is `n·2⁻ᵏ` (max
denominator 2¹ measured, consistent with FD6's ≤2³ at depth); the
fiber action lifts to BigInt-numerator / shared-power-of-2
arithmetic. `w·e₀` for σ₁σ₂σ₁ computed exactly: gap to f64 = 0.

## What exactness bought, measured

| check | the decidable predicate gained |
|---|---|
| SL2 | **degenerate-drift scar closed by arithmetic**: `ord(ζ)` is exact equality — `ord(ζ₁)=7`, `ord(ζ₇≡1)=1` computed, not assumed. The scar that silently greened two stones is now a *failed predicate*. |
| SL4 | **det≠0 decidable**: real-mint det ≡ 27 (integer, no threshold); rank-1 product material ≡ 0 exactly |
| SL5 | eigenresidence ≡ 0 inside the degree-12 ring — the lift doesn't weaken sector-E |
| SL6 | generator dyadicity + BigInt action: fiber arithmetic exact |
| SL7 | **the fiber consequence**: image equality decidable (one BigInt cross-multiply) ⟹ stabilizer counts become exact integers ⟹ **species-depth hardness is now arithmetically measurable** — FS5's door was waiting on this lift, not on protocol design |

## The completed map

```
EXACT (proven):   ℤ[ω] eigen sector — EXACT-REGISTER (6/6)
                  ℤ[ζ₇] drift ratchet + deposits — this stone
                  ℚ(ζ₂₁) two-sector record + det — this stone
                  dyadic braid/fiber layer — this stone
STAYS ℝ:          the physical sensor only — RSSI is measured,
                  not algebraic; the epsilon belongs there
```

The scar-class closed **by arithmetic, not vigilance**: every
epsilon-window integrity predicate, the ζ=1 degenerate drift
(now a decidable primitivity test), det-thresholds, `toFixed`
comparisons, the ×1e6 window family.

## Named continuation

- **the exact fiber census** — rerun the stabilizer-count
  experiments (49 → 3.1 → 1.7 → 1.5) on integers, then measure
  species-depth growth exactly. The hardness-instantiation door
  now has its substrate.
- Sensor stays approximate *by nature* — the one honest epsilon.

**Ground:** `THE-STAGED-LIFTS.probe.js` (8/8) ·
`THE-EXACT-REGISTER.probe.js` (6/6) · `LITERATURE-WALK.crypto-arithmetic.md`
