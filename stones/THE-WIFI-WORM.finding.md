# THE WIFI WORM — the stack reads a sensor stream

**Probe:** `THE-WIFI-WORM.probe.js` — 5/5 green.
**Tier:** measured (simulated RSSI stream).
**Tap-in for:** `Cosmograph_Chess_Club/main/honey/wifi_vision.zig`
— PrimZoa's WiFi spatial perception.

## The composition

The zig organ reads presence by baseline-delta, movement by
trend, occupancy by magnitude — hand thresholds. The stack rides
the same semantics on derived organs:

```
RSSI reading   -> 4 bands {absent,weak,med,strong} = Pauli letters in time
7-tick window  -> temporal patch -> syndrome-pair descriptor
the stream     -> worm morsels (wordOf packed reading + tick stamp)
custody        -> skin settles intact; changes = descriptor transitions
```

## What was measured

- **WV1**: 52 readings digested, custody chain verified
- **WV2**: presence = lit cells; the descriptor reads *structure*
  — uniform windows (empty OR saturated) carry the zero
  signature; the signal's level is the band's own, not the
  descriptor's. The honest semantic boundary, discovered by the
  probe: structure vs level are separate channels in time just
  as in space.
- **WV3**: state-changes named — descriptor transitions localize
  the entry window (tick 4, against true entry ~10) and the
  departure (tick 42). The warp-style divergence = the event
  channel.
- **WV4**: movement derived — band drift across the window:
  approach +1.25, depart −1.40, still −0.10 — the zig organ's
  `Movement` enum (approaching/departing/still), threshold-free.

## The IRL path

ESP32 CSI or Kali RSSI → quantized bands → morsels → worm →
temporal patches. The memory side composes for free: room-state
signatures deposit to the wish; "same occupancy pattern" =
conservation-match. The forecast seat from THE-FORECAST-FIELD
applies here too — the stream's surprises ARE the events worth
digesting.

Honest scope: simulated stream, one sensor, band quantization
fixed. Real CSI is multi-subcarrier (56+ channels) — a vector of
bands per tick, i.e., a *spatial* patch per instant: the full
retina machinery applies, not just the temporal patch.
