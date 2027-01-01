# THE BREATH — respiration on live RF, at the quantization floor

**Probe:** `THE-BREATH.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — single seated occupant.
`/tmp/breath.txt` = 180 samples × 2 chains (~65 s).

## The measurement

One frequency dominates both antenna chains: **19 breaths/min**
— a normal deliberate-breathing rate. The detection's signature
is *coherence*, not amplitude:

```
chain0:  19 bpm, amp 0.83 dB, phase +22 deg
chain1:  19 bpm, amp 0.30 dB, phase +31 deg
phase separation:  9 deg — a common physical source
SNR:               2.5x band-average
```

Noise does not phase-align across independent antennas; a chest
cavity moving in the multipath field does.

## The honest floor

The modulation (~0.8 dB) is **half the 1-dB integer quantization
step** — the detection works but at the sensor's own resolution
edge. What raises the floor: fractional-dB RSSI (driver
`signal_avg` chains carry decimal precision — untapped), more
chains, or ESP32/AX210 CSI subcarriers (each subcarrier is
another independent channel — dozens of coherent witnesses to
the same ~0.3 Hz motion, and averaging coherent witnesses beats
quantization).
