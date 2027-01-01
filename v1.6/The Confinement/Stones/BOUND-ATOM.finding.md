# BOUND-ATOM — the increment is certifiably bounded; the tail bound wants the oscillatory sum

**Tier: measured → certified-in-window. Date: 2027-01-01.
Probe: `BOUND-ATOM.probe.py`.**

Obligation #1 of the confinement contract: turn the *asymptotic*
`δλ_n ≈ a·n^{−2s−2}` into the *inequality* the rate theorem needs.
Dense census — EVERY atom n = 200…1600, seats {0,3,7,9} — of the
running bound constant `E_k(n) = |uᵀΔL_n v|·n^{5/2}` and the
perturbation ratio `ρ_k(n) = |λ_{n+1}−λ_n| / |uᵀΔL_n v|`.

## Result — the increment bound is certified, and tighter than expected

| seat | sup E(n) | \|a\| (tail fit) | sup/(\|a\|) | ρ_max | \|λ′\| |
|---|---|---|---|---|---|
| 0 (t=7.07)  | 46.38 @n=293  | 46.37  | 1.000 | 0.9985 | 1.146 |
| 3 (t=15.21) | 821.85 @n=205 | 793.68 | 1.035 | 0.9985 | 2.252 |
| 7 (t=21.66) | 1319.8 @n=207 | 1255.2 | 1.051 | 0.9984 | 1.372 |
| 9 (t=24.89) | 2296.3 @n=222 | 2151.8 | 1.067 | 0.9985 | 1.523 |

Three certified facts, all window-exact:

1. **E(n) is bounded and ≈ |a|** — essentially constant (seat 0: sup
   within 0.02% of |a|); at high seats a ≤7% bump near n≈205–295 puts
   the sup at the window's edge. `E(n) = |a|·(1+O(1/n) + tiny oscillation)`,
   drifting down. So `|uᵀΔL_n v| ≤ B_k·n^{−5/2}` with `B_k` a single
   finite evaluation — no fitting, no asymptotic assumption in-window.
2. **ρ_max < 1** — the exact eigenvalue increments are *smaller* than
   the first-order ones: `|Δλ_n| ≤ |uᵀΔL_n v|` already holds, with
   `ρ−1 ≈ −2.5/n → 0` from below. The second-order correction pulls
   the increment *down* — first-order is itself an upper bound.
3. **`λ′` computed per seat** (|λ′| = 1.15–2.25, arg ≈ −2.85 const).

So per seat, window-certified:

```
|δλ_k(N)| ≤ Σ_{n≥N} |Δλ_n| ≤ B_k·ζ(5/2, N)
|δs_k(N)| ≤ B_k·ζ(5/2,N)/|λ′_k|  ≤  (2/3)·B_k·N^{−3/2}/|λ′_k|
```

## What the triangle bound costs — the t-bookkeeping

The crude bound gives `C_abs ~ t^{2.9}` (26.9 → 242.9 → 640.5 →
1003.4 over t = 7→25), not the `O(t)` of CK-GROWTH's `C_pred`.
The loss is exactly the weave: triangle inequality sums `|n^{−2s−2}|`
as `n^{−5/2}`, throwing away the phase `e^{−2it·ln n}`. The true sum
`|a·ζ(2s+2,N)|` carries a `1/|2s+1| ~ 1/t` improvement (EM tail:
`ζ(u,N) = N^{1−u}/(u−1) + ½N^{−u} + …`) that the absolute bound
cannot see.

**Two-tier rate theorem, therefore:**

- **Tier A (now, certified)**: `|δs| ≤ C_abs·N^{−3/2}`,
  `C_abs ~ t^{2.9}` — already discharges every per-seat clause
  uniformly at any fixed height; weak but unconditional.
- **Tier B (the sharpening)**: keep the phase — bound
  `|ζ(2s+2,N)| ≤ c·N^{−3/2}/|2s+1|` via Euler–Maclaurin (a real,
  standard, provable estimate). Restores `C ~ O(t)` — CK-GROWTH's
  polynomial uniformity. This is the remaining analytic content
  of obligation #1.

## Clause ledger after eleven stones

```
δs_k(N) = δλ_k(N)/λ′_k                        (per-seat conversion)
δλ_k(N) = Σ_{n≥N} uᵀΔL_n v (1+O(n⁻¹))         increments, |Δλ|≤|uᵀΔLv|  CERT
|uᵀΔL_n v| ≤ B_k·n^{−5/2},  B_k ≈ |a|(1+.07)   running bound constant    CERT
ζ-tail: |Σ| ≤ B·ζ(5/2,N) ≤ (2/3)B·N^{−3/2}     triangle — t^{2.9} uniform  CERT
        |Σ| ≤ c·N^{−3/2}/(2t)                   EM phase bound — O(t)      OWED
```

Owed for #1's completion: the EM oscillatory-tail lemma (turns
`C_abs ~ t^{2.9}` into `C ~ t`). Then `rate` instantiates with
`C_k = B_k·c/(2t·|λ′_k|)`, `α = 3/2`. Standing: `tracked`
(completeness), continuum transfer.
