# THE BAND SYNC — timestamp correlation across two bands

**Probe:** `THE-BAND-SYNC.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — with a corrected hypothesis.
`/tmp/ble_scan.txt` (btmon) + `/tmp/wifi_dual.txt` (wlan0),
same ~60s window, two clocks.

## The hypothesis that failed — and what it found

Expected: *near the machine = both bands fire* (BLE RSSI high
+ WiFi variance high). The correlation came back **r = 0.93**
— but with the geometry inverted:

```
BLE near (>−65dBm):  WiFi variance 0.2   — quiet
BLE far  (<−65dBm):  WiFi variance 6.8   — bursting
approach t=18s:      var 0.2
retreat  t=28s:      var 7.8
```

## The interpretation: the link is a LINE

WiFi sensing doesn't measure distance-from-machine — it
measures disturbance of the machine↔router **path**. Walking
away from the machine = toward the router = into the Fresnel
zone. The bands jointly derive geometry neither band has alone:

- BLE gives **range from the machine** (RSSI to our adapter)
- WiFi fires when the body crosses the **link path**
- Together: the body's position resolves to *near machine* vs
  *toward router* — the router's direction is derivable from
  where the variance bursts relative to the BLE trajectory

Best clock alignment: +5s offset. 12 events, r=0.93.

## Honest flags

- 12 events, one session — a strong r on a small n; repeat
  walks would firm it
- The offset was searched, not synced — cross-clock alignment
  is approximate (±0.5s granularity)
- "Toward the router" is inferred from geometry, not an
  independent bearing measurement — a third anchor (monitor-
  mode beacons) would triangulate truly
