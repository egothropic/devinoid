# RESOLVENT-RATE — the N^{-(2σ+1)} tail is a theorem end-to-end

*Commit:* `507a0632` (Voltage_Binary) — `Naturalpi.TailBound` extended
+438 lines, full build green (8728 jobs), zero `sorry`.

## What landed

```
rate_mul_const_right      — ‖(X_N−Xlim)·Y‖ rate from ‖X_N−Xlim‖ rate
rate_mul_bounded_left     — ‖Y_N·(X_N−Xlim)‖ rate, Y_N entrywise-bounded
cardinalB_tail_unif       — one C for all (i,j): ∑|C i j|
cardinalInvDiff_rate      — ‖((1−B_N)⁻¹−(1−Blim)⁻¹) i j‖ ≤ CC i j·N^{-(2σ+1)}
cardinalS_tail            — ‖(S_N i j − S∞ i j)‖ ≤ C·N^{-(2σ+1)}
cardinalReadN/Lim_transports — finCongr+submatrix, read↔F index bridge
cardinalBlockRes_sub      — blockRes_N − blockRes∞ = Vt·ΔS·U
cardinalVtSU_rate         — Vt·ΔS·U at rate (bounded-left + const-right)
cardinalBlockRes_rate     — ‖(blockRes_N − blockRes∞) i j‖ ≤ C·N^{-(2σ+1)}
```

The resolvent perturbation `S_N − S∞ = S_N·(B_N−B∞)·S∞` is now a theorem:
eventual invertibility of `1−B_N` comes from the **open-preimage route**
(`(fun A ↦ (1−A).det)⁻¹' {0}ᶜ` is open, contains `Blim`, so `B_N` lands
inside eventually) — the `Tendsto.comp` route *diverges* at
implicit-transparency whnf (maxRecDepth at 8192, not budget-fixable).

## The hard-won engineering lessons (record so nobody re-pays them)

- **`HSub` can't synthesize `S_N − S∞` across `Fin ((read N).n+1)` vs
  `Fin (readLim.n+1)`** — all matrix-level algebra must live at the
  homogeneous `(1−F.B ·)⁻¹`-form (`Fin (F.n+1)`); `read`-form `S` appears
  only at statement boundaries, bridged by entry-`rfl` (`cardinalS_entry`).
- **`rw`/`change`/`show` can't cross the `F.n`/`read.n` defeq** — rw's
  motive check runs at implicit transparency; use `exact`-level isDefEq
  (default transparency) — verified cheap in scratch (`rfl` in seconds).
- **`Fintype.sum_equiv`/`simp` entrywise grinding is what actually ate
  the heartbeats** — `Matrix.submatrix_*` lemmas transport at matrix
  level (`submatrix_mul_equiv`, `inv_submatrix_equiv`, `submatrix_one`,
  `submatrix_sub`); `finCongr.toFun = Fin.cast` keeps `.val` rfl-clean.
- **The 4M-heartbeat budget is per-declaration** — no single step
  diverged; the cumulative whnf across ~15 `have`s did. The fix is
  structural: split into `private lemma`s, each under budget. Three
  bisect levels proved: `hdetN` fine, `hSrate` fine, the collapse fine —
  only the *sum* exceeded.
- **Never mix `Fin (F.n+1)` and `Fin (cardinalM+1)` in one type**
  (blanket-replace experiment): `HMul`/`Inv` instance synthesis does
  NOT unfold projections — mixed matrices are ill-typed, not defeq-fine.

## Where this leaves the contract

`blockRes_N → blockRes∞` **at rate** `N^{-(2σ+1)}` is proven. `hlim`
(`blockRes_N → block∞`) stays a hypothesis in `cardinalObligationsH` —
its content is precisely `blockRes∞ = block∞` (the closed-block
identification: `e0ᵀS∞b = −1/(2s)`, `d0ᵀS∞a = 1`, `d0ᵀS∞b = 1+1/s` —
three scalar pickoffs, each finite-N falsifiable). `block_closed`
follows by `tendsto_nhds_unique` — the pipeline is now:

  hsum (thm) + rate (thm) + hlim (measured, 3 entries) ⇒ block_closed

Obligations remaining in `cardinalObligationsH`: `hbulk`, `hlim`,
`hzero`, `hdesert`.

