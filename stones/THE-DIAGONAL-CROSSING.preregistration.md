# THE-DIAGONAL-CROSSING.preregistration.md — dated BEFORE the cut

*2026-12, on the question "what about a geometric relation." PSLQ tested
algebraic relations (integer-coefficient) — the wrong instrument for a
geometric one. The geometric content is already in the two-seats
identity; this stone certifies the curve's crossing geometry so the
"diagonal section" language is measured, not rhetorical.*

## §1 The claim under test

The factorial skeleton `f(t) = Σ_{n≥1} t^{−n!}` on `t ∈ (1,∞)` carries
the two canonical seats as **two kinds of section**: `⍼ = (2, f(2))`
is the vertical section (the fiber over the prime `2`); `x* = (x*, x*)`
is the diagonal section — literally `Γ_f ∩ Δ`, the graph's unique
intersection with `y = t`. The stone certifies the geometry that makes
those words exact.

## §2 The predictions (each with its refutation shape)

- **DC1 STRICT DECREASE.** `f′(t) = −Σ n!·t^{−n!−1} < 0` on `(1,∞)` —
  every term negative, so `f` is strictly decreasing and `Γ_f ∩ Δ` is
  *at most one point*. Verified: `|f′(t)| ≥ t^{−2} > 0` on a certified
  grid. *Refutation: any grid point with `f′ ≥ 0`, or a second sign
  change of `g = f − t`.*
- **DC2 THE BRACKET AND THE REGIME.** `g(lo) > 0 > g(hi)` at the
  FABLES-NUMBER bracket (re-derived with rigorous tail bounds), and
  the regime split on a certified grid: `g > 0` on `{1.05, 1.1, 1.2,
  1.3, 1.38}`, `g < 0` on `{1.39, 1.4, 1.5, 2, 3, 10}` — the crossing
  divides the curve into "above the diagonal" and "below".
- **DC3 TRANSVERSALITY — the fixed point is a repeller.**
  `|f′(x*)| > 1`, certified to a declared interval (expect ≈ 1.89);
  the graph crosses the diagonal transversely, slope steeper than
  −1 — crossing angle ≈ 73°. *Refutation: `|f′(x*)| ≤ 1`.*
- **DC4 THE 2-ADIC SEAT UNDER THE DIAGONAL.** `0 < ⍼ < 2` certified
  bounds — `(2, ⍼)` sits in the post-crossing region `f(t) < t`.
- **DC5 THE CATEGORICAL SPLIT.** `⍼ ∈ (0,1)` — **outside the
  skeleton's convergence domain** (`t > 1`), so `f(⍼) = Σ⍼^{−n!}`
  *diverges* (term `(0.77)^{−120} → ∞`): the 2-adic seat is a value,
  not a radix. `x* ∈ (1,2)` — inside: a radix. *Refutation: `⍼ ≥ 1`
  or `x* ∉ (1,2)`.*
- **DC6 THE LIOUVILLE WITNESSES.** For `N = 1..6`, exact rationals
  `p_N / 2^{N!}`: `0 < ⍼ − p_N/q_N < 2·q_N^{−(N+1)}` — each
  truncation is a Liouville witness of order `N+1`. *Refutation:
  bound fails at any N.*
- **DC7 THE GAP LAW.** For `N = 1..5`: the `N!`-truncation's binary
  digits agree with full `⍼` through digit `(N+1)! − 1` —
  "truncation `N` determines exactly `(N+1)! − 1` digits". *Refutation:
  a mismatch inside the certified prefix.*
- **DC8 SELF-NAMING AT THE CROSSING.** `x*`'s own base-`x*` expansion
  = the factorial indicator (1s at `{1,2,6,24,120}`) — the diagonal
  intersection is where the register names itself.

## §3 The battery

- **M1 the impostor crossing** (`b′ = x* + 0.05`): dies on DC2's regime
  — `g(b′) < 0`, it is not a fixed point.
- **M2 the radix impostor** (treat `⍼` as a base — `⍼ := 1.7`):
  DC5's divergence test refuses it.

## §4 What a green means

The §11 language "two seats of one identity" becomes certified
geometry: one is a fiber (vertical section at the prime), one is a
fixed point (the diagonal intersection `Γ_f ∩ Δ`). The crossing's
differential data (`|f′(x*)| > 1` — repeller) is measured, and the
dominance atom's gap law and Liouville witnesses are re-derived
exactly. The vacuity guard is declared: `f` continuous decreasing
hits every value in range — a value-match like `f(t) ≈ z₂` is vacuous
without a reason for the `t`; this stone certifies structure
(monotonicity, crossing, repulsion, gap law), not coincidences.
