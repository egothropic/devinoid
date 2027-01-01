# B-EIGEN-LATTICE — what spec(B) is: ker = {1,z}, smooth eigenfunctions, Fredholm-product det

*2026-12-15 — `B-EIGEN-LATTICE.probe.py` + `.out`. The bulk channel's
spectral anatomy, measured.*

## The kernel is the linear jet — `{1, z}` exactly

`‖B·1⃗‖∞ = 1.0e-10`, `‖B·z⃗‖∞ = 1.9e-14`; `B·z²`, `B·z³` are O(1).
Mechanism: the defect `R` computes `f(y) − f(0) − y·f'(0)` — the
deviation from the degree-≤1 jet at the boundary — which vanishes
identically for linear `f`. Exactly 2 eigenvalues `< 1e-10` —
**`ker B = span{1, z}`**, not just the uniform mode.

**UPGRADE (2ffa7d2a): `B·z⃗ = 0` is now PROVEN in `CardinalRead`**
— the full linear-jet kernel is theorem: `lagrange_linear`
(`Σⱼ cwⱼzⱼ∏_{k≠j}(y−zₖ) = y`, the same polynomial-uniqueness
discharge as `lagrange_const`) → `interpCoef_sum_z` (`Σⱼ cⱼzⱼ = y`)
→ `cw_sum_zero` (`Σⱼ cwⱼ = 0` — from `2·P₀ − P₁` at `y = 2`) →
`diffMat_apply_node` (`(D z⃗)_i = 1` — the off-diagonals telescope
`(zⱼ−zᵢ)/(zᵢ−zⱼ) = −1`) → `bulkR_sum_z` → `cardinalB_mulVec_z`,
all axiom-clean. So *both* kernel directions are discharged
`measured → proven`; the remaining kernel statement is exactly
dim = 2 (no `B·z²` direction, as measured).

## `det(I−B)` IS a convergent Fredholm product

Top-K eigenvalue products vs `det(I−B) = −0.2739`:

```
top- 3: 3.4e-2 rel err     top-12: 1.1e-3      top-30: 4.9e-6
top- 5: 3.6e-3             top-20: 3.6e-5      top-61: 2.2e-8 (roundoff)
```

The tail contributes nothing past ~30 factors — `bulk_ne_zero`'s
discharge shape is *finite product estimate + Σ|λ_tail| bound*, not a
spectral theorem in the abstract.

## The eigenfunctions are smooth — spec(B) discretizes a continuum operator

deg-20 polynomial fits to the top eigenvectors: residuals `5e-11`
(λ₀=1.7177), `1.4e-9` (λ₂=−0.1739), `1.9e-8` (λ₃=0.0432). So the
eigenvectors are node-samples of smooth functions — `B` discretizes

```
Tf(x) = Σ_{n≥1} (x+n)^{−2s} · (f(1/(x+n)) − f(0) − f'(0)/(x+n))
```

— the defect-weighted orbit resummation acting on jets-adjusted
functions. The eigenvalues are *this* operator's discrete spectrum;
λ₀≈1.7177 remains unidentified (no closed form found).

## The winding eigenvalue — the approach to 1 tightens

```
t    min|1−λ|   λ*                #|λ|>0.1
0    .3442      0.656             3
30   .1523      0.915+0.126i      10
54   .0822      0.928−0.040i      16
70   .0357      0.969−0.017i      19
100  .6519      1.558−0.337i      29
```

The closest eigenvalue *winds*: approaches 1 through `t≈70` (gap
0.036), then the eigenvalue ordering reshuffles by `t=100` — the gap
reopens. `#|λ|>0.1` grows ~linearly in t — the effective rank rises
up the strip (consistent with needing larger orbitN there). The
det stays bounded below (≈1.33 margin) because the *product* of all
factors stays away from zero even as one factor grazes it.

## Consequence for `bulk_ne_zero`

Three discharge shapes now visible, in ascending cost:
- (i) `det(I−B)` as ~30-factor product with tail bound — certified
  numerics, not a Lean path;
- (ii) `ker B = {1,z}` + range characterization — if `Bv = v` forced
  `v` into the defect-image and a jet-argument excluded it;
- (iii) the continuum operator `T`: `1 ∉ spec(T)` as a statement
  about `Tf(x)`'s closed form — corpus-level question (what are the
  `f_k`?).
