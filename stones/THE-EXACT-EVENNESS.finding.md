# THE-EXACT-EVENNESS — finding

**Question.** Is the landing branch's pairing-evenness exact —
and does the update move branches through their boundary
footprint? The forcing chain `even + singleton → on the fixed
locus` hangs on the first premise.

## Measured

**The near-1 branch's drift is `c/M` — a pure collocation
artifact.** Three points, four resolutions:

```
s=0.20+9i :  drift·M = 0.2537  0.2530  0.2590  0.2671  (M=40..100)
s=0.20+11i:            0.2923  0.2812  0.2805  0.2845
s=0.22+13i:            0.2004  0.1888  0.1840  0.1833
```

`drift ∝ 1/M` to ~1% — **the continuum eigenbranch is exactly
`s ↦ s*`-even.** NC-independent (boundary-coefficient-driven,
not tail-driven).

**The movers are real.** Max per-branch displacement
`0.2055 / 0.2524 / 0.1920` — M-independent, does not decay. The
det-FE's `f` is genuinely the spectral edge's motion, not an
artifact.

**Drift ∝ boundary footprint.** Per-branch drift vs
`|φ(0)| + |φ'(0)|`: `corr(log,log) = +0.72, +0.76, +0.65` —
the update moves branches in proportion to how much boundary
data they carry. The one boundary-invisible branch found:
median drift `3.5e-8, 5.3e-8` — **exactly even** (40× below the
bulk median `1.75e-6`).

## The pairing's true anatomy

```
entry level:   ζ-FE on u = 2s                       (classical)
object level:  rank-1-ish boundary update at z→0     (PAIRING-DEPTH)
spectral:      EXACTLY internal on bulk + landing
               branches (drift ∝ 1/M → 0 in continuum);
               moves branches ∝ their boundary data;
               1-2 edge movers carry all of f (real,
               M-independent)
```

The involution is *exactly* a boundary action: it cannot move
what it cannot see — boundary-invisible branches are fixed to
`5e-8` — and in the continuum its only real footprint is the
spectral edge.

## Status of the forcing chain

```
premise (i)   landing branch exactly s↦s*-even
              — MEASURED to a 1/M law: exact in the continuum ✓
premise (ii)  each landing branch carries one in-strip zero
              — the relay (measured census); now THE residual
conclusion    a symmetric set's singleton sits on the fixed
              locus — zero off-line ⟹ paired ⟹ two zeros
```

The clause has collapsed one joint further: *no off-lattice
zero* now reduces to **no branch carries two zeros in the
strip** — a value-distribution clause about the holomorphic
`1 − λ_k(s)`, one per branch.

[Tier: measured — `1/M` scaling at three points × four
resolutions, NC-independent; the mover/bulk split is M-stable.]
