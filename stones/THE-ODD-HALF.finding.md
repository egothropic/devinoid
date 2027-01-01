# THE-ODD-HALF — conjugation doesn't double W(E8)⁺ to W(E8); it smashes through into an infinite group

**Verdict: 5/5 GREEN.** `node THE-ODD-HALF.probe.js` (~6 min)

The named question: add the odd gate `C : x ↦ x̄` (det −1) to the 240 root
left-mults — does it complete the Weyl group (348364800 → 696729600)?
**No — ⟨G, C⟩ is infinite.** The odd half of W(E8) is unreachable from inside
the multiplication world.

## The mechanism (OH1 — exact)

`C·L_r·C = R_{r̄}` for all 240 roots, 0 mismatches. Conjugation doesn't add "a
reflection" — it mints the **right-multiplication** of every root. The enlarged
group is `⟨L_r, R_s : r,s ∈ 240 roots⟩` = the multiplication group of the
octavian unit loop — and that object is not Weyl-sized.

## The certificate (OH4 — rigorous)

The LRL word `L_u0·R_u1·L_u3` has characteristic polynomial

```
x⁸ − 4x⁷ + (29/4)x⁶ − (33/4)x⁵ + 8x⁴ − (33/4)x³ + (29/4)x² − 4x + 1
```

with **4 non-integer coefficients**. A finite-order element has eigenvalues =
roots of unity → char poly a product of cyclotomics → **integer coefficients
forced**. Non-integer coefficients ⇒ **provably infinite order** ⇒ the group
is infinite.

## Supporting measurements

- **OH2**: orbit(e₀) under ⟨G,C⟩: `2160 → 3184 → 17520 → 74864 → 140400 →
  … → 4,793,456` by depth 10, still growing ~×3.4/depth. (G alone: closes at
  2160.) Notably it passes exactly through 17520 = shell-4's count en route.
- **OH3**: C maps **all 1024** of the shell's `{±¾,±¼⁷}` family out of the
  shell (sign product −1 → +1 violates the E8 parity rule). C doesn't preserve
  the orbit's arena at all — the enlarged group necessarily leaves the
  E8-symmetry world.
- **OH5**: 96/216 sampled `L·R·L` words have infinite order; the finite ones
  are only orders {3,6,12}. Infinite-order is generic, not exceptional.

## The honest reframe

- G = W(E8)⁺ was already "all of" the even Weyl group — the "missing half"
  is not obtainable by left/right/complex-multiplication-type gates. The true
  odd generators of W(E8) (root reflections) are a *different class* of map —
  `x ↦ x − 2(x·r)r`, not conjugation and not products of mults.
- The multiplication group `⟨L_r, R_s⟩` is infinite — consistent with the
  classical fact that the isotopy/multiplication group of the octonion unit
  loop is dense-type (all of SO(8) in the continuous case). Whether it is
  literally dense in SO(8): **reading**, supported by unbounded orbit growth
  + non-cyclotomic eigenvalues.
- Correction carried in the stone: exploratory reads of element orders had
  an off-by-one (repeat-index vs order); the probe's `W^k = I` checks are the
  ground truth.

## The gate-arc boundary, finalized

```
left-mults alone (roots):    W(E8)+ = 348364800, closed on shells 2,3,4
+ conjugation (= +R-mults):  INFINITE — leaves the Weyl world entirely
the true odd Weyl half:      unreachable by multiplication-type gates
```

Named continuations: THE-RIGHT-MULT-GROUP (is ⟨R_s⟩ alone also W(E8)⁺ — a
second copy?), THE-REFLECTION-GATE (does s_r(x) = x−2(x·r)r close the odd
half?), THE-DENSITY-QUESTION (⟨L,R⟩ dense in SO(8)?).
