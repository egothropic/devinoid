# THE TAGGED BODY — one moving body, two tags, three bands

**Probe:** `THE-TAGGED-BODY.probe.js` — 5/5 green.
**Live capture:** `/tmp/flash_*` — operator moving with
flashlight (camera tag) + BLE ear buds (2.4GHz tag),
~60s concurrent capture.

## The trajectories

```
CAMERA   flashlight blob tracked continuously:
         x spans 136..622 (486px), area 34..10364 —
         position AND range (area = proximity)
BLE      earbud = 49:F5:46:C0:63:AE identified by
         swing: 28dB (-74..-46), ending NEAREST the
         machine — the carried emitter's proximity
         arc: retreat -> approach
WIFI     diff-channel jumps at ~21s, ~31s, ~45.3s,
         ~50.4s — the body's transition epochs
```

## The correlated event (~34-50s)

```
camera blob area spikes 1690 -> 2143, then 894 -> 953
  (flashlight crossing near the lens)
earbud RSSI climbs to -46dBm (nearest in capture)
wifi diff jumps at 45.3s and 50.4s
```

One approach maneuver, witnessed on all three bands in
the same epoch — the tags let each band tell the same
story in its own units.

## The complementarity — the real finding

Each band supplies a DIFFERENT slice of trajectory:

```
camera   continuous position, px precision — WHERE
BLE      coarse proximity, ~10-20dB resolution —
         HOW NEAR (and it's a carried device — the
         tag travels WITH the body)
WiFi     motion epochs — WHEN things moved, no position
```

Neither band alone gives the trajectory; the tagged body
unifies them — which is exactly what tags are FOR. The
identity-bound lesson applies in reverse: we can't name
the body, but give it a tag and we can TRACK it.

## Honest limits

- BLE events carry no timestamps in bluetoothctl output
  (event-order only) — epoch-level correlation, not
  sample-level. btmon would give true timestamps.
- The flashlight blob detector is brightness-top-10%;
  a second bright source could confuse it.
- Earbud identification is by swing-argmax — works
  because the tag was the only moving emitter.
