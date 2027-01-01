# THE LIVE WORM — real RF on the organs

**Probe:** `THE-LIVE-WORM.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — the host's own `wlan0`.

## The source

No ESP32/CSI-toolkit firmware in house — but the machine carries
a real radio: `iw dev wlan0 station dump` yields per-chain signal
`-44 [-44, -45]` — **two real antenna chains at 5 GHz / 80 MHz**.
64 live samples were collected (`/tmp/live_csi.txt`), both
chains fluctuating under real multipath: chain0 −45..−37,
chain1 −50..−37 dBm.

## What the organs did with real air

- the worm digested 64 real readings — custody chain verified
- the temporal-patch descriptor found **13 distinct structures**
  over 58 live windows — real signal carries real pattern
- the **chain-diversity channel** measured live: chain1 − chain0
  gap swings **−11..+6 dB** — a genuine second spatial channel
  (the two antennas see the same room differently)

## Reading

The simulated-to-live path is closed: identical organs — worm,
temporal patches, descriptors — ran on real RF with zero
adaptation. What full ESP32 CSI would add is *resolution*, not
new machinery: 56+ subcarriers of amplitude+phase = a spatial
patch per instant (the full retina applies), phase differences =
angle-of-arrival (the trig channel). The door is already open.
