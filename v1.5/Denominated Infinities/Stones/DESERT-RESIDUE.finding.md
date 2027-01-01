# DESERT-RESIDUE — the residue passes through, and the path is finite-rank

**Stone:** `desert` — `(s−½)·M₁₁ → ½` at `s = ½`. Continuum-level like
`block_closed`, or is it dischargeable?

**Answer (measured): the limit holds — and the mechanism is the one
obligation with a complete finite-rank discharge path.**

## The measurement (DESERT-RESIDUE.probe.py, `M = 60`, dps 50, N=4000)

`(s−½)·M₁₁` along `s = ½−ε`: `0.5845 → 0.5077 → 0.5023 → 0.5002`
(ε = 0.1 → 3e−4); along `s = ½−ε+iε`: `0.5076−0.0078i` at ε=0.01 →
`0.5023−0.0023i` at ε=0.003 — converging to `½ + 0i` both ways.

## The mechanism — each link verified

`(s−½)·M₁₁ = e0ᵀ·S(s)·(s−½)·a(s) → e0ᵀ·S(½)·(½·1⃗) = ½`, because:

- **`B(½)·1⃗ = 0` exactly** (`‖B·1⃗‖∞ = 4.2e−11` at N=500 — float64
  floor). The identity is *definitional*: `Σⱼ R[n,j] = Σⱼcⱼ − Σⱼe0ⱼ −
  y·Σⱼd0ⱼ = 1 − 1 − y·0`, barycentric partition-of-unity + the
  differentiation matrix's row-sums canceling by construction
  (`D_ii = −Σ_{j≠i} D_ij` — literal in `diffMat`).
- **`S(½)·1⃗ = 1⃗`** to 9e−8, `e0·1⃗ = 1` — and **`det(I−B(½)) ≠ 0`**:
  `log|det| = −1.295` (`|det| ≈ 0.27`, N-frozen).
- **`(s−½)·a(s) → ½·1⃗`**: each entry `ζ(2s, z_i+1)` carries residue ½ —
  mathlib's `hurwitzZeta_residue_one` under `u = 2s`.

## What this settles

`desert` reduces to two pointwise nonvanishings — `IsUnit (I−B(½))` and
the barycentric denominator at the orbit points — the same species the
probe certifies. Lean form: `desert_of_inv : IsUnit (1−B(½)) →
Tendsto ((s−½)·M11) (𝓝[≠] ½) (𝓝 ½)` — **the first obligation with a
real discharge path**, no Layer 2 needed.

**Tier:** measured (limit + the three links); the `B·1⃗=0` identity is
exact algebra. **Instrument:** `DESERT-RESIDUE.probe.py` (+`.out`).
