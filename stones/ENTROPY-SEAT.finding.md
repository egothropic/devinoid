# ENTROPY-SEAT — det(1−L₁)=0 at the entropy seat; the Gauss density is the eigenfunction; π = the object's entropy numerator

*2026-12-15 — continuation of MAYER-RANK2 / SPECTRAL-RANK2 / DET2-ZETA.
The "object/entropy of pi" connection, measured.*

## The seat

```
λ_max(L₁) = 0.99964  (Δ 3.6e-4, discretization)     P(1) = 0
eigvec ∝ 1/(1+x)     |v − g·c|/|g| = 7.8e-5;  5.8e-6 mod span{1,x}=ker B
det(1−L₁) = 0.00014  vs 0.018/0.019 at s=1±0.02    — a genuine zero
```

At `s=1` the bare Mayer operator is the **Perron–Frobenius operator of the
Gauss map**: its leading eigenvalue is 1 and its eigenfunction is the
invariant density `g(x) = 1/((1+x)·ln 2)` — captured by the 61-node
discretization at 1e-4 accuracy. The spectrum along real s is real and
monotone (1.29 → 1.00 → 0.80 for s = 0.9 → 1.0 → 1.1): the pressure
branch `P(t) = log λ_max` crossing zero exactly at the entropy seat.

## π is the entropy numerator

```
h_KS(Gauss map) = π²/(6 ln 2) = ζ(2)/ln 2 = 2.3731… bits/orbit-step
Lévy constant     = π²/(12 ln 2) = h/2       (convergent-denominator growth)
```

The same `ζ(2) = π²/6` sits inside our `det₂` factor as `ζ(2s)|_{s=1}` —
the entropy numerator of the object and the Riemann-zeta argument are
the same function. And `ln 2` — the bit normalization — is the binary
atlas constant; `h` is ζ(2) *measured in bits*.

## The involution completes it

`g(x) = 1/(1+x) = i∘τ(x)` — the invariant density is itself an orbit
element: the involution `i` (whose `i²=1` generates `PGL(2,ℤ)` with `τ`)
applied to the translation. The measure that the dynamics preserves is
built from the dynamics' own generators.

## The three faces of π in the instrument

| appearance | object | status |
|---|---|---|
| node angles `π(2j−1)/120` | roots of unity (Angzarr burn-locus); Niven ⟹ nodes irrational | **proven** (`node_irrational`, Lean) |
| `ζ(2) = π²/6` at s=1 | the entropy seat — `det(1−L₁)=0`, eigvec = Gauss density | measured 1e-4 |
| `h = π²/(6 ln 2)` | the KS entropy — ζ(2) in bits | thermodynamic identity |

## The full zero-map of det(I−L_full)

```
det = det(1−L_Mayer) · det₂
  det(1−L):  s=1 entropy seat | Re s=½ Maass resonances | trivial seats
  det₂:      {ρ/2} — Riemann zeros, Δt = 0.0000 (DET2-ZETA)
```

Riemann zeros, Maass spectrum, and the entropy seat are **three
zero-families of one determinant** — the pairing involution seats them
on their own lines; the rank-2 tail factor is where number theory lives.

## Mechanism recap (from DET2-ZETA)

`tail_{2s} = ζ(2s, z+N+1) ≈ α·1⃗ + β·z⃗` (residual 0.00%) — the orbit
tail lives on **ker B**; the resolvent `(1−L)⁻¹` sees it through the
`e0`/`d0` jet channels, so `M'₁₁ → 1` and `I₂−M'` degenerates precisely
at `ζ(2s) = 0`. E' = det₂/ζ(2s) bounded, nonvanishing (0.03–0.09).
