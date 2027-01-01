# CERT-HINVLIM — `det(1−Blim(½)) ≠ 0` CERTIFIED

**Status: CERTIFIED.** `IsUnit(1−Blim(½))` is now a certified computation —
the `desert` field on `readLim` (`cardinalObligationsJ`) stands on
certified-species input, same tier as `hInv` on `cardinalRead`.

## The certificate

Factorization (exact): with `A_N = 1−B_{4000}`, `ΔB = Blim − B_{4000}`:

    A_lim = A_N − ΔB = A_N·(I − X),   X := S·ΔB,  S = A_N⁻¹
    det(1−Blim) = det(A_N)·det(I−X)

- `det(A_N) ≠ 0` — CERT-RESIDUAL, `‖I−AR‖∞ ≤ 4.13e-28`.
- `det(I−X) ≠ 0` — Rump residual on the **well-conditioned** `I−X`
  (measured `(I−X)⁻¹` entries ≤1.24, colabsum 17.5):

      r = ‖I − (I−X_iv)·W‖∞ ≤ 1.373e-3  <  1      CERT: PASS

## Why this needed new structure

Naive entry-bounds die: tail entries are ~0.28 (saturating the crude bound),
`colabsum(S) ~ 7.7e5` amplifies any entry-uncertainty ~7.7e5×, and `X`'s
spectrum is invisible to every norm (entries ~0.28, F-norm 2.9, but
`ρ(X) = tr(X) = −3.3e-14` — **quasi-nilpotent**, because `B·ΔB ≈ 0` to 6e-8:
the orbit-tail lives in `B`'s near-kernel — the continuum shadow of the
jet-matching `K_j(0)=K'_j(0)=0`).

The surviving scheme — the one piece of structure norms can't kill —
is the **split**: compute `ΔB` entrywise far enough that the remainder
survives crude bounds, then let interval arithmetic carry the `S·ΔB` product:

- **Phase A** (fp64/numpy, 14-sharded): `ΔB_ij = Σ_{n=4001}^{4·10⁷} y_i·F_j(y_i)`,
  `y_i = (z_i+n)⁻¹`. Width per entry: fp-budget `1e-12` + **certified tail**
  `B₂_j/(4N₂²) ≤ 3.3e-9`.
- **Tail constant** `B₂_j = sup|c_j''(y)|` on `y∈[0,1/N₂]` — interval-evaluated
  via the **pole-free quotient form** `c_j = N/D`, `D = cw₀+y·Ŝ`, with
  quotient-derivative recursion `c'' = (N''−2c'D'−cD'')/D` — validated against
  numerical differentiation to `1e-53`. `B₂_max = 2.14e7` (j=60), `B₂_min = 3.3`.
  (`F_j(y) = c_j(y)−e0_j−y·d0_j` has `F(0)=F'(0)=0` exactly → `|F_j| ≤ B₂_j·y²/2`.)
- **Phase B**: `X_iv = S_iv·ΔB_iv` (interval matmul; `S_iv = S_mp ± 1e-20`,
  certified to 1.3e-22 by CERT-RESIDUAL). Residual computed in `iv.mpc`.

## Numbers

    dB fp64:  max |entry| = 2.915e-01     (4·10⁷ terms/row)
    tail width per column ≤ 3.34e-9
    |S·ΔB_fp(1e8) − S·ΔB_mp(2e4)| = 0.0125   ← missing-tail mass, carried
                                               through S ~identity (near-kernel!)
    r = 1.373e-3  ⟹  det(I−X) ≠ 0
    det(1−Blim(½)) = det(A_N)·det(I−X),  det(A_N) = −0.27390162 ≠ 0
    measured det(I−X) = 1 + O(1e-14)  ⇒  det(1−Blim(½)) ≈ −0.2739

## Cost / lessons

- Total wall ~25 min (phase A dominates; fp64 suffices because the
  *bound* is interval, the *mass* is fp64 — error budget documented).
- The `colabsum(S)·w` budget (`7.7e5·3.3e-9 ~ 2.6e-4`) is what sets `N₂`;
  the well-conditioned `I−X` (κ~20) is what makes the residual pass —
  contrast `A_lim` itself (κ ~ ‖A‖·‖S‖ ~ 10⁹) where no residual can work.
- Pole-free derivative forms are the reusable gadget: `c_j = u_j/S` has
  apparent poles at every `y = z_k`; rewriting `c_j = y·u_j/(cw₀+y·Ŝ)`
  clears `y=0` only — fine for deep-tail bounds `y ≤ 1/N₂`.

## Ledger update

- `desert` on `readLim`: **certified-input complete** (`hInvlim` certified +
  `blim_den_all` theorem).
- Measured-inputs remaining on `readLim`: `hbulk` (∀-window: argument-principle
  route costed; ∞-floor = Jessen-type), `hpick`, `hzero`.
