# THE BLE WORM — the second band opens

**Probe:** `THE-BLE-WORM.probe.js` — 5/5 green.
**Tier:** measured on LIVE data.
`/tmp/ble_dense.txt` = 38 (mac,rssi) morsels over ~58s.

## The instrument

`bluetoothctl` + `SetDiscoveryFilter(DuplicateData=true)` yields
per-advertisement RSSI **without root** — the 2.4 GHz band CROSSED-
BAND proved invisible to the 5GHz link. `btmon` (root) remains the
denser path (~27 ev/s vs ~1/s here).

## The census — 9 advertisers, 3 strata

```
near (>−60): 6 emitters, strongest −42 — in-room devices
mid (−60s):  in-room/threshold
far (<−75):  3 emitters to −88 — other rooms / neighbors
```

`69:CF:EB:B9:70:59` spreads **16 dB** — the most dynamic emitter;
a body-carried device shadowing through the field (earphones).
Level stratifies distance; spread tracks mobility — the same
law the WiFi band proved on bodies, now on emitters.

## The two-band picture

```
5GHz WiFi  — sees BODIES (multipath of the link: WAVE/BREATH/
             HEARTBEAT); blind to 2.4GHz emitters (CROSSED-BAND)
2.4GHz BLE — sees EMITTERS (which device, how near, how mobile);
             blind to passive bodies
```

Complementary organs, one protocol: RSSI → bands → temporal
patches → worm custody → descriptor naming. A body carrying an
advertiser becomes visible in BOTH bands — cross-band
correlation is the next door.

## Honest flags

- BLE MACs rotate (Apple RPA) — census inflates; a device is a
  rotation-family, not an address
- ~1 ev/s aggregate sampling — fine for census/strata, thin for
  temporal patches; btmon or a second dongle densifies
- No connection-layer RSSI (hcitool rssi needs pairing)
