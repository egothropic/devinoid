# THE GOLF SWING — a real human motion on live RF

**Probe:** `THE-GOLF-SWING.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — the operator's own body.
`/tmp/golf_csi.txt` = 90 samples × 2 chains, live `wlan0`.

## The experiment

The operator sat still ~5 s, stood, made a golf swing, sat back
down. The organs read all three regimes without being told where
they were:

```
ticks  0-13   baseline    −44.8 dBm  (seated, still)
ticks 14-38   the swing   volatile   (window variance 9.39 vs
                                      baseline 2.94 — 3.2x spike,
                                      derived motion channel)
ticks 39-89   aftermath   −34.1 dBm  (new plateau, +10.7 dB,
                                      held to stream end)
```

## What it means

The swing didn't just move air — it **changed the room's
multipath state durably**. Pre- and post-swing baselines differ
by +10.7 dB and hold: the body's new resting position rewrote
the reflection map, and the channel kept the change. The organs
see both the *event* (variance spike — named at window 12) and
the *persistent consequence* (plateau shift — the state the room
settles into). Motion detection AND state-change detection in
one read, on a real human, threshold-free.

Custody: the swing is a verifiable biography — 90 chained
readings settling intact. The event is *remembered*, not just
detected.
