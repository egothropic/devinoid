# THE-DIAGONAL-CROSSING.finding.md — the geometric relation, certified

*Preregistered 2026-12 (THE-DIAGONAL-CROSSING.preregistration.md).
Probe: `THE-DIAGONAL-CROSSING.probe.py` → **9/9 green, both mutants
die on their declared teeth.***

## The question

PSLQ tested algebraic relations — the wrong instrument for a geometric
one. The geometric content is the two-seats identity itself: on the
graph `Γ_f` of the skeleton `f(t) = Σ t^{−n!}`, the two certified
transcendentals are two *different kinds of section*. This stone
certifies the curve's crossing geometry so that language is measured.

## The checks (all rigorous bounds: partial sums + geometric tails)

| check | verdict | the measured fact |
|---|---|---|
| DC1 | ✓ | `f′(t) = −Σn!·t^{−n!−1} < 0` on `(1,∞)` — every term negative; `|f′| ≥ t^{−2} > 0` certified on the grid ⇒ `f` strictly decreasing ⇒ `Γ_f ∩ Δ` is **at most one point** |
| DC2 | ✓ | bracket re-derived with tail bounds: `g(1.3851442414) > 0 > g(1.3851442416)`; regime split certified on the grid — `g > 0` on `{1.05,1.1,1.2,1.3,1.38}`, `g < 0` on `{1.39,1.4,1.5,2,3,10}` — the crossing divides the curve |
| DC3 | ✓ | **the fixed point is a repeller**: `|f′(x*)| = 1.89406… ∈ (1, ∞)` certified — transverse crossing at **72.83°** to the diagonal |
| DC4 | ✓ | `⍼ = f(2) ∈ (0.7656250596…)` — **below the diagonal**, in the post-crossing region `f(t) < t`; vertical gap `2 − ⍼ ≈ 1.234` |
| DC5 | ✓ | **the categorical split**: `⍼ ∈ (0,1)` — *outside* the convergence domain `t > 1`, so `f(⍼)` diverges (`⍼^{-120} > 8.9×10^{12}`); `x* ∈ (1,2)` — inside. The 2-adic seat is a **value, not a radix**; the archimedean seat is a radix |
| DC6 | ✓ | Liouville witnesses, exact rationals: `0 < ⍼ − p_N/2^{N!} < 2·q_N^{−(N+1)}` for `N = 1..6` — each truncation a Liouville witness of order `N+1` |
| DC7 | ✓ | the gap law, verified: truncation to `N!` determines exactly `(N+1)!−1` binary digits, `N = 1..5` (prefixes 1, 5, 23, 119, 719 — all exact) |
| DC8 | ✓ | self-naming at the crossing: `x*` in base-`x*` → `1`s at `{1,2,6,24,120}` — the diagonal intersection is where the register names itself |

## The battery

- **M1 the impostor crossing** (`b′ = x* + 0.05`): dies on DC2 — `g(b′)
  < −0.138`, below-diagonal, not fixed.
- **M2 the radix impostor** (`⍼ := 1.7`, inside the domain): dies on
  DC5 — the categorical test refuses it.

## The finding

The two seats are geometrically distinguished **by intersection type**:

```
graph of f(t) = Σ t^{−n!}, t ∈ (1,∞) — strictly decreasing, ∞ → 0

  ⍼  = (2, f(2))    the VERTICAL section — the fiber over the prime 2
                    (evaluation at a place; lives below the diagonal)
  x* = (x*, x*)     the DIAGONAL section — the unique intersection
                    Γ_f ∩ Δ (a fixed point IS an intersection;
                    the curve meeting its own base)
```

The crossing is unique (strict decrease), transverse (`|f′(x*)| =
1.894… > 1` — the fixed point **repels**; iterates of `f` move away,
which is why the fixed point had to be found by Newton, not
iteration), and categorical in what it separates: `x*` is a radix
inside the domain of convergence; `⍼` is a value *outside* it —
it can be read (its binary digits are the factorial indicator — T3's
grammar) but cannot radix (`f(⍼)` diverges). The archimedean seat
reads; the 2-adic seat is read — the asymmetry is geometric, not
a choice.

In the shtuka vocabulary the paper already carries: the archimedean
candidate base is literally an **intersection-theoretic object**
(`Γ_f ∩ Δ` — the same shape as Frobenius-graph/diagonal fixed-point
structure), while the 2-adic candidate is a **special fiber** at the
smallest prime. One curve, an intersection at `∞`, a fiber at `2`.

## The honest residual

- **The vacuity guard is explicit**: `f` is continuous and strictly
  decreasing on `(1,∞)` — it hits *every* value in its range, so a
  match like `f(t) ≈ z₂` for some `t` carries no content without a
  reason for the `t`. This stone certifies structure (monotonicity,
  crossing, repulsion, gap law), not coincidences.
- **Open**: whether the contraction datum `|f′(x*)| = 1.894…` or the
  gap law `(N+1)!−1` has an analog in the object's growth `N_d ~
  λ_L^d` — the spectrum *as a section on the curve* — is unmeasured.
  New probe, not this one.
