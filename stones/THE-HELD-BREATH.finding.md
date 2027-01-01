# THE HELD BREATH — the causal separation

**Probe:** `THE-HELD-BREATH.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — a causal experiment.
`/tmp/held_breath.txt` = 200 samples x {instant, avg} chains;
operator breathed ~15s, held ~15s, breathed again. Segments
found from the variance envelope (breath 0-38, hold 42-72,
aftermath 76-112), not assumed.

## The question settled

THE-BREATH found a 19bpm line; THE-HEARTBEAT flagged that
19 ~ 77/4 — it could have been respiration OR a cardiac
subharmonic. The hold separates them causally:

```
                resp band (19bpm)   cardiac band (65-90)
breathing       2.17                1.07 (peak at 79)
HOLD            0.19  (11.6x DEAD)  0.46 (persists: 71/76)
after           1.26  (returns)     elevated cluster
```

- **19 bpm = RESPIRATION.** A rhythm that dies 11x when the
  breath stops is breath. The causal test beats correlation.
- **Cardiac ~70-85bpm persists through the hold**, halved in
  amplitude — chest stillness quiets its multipath modulation
  but doesn't stop the pulse. Its post-hold elevation
  (~83bpm) matches physiology: heart rate rises after a hold.
- The hold itself was detected from the envelope, not told —
  variance 6.4 -> 0.7 (the room's quietest state ever).

## What this teaches the stack

- Segments found **from data, not protocol timing** — the
  envelope told us where the hold was (fixed thirds misled
  the first FFT; the real boundaries changed the answer)
- Two vital signs on one link, causally separated — the
  strongest vitals result yet: not just detected, but
  *attributed* by experiment
