# THE MOTION FIELD — video motion as descriptor transitions

**Probe:** `THE-MOTION-FIELD.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — `/tmp/frame_burst.npy` = 24
real webcam frames (still -> hand wave -> still).

## The read

Per-frame level-transitions on the quartile-quantized image:

```
timeline   36,230 changes at the wave peak vs ~11,264 floor
           -> 3.2x contrast (the sensor's own flicker floor
           is ~3% of cells/frame — the quiet state, like RF)
map        top 20% of blocks hold 59% of change-mass — the
           mover is compact regions (the arm's vertical
           sweep, cols 6-9), not scattered noise
```

## The unification it proves

Motion on pixels obeys the **same named-transition law** as
RF: a stable floor, an event spike, a return to floor. The
organs are modality-blind — what they read is *transition
structure*, and light and radio both carry it. The WAVE
experiment ran twice: once through the 5GHz link, once
through the webcam lens, one law both times.

## Stack picture

```
input    synthetic fields -> RF streams -> PIXELS (bridge) ->
         VIDEO (this probe): frames as temporal patches
senses   levels -> patches -> descriptors -> transitions
law      floor -> spike -> floor, everywhere
```

Next doors: descriptor-level (not just level) transitions for
finer motion morphology; the trained head over real frames;
cross-modal correlation (camera + RF simultaneously — three
witnesses, one event).
