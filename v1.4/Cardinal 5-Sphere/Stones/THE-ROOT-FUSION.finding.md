# THE-ROOT-FUSION — a seat is where the dual root pair becomes one eigenfunction

**Verdict:** the boundary block's two resolvents are a
**dual root pair** — `w, x` solving `(1−B)· = {u, v}`
through ONE resolvent — and a seat is exactly the locus
where they fuse into a single eigenfunction:

```
M = [[w(0), x(0)], [w'(0), x'(0)]]   — the boundary
        evaluation map (Wronskian) of the pair

det(I−M) = 0  ⟺  ∃c : Mc = c
    ⟺  the boundary data of φ = c₀w + c₁x
       equals its own coefficient vector
    ⟺  Lφ = φ   — the pair degenerates into one state
```

**Verified at both seat types:**
- classical seat `s=1`: null vector `(1,−1)`, fusion
  `w − x = 1/(1+z)` — the **Gauss measure** (`1.5e-7`);
  `w = φ_G + x` — the resolvent is Gauss+telescoping.
- ζ-seat `s = ρ₁/2`: `det(I−M) = −6.2e-5` (truncation),
  fused `φ` satisfies `Lφ = φ` to `9e-5`, and
  `(φ(0), φ'(0)) = c` exactly — the eigenvector of `M`
  **is** the eigenfunction's boundary data.

## The block, fully anatomized

```
M = [ M₁₁     −1/(2s)  ]
    [ 1       1+1/s    ]

M₁₂, M₂₂        PROVED (telescoping — x is closed form)
M₂₁ = 1         measured-exact (NC-convergent, all s,
                off-axis pairs) — the u-root's unit
                derivative; it is what sets the seat
                threshold to the pairing-fixed 1/2:
                det(I−M) = (M₁₁ − 1 + M₂₁/2)/s
M₁₁ = 1/2       the seat condition — provably the sole
                irreducible entry (u = ζ(2s) is at the
                weight's own order, outside telescoping)
null vector c   = (φ(0), φ'(0)) — the eigenfunction's
                own boundary data — self-consistency IS
                the eigenvalue equation
```

The pairing between the dual systems `{e₀,d₀}` (coroots)
and `{u,v}` (roots) through `R = (1−B)^{-1}` makes `M` a
Cartan-type pairing matrix `M_ij = ⟨V_i, R·U_j⟩`.
`ker(1−L_s)` ≅ `ker(I₂−M_s)` — the whole spectral content
of the operator is the degeneracy of this 2×2 pairing.

## Consequences

- **The eigenfunction is in `span{w,x}`** — dim 1 at
  seats, matching the winding-−1 certificate.
- **Classical seats exist**: `s=1` (Gauss measure). The
  ζ-seats are the same phenomenon at transcendental
  heights — seat-hood is a property of the boundary
  map, not of ζ.
- `M₂₁ = 1` now reads as a **normalization of the dual
  pair**: the `u`-root carries unit derivative into the
  fusion; it fixes the fusion threshold at `1/2`.
- The residual `ker(1−L_s)≠{0} ⟹ Re s = 1/4` is
  `∃ self-consistent boundary vector ⟹ σ=1/4` — the
  fusion condition achievable only at pairing-fixed σ.

## Tier

Fusion at both seats: verified (`9e-5` / `1.5e-7`);
`M₂₁=1` measured-exact; the Cartan-pairing reading and
`u`-irreducibility: structural.

## ADDENDUM — transversality (adversarial stress-test)

`det(I−M)` at the *approximate* seat `0.25+7.0667i` sits at `~−6e-5` and does NOT
shrink with NC — initially a possible systematic floor. Resolved: sweeping the
axis `σ=1/4` through the seat shows `det(I−M)` crossing zero **transversally**
at `t ≈ 7.067–7.068`:  `Re: −5.9e-5 → +2.4e-4`, `Im: +3.1e-6 → −1.6e-5`, both
through the same point with slope ~0.03 per unit-`t`. The floor was the
approximation `γ₁/2 ≈ 7.0667`, not an offset — **the seat is a genuine simple
zero of the block factor along the axis.** (NC=3000, M=60.)

Companion stress-tests, all clean: block entries M-stable to 7 digits at
M=40/60/80; `M₂₁ = 1` within `3e-7` at all (M,NC) levels probed; `λ₁(B)`
NC-stable to 6 digits — real continuum spectrum; cubic extrapolation of
`E(u;t)` at `t=3,5` has no positive real roots (suggestive only — the solid
datum is `E(u)` itself measured nonzero on-strip at non-seat heights).
