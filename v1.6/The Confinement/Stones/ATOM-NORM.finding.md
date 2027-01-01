# ATOM-NORM — atoms are rank-1, aligned away from the eigen-channel;
# norm converges N^{−~0.7}, spectrum N^{−3/2}

**Tier: measured → verified (SVD + cross-model).
Date: 2027-01-01. Probe: `ATOM-NORM.probe.py`.**

The continuum transfer needs `‖L−L_N‖ → 0` in a zero-carrying
topology. The atom-level measurement (`ΔL_n` = atom n's matrix —
boundary columns are NC-independent, so `ΔL_n = w_n·R_n` exactly):

## Three structural facts

**1. Every atom is rank-1.** SVD of `ΔL_n` (seat 0, n=800):
`σ₁ = 3.18, σ₂ = 6.2e-5, σ₃ = 1.4e-9`. The orbit update
`ΔL_n = |w_n⟩⟨ρ_n|`, `w_n = (·+n)^{-2s}`, `ρ_n` = the atom's
collocation-remainder row. The truncation family is literally a
sum of rank-1 updates — the natural object for trace/norm bounds.

**2. The atom is aligned AWAY from the eigen-channel.**
`|u*ΔL_n v| / ‖ΔL_n‖ = 8e-7` — the seat's left/right eigenvectors
see only a ~10^{-6} residue of the atom's norm. Hence two rates:

| level | increment | tail |
|---|---|---|
| operator norm | `‖ΔL_n‖ ~ C·n^{−1.73}` (E_n=n^{2.5}‖·‖ grows ~n^{0.77}) | `‖L−L_N‖ = O(N^{−0.7})` |
| eigen-channel | `|u*ΔL v| ~ |a|·n^{−5/2}` (BOUND-ATOM) | `|λ−λ_N| = O(N^{−3/2})` |

The slower norm rate is summable (exponent >1): **operator-norm
convergence holds** — `‖L−L_N‖ → 0` at ~`N^{−0.7}`, which in the
finite-dimensional discretization licenses zero-continuity. The
sharper spectral rate is a *structural* fact (alignment), not a
bound artifact.

**3. Cross-model faithfulness.** `Lmat` (exact `mp.zeta` boundary,
4000 orbits) vs `L_at(1600)` (EM-tail model):

| seat | ‖Lmat−L_at‖ | eig~1 difference |
|---|---|---|
| 0 | 61.8 | 3.9e-5 |
| 3 | 50.8 | 5.0e-4 |
| 7 | 32.1 | 5.1e-4 |
| 9 | 25.5 | 7.0e-4 |

The norm difference = the missing atoms 1601–3999 (weave-cancelled
sum of n^{−1.73} terms — order-1 norm, order-`N^{−3/2}` spectral
effect). **The two discretizations agree on the near-1 spectrum to
5e-4** while differing O(1) in raw norm — exactly the predicted
signature of rank-1 updates aimed off-channel.

## Consequence for the contract

- `rate` and `tracked` need convergence that carries the g-zeros:
  the *eigen-channel* rate `N^{−3/2}` is what BOUND-ATOM/
  LINE-DRIFT measured — now explained as rank-1 + orthogonality.
- Norm convergence `N^{−0.7}` suffices for finite-dim zero
  tracking and is itself the rank-1 summable bound — the
  Lean-side statement is `‖ΔL_n‖ ≤ C·n^{−(1+ε)}`, ε≈0.7.
- **The remaining unmeasurable**: the 61-node collocation itself
  and the NC→∞ limit's existence beyond both models — the
  function-space step no probe closes. Within the discretized
  family, every needed convergence is now measured.
