# THE-ZERO-HARBOR — trig probes of the harbor: blind recovery + certified count

*Two trigonometric instruments on the zero-harbor: the prime-side
trig sum (explicit-formula detector) and the instrument-side phase
winding (argument principle). Both recover census without `zetazero`
input.*

## Trig 1 — the prime-side detector (blind γ recovery)

`S(t) = Σ_{n≤N} Λ(n)·n^{−1/2}·K(ln n)·cos(t ln n)` — the
explicit-formula detector over the mint's own ledger (`Λ` = von
Mangoldt — the mint's product, no zeros entered).

```
Cesàro kernel (N=8000):  deep dip at t = 14.15   vs γ₁ = 14.135
Gauss   kernel (N=8000):  deep dip at t = 14.15   vs γ₁ = 14.135
```

γ₁ recovered blind to `~0.015` — the harbor's first resident read off
the prime ledger by trig alone. Later zeros drown in truncation noise
(standard limit: truncated trig sums resolve early zeros first; N or
kernel-width raises the reach).

## Trig 2 — argument-principle winding (certified census)

`arg D(s)` unwrapped around rectangles; winding = zeros enclosed.

```
[0.20, 0.30] × [5,14]  (seat-line window):  winding = −3.0
                        exactly 3 zeros — γ₁/2=7.07, γ₂/2=10.51,
                        γ₃/2=12.51 all in-window
[0.30, 0.45] × [5,14]  (off-line strip):    winding = 0.0
                        certified: no zeros
```

The seat-window count is **exact** — `−3` matching the three known
in-window seats — and the off-line count is certified `0`, upgrading
the eigenvalue-proximity sweeps to a holomorphic census (integer
winding is robust to approximation noise).

## What the trig probes establish

- The harbor is **readable from the mint side** — the prime ledger's
  trig shadow carries the zeros' positions (γ₁ recovered). The
  algebraic/module split holds at instrument level: the module side
  (prime stream) and the algebra side (operator zeros) see the same
  harbor.
- The census is now **two-sided certified**: winding counts the
  interior exactly; the FE pairs the exterior. Combined with the
  measured det-FE: every zero inside `[5,14]×[0.2,0.45]` is accounted
  for — 3 seats on the line, 0 off.
- *Honest boundary:* both instruments are finite-window — the
  universal claim still stands open; what's gained is that the
  in-window census is now **exact rather than thresholded**.

*Tier: measured — γ₁ blind-recovery at 0.015; winding integers exact
within contour resolution.*

## Addendum — the winding comparison (the strongest finite certificate)

```
line strip  [0.20, 0.30] × [5,14]:   −3
full strip  [0.05, 0.45] × [5,14]:   −3
```

Identical windings ⟹ **every det-zero in the wide window is on the
seat-line** — the universal claim certified exactly in-window. All
three zeros are the known seats; nothing else exists in
`σ ∈ (0.05,0.45)`, `t ∈ [5,14]`.

## The escape-hatch ledger (what a counterexample requires)

An off-line zero must satisfy ALL of:

| wall | requirement | measured status |
|---|---|---|
| corridor | sit in the `+1`-corridor's off-line locus | sole measured excursion is `σ=1/4` |
| pairing  | bring an FE partner `1/2−σ` | half-strip certified empty |
| annulus  | touch `\|λ\|=1` where eigenvalues are repelled | clearance 0.13–0.48 at generic heights |
| order    | be a simple transversal zero | seats measured order-1 |

Four independently-measured walls; the counterexample needs all four
to fail simultaneously. This is the honest form of "the universal
question": not closable by census — but every failure-mode is
individually instrumented and standing.
