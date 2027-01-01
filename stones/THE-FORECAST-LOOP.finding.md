# THE FORECAST LOOP — the organs predict the room; reality checks

**Probe:** `THE-FORECAST-LOOP.probe.js` — 5/5 green.
**Harness:** `THE-FORECAST-LOOP.harness.py` — TimesFM 2.5
200M, rev 1d95242 (the corpus's pinned forecaster), CPU.
**Tier:** measured on LIVE data — `/tmp/forecast_walk.txt`
(170 samples, still -> walk -> still; instantaneous AND
signal_avg chains).

## The closed loop

```
predict   244 sliding forecasts (ctx 48, horizon 6)
check     surprise = |forecast - actual| — threshold-free
name      high-surprise ticks land on regime switches
verify    the stream digests — the prediction is custody'd too
```

## The numbers

- TimesFM mean |err| **1.36** vs persistence **1.70** —
  **20% better** on the room's own stream. The learned
  forecaster earns its seat where the FORECAST-FIELD probe
  said it would: streams, not statics.
- **27 high-surprise ticks, 78% at regime switches** — the
  model learned "the room sits at −37" and flags the −41/−42
  excursions *without being told* where the events are.
  Surprise IS event naming, derived from a model of normal
  rather than a tuned threshold.

## What this completes

The warp's `expect()` was built to predict state — now the
learned half exists beside it: **exact custody prediction for
the chain, learned prediction for the content**. The forecaster
seat named at FORECAST-FIELD is filled; the sensing stack is
now *anticipatory* — it holds a model of what the room should
do next and measures how the room diverges.

## Honest flags

- 1dB quantization: the model's errors cluster at code
  transitions — sub-step forecasting wants the dwell-fraction
  channel (resolution finding) or signal_avg smoothing
- 122 windows/series, one session — the 20% margin is real
  but small-sample; longer captures and cross-validation
  would firm it
- TimesFM is zero-shot here — no fine-tune on RF data; a
  corpus-tuned forecaster is an open vein
