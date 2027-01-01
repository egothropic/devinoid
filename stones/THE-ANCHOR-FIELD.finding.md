# THE ANCHOR FIELD — trig-vision goes live

**Probe:** `THE-ANCHOR-FIELD.probe.js` — 5/5 green.
**Tier:** measured on LIVE data (`iw scan` beacon harvest).
`/tmp/ap_scan.txt` = every BSS in range with RSSI.

## The census

```
8c:9a:8f:e8:a9:c8  5785MHz  −39  CocoDeniz (associated, 5GHz)
02:9a:8f:e8:a9:cc  5785MHz  −39  Spectrum Mobile (virtual BSSID,
                                   same point source)
8c:9a:8f:e8:a9:c7  2437MHz  −39  CocoDeniz 2.4GHz radio
34:98:b5:b4:ae:1b  5785MHz  −77  (hidden) — NEIGHBOR, far
```

4 BSSs collapse to **2 physical anchors** by signal-clustering.

## The findings

- **Our router is a multi-band anchor**: one point source
  transmitting at −39 on BOTH 5785 and 2437 — inside each
  organ's frequency space. A known-position reference on the
  BLE band's own turf.
- **A foreign anchor exists**: the neighbor at −77 — a second
  physical source for true triangulation.
- **Ranges** (indoor path-loss n=3, −40dBm@1m): router ~0.9m
  (it is in the room), neighbor ~17m. Order-of-magnitude, real.
- Capability surprise: the AP advertises `RadioMeasure` —
  802.11mc-class measurement support is in the hardware.

## The room's coordinate field

```
anchors   machine (receiver) + router (~1m, multi-band) +
          neighbor (~17m) — sparse but real
links     machine<->router path (BAND-SYNC derived direction)
ranges    BLE emitter ranges (DUAL-WITNESS trajectories)
```

BAND-SYNC derived the link's DIRECTION; this adds the anchor's
DISTANCE. Next door: periodic `iw scan` during a walk gives
anchor-RSSI dynamics = real trig-vision motion capture.
