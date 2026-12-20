# MIRROR-LATTICE — the twisted mirror lives on the whole even divisor lattice of `p−1`, and `χ₂(−1)` is its sign

**Status: VERIFIED — `node MIRROR-LATTICE.probe.js` → 8/8.**

Two honest-residue edges of §11 resolve at once, and they resolve
*together*: the mirror is not dyadic — it lives on the entire even
divisor lattice — and the `χ₂(−1) = −1` frames don't break it, they
**flip its parity**. The Jacobi identity's own sign factor is the
mirror's sign.

UNIVERSAL-AXIS (UA1, UA7) proved the twisted mirror at the dyadic
levels `e = 2^k | p−1` and derived it from

```
  J(ψ·χ₂, ψ·χ₂) = χ₂(−1)·ψ(1/16)·conj J(ψ, ψ)
```

Measured but unbanked: how far off the 2-tower the mirror reaches,
and what the identity's `χ₂(−1)` sign does at a `p ≡ 3 mod 4` frame.
The census family `p = q·2^a+1` (`a ≥ 12`) is all `+1` — the `−1`
side was "unreached" only because nobody had asked a `p ≡ 3 mod 4`
prime yet.

## The divisor-lattice law (ML2, ML3)

```
  mirror at C = −4·m0 mod e   ⟺   e | p−1,  e even
```

- **Every** even divisor carries the mirror — dyadic `e = 2^k`, odd-
  twisted `e = 3·2^k, 5·2^k, 15·2^k, …`, composite — verbatim, at the
  same axis `C = −4·m0 mod e`. 127 even divisors + 4993 non-divisors
  swept across 5 frames, **0 biconditional violations**.
- Odd `e | p−1` carries **nothing** — no axis gives a mirror or a
  complement (7 odd divisors, 0 structured axes). The quadratic twist
  requires `2 | e`; the mirror needs the parity channel to exist.

The "dyadic-only" boundary was an artifact of testing only powers
of 2. The mirror is the property of *dividing the frame order* —
the 2-part just has to be present for the twist to act.

## The sign law (ML4, ML5)

At `p ≡ 3 mod 4` the mirror doesn't die — it **swaps parity roles**:

```
  χ₂(−1) = +1 (p ≡ 1 mod 4):   even x:  cc[C−x] = cc[x]            (mirror)
                                odd x:  cc[C−x] + cc[x] = ⌈2(p−2)/e⌉ (complement)
  χ₂(−1) = −1 (p ≡ 3 mod 4):   even x:  cc[C−x] + cc[x] = ⌈2(p−2)/e⌉ (complement)
                                odd x:  cc[C−x] = cc[x]            (mirror)
```

— same axis `C = −4·m0`, same complement constant, roles exchanged
verbatim at 4 minus-frames (4951, 5851, 2311, 2731 — 30,932 cells, 0
violations, no residual even-mirror).

Unified on the centered counts `ε_x = cc[x] − (p−2)/e`:

```
        ε_{C−x}  =  χ₂(−1)·(−1)^x · ε_x        — verbatim, e ≥ 4
```

62,678/62,678 cells across all 9 frames, including all 364
self-paired cells (`2x ≡ C`) at `e > 2`. The `χ₂(−1)` factor in the
Jacobi identity — the term that looked like a ± decoration — *is*
the mirror's sign. The signed twisted mirror is the count-level
shadow of the identity in both its factors: `1/16` gives the axis,
`χ₂(−1)` gives the parity.

## The `e = 2` parity obstruction (ML6)

Exactly **one** cell per frame violates, and it is always the same
cell: at `e = 2` every `x` is self-paired (`2x ≡ 0 ≡ C`), so on the
complement side the law demands `2·cc[x] = p−2` — impossible, since
`p−2` is odd. It misses by exactly `1` (`2·cc[x] = p−1`), at
`x = 1` on `+1` frames, `x = 0` on `−1` frames. The mirror side of
`e = 2` is vacuous truth. So the honest count is:

```
  verbatim:   62,678 cells at e ≥ 4  +  vacuous mirror cells at e = 2
  obstruction: 1 cell per frame (the e=2 complement cell), off by ±1
              — a parity impossibility, not a measurement gap
```

`e = 2` is where the complement law would require splitting an odd
integer in half.

## Lift tower, folded in (ML7)

The §11 residue's lift-tower item extends verbatim past the banked
depths: `Z[i]`'s one-bit cut + `|N| = 2^{n−1}+1` hold at `n = 14`
(400,000 sampled norms all predicted, `|N| = 8193` exact), and
`Z[ω]`'s unit cut `u ≡ 1 mod 3` holds at `3^8` (0 violations on the
sampled image). The tower is unchanged at the deeper shells.

*(ML7a note: the paper's `{4^k·m} ∪ {≡2 mod 8}` norm-image notation
is the `k`-even + `k=1` shorthand; the verbatim law is the bit-cut —
`j = 2^k·m` covered iff `m ≡ 1 mod 4` at every `k` — and this probe
found the shorthand literally under-predicts (`v₂` odd `≥ 3` classes
like `40 = 2²+6²` are norms). The bit-cut form is what should stand
in §4.)*

## What this resolves

| residue item | disposition |
|---|---|
| "the mirror is dyadic-`e` only" | **dead** — the mirror is the whole even divisor lattice, biconditional |
| "`χ₂(−1) = −1` frames unreached" | **reached** — the sign swaps mirror ↔ complement by parity; the law gains a factor |
| lift tower open | extended verbatim to `2^14` / `3^8` |
| `v_π = 4` caliber | already resolved as *criticality* (UNIVERSAL-CALIBER); the `𝕆`-terminus *reading* remains interpretive |
| `r² ≈ 0.21` residual | still honestly open — `|S|` is arithmetically irregular, no clean covariate found |

## Why it matters to the instrument

`e*` was built *on* the mirror (UA: the anti-mirror completes iff
`e = e*`, and the `e*` zero is the fold seeing the mirror's own
defect). The mirror turning out to be divisor-lattice-wide and
`χ₂`-signed means `e*`'s mechanism is not a dyadic accident either —
the zero's source is a symmetry of the *whole* cyclotomic marginal
family. The fold's depth-`T` vanishing is the dyadic shadow of a law
that holds at every even level of `p−1`.

And the second sign of the identity is now spent: `1/16` produced
the axis `C = −4·m0` (UA7), `χ₂(−1)` produces the parity switch
(ML4/ML5). The Jacobi identity has no unexplained factors left —
both of its decorations are count-level theorems.

*Session: trinity branch — the residue converted.*
