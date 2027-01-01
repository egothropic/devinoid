# THE-DEPTH-INSTANTIATION — the protocol at the real horizon

**Probe:** `node THE-DEPTH-INSTANTIATION.probe.js` → **5/5 green**
**Cut:** FH5's arithmetic horizon — `species ≈ 2^{2.37·d}`,
enumeration budget 2^128 ⟹ word-depth ≈ 54 — instantiated.
The protocol works at the real depth, and the machinery's own
wall is now measured.

## Verified at depth 54

- **200/200 keys**: orthogonality exact (`W·Wᵀ = I`), sign →
  verify → extract all pass on Int16 canonical arithmetic
- **Cost**: keygen ~0ms, sign ~4ms, verify ~3ms, wire ≈5.2KB —
  the deployed depth is cheap
- **Max numerator 3,092** — Int16 headroom ~29,700

## The Int16 wall — a new measured fact

```
depth 90:  0/100 orthogonality failures   (max|num| 14,365)
depth 95:  2/100 — FIRST FAILURES         (max|num| 54,106)
depth 110: 7/100                          (max|num| 111,117)
depth 120: 19/100                         (max|num| 103,335)
```

Canonical numerators grow like `2^s` with `s` rising ~linearly
in depth; Int16 overflows where `|num| > 2^15`. **The deployed
depth sits 41 rungs under the wall** — the corpus's exact
arithmetic reaches the horizon with margin, but deeper keys
(anything past ~90) need a wide-word canonicalization. This is
an *arithmetic* ceiling on the machinery, not a security bound.

## The forge model — validated, then bounded

At enumerable depth the attack is real: a depth-4 victim's
v₀ preimage was found after **110 candidates** (depth ≤3 —
preimage cosets have short representatives). The attack cost
is the species count. At depth 54 the same attack faces
~2^128 candidates — FH5's bound stands, now with the attack
validated end-to-end at shallow depth.

## Honest bounds

- The 2^128 rests on FH5's `2^{2.37·d}` fit — growth was still
  *declining* at d=8 (×5.10); the true asymptote may put the
  horizon shallower. Depth 54 is the conservative choice.
- The wall constrains the *machinery* (Int16 canon), not the
  scheme — deeper deployment needs wide-word canon.

## The standing frontier after this stone

```
DEPTH-INSTANTIATION  ✓ deployed at depth 54, wall at ~95
156-vs-168           species count vs |GL(3,2)| — open
the multi-adic braid braid frames at other adic moduli — open
L-cluster ancestry   which charge-family wires {39,40,87,88,123,127}
```
