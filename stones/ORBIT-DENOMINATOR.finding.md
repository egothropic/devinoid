# ORBIT-DENOMINATOR — the orbit points can NEVER hit a node (trace-forced, all n)

**Status:** ✅ **PROVEN IN LEAN** — `Naturalpi/OrbitDen.lean` builds green
(`lake build Naturalpi.OrbitDen`, zero `sorry`). `orbit_eval_ne_node` proves the
`i ≠ 0` case for all `n ≥ 1`; `orbit_den_all` merges it with the `i = 0` Niven
case; `cardinalB_ker_le_span'`, `desert_residue_of_inv'`, and
`cardinalObligations'` carry **`hDen` fully discharged** — the hypothesis is gone
from the contract, not just narrowed.

## The claim

`hDen` at `i ≠ 0`, the second hypothesis of `cardinalB_ker_le_span`:

```
∀ i ∈ {1,…,60}, ∀ n ≥ 1, ∀ j ∈ {0,…,60}:  (z_i + n)⁻¹ ≠ z_j
```

— and it holds for **all n ≥ 1**, not just `n ≤ orbitN = 4000`. The `i=0` column was
already proven (`orbit_eval_ne_node_zero`, via `node_irrational`/Niven).

## The argument (elementary — a trace computation)

Write `w = exp(2πi/240)`, so `z_j = (1 + cos(2j−1)π/120)/2 = (u_j)/4` with
`u_j = w^{2j-1} + w^{-(2j-1)} + 2` for `j ≠ 0` (the `ζ₂₄₀` Chebyshev family — the file's
"denominators all dividing 240").

Suppose `(z_i + n)⁻¹ = z_j`. For `j = 0`: impossible (`x⁻¹ ≠ 0`). For `j ≠ 0`:
multiply out — `z_j(z_i + n) = 1` ⟺ `u_j (u_i + 4n) = 16`. This is a polynomial
identity `F(w) = 0` with `F ∈ ℤ[X]` (clear `w^{-(k_i+k_j)}`):

```
F(X) = (1+X^{k_j})²·((1+X^{k_i})² + 4n·X^{k_i}) − 16·X^{k_i+k_j},  k_i = 2i−1, k_j = 2j−1
```

