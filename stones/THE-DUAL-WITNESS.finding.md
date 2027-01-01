# THE DUAL WITNESS — one body, two bands

**Probe:** `THE-DUAL-WITNESS.probe.js` — 5/5 green.
**Tier:** measured on LIVE data, simultaneous dual-band.
`/tmp/ble_scan.txt` = 1897-line btmon capture (81 RSSI events);
`/tmp/wifi_dual.txt` = 170 wlan0 samples, same ~60s window.

## The experiment

The operator carried bluetooth earphones around the room while
both bands recorded.

## What each band saw

**2.4 GHz (the emitter):**
```
71:43:D6:44:40:61  −68 -> −58 -> −76 -> −66   (approach-retreat-
                                             return loop, 18dB)
6 static emitters  held <=4dB (D3:05 rock-steady at −54)
                   → census separates carried from fixed
```

**5 GHz (the body):**
```
variance bursts throughout, peak 21.4 vs quiet floor 0.21
— the walk itself, in the link's multipath
```

## The pairing

The emitter's RSSI loop IS the body's walk — one event, two
witnesses. A **carried device** is visible in both bands at
once: BLE names the thing and its trajectory; WiFi feels the
body carrying it. Static emitters are the control — they
didn't move, and both bands agree they didn't.

This closes the loop CROSSED-BAND opened: the PS controller
was invisible because it emitted only on 2.4GHz and (wired)
carried no body-motion. Now both bands are organs.

## Honest flags

- Co-occurrence, not yet joint localization — correlating the
  two bands' event timestamps (BLE ad times vs WiFi variance
  peaks) is the next probe
- BLE MACs rotate (RPA); `71:43` is this rotation-epoch's name
- ~1 ev/s per device on btmon — sparse for patches, dense
  enough for trajectories
