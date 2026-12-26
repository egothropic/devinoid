# THE-CLOSURE-LOCUS — the equation's σ-locus is the lattice

probe: `THE-CLOSURE-LOCUS.probe.py`
target: T-D1's residual in its sharpest form — where does
`λ∞(σ,t) ≈ λ_NC + a·ζ(2s+2,NC)` complete to `+1`?
Every eigenpair gets its own tail correction `a_k = v_k''(0)·Σu_k/2`.

## P1 — the equation predicts the converged eigenvalue (35×)

At seat 1, corrected from `NC = 1500` data alone:

```
λ∞_pred = 0.99999970 − 0.00000022j     |λ∞−1| = 3.7e-7
raw λ(1500):  ~1e-4 off    λ(4000):  1.3e-5 off
```

The tail formula completes the eigenvalue **analytically** — 35×
closer to `+1` than a truncation 2.7× deeper.

## P2 — the locus map: the deep channel sits exactly on σ = 1/4

Corrected deficit `min_k|λ∞_k − 1|`, `σ ∈ {0.10…0.50}`,
`t ∈ [5,22]`:

```
σ=0.10: 0.203     σ=0.30: 0.061
σ=0.15: 0.132     σ=0.35: 0.118
σ=0.20: 0.064     σ=0.40: 0.170
σ=0.25: 0.0068 ◄  σ=0.45: 0.142
                  σ=0.50: 0.114
```

The minimum row is `σ = 0.25`, with symmetric falloff both ways —
a single deep channel on the seat line. All local minima below
`0.02` sit at `σ = 0.25`, at `t = 10.50` and `t = 12.50` — the
seat heights `γ₂/2`, `γ₃/2`. **No off-lattice deep minimum anywhere
in the map.**

## P3 — the joint zero is exactly at σ = 0.25

At `t = γ₁/2`, corrected `λ∞ − 1` along `σ ∈ [0.20, 0.30]`:

```
σ      Re           Im
0.20   +0.0565     +0.0174
0.24   +0.0111     +0.0033
0.25   −0.000000   −0.000000   <== JOINT ZERO
0.26   −0.0109     −0.0032
0.30   −0.0535     −0.0152
```

Re and Im cross zero **simultaneously, transversally, at exactly
`σ = 1/4`** — the equation's solution at seat height is the lattice,
one clean point. (2D Newton on nearest-λ is branch-unstable — the
fixed-t profile is the smooth form; honest instrument note.)

## P4 — the exclusion margin

Off-lattice corrected deficit: floor `0.061`, median `0.344` — the
equation stays **two to four orders of magnitude** away from `+1`
everywhere between lattices (vs lattice dips `1e-4…1e-7`).

## What this measures for T-D1

- The corrected equation's near-solution locus in-window is **the
  lattice** — `λ∞ = 1` completes only where the spectral face says
  seats live (measured, map-wide, margin ≥ 60×).
- The seat's σ is now *where two functions vanish simultaneously*:
  Re and Im of `λ∞ − 1` — and they vanish together only at `1/4`.
  The discreteness theorem in final form: **prove the joint-zero
  locus of `(Re,Im)(λ∞−1)` is `{1/4, 1/2}`** — a two-real-equation
  system whose coefficients are now all named (`a = v''Σu/2`,
  tail `ζ(2s+2,NC)`).
- Honest note: the corrected map is first-order in the tail —
  near `+1` the correction is essentially exact (P1: 3.7e-7), but
  off-lattice the correction perturbs eigenvalues at ~`a·ζ(2s+2,NC)`
  scale; the margin is so wide this changes nothing in-window.
  A global locus theorem would still need the continuum bound.

tier: measured — map-wide locus statement, joint-zero crossing
verified pointwise, margin quantified. No counterexample found.
