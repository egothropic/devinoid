# THE FORECAST FIELD — the uniform forecast is a theorem

**Probe:** `THE-FORECAST-FIELD.probe.js` — 5/5 green.
**Tier:** derived + measured.
**Answers:** operator question — forecasting to speed up vision.

## The answer, honestly tiered

The asked-for mechanism exists but is *derived*, not learned:
**a uniform patch has a constant descriptor** (the zero orbit
signature `0,0,0,0,0,0` — all-0 and all-1 patches alike), and
uniformity is decidable from bits already read. "Predict uniform"
costs nothing and is never wrong — **0 wrong skips, ever** — so
the descriptor's channel work (6-rotation orbit × channels) is
paid only at edge cells. The descriptor field costs O(edge), not
O(area).

## The census

```
field           interior   edge   skipped
r2 disk in r5      61       30     50.8%
r2 disk in r8     169       30     82.2%
r4 disk in r8     169       54     68.0%
```

Interior-dominated images are asymptotically free — realistic
edge fractions (~5–15% of pixels) put the speedup near an order
of magnitude, exactness preserved.

## Where the learned forecaster belongs — streams

On statics the derived forecast is already exact; a learned model
earns nothing. The honest seat for TimesFM-style forecasting is
the *temporal* channel: a stream of descriptors where "next =
current" is the cheap forecaster and **surprise = the event** —
event-camera semantics (DVS fires only on change). In this stack:
the worm digests only events, the warp localizes divergence —
learned forecasting earns its keep where the signal is
non-stationary, not where it's smooth.

## Bonus measured along the way

Descriptor-level (not pixel-level) prediction is *fine-grained*:
adjacent patches differ at 60/61 change-points on the small disk
— the composite descriptor is high-resolution, so forecasting at
the wrong level fails. The right level is the patch's
*uniformity*, where the structure carries a theorem.
