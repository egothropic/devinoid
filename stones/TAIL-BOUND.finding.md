# TAIL-BOUND — `hsum` is a theorem: the orbit-defect series is summable
*(finding — the `hsum` hypothesis in `cardinalObligationsF` is discharged;
`Naturalpi/TailBound.lean`, 350 lines, build green, zero `sorry`)*

## The statement

`cardinalB`'s entries are `B[i,j] = Σ_{n=1}^{∞} (z_i+n)^{-2s}·bulkR i n j`
where `bulkR i n j = D_j(1/(z_i+n))` is the barycentric defect at the
orbit point. **`hsum` — that this series converges — is now a theorem,
`cardinalB_summable`, for the whole open window `0 < Re s`.**

## The mechanism — first-order vanishing is enough

`D_j(y) = c_j(y) − e0_j − y·d0_j`. Write `G(y) := y·S(y)` for `S` the
barycentric denominator `Σ_k cw_k/(y−z_k)`. The `k = 0` summand is
`y·cw_0/y = cw_0` exactly, so **`G` extends continuously to `0` with
`G(0) = cw_0 ≠ 0`** (`cw_ne_zero`). For `y ≠ 0`, `c_j = y·w_j/G`:

- **`j ≠ 0`**: `c_j(y)/y = w_j(y)/G(y)` — a continuous function at `0`
  (`w_j` continuous since `z_j > 0`; `G` continuous and `G(0) ≠ 0`).
  So `c_j = O(y)`.
- **`j = 0`**: `c_0 = cw_0/G`, and `c_0 − 1 = (cw_0 − G)/G = −y·T/G`
  with `T = Σ_{k≠0} cw_k/(y−z_k)` continuous. So `c_0 − 1 = O(y)` too.

Hence `D_j(y) = y·(bounded)` and **`‖D_j(y)‖ ≤ M·‖y‖` eventually in
`𝓝[≠] 0`** — only FIRST order is needed (the true second-order
vanishing `D_j = O(y²)` is the `N^{-3/2}` structure behind `hrate`).

Pulling back along `y_n = (z_i+n+1)⁻¹ → 0` through nonzero points:
`‖bulkR i (n+1) j‖ ≤ M·‖y_n‖ = M/(z_i+n+1) ≤ M/(n+1)`, so the summand
is `O(n^{-(2σ+1)})` — summable iff `2σ+1 > 1` iff **`σ > 0` — exactly
the open left edge of the window**.

## Why `σ > 0` is exactly right

The defect's vanishing order was chosen for this: the `−e0 − y·d0`
subtraction is the first-order Taylor correction. First-order killing
already gives `O(1/n)` on `bulkR`, which buys one power of summability
beyond `n^{-2σ}`. The second-order vanishing (`D_j = O(y²)`) is what the
measured `N^{-3/2}` rate at `σ = 1/4` actually sees:
`‖S_N − S∞‖ = O(Σ_{n>N} n^{-2σ-2}) = O(N^{-2σ-1}) → N^{-3/2}` at
`σ = 1/4`. The two facts are the same phenomenon at different orders.

## The Lean map (`Naturalpi/TailBound.lean`)

| declaration | content |
|---|---|
| `tailG`, `tailT` | `G = cw_0 + Σ_{k≠0} cw_k·y/(y−z_k)`, `T = Σ_{k≠0} cw_k/(y−z_k)` |
| `tailG_eq` | `G(y) = y·S(y)` for `y ≠ 0` (`Finset.add_sum_erase` splits the `k=0` term) |
| `tailG_continuousAt`, `tailT_continuousAt` | continuity at `0` via `node_pos_of_ne_zero` |
| `tailG_zero` | `G(0) = cw_0` |
| `cw0_sub_tailG` | `cw_0 − G = −y·T` |
| `interpCoef_eq` | `c_j = y·w_j/G` for `y ≠ 0`, `G ≠ 0` |
| `continuousAt_norm_bound` | `ContinuousAt f 0 ⟹ ‖f‖ ≤ ‖f 0‖+1` in `𝓝 0` |
| `tailD_bound` | `∀ᶠ y in 𝓝[≠] 0, ‖D_j y‖ ≤ M‖y‖` (both branches) |
| `orbit_y_tendsto`, `orbit_y_norm_le` | `y_n → 0` in `𝓝[≠]`, `‖y_n‖ ≤ 1/(n+1)` |
| `bulkR_bound` | `∀ᶠ n, ‖bulkR i (n+1) j‖ ≤ M/(n+1)` |
| **`cardinalB_summable`** | `Summable (x_n^{-2s}·bulkR)` for `σ > 0` |
| **`cardinalObligationsG`** | `DevinoidObligations readLim` — `hsum` **gone** |

## Remaining measured inputs in `cardinalObligationsG`

`hbulk` (`det(1−B∞) ≠ 0` in-window), `hrate` (the `N^{-3/2}` block rate —
its *form* is now explained by the second-order vanishing), `hzero`
(spectral zeros at the continuum), `hdesert` (the §6 residue at the
limit). Plus `hmoment` in `cardinalB_ker_le_span'` and `confinement`
(the sole `sorry`).

## Pitfalls banked

- `Pi.single_eq_same`/`single_eq_of_ne` didn't unify with `cardinalE0`'s
  nondependent `Pi.single` — `simp [cardinalE0]` / `simp [cardinalE0, hj]`
  handles it instead.
- `Summable.of_norm_bounded_eventually` wants `cofinite`; the ℕ variant
  `of_norm_bounded_eventually_nat` takes `atTop`.
- `Tendsto (f ∘ g)` doesn't expose `Function.comp_apply` — use
  `Function.comp_def` to unfold the `∘` under binders.
- `summable_nat_rpow` is `Real.summable_nat_rpow` (namespaced).
- The coercion `(x : ℝ) : ℂ` is `Complex.ofReal` — use
  `Complex.ofReal_inv`, not `RCLike.ofReal_inv`, for `↑(x⁻¹) = (↑x)⁻¹`.
- `tendsto_atTop_mono` takes `∀ n, f n ≤ g n` (pointwise), not `∀ᶠ`.
- `inv_anti₀ (hb : 0 < b) (hba : b ≤ a) : a⁻¹ ≤ b⁻¹` — the `hb` arg is
  the SMALLER side's positivity.
