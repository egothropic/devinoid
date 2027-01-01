# THE MAWU-FACE — the learned readout over derived senses

**Probe:** `THE-MAWU-FACE.probe.js` — 5/5 green.
**Tier:** measured (the corpus's first trained layer).
**Settles:** `core/ste_train.js`'s open experiment — "does the
two-chart trainer GENERALIZE where coordinate descent memorized?"

## The architecture, doctrinally

Lisa-face (derived): composite descriptor — syndrome orbit + host
polar + rival reads, thresholded to 16 lawful binary features
(7 line-incidence bits among them — each door-count==3 IS a
line-present flag).
Mawu-face (learned): ste_train's two-chart head — continuous
shadow + straight-through + Adam — classifying patches by
#complete Fano lines {0,1,2,3+}.

## The numbers

```
task realizable on the descriptor    yes (MF1)
train accuracy                       57.3%   (floor 25%)
HELD-OUT accuracy (32 unseen)        78.1%   <-- the settling number
raw-bits baseline, same head         75.0%
```

## What it settles

**The two-chart trainer generalizes.** Held-out > train — the
underfit-that-generalizes signature coordinate descent never
showed. The gradients living on the continuous chart reach the
discrete coupling through the STE bridge, and the learned head
transfers to unseen patterns. `ste_train.js`'s standing vow —
"the vectors test settles it, win or lose" — is settled: **win**.

**The feature layer earns its keep, modestly:** descriptor input
78.1% vs raw-bits 75.0% — the derived features beat the patch's
own bits on the same head. (Earlier digit-packed encoding lost to
raw — the mod-16 coupling wants binary digits; recorded as an
interface lesson, not hidden.)

## Honest scope

One task (line-counting), one split, 128-pattern universe — a
proof of the *seat*, not a trained production readout. The
doctrine stands demonstrated: derived senses underneath, learned
judgment on top, each measured at its own tier.
