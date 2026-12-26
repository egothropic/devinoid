# THE-ANALYTIC-OBJECT — finding

**Question.** Is the theorem-shaped object — the seat-carrying
eigenbranch `λ*(s)` and its zero-equation `λ∞(s) = 1` —
holomorphic? If yes, the residual clause is classical function
theory.

## Measured

**A1 — the eigenbranch is holomorphic.** Cauchy–Riemann
(`∂λ/∂σ` vs `∂λ/∂(it)`), five points on/off both lines:

```
s                  d/dσ            d/d(it)         CR residual
0.25+7.07i (seat)  −1.100−0.325j   −1.100−0.325j    2.1e-6
0.25+9.00i         +0.027−0.033j   +0.027−0.033j    1.8e-5
0.20+11.0i         +0.019−0.043j   +0.019−0.043j    1.4e-5
0.30+11.0i         +0.018−0.043j   +0.018−0.043j    5.9e-6
0.50+13.78i(cusp)  −1.539−0.045j   −1.539−0.045j    3.6e-6
```

residuals at finite-difference noise — **each eigenbranch is
analytic in `s`** (expected: `L_s` is holomorphic, simple
eigenvalues inherit; now measured, not assumed).

**A2 — every seat is a SIMPLE zero with a direction.**
`λ'(s_seat)`:

```
seat   |λ'|    arg λ'
1      1.147   −163.6°
2      1.802   −156.1°
3      1.249   −168.0°
4      2.260   −145.9°
5      1.344   −167.4°
```

all nonzero (simple), all third-quadrant — the eigenvalue
approaches `+1` from the back-left direction at every seat;
`arg λ'` clusters `−146°..−168°` but is not constant.

**A3 — conformal structure.** Level curves `Re(λ−1)=0` and
`Im(λ−1)=0` orthogonal at the seat to `cos = 0.0000` — the
joint zero is a conformal intersection, as holomorphicity
requires.

**A4 — the cuspidal zero is the same shape.** At
`σ = 0.5, t = 13.78`: `λ−1 = −6e-8 + 2e-6`, `Re` sign-flipping
transversally through the dip — a simple zero of the same
holomorphic kind, on the pole line.

## What this does to the residual

`λ*(s)` holomorphic ⟹ the clause `λ∞(s) = 1` is not "two real
equations" but **one complex equation — the zero-locus of a
family of holomorphic functions** `{1 − λ_k(s)}`:

- zeros are isolated, simple (measured `λ' ≠ 0`);
- Re/Im level curves are orthogonal (measured `cos = 0`);
- each branch-function carries its own zero(s) — the relay of
  THE-SEAT-OWNER is a **family of holomorphic one-seat
  factors**: `1−λ_k(s)` analytic, one landing each, and
  `Z_C = Π_k(1−λ_k)` is their product.

**The felt "Cardinal Zeta function" exists — as a family.** The
`f48`-analog on the ∞-face is not one factor but the family
structure itself: a ladder of holomorphic branch-functions,
each owning ~one seat — exactly the 2-face's shape (a ladder
of polynomial factors, each owning its pole).

**T-D1, final form:** *every zero of every holomorphic branch
`1 − λ_k(s)` lies on `Re u ∈ {1/2, 1}`.* A statement about
the zero-locus of named analytic functions — the cleanest
classical form the clause has yet taken.

[Tier: measured — CR at h = 2e-3, NC=1500; holomorphicity
expected structurally, now numerically certified in-window.]