## The pickoff layer (TailBound:1265-1340, commit ec0837c3)

`hlim` is now **decomposed into named scalars**:

```
cardinalBlockRes_eq_block    hpick → blockRes∞ = block∞  (entrywise fin_cases;
                             (0,0) definitional via blockRes_00)
cardinalBlockRes_rateClosed  hpick + hbulk → ∃C, ∀ᶠ N, ∀ i j,
                             ‖blockRes_N − block∞‖ ≤ C·N^{-(2σ+1)}
cardinalObligationsI         {hbulk, hpick, hzero, hdesert} → DevinoidObligations
                             — block_closed discharges BY the pickoffs ALONE
                             (no convergence argument: blockRes∞ = block∞ entrywise)
```

`hpick` states the three measured closed forms on the limit resolvent
entries directly: `blockRes∞ 0 1 = −(2s)⁻¹`, `blockRes∞ 1 0 = 1`,
`blockRes∞ 1 1 = 1 + s⁻¹`. These are THE-BOUNDARY-BLOCK's documented
"awaiting derivation" targets — telescoping consequences of the Hurwitz
recurrence `ζ(s,a) = a⁻ˢ + ζ(s,a+1)` at the boundary node.

Structural note: `cardinalBlockRes_rateClosed` IS the corrected `hrate`
(bound to the closed block, not merely to `blockRes∞`) — the entire
measured `N^{-3/2}` phenomenon is now conditional on three scalar
equations. Each is independently falsifiable at finite N.

Ansatz search (session notes): `(1−T)f = b` for `f = S∞b` decomposes as
`f − Σ w f = (1−f'(0))b − f(0)a`. No elementary ansatz closes it —
`T` kills `span{1,x}` but `ζ(u,x+1)` columns have no ζ-closure under
the orbit weights. The pickoffs encode genuine divisor-series
arithmetic; the Hurwitz-telescoping lead stands.

## PICKOFF-REDUCTION — the telescoping family (verified, commit pending)

The orbit weight makes `f_a(y) = (1+ay)^{-2s}` a TELESCOPING family:
`w_n·f_a(y_n) = (x+n)^{-2s}·((x+n+a)/(x+n))^{-2s} = (x+n+a)^{-2s}` —
a fractional index shift. Summing the defect:

  **(T f_a)(x) = ζ(2s, x+a+1) − ζ(2s, x+1) + 2sa·ζ(2s+1, x+1)**

This is the Hurwitz recurrence `ζ(u,a) − ζ(u,a+1) = a^{-u}` the corpus
flagged as the documented lead — `a=0` recovers `T1 = 0` (`B·1 = 0`)
and `∂_a|₀` recovers `Ty = 0` (`B·z = 0`), the two measured bulk
annihilations. At `a = 1`:

  **(1−T)f₁ = 2f₁ − 2s·b**   ⟹   **Sb = Sf₁/s − f₁/(2s)**

Both b-pickoffs collapse to boundary data of the resolvent applied to
an EXPLICIT rational function (no ζ-column):

  e0ᵀSb = −1/(2s)   ⟺   e0ᵀSf₁ = 0     (measured −3.2e-6 @ s=¼+10i)
  d0ᵀSb = 1 + 1/s   ⟺   d0ᵀSf₁ = 1     (measured 1 + 2.3e-8)

i.e. `Sf₁ ≡ y mod ker(e0ᵀ, d0ᵀ)` — S maps `f₁` into `y + (boundary-free)`.
The a-pickoff `d0ᵀSa = 1` reduces (via `A₁ = f₁ + A₂`) to `d0ᵀSA₂ = 0`
given the above — S's derivative-pickoff annihilates the shifted column
`ζ(2s, ·+2)`.

Verified: PICKOFF-REDUCTION.probe.py — `(1−B)f₁ − (2f₁−2sb)` at ~4e-5
(truncation scale), coupling identity at ~2e-5, reduced pickoffs at
1e-6/1e-8 across s = ¼+10i, ¼+γ₁/2, 0.3+14i, 0.4+8i.

Remaining: `Sk₁`'s boundary data where `k₁ = f₁ − 1 + 2sy` is the
boundary-free part — equivalently `(1−T)j = f₁ − y` solvable with
`j(0) = −1, j'(0) = 2s+1`. The ζ-columns are out of the source;
what's left is a pure resolvent-boundary computation on rationals.

