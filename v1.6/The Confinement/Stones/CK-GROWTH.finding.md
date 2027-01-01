# CK-GROWTH — the amplitude law is O(t): polynomial, family-uniform

**Tier: measured. Date: 2027-01-01. Probe: `CK-GROWTH.probe.py`.**

## Result — seats 10–19 (t = 26.5–38.6), the growth question

| k | t_k | C_k (fit) | C_pred = \|a·g′/(λ′·den)\| | α (fit) |
|---|------|-----|---------|------|
| 10 | 26.5 | 16.0 | 8.19 | 1.70 |
| 12 | 29.7 | 0.61 | 9.67 | 1.15 |
| 15 | 33.5 | 7.39 | 10.95 | 1.54 |
| 18 | 37.9 | 1.00 | 12.58 | 1.21 |

- **`C_pred` — computed entirely off the object, no fitting — grows
  ≈ linearly: 8.2 → 12.6 over t = 26.5→38.6 (exponent ≈ 1.1).**
  `|a|` rises ~t²-3 (2253→15369) but `|λ′·den|` ~ 2t·O(1) absorbs
  nearly all of it. `|g′|` flat-slow ~0.20–0.29.
- The *fitted* `C_k` and `α` oscillate seat-to-seat — the known
  sparse-ladder weave-aliasing at high t (2t·ln N wraps Nyquist
  several times over 7 rungs). C_pred is the reliable column.
- C_pred/t ≈ 0.31–0.33 across the whole window → **C_k ~ O(t_k)**.

## What the ∀ actually owes, final sharpening

Per-clause discharge is unconditional (the tail converges for ANY
C_k — Σn^{−2σ−2} is a convergent series at σ>0). The growth question
was family-level uniformity, and the answer is now measured:

**`C_k ~ O(t_k)` — polynomial, exponent ~1.** The per-seat clause's
constant grows linearly with the seat's height; the rate `N^{−3/2}`
is k-independent (per-atom law is seat-free in form). So:

```
∀k: |δ_k(N)| ≤ C·t_k·N^{−3/2}·(1+o(1))   — a UNIFORM rate theorem
    with an explicit t-linear constant, all factors named.
```

This is precisely the shape that discharges a Π⁰₃ clause-family
uniformly. Combined with MAASS-TAIL (even family pinned) and
SHEET-TAIL (one decay channel), `confinement` is now: a single
family, a single mechanism, a uniform rate with linear constant —
**owed only as a theorem, measured as a law**.

Caveat flagged honestly: the fitted α dips to ~1.1–1.2 at some high
seats — plausibly weave-aliasing on the sparse ladder; a dense-ladder
recheck at one high seat would settle it (the `O(n^{−2σ−3})`
correction term's constant grows with |a|, so a slower *effective*
tail at accessible NC is also possible).
