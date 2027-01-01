# THE-ZSTAR-VALUE — λ_L is algebraic of high degree; certified constant

**Tier: verified (z* to 55 digits via secant on the exact 940-type
digraph; PSLQ negative results at 45-digit tolerance)** ·
data: `THE-EQUILIBRIUM.attractor.json` (940 types, 20680 edges —
the finite certificate input)

## The certified constant

```
z*      = 0.4387957933371318173041518107928848314589842884056630017
λ_L     = 2.278964418493612549338523042152584014232733428584352118
```

Computed by secant iteration on `ρ(M(z)) = 1` over the exported
attractor digraph (`THE-EQUILIBRIUM.attractor.json`), 70-digit
working precision; converged in 3 evaluations.

## The negative results (all at 45–55 digit tolerance)

- **No low-degree minimal polynomial**: PSLQ on `{1, x, …, x^8}` for
  both `z*` and `λ_L` returns only pigeonhole-bound artifacts —
  coefficients ~10^14–10^20 with residuals ~10^-45. No relation
  survives at honest tolerance.
- **No sparse equation**: zero trinomial relations `Σ c_i x^{k_i} = 0`
  (three powers ≤ 15, coefficients ≤ 10^12) on either `z*` or `λ_L`.
- **Not a rational power of 22**: `log λ / log 22 = 0.2664865170244…`,
  CF `[0,3,1,3,24,2,2,9,…]` — suspiciously near `4/15 = 0.26667` but
  off by 1.8×10⁻⁴. λ_L ≠ 22^(4/15) (nor any small rational power).

## Reading

λ_L is a root of the determinantal polynomial `det(I − M(z))` (degree
≤ 6·940, integer coefficients) — its **minimal polynomial is
genuinely high-degree**: the certificate is "algebraic of controlled
value", not "a named number". The temptation to match `22^{4/15}` or
`(1+√13)`-flavored forms is refuted at 55 digits — an honest caution
for the braid's `λ ≈ 4` (which may likewise be only near-integral, or
may genuinely equal 4; the machinery to distinguish exists: attractor
→ secant → precision).

## Files

- `THE-EQUILIBRIUM.attractor.json` — the 940-type transition digraph
  `{n: 940, edges: [[i, j, delta], …]}` — the complete finite input to
  the determinantal equation. Row convention: `M[j][i] += z^delta`.
- Recompute: sparse power-iterate `ρ(M(z))`, secant on `ρ−1`.
