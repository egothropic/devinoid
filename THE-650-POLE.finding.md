# THE-650-POLE — the bulk block's leading pole, certified

**Status: certified** (exact integer arithmetic, no trusted numerics in the
certificate).  Probe: `node THE-650-POLE.probe.js` → 5/5.  Lean:
`WreathZeta.cw650_below` / `WreathZeta.cw650_above` (`native_decide`) +
`WreathZeta.f650_pole_interval` (stated).

## Claim

`det(I − z·M₆₅₀)` — the 650-node bulk SCC's determinant — has its smallest
positive real root in the interval

    z_2 ∈ (0.4883732, 0.4883733)          (width 10⁻⁷, certified)

This is the zeta's third pole, previously only numeric
(`0.48837327`, power iteration + bisection).

## The certificate

Collatz–Wielandt: for a nonnegative irreducible matrix `A` and ANY positive
vector `x`, `min_j (Ax)_j/x_j ≤ ρ(A) ≤ max_j (Ax)_j/x_j`.

- At `z = 4883732/10⁷`: all 650 components satisfy `(AX)_j < q⁶·X_j` for
  `A = q⁶·M_z` — exact BigInt arithmetic ⟹ `ρ(M_z) < 1`.
- At `z = 4883733/10⁷`: all 650 components above ⟹ `ρ(M_z) > 1`.
- `ρ(M_z)` is continuous and strictly increasing (all Δ ≥ 2); `ρ = 1`
  puts 1 in the spectrum (Perron eigenvalue) ⟹ `det = 0`; below the
  crossing `ρ < 1` rules out any smaller positive root.

The witness vectors are Perron approximants scaled by 10¹⁸ — hints found
by power iteration.  The CW inequalities are checked elementwise in exact
integer arithmetic, so the witnesses carry no trust.

## Errata note

During extraction the packed edge encoding `i*384 + j*8 + Δ` (correct for
the 48-block) silently collided for `j ≥ 48` in the 650-block — 53 of
9420 edges corrupted, caught by the elementwise recheck before any claim
was made.  The 650 packing is `i*6500 + j*10 + Δ`; the generator's
self-check now verifies on the *packed* data.
