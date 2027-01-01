# SPECTRAL-RANK2 — the full operator is bare-Mayer + tail-rank-2; det = Selberg × ζ(2s)

*2026-12-15 — continuation of MAYER-RANK2. The `spectral_zeros`
mechanism, structurally exposed.*

## The boundary reads ARE the orbit tail

`Lmat`'s boundary row is `a·e0ᵀ + a'·d0ᵀ` with
`a_i = ζ(2s, zᵢ+1)`, `a'_i = ζ(2s+1, zᵢ+1)`. Since `uᵢ = Σ_{n≤N}(zᵢ+n)^{−2s}`
is the *truncated* orbit sum and `a` the full one:

```
a − u = Σ_{n>N} (zᵢ+n)^{−2s}      a' − v = Σ_{n>N} (zᵢ+n)^{−2s−1}
```

⟹ **`L_full = L_bare + rank₂`**, and the update columns are exactly the
discarded orbit tails, re-entering through the `e0` (value) and `d0`
(derivative) boundary channels. Machine-exact: `4.3e-11`. The 61-node
discretization doesn't approximate the orbit — it *reincorporates* it.

## The determinant is Selberg × ζ — verified at 1e-10

```
det(I−L_full) = det(1−L_Mayer) · det₂(I₂ − M'),
   M' = [e0; d0]ᵀ·(1−L)⁻¹·[tail_{2s}, tail_{2s+1}]
```

`det_full/(detL·det₂) = 1.0000000000` at all test s.

**The factors split the zero-set by line:**

| factor | zeros | line |
|---|---|---|
| `det₂` (2×2) | `{ρ_n/2}` — dips 0.001–0.01 vs 0.05 baseline at t=7.00, 10.50, 12.50 | `σ = 1/4` (Re u = ½) |
| `det(1−L_Mayer)` (61×61) | Selberg/Maass resonances (13.78, 17.74 measured) | `Re s = 1/2` — *outside* the winding window |

At σ=¼ the Mayer factor is O(1)–O(10), monotone-decaying toward its
resonance line; **every det-zero in the window is the 2×2's** — which
is exactly the measured `D = ζ(2s)·E` (Z4 winding-zero): `det₂` IS the
ζ-carrying factor, `E = det(1−L)·E'`.

## What `spectral_zeros` is, structurally

`ζ(2s)` enters through `tail_{2s} = ζ(2s, z+1) − Σ_{≤N}` — the Hurwitz
tail. The 2×2 determinant of tail-resolvent moments degenerates when
`ζ(2s) = 0`. The three readings of one fact:

1. **Contract level**: `det(I−L_full) = 0 ⟺ ζ(2s) = 0` (in-window) —
   because the only in-window zeros are det₂'s, and det₂ = ζ·E'.
2. **Mechanism**: ζ(2s) is literally a **2×2 determinant of resolvent
   moments of orbit tails** — `det(I−L)` is a Fredholm det times a
   finite correction, and the finite correction carries the zeros.
3. **Spectral**: the two zero-families are separated by the pairing
   involution `s ↦ s*` — Selberg resonances on `Re s = ½` are the
   `det(1−L)` sector's own zeros; the ζ zeros sit on `σ = 1/4`, the
   self-paired line.

## Caveats / what remains

- Only *two* Maass dips seen (t₃, t₅) in the earlier σ=½ scan — the
  discretized L captures a subset of the Selberg spectrum; the others
  may need finer t-resolution or higher N.
- `det₂ = ζ(2s)·E'` is measured (Z4 winding), not yet a Lean-level
  identity — the structural question is whether `det₂`'s `ζ(2s)`
  factor can be seen at the `a`, `a'` Hurwitz level (tails are
  Hurwitz-zeta tails; the plain-ζ emerges through the resolvent).
- `bulk_ne_zero` = Mayer nonresonance ∧ `det₂ ≠ 0` — both now have
  measured margin AND a named mechanism.
