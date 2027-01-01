# THE GRAY MAWU — the learned readout on the gray alphabet

**Probe:** `THE-GRAY-MAWU.probe.js` — 5/5 green.
**Tier:** measured (the corpus's second trained layer).

## The setup

The Pauli alphabet is the first gray layer — each cell a 2-bit
intensity `{0,1,2,3}` = I/X/Y/Z. Task: intensity quartile
(band sum 0..21 → 4 classes) over the 16384-word gray alphabet,
2400-word sample, 75/25 split.

Descriptor input: lawful derived features — total intensity (5
sum bits — brightness is a real vision feature) + per-band census
thresholds (11 bits). Baseline: the raw 14 word-bits, same head.

## The numbers

```
realizable on the descriptor    yes (G1, after carrying sum bits)
train accuracy                   64.7%
HELD-OUT accuracy                64.0%   (600 unseen gray patches)
raw-bits baseline                56.2%
```

## What it adds to the first Mawu-face

**The feature layer's margin grew: +7.8 points** (vs +3.1 on the
binary task) — and the reason is structural: the mod-16 trunk
*wraps* raw sums (a 21-range quantity can't live in ℤ/16 without
aliasing), while the descriptor's threshold + sum-bit encoding
carries level unwrapped. The learned head benefits exactly where
the derived features fix the interface — the doctrine's split
doing real work.

**Honest scope**: one task, fixed quantization, 15% sample — and
the earlier lesson repeated: unrealizable-feature encodings fail
first at G1 (the realizable check earns its keep — first draft's
blurred census thresholds were caught by it).
