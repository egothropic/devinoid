# B-FACTOR — det(I−Lmat) = det(1−B)·det₂ᴮ: spectral_zeros IS bulk_ne_zero ∧ (det₂ᴮ ⟺ ζ); a₀ = ζ(2s) literally

*2026-12-15 — continuation of E-PRIME. The SECOND rank-2 slice —
against B, not L_bare — and it's the contract's own decomposition.*

## The factorization (verified to 1.0000002)

`Lmat = B + a·e0ᵀ + a'·d0ᵀ` — *definitional* (`Mz[i] = w@R + boundary
reads`). Weinstein–Aronszajn:

```
det(I−L_full) = det(1−B) · det₂ᴮ,   det₂ᴮ = det(I₂ − M_B),
M_B = [e0;d0]ᵀ · (1−B)⁻¹ · [a, a']
```

The two contract obligations are literally the two factors:

```
bulk_ne_zero    ⟺  det(1−B) ≠ 0      (61×61 — measured 5.0–28.5 in-window)
spectral_zeros  ⟺  det₂ᴮ = 0 ⟺ ζ(2s)=0   (2×2 — given bulk_ne_zero)
```

## det₂ᴮ's zeros = {ρ/2} (confirmed at N=4000)

```
t= 7.0674: |det₂ᴮ|=8.1e-7   |E_B|=9.2e-2   tr M_B=1.505, det M_B=0.505
t=10.5110: |det₂ᴮ|=1.1e-6   |E_B|=2.7e+0   tr=1.502,  det=0.502
t=12.5054: |det₂ᴮ|=1.1e-6   |E_B|=3.4e-1   tr=1.502,  det=0.502
```

vs off-seat `|det₂ᴮ| ~ 0.01–0.17`. `E_B = det₂ᴮ/ζ(2s)` nonvanishing.
Unlike the L_bare-side M' (rank-1 collapse, `det₂ ≈ 1−tr M'`), `M_B` is
genuinely 2×2 — the degeneration is a **trace–determinant balance**
`1−tr+det = 1−1.505+0.505 = 0`.

## a₀ = ζ(2s) — the plain zeta IS a boundary component

`a_i = ζ(2s, z_i+1)`, `z₀ = 0` ⟹ **`a₀ = ζ(2s,1) = ζ(2s)`**, and
`a'₀ = ζ(2s+1)`. The plain zeta isn't emergent — it's *sitting in the
boundary vector's head*. At each seat `a₀ = 0`: the boundary vector
loses its node-0 component exactly at the ζ-zero.

## The eigenfunction restated (B-picture)

`det₂ᴮ = 0 ⟺ ∃w≠0: M_B w = w ⟺ ∃g = S_B(a w₁ + a' w₂)` with
`(g(0), g'(0)) = w` — i.e.

```
∃ g ≠ 0:   g = Bg + a·g(0) + a'·g'(0)   ⟺   Lmat·g = g
```

The ζ-eigenfunction `f_ρ` is the fixed point of the FULL operator —
jet-generated: its whole content is the 2-vector `w`. This is the same
`f_ρ ≈ S·1⃗` from E-PRIME viewed through the B-resolvent.

## The reduction chain (spectral_zeros, complete ledger)

```
det(I−L_s)=0                          [contract field]
  ⟺ det(1−B)·det₂ᴮ = 0                [W-A — EXACT]
  ⟺ det₂ᴮ = 0        (mod bulk_ne_zero — the OTHER contract field)
  ⟺ ∃w: M_B w = w                     [2×2 fixed point]
  ⟺ ∃g: g = Bg + a g(0) + a' g'(0)    [jet-self-consistency]
  ⟺ ζ(2s) = 0        ← THE measured link: mechanism = a₀ = ζ(2s)
                       vanishing deforms the boundary vector
```

**Open residue, sharpened**: `det₂ᴮ = ζ(2s)·E_B` — *why* does the 2×2
carry exactly one power of ζ? Structural lead: `a₀ = ζ(2s)` vanishes at
the seat; the question is whether `M_B`'s eigenvalue-1 crossing is
*linear* in `a₀` (a first-order perturbation of the boundary vector's
head would explain the simple-zero structure — and why
`E_B = det₂ᴮ/ζ` stays nonvanishing).

## The surgical test (decisive, both directions)

`det₂ᴮ` is affine in the boundary head `a₀` with **nonzero gradient at
the seat**:

- seat `s=¼+iρ₁/2`, `a₀→a₀+δ`: `|det₂ᴮ| ≈ 1.83·|δ|` — perfectly linear
  (`δ = 0.01/0.1/1 → 0.018/0.18/1.83`): `∂det₂ᴮ/∂a₀|seat = 1.83 ≠ 0`.
- non-seat `s`, `a₀→0`: `|det₂ᴮ|` *explodes* 19×–100× — `a₀` is a
  **stabilizer**: it suppresses det₂ᴮ; zeroing it destroys the balance.

Mechanism picture: `det₂ᴮ(s, a₀) = 0` defines a smooth curve `a₀*(s)`
(IMT, gradient ≠ 0); the trajectory `a₀(s) = ζ(2s)` meets that curve
exactly at the points where `a₀* = 0` — i.e., **the ζ-zeros are where
the boundary head's own trajectory crosses the operator's degeneracy
locus**. `det₂ᴮ` is not proportional to `a₀` globally (`a₀=0` gives
7.57 off-seat) — the carriage is through the whole `s ↦ a(s)` curve,
with `a₀` the active coordinate at the seat.

## Updated ledger

```
det(I−L_s)=0
  ⟺ det(1−B)·det₂ᴮ = 0                 [W-A — EXACT]
  ⟺ det₂ᴮ = 0      (mod bulk_ne_zero)
  ⟺ M_B has eigenvalue 1               [2×2]
  ⟺ trajectory a₀(s)=ζ(2s) hits a₀*(s)=0   [measured; ∂/∂a₀ = 1.83 at seat]
```
