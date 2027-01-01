# TAIL-BOUND2 — the defect vanishes to SECOND order; `hrate` explained and corrected

**Tier: proven (Lean, zero sorry).** `naturalpi/Naturalpi/TailBound.lean`, second block.

## The mechanism

`D_j(y) = c_j(y) − e0_j − y·d0_j` was built as a *first-order* barycentric
correction — but it vanishes to order **two**. The algebra is exact, no
derivative machinery:

- `w_k(y) − w_k(0) = y·q_k(y)`, `q_k = cw_k/(z_k(y−z_k))` — rational identity
  (`w_sub_w0`); `G = cw_0 + y·T` (`tailG_eq_cw0_add`)
- `j ≠ 0`: `W_j − W_j(0) = y·(q_j·cw_0 − w_j(0)·T)/(G·cw_0)` (`W_sub_W0`),
  and **`d0_j = W_j(0)`** (`d0_eq_W0`: `diffMat 0 j = −cw_j/(cw_0·z_j)`)
- `j = 0`: `T/G − T(0)/cw_0 = y·(U·cw_0 − T(0)·T)/(G·cw_0)` (`TG_sub_T0`),
  and **`d0_0 = −T(0)/cw_0`** (`d0_eq_neg_T0` — the `diffMat` diagonal)
- ⟹ `D_j = y²·R_j`, `R_j` continuous at 0 ⟹ `‖D_j‖ ≤ M‖y‖²` (`tailD_bound2`)
- Pullback along `y_n = (z_i+n+1)⁻¹`: `‖bulkR i (n+1) j‖ ≤ M/(n+1)²`
  (`bulkR_bound2`)

## What it explains — and what it corrects

The summand is `x_n^{-2s}·bulkR = O(n^{-(2σ+2)})`, so the B-tail is
`O(Σ_{n>N} n^{-(2σ+2)}) = O(N^{-(2σ+1)})`. **The measured `N^{-3/2}` is
`2σ+1 = 3/2` — i.e. it lives exactly at the seat σ = 1/4.** The exponent
was never a free parameter; it's the order-2 defect's signature.

**Correction found while formalizing:** `hrate` as originally stated —
`‖blockRes_N − block∞‖ ≤ C·N^{-3/2}` *for all* `0 < σ < 1/2` — is **false
for `σ < 1/4`**: the true rate `N^{-(2σ+1)}` decays *slower* than `N^{-3/2}`
below the seat. The hypothesis was measured at the seat and over-generalized
to the window. Its honest decomposition:

```
blockRes_N − block∞ = Vt·(S_N − S∞)·U + (blockRes∞ − block∞)
                    └─ provable, O(N^{-(2σ+1)}) ─┘   └ measured ┘
```

The measured content was never a rate — it's that the truncations converge
*to the closed block* (3 non-definitional entries `e0ᵀS∞b = −1/(2s)`,
`d0ᵀS∞a = 1`, `d0ᵀS∞b = 1+1/s`; (0,0) is definitional `blockRes 0 0 = M11`).

## `cardinalObligationsH` — `hrate` replaced by `hlim`

`block_closed` needs only convergence, not a rate: `hconv` (proven,
`blockRes_tendsto`) + `hlim : blockRes_N → block∞` (measured, falsifiable at
finite N) ⟹ `blockRes∞ = block∞` by `tendsto_nhds_unique`. Remaining inputs
to `cardinalObligationsH`: **`hbulk`, `hlim`, `hzero`, `hdesert`** — the
rate hypothesis is gone entirely.

## Remaining chain (documented, not yet Leaned)

`‖(B∞−B_N) i j‖ ≤ M·(N+1)^{-(2σ+1)}/(2σ+1)` via telescoping
`(n+1)^{-p} ≤ q⁻¹(n^{-q} − (n+1)^{-q})` (Bernoulli `Real.one_add_mul_le_rpow`)
+ `tsum_nat_add` tail split + `norm_tsum_le_tsum_norm`; then
`S_N − S∞ = S_N·ΔB·S∞` entrywise (resolvent), then `blockRes` (2×2 finite
sums). All finite-constant bookkeeping — no new content, ~200 lines.

## Frontier

| item | state |
|---|---|
| `hDen`, `hsum`, `block_closed` | **theorems** (OrbitDen / TailBound / DevinoidFamily) |
| `hrate` | **explained + corrected** — `N^{-(2σ+1)}` derived; seat = `3/2`; stated form false for `σ<1/4`; reduced to `hlim` (measured convergence to closed block) |
| `hbulk`, `hzero`, `hdesert`, `hmoment @ ρ/2` | measured-tier |
| `confinement` | sole sorry |
