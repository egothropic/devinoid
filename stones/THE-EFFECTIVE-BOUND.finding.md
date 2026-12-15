# THE-EFFECTIVE-BOUND — the L-frontier's asymptotic law, with a corrected rate

**Result.** The closed-walk frontier `N_d = Tr(B^d)` on the L-attractor obeys

```
N_d = λ_L^d · (1 + O(0.952865^d))
λ_L = 2.2789644185   (Perron, z* = 0.4387957933 ∈ f_96)
```

**Correction to the sister seat.** The conjectured rate `O(0.8984^d)` took the
second pole to be the 650-bulk's `z₂ = 0.48837327` — the *next block's*
innermost pole. But poles must be ordered by `|z|`, not by which block owns
them. The 48-block's own determinant `f_48 = −(z−1)·f5·f86·f96` hides a second
pole: **`f_86` has a certified real root `z'' = 0.4605015289`** (exact BigInt
sign change on `(0.460, 0.4615)` — E3), inside the conjectured pole-free
annulus. The corrected ladder:

| pole | eigenvalue | owner | role |
|---|---|---|---|
| `z* = 0.4387957933` | `λ_L = 2.2789644185` | 48-block `f_96` | Perron — leading term |
| `z'' = 0.4605015289` | `λ'' = 2.171545` | **48-block `f_86`** | **true second term** |
| `z₂ = 0.48837327` | `λ₂ = 2.0478` | 650-bulk | third |
| `z₃ = 0.5676` | `1.7619` | 74-block | fourth |

The claimed annulus `z* < |z| < z₂` was *not* pole-free — the true
continuation disk reaches only `|z| < 0.4605`.

## What's certified vs measured

- **E1 — the trace pipeline is exact.** `Tr(B^d)` computed per-block by
  delay-DP needed a correction: closed walks on the subdivided {0,1}-graph
  start at *any* node, including the `w−1` mid-path nodes of each weight-`w`
  edge, contributing `(w−1)·W[d−w][b][a]`. With that term, the count matches
  the BigInt Newton power-sums of `f_48`'s certified factorization
  **exactly, 42/42 values** — two independent computations agreeing to the
  last integer.
- **E2** — `N_d(48)/λ_L^d` descends monotonically `1.33 → 1.13` over
  `d=24..42`, approaching the leading coefficient `1` required of a trace.
- **E4** — `λ''` is `f_86`'s strict dominant: `p_d/λ''^d → 1.0000` exactly,
  so it's a **simple root with coefficient exactly 1** — the second term is
  `+λ''^d` verbatim, not a cluster.
- **E5** — `z''` is globally second: `f_96` and `f_5` contribute no roots in
  `(z*, z'')`; every other block's innermost pole (`0.4884, 0.5676, 0.6918,
  0.7937`) exceeds it.
- **E6 — measured consistency.** The empirical residual `N_d/λ^d − 1` decays
  at `~0.94`/step over `d≤42` — the transient signature of the `λ''`-dominated
  correction (still converging to its asymptotic `0.9529`), decisively
  *slower* than the claimed `0.8984`. The old conjecture is falsified, not
  merely loosened.

## Sharper statement

```
N_d = λ_L^d + λ''^d + λ₂^d + O(1.762^d)
    = λ_L^d·(1 + 0.952865^d·(1+o(1)) + 0.8984^d + O(0.7733^d))
```

All three subleading coefficients are `1` (simple roots, unit multiplicity).

## Honest bounds

- The `O(0.952865^d)` rate is **certified** (exact factor arithmetic +
  certified sign change); the *constant* inside `O(·)` is certified `1`.
- The per-block `N_d` fit `λ_i^d(1+…)` was verified to `d=42`; deeper `d`
  would tighten the transient picture but can't change the certified poles.
- This corrects the *rate*, not the *form*: the sister seat's architecture
  (pole ladder → exponential bound) was right; the pole-ordering step was
  where the error entered.

**Files:** `THE-EFFECTIVE-BOUND.probe.js` (6/6 green) · depends on
`THE-EQUILIBRIUM.attractor.json` + `THE-EXACT-DETERMINANT.factors.json`.