## PICKOFF-CLOSURE — the b-pickoffs are CONTINUUM theorems (verified)

Adding the b-weight family `g_a(y) = (1+ay)^{-(2s+1)}`:

  `w_n·g_a(y_n) = (x+n)·(x+n+a)^{-(2s+1)} = (x+n+a)^{-2s} − a(x+n+a)^{-(2s+1)}`

  **(T g_a)(x) = A_{a+1} − a·B_{a+1} − A₁ + (2s+1)a·B₁**

at `a = 1`: `(1−T)g₁ = (A₁−A₂) + (B₂−B₁) + g₁ − 2s·b = f₁ − 2s·b`
(using `B₂ − B₁ = −(x+1)^{-(2s+1)} = −g₁`). Subtracting the f-identity:

  **(1−T)(f₁ − g₁) = f₁**   ⟹   **Sf₁ = f₁ − g₁**  (continuum, EXACT)

and `h := f₁ − g₁` carries EXACTLY the needed boundary data:
`h(0) = 1 − 1 = 0`, `h'(0) = −2s + (2s+1) = 1`. Therefore at the
continuum resolvent:

  e0ᵀSb = (Sf₁)(0)/s − f₁(0)/(2s) = −1/(2s)         ✓ CLOSED
  d0ᵀSb = (Sf₁)'(0)/s − f₁'(0)/(2s) = 1/s + 1       ✓ CLOSED

Verified: PICKOFF-CLOSURE.probe.py — `(I−B)h − f₁` → 0 at the block
rate (8.9e-5 → 1.1e-5 → 4e-6 at N = 500→2000→4000); e0ᵀSf₁ tracks the
identity error exactly.

## ⚠ INTEGRITY — discrete-vs-continuum gap on `hpick`

`hpick`/`blockRes∞` live on `cardinalFamily.readLim` — the DISCRETE
61×61 limit (`Blim` = tsum of `bulkR`). The discrete defect uses
`interpCoef`/`d0` (collocation), not `f`/`f'` — so `(I−Blim)h = f₁`
holds only up to the collocation residual
`E_i = Σ_n w_n·ε_I(y_{i,n}) − b_i·ε_D` (~ Chebyshev-spectral, est.
≤1e-40 — below all instrument floors). The continuum theorem proves
the values for the CONTINUUM compression; literal `hpick` on the
discrete `readLim` additionally needs `Slim`'s boundary pickoffs to
annihilate `E` — generically false at ~1e-44. Options: (a) state the
contract on a continuum-level read where `T` is exact; (b) treat
`hpick` as certified-verification (like `hbulk`) — BUT exact
equality to `−1/(2s)` is not certifiable by interval arithmetic
unless the residual is structurally zero. This gap — previously
invisible inside `hlim` — is now isolated and named.

## Open: the a-pickoff `d0ᵀSa = 1`

Reduced (via `A₁ = f₁ + A₂`) to `d0ᵀSA₂ = 0` — the resolvent's
derivative-pickoff must annihilate the shifted column `ζ(2s,·+2)`.
No telescoping closure found: `f_a`/`g_a` linear combinations
introduce fractional-index `A_{a+1}` columns (infinite regress). The
`M11 − 1/2 = s·det(1−L)/det(1−B)` identity suggests the a-channel
carries genuine determinant-level (not entry-level) content.

## a-pickoff status: determinant-level, not entry-level

`d0SA₂ → 0` confirmed numerically at the same rate as `d0Sa → 1`
(APICKOFF-CHECK.probe.py — the reduction is verified). Structural
point: `det(I₂ − blockRes) = det(1−L)/det(1−B)` is PROVEN
(`block_compression` + `det_one_sub_mul_comm`), and
`det(I₂ − block) = (M11 − 1/2)/s`. With (0,0), (0,1), (1,1) closed,
`d0ᵀSa = 1` is equivalent to the measured identity

  **s·det(1−L) = (M11 − 1/2)·det(1−B)**

i.e. the last pickoff is NOT entry-level telescoping — it is the
det-factorization itself. If that identity is ever proven (it is the
pairing's finite-rank shadow), the a-pickoff follows for free; and
conversely. So `hpick` decomposes as: two telescoping theorems
(closed here at continuum) + one Fredholm-determinant identity
(same hardness class as `hzero`).
