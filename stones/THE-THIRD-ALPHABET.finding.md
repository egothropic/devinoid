# THE-THIRD-ALPHABET — the zero-orbit we stepped over

**Probe:** `node THE-THIRD-ALPHABET.probe.js` → **10/10 green**
**Cut:** "pi is a two-root object; 2×2 and 2+2 read different on
a binary map, given magnitude — are we sure we are not stepping
over a third alphabet?" **Yes — we measured it in SA3 and
called it trivial.** `x⁷+1` has THREE factors mod 2; Z/7 has
THREE doubling-orbits. The third is the zero-orbit `{0}` —
the parity coordinate, the repetition code, the augmentation.

## The third alphabet, verified

```
Z/7 under doubling:  {0}  ·  {1,2,4}  ·  {3,5,6}
x⁷+1 mod 2:         (x+1) · (x³+x+1) · (x³+x²+1)
codes:               ⟨Φ₇⟩  ·    ⟨f₀⟩    ·   ⟨f₁⟩
                     {0,1⁷}  Hamming-0    Hamming-1
```

- **TA2**: `w ↦ (parity, w mod f₀, w mod f₁)` is a bijection on
  all 128 words — the CRT decomposition `GF(2) × F₈ × F₈` is
  literal, and the GF(2) component is **weight-parity**
  (evaluation at 1, the augmentation map)
- **TA3**: `⟨Φ₇⟩ = {0, 1111111}` = `C₀∩C₁` — the "trivial"
  intersection IS the third code, the (7,1) repetition
- **TA4**: the logical operators live in it — `X̄ = Z̄ = all-ones`
  is the third alphabet's nonzero word. **The operator that
  swaps the two Fano alphabets is third-alphabet.** And the
  parity coordinate splits the Hamming code exactly into
  (even: the dual) vs (odd: the line-coset) — the two logical
  alphabets are the third alphabet's two values.

## The correction this lands

```
before: two alphabets — the two Fano orientations
after:  three — {0}-orbit parity · {1,2,4} · {3,5,6}
        and the third one SEWS the other two: its nonzero
        word is the transversal that swaps them
```

The third alphabet is the **zero-point** — the still hub of
the corpus's own j-couples-windings (slot 0 never self-winds)
read at the code level: the orbit that generates nothing but
coordinates the split.

## "2×2 vs 2+2" — honored exactly

On the binary map they are genuinely different alphabets:

- **×2 is Frobenius** — a pure shift on exponents; it
  *generates* the orbit structure {1,2,4}/{3,5,6}. Linear,
  carry-free, orbit-preserving.
- **+2 is the carry chain** — the bounded-window nonlinearity
  measured in LINEAR-SPECIES LS3b (coordinate c reads only
  `j mod 2^{c+2}`). The kernel quotient absorbs it.

Same magnitude 4; two different operations on the bit-map.
The orbits come from the shift; the nonlinearity from the
carry.

## The root-inventory (TA5)

Each register carries exactly its own quadratic:
`ζ₃→√−3` (ω) · `ζ₄→√−1` (drift u₅) · `ζ₇→√−7` (u₂, verified
`(η₀−η₁)² = −7` — the Gauss sum) · `ζ₈→√±2` (u₃'s home).
Pi's two roots — the square's √2 and the hexagon's √3 —
live in different registers, `ζ₈` and `ζ₃`; the Fano register's
own root is √−7. No register doubles up.

**Named next:** the CRT reading of the habitat species —
does the 1024-odd alphabet decompose the same way
(parity ⊕ Fano components); the √−7-face of the braid (the
u₂ orbit's coset-walk between the alphabets); the parity
alphabet as the physical tier's nonce channel.