`F(w) = 0` ⟹ `minpoly ℚ w | F` — and `minpoly ℚ w = Φ₂₄₀` (cyclotomic irreducibility)
⟹ **`F(w^a) = 0` for every `a ∈ (ℤ/240)×`** (all primitive roots are Φ's roots). So the
conjugate equations `u_jᵃ(u_iᵃ + 4n) = 16` hold for all 64 units `a`. Sum:

```
Σ_a u_jᵃ·u_iᵃ  +  4n·Σ_a u_jᵃ  =  1024
```

**The traces.** Let `r(k) = Σ_{a∈(ℤ/240)×} w^{ak}`. Pair each unit `a` with the 4-cycle
`a ↦ a+60 ↦ a+120 ↦ a+180` (all stay coprime to 240): each orbit contributes
`w^{ak}·(1 + i^k + (−1)^k + (−i)^k) = w^{ak}·(1 + i^k)·(1 + (−1)^k)` — **zero whenever
`k ≢ 0 mod 4`** (and `4` when `k ≡ 0 mod 4`). So:

- `r(k) = 0` for `k` odd and for `k ≡ 2 mod 4`;
- `‖r(k)‖ ≤ 64` always (64 unit-modulus terms);
- `r(0) = 64`.

With `k_i, k_j` odd: `Σ u_jᵃ = 128`; and
`Σ u_jᵃ u_iᵃ = 256 + 2r(k_i+k_j) + 2r(k_i−k_j)` (plus `2·64 = 128` extra when `i = j`,
the two `k_i−k_j = 0` exponents). Hence:

```
i ≠ j:   r₊ + r_− = 384 − 256n      where r_± = r(k_i ± k_j)
i = j:   512n = 640  ⟹  n = 5/4
```

## The kill — a parity split does everything

- `i+j` odd (different parity): `k_− = 2(i−j) ≡ 2 mod 4` ⟹ `r_− = 0`, so
  `r_+ = 384−256n`; but `‖r_+‖ ≤ 64` while `|384−256n| ≥ 128` for every `n ∈ ℤ`. ∎
- `i+j` even, `i ≠ j`: `k_+ = 2(i+j−1) ≡ 2 mod 4` ⟹ `r_+ = 0`, so `r_− = 384−256n`;
  same bound. ∎
- `i = j`: `n = 5/4`. ∎

No endpoint analysis, no norms, no mod-p, no number-field machinery: just
`w¹²⁰ = −1`, `w⁶⁰ = i`, and a triangle bound.

## Why it works — and why it's M = 60's signature

The 4-cycle kills every trace with `k ≢ 0 mod 4` because `w⁶⁰` is a primitive **4th**
root — the `2⁴` in `240 = 2⁴·15` makes `ζ₂₄₀` "Möbius-degenerate": every nontrivial
trace is either `0` or trapped in `|·| ≤ 64`. Meanwhile the constant `384/256 = 3/2` is
pure counting (`2·64` vs `4·64`). The orbit denominators miss the nodes **because the
descent's denominator `240` is not squarefree** — an arithmetic obstruction, not a
numerical accident of the mesh.

Verified numerically: `Tr(u_j) = 128`, `Tr(u_j u_i) ∈ {256, 288, 384}`, forced
`n ∈ {1.25, 1.4375, 1.5}` — never integral (probe in this session, `python3`).

## Consequence for the contract

`cardinalB_ker_le_span`'s `hDen` hypothesis is **discharged** (the `'` variants in
`OrbitDen.lean`). `cardinalB_ker_le_span'` rests on exactly one measured hypothesis:
`hmoment` (trivial kernel of the ζ-moment matrix on the `g₀ = g₁ = 0` subspace —
certified `|det| = 4.71e-1563` at `s = ρ₁/2`, and **proven** for all real `s` by
Andréief + STP — see BULK-NE-ZERO/moment-matrix notes). `cardinalObligations'`
needs only `hInv`, `hbulk`, `hblock`, `hzero` — `hDen` is off the obligation list.

## The Lean map (`Naturalpi/OrbitDen.lean`, ~640 lines)

| layer | declaration |
|---|---|
| `w = e^{2πi/240}` primitive | `w240_prim` + `w240_pow240/120/60`, `w240_norm_one` |
| node bridge `zⱼ = u_{2j−1}/4` | `node_eq_w240` (via `exp_int_mul`, no orderOf) |
| `S = (ℤ/240)×`, `|S| = 64` | `card_S` (`totient_eq_card_coprime` + `decide`) |
| `r(m) = Σ_{a∈S} w^{am}` | `rSum` + `rSum_norm_le` (≤64), `rSum_neg` (a↦240−a) |
| `r(m)=0` for `4∤m` | `rSum_shift60` (a↦a+60 orbits, `sum_nbij'`) + `rSum_eq_zero` (`w⁶⁰ᵏ≠1` via `zpow_eq_one_iff_dvd`) |
| `uₖ` per conjugate | `uc` + `uc_pow`, `pow_mul_uc`, `uc_mul'` |
| minpoly transport | `tracePoly : ℚ[X]` + `tracePoly_eval` (`X^{a+b}·G_c`) + `tracePoly_conj_zero` (`minpoly.dvd` + `cyclotomic_eq_minpoly_rat`) |
| trace equation | `sum_uc` + `trace_eq`: `r(k₊)+r(k₋) = 384−256m` |
| the kill | `orbit_eq_impossible`: parity split, `≤64` vs `≥128` |
| finale | `orbit_eval_ne_node` (i≠0, all n≥1) → `orbit_den_all` (all i) |
| discharged capstones | `cardinalB_ker_le_span'` · `desert_residue_of_inv'` · `cardinalObligations'` |

API notes that mattered: `minpoly.dvd` needs the field `ℚ` (so `tracePoly : ℚ[X]` and
`cyclotomic_eq_minpoly_rat`, not the `ℤ`/`ℂ` variants); `IsPrimitiveRoot.
zpow_eq_one_iff_dvd` works over `DivisionCommMonoid ℂ` with `ℤ` exponents — kills the
`orderOf`-on-monoid and sign-split issues; `open scoped Matrix` for `*ᵥ` (a bare
`open Matrix` shadows `one_zpow`/`zpow_neg`); `constantCoeff` is a bundled RingHom.
